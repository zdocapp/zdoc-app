#!/usr/bin/env node
/**
 * Reconciles preview repository sync states in content/registry.json:
 *   1. If an unlinked/paused repo's upstream README now contains a zdoc.app link ->
 *      activates full sync (`has_zdoc_link: true`, removes `preview_since` and `auto_sync: false`).
 *   2. If a preview repo still has no zdoc.app link after 14 days ->
 *      pauses daily sync (`auto_sync: false`) while keeping `enabled: true`
 *      so published static pages remain accessible without 404s.
 *
 * Usage:
 *   node content/scripts/reconcile-registry.mjs
 *   node content/scripts/reconcile-registry.mjs --commit
 */

import { execSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const REGISTRY_PATH = path.join(CONTENT_ROOT, "registry.json");

const DEFAULT_PAUSE_DAYS = 14;

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readmeContainsRepoZdocLink(readmeText, owner, repo) {
  const re = new RegExp(
    `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\\/)?${escapeRegex(owner)}\\/${escapeRegex(repo)}(?:[/?#)\\]"'\\s>]|$)`,
    "i"
  );
  return re.test(String(readmeText || ""));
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

export function daysBetweenIso(startIso, endIso) {
  const a = Date.parse(`${startIso}T00:00:00Z`);
  const b = Date.parse(`${endIso}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.floor((b - a) / 86_400_000);
}

/**
 * Pure reconciliation logic for unit testing and CLI execution.
 * Mutates matching entries in `repos` and returns `{ changed, activated, paused }`.
 */
export function reconcileRegistryEntries(repos, liveLinkMap, todayIso, pauseDays = DEFAULT_PAUSE_DAYS) {
  const activated = [];
  const paused = [];
  let changed = false;

  for (const entry of repos || []) {
    if (entry.enabled === false) continue;
    const slug = `${entry.owner}/${entry.repo}`;
    const key = slug.toLowerCase();
    const hasLiveLink = liveLinkMap.get(key);

    if (hasLiveLink === true && (!entry.has_zdoc_link || entry.auto_sync === false || entry.preview_since)) {
      entry.has_zdoc_link = true;
      delete entry.preview_since;
      delete entry.auto_sync;
      activated.push(slug);
      changed = true;
      continue;
    }

    if (
      hasLiveLink === false &&
      !entry.has_zdoc_link &&
      entry.auto_sync !== false &&
      typeof entry.preview_since === "string"
    ) {
      const ageDays = daysBetweenIso(entry.preview_since, todayIso);
      if (ageDays >= pauseDays) {
        entry.auto_sync = false;
        paused.push({ repo: slug, preview_since: entry.preview_since, age_days: ageDays });
        changed = true;
      }
    }
  }

  return { changed, activated, paused };
}

function resolveGithubToken() {
  if (process.env.GITHUB_TOKEN?.trim()) return process.env.GITHUB_TOKEN.trim();
  try {
    return execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] }).toString("utf8").trim() || null;
  } catch {
    return null;
  }
}

async function checkRepoLiveLink(owner, repo, token) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-registry-reconcile/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`, {
    headers,
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = Buffer.from(data.content || "", "base64").toString("utf8");
  return readmeContainsRepoZdocLink(text, owner, repo);
}

async function main() {
  const argv = process.argv.slice(2);
  const shouldCommit = argv.includes("--commit");
  const dryRun = argv.includes("--dry-run");
  let pauseDays = DEFAULT_PAUSE_DAYS;
  const daysIdx = argv.indexOf("--days");
  if (daysIdx !== -1 && argv[daysIdx + 1]) {
    pauseDays = Math.max(1, Number(argv[daysIdx + 1]) || DEFAULT_PAUSE_DAYS);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const pending = (registry.repos || []).filter(
    (r) => r.enabled !== false && (!r.has_zdoc_link && (r.preview_since || r.auto_sync === false))
  );

  if (pending.length === 0) {
    console.log("[reconcile-registry] No preview or paused repos to check.");
    return;
  }

  const token = resolveGithubToken();
  const liveLinkMap = new Map();
  for (const entry of pending) {
    const slug = `${entry.owner}/${entry.repo}`;
    try {
      const hasLink = await checkRepoLiveLink(entry.owner, entry.repo, token);
      if (hasLink !== null) liveLinkMap.set(slug.toLowerCase(), hasLink);
    } catch {
      // Skip transient API error without altering state
    }
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const result = reconcileRegistryEntries(registry.repos, liveLinkMap, todayIso, pauseDays);

  console.log(
    `[reconcile-registry] Checked ${pending.length} repo(s): ${result.activated.length} activated, ${result.paused.length} paused.`
  );
  for (const a of result.activated) console.log(`  [ACTIVATED] ${a} (zdoc link verified -> auto_sync active)`);
  for (const p of result.paused) {
    console.log(`  [PAUSED]    ${p.repo} (${p.age_days}d since ${p.preview_since} -> auto_sync=false, static pages preserved)`);
  }

  if (!result.changed || dryRun) return;

  fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
  if (shouldCommit) {
    spawnSync("git", ["add", "content/registry.json"], { cwd: REPO_ROOT, stdio: "inherit" });
    const msg = `chore(registry): reconcile sync status (${result.activated.length} activated, ${result.paused.length} paused)`;
    const c = spawnSync("git", ["commit", "-m", msg], { cwd: REPO_ROOT, stdio: "inherit" });
    if (c.status !== 0) process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[reconcile-registry] Fatal:", err);
    process.exit(1);
  });
}
