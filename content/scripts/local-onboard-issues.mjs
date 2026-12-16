#!/usr/bin/env node
/**
 * Local maintainer onboarding & triage helper for GitHub Issues (`repo-request` / `approved`).
 * Zero external dependencies, zero LLM API calls — designed to pair with a local Coding Agent.
 *
 * Modes:
 *   1. Triage open `repo-request` Issues (read-only hard checks + review payload, idempotent):
 *      node content/scripts/local-onboard-issues.mjs --triage [--json]
 *
 *   2. Apply triage decisions with built-in hard-check guardrails (idempotent):
 *      node content/scripts/local-onboard-issues.mjs --triage-approve <issue_number>
 *      node content/scripts/local-onboard-issues.mjs --triage-needs-info <issue_number>
 *      node content/scripts/local-onboard-issues.mjs --triage-reject <issue_number> [--reason "<text>"]
 *      node content/scripts/local-onboard-issues.mjs --triage-human-review <issue_number>
 *      node content/scripts/local-onboard-issues.mjs --triage-close-indexed <issue_number>
 *
 *   3. Inspect open `approved` Issues ready for onboarding (read-only, idempotent):
 *      node content/scripts/local-onboard-issues.mjs [--json]
 *
 *   4. Register a repo into content/registry.json (appends to end, idempotent):
 *      node content/scripts/local-onboard-issues.mjs --register owner/repo [--preview] [--preserve-terms "A,B"]
 *
 *   5. Comment live URLs and close `approved` Issues already published on origin/main:
 *      node content/scripts/local-onboard-issues.mjs --close-published [--dry-run] [--allow-local]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  GITHUB_TOKEN_SOURCE,
  closeIssueAsCompleted,
  createIssueComment,
  ensureWriteAuthOrExit,
  getIssueLabelNames,
  ghRequest,
  inspectUpstreamRepo,
  listOpenIssuesByLabel,
  removeIssueLabelSafe,
} from "./lib/github-client.mjs";
import {
  AGENT_COMMENT_FOOTER,
  LABEL_ONBOARD_FAILED,
  buildNeedsInfoComment,
  buildPublishedComment,
  buildRejectedComment,
  extractIssueNotes,
  extractSlugFromIssue,
  isValidSlug,
} from "./lib/issue-templates.mjs";
import {
  SUPPORTED_LANG_SET,
  extractEmbeddedLangsFromReadme,
  extractZdocUrlsFromReadme,
  guessSourceLang,
  resolveTargetLangs,
} from "./lib/readme-utils.mjs";
import {
  REGISTRY_PATH,
  findRegistryEntry,
  formatRegistry,
  hasCompleteLocalTranslations,
  readOriginMainRegistry,
  readPublishedMeta,
  readRegistry,
} from "./lib/registry.mjs";
import {
  cmdTriage,
  cmdTriageApprove,
  cmdTriageCloseIndexed,
  cmdTriageHumanReview,
  cmdTriageNeedsInfo,
  cmdTriageReject,
} from "./lib/triage.mjs";

// Re-export pure utilities for backward compatibility with existing scripts and unit tests
export {
  AGENT_COMMENT_FOOTER,
  buildNeedsInfoComment,
  buildPublishedComment,
  buildRejectedComment,
  extractEmbeddedLangsFromReadme,
  extractIssueNotes,
  extractSlugFromIssue,
  extractZdocUrlsFromReadme,
  guessSourceLang,
  resolveTargetLangs,
};

export function parsePositiveIssueNumber(raw) {
  const m = String(raw || "").trim().match(/^#?([1-9]\d*)$/);
  return m ? Number.parseInt(m[1], 10) : 0;
}

function readRequiredFlagValue(argv, index, flagName) {
  const next = argv[index + 1];
  if (typeof next !== "string" || !next.trim() || next.startsWith("--")) {
    throw new Error(`Missing value for ${flagName}`);
  }
  return next.trim();
}

function readRequiredIssueNumber(argv, index, flagName) {
  const raw = readRequiredFlagValue(argv, index, flagName);
  const num = parsePositiveIssueNumber(raw);
  if (!num) {
    throw new Error(`Invalid issue number for ${flagName}: "${raw}" (expected a positive integer, e.g. 123)`);
  }
  return num;
}

export function parseArgs(argv) {
  const args = {
    json: false,
    triage: false,
    triageApprove: 0,
    triageNeedsInfo: 0,
    triageReject: 0,
    triageHumanReview: 0,
    triageCloseIndexed: 0,
    reason: "",
    register: "",
    preserveTerms: [],
    preview: false,
    closePublished: false,
    dryRun: false,
    allowLocal: false,
    label: "approved",
  };
  const actions = [];

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") {
      args.json = true;
    } else if (a === "--triage") {
      args.triage = true;
      actions.push("--triage");
    } else if (a === "--triage-approve") {
      args.triageApprove = readRequiredIssueNumber(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--triage-needs-info") {
      args.triageNeedsInfo = readRequiredIssueNumber(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--triage-reject") {
      args.triageReject = readRequiredIssueNumber(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--triage-human-review") {
      args.triageHumanReview = readRequiredIssueNumber(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--triage-close-indexed") {
      args.triageCloseIndexed = readRequiredIssueNumber(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--reason") {
      args.reason = readRequiredFlagValue(argv, i, a);
      i++;
    } else if (a === "--register") {
      args.register = readRequiredFlagValue(argv, i, a);
      i++;
      actions.push(a);
    } else if (a === "--preserve-terms") {
      const rawTerms = readRequiredFlagValue(argv, i, a);
      i++;
      args.preserveTerms.push(
        ...rawTerms
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    } else if (a === "--preview") {
      args.preview = true;
    } else if (a === "--close-published") {
      args.closePublished = true;
      actions.push(a);
    } else if (a === "--dry-run") {
      args.dryRun = true;
    } else if (a === "--allow-local") {
      args.allowLocal = true;
    } else if (a === "--label") {
      args.label = readRequiredFlagValue(argv, i, a);
      i++;
    } else {
      throw new Error(`Unknown argument: "${a}"`);
    }
  }

  if (actions.length > 1) {
    throw new Error(`Conflicting action flags: ${actions.join(", ")} (specify only one action per run)`);
  }

  return args;
}

async function cmdInspect(args) {
  const issues = await listOpenIssuesByLabel(args.label);
  const registry = readRegistry();

  const seenCanonical = new Set();
  const pending = [];
  const alreadyIndexed = [];
  const invalid = [];

  for (const iss of issues) {
    const slug = extractSlugFromIssue(iss.title, iss.body);
    const hasPreviewLabel = getIssueLabelNames(iss).some((n) => n.toLowerCase() === "preview");

    if (!slug) {
      invalid.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        title: iss.title,
        reason: "No valid owner/repo slug found in issue title or body",
      });
      continue;
    }

    const existing = findRegistryEntry(registry, slug);
    if (existing && hasCompleteLocalTranslations(existing)) {
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: `${existing.owner}/${existing.repo}`,
        has_zdoc_link: Boolean(existing.has_zdoc_link),
      });
      seenCanonical.add(`${existing.owner}/${existing.repo}`.toLowerCase());
      continue;
    }

    const upstream = await inspectUpstreamRepo(slug);
    if (!upstream.ok) {
      invalid.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: upstream.canonicalSlug || slug,
        reason: upstream.reason,
      });
      continue;
    }

    const existingCanonical = findRegistryEntry(registry, upstream.canonicalSlug);
    if (existingCanonical && hasCompleteLocalTranslations(existingCanonical)) {
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: `${existingCanonical.owner}/${existingCanonical.repo}`,
        has_zdoc_link: Boolean(existingCanonical.has_zdoc_link),
      });
      seenCanonical.add(`${existingCanonical.owner}/${existingCanonical.repo}`.toLowerCase());
      continue;
    }

    const key = upstream.canonicalSlug.toLowerCase();
    if (seenCanonical.has(key)) {
      continue;
    }
    seenCanonical.add(key);

    pending.push({
      issue_number: iss.number,
      issue_url: iss.html_url,
      requested_slug: slug,
      slug: upstream.canonicalSlug,
      stars: upstream.stars,
      readme_bytes: upstream.readmeBytes,
      has_zdoc_link: upstream.hasZdocLink,
      detected_source_lang: upstream.detectedSourceLang,
      embedded_langs: upstream.embeddedLangs,
      target_langs: upstream.targetLangs,
      preview: !upstream.hasZdocLink || hasPreviewLabel,
      in_registry_incomplete: Boolean(existingCanonical),
    });
  }

  // Sort smallest README first so quick wins land before giant repos
  pending.sort((a, b) => a.readme_bytes - b.readme_bytes);

  const report = {
    checked_at: new Date().toISOString(),
    label: args.label,
    total_open_issues: issues.length,
    pending,
    already_indexed: alreadyIndexed,
    invalid,
  };

  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(
    `[local-onboard] Checked ${issues.length} open issue(s) with label "${args.label}": ${pending.length} pending, ${alreadyIndexed.length} already indexed, ${invalid.length} invalid.`
  );
  for (const p of pending) {
    const kb = (p.readme_bytes / 1024).toFixed(1);
    const langsLabel = Array.isArray(p.target_langs) && p.target_langs.length > 0 ? p.target_langs.join(",") : "all(8)";
    console.log(
      `  PENDING  #${p.issue_number}  ${p.slug}  (${p.stars}★, ${kb} KB, src=${p.detected_source_lang}, langs=${langsLabel}, link=${p.has_zdoc_link}, preview=${p.preview})`
    );
  }
  for (const a of alreadyIndexed) {
    console.log(`  INDEXED  #${a.issue_number}  ${a.slug}  (ready to close after push)`);
  }
  for (const inv of invalid) {
    console.log(`  INVALID  #${inv.issue_number}  ${inv.slug || inv.title}  — ${inv.reason}`);
  }
}

async function cmdRegister(args) {
  const raw = args.register;
  if (!isValidSlug(raw)) {
    console.error(`[local-onboard] Invalid owner/repo slug: ${raw}`);
    process.exit(1);
  }

  const upstream = await inspectUpstreamRepo(raw);
  if (!upstream.ok) {
    console.error(`[local-onboard] Cannot register ${raw}: ${upstream.reason}`);
    process.exit(1);
  }

  const registry = readRegistry();
  const existing = findRegistryEntry(registry, upstream.canonicalSlug);
  const todayUtc = new Date().toISOString().slice(0, 10);
  const isPreview = !upstream.hasZdocLink;

  if (existing) {
    const prevSlug = `${existing.owner}/${existing.repo}`;
    existing.owner = upstream.canonicalOwner;
    existing.repo = upstream.canonicalRepo;
    existing.enabled = true;
    existing.has_zdoc_link = upstream.hasZdocLink;
    if (args.preserveTerms.length > 0) {
      existing.preserve_terms = [...new Set([...(existing.preserve_terms || []), ...args.preserveTerms])];
    }
    for (const candidateAlias of [prevSlug, raw]) {
      if (candidateAlias.toLowerCase() !== upstream.canonicalSlug.toLowerCase()) {
        const aliases = Array.isArray(existing.aliases) ? existing.aliases : [];
        if (!aliases.some((a) => String(a).toLowerCase() === candidateAlias.toLowerCase())) {
          aliases.push(candidateAlias);
          existing.aliases = aliases;
        }
      }
    }
    // Additive target_langs sync if existing entry uses a subset
    if (Array.isArray(existing.target_langs) && existing.target_langs.length > 0 && upstream.embeddedLangs.length > 0) {
      const localMeta = readPublishedMeta(existing.owner, existing.repo, true);
      const srcLang = SUPPORTED_LANG_SET.has(localMeta?.source?.lang)
        ? localMeta.source.lang
        : upstream.detectedSourceLang;
      const merged = resolveTargetLangs([...existing.target_langs, ...upstream.embeddedLangs], srcLang);
      if (merged === null) {
        delete existing.target_langs;
      } else {
        existing.target_langs = merged;
      }
    }
    if (upstream.hasZdocLink) {
      delete existing.preview_since;
      delete existing.auto_sync;
    } else if (args.preview || isPreview) {
      if (!existing.preview_since) existing.preview_since = todayUtc;
    }
    fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
    const langsNote = Array.isArray(existing.target_langs) ? existing.target_langs.join(",") : "all(8)";
    console.log(
      `[local-onboard] Updated existing registry entry for ${upstream.canonicalSlug} (has_zdoc_link=${upstream.hasZdocLink}, target_langs=${langsNote}).`
    );
    return;
  }

  // Strictly append new repositories to the end of registry.json
  const entry = {
    owner: upstream.canonicalOwner,
    repo: upstream.canonicalRepo,
    enabled: true,
    featured: false,
    has_zdoc_link: upstream.hasZdocLink,
    preserve_terms: [...new Set(args.preserveTerms)],
  };
  if (raw.toLowerCase() !== upstream.canonicalSlug.toLowerCase()) {
    entry.aliases = [raw];
  }
  if (Array.isArray(upstream.targetLangs) && upstream.targetLangs.length > 0) {
    entry.target_langs = upstream.targetLangs;
  }
  if (isPreview) {
    entry.preview_since = todayUtc;
  }

  registry.repos.push(entry);
  fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
  const langsNote = Array.isArray(entry.target_langs) ? entry.target_langs.join(",") : "all(8)";
  console.log(
    `[local-onboard] Appended ${upstream.canonicalSlug} to content/registry.json (has_zdoc_link=${upstream.hasZdocLink}, target_langs=${langsNote}${isPreview ? `, preview_since=${todayUtc}` : ""}).`
  );
}

async function cmdClosePublished(args) {
  const verifiedActor = await ensureWriteAuthOrExit("--close-published");

  const actor = verifiedActor || (await ghRequest("/user").catch(() => null));
  if (actor?.login) {
    console.log(`[local-onboard] Authenticated via ${GITHUB_TOKEN_SOURCE} as @${actor.login}.`);
  }

  const issues = await listOpenIssuesByLabel(args.label);
  if (issues.length === 0) {
    console.log(`[local-onboard] No open issues with label "${args.label}". Nothing to close.`);
    return;
  }

  const registry = args.allowLocal ? readRegistry() : readOriginMainRegistry();
  if (!registry) {
    console.error(
      "[local-onboard] Could not read origin/main:content/registry.json. Push to origin/main first or pass --allow-local."
    );
    process.exit(1);
  }

  const localRegistry = readRegistry();
  let closedCount = 0;
  let unpushedCount = 0;

  for (const iss of issues) {
    const slug = extractSlugFromIssue(iss.title, iss.body);
    if (!slug) continue;

    let publishedEntry = findRegistryEntry(registry, slug);
    let resolvedSlug = slug;
    if (!publishedEntry) {
      const [reqOwner, reqRepo] = slug.split("/");
      const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
        allow404: true,
      }).catch(() => null);
      if (info?.owner?.login && info?.name) {
        resolvedSlug = `${info.owner.login}/${info.name}`;
        publishedEntry = findRegistryEntry(registry, resolvedSlug);
      }
    }

    if (!publishedEntry || publishedEntry.enabled === false) {
      const localEntry = findRegistryEntry(localRegistry, resolvedSlug) || findRegistryEntry(localRegistry, slug);
      if (localEntry && localEntry.enabled !== false && !args.allowLocal) {
        unpushedCount++;
        console.log(
          `[local-onboard] Skipping #${iss.number} (${localEntry.owner}/${localEntry.repo}): present locally but not yet pushed to origin/main.`
        );
      }
      continue;
    }

    const canonicalSlug = `${publishedEntry.owner}/${publishedEntry.repo}`;
    const publishedMeta = readPublishedMeta(publishedEntry.owner, publishedEntry.repo, args.allowLocal);
    const commentBody = buildPublishedComment(canonicalSlug, publishedEntry, publishedMeta);

    if (args.dryRun) {
      console.log(`[local-onboard] [dry-run] Would comment and close #${iss.number} (${canonicalSlug}).`);
      closedCount++;
      continue;
    }

    await createIssueComment(iss.number, commentBody);
    await removeIssueLabelSafe(iss.number, LABEL_ONBOARD_FAILED);
    await closeIssueAsCompleted(iss.number);

    console.log(`[local-onboard] Commented and closed #${iss.number} (${canonicalSlug}).`);
    closedCount++;
  }

  console.log(
    `[local-onboard] Done: ${closedCount} issue(s) ${args.dryRun ? "would be closed" : "closed"}${unpushedCount > 0 ? `, ${unpushedCount} waiting for git push` : ""}.`
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.triage) {
    await cmdTriage(args);
  } else if (args.triageApprove) {
    await cmdTriageApprove(args);
  } else if (args.triageNeedsInfo) {
    await cmdTriageNeedsInfo(args);
  } else if (args.triageReject) {
    await cmdTriageReject(args);
  } else if (args.triageHumanReview) {
    await cmdTriageHumanReview(args);
  } else if (args.triageCloseIndexed) {
    await cmdTriageCloseIndexed(args);
  } else if (args.register) {
    await cmdRegister(args);
  } else if (args.closePublished) {
    await cmdClosePublished(args);
  } else {
    await cmdInspect(args);
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((err) => {
    console.error(`[local-onboard] Fatal: ${err.message}`);
    process.exit(1);
  });
}
