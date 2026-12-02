#!/usr/bin/env node
/**
 * Automated repository onboarding orchestrator for zdoc-app.
 *
 * Modes:
 *   1. Edge queue batch mode (triggered by Worker when 100★+ repos embed zdoc.app links):
 *      node content/scripts/onboard-repos.mjs --from-queue --limit 5
 *   2. Explicit approved-repo mode (triggered by Issue `approved` label or manual workflow_dispatch):
 *      node content/scripts/onboard-repos.mjs --repo owner/repo [--require-link]
 *
 * Flow per repository:
 *   1. Inspect repository via GitHub API (public, non-fork, non-archived, README size, zdoc link check)
 *   2. Upsert entry into content/registry.json (or re-enable if previously disabled)
 *   3. Delegate source sync + 8-lang translation + strict validation + commit to daily-agent-sync.mjs
 *   4. Amend content/registry.json into the repo's atomic commit (or cleanly revert on failure)
 *   5. In --from-queue mode, report completion back to Worker D1 queue
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const REGISTRY_PATH = path.join(CONTENT_ROOT, "registry.json");
const DAILY_SYNC_SCRIPT = path.join(CONTENT_ROOT, "scripts", "daily-agent-sync.mjs");
const VALIDATE_SCRIPT = path.join(CONTENT_ROOT, "scripts", "validate.mjs");

const MIN_README_BYTES = 500;
const DEFAULT_QUEUE_MAX_BYTES = 81920; // 80 KB for instant auto-onboard
const DEFAULT_EXPLICIT_MAX_BYTES = 204800; // 200 KB for maintainer-approved issues / manual dispatch
const DEFAULT_MIN_QUEUE_STARS = 100;

export function parseArgs(argv) {
  const args = {
    fromQueue: false,
    repos: [],
    limit: 5,
    maxBytes: null,
    minQueueStars: DEFAULT_MIN_QUEUE_STARS,
    requireLink: false,
    preview: false,
    apiBase: (process.env.ONBOARD_API_BASE || "https://zdoc.app").replace(/\/+$/, ""),
    model: process.env.GEMINI_MODEL?.trim() || "",
    reportPath: path.join(REPO_ROOT, ".tmp", "onboard-report.json"),
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--from-queue") {
      args.fromQueue = true;
    } else if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i].trim());
    } else if (a === "--limit" && argv[i + 1]) {
      args.limit = Math.min(10, Math.max(1, Number(argv[++i]) || 5));
    } else if (a === "--max-bytes" && argv[i + 1]) {
      args.maxBytes = Math.max(1024, Number(argv[++i]) || DEFAULT_QUEUE_MAX_BYTES);
    } else if (a === "--min-queue-stars" && argv[i + 1]) {
      args.minQueueStars = Math.max(0, Number(argv[++i]) || DEFAULT_MIN_QUEUE_STARS);
    } else if (a === "--require-link") {
      args.requireLink = true;
    } else if (a === "--preview") {
      args.preview = true;
    } else if (a === "--api-base" && argv[i + 1]) {
      args.apiBase = argv[++i].trim().replace(/\/+$/, "");
    } else if (a === "--model" && argv[i + 1]) {
      args.model = argv[++i].trim();
    } else if (a === "--report" && argv[i + 1]) {
      args.reportPath = path.resolve(REPO_ROOT, argv[++i]);
    }
  }
  return args;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function extractRepoSlug(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim().replace(/\/+$/, "");
  const direct = trimmed.match(/^([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})$/);
  if (direct) {
    return `${direct[1]}/${direct[2].replace(/\.git$/, "")}`;
  }
  const urlMatch = trimmed.match(
    /https?:\/\/(?:www\.)?(?:github\.com|zdoc\.app|readme-i18n\.com)\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\/)?([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})/i
  );
  if (urlMatch) {
    return `${urlMatch[1]}/${urlMatch[2].replace(/\.git$/, "")}`;
  }
  return null;
}

export function readmeContainsRepoZdocLink(readmeText, owner, repo) {
  const escOwner = escapeRegex(owner);
  const escRepo = escapeRegex(repo);
  const re = new RegExp(
    `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\\/)?${escOwner}\\/${escRepo}(?:[/?#)\\]"'\\s>]|$)`,
    "i"
  );
  return re.test(readmeText);
}

function formatRegistry(registry) {
  const repoLines = (registry.repos || []).map((entry) => {
    const ordered = {
      owner: entry.owner,
      repo: entry.repo,
      enabled: entry.enabled,
      featured: entry.featured,
      has_zdoc_link: entry.has_zdoc_link,
      preserve_terms: entry.preserve_terms || [],
    };
    if (Array.isArray(entry.aliases) && entry.aliases.length > 0) {
      ordered.aliases = entry.aliases;
    }
    if (Array.isArray(entry.target_langs) && entry.target_langs.length > 0) {
      ordered.target_langs = entry.target_langs;
    }
    for (const [k, v] of Object.entries(entry)) {
      if (!(k in ordered)) ordered[k] = v;
    }
    const pairs = Object.entries(ordered).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`);
    return `    { ${pairs.join(", ")} }`;
  });

  return [
    "{",
    `  "schema_version": ${JSON.stringify(registry.schema_version ?? 1)},`,
    `  "supported_langs": ${JSON.stringify(registry.supported_langs || ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"])},`,
    '  "repos": [',
    repoLines.join(",\n"),
    "  ]",
    "}",
    "",
  ].join("\n");
}

function run(cmd, cmdArgs, options = {}) {
  return spawnSync(cmd, cmdArgs, {
    cwd: REPO_ROOT,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
    ...options,
  });
}

async function ghFetch(apiPath) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`https://api.github.com${apiPath}`, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${apiPath} failed (${res.status}): ${text.slice(0, 180)}`);
  }
  return res.json();
}

async function inspectCandidate(rawSlug, { maxBytes, requireLink, minStars }) {
  const normalized = extractRepoSlug(rawSlug);
  if (!normalized) {
    return { ok: false, reason: `Invalid repository slug: ${rawSlug}` };
  }
  const [reqOwner, reqRepo] = normalized.split("/");
  const repoInfo = await ghFetch(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`);

  if (repoInfo.private || repoInfo.archived || repoInfo.disabled) {
    return { ok: false, reason: "Repository is private, archived, or disabled" };
  }

  const canonicalOwner = repoInfo.owner?.login || reqOwner;
  const canonicalRepo = repoInfo.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const stars = Number(repoInfo.stargazers_count) || 0;

  if (stars < minStars) {
    return { ok: false, canonicalSlug, stars, reason: `Stars (${stars}) below auto-onboard threshold (${minStars})` };
  }

  const readmeInfo = await ghFetch(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`
  );
  const readmeText = Buffer.from(readmeInfo.content || "", "base64").toString("utf8");
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");

  if (readmeBytes < MIN_README_BYTES || readmeBytes > maxBytes) {
    return {
      ok: false,
      canonicalSlug,
      stars,
      reason: `README size ${(readmeBytes / 1024).toFixed(1)} KB outside allowed bounds (0.5–${(maxBytes / 1024).toFixed(0)} KB)`,
    };
  }

  const hasZdocLink =
    readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
    readmeContainsRepoZdocLink(readmeText, reqOwner, reqRepo);

  if (requireLink && !hasZdocLink) {
    return {
      ok: false,
      canonicalSlug,
      stars,
      reason: "README does not contain a zdoc.app link pointing to this repository",
    };
  }

  return {
    ok: true,
    canonicalOwner,
    canonicalRepo,
    canonicalSlug,
    stars,
    hasZdocLink,
    readmeBytes,
  };
}

function findRegistryEntry(registry, slug) {
  const target = slug.toLowerCase();
  return (registry.repos || []).find((entry) => {
    if (`${entry.owner}/${entry.repo}`.toLowerCase() === target) return true;
    if (Array.isArray(entry.aliases) && entry.aliases.some((a) => String(a).toLowerCase() === target)) return true;
    return false;
  });
}

async function fetchEdgeQueue(apiBase, limit) {
  const secret = process.env.ONBOARD_API_SECRET?.trim();
  if (!secret) {
    throw new Error("Missing ONBOARD_API_SECRET environment variable for --from-queue mode.");
  }
  const res = await fetch(`${apiBase}/api/internal/onboard-queue?limit=${limit}`, {
    headers: {
      Authorization: `Bearer ${secret}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch edge queue (${res.status}): ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

async function reportEdgeCompletion(apiBase, results) {
  const secret = process.env.ONBOARD_API_SECRET?.trim();
  if (!secret || results.length === 0) return;
  try {
    const res = await fetch(`${apiBase}/api/internal/onboard-complete`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ results }),
    });
    if (!res.ok) {
      console.warn(`[onboard] Failed to report completion (${res.status}): ${await res.text()}`);
    }
  } catch (err) {
    console.warn(`[onboard] Callback error: ${err.message}`);
  }
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const report = {
    started_at: new Date().toISOString(),
    mode: args.fromQueue ? "queue" : "explicit",
    onboarded: [],
    already_indexed: [],
    failed: [],
  };

  let candidates = [];
  if (args.fromQueue) {
    const items = await fetchEdgeQueue(args.apiBase, args.limit);
    console.log(`[onboard] Pulled ${items.length} queued repo(s) from ${args.apiBase}.`);
    candidates = items.map((i) => ({
      queueSlug: i.slug,
      requestedSlug: i.canonical_slug || i.slug,
      fromQueue: true,
    }));
  } else {
    candidates = args.repos.map((r) => ({
      queueSlug: r.toLowerCase(),
      requestedSlug: r,
      fromQueue: false,
    }));
  }

  if (candidates.length === 0) {
    report.finished_at = new Date().toISOString();
    writeReport(args.reportPath, report);
    console.log("[onboard] No repositories to onboard.");
    return;
  }

  const effectiveMaxBytes =
    args.maxBytes ?? (args.fromQueue ? DEFAULT_QUEUE_MAX_BYTES : DEFAULT_EXPLICIT_MAX_BYTES);

  const queueCallbacks = [];
  const pushDoneCallback = (cand, canonicalSlug, reason) => {
    const slugs = new Set([cand.queueSlug, canonicalSlug.toLowerCase()].filter(Boolean));
    for (const s of slugs) {
      queueCallbacks.push({ slug: s, status: "done", reason });
    }
  };

  for (const cand of candidates) {
    console.log(`\n[onboard] === Evaluating ${cand.requestedSlug} ===`);
    let info;
    try {
      info = await inspectCandidate(cand.requestedSlug, {
        maxBytes: effectiveMaxBytes,
        requireLink: cand.fromQueue || args.requireLink,
        minStars: cand.fromQueue ? args.minQueueStars : 0,
      });
    } catch (err) {
      const reason = `GitHub inspection failed: ${err.message}`;
      console.error(`[onboard] ${cand.requestedSlug}: ${reason}`);
      report.failed.push({ repo: cand.requestedSlug, reason });
      if (cand.fromQueue) queueCallbacks.push({ slug: cand.queueSlug, status: "failed", reason });
      continue;
    }

    if (!info.ok) {
      console.log(`[onboard] Rejected ${cand.requestedSlug}: ${info.reason}`);
      report.failed.push({ repo: info.canonicalSlug || cand.requestedSlug, reason: info.reason });
      if (cand.fromQueue) queueCallbacks.push({ slug: cand.queueSlug, status: "failed", reason: info.reason });
      continue;
    }

    const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
    const existing = findRegistryEntry(registry, info.canonicalSlug);

    if (existing && existing.enabled !== false && existing.auto_sync !== false) {
      console.log(`[onboard] ${info.canonicalSlug} is already enabled in registry.json.`);
      let registryTouched = false;
      if (info.hasZdocLink && !existing.has_zdoc_link) {
        existing.has_zdoc_link = true;
        delete existing.preview_since;
        fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
        registryTouched = true;
        run("git", ["add", "content/registry.json"]);
        run("git", ["commit", "-m", `chore(registry): mark has_zdoc_link=true for ${info.canonicalSlug}`]);
      }
      report.already_indexed.push({ repo: info.canonicalSlug, updated_link_flag: registryTouched });
      pushDoneCallback(cand, info.canonicalSlug, "already indexed");
      continue;
    }

    // Add new entry or revive previously disabled / paused entry
    const todayIso = new Date().toISOString().slice(0, 10);
    if (existing) {
      existing.enabled = true;
      delete existing.auto_sync;
      existing.has_zdoc_link = info.hasZdocLink;
      if (info.hasZdocLink) {
        delete existing.preview_since;
      } else if (args.preview && !existing.preview_since) {
        existing.preview_since = todayIso;
      }
    } else {
      const nextEntry = {
        owner: info.canonicalOwner,
        repo: info.canonicalRepo,
        enabled: true,
        featured: false,
        has_zdoc_link: info.hasZdocLink,
        preserve_terms: [info.canonicalRepo],
      };
      if (args.preview && !info.hasZdocLink) {
        nextEntry.preview_since = todayIso;
      }
      registry.repos.push(nextEntry);
    }
    fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");

    // Delegate translation + strict validation + commit to daily-agent-sync.mjs
    const subReportPath = path.join(REPO_ROOT, ".tmp", `onboard-sub-${Date.now()}.json`);
    const syncArgs = [
      DAILY_SYNC_SCRIPT,
      "--repo",
      info.canonicalSlug,
      "--max-bytes",
      String(effectiveMaxBytes),
      "--report",
      subReportPath,
    ];
    if (args.model) syncArgs.push("--model", args.model);

    console.log(`[onboard] Running daily-agent-sync.mjs for ${info.canonicalSlug}...`);
    const syncRes = run(process.execPath, syncArgs, { stdio: "inherit" });

    let subReport = null;
    if (fs.existsSync(subReportPath)) {
      try {
        subReport = JSON.parse(fs.readFileSync(subReportPath, "utf8"));
      } catch {
        // ignore parse failure
      }
      fs.rmSync(subReportPath, { force: true });
    }

    const updatedEntry = subReport?.updated?.[0];
    const revivedAlreadyUpToDate =
      Boolean(existing) &&
      syncRes.status === 0 &&
      subReport &&
      subReport.updated?.length === 0 &&
      subReport.failed?.length === 0 &&
      subReport.skipped?.length === 0;

    if (revivedAlreadyUpToDate) {
      const valRes = run(process.execPath, [VALIDATE_SCRIPT, "--repo", info.canonicalSlug, "--strict"]);
      if (valRes.status === 0) {
        run("git", ["add", "content/registry.json"]);
        run("git", ["commit", "-m", `chore(registry): re-enable ${info.canonicalSlug}`]);
        const commit = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
        console.log(`[onboard] SUCCESS re-enabled ${info.canonicalSlug} (commit ${commit})`);
        report.onboarded.push({
          repo: info.canonicalSlug,
          stars: info.stars,
          has_zdoc_link: info.hasZdocLink,
          commit,
        });
        pushDoneCallback(cand, info.canonicalSlug, `re-enabled ${commit}`);
        continue;
      }
    }

    if (syncRes.status !== 0 || !updatedEntry) {
      const reason =
        subReport?.failed?.[0]?.reason ||
        subReport?.skipped?.[0]?.reason ||
        `daily-agent-sync exited ${syncRes.status} without committing`;
      console.error(`[onboard] Failed ${info.canonicalSlug}: ${reason}`);
      // Revert registry.json so no broken orphan entry remains
      run("git", ["checkout", "--", "content/registry.json"]);
      report.failed.push({ repo: info.canonicalSlug, reason });
      if (cand.fromQueue) queueCallbacks.push({ slug: cand.queueSlug, status: "failed", reason });
      continue;
    }

    // Validate registry + repo strictly and fold content/registry.json into the repo commit
    const valRes = run(process.execPath, [VALIDATE_SCRIPT, "--repo", info.canonicalSlug, "--strict"]);
    if (valRes.status !== 0) {
      const reason = `post-onboard validate failed: ${(valRes.stdout || valRes.stderr || "").trim().slice(0, 200)}`;
      console.error(`[onboard] ${reason}`);
      run("git", ["reset", "--hard", "HEAD~1"]);
      report.failed.push({ repo: info.canonicalSlug, reason });
      if (cand.fromQueue) queueCallbacks.push({ slug: cand.queueSlug, status: "failed", reason });
      continue;
    }

    const addRes = run("git", ["add", "content/registry.json"]);
    const amendRes = run("git", ["commit", "--amend", "--no-edit"]);
    if (addRes.status !== 0 || amendRes.status !== 0) {
      const reason = `git commit --amend failed: ${(amendRes.stderr || amendRes.stdout || "").trim().slice(0, 200)}`;
      run("git", ["reset", "--hard", "HEAD~1"]);
      report.failed.push({ repo: info.canonicalSlug, reason });
      if (cand.fromQueue) queueCallbacks.push({ slug: cand.queueSlug, status: "failed", reason });
      continue;
    }

    const commit = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
    console.log(`[onboard] SUCCESS onboarded ${info.canonicalSlug} (commit ${commit})`);
    report.onboarded.push({
      repo: info.canonicalSlug,
      stars: info.stars,
      has_zdoc_link: info.hasZdocLink,
      commit,
    });
    pushDoneCallback(cand, info.canonicalSlug, `commit ${commit}`);
  }

  if (queueCallbacks.length > 0) {
    await reportEdgeCompletion(args.apiBase, queueCallbacks);
  }

  report.finished_at = new Date().toISOString();
  writeReport(args.reportPath, report);
  console.log(
    `\n[onboard] Done: ${report.onboarded.length} onboarded, ${report.already_indexed.length} already indexed, ${report.failed.length} failed.`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[onboard] Fatal:", err);
    process.exit(1);
  });
}
