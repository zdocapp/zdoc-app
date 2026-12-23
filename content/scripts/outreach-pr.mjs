#!/usr/bin/env node
/**
 * Deterministic helper & safety guardrail for proactive upstream README translation PRs (`outreach-pr`).
 *
 * Auth channel separation:
 *   - Read-only upstream inspection (`--check`) uses `lib/github-client.mjs` (or unauthenticated public API).
 *   - External fork / push / PR creation (`--prepare`, `--submit`) strictly uses local `gh` CLI
 *     (never reuses a repo-scoped `content/.env` GITHUB_TOKEN) and displays the exact `@actor` login.
 *   - Local outreach log is stored in a gitignored private file (`.local/outreach-log.json` by default,
 *     overridable via `ZDOC_OUTREACH_LOG` or `--log-file`) and must never be committed to the public repo.
 *
 * Usage:
 *   node content/scripts/outreach-pr.mjs --check --repo owner/repo [--target-langs all|zh|zh,ja] [--log-file <path>] [--json]
 *   node content/scripts/outreach-pr.mjs --prepare --repo owner/repo [--workdir /tmp/zdoc-outreach/...] [--branch docs/add-zdoc-translations] [--json]
 *   node content/scripts/outreach-pr.mjs --submit --repo owner/repo --workdir <dir> --title "..." --body-file <path> [--langs ...] [--log-file <path>] [--confirm] [--json]
 *   node content/scripts/outreach-pr.mjs --record --repo owner/repo --pr-url <url> [--status open|merged|closed] [--langs ...] [--log-file <path>]
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ghRequest } from "./lib/github-client.mjs";
import { isValidSlug } from "./lib/issue-templates.mjs";
import {
  MIN_README_BYTES,
  SUPPORTED_LANGS,
  SUPPORTED_LANG_SET,
  detectNativeLangReadmes,
  guessSourceLang,
  readmeContainsRepoZdocLink,
} from "./lib/readme-utils.mjs";
import { CONTENT_ROOT, findRegistryEntry, readRegistry } from "./lib/registry.mjs";

const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
export const DEFAULT_OUTREACH_LOG_PATH = path.join(REPO_ROOT, ".local", "outreach-log.json");

export function resolveOutreachLogPath(explicitPath = "", env = process.env) {
  if (explicitPath && String(explicitPath).trim()) {
    return path.resolve(String(explicitPath).trim());
  }
  const envPath = env?.ZDOC_OUTREACH_LOG ? String(env.ZDOC_OUTREACH_LOG).trim() : "";
  if (envPath) {
    return path.resolve(envPath);
  }
  return DEFAULT_OUTREACH_LOG_PATH;
}

export const OUTREACH_LOG_PATH = resolveOutreachLogPath();
const DEFAULT_BRANCH_NAME = "docs/add-zdoc-translations";
const DEFAULT_MAX_BYTES = 102400;

export function parseArgs(argv) {
  const args = {
    mode: "",
    repo: "",
    targetLangs: "all",
    workdir: "",
    branch: DEFAULT_BRANCH_NAME,
    title: "",
    bodyFile: "",
    langs: [],
    prUrl: "",
    status: "open",
    notes: "",
    logFile: "",
    confirm: false,
    skipLiveCheck: false,
    json: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check") args.mode = "check";
    else if (a === "--prepare") args.mode = "prepare";
    else if (a === "--submit") args.mode = "submit";
    else if (a === "--record") args.mode = "record";
    else if (a === "--repo" && argv[i + 1]) args.repo = argv[++i].trim();
    else if (a === "--target-langs" && argv[i + 1]) args.targetLangs = argv[++i].trim().toLowerCase();
    else if (a === "--workdir" && argv[i + 1]) args.workdir = path.resolve(argv[++i].trim());
    else if (a === "--branch" && argv[i + 1]) args.branch = argv[++i].trim();
    else if (a === "--title" && argv[i + 1]) args.title = argv[++i];
    else if (a === "--body-file" && argv[i + 1]) args.bodyFile = path.resolve(argv[++i].trim());
    else if (a === "--langs" && argv[i + 1]) {
      for (const part of argv[++i].split(",")) {
        const code = part.trim().toLowerCase();
        if (code && SUPPORTED_LANG_SET.has(code) && !args.langs.includes(code)) args.langs.push(code);
      }
    } else if (a === "--pr-url" && argv[i + 1]) args.prUrl = argv[++i].trim();
    else if (a === "--status" && argv[i + 1]) args.status = argv[++i].trim().toLowerCase();
    else if (a === "--notes" && argv[i + 1]) args.notes = argv[++i].trim();
    else if (a === "--log-file" && argv[i + 1]) args.logFile = argv[++i].trim();
    else if (a === "--confirm") args.confirm = true;
    else if (a === "--skip-live-check") args.skipLiveCheck = true;
    else if (a === "--json") args.json = true;
  }
  return args;
}

export function resolveGitBinary() {
  for (const bin of ["/opt/homebrew/bin/git", "/Library/Developer/CommandLineTools/usr/bin/git", "git"]) {
    const res = spawnSync(bin, ["--version"], { encoding: "utf8" });
    if (!res.error && res.status === 0) return bin;
  }
  throw new Error("git binary not found");
}

function runCmd(bin, cmdArgs, options = {}) {
  const res = spawnSync(bin, cmdArgs, { encoding: "utf8", ...options });
  if (res.error) throw res.error;
  return res;
}

export function readOutreachLog(logPath = resolveOutreachLogPath()) {
  if (!fs.existsSync(logPath)) {
    return { schema_version: 1, entries: [] };
  }
  const parsed = JSON.parse(fs.readFileSync(logPath, "utf8"));
  return {
    schema_version: parsed.schema_version ?? 1,
    entries: Array.isArray(parsed.entries) ? parsed.entries : [],
  };
}

export function writeOutreachLog(log, logPath = resolveOutreachLogPath()) {
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  fs.writeFileSync(logPath, formatOutreachLog(log), "utf8");
  return logPath;
}

function formatLogPathForDisplay(logPath) {
  const rel = path.relative(process.cwd(), logPath);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel) ? rel : logPath;
}

export function formatOutreachLog(log) {
  return `${JSON.stringify(
    {
      schema_version: log.schema_version ?? 1,
      entries: Array.isArray(log.entries) ? log.entries : [],
    },
    null,
    2
  )}\n`;
}

export function upsertOutreachLog(log, record) {
  const slugLower = String(record.repo || "").toLowerCase();
  const existingIdx = log.entries.findIndex((e) => String(e.repo || "").toLowerCase() === slugLower);
  const nextEntry = {
    repo: record.repo,
    pr_url: record.pr_url || "",
    status: record.status || "open",
    target_langs: Array.isArray(record.target_langs) ? [...record.target_langs].sort() : [],
    actor: record.actor || "",
    submitted_at: record.submitted_at || new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    ...(record.notes ? { notes: record.notes } : {}),
  };

  if (existingIdx >= 0) {
    log.entries[existingIdx] = { ...log.entries[existingIdx], ...nextEntry };
    return { action: "updated", entry: log.entries[existingIdx] };
  }
  log.entries.push(nextEntry);
  return { action: "created", entry: nextEntry };
}

/**
 * Computes which zdoc.app languages should be proposed in an outreach PR:
 *   - Starts from requested langs (or all 8 non-source langs when "all")
 *   - Excludes `sourceLang`
 *   - Excludes languages the upstream repo already maintains natively (so we never overwrite native translations)
 */
export function buildRecommendedOutreachLangs(requestedOption, sourceLang, nativeLangs = []) {
  const validSource = SUPPORTED_LANG_SET.has(sourceLang) ? sourceLang : "en";
  const nativeSet = new Set((nativeLangs || []).map((l) => String(l).toLowerCase()));

  let desired;
  if (!requestedOption || requestedOption === "all") {
    desired = SUPPORTED_LANGS.filter((l) => l !== validSource);
  } else if (Array.isArray(requestedOption)) {
    desired = requestedOption.filter((l) => SUPPORTED_LANG_SET.has(l) && l !== validSource);
  } else {
    desired = String(requestedOption)
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((l) => SUPPORTED_LANG_SET.has(l) && l !== validSource);
  }

  const dedupDesired = [...new Set(desired)].sort();
  const excludedNative = dedupDesired.filter((l) => nativeSet.has(l));
  const recommended = dedupDesired.filter((l) => !nativeSet.has(l));

  return {
    desired: dedupDesired,
    excluded_native: excludedNative,
    recommended,
  };
}

async function probeLiveZdocUrls(owner, repo, langs) {
  const results = [];
  for (const lang of langs) {
    const url = `https://zdoc.app/${lang}/${owner}/${repo}`;
    try {
      let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15000) });
      if (res.status === 405) {
        res = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000) });
      }
      results.push({ lang, url, status: res.status, ok: res.status === 200 });
    } catch (err) {
      results.push({ lang, url, status: 0, ok: false, error: err.message });
    }
  }
  return results;
}

async function fetchRootEntries(owner, repo) {
  try {
    const entries = await ghRequest(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`, {
      allow404: true,
    });
    if (!Array.isArray(entries)) return [];
    return entries.filter((e) => e && typeof e.name === "string").map((e) => ({ name: e.name, type: e.type }));
  } catch {
    return [];
  }
}

async function searchExistingZdocPrs(owner, repo) {
  try {
    const q = encodeURIComponent(`repo:${owner}/${repo} type:pr zdoc.app`);
    const data = await ghRequest(`/search/issues?q=${q}&per_page=10`, { allow404: true });
    if (!Array.isArray(data?.items)) return [];
    return data.items.map((item) => ({
      number: item.number,
      title: item.title,
      state: item.state,
      url: item.html_url,
      created_at: item.created_at,
    }));
  } catch {
    return [];
  }
}

function getGhAuthenticatedActor() {
  const res = runCmd("gh", ["api", "user", "--jq", ".login"]);
  if (res.status !== 0 || !res.stdout.trim()) {
    throw new Error(
      `gh CLI is not authenticated (run \`gh auth login\` first): ${(res.stderr || "").trim()}`
    );
  }
  return res.stdout.trim();
}

async function cmdCheck(args) {
  if (!isValidSlug(args.repo)) {
    throw new Error(`Invalid --repo slug: "${args.repo}"`);
  }
  const [reqOwner, reqRepo] = args.repo.split("/");

  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) {
    throw new Error(`Upstream repository not found: ${args.repo}`);
  }

  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;

  const blockers = [];
  const warnings = [];

  if (info.private || info.archived || info.disabled) {
    blockers.push("repo_unavailable_or_archived");
  }
  if (info.fork) {
    warnings.push("repo_is_fork");
  }

  const readmeInfo = await ghRequest(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
    { allow404: true }
  );
  if (!readmeInfo?.content) {
    blockers.push("no_readme");
  }

  const readmeText = readmeInfo?.content ? Buffer.from(readmeInfo.content, "base64").toString("utf8") : "";
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");
  if (readmeBytes < MIN_README_BYTES) {
    blockers.push(`readme_too_short (${readmeBytes} B)`);
  } else if (readmeBytes > DEFAULT_MAX_BYTES) {
    warnings.push(`readme_large (${(readmeBytes / 1024).toFixed(1)} KB)`);
  }

  const hasZdocLink =
    readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
    readmeContainsRepoZdocLink(readmeText, reqOwner, reqRepo);
  if (hasZdocLink) {
    blockers.push("already_has_zdoc_link");
  }

  const rootEntries = await fetchRootEntries(canonicalOwner, canonicalRepo);
  const rootFileNames = rootEntries.filter((e) => e.type === "file").map((e) => e.name);
  const contributingFiles = rootFileNames.filter((n) => /^contributing/i.test(n));

  const sourceLang = guessSourceLang(readmeText);
  const nativeInfo = detectNativeLangReadmes(readmeText, rootFileNames, [canonicalSlug, args.repo]);
  const langPlan = buildRecommendedOutreachLangs(args.targetLangs, sourceLang, nativeInfo.langs);
  if (langPlan.recommended.length === 0) {
    blockers.push("all_requested_langs_already_maintained_natively");
  }

  const existingPrs = await searchExistingZdocPrs(canonicalOwner, canonicalRepo);
  if (existingPrs.length > 0) {
    blockers.push(`existing_zdoc_pr_found (${existingPrs.map((p) => `#${p.number}:${p.state}`).join(", ")})`);
  }

  const logPath = resolveOutreachLogPath(args.logFile);
  const outreachLog = readOutreachLog(logPath);
  const logEntry =
    outreachLog.entries.find((e) => String(e.repo || "").toLowerCase() === canonicalSlug.toLowerCase()) || null;
  if (logEntry) {
    blockers.push(`already_in_outreach_log (status=${logEntry.status}, pr=${logEntry.pr_url || "n/a"})`);
  }

  const registry = readRegistry();
  const regEntry = findRegistryEntry(registry, canonicalSlug) || findRegistryEntry(registry, args.repo) || null;

  let liveChecks = [];
  if (!args.skipLiveCheck && langPlan.recommended.length > 0) {
    liveChecks = await probeLiveZdocUrls(canonicalOwner, canonicalRepo, langPlan.recommended);
  }
  const allLiveOk = liveChecks.length > 0 && liveChecks.every((c) => c.ok);

  const payload = {
    repo: canonicalSlug,
    stars: info.stargazers_count ?? 0,
    default_branch: info.default_branch || "main",
    readme_path: readmeInfo?.path || "README.md",
    readme_bytes: readmeBytes,
    detected_source_lang: sourceLang,
    has_zdoc_link: hasZdocLink,
    native_readme_langs: nativeInfo.langs,
    native_readme_matches: nativeInfo.matchesByLang,
    contributing_files: contributingFiles,
    recommended_zdoc_langs: langPlan.recommended,
    excluded_native_langs: langPlan.excluded_native,
    existing_zdoc_prs: existingPrs,
    outreach_log_entry: logEntry,
    registry_status: regEntry
      ? {
          in_registry: true,
          enabled: regEntry.enabled !== false,
          has_zdoc_link: Boolean(regEntry.has_zdoc_link),
          target_langs: regEntry.target_langs || null,
          origin: regEntry.origin || null,
          preview_since: regEntry.preview_since || null,
        }
      : { in_registry: false },
    live_checks: liveChecks,
    all_live_200: allLiveOk,
    eligible_for_preonboard: blockers.length === 0,
    ready_for_pr: blockers.length === 0 && allLiveOk,
    blockers,
    warnings,
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`=== outreach-pr check: ${payload.repo} (${payload.stars}★, ${(readmeBytes / 1024).toFixed(1)} KB) ===`);
  console.log(`  Source lang:        ${payload.detected_source_lang}`);
  console.log(`  Native READMEs:     ${payload.native_readme_langs.join(", ") || "(none)"}`);
  console.log(`  Recommended zdoc:   ${payload.recommended_zdoc_langs.join(", ") || "(none)"}`);
  console.log(`  Registry:           ${payload.registry_status.in_registry ? `indexed (langs=${payload.registry_status.target_langs?.join(",") || "all(8)"})` : "not indexed"}`);
  console.log(`  Live zdoc.app 200:  ${liveChecks.filter((c) => c.ok).length}/${liveChecks.length}`);
  console.log(`  Pre-onboard ready:  ${payload.eligible_for_preonboard}`);
  console.log(`  PR submit ready:    ${payload.ready_for_pr}`);
  if (blockers.length > 0) console.log(`  Blockers:           ${blockers.join("; ")}`);
  if (warnings.length > 0) console.log(`  Warnings:           ${warnings.join("; ")}`);
}

async function cmdPrepare(args) {
  if (!isValidSlug(args.repo)) {
    throw new Error(`Invalid --repo slug: "${args.repo}"`);
  }

  const actor = getGhAuthenticatedActor();
  const git = resolveGitBinary();

  const [reqOwner, reqRepo] = args.repo.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) throw new Error(`Upstream repository not found: ${args.repo}`);

  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const defaultBranch = info.default_branch || "main";

  const workdir =
    args.workdir || path.join(os.tmpdir(), "zdoc-outreach", `${canonicalOwner}__${canonicalRepo}`);
  fs.mkdirSync(path.dirname(workdir), { recursive: true });

  // Ensure user's fork exists on GitHub via gh CLI (never uses content/.env token)
  const forkRes = runCmd("gh", ["repo", "fork", canonicalSlug, "--clone=false"]);
  if (forkRes.status !== 0 && !/already exists/i.test(forkRes.stderr || "")) {
    throw new Error(`gh repo fork failed: ${(forkRes.stderr || forkRes.stdout || "").trim()}`);
  }

  const forkSlug = `${actor}/${canonicalRepo}`;
  const upstreamUrl = `https://github.com/${canonicalSlug}.git`;
  const forkUrl = `https://github.com/${forkSlug}.git`;

  if (!fs.existsSync(path.join(workdir, ".git"))) {
    const cloneRes = runCmd("gh", ["repo", "clone", forkSlug, workdir, "--", "--depth", "1"]);
    if (cloneRes.status !== 0) {
      throw new Error(`gh repo clone failed: ${(cloneRes.stderr || cloneRes.stdout || "").trim()}`);
    }
    runCmd(git, ["remote", "add", "upstream", upstreamUrl], { cwd: workdir });
  } else {
    const hasUpstream = runCmd(git, ["remote", "get-url", "upstream"], { cwd: workdir }).status === 0;
    if (!hasUpstream) {
      runCmd(git, ["remote", "add", "upstream", upstreamUrl], { cwd: workdir });
    }
  }

  const fetchRes = runCmd(git, ["fetch", "--depth", "1", "upstream", defaultBranch], { cwd: workdir });
  if (fetchRes.status !== 0) {
    throw new Error(`git fetch upstream failed: ${(fetchRes.stderr || "").trim()}`);
  }

  const checkoutRes = runCmd(git, ["checkout", "-B", args.branch, `upstream/${defaultBranch}`], { cwd: workdir });
  if (checkoutRes.status !== 0) {
    throw new Error(`git checkout failed: ${(checkoutRes.stderr || "").trim()}`);
  }

  const readmeCandidates = ["README.md", "readme.md", "Readme.md", "docs/README.md"];
  const readmeFile = readmeCandidates.find((f) => fs.existsSync(path.join(workdir, f))) || "README.md";
  const contributingCandidates = [
    "CONTRIBUTING.md",
    ".github/CONTRIBUTING.md",
    ".github/pull_request_template.md",
    ".github/PULL_REQUEST_TEMPLATE.md",
  ].filter((f) => fs.existsSync(path.join(workdir, f)));

  const payload = {
    repo: canonicalSlug,
    actor,
    fork: forkSlug,
    fork_url: forkUrl,
    default_branch: defaultBranch,
    branch: args.branch,
    workdir,
    readme_path: path.join(workdir, readmeFile),
    readme_rel_path: readmeFile,
    contributing_paths: contributingCandidates.map((f) => path.join(workdir, f)),
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`[outreach-pr] Prepared isolated workspace for ${canonicalSlug} as @${actor}:`);
  console.log(`  Workdir:      ${workdir}`);
  console.log(`  Branch:       ${args.branch} (based on upstream/${defaultBranch})`);
  console.log(`  README:       ${payload.readme_path}`);
  if (payload.contributing_paths.length > 0) {
    console.log(`  Guidelines:   ${payload.contributing_paths.join(", ")}`);
  }
}

async function cmdSubmit(args) {
  if (!isValidSlug(args.repo)) throw new Error(`Invalid --repo slug: "${args.repo}"`);
  if (!args.workdir || !fs.existsSync(path.join(args.workdir, ".git"))) {
    throw new Error(`Invalid --workdir (git repo not found): ${args.workdir}`);
  }
  if (!args.title.trim()) throw new Error("Missing --title");
  if (!args.bodyFile || !fs.existsSync(args.bodyFile)) {
    throw new Error(`Missing or unreadable --body-file: ${args.bodyFile}`);
  }

  const actor = getGhAuthenticatedActor();
  const git = resolveGitBinary();

  const [reqOwner, reqRepo] = args.repo.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) throw new Error(`Upstream repository not found: ${args.repo}`);
  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const defaultBranch = info.default_branch || "main";

  const branchRes = runCmd(git, ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: args.workdir });
  const branch = branchRes.stdout.trim();
  if (!branch || branch === defaultBranch || branch === "HEAD") {
    throw new Error(`Refusing to submit from branch "${branch}" (expected a dedicated feature branch).`);
  }

  const statusRes = runCmd(git, ["status", "--porcelain"], { cwd: args.workdir });
  const dirtyFiles = statusRes.stdout
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.slice(3).trim());
  const committedDiffRes = runCmd(git, ["diff", "--name-only", `upstream/${defaultBranch}...HEAD`], {
    cwd: args.workdir,
  });
  const committedFiles = committedDiffRes.stdout.split(/\r?\n/).filter(Boolean);
  const touchedFiles = [...new Set([...dirtyFiles, ...committedFiles])];

  if (touchedFiles.length === 0) {
    throw new Error("No changes detected in --workdir. Edit the README before submitting.");
  }
  const nonReadmeFiles = touchedFiles.filter((f) => !/(^|\/)readme\.md$/i.test(f));
  if (nonReadmeFiles.length > 0) {
    throw new Error(`Guardrail: outreach PR may only modify README.md; found unexpected files: ${nonReadmeFiles.join(", ")}`);
  }

  const diffPreview = runCmd(
    git,
    dirtyFiles.length > 0 ? ["diff"] : ["diff", `upstream/${defaultBranch}...HEAD`],
    { cwd: args.workdir }
  ).stdout;
  const bodyText = fs.readFileSync(args.bodyFile, "utf8");

  let liveChecks = [];
  if (!args.skipLiveCheck && args.langs.length > 0) {
    liveChecks = await probeLiveZdocUrls(canonicalOwner, canonicalRepo, args.langs);
    const failedLive = liveChecks.filter((c) => !c.ok);
    if (failedLive.length > 0) {
      throw new Error(
        `Live zdoc.app 200 check failed before PR submission: ${failedLive.map((f) => `${f.url} (${f.status})`).join(", ")}`
      );
    }
  }

  if (!args.confirm) {
    const preview = {
      dry_run: true,
      repo: canonicalSlug,
      actor,
      base: defaultBranch,
      head: `${actor}:${branch}`,
      touched_files: touchedFiles,
      langs: args.langs,
      live_checks_passed: liveChecks.every((c) => c.ok),
      title: args.title,
      body: bodyText,
      diff: diffPreview,
    };
    if (args.json) {
      console.log(JSON.stringify(preview, null, 2));
      return;
    }
    console.log("=== DRY-RUN PREVIEW (pass --confirm after human approval to push & create PR) ===");
    console.log(`Actor:   @${actor}`);
    console.log(`Target:  ${canonicalSlug} (${defaultBranch}) <- ${actor}:${branch}`);
    console.log(`Files:   ${touchedFiles.join(", ")}`);
    console.log(`Title:   ${args.title}`);
    console.log("\n--- PR Body ---\n" + bodyText.trim());
    console.log("\n--- README Diff ---\n" + diffPreview.trim());
    return;
  }

  if (dirtyFiles.length > 0) {
    runCmd(git, ["add", ...dirtyFiles], { cwd: args.workdir });
    const commitRes = runCmd(git, ["commit", "-m", args.title], { cwd: args.workdir });
    if (commitRes.status !== 0) {
      throw new Error(`git commit failed: ${(commitRes.stderr || commitRes.stdout || "").trim()}`);
    }
  }

  const pushRes = runCmd(git, ["push", "-u", "origin", branch], { cwd: args.workdir });
  if (pushRes.status !== 0) {
    throw new Error(`git push failed: ${(pushRes.stderr || pushRes.stdout || "").trim()}`);
  }

  const prRes = runCmd(
    "gh",
    [
      "pr",
      "create",
      "--repo",
      canonicalSlug,
      "--base",
      defaultBranch,
      "--head",
      `${actor}:${branch}`,
      "--title",
      args.title,
      "--body-file",
      args.bodyFile,
    ],
    { cwd: args.workdir }
  );
  if (prRes.status !== 0) {
    throw new Error(`gh pr create failed: ${(prRes.stderr || prRes.stdout || "").trim()}`);
  }

  const prUrl = prRes.stdout.trim().split(/\r?\n/).pop() || "";
  const logPath = resolveOutreachLogPath(args.logFile);
  const log = readOutreachLog(logPath);
  upsertOutreachLog(log, {
    repo: canonicalSlug,
    pr_url: prUrl,
    status: "open",
    target_langs: args.langs,
    actor,
    notes: args.notes,
  });
  writeOutreachLog(log, logPath);
  const displayLogPath = formatLogPathForDisplay(logPath);

  const payload = {
    dry_run: false,
    repo: canonicalSlug,
    actor,
    pr_url: prUrl,
    langs: args.langs,
    logged_to: displayLogPath,
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`[outreach-pr] Created PR as @${actor}: ${prUrl}`);
  console.log(`[outreach-pr] Recorded in local private log (${displayLogPath}, gitignored).`);
}

function cmdRecord(args) {
  if (!isValidSlug(args.repo)) throw new Error(`Invalid --repo slug: "${args.repo}"`);
  const logPath = resolveOutreachLogPath(args.logFile);
  const log = readOutreachLog(logPath);
  const outcome = upsertOutreachLog(log, {
    repo: args.repo,
    pr_url: args.prUrl,
    status: args.status,
    target_langs: args.langs,
    notes: args.notes,
  });
  writeOutreachLog(log, logPath);
  const displayLogPath = formatLogPathForDisplay(logPath);

  if (args.json) {
    console.log(JSON.stringify({ ...outcome, path: logPath }, null, 2));
    return;
  }
  console.log(`[outreach-pr] ${outcome.action === "created" ? "Added" : "Updated"} ${args.repo} in local private log (${displayLogPath}, status=${outcome.entry.status}).`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.mode === "check") await cmdCheck(args);
  else if (args.mode === "prepare") await cmdPrepare(args);
  else if (args.mode === "submit") await cmdSubmit(args);
  else if (args.mode === "record") cmdRecord(args);
  else {
    console.error(
      "Usage:\n" +
        "  node content/scripts/outreach-pr.mjs --check --repo owner/repo [--target-langs all|zh] [--json]\n" +
        "  node content/scripts/outreach-pr.mjs --prepare --repo owner/repo [--branch <name>] [--json]\n" +
        "  node content/scripts/outreach-pr.mjs --submit --repo owner/repo --workdir <dir> --title \"...\" --body-file <path> [--langs ...] [--confirm]\n" +
        "  node content/scripts/outreach-pr.mjs --record --repo owner/repo --pr-url <url> [--status open|merged|closed]"
    );
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[outreach-pr] Fatal:", err.message || err);
    process.exit(1);
  });
}
