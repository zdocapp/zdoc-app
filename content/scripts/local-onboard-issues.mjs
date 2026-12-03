#!/usr/bin/env node
/**
 * Local maintainer onboarding helper for GitHub Issues labeled `approved`.
 * Zero external dependencies, zero LLM API calls — designed to pair with a local Coding Agent.
 *
 * Modes:
 *   1. Inspect open `approved` Issues (read-only, idempotent):
 *      node content/scripts/local-onboard-issues.mjs [--json]
 *
 *   2. Register a repo into content/registry.json (appends to end, idempotent):
 *      node content/scripts/local-onboard-issues.mjs --register owner/repo [--preview]
 *
 *   3. Comment live URLs and close `approved` Issues already published on origin/main:
 *      node content/scripts/local-onboard-issues.mjs --close-published [--dry-run] [--allow-local]
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const CONTENT_ENV_PATH = path.join(CONTENT_ROOT, ".env");
const REGISTRY_PATH = path.join(CONTENT_ROOT, "registry.json");
const REPOS_DIR = path.join(CONTENT_ROOT, "repos");

const GITHUB_OWNER = process.env.ZDOC_GITHUB_OWNER?.trim() || "zdocapp";
const GITHUB_REPO = process.env.ZDOC_GITHUB_REPO?.trim() || "zdoc-app";
const SUPPORTED_LANGS = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];
const SUPPORTED_LANG_SET = new Set(SUPPORTED_LANGS);
const LANG_DISPLAY_NAMES = {
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  pt: "Português",
  ru: "Русский",
  zh: "简体中文",
};
const MIN_README_BYTES = 500;
const SLUG_RE = /^([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})$/;

const LATIN_STOPWORDS = {
  en: new Set([
    "the", "and", "for", "with", "that", "this", "from", "your", "are", "you",
    "can", "will", "not", "use", "using", "into", "more", "all", "build", "run",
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

function parseArgs(argv) {
  const args = {
    json: false,
    register: "",
    preview: false,
    closePublished: false,
    dryRun: false,
    allowLocal: false,
    label: "approved",
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") args.json = true;
    else if (a === "--register" && argv[i + 1]) args.register = argv[++i].trim();
    else if (a === "--preview") args.preview = true;
    else if (a === "--close-published") args.closePublished = true;
    else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--allow-local") args.allowLocal = true;
    else if (a === "--label" && argv[i + 1]) args.label = argv[++i].trim();
  }
  return args;
}

function readGithubTokenFromContentEnv() {
  if (!fs.existsSync(CONTENT_ENV_PATH)) return null;
  try {
    const content = fs.readFileSync(CONTENT_ENV_PATH, "utf8");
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
    // Ignore unreadable content/.env
  }
  return null;
}

// Strictly load GITHUB_TOKEN from content/.env only (never fallback to process.env, root .env, or `gh auth token`)
// so issue comments/closures always execute under the intended repository token identity.
const GITHUB_TOKEN = readGithubTokenFromContentEnv();

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isValidSlug(s) {
  const lower = String(s || "").toLowerCase();
  return SLUG_RE.test(s) && lower !== "owner/repo" && lower !== `${GITHUB_OWNER}/${GITHUB_REPO}`.toLowerCase();
}

export function extractSlugFromIssue(titleRaw, bodyRaw) {
  const title = (titleRaw || "").trim();
  const body = bodyRaw || "";

  const cleanedTitle = title.replace(/^\[(?:Add Repo|Onboard Failed)\]\s*/i, "").trim().replace(/\.git$/, "");
  if (isValidSlug(cleanedTitle)) return cleanedTitle;

  const text = `${title}\n${body}`;
  const urlRe =
    /https?:\/\/(?:www\.)?(?:github\.com|zdoc\.app|readme-i18n\.com)\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\/)?([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})/gi;
  for (const m of text.matchAll(urlRe)) {
    const candidate = `${m[1]}/${m[2].replace(/\.git$/, "")}`;
    if (isValidSlug(candidate)) return candidate;
  }

  for (const line of text.split(/\r?\n/).map((l) => l.trim())) {
    const cleaned = line.replace(/^\[(?:Add Repo|Onboard Failed)\]\s*/i, "").trim().replace(/\.git$/, "");
    if (isValidSlug(cleaned)) return cleaned;
  }
  return "";
}

function readmeContainsRepoZdocLink(readmeText, owner, repo) {
  const re = new RegExp(
    `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\\/)?${escapeRegex(owner)}\\/${escapeRegex(repo)}(?:[/?#)\\]"'\\s>]|$)`,
    "i"
  );
  return re.test(String(readmeText || ""));
}

/**
 * Heuristic source language detection aligned with check-updates.mjs.
 */
export function guessSourceLang(markdown) {
  const cleaned = String(markdown || "")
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

/**
 * Extracts supported locale codes embedded in zdoc.app / readme-i18n.com links for the given repo slug(s).
 * Unsupported locale codes (e.g. `it`, `vi`, `zh-CN`) are ignored.
 */
export function extractEmbeddedLangsFromReadme(readmeText, slugs) {
  const text = String(readmeText || "");
  const slugList = Array.isArray(slugs) ? slugs : [slugs];
  const uniqueSlugs = [...new Set(slugList.filter((s) => typeof s === "string" && s.includes("/")))];
  const found = new Set();

  for (const slug of uniqueSlugs) {
    const [owner, repo] = slug.split("/");
    if (!owner || !repo) continue;
    const re = new RegExp(
      `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/([a-zA-Z-]+)\\/${escapeRegex(owner)}\\/${escapeRegex(repo)}(?:[/?#)\\]"'\\s>|]|$)`,
      "gi"
    );
    for (const m of text.matchAll(re)) {
      const lang = m[1].toLowerCase();
      if (SUPPORTED_LANG_SET.has(lang)) {
        found.add(lang);
      }
    }
  }

  return [...found].sort();
}

/**
 * Resolves the normalized `target_langs` subset to store in registry.json.
 * - Excludes `sourceLang`.
 * - Returns `null` (meaning all 8 target languages) when empty or when all 8 targets are already covered.
 */
export function resolveTargetLangs(embeddedLangs, sourceLang) {
  const validSource = SUPPORTED_LANG_SET.has(sourceLang) ? sourceLang : "en";
  const allTargets = SUPPORTED_LANGS.filter((l) => l !== validSource);
  const filtered = [...new Set((embeddedLangs || []).filter((l) => SUPPORTED_LANG_SET.has(l) && l !== validSource))].sort();
  if (filtered.length === 0 || filtered.length >= allTargets.length) {
    return null;
  }
  return filtered;
}

async function ghRequest(apiPath, { method = "GET", body = null, allow404 = false } = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-local-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  if (body !== null) headers["Content-Type"] = "application/json";

  const res = await fetch(`https://api.github.com${apiPath}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20000),
  });
  if (allow404 && res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`GitHub API ${method} ${apiPath} failed (${res.status}): ${text.slice(0, 200)}`);
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

async function listOpenApprovedIssues(label) {
  const issues = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await ghRequest(
      `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues?state=open&labels=${encodeURIComponent(label)}&sort=created&direction=asc&per_page=100&page=${page}`
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    for (const iss of batch) {
      if (!iss.pull_request) issues.push(iss);
    }
    if (batch.length < 100) break;
  }
  return issues;
}

function readRegistry(rawText = null) {
  return JSON.parse(rawText ?? fs.readFileSync(REGISTRY_PATH, "utf8"));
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
    `  "supported_langs": ${JSON.stringify(registry.supported_langs || SUPPORTED_LANGS)},`,
    '  "repos": [',
    repoLines.join(",\n"),
    "  ]",
    "}",
    "",
  ].join("\n");
}

function findRegistryEntry(registry, slug) {
  const lower = slug.toLowerCase();
  return (registry.repos || []).find((r) => {
    if (`${r.owner}/${r.repo}`.toLowerCase() === lower) return true;
    return Array.isArray(r.aliases) && r.aliases.some((a) => String(a).toLowerCase() === lower);
  });
}

function hasCompleteLocalTranslations(entry) {
  if (!entry || entry.enabled === false) return false;
  const repoDir = path.join(REPOS_DIR, entry.owner, entry.repo);
  const metaPath = path.join(repoDir, "meta.json");
  if (!fs.existsSync(metaPath)) return false;
  try {
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
    const sourceLang = meta.source?.lang || "en";
    const base =
      Array.isArray(entry.target_langs) && entry.target_langs.length > 0 ? entry.target_langs : SUPPORTED_LANGS;
    let required = base.filter((l) => l !== sourceLang);
    if (required.length === 0) {
      required = SUPPORTED_LANGS.filter((l) => l !== sourceLang);
    }
    return required.every((l) => fs.existsSync(path.join(repoDir, "translations", `${l}.md`)));
  } catch {
    return false;
  }
}

async function inspectUpstreamRepo(slug) {
  const [reqOwner, reqRepo] = slug.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) return { ok: false, reason: "Repository not found (404)" };
  if (info.private || info.archived || info.disabled) {
    return { ok: false, reason: "Repository is private, archived, or disabled" };
  }

  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const stars = Number(info.stargazers_count) || 0;

  const readmeInfo = await ghRequest(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
    { allow404: true }
  );
  if (!readmeInfo?.content) {
    return { ok: false, canonicalSlug, stars, reason: "Repository has no README file" };
  }

  const readmeText = Buffer.from(readmeInfo.content, "base64").toString("utf8");
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");
  if (readmeBytes < MIN_README_BYTES) {
    return {
      ok: false,
      canonicalSlug,
      stars,
      readmeBytes,
      reason: `README too short (${readmeBytes} B < ${MIN_README_BYTES} B)`,
    };
  }

  const hasZdocLink =
    readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
    readmeContainsRepoZdocLink(readmeText, reqOwner, reqRepo);

  const detectedSourceLang = guessSourceLang(readmeText);
  const embeddedLangs = extractEmbeddedLangsFromReadme(readmeText, [canonicalSlug, slug]);
  const targetLangs = resolveTargetLangs(embeddedLangs, detectedSourceLang);

  return {
    ok: true,
    canonicalOwner,
    canonicalRepo,
    canonicalSlug,
    stars,
    readmeBytes,
    hasZdocLink,
    detectedSourceLang,
    embeddedLangs,
    targetLangs,
  };
}

function readOriginMainFile(relPath) {
  const gitCandidates = ["/opt/homebrew/bin/git", "/Library/Developer/CommandLineTools/usr/bin/git", "git"];
  for (const bin of gitCandidates) {
    const res = spawnSync(bin, ["show", `origin/main:${relPath}`], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    if (res.status === 0 && res.stdout.trim()) {
      return res.stdout;
    }
  }
  return null;
}

function readOriginMainRegistry() {
  const raw = readOriginMainFile("content/registry.json");
  return raw ? readRegistry(raw) : null;
}

function readPublishedMeta(owner, repo, allowLocal) {
  const relMeta = `content/repos/${owner}/${repo}/meta.json`;
  try {
    if (allowLocal) {
      const localPath = path.join(REPO_ROOT, relMeta);
      if (fs.existsSync(localPath)) return JSON.parse(fs.readFileSync(localPath, "utf8"));
    } else {
      const raw = readOriginMainFile(relMeta);
      if (raw) return JSON.parse(raw);
    }
  } catch {
    // Fallback to registry entry info
  }
  return null;
}

export function buildPublishedComment(canonicalSlug, publishedEntry, meta = null) {
  const sourceLang = SUPPORTED_LANG_SET.has(meta?.source?.lang) ? meta.source.lang : "en";
  const transLangs =
    meta?.translations && typeof meta.translations === "object"
      ? Object.keys(meta.translations).filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang).sort()
      : Array.isArray(publishedEntry?.target_langs) && publishedEntry.target_langs.length > 0
        ? publishedEntry.target_langs.filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang).sort()
        : SUPPORTED_LANGS.filter((l) => l !== sourceLang);

  const isPartial =
    Array.isArray(publishedEntry?.target_langs) &&
    publishedEntry.target_langs.length > 0 &&
    transLangs.length < SUPPORTED_LANGS.length - 1;

  // For full 8-language repos show key highlights (en/zh/ja/ko); for partial target_langs show the exact translated locales (+ source).
  const displayLangs = isPartial
    ? [...new Set([sourceLang, ...transLangs])]
    : ["en", "zh", "ja", "ko"].filter((l) => l === sourceLang || transLangs.includes(l));

  const lines = [
    `🎉 **${canonicalSlug}** is now live on **zdoc.app**!`,
    "",
    ...displayLangs.map((lang) => {
      const label = LANG_DISPLAY_NAMES[lang] || lang;
      const suffix = isPartial && lang === sourceLang ? " (source)" : "";
      return `- ${label}${suffix}: https://zdoc.app/${lang}/${canonicalSlug}`;
    }),
    `- Badge snippet & language selector: https://zdoc.app/en/add?repo=${encodeURIComponent(canonicalSlug)}`,
    "",
    isPartial
      ? "Translations stay in sync with your upstream README on our daily update cycle. Need more languages? Just add the corresponding `zdoc.app` links to your README and they will be picked up automatically."
      : "Translations stay in sync with your upstream README on our daily update cycle.",
  ];

  return lines.join("\n");
}

async function cmdInspect(args) {
  const issues = await listOpenApprovedIssues(args.label);
  const registry = readRegistry();

  const seenCanonical = new Set();
  const pending = [];
  const alreadyIndexed = [];
  const invalid = [];

  for (const iss of issues) {
    const slug = extractSlugFromIssue(iss.title, iss.body);
    const labelNames = (iss.labels || []).map((l) => (typeof l === "string" ? l : l.name)).filter(Boolean);
    const hasPreviewLabel = labelNames.some((n) => n.toLowerCase() === "preview");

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
    preserve_terms: [],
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
  if (!GITHUB_TOKEN) {
    console.error(
      "[local-onboard] Missing GITHUB_TOKEN in content/.env (required for --close-published; fallback to process.env/gh is disabled)."
    );
    process.exit(1);
  }

  const actor = await ghRequest("/user").catch(() => null);
  if (actor?.login) {
    console.log(`[local-onboard] Authenticated via content/.env GITHUB_TOKEN as @${actor.login}.`);
  }

  const issues = await listOpenApprovedIssues(args.label);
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

    await ghRequest(
      `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${iss.number}/comments`,
      { method: "POST", body: { body: commentBody } }
    );
    await ghRequest(
      `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${iss.number}/labels/onboard-failed`,
      { method: "DELETE", allow404: true }
    ).catch(() => {});
    await ghRequest(
      `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${iss.number}`,
      { method: "PATCH", body: { state: "closed" } }
    );

    console.log(`[local-onboard] Commented and closed #${iss.number} (${canonicalSlug}).`);
    closedCount++;
  }

  console.log(
    `[local-onboard] Done: ${closedCount} issue(s) ${args.dryRun ? "would be closed" : "closed"}${unpushedCount > 0 ? `, ${unpushedCount} waiting for git push` : ""}.`
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.register) {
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
