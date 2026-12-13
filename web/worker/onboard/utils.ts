import { BOT_UA_RE, type AnalyticsEnv } from "../analytics";

export interface OnboardEnv extends AnalyticsEnv {
  GITHUB_DISPATCH_TOKEN?: string;
  ONBOARD_API_SECRET?: string;
  ONBOARD_MIN_STARS?: string;
  ONBOARD_DAILY_CAP?: string;
  ONBOARD_DAILY_ISSUE_CAP?: string;
  ONBOARD_OWNER_DAILY_ISSUES?: string;
}

export interface OnboardQueueRow {
  slug: string;
  canonical_slug: string;
  status: string;
  stars: number;
  reason: string;
  attempts: number;
  created_at: number;
  updated_at: number;
}

export interface GithubInspection {
  status: "eligible_auto" | "eligible_review" | "not_found" | "not_linked" | "ineligible" | "api_error";
  canonicalOwner: string;
  canonicalRepo: string;
  canonicalSlug: string;
  stars: number;
  isFork: boolean;
  parentSlug: string;
  readmeBytes: number;
  detectedLang: string;
  reason: string;
}

export type OnboardOutcome =
  | { kind: "ready"; canonicalSlug: string }
  | { kind: "queued"; canonicalSlug: string; stars: number }
  | { kind: "processing"; canonicalSlug: string; stars: number }
  | { kind: "issue_created"; canonicalSlug: string; stars: number; issueNumber: number; issueUrl: string; reason: string }
  | { kind: "not_linked"; canonicalSlug: string; stars: number; reason: string }
  | { kind: "not_found"; canonicalSlug: string; reason: string }
  | { kind: "ineligible"; canonicalSlug: string; stars: number; reason: string }
  | { kind: "manual_fallback"; canonicalSlug: string; stars: number; issueUrl: string; reason: string }
  | { kind: "api_error"; canonicalSlug: string; reason: string };

export const DEFAULT_MIN_AUTO_STARS = 100;
export const DEFAULT_DAILY_AUTO_CAP = 0; // 0 = route all verified submissions to automatic GitHub review Issues (local maintainer batch onboarding)
export const DEFAULT_DAILY_ISSUE_CAP = 50;
export const DEFAULT_OWNER_DAILY_ISSUES = 5;
export const MIN_README_BYTES = 500;
export const MAX_README_BYTES = 81_920; // 80 KB for instant auto-onboard
export const NEGATIVE_CACHE_TTL_SEC = 600; // 10 minutes
export const REDISPATCH_STALE_SEC = 1800; // 30 minutes
export const PROCESSING_STALE_SEC = 3600; // 1 hour
export const DONE_DEPLOY_GRACE_SEC = 900; // 15 minutes grace window after push while Cloudflare deploys
export const MAX_ONBOARD_ATTEMPTS = 3;
export const CREATING_ISSUE_STALE_SEC = 60; // 1 minute lease for concurrent issue creation
export const OWNER_WINDOW_SEC = 86_400; // 24 hours
export const REPO_INFO_CACHE_TTL_SEC = 600; // 10 minutes

export const GITHUB_WORKFLOW_OWNER = "zdocapp";
export const GITHUB_WORKFLOW_REPO = "zdoc-app";
export const GITHUB_WORKFLOW_FILE = "onboard-repos.yml";

const VALID_OWNER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const VALID_REPO_RE = /^[A-Za-z0-9._-]{1,100}$/;

const LATIN_STOPWORDS: Record<"en" | "de" | "fr" | "es" | "pt", Set<string>> = {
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

export function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function htmlResponse(html: string, status: number): Response {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function utcDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function parsePositiveInt(raw: string | undefined, fallback: number, min = 1): number {
  const n = Number.parseInt(raw || "", 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, n);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function isAuthorizedInternal(request: Request, env: OnboardEnv): boolean {
  const secret = env.ONBOARD_API_SECRET?.trim();
  if (!secret) return false;
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const provided = auth.slice(7).trim();
  return timingSafeEqual(provided, secret);
}

export function isAllowedSameOriginBrowserRequest(request: Request, url: URL): boolean {
  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT_UA_RE.test(ua)) return false;

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && !["same-origin", "same-site", "none"].includes(fetchSite)) {
    return false;
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) {
    return false;
  }

  const referer = request.headers.get("referer");
  if (!origin && referer && !referer.startsWith(`${url.origin}/`) && referer !== url.origin) {
    return false;
  }

  return true;
}

export function decodeBase64Utf8(b64: string): string {
  const cleaned = b64.replace(/\s+/g, "");
  const bin = atob(cleaned);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder("utf-8").decode(bytes);
}

export function isValidRepoSlugParts(owner: string, repo: string): boolean {
  if (!VALID_OWNER_RE.test(owner) || !VALID_REPO_RE.test(repo)) return false;
  if (repo === "." || repo === ".." || repo.endsWith(".git")) return false;
  // Exclude common static asset extensions accidentally routed here
  if (/\.(?:png|jpe?g|gif|svg|ico|webp|css|js|json|xml|txt|map|woff2?)$/i.test(repo)) return false;
  return true;
}

export function readmeContainsRepoZdocLink(readmeText: string, owner: string, repo: string): boolean {
  const escOwner = escapeRegex(owner);
  const escRepo = escapeRegex(repo);
  const pattern = new RegExp(
    `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\\/)?${escOwner}\\/${escRepo}(?:[/?#)\\]"'\\s>]|$)`,
    "i",
  );
  return pattern.test(readmeText);
}

/**
 * Lightweight 9-language heuristic detector for README markdown content.
 * Strips fenced code, inline code, URLs, and HTML tags before script & stopword scoring.
 */
export function detectReadmeLang(markdown: string): string {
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

  const scores: Record<"en" | "de" | "fr" | "es" | "pt", number> = {
    en: 0,
    de: 0,
    fr: 0,
    es: 0,
    pt: 0,
  };

  for (const w of words) {
    if (LATIN_STOPWORDS.en.has(w)) scores.en++;
    if (LATIN_STOPWORDS.de.has(w)) scores.de++;
    if (LATIN_STOPWORDS.fr.has(w)) scores.fr++;
    if (LATIN_STOPWORDS.es.has(w)) scores.es++;
    if (LATIN_STOPWORDS.pt.has(w)) scores.pt++;
  }

  // Distinctive diacritic boosts for non-English Latin languages
  scores.de += Math.min(8, (cleaned.match(/[äöüßÄÖÜ]/g) || []).length);
  scores.es += Math.min(8, (cleaned.match(/[ñÑ¿¡]/g) || []).length * 2);
  scores.pt += Math.min(8, (cleaned.match(/[ãõÃÕ]/g) || []).length * 2);
  scores.fr += Math.min(6, (cleaned.match(/[œŒêëîïûùàè]/g) || []).length);

  let bestNonEn: "de" | "fr" | "es" | "pt" = "de";
  for (const lang of ["de", "fr", "es", "pt"] as const) {
    if (scores[lang] > scores[bestNonEn]) bestNonEn = lang;
  }

  if (scores[bestNonEn] >= 6 && scores[bestNonEn] > scores.en * 1.15) {
    return bestNonEn;
  }
  return "en";
}

export function extractCanonicalSlugFromReadmeUrl(apiUrl: string | undefined, fallback: string): string {
  if (!apiUrl) return fallback;
  const m = apiUrl.match(/\/repos\/([^/]+)\/([^/]+)\/contents\//i);
  if (m && isValidRepoSlugParts(m[1], m[2])) {
    return `${m[1]}/${m[2]}`;
  }
  return fallback;
}

export function parseIssueNumber(reason: string | null | undefined): number | null {
  if (!reason) return null;
  const m = reason.match(/^issue:(\d+)$/);
  if (!m) return null;
  const num = Number.parseInt(m[1], 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function buildIssueHtmlUrl(issueNumber: number): string {
  return `https://github.com/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues/${issueNumber}`;
}

export function buildSubmitIssueUrl(slug: string, stars?: number): string {
  const params = new URLSearchParams({
    template: "submit-repo.yml",
    title: `[Add Repo] ${slug}`,
    repo: slug,
  });
  if (typeof stars === "number" && stars >= 0) {
    params.set("notes", `Official README already includes a zdoc.app link (${stars} stars).`);
  }
  return `https://github.com/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues/new?${params.toString()}`;
}

export function githubHeaders(token: string, extra?: Record<string, string>): Record<string, string> {
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-edge-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}
