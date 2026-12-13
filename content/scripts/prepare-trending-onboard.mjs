#!/usr/bin/env node
/**
 * Deterministic filter & pre-onboarding preparer for GitHub Trending repositories (Phase 1: EN -> ZH).
 *
 * Scans the latest (or specified) `content/trending/YYYY/MM/YYYY-MM-DD.json` snapshot and selects
 * eligible repositories not yet in `content/registry.json`:
 *   1. Public, non-archived, non-disabled with a README in [500 B, maxBytes] (default 100 KB)
 *   2. Source README detected as English (`source.lang === "en"`)
 *   3. No native Chinese README detected (neither root-level `README_zh*.md` nor linked in README)
 *
 * With `--apply`:
 *   - Appends each eligible repo to the end of `content/registry.json` with:
 *       enabled: true, featured: false, has_zdoc_link: false,
 *       target_langs: ["zh"], preview_since: YYYY-MM-DD, origin: "trending"
 *   - Writes `content/repos/{owner}/{repo}/source/README.md` and `meta.json`
 *     (reusing all 9-language `descriptions` already translated in the Trending snapshot)
 *
 * Usage:
 *   node content/scripts/prepare-trending-onboard.mjs                  # dry-run summary
 *   node content/scripts/prepare-trending-onboard.mjs --json           # dry-run JSON
 *   node content/scripts/prepare-trending-onboard.mjs --apply --json   # register all eligible + pre-sync source
 *   node content/scripts/prepare-trending-onboard.mjs --apply --repo owner/repo --json  # single-repo atomic apply
 *   node content/scripts/prepare-trending-onboard.mjs --date 2026-12-13 --max-bytes 102400 --apply
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ghRequest } from "./lib/github-client.mjs";
import {
  MIN_README_BYTES,
  SUPPORTED_LANGS,
  guessSourceLang,
  hasNativeChineseReadme,
  readmeContainsRepoZdocLink,
} from "./lib/readme-utils.mjs";
import {
  CONTENT_ROOT,
  REGISTRY_PATH,
  REPOS_DIR,
  findRegistryEntry,
  formatRegistry,
  readRegistry,
} from "./lib/registry.mjs";

const TRENDING_DIR = path.join(CONTENT_ROOT, "trending");
const DEFAULT_MAX_BYTES = 102400;

function parseArgs(argv) {
  const args = {
    date: "",
    repos: [],
    maxBytes: DEFAULT_MAX_BYTES,
    apply: false,
    json: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--date" && argv[i + 1]) {
      args.date = argv[++i].trim();
    } else if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i].trim().toLowerCase());
    } else if (a === "--max-bytes" && argv[i + 1]) {
      args.maxBytes = Math.max(MIN_README_BYTES, Number(argv[++i]) || DEFAULT_MAX_BYTES);
    } else if (a === "--apply") {
      args.apply = true;
    } else if (a === "--json") {
      args.json = true;
    }
  }
  return args;
}

function findLatestTrendingFile() {
  if (!fs.existsSync(TRENDING_DIR)) return null;
  const years = fs
    .readdirSync(TRENDING_DIR)
    .filter((d) => /^\d{4}$/.test(d))
    .sort()
    .reverse();

  for (const year of years) {
    const yearDir = path.join(TRENDING_DIR, year);
    if (!fs.statSync(yearDir).isDirectory()) continue;
    const months = fs
      .readdirSync(yearDir)
      .filter((d) => /^\d{2}$/.test(d))
      .sort()
      .reverse();

    for (const month of months) {
      const monthDir = path.join(yearDir, month);
      if (!fs.statSync(monthDir).isDirectory()) continue;
      const days = fs
        .readdirSync(monthDir)
        .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
        .sort()
        .reverse();

      if (days.length > 0) {
        return path.join(monthDir, days[0]);
      }
    }
  }
  return null;
}

function resolveTrendingFile(dateArg) {
  if (!dateArg) return findLatestTrendingFile();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateArg)) {
    throw new Error(`Invalid --date "${dateArg}"; expected YYYY-MM-DD.`);
  }
  const [y, m] = dateArg.split("-");
  const target = path.join(TRENDING_DIR, y, m, `${dateArg}.json`);
  if (!fs.existsSync(target)) {
    throw new Error(`Trending snapshot not found: ${target}`);
  }
  return target;
}

async function fetchRootFileNames(owner, repo) {
  try {
    const entries = await ghRequest(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`,
      { allow404: true }
    );
    if (!Array.isArray(entries)) return [];
    return entries.filter((e) => e && e.type === "file" && typeof e.name === "string").map((e) => e.name);
  } catch {
    return [];
  }
}

async function fetchReadmeCommittedAt(owner, repo, readmePath, defaultBranch, fallbackIso) {
  try {
    const commits = await ghRequest(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits?path=${encodeURIComponent(readmePath)}&sha=${encodeURIComponent(defaultBranch)}&per_page=1`,
      { allow404: true }
    );
    const ts = commits?.[0]?.commit?.committer?.date || commits?.[0]?.commit?.author?.date;
    if (ts) return ts;
  } catch {
    // Non-fatal fallback
  }
  return fallbackIso || new Date().toISOString();
}

function buildDescriptionsFromTrending(item, repoInfoDesc) {
  const out = {};
  const srcDesc = typeof repoInfoDesc === "string" ? repoInfoDesc.trim() : "";
  const fallbackDesc = typeof item?.description === "string" ? item.description.trim() : "";
  const canonicalEn = srcDesc || fallbackDesc;

  if (!canonicalEn) {
    for (const lang of SUPPORTED_LANGS) out[lang] = "";
    return { descriptions: out, missingDescLangs: [] };
  }

  const trendingDescs = item?.descriptions && typeof item.descriptions === "object" ? item.descriptions : {};
  for (const lang of SUPPORTED_LANGS) {
    if (typeof trendingDescs[lang] === "string" && trendingDescs[lang].trim()) {
      out[lang] = trendingDescs[lang].trim();
    }
  }
  if (!out.en) {
    out.en = canonicalEn;
  }
  const missingDescLangs = SUPPORTED_LANGS.filter((l) => !out[l] || !out[l].trim());
  return { descriptions: out, missingDescLangs };
}

async function inspectTrendingCandidate(item, registry, maxBytes) {
  const reqSlug = `${item.owner}/${item.repo}`;
  if (findRegistryEntry(registry, reqSlug)) {
    return { status: "skipped", repo: reqSlug, reason: "already_in_registry" };
  }

  const info = await ghRequest(
    `/repos/${encodeURIComponent(item.owner)}/${encodeURIComponent(item.repo)}`,
    { allow404: true }
  );
  if (!info) {
    return { status: "skipped", repo: reqSlug, reason: "not_found" };
  }

  const canonicalOwner = info.owner?.login || item.owner;
  const canonicalRepo = info.name || item.repo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;

  if (findRegistryEntry(registry, canonicalSlug)) {
    return { status: "skipped", repo: canonicalSlug, reason: "already_in_registry" };
  }

  if (info.private || info.archived || info.disabled) {
    return { status: "skipped", repo: canonicalSlug, reason: "repo_unavailable" };
  }

  const readmeInfo = await ghRequest(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
    { allow404: true }
  );
  if (!readmeInfo?.content) {
    return { status: "skipped", repo: canonicalSlug, reason: "no_readme" };
  }

  const readmeText = Buffer.from(readmeInfo.content, "base64").toString("utf8");
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");
  if (readmeBytes < MIN_README_BYTES) {
    return {
      status: "skipped",
      repo: canonicalSlug,
      reason: "readme_too_short",
      readme_bytes: readmeBytes,
    };
  }
  if (readmeBytes > maxBytes) {
    return {
      status: "skipped",
      repo: canonicalSlug,
      reason: "readme_too_large",
      readme_bytes: readmeBytes,
    };
  }

  const sourceLang = guessSourceLang(readmeText);
  if (sourceLang !== "en") {
    return {
      status: "skipped",
      repo: canonicalSlug,
      reason: "non_english_source",
      source_lang: sourceLang,
      readme_bytes: readmeBytes,
    };
  }

  const rootFiles = await fetchRootFileNames(canonicalOwner, canonicalRepo);
  const nativeZh = hasNativeChineseReadme(readmeText, rootFiles, [canonicalSlug, reqSlug]);
  if (nativeZh.detected) {
    return {
      status: "skipped",
      repo: canonicalSlug,
      reason: "has_native_zh_readme",
      native_zh_matches: nativeZh.matches,
      readme_bytes: readmeBytes,
    };
  }

  const hasZdocLink =
    readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
    readmeContainsRepoZdocLink(readmeText, item.owner, item.repo);

  const { descriptions, missingDescLangs } = buildDescriptionsFromTrending(
    item,
    typeof info.description === "string" ? info.description.trim() : ""
  );

  return {
    status: "eligible",
    repo: canonicalSlug,
    trending_slug: reqSlug,
    owner: canonicalOwner,
    name: canonicalRepo,
    default_branch: info.default_branch || "main",
    stargazers_count: Number(info.stargazers_count) || item.stars || 0,
    topics: Array.isArray(info.topics) ? info.topics : [],
    description: typeof info.description === "string" ? info.description.trim() : "",
    descriptions,
    missing_description_langs: missingDescLangs,
    pushed_at: typeof info.pushed_at === "string" ? info.pushed_at : "",
    readme_path: readmeInfo.path || "README.md",
    readme_sha: readmeInfo.sha,
    readme_bytes: readmeBytes,
    readme_text: readmeText,
    source_lang: "en",
    has_zdoc_link: hasZdocLink,
    trending_item: item,
  };
}

function writePreparedRepo(candidate, registry, todayIso, committedAt) {
  const entry = {
    owner: candidate.owner,
    repo: candidate.name,
    enabled: true,
    featured: false,
    has_zdoc_link: candidate.has_zdoc_link,
    preserve_terms: [],
    target_langs: ["zh"],
    origin: "trending",
  };
  if (!candidate.has_zdoc_link) {
    entry.preview_since = todayIso;
  }

  registry.repos.push(entry);

  const repoDir = path.join(REPOS_DIR, candidate.owner, candidate.name);
  const sourcePath = path.join(repoDir, "source", "README.md");
  const translationsDir = path.join(repoDir, "translations");
  const metaPath = path.join(repoDir, "meta.json");

  fs.mkdirSync(path.dirname(sourcePath), { recursive: true });
  fs.mkdirSync(translationsDir, { recursive: true });
  fs.writeFileSync(sourcePath, candidate.readme_text, "utf8");

  const meta = {
    schema_version: 1,
    owner: candidate.owner,
    repo: candidate.name,
    default_branch: candidate.default_branch,
    stargazers_count: candidate.stargazers_count,
    topics: candidate.topics,
    featured: false,
    has_zdoc_link: candidate.has_zdoc_link,
    source: {
      lang: "en",
      path: candidate.readme_path,
      sha: candidate.readme_sha,
      committed_at: committedAt,
    },
    descriptions: candidate.descriptions,
    translations: {},
  };

  fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const trendingFile = resolveTrendingFile(args.date);
  if (!trendingFile) {
    console.error("[trending-onboard] No trending snapshot found under content/trending/.");
    process.exit(1);
  }

  const trendingData = JSON.parse(fs.readFileSync(trendingFile, "utf8"));
  const registry = readRegistry();
  const todayIso = new Date().toISOString().slice(0, 10);

  const eligible = [];
  const skipped = [];
  const errors = [];

  const wantedRepos = args.repos.length > 0 ? new Set(args.repos) : null;
  const matchedWanted = new Set();
  const candidateItems = (trendingData.repos || []).filter((item) => {
    if (!item?.owner || !item?.repo) return false;
    if (!wantedRepos) return true;
    const key = `${item.owner}/${item.repo}`.toLowerCase();
    if (wantedRepos.has(key)) {
      matchedWanted.add(key);
      return true;
    }
    return false;
  });

  if (wantedRepos) {
    for (const req of wantedRepos) {
      if (!matchedWanted.has(req)) {
        errors.push({
          repo: req,
          error: `Not found in trending snapshot (${trendingData.date})`,
        });
      }
    }
  }

  for (const item of candidateItems) {
    try {
      const res = await inspectTrendingCandidate(item, registry, args.maxBytes);
      if (res.status === "eligible") {
        if (args.apply) {
          const committedAt = await fetchReadmeCommittedAt(
            res.owner,
            res.name,
            res.readme_path,
            res.default_branch,
            res.pushed_at
          );
          writePreparedRepo(res, registry, todayIso, committedAt);
        }
        eligible.push({
          repo: res.repo,
          trending_slug: res.trending_slug,
          readme_bytes: res.readme_bytes,
          stars: res.stargazers_count,
          has_zdoc_link: res.has_zdoc_link,
          target_langs: ["zh"],
          missing_description_langs: res.missing_description_langs,
          applied: args.apply,
        });
      } else {
        skipped.push(res);
      }
    } catch (err) {
      errors.push({
        repo: `${item.owner}/${item.repo}`,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  if (args.apply && eligible.length > 0) {
    fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
  }

  const skipCounts = {};
  for (const s of skipped) {
    skipCounts[s.reason] = (skipCounts[s.reason] || 0) + 1;
  }

  const summary = {
    trending_date: trendingData.date,
    trending_file: path.relative(path.resolve(CONTENT_ROOT, ".."), trendingFile),
    apply: args.apply,
    max_bytes: args.maxBytes,
    scanned: candidateItems.length,
    eligible_count: eligible.length,
    skipped_count: skipped.length,
    error_count: errors.length,
    skip_reasons: skipCounts,
    eligible,
    skipped,
    errors,
  };

  if (args.json) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  console.log(
    `[trending-onboard] ${summary.trending_date} (${args.apply ? "APPLY" : "DRY-RUN"}): scanned ${summary.scanned}, eligible ${summary.eligible_count}, skipped ${summary.skipped_count}, errors ${summary.error_count}`
  );
  if (eligible.length > 0) {
    console.log("  Eligible (EN -> ZH):");
    for (const e of eligible) {
      console.log(
        `    + ${e.repo} (${(e.readme_bytes / 1024).toFixed(1)} KB, ★${e.stars})${e.applied ? " [registered & source synced]" : ""}`
      );
    }
  }
  if (skipped.length > 0) {
    console.log("  Skipped:");
    for (const s of skipped) {
      const detail =
        s.reason === "non_english_source"
          ? ` (${s.source_lang})`
          : s.reason === "has_native_zh_readme"
            ? ` (${(s.native_zh_matches || []).join(", ")})`
            : s.reason === "readme_too_large" || s.reason === "readme_too_short"
              ? ` (${s.readme_bytes} B)`
              : "";
      console.log(`    - ${s.repo}: ${s.reason}${detail}`);
    }
  }
  if (errors.length > 0) {
    console.log("  Errors:");
    for (const err of errors) {
      console.log(`    ! ${err.repo}: ${err.error}`);
    }
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((err) => {
    console.error("[trending-onboard] Fatal:", err.message);
    process.exit(1);
  });
}
