#!/usr/bin/env node
/**
 * Zero-dependency upstream README update checker & source sync tool for zdoc-content.
 *
 * Usage:
 *   node scripts/check-updates.mjs
 *   node scripts/check-updates.mjs --repo onlook-dev/onlook --repo HuLaSpark/HuLa
 *   node scripts/check-updates.mjs --repo onlook-dev/onlook --sync-source
 *   node scripts/check-updates.mjs --sync-source --json
 */

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(ROOT, "..");
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const REPOS_DIR = path.join(ROOT, "repos");

function parseArgs(argv) {
  const args = { repos: [], syncSource: false, json: false, concurrency: 5 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i]);
    } else if (a === "--sync-source") {
      args.syncSource = true;
    } else if (a === "--json") {
      args.json = true;
    } else if (a === "--concurrency" && argv[i + 1]) {
      args.concurrency = Math.max(1, Number(argv[++i]) || 5);
    }
  }
  return args;
}

function readTokenFromDotEnv() {
  for (const envPath of [path.join(ROOT, ".env"), path.join(REPO_ROOT, ".env")]) {
    if (!fs.existsSync(envPath)) continue;
    try {
      const content = fs.readFileSync(envPath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx === -1) continue;
        const key = line.slice(0, eqIdx).trim();
        if (key !== "GITHUB_TOKEN") continue;
        let val = line.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (val) return val.trim();
      }
    } catch {
      // Ignore unreadable .env
    }
  }
  return null;
}

function resolveGithubToken() {
  if (process.env.GITHUB_TOKEN?.trim()) return process.env.GITHUB_TOKEN.trim();
  const dotEnvToken = readTokenFromDotEnv();
  if (dotEnvToken) return dotEnvToken;
  try {
    const token = execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] })
      .toString("utf8")
      .trim();
    if (token) return token;
  } catch {
    // Fallback to unauthenticated requests (60 req/hr limit)
  }
  return null;
}

const GITHUB_TOKEN = resolveGithubToken();

async function ghFetch(apiPath) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-content-sync/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }
  const res = await fetch(`https://api.github.com${apiPath}`, { headers });
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`GitHub API ${apiPath} failed (${res.status}): ${text.slice(0, 200)}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

const LATIN_STOPWORDS = {
  en: new Set([
    "the", "and", "for", "with", "this", "that", "from", "your", "are", "you",
    "can", "use", "using", "install", "run", "build", "how", "more", "all", "into",
  ]),
  de: new Set([
    "und", "der", "die", "das", "für", "mit", "ist", "ein", "eine", "nicht",
    "oder", "auf", "aus", "wird", "werden", "sind", "kann", "über", "auch", "zum",
  ]),
  fr: new Set([
    "les", "des", "pour", "avec", "dans", "une", "est", "vous", "sur", "par",
    "nous", "sont", "plus", "tout", "cette", "être", "faire", "peut", "aux", "qui",
  ]),
  es: new Set([
    "los", "las", "para", "con", "una", "por", "del", "que", "como", "más",
    "este", "esta", "son", "puede", "desde", "sobre", "entre", "todos", "hacer", "usar",
  ]),
  pt: new Set([
    "não", "para", "com", "uma", "por", "dos", "das", "que", "como", "mais",
    "você", "este", "esta", "são", "pode", "sobre", "também", "entre", "todos", "usar",
  ]),
};

/**
 * Heuristic for initial source.lang detection on brand-new repos across all 9 supported languages.
 * Agent should still verify source.lang on first ingest.
 */
function guessSourceLang(markdown) {
  // Strip fenced code blocks, inline code, URLs, HTML tags, and markdown link targets before scoring
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\]\([^)]*\)/g, " ");

  const kana = (cleaned.match(/[\u3040-\u30ff]/g) || []).length;
  const hangul = (cleaned.match(/[\uac00-\ud7af]/g) || []).length;
  const cyrillic = (cleaned.match(/[\u0400-\u04ff]/g) || []).length;
  const han = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (cleaned.match(/[A-Za-z]/g) || []).length;

  if (kana >= 20) return "ja";
  if (hangul >= 20) return "ko";
  if (cyrillic >= 40) return "ru";
  if (han >= 40 && han * 3 >= latin) return "zh";

  const words = cleaned.toLowerCase().match(/\p{L}+/gu) || [];
  if (words.length < 15) return "en";

  const scores = { en: 0, de: 0, fr: 0, es: 0, pt: 0 };
  for (const w of words) {
    if (LATIN_STOPWORDS.en.has(w)) scores.en++;
    if (LATIN_STOPWORDS.de.has(w)) scores.de++;
    if (LATIN_STOPWORDS.fr.has(w)) scores.fr++;
    if (LATIN_STOPWORDS.es.has(w)) scores.es++;
    if (LATIN_STOPWORDS.pt.has(w)) scores.pt++;
  }

  scores.de += Math.min(8, (cleaned.match(/[äöüßÄÖÜ]/g) || []).length);
  scores.es += Math.min(8, (cleaned.match(/[ñÑ¿¡]/g) || []).length * 2);
  scores.pt += Math.min(8, (cleaned.match(/[ãõÃÕ]/g) || []).length * 2);
  scores.fr += Math.min(6, (cleaned.match(/[œŒêëîïûùàè]/g) || []).length);

  let bestNonEn = "de";
  for (const lang of ["de", "fr", "es", "pt"]) {
    if (scores[lang] > scores[bestNonEn]) bestNonEn = lang;
  }

  if (scores[bestNonEn] >= 6 && scores[bestNonEn] > scores.en * 1.15) {
    return bestNonEn;
  }
  return "en";
}

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function getExpectedTargetLangs(entry, supportedLangs, sourceLang) {
  const base = Array.isArray(entry.target_langs) && entry.target_langs.length > 0 ? entry.target_langs : supportedLangs;
  return base.filter((l) => l !== sourceLang).sort();
}

function readmeHasZdocLink(readmeRaw) {
  return /https?:\/\/(?:www\.)?(?:zdoc\.app|readme-i18n\.com)\//i.test(String(readmeRaw || ""));
}

function extractCanonicalSlugFromReadme(readmeInfo) {
  const apiUrl = typeof readmeInfo?.url === "string" ? readmeInfo.url : "";
  const apiMatch = apiUrl.match(/^https:\/\/api\.github\.com\/repos\/([^/]+)\/([^/]+)\/contents\//);
  if (apiMatch) {
    return { owner: decodeURIComponent(apiMatch[1]), repo: decodeURIComponent(apiMatch[2]) };
  }
  const htmlUrl = typeof readmeInfo?.html_url === "string" ? readmeInfo.html_url : "";
  const htmlMatch = htmlUrl.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\//);
  if (htmlMatch) {
    return { owner: decodeURIComponent(htmlMatch[1]), repo: decodeURIComponent(htmlMatch[2]) };
  }
  return null;
}

function moveRepoDirectory(oldDir, newDir) {
  if (!fs.existsSync(oldDir) || oldDir === newDir) return;
  const oldOwnerDir = path.dirname(oldDir);
  const newOwnerDir = path.dirname(newDir);

  if (oldDir.toLowerCase() === newDir.toLowerCase()) {
    // Safe two-step rename on case-insensitive filesystems (macOS/Windows)
    const tmpDir = `${oldDir}.__rename_tmp_${Date.now()}`;
    fs.renameSync(oldDir, tmpDir);
    fs.mkdirSync(newOwnerDir, { recursive: true });
    fs.renameSync(tmpDir, newDir);
  } else {
    if (fs.existsSync(newDir)) {
      throw new Error(`Cannot migrate directory: target already exists at ${newDir}`);
    }
    fs.mkdirSync(newOwnerDir, { recursive: true });
    fs.renameSync(oldDir, newDir);
  }

  // Remove old owner directory only if it is now completely empty
  if (oldOwnerDir !== newOwnerDir && fs.existsSync(oldOwnerDir)) {
    try {
      if (fs.readdirSync(oldOwnerDir).length === 0) {
        fs.rmdirSync(oldOwnerDir);
      }
    } catch {
      // Non-fatal cleanup failure
    }
  }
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
    // Preserve any additional custom fields if present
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

function applyRegistryRenames(registry, renames) {
  if (renames.length === 0) return false;
  let changed = false;

  for (const r of renames) {
    const entry = (registry.repos || []).find(
      (item) => item.owner === r.oldOwner && item.repo === r.oldRepo
    );
    if (!entry) continue;

    const oldSlug = `${r.oldOwner}/${r.oldRepo}`;
    const newSlug = `${r.newOwner}/${r.newRepo}`;
    entry.owner = r.newOwner;
    entry.repo = r.newRepo;

    const existingAliases = Array.isArray(entry.aliases) ? entry.aliases : [];
    const seen = new Set([newSlug.toLowerCase()]);
    const nextAliases = [];

    for (const alias of existingAliases) {
      const key = String(alias).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        nextAliases.push(alias);
      }
    }
    if (!seen.has(oldSlug.toLowerCase())) {
      seen.add(oldSlug.toLowerCase());
      nextAliases.push(oldSlug);
    }

    if (nextAliases.length > 0) {
      entry.aliases = nextAliases;
    } else {
      delete entry.aliases;
    }
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(REGISTRY_PATH, formatRegistry(registry), "utf8");
  }
  return changed;
}

async function processRepo(entry, supportedLangs, syncSource, pendingRenames) {
  const { owner, repo } = entry;
  const oldSlug = `${owner}/${repo}`;
  const repoDir = path.join(REPOS_DIR, owner, repo);
  const metaPath = path.join(repoDir, "meta.json");
  const sourcePath = path.join(repoDir, "source", "README.md");
  const translationsDir = path.join(repoDir, "translations");

  const localMeta = readJsonIfExists(metaPath);
  const hasLocalSource = fs.existsSync(sourcePath);

  try {
    // Step 1: Always start with a single lightweight /readme request to compare SHA & detect renames
    const readmeInfo = await ghFetch(`/repos/${owner}/${repo}/readme`);
    const remoteSha = readmeInfo.sha;
    const remotePath = readmeInfo.path || "README.md";
    const readmeRaw = Buffer.from(readmeInfo.content || "", "base64").toString("utf8");

    const detected = extractCanonicalSlugFromReadme(readmeInfo);
    const isRenamed = Boolean(detected && (detected.owner !== owner || detected.repo !== repo));

    const sourceLang = localMeta?.source?.lang || guessSourceLang(readmeRaw);
    const expectedLangs = getExpectedTargetLangs(entry, supportedLangs, sourceLang);

    const missingLangs = [];
    const staleLangs = [];

    for (const lang of expectedLangs) {
      const mdFile = path.join(translationsDir, `${lang}.md`);
      const transMeta = localMeta?.translations?.[lang];
      if (!fs.existsSync(mdFile) || !transMeta) {
        missingLangs.push(lang);
      } else if (transMeta.source_sha !== remoteSha) {
        staleLangs.push(lang);
      }
    }

    let status = "UP_TO_DATE";
    if (!localMeta || !hasLocalSource) {
      status = "NEW";
    } else if (localMeta.source?.sha !== remoteSha) {
      status = "OUTDATED";
    } else if (missingLangs.length > 0 || staleLangs.length > 0) {
      status = "INCOMPLETE";
    } else if (isRenamed) {
      status = "RENAMED";
    }

    let finalOwner = isRenamed ? detected.owner : owner;
    let finalRepo = isRenamed ? detected.repo : repo;

    // Step 2: Only fetch /repos and /commits when actually syncing a NEW, OUTDATED, or RENAMED repo
    let synced = false;
    if (syncSource && status !== "UP_TO_DATE") {
      let defaultBranch = localMeta?.default_branch || "main";
      let stargazersCount = localMeta?.stargazers_count ?? 0;
      let topics = Array.isArray(localMeta?.topics) ? localMeta.topics : [];
      let repoDescription = localMeta?.descriptions?.[sourceLang] ?? "";
      let committedAt = localMeta?.source?.committed_at || new Date().toISOString();

      if (status === "NEW" || status === "OUTDATED" || isRenamed) {
        const repoInfo = await ghFetch(`/repos/${owner}/${repo}`);
        if (isRenamed) {
          finalOwner = repoInfo.owner?.login || finalOwner;
          finalRepo = repoInfo.name || finalRepo;
        }
        defaultBranch = repoInfo.default_branch || defaultBranch;
        stargazersCount = repoInfo.stargazers_count ?? stargazersCount;
        topics = Array.isArray(repoInfo.topics) ? repoInfo.topics : topics;
        if (status === "NEW" || status === "OUTDATED") {
          repoDescription = repoInfo.description ?? "";
          committedAt = repoInfo.pushed_at || committedAt;

          try {
            const commits = await ghFetch(
              `/repos/${finalOwner}/${finalRepo}/commits?path=${encodeURIComponent(remotePath)}&sha=${encodeURIComponent(defaultBranch)}&per_page=1`
            );
            const ts = commits?.[0]?.commit?.committer?.date || commits?.[0]?.commit?.author?.date;
            if (ts) committedAt = ts;
          } catch {
            // Non-fatal: fallback to pushed_at
          }
        }
      }

      const targetRepoDir = path.join(REPOS_DIR, finalOwner, finalRepo);
      const targetMetaPath = path.join(targetRepoDir, "meta.json");
      const targetSourcePath = path.join(targetRepoDir, "source", "README.md");
      const targetTranslationsDir = path.join(targetRepoDir, "translations");

      if (isRenamed && (finalOwner !== owner || finalRepo !== repo)) {
        moveRepoDirectory(repoDir, targetRepoDir);
        pendingRenames.push({ oldOwner: owner, oldRepo: repo, newOwner: finalOwner, newRepo: finalRepo });
      }

      fs.mkdirSync(path.dirname(targetSourcePath), { recursive: true });
      fs.mkdirSync(targetTranslationsDir, { recursive: true });
      if (status !== "RENAMED" || !fs.existsSync(targetSourcePath)) {
        fs.writeFileSync(targetSourcePath, readmeRaw, "utf8");
      }

      const existingDescriptions = localMeta?.descriptions && typeof localMeta.descriptions === "object" ? { ...localMeta.descriptions } : {};
      if (status === "NEW" || status === "OUTDATED" || typeof existingDescriptions[sourceLang] !== "string") {
        existingDescriptions[sourceLang] = repoDescription;
      }

      const nextMeta = {
        schema_version: 1,
        owner: finalOwner,
        repo: finalRepo,
        default_branch: defaultBranch,
        stargazers_count: stargazersCount,
        topics,
        featured: Boolean(entry.featured),
        has_zdoc_link: Boolean(entry.has_zdoc_link),
        source: {
          lang: sourceLang,
          path: remotePath,
          sha: remoteSha,
          committed_at: committedAt,
        },
        descriptions: existingDescriptions,
        translations: localMeta?.translations && typeof localMeta.translations === "object" ? localMeta.translations : {},
      };

      fs.writeFileSync(targetMetaPath, JSON.stringify(nextMeta, null, 2) + "\n", "utf8");
      synced = true;
    }

    const finalSlug = `${finalOwner}/${finalRepo}`;
    const hasZdocLinkLive = readmeHasZdocLink(readmeRaw);
    const linkLost = Boolean(entry.has_zdoc_link && !hasZdocLinkLive);
    const result = {
      repo: synced && isRenamed ? finalSlug : oldSlug,
      status,
      source_lang: sourceLang,
      source_lang_guessed: !localMeta?.source?.lang,
      local_sha: localMeta?.source?.sha || null,
      remote_sha: remoteSha,
      missing_langs: missingLangs,
      stale_langs: staleLangs,
      has_zdoc_link_live: hasZdocLinkLive,
      link_lost: linkLost,
      synced,
    };
    if (isRenamed) {
      result.renamed_from = oldSlug;
      result.renamed_to = finalSlug;
    }
    return result;
  } catch (error) {
    return {
      repo: oldSlug,
      status: "ERROR",
      error: error.message,
      http_status: error.status || null,
    };
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let nextIdx = 0;

  async function runWorker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= items.length) break;
      results[idx] = await worker(items[idx], idx);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, runWorker));
  return results;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error("registry.json not found in current working directory.");
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const supportedLangs = registry.supported_langs || ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];

  let entries = (registry.repos || []).filter((r) => r.enabled !== false);
  if (args.repos.length > 0) {
    const wanted = new Set(args.repos.map((s) => s.toLowerCase()));
    entries = entries.filter((r) => wanted.has(`${r.owner}/${r.repo}`.toLowerCase()));
    if (entries.length === 0) {
      console.error(`No matching enabled repos found in registry.json for: ${args.repos.join(", ")}`);
      process.exit(1);
    }
  } else {
    // Full patrol skips hibernated repos (auto_sync === false) while keeping their static pages published
    entries = entries.filter((r) => r.auto_sync !== false);
  }

  if (!GITHUB_TOKEN && !args.json) {
    console.warn("[warn] No GITHUB_TOKEN or gh auth token detected; using unauthenticated GitHub API (60 req/hr limit).\n");
  }

  const pendingRenames = [];
  const results = await runPool(entries, args.concurrency, (entry) =>
    processRepo(entry, supportedLangs, args.syncSource, pendingRenames)
  );

  let registryUpdated = false;
  if (args.syncSource && pendingRenames.length > 0) {
    registryUpdated = applyRegistryRenames(registry, pendingRenames);
  }

  const counts = { NEW: 0, OUTDATED: 0, INCOMPLETE: 0, RENAMED: 0, UP_TO_DATE: 0, ERROR: 0 };
  for (const r of results) counts[r.status] = (counts[r.status] || 0) + 1;

  if (args.json) {
    process.stdout.write(`${JSON.stringify({ summary: counts, registry_updated: registryUpdated, results }, null, 2)}\n`);
    if (counts.ERROR > 0) process.exitCode = 1;
    return;
  }

  console.log("=== zdoc-content Update Check ===");
  console.log(
    `Checked: ${results.length} | NEW: ${counts.NEW} | OUTDATED: ${counts.OUTDATED} | INCOMPLETE: ${counts.INCOMPLETE} | RENAMED: ${counts.RENAMED} | UP_TO_DATE: ${counts.UP_TO_DATE} | ERROR: ${counts.ERROR}\n`
  );

  for (const r of results) {
    if (r.link_lost) {
      console.log(`[LINK_LOST]  ${r.repo} -> upstream README no longer contains a zdoc.app/readme-i18n.com link`);
    }
    if (r.status === "UP_TO_DATE") continue;
    if (r.status === "ERROR") {
      console.log(`[ERROR]      ${r.repo} -> ${r.error}`);
      continue;
    }
    const details = [];
    if (r.renamed_from && r.renamed_to) details.push(`renamed=${r.renamed_from}->${r.renamed_to}`);
    details.push(`src=${r.source_lang}${r.source_lang_guessed ? "(guessed)" : ""}`);
    if (r.missing_langs.length > 0) details.push(`missing=[${r.missing_langs.join(",")}]`);
    if (r.stale_langs.length > 0) details.push(`stale=[${r.stale_langs.join(",")}]`);
    if (r.synced) details.push("source_synced=true");
    console.log(`[${r.status.padEnd(10)}] ${r.repo} | ${details.join(" | ")}`);
  }

  if (registryUpdated) {
    console.log(`\nUpdated content/registry.json for ${pendingRenames.length} renamed repo(s).`);
  }

  if (counts.NEW + counts.OUTDATED + counts.INCOMPLETE + counts.RENAMED === 0 && counts.ERROR === 0) {
    console.log("All checked repositories are up to date.");
  }

  if (counts.ERROR > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
