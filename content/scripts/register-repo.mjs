#!/usr/bin/env node
/**
 * Unified, idempotent repository registrar for content/registry.json.
 * Supports initial onboarding, preview onboarding (Trending/Outreach/Issue),
 * and additive target_langs upgrades without reordering existing entries.
 *
 * Usage:
 *   node content/scripts/register-repo.mjs --repo owner/repo
 *   node content/scripts/register-repo.mjs --repo owner/repo --preview --target-langs zh --origin trending
 *   node content/scripts/register-repo.mjs --repo owner/repo --preview --target-langs all --origin outreach --sync-source --json
 *   node content/scripts/register-repo.mjs --repo owner/repo --preserve-terms "TermA,TermB" --sync-source
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { inspectUpstreamRepo } from "./lib/github-client.mjs";
import { isValidSlug } from "./lib/issue-templates.mjs";
import { SUPPORTED_LANG_SET, resolveTargetLangs } from "./lib/readme-utils.mjs";
import {
  CONTENT_ROOT,
  REGISTRY_PATH,
  REPO_ROOT,
  findRegistryEntry,
  formatRegistry,
  readPublishedMeta,
  readRegistry,
} from "./lib/registry.mjs";

const CHECK_UPDATES_SCRIPT = path.join(CONTENT_ROOT, "scripts", "check-updates.mjs");

export function parseTargetLangsOption(raw) {
  const val = String(raw || "").trim().toLowerCase();
  if (!val) return { mode: "auto", langs: [] };
  if (val === "all") return { mode: "all", langs: [] };
  const langs = [];
  for (const part of val.split(",")) {
    const code = part.trim().toLowerCase();
    if (!code) continue;
    if (!SUPPORTED_LANG_SET.has(code)) {
      throw new Error(`Unsupported language code in --target-langs: "${code}"`);
    }
    if (!langs.includes(code)) langs.push(code);
  }
  if (langs.length === 0) return { mode: "auto", langs: [] };
  return { mode: "subset", langs };
}

export function parseArgs(argv) {
  const args = {
    repo: "",
    preview: false,
    targetLangs: { mode: "auto", langs: [] },
    origin: "",
    forceOrigin: false,
    preserveTerms: [],
    syncSource: false,
    json: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repo = argv[++i].trim();
    } else if (a === "--preview") {
      args.preview = true;
    } else if (a === "--target-langs" && argv[i + 1]) {
      args.targetLangs = parseTargetLangsOption(argv[++i]);
    } else if (a === "--origin" && argv[i + 1]) {
      const origin = argv[++i].trim().toLowerCase();
      if (!/^[a-z0-9_-]{1,32}$/.test(origin)) {
        throw new Error(`Invalid --origin "${origin}" (must match /^[a-z0-9_-]{1,32}$/)`);
      }
      args.origin = origin;
    } else if (a === "--force-origin") {
      args.forceOrigin = true;
    } else if (a === "--preserve-terms" && argv[i + 1]) {
      for (const term of argv[++i].split(",")) {
        const cleaned = term.trim();
        if (cleaned && !args.preserveTerms.includes(cleaned)) args.preserveTerms.push(cleaned);
      }
    } else if (a === "--sync-source") {
      args.syncSource = true;
    } else if (a === "--json") {
      args.json = true;
    }
  }
  return args;
}

/**
 * Pure, idempotent upsert of a repository entry into `registry.repos`.
 * - Strictly appends new repos to the end of `registry.repos`.
 * - Never reorders existing entries.
 * - Never downgrades `has_zdoc_link: true` to `false`.
 * - Additive-only upgrades for `target_langs` (`mode === "all"` removes subset restriction).
 */
export function upsertRegistryEntry(registry, upstream, options = {}) {
  const {
    rawSlug = upstream.canonicalSlug,
    preview = false,
    targetLangs = { mode: "auto", langs: [] },
    origin = "",
    forceOrigin = false,
    preserveTerms = [],
    todayUtc = new Date().toISOString().slice(0, 10),
    localSourceLang = null,
  } = options;

  const existing = findRegistryEntry(registry, upstream.canonicalSlug) || findRegistryEntry(registry, rawSlug);
  const srcLang = SUPPORTED_LANG_SET.has(localSourceLang)
    ? localSourceLang
    : SUPPORTED_LANG_SET.has(upstream.detectedSourceLang)
      ? upstream.detectedSourceLang
      : "en";

  if (existing) {
    const prevSlug = `${existing.owner}/${existing.repo}`;
    const prevTargetLangs = Array.isArray(existing.target_langs) ? [...existing.target_langs] : null;

    existing.owner = upstream.canonicalOwner;
    existing.repo = upstream.canonicalRepo;
    existing.enabled = true;
    if (upstream.hasZdocLink) {
      existing.has_zdoc_link = true;
      delete existing.preview_since;
      delete existing.auto_sync;
    } else if (!existing.has_zdoc_link && (preview || !upstream.hasZdocLink)) {
      if (!existing.preview_since) existing.preview_since = todayUtc;
    }

    if (preserveTerms.length > 0) {
      existing.preserve_terms = [...new Set([...(existing.preserve_terms || []), ...preserveTerms])];
    }

    for (const candidateAlias of [prevSlug, rawSlug]) {
      if (candidateAlias && candidateAlias.toLowerCase() !== upstream.canonicalSlug.toLowerCase()) {
        const aliases = Array.isArray(existing.aliases) ? existing.aliases : [];
        if (!aliases.some((a) => String(a).toLowerCase() === candidateAlias.toLowerCase())) {
          aliases.push(candidateAlias);
          existing.aliases = aliases;
        }
      }
    }

    // Additive target_langs upgrade (never shrinks)
    if (targetLangs.mode === "all") {
      delete existing.target_langs;
    } else if (Array.isArray(existing.target_langs) && existing.target_langs.length > 0) {
      const additions = [];
      if (targetLangs.mode === "subset") additions.push(...targetLangs.langs);
      if (Array.isArray(upstream.embeddedLangs)) additions.push(...upstream.embeddedLangs);
      if (additions.length > 0) {
        const merged = resolveTargetLangs([...existing.target_langs, ...additions], srcLang);
        if (merged === null) {
          delete existing.target_langs;
        } else {
          existing.target_langs = merged;
        }
      }
    }

    if (origin && (forceOrigin || !existing.origin)) {
      existing.origin = origin;
    }

    return {
      action: "updated",
      entry: existing,
      previous_target_langs: prevTargetLangs,
      target_langs: Array.isArray(existing.target_langs) ? existing.target_langs : null,
      upgraded_langs:
        prevTargetLangs !== null &&
        (existing.target_langs === undefined || existing.target_langs.length > prevTargetLangs.length),
    };
  }

  // Strictly append new repositories to the end of registry.json
  const isPreview = !upstream.hasZdocLink || preview;
  const entry = {
    owner: upstream.canonicalOwner,
    repo: upstream.canonicalRepo,
    enabled: true,
    featured: false,
    has_zdoc_link: Boolean(upstream.hasZdocLink),
    preserve_terms: [...new Set(preserveTerms)],
  };

  if (rawSlug && rawSlug.toLowerCase() !== upstream.canonicalSlug.toLowerCase()) {
    entry.aliases = [rawSlug];
  }

  if (targetLangs.mode === "subset") {
    const resolved = resolveTargetLangs(targetLangs.langs, srcLang);
    if (resolved !== null) entry.target_langs = resolved;
  } else if (targetLangs.mode === "auto") {
    if (Array.isArray(upstream.targetLangs) && upstream.targetLangs.length > 0) {
      entry.target_langs = upstream.targetLangs;
    }
  }
  // targetLangs.mode === "all" intentionally leaves entry.target_langs undefined (all 8 targets)

  if (!upstream.hasZdocLink && isPreview) {
    entry.preview_since = todayUtc;
  }
  if (origin) {
    entry.origin = origin;
  }

  registry.repos.push(entry);

  return {
    action: "created",
    entry,
    previous_target_langs: null,
    target_langs: Array.isArray(entry.target_langs) ? entry.target_langs : null,
    upgraded_langs: false,
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.repo) {
    console.error("Usage: node content/scripts/register-repo.mjs --repo owner/repo [--preview] [--target-langs all|zh|zh,ja] [--origin <slug>] [--preserve-terms \"A,B\"] [--sync-source] [--json]");
    process.exit(1);
  }
  if (!isValidSlug(args.repo)) {
    console.error(`[register-repo] Invalid owner/repo slug: ${args.repo}`);
    process.exit(1);
  }

  const upstream = await inspectUpstreamRepo(args.repo);
  if (!upstream.ok) {
    console.error(`[register-repo] Cannot register ${args.repo}: ${upstream.reason}`);
    process.exit(1);
  }

  const registry = readRegistry();
  const existing = findRegistryEntry(registry, upstream.canonicalSlug) || findRegistryEntry(registry, args.repo);
  const localMeta = existing ? readPublishedMeta(existing.owner, existing.repo, true) : null;

  const outcome = upsertRegistryEntry(registry, upstream, {
    rawSlug: args.repo,
    preview: args.preview,
    targetLangs: args.targetLangs,
    origin: args.origin,
    forceOrigin: args.forceOrigin,
    preserveTerms: args.preserveTerms,
    localSourceLang: localMeta?.source?.lang || null,
  });

  fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");

  let syncResult = null;
  if (args.syncSource) {
    const res = spawnSync(
      process.execPath,
      [CHECK_UPDATES_SCRIPT, "--repo", upstream.canonicalSlug, "--sync-source", "--json"],
      { cwd: REPO_ROOT, encoding: "utf8" }
    );
    if (res.status !== 0) {
      console.error(`[register-repo] Registered ${upstream.canonicalSlug}, but --sync-source failed:`);
      if (res.stderr) console.error(res.stderr.trim());
      if (res.stdout) console.error(res.stdout.trim());
      process.exit(1);
    }
    try {
      syncResult = JSON.parse(res.stdout);
    } catch {
      syncResult = { raw: res.stdout.trim() };
    }
  }

  const payload = {
    action: outcome.action,
    repo: upstream.canonicalSlug,
    has_zdoc_link: outcome.entry.has_zdoc_link,
    preview_since: outcome.entry.preview_since || null,
    origin: outcome.entry.origin || null,
    target_langs: outcome.target_langs,
    preserve_terms: outcome.entry.preserve_terms,
    upgraded_langs: outcome.upgraded_langs,
    detected_source_lang: upstream.detectedSourceLang,
    readme_bytes: upstream.readmeBytes,
    synced: Boolean(args.syncSource),
    sync_result: syncResult,
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const langsLabel = Array.isArray(payload.target_langs) ? payload.target_langs.join(",") : "all(8)";
  const verb = outcome.action === "created" ? "Appended" : "Updated";
  console.log(
    `[register-repo] ${verb} ${payload.repo} (has_zdoc_link=${payload.has_zdoc_link}, target_langs=${langsLabel}${payload.preview_since ? `, preview_since=${payload.preview_since}` : ""}${payload.origin ? `, origin=${payload.origin}` : ""}${payload.synced ? ", source_synced=true" : ""}).`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[register-repo] Fatal:", err.message || err);
    process.exit(1);
  });
}
