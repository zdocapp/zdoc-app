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
const README_EXCERPT_CHARS = 4000;
const SLUG_RE = /^([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})$/;

const LABEL_REQUEST = "repo-request";
const LABEL_APPROVED = "approved";
const LABEL_NEEDS_INFO = "needs-info";
const LABEL_HUMAN_REVIEW = "needs-human-review";
const LABEL_REJECTED = "rejected";
const LABEL_ONBOARD_FAILED = "onboard-failed";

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

function parsePositiveIssueNumber(raw) {
  const n = Number.parseInt(String(raw || "").trim(), 10);
  return Number.isInteger(n) && n > 0 ? n : 0;
}

function parseArgs(argv) {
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
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") args.json = true;
    else if (a === "--triage") args.triage = true;
    else if (a === "--triage-approve" && argv[i + 1]) args.triageApprove = parsePositiveIssueNumber(argv[++i]);
    else if (a === "--triage-needs-info" && argv[i + 1]) args.triageNeedsInfo = parsePositiveIssueNumber(argv[++i]);
    else if (a === "--triage-reject" && argv[i + 1]) args.triageReject = parsePositiveIssueNumber(argv[++i]);
    else if (a === "--triage-human-review" && argv[i + 1]) args.triageHumanReview = parsePositiveIssueNumber(argv[++i]);
    else if (a === "--triage-close-indexed" && argv[i + 1]) args.triageCloseIndexed = parsePositiveIssueNumber(argv[++i]);
    else if (a === "--reason" && argv[i + 1]) args.reason = argv[++i].trim();
    else if (a === "--register" && argv[i + 1]) args.register = argv[++i].trim();
    else if (a === "--preserve-terms" && argv[i + 1]) {
      args.preserveTerms.push(
        ...argv[++i]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    }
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

export function extractIssueNotes(bodyRaw) {
  const body = String(bodyRaw || "").trim();
  if (!body) return "";
  if (/Auto-submitted via zdoc\.app/i.test(body)) return "";

  const notesMatch = body.match(/###\s*Notes(?:\s*\(Optional\))?\s*\r?\n+([\s\S]*?)(?:\r?\n###\s+|$)/i);
  if (notesMatch) {
    const extracted = notesMatch[1].trim();
    if (!extracted || /^_no response_$/i.test(extracted)) return "";
    return extracted.slice(0, 1000);
  }

  // Fallback for free-form manual issues (strip boilerplate form sections if any)
  return body.slice(0, 1000);
}

export function buildNeedsInfoComment(reasonCode, context = {}) {
  const slug = context.canonicalSlug || context.requestedSlug || "";
  const addUrl = slug
    ? `https://zdoc.app/en/add?repo=${encodeURIComponent(slug)}`
    : "https://zdoc.app/en/add";

  switch (reasonCode) {
    case "missing_zdoc_link": {
      const lines = [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        "Before we can approve and publish multilingual README translations, the repository's official README must embed a `zdoc.app` translation link pointing to this repository.",
        "",
        `- Generate your ready-to-paste badge or language links here: ${addUrl}`,
      ];
      if (context.isFork) {
        const parentNote = context.parentSlug ? ` (upstream: \`${context.parentSlug}\`)` : "";
        lines.push(
          `- Since this is a fork${parentNote}, please make sure the embedded link points directly to \`${slug}\` rather than the upstream repository.`
        );
      }
      lines.push(
        "",
        "Once you add the link to your README, there is no need to open a new issue — our daily review will automatically re-check this issue and approve it."
      );
      return lines.join("\n");
    }
    case "no_readme":
    case "readme_too_short": {
      const sizeNote =
        typeof context.readmeBytes === "number"
          ? ` (currently ${context.readmeBytes} bytes)`
          : "";
      return [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        `We require a readable README file with at least ${MIN_README_BYTES} bytes of content${sizeNote} (plus an embedded \`zdoc.app\` link) so we can generate high-quality multilingual translations.`,
        "",
        `- Badge & link generator: ${addUrl}`,
        "",
        "Once your README is updated, there is no need to open a new issue — our daily review will automatically re-check this issue.",
      ].join("\n");
    }
    case "not_found":
    case "repo_unavailable": {
      return [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        "We could not access this repository via the GitHub API — it may not exist yet, or it may be private, archived, or disabled.",
        "",
        "Please make sure the repository is public and active, verify the `owner/repo` slug in this issue, and embed a `zdoc.app` link in its README. Our daily review will automatically re-check this issue once updated.",
      ].join("\n");
    }
    case "invalid_slug":
    default: {
      return [
        "Thanks for submitting a repository to **zdoc.app**!",
        "",
        "We could not find a valid GitHub `owner/repo` slug in this issue. Please update the issue title or description with the full repository URL (for example, `https://github.com/owner/repo`) and make sure its README embeds a `zdoc.app` link.",
        "",
        `- Badge & link generator: ${addUrl}`,
        "",
        "Our daily review will automatically re-check this issue once updated.",
      ].join("\n");
    }
  }
}

export function buildRejectedComment(slug, reason = "") {
  const safeReason = String(reason || "")
    .replace(/[\r\n]+/g, " ")
    .replace(/[`<>]/g, "")
    .trim()
    .slice(0, 240);

  const lines = [
    `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**.`,
    "",
    "After reviewing the repository, it does not currently meet our guidelines for open-source documentation indexing on zdoc.app.",
  ];
  if (safeReason) {
    lines.push("", `> ${safeReason}`);
  }
  lines.push(
    "",
    "If you believe this was a mistake or after the repository documentation is updated, feel free to reply here and a maintainer will take another look."
  );
  return lines.join("\n");
}

function getIssueLabelNames(issue) {
  return (issue?.labels || [])
    .map((l) => (typeof l === "string" ? l : l?.name))
    .filter(Boolean);
}

function hasLabel(issue, labelName) {
  const target = labelName.toLowerCase();
  return getIssueLabelNames(issue).some((n) => n.toLowerCase() === target);
}

async function addIssueLabels(issueNumber, labels) {
  const list = [...new Set((labels || []).filter(Boolean))];
  if (list.length === 0) return;
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/labels`,
    { method: "POST", body: { labels: list } }
  );
}

async function removeIssueLabelSafe(issueNumber, labelName) {
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/labels/${encodeURIComponent(labelName)}`,
    { method: "DELETE", allow404: true }
  ).catch(() => {});
}

async function createIssueComment(issueNumber, body) {
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/comments`,
    { method: "POST", body: { body } }
  );
}

async function fetchOpenRepoRequestIssueOrExit(issueNumber, actionName) {
  if (!GITHUB_TOKEN) {
    console.error(
      `[local-onboard] Missing GITHUB_TOKEN in content/.env (required for ${actionName}; fallback to process.env/gh is disabled).`
    );
    process.exit(1);
  }
  if (!Number.isInteger(issueNumber) || issueNumber <= 0) {
    console.error(`[local-onboard] Invalid issue number for ${actionName}.`);
    process.exit(1);
  }
  const issue = await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}`,
    { allow404: true }
  );
  if (!issue) {
    console.error(`[local-onboard] Issue #${issueNumber} not found.`);
    process.exit(1);
  }
  if (issue.pull_request) {
    console.error(`[local-onboard] #${issueNumber} is a pull request, not an issue.`);
    process.exit(1);
  }
  if (issue.state !== "open") {
    console.error(`[local-onboard] Issue #${issueNumber} is already ${issue.state}.`);
    process.exit(1);
  }
  if (!hasLabel(issue, LABEL_REQUEST)) {
    console.error(
      `[local-onboard] Refusing ${actionName} on #${issueNumber}: issue does not carry required "${LABEL_REQUEST}" label.`
    );
    process.exit(1);
  }
  return issue;
}

async function inspectUpstreamRepo(slug, { includeDetails = false } = {}) {
  const [reqOwner, reqRepo] = slug.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) return { ok: false, reasonCode: "not_found", reason: "Repository not found (404)" };

  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const stars = Number(info.stargazers_count) || 0;
  const isFork = Boolean(info.fork);
  const parentSlug = typeof info.parent?.full_name === "string" ? info.parent.full_name : "";

  if (info.private || info.archived || info.disabled) {
    return {
      ok: false,
      reasonCode: "repo_unavailable",
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      reason: "Repository is private, archived, or disabled",
    };
  }

  const readmeInfo = await ghRequest(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
    { allow404: true }
  );
  if (!readmeInfo?.content) {
    return {
      ok: false,
      reasonCode: "no_readme",
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      reason: "Repository has no README file",
    };
  }

  const readmeText = Buffer.from(readmeInfo.content, "base64").toString("utf8");
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");
  if (readmeBytes < MIN_README_BYTES) {
    return {
      ok: false,
      reasonCode: "readme_too_short",
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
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

  const result = {
    ok: true,
    canonicalOwner,
    canonicalRepo,
    canonicalSlug,
    stars,
    isFork,
    parentSlug,
    readmeBytes,
    hasZdocLink,
    detectedSourceLang,
    embeddedLangs,
    targetLangs,
  };

  if (includeDetails) {
    result.description = typeof info.description === "string" ? info.description.trim() : "";
    result.topics = Array.isArray(info.topics) ? info.topics : [];
    result.language = typeof info.language === "string" ? info.language : "";
    result.license = typeof info.license?.spdx_id === "string" ? info.license.spdx_id : "";
    result.homepage = typeof info.homepage === "string" ? info.homepage.trim() : "";
    result.createdAt = typeof info.created_at === "string" ? info.created_at : "";
    result.pushedAt = typeof info.pushed_at === "string" ? info.pushed_at : "";
    result.readmeExcerpt = readmeText.slice(0, README_EXCERPT_CHARS);
  }

  return result;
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

async function cmdTriage(args) {
  const issues = await listOpenApprovedIssues(LABEL_REQUEST);
  const registry = readRegistry();
  const originMainRegistry = readOriginMainRegistry();

  const readyForReview = [];
  const needsInfo = [];
  const waitingInfo = [];
  const alreadyIndexed = [];
  const duplicates = [];
  const errors = [];
  let skippedLabeled = 0;

  const seenCanonicalToIssue = new Map();

  for (const iss of issues) {
    if (
      hasLabel(iss, LABEL_APPROVED) ||
      hasLabel(iss, LABEL_REJECTED) ||
      hasLabel(iss, LABEL_HUMAN_REVIEW)
    ) {
      skippedLabeled++;
      continue;
    }

    const hadNeedsInfo = hasLabel(iss, LABEL_NEEDS_INFO);
    const slug = extractSlugFromIssue(iss.title, iss.body);

    if (!slug) {
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        title: iss.title,
        reason_code: "invalid_slug",
        reason: "No valid owner/repo slug found in issue title or body",
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const existing = findRegistryEntry(registry, slug);
    if (existing && hasCompleteLocalTranslations(existing)) {
      const canonicalSlug = `${existing.owner}/${existing.repo}`;
      const publishedEntry = originMainRegistry ? findRegistryEntry(originMainRegistry, canonicalSlug) : null;
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: canonicalSlug,
        published_on_origin_main: Boolean(publishedEntry && publishedEntry.enabled !== false),
      });
      if (!seenCanonicalToIssue.has(canonicalSlug.toLowerCase())) {
        seenCanonicalToIssue.set(canonicalSlug.toLowerCase(), iss.number);
      }
      continue;
    }

    let upstream;
    try {
      upstream = await inspectUpstreamRepo(slug, { includeDetails: true });
    } catch (err) {
      errors.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        error: err instanceof Error ? err.message : String(err),
      });
      continue;
    }
    if (!upstream.ok) {
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        slug: upstream.canonicalSlug || slug,
        is_fork: Boolean(upstream.isFork),
        parent_slug: upstream.parentSlug || "",
        readme_bytes: upstream.readmeBytes ?? null,
        reason_code: upstream.reasonCode || "repo_unavailable",
        reason: upstream.reason,
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const existingCanonical = findRegistryEntry(registry, upstream.canonicalSlug);
    if (existingCanonical && hasCompleteLocalTranslations(existingCanonical)) {
      const canonicalSlug = `${existingCanonical.owner}/${existingCanonical.repo}`;
      const publishedEntry = originMainRegistry ? findRegistryEntry(originMainRegistry, canonicalSlug) : null;
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: canonicalSlug,
        published_on_origin_main: Boolean(publishedEntry && publishedEntry.enabled !== false),
      });
      if (!seenCanonicalToIssue.has(canonicalSlug.toLowerCase())) {
        seenCanonicalToIssue.set(canonicalSlug.toLowerCase(), iss.number);
      }
      continue;
    }

    if (!upstream.hasZdocLink) {
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        slug: upstream.canonicalSlug,
        stars: upstream.stars,
        is_fork: upstream.isFork,
        parent_slug: upstream.parentSlug,
        readme_bytes: upstream.readmeBytes,
        reason_code: "missing_zdoc_link",
        reason: "README does not embed a zdoc.app or readme-i18n.com link pointing to this repository",
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const key = upstream.canonicalSlug.toLowerCase();
    if (seenCanonicalToIssue.has(key)) {
      duplicates.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: upstream.canonicalSlug,
        duplicate_of: seenCanonicalToIssue.get(key),
      });
      continue;
    }
    seenCanonicalToIssue.set(key, iss.number);

    readyForReview.push({
      issue_number: iss.number,
      issue_url: iss.html_url,
      title: iss.title,
      author: iss.user?.login || "",
      issue_created_at: iss.created_at || "",
      labels: getIssueLabelNames(iss),
      had_needs_info: hadNeedsInfo,
      issue_notes: extractIssueNotes(iss.body),
      requested_slug: slug,
      slug: upstream.canonicalSlug,
      stars: upstream.stars,
      is_fork: upstream.isFork,
      parent_slug: upstream.parentSlug,
      language: upstream.language || "",
      license: upstream.license || "",
      description: upstream.description || "",
      topics: upstream.topics || [],
      homepage: upstream.homepage || "",
      repo_created_at: upstream.createdAt || "",
      repo_pushed_at: upstream.pushedAt || "",
      readme_bytes: upstream.readmeBytes,
      detected_source_lang: upstream.detectedSourceLang,
      embedded_langs: upstream.embeddedLangs,
      target_langs: upstream.targetLangs,
      has_zdoc_link: true,
      readme_excerpt: upstream.readmeExcerpt || "",
    });
  }

  const report = {
    checked_at: new Date().toISOString(),
    total_open_repo_request: issues.length,
    skipped_labeled: skippedLabeled,
    ready_for_review: readyForReview,
    needs_info: needsInfo,
    waiting_info: waitingInfo,
    already_indexed: alreadyIndexed,
    duplicates,
    errors,
  };

  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(
    `[local-onboard] Triaged ${issues.length} open "${LABEL_REQUEST}" issue(s) (${skippedLabeled} already labeled): ${readyForReview.length} ready for review, ${needsInfo.length} needs-info, ${waitingInfo.length} waiting-info, ${alreadyIndexed.length} already indexed, ${duplicates.length} duplicate, ${errors.length} error.`
  );
  for (const r of readyForReview) {
    const kb = (r.readme_bytes / 1024).toFixed(1);
    const langsLabel = Array.isArray(r.target_langs) && r.target_langs.length > 0 ? r.target_langs.join(",") : "all(8)";
    const forkTag = r.is_fork ? `, fork of ${r.parent_slug || "unknown"}` : "";
    const recoveredTag = r.had_needs_info ? " [recovered from needs-info]" : "";
    console.log(
      `  REVIEW   #${r.issue_number}  ${r.slug}  (${r.stars}★, ${kb} KB, src=${r.detected_source_lang}, langs=${langsLabel}${forkTag})${recoveredTag}`
    );
  }
  for (const n of needsInfo) {
    console.log(`  NEEDS    #${n.issue_number}  ${n.slug || n.title}  [${n.reason_code}] — ${n.reason}`);
  }
  for (const w of waitingInfo) {
    console.log(`  WAITING  #${w.issue_number}  ${w.slug || w.title}  [${w.reason_code}] (already labeled needs-info)`);
  }
  for (const a of alreadyIndexed) {
    console.log(
      `  INDEXED  #${a.issue_number}  ${a.slug}  (origin/main=${a.published_on_origin_main})`
    );
  }
  for (const d of duplicates) {
    console.log(`  DUP      #${d.issue_number}  ${d.slug}  (duplicate of #${d.duplicate_of})`);
  }
  for (const e of errors) {
    console.log(`  ERROR    #${e.issue_number}  ${e.requested_slug}  — ${e.error}`);
  }
}

async function cmdTriageApprove(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageApprove, "--triage-approve");
  const slug = extractSlugFromIssue(issue.title, issue.body);
  if (!slug) {
    console.error(`[local-onboard] Refusing --triage-approve #${issue.number}: no valid owner/repo slug found.`);
    process.exit(1);
  }

  // Independent hard-check guardrail (never bypassed even if caller was prompt-injected)
  const upstream = await inspectUpstreamRepo(slug);
  if (!upstream.ok) {
    console.error(
      `[local-onboard] Refusing --triage-approve #${issue.number} (${slug}): ${upstream.reason}`
    );
    process.exit(1);
  }
  if (!upstream.hasZdocLink) {
    console.error(
      `[local-onboard] Refusing --triage-approve #${issue.number} (${upstream.canonicalSlug}): README does not embed a zdoc.app / readme-i18n.com link pointing to this repository.`
    );
    process.exit(1);
  }

  const alreadyApproved = hasLabel(issue, LABEL_APPROVED);
  if (!alreadyApproved) {
    await addIssueLabels(issue.number, [LABEL_APPROVED]);
  }
  for (const staleLabel of [LABEL_NEEDS_INFO, LABEL_HUMAN_REVIEW, LABEL_REJECTED]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }

  console.log(
    `[local-onboard] ${alreadyApproved ? "Already approved" : "Approved"} #${issue.number} (${upstream.canonicalSlug}, ${upstream.stars}★, ${(upstream.readmeBytes / 1024).toFixed(1)} KB${upstream.isFork ? ", fork" : ""}).`
  );
}

async function cmdTriageNeedsInfo(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageNeedsInfo, "--triage-needs-info");
  if (hasLabel(issue, LABEL_APPROVED)) {
    console.log(`[local-onboard] Skipping --triage-needs-info #${issue.number}: already labeled "${LABEL_APPROVED}".`);
    return;
  }
  if (hasLabel(issue, LABEL_NEEDS_INFO)) {
    console.log(
      `[local-onboard] Skipping --triage-needs-info #${issue.number}: already labeled "${LABEL_NEEDS_INFO}" (avoiding duplicate comment).`
    );
    return;
  }

  const slug = extractSlugFromIssue(issue.title, issue.body);
  let reasonCode = "invalid_slug";
  let commentCtx = {};

  if (slug) {
    const registry = readRegistry();
    const existing = findRegistryEntry(registry, slug);
    if (existing && hasCompleteLocalTranslations(existing)) {
      console.error(
        `[local-onboard] Refusing --triage-needs-info #${issue.number}: ${existing.owner}/${existing.repo} is already indexed locally. Use --triage-close-indexed instead.`
      );
      process.exit(1);
    }

    const upstream = await inspectUpstreamRepo(slug);
    if (!upstream.ok) {
      reasonCode = upstream.reasonCode || "repo_unavailable";
      commentCtx = {
        requestedSlug: slug,
        canonicalSlug: upstream.canonicalSlug || slug,
        isFork: Boolean(upstream.isFork),
        parentSlug: upstream.parentSlug || "",
        readmeBytes: upstream.readmeBytes,
      };
    } else if (!upstream.hasZdocLink) {
      const existingCanonical = findRegistryEntry(registry, upstream.canonicalSlug);
      if (existingCanonical && hasCompleteLocalTranslations(existingCanonical)) {
        console.error(
          `[local-onboard] Refusing --triage-needs-info #${issue.number}: ${existingCanonical.owner}/${existingCanonical.repo} is already indexed locally. Use --triage-close-indexed instead.`
        );
        process.exit(1);
      }
      reasonCode = "missing_zdoc_link";
      commentCtx = {
        requestedSlug: slug,
        canonicalSlug: upstream.canonicalSlug,
        isFork: Boolean(upstream.isFork),
        parentSlug: upstream.parentSlug || "",
        readmeBytes: upstream.readmeBytes,
      };
    } else {
      console.error(
        `[local-onboard] Refusing --triage-needs-info #${issue.number} (${upstream.canonicalSlug}): repository now passes all hard checks (including zdoc link). Review and use --triage-approve instead.`
      );
      process.exit(1);
    }
  }

  const commentBody = buildNeedsInfoComment(reasonCode, commentCtx);
  await addIssueLabels(issue.number, [LABEL_NEEDS_INFO]);
  await createIssueComment(issue.number, commentBody);
  console.log(
    `[local-onboard] Labeled #${issue.number} "${LABEL_NEEDS_INFO}" [${reasonCode}] and posted guidance comment.`
  );
}

async function cmdTriageReject(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageReject, "--triage-reject");
  if (hasLabel(issue, LABEL_REJECTED)) {
    console.log(
      `[local-onboard] Skipping --triage-reject #${issue.number}: already labeled "${LABEL_REJECTED}" (avoiding duplicate comment).`
    );
    return;
  }

  const slug = extractSlugFromIssue(issue.title, issue.body);
  const commentBody = buildRejectedComment(slug, args.reason);

  await addIssueLabels(issue.number, [LABEL_REJECTED]);
  for (const staleLabel of [LABEL_APPROVED, LABEL_NEEDS_INFO, LABEL_HUMAN_REVIEW]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }
  await createIssueComment(issue.number, commentBody);
  console.log(
    `[local-onboard] Labeled #${issue.number}${slug ? ` (${slug})` : ""} "${LABEL_REJECTED}" and posted polite guidance comment.`
  );
}

async function cmdTriageHumanReview(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageHumanReview, "--triage-human-review");
  if (hasLabel(issue, LABEL_HUMAN_REVIEW)) {
    console.log(
      `[local-onboard] Skipping --triage-human-review #${issue.number}: already labeled "${LABEL_HUMAN_REVIEW}".`
    );
    return;
  }

  await addIssueLabels(issue.number, [LABEL_HUMAN_REVIEW]);
  console.log(`[local-onboard] Labeled #${issue.number} "${LABEL_HUMAN_REVIEW}" for maintainer follow-up.`);
}

async function cmdTriageCloseIndexed(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageCloseIndexed, "--triage-close-indexed");
  const slug = extractSlugFromIssue(issue.title, issue.body);
  if (!slug) {
    console.error(`[local-onboard] Refusing --triage-close-indexed #${issue.number}: no valid owner/repo slug found.`);
    process.exit(1);
  }

  const originRegistry = readOriginMainRegistry();
  if (!originRegistry) {
    console.error("[local-onboard] Could not read origin/main:content/registry.json.");
    process.exit(1);
  }

  let publishedEntry = findRegistryEntry(originRegistry, slug);
  if (!publishedEntry) {
    const [reqOwner, reqRepo] = slug.split("/");
    const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
      allow404: true,
    }).catch(() => null);
    if (info?.owner?.login && info?.name) {
      publishedEntry = findRegistryEntry(originRegistry, `${info.owner.login}/${info.name}`);
    }
  }

  if (!publishedEntry || publishedEntry.enabled === false) {
    console.error(
      `[local-onboard] Refusing --triage-close-indexed #${issue.number} (${slug}): repository is not yet published and enabled on origin/main.`
    );
    process.exit(1);
  }

  const canonicalSlug = `${publishedEntry.owner}/${publishedEntry.repo}`;
  const publishedMeta = readPublishedMeta(publishedEntry.owner, publishedEntry.repo, false);
  const commentBody = buildPublishedComment(canonicalSlug, publishedEntry, publishedMeta);

  await createIssueComment(issue.number, commentBody);
  for (const staleLabel of [LABEL_NEEDS_INFO, LABEL_ONBOARD_FAILED, LABEL_HUMAN_REVIEW]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issue.number}`,
    { method: "PATCH", body: { state: "closed", state_reason: "completed" } }
  );

  console.log(`[local-onboard] Commented live URLs and closed already-indexed issue #${issue.number} (${canonicalSlug}).`);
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
      const mergedTerms = [...new Set([...(existing.preserve_terms || []), ...args.preserveTerms])];
      existing.preserve_terms = mergedTerms;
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
