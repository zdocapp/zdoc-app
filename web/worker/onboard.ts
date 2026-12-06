import { BOT_UA_RE, type AnalyticsEnv } from "./analytics";
import { recordServerFunnelEvent } from "./metrics";

export interface OnboardEnv extends AnalyticsEnv {
  GITHUB_DISPATCH_TOKEN?: string;
  ONBOARD_API_SECRET?: string;
  ONBOARD_MIN_STARS?: string;
  ONBOARD_DAILY_CAP?: string;
  ONBOARD_DAILY_ISSUE_CAP?: string;
  ONBOARD_OWNER_DAILY_ISSUES?: string;
}

const DEFAULT_MIN_AUTO_STARS = 100;
const DEFAULT_DAILY_AUTO_CAP = 0; // 0 = route all verified submissions to automatic GitHub review Issues (local maintainer batch onboarding)
const DEFAULT_DAILY_ISSUE_CAP = 50;
const DEFAULT_OWNER_DAILY_ISSUES = 5;
const MIN_README_BYTES = 500;
const MAX_README_BYTES = 81_920; // 80 KB for instant auto-onboard
const NEGATIVE_CACHE_TTL_SEC = 600; // 10 minutes
const REDISPATCH_STALE_SEC = 1800; // 30 minutes
const PROCESSING_STALE_SEC = 3600; // 1 hour
const DONE_DEPLOY_GRACE_SEC = 900; // 15 minutes grace window after push while Cloudflare deploys
const MAX_ONBOARD_ATTEMPTS = 3;
const CREATING_ISSUE_STALE_SEC = 60; // 1 minute lease for concurrent issue creation
const OWNER_WINDOW_SEC = 86_400; // 24 hours
const REPO_INFO_CACHE_TTL_SEC = 600; // 10 minutes

const GITHUB_WORKFLOW_OWNER = "zdocapp";
const GITHUB_WORKFLOW_REPO = "zdoc-app";
const GITHUB_WORKFLOW_FILE = "onboard-repos.yml";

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

function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function htmlResponse(html: string, status: number): Response {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function utcDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function parsePositiveInt(raw: string | undefined, fallback: number, min = 1): number {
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

function isAuthorizedInternal(request: Request, env: OnboardEnv): boolean {
  const secret = env.ONBOARD_API_SECRET?.trim();
  if (!secret) return false;
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const provided = auth.slice(7).trim();
  return timingSafeEqual(provided, secret);
}

function isAllowedSameOriginBrowserRequest(request: Request, url: URL): boolean {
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

function decodeBase64Utf8(b64: string): string {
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

function extractCanonicalSlugFromReadmeUrl(apiUrl: string | undefined, fallback: string): string {
  if (!apiUrl) return fallback;
  const m = apiUrl.match(/\/repos\/([^/]+)\/([^/]+)\/contents\//i);
  if (m && isValidRepoSlugParts(m[1], m[2])) {
    return `${m[1]}/${m[2]}`;
  }
  return fallback;
}

function parseIssueNumber(reason: string | null | undefined): number | null {
  if (!reason) return null;
  const m = reason.match(/^issue:(\d+)$/);
  if (!m) return null;
  const num = Number.parseInt(m[1], 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function buildIssueHtmlUrl(issueNumber: number): string {
  return `https://github.com/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues/${issueNumber}`;
}

function buildSubmitIssueUrl(slug: string, stars?: number): string {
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

function githubHeaders(token: string, extra?: Record<string, string>): Record<string, string> {
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-edge-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}

interface OnboardQueueRow {
  slug: string;
  canonical_slug: string;
  status: string;
  stars: number;
  reason: string;
  attempts: number;
  created_at: number;
  updated_at: number;
}

interface GithubInspection {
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

async function inspectGithubRepo(
  owner: string,
  repo: string,
  token: string,
  minAutoStars: number,
): Promise<GithubInspection> {
  const headers = githubHeaders(token);
  const fallbackSlug = `${owner}/${repo}`;

  try {
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      { headers },
    );
    if (repoRes.status === 404) {
      return {
        status: "not_found",
        canonicalOwner: owner,
        canonicalRepo: repo,
        canonicalSlug: fallbackSlug,
        stars: 0,
        isFork: false,
        parentSlug: "",
        readmeBytes: 0,
        detectedLang: "en",
        reason: "Repository not found",
      };
    }
    if (!repoRes.ok) {
      return {
        status: "api_error",
        canonicalOwner: owner,
        canonicalRepo: repo,
        canonicalSlug: fallbackSlug,
        stars: 0,
        isFork: false,
        parentSlug: "",
        readmeBytes: 0,
        detectedLang: "en",
        reason: `GitHub API returned ${repoRes.status}`,
      };
    }

    const repoData = (await repoRes.json()) as {
      owner?: { login?: string };
      name?: string;
      private?: boolean;
      fork?: boolean;
      parent?: { full_name?: string };
      archived?: boolean;
      disabled?: boolean;
      stargazers_count?: number;
    };

    const canonicalOwner = repoData.owner?.login || owner;
    const canonicalRepo = repoData.name || repo;
    const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
    const stars = Number(repoData.stargazers_count) || 0;
    const isFork = Boolean(repoData.fork);
    const parentSlug = typeof repoData.parent?.full_name === "string" ? repoData.parent.full_name : "";

    if (repoData.private || repoData.archived || repoData.disabled) {
      return {
        status: "ineligible",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes: 0,
        detectedLang: "en",
        reason: "Repository is private, archived, or disabled",
      };
    }

    const readmeRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
      { headers },
    );
    if (!readmeRes.ok) {
      return {
        status: "not_linked",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes: 0,
        detectedLang: "en",
        reason: "No readable README found",
      };
    }

    const readmeData = (await readmeRes.json()) as { content?: string; size?: number };
    const readmeText = decodeBase64Utf8(readmeData.content || "");
    const readmeBytes = new TextEncoder().encode(readmeText).byteLength;
    const detectedLang = detectReadmeLang(readmeText);

    const hasOwnLink =
      readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
      readmeContainsRepoZdocLink(readmeText, owner, repo);

    if (!hasOwnLink) {
      return {
        status: "not_linked",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: "README does not contain a zdoc.app link pointing to this repository",
      };
    }

    if (readmeBytes < MIN_README_BYTES) {
      return {
        status: "ineligible",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `README is too short (${readmeBytes} bytes; minimum is ${MIN_README_BYTES} bytes)`,
      };
    }

    if (readmeBytes > MAX_README_BYTES) {
      return {
        status: "eligible_review",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `Large README (${(readmeBytes / 1024).toFixed(1)} KB > 80 KB)`,
      };
    }

    if (stars < minAutoStars) {
      return {
        status: "eligible_review",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `Under ${minAutoStars} stars (${stars}★)`,
      };
    }

    return {
      status: "eligible_auto",
      canonicalOwner,
      canonicalRepo,
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      readmeBytes,
      detectedLang,
      reason: "",
    };
  } catch (err) {
    return {
      status: "api_error",
      canonicalOwner: owner,
      canonicalRepo: repo,
      canonicalSlug: fallbackSlug,
      stars: 0,
      isFork: false,
      parentSlug: "",
      readmeBytes: 0,
      detectedLang: "en",
      reason: err instanceof Error ? err.message : "Network error",
    };
  }
}

async function dispatchOnboardWorkflow(token: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/actions/workflows/${GITHUB_WORKFLOW_FILE}/dispatches`,
      {
        method: "POST",
        headers: githubHeaders(token, { "Content-Type": "application/json" }),
        body: JSON.stringify({ ref: "main" }),
      },
    );
    return res.status === 204 || res.ok;
  } catch {
    return false;
  }
}

async function consumeQuotaKey(db: D1Database, key: string, cap: number): Promise<boolean> {
  await db.prepare("INSERT OR IGNORE INTO onboard_daily_quota (date, count) VALUES (?, 0)").bind(key).run();
  const updateRes = await db
    .prepare("UPDATE onboard_daily_quota SET count = count + 1 WHERE date = ? AND count < ?")
    .bind(key, cap)
    .run();
  return (updateRes.meta?.changes ?? 0) > 0;
}

async function releaseQuotaKey(db: D1Database, key: string): Promise<void> {
  try {
    await db
      .prepare("UPDATE onboard_daily_quota SET count = CASE WHEN count > 0 THEN count - 1 ELSE 0 END WHERE date = ?")
      .bind(key)
      .run();
  } catch {
    // Non-fatal rollback
  }
}

async function findExistingOpenReviewIssue(
  canonicalSlug: string,
  token: string,
): Promise<{ number: number; htmlUrl: string; createdAtSec: number | null } | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues?state=open&labels=repo-request&per_page=100`,
      { headers: githubHeaders(token) },
    );
    if (!res.ok) return null;
    const issues = (await res.json()) as Array<{
      number?: number;
      html_url?: string;
      title?: string;
      body?: string;
      created_at?: string;
      pull_request?: unknown;
    }>;

    const escSlug = escapeRegex(canonicalSlug);
    const exactSlugRe = new RegExp(`(?:^|[\\s\`\\[])${escSlug}(?:$|[\\s\`\\]/?#)"'>])`, "i");
    const exactUrlRe = new RegExp(`github\\.com\\/${escSlug}(?:[/?#)\\]"'\\s>]|$)`, "i");

    for (const issue of issues) {
      if (issue.pull_request || !issue.number) continue;
      const title = issue.title || "";
      const body = issue.body || "";
      if (exactSlugRe.test(title) || exactUrlRe.test(body)) {
        const parsedTs = issue.created_at ? Math.floor(Date.parse(issue.created_at) / 1000) : NaN;
        return {
          number: issue.number,
          htmlUrl: issue.html_url || buildIssueHtmlUrl(issue.number),
          createdAtSec: Number.isFinite(parsedTs) && parsedTs > 0 ? parsedTs : null,
        };
      }
    }
  } catch {
    // Non-fatal; proceed to creation
  }
  return null;
}

async function createAutoReviewIssue(
  inspection: GithubInspection,
  triggerReason: string,
  token: string,
): Promise<{ number: number; htmlUrl: string } | null> {
  const sizeKb = (inspection.readmeBytes / 1024).toFixed(1);
  const sizeNote = inspection.readmeBytes > MAX_README_BYTES ? `${sizeKb} KB (>80 KB)` : `${sizeKb} KB`;
  const forkNote = inspection.isFork
    ? `Yes (parent: \`${inspection.parentSlug || "unknown"}\`)`
    : "No";

  // Keep the target repo URL as the very first URL in the body so onboard-repos.yml always extracts it accurately.
  const body = [
    `https://github.com/${inspection.canonicalSlug}`,
    "",
    "Auto-submitted via zdoc.app after verifying that the official README embeds a `zdoc.app` link.",
    "",
    "| Field | Value |",
    "| :--- | :--- |",
    `| Repository | \`${inspection.canonicalSlug}\` |`,
    `| Stars | ${inspection.stars} |`,
    `| Fork | ${forkNote} |`,
    `| README Size | ${sizeNote} |`,
    `| Detected Source Language | \`${inspection.detectedLang}\` |`,
    `| Review Reason | ${triggerReason || "Standard review"} |`,
    "",
    "---",
    "_Maintainer action: add the `approved` label to queue this repository for the next local translation & publish run._",
  ].join("\n");

  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues`,
      {
        method: "POST",
        headers: githubHeaders(token, { "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: `[Add Repo] ${inspection.canonicalSlug}`,
          body,
          labels: ["repo-request"],
        }),
      },
    );
    if (!res.ok) {
      console.warn(`[onboard] Failed to create GitHub issue (${res.status}) for ${inspection.canonicalSlug}`);
      return null;
    }
    const created = (await res.json()) as { number?: number; html_url?: string };
    if (!created.number) return null;
    return {
      number: created.number,
      htmlUrl: created.html_url || buildIssueHtmlUrl(created.number),
    };
  } catch (err) {
    console.warn("[onboard] Exception creating GitHub issue:", err);
    return null;
  }
}

async function ensureAutoReviewIssue(
  db: D1Database,
  inspection: GithubInspection,
  triggerReason: string,
  token: string,
  nowSec: number,
  dailyIssueCap: number,
  ownerDailyLimit: number,
  allowTakeoverQueued = false,
): Promise<OnboardOutcome> {
  const canonicalKey = inspection.canonicalSlug.toLowerCase();

  // 1. Check D1 for an already-created issue for the canonical slug
  const existingCanonical = await db
    .prepare("SELECT canonical_slug, status, stars, reason FROM onboard_queue WHERE slug = ?")
    .bind(canonicalKey)
    .first<Pick<OnboardQueueRow, "canonical_slug" | "status" | "stars" | "reason">>();

  if (existingCanonical?.status === "issue_created") {
    const existingNum = parseIssueNumber(existingCanonical.reason);
    if (existingNum) {
      return {
        kind: "issue_created",
        canonicalSlug: existingCanonical.canonical_slug,
        stars: inspection.stars,
        issueNumber: existingNum,
        issueUrl: buildIssueHtmlUrl(existingNum),
        reason: triggerReason,
      };
    }
  }

  // 2. Check GitHub open repo-request issues to avoid duplicate submissions
  const existingGhIssue = await findExistingOpenReviewIssue(inspection.canonicalSlug, token);
  if (existingGhIssue) {
    const recordedCreatedAt = existingGhIssue.createdAtSec ?? nowSec;
    await db
      .prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, 'issue_created', ?, ?, 1, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = 'issue_created',
           stars = excluded.stars,
           reason = excluded.reason,
           created_at = CASE WHEN onboard_queue.status = 'issue_created' THEN onboard_queue.created_at ELSE excluded.created_at END,
           updated_at = excluded.updated_at`,
      )
      .bind(canonicalKey, inspection.canonicalSlug, inspection.stars, `issue:${existingGhIssue.number}`, recordedCreatedAt, nowSec)
      .run();

    return {
      kind: "issue_created",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueNumber: existingGhIssue.number,
      issueUrl: existingGhIssue.htmlUrl,
      reason: triggerReason,
    };
  }

  // 3. Per-owner 24h auto-issue limit (zero schema change using exact prefix match on slug)
  const ownerPrefix = `${inspection.canonicalOwner.toLowerCase()}/`;
  const ownerWindowStart = nowSec - OWNER_WINDOW_SEC;
  const ownerCountRow = await db
    .prepare(
      `SELECT COUNT(*) AS cnt FROM onboard_queue
       WHERE substr(slug, 1, ?) = ? AND status = 'issue_created' AND created_at >= ?`,
    )
    .bind(ownerPrefix.length, ownerPrefix, ownerWindowStart)
    .first<{ cnt: number }>();

  if ((ownerCountRow?.cnt ?? 0) >= ownerDailyLimit) {
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: `Owner auto-submission limit (${ownerDailyLimit}/24h) reached; please submit directly via GitHub Issue.`,
    };
  }

  // 4. Atomically acquire a short-lived D1 lock so concurrent requests never create duplicate Issues
  const lockStaleCutoff = nowSec - CREATING_ISSUE_STALE_SEC;
  const blockedStatusesSql = allowTakeoverQueued
    ? "('issue_created', 'creating_issue')"
    : "('queued', 'processing', 'issue_created', 'creating_issue')";
  const lockRes = await db
    .prepare(
      `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
       VALUES (?, ?, 'creating_issue', ?, '', 1, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET
         canonical_slug = excluded.canonical_slug,
         status = 'creating_issue',
         stars = excluded.stars,
         updated_at = excluded.updated_at
       WHERE onboard_queue.status NOT IN ${blockedStatusesSql}
          OR (onboard_queue.status = 'creating_issue' AND onboard_queue.updated_at < ?)`,
    )
    .bind(canonicalKey, inspection.canonicalSlug, inspection.stars, nowSec, nowSec, lockStaleCutoff)
    .run();

  if ((lockRes.meta?.changes ?? 0) === 0) {
    // Another concurrent request owns the lock or already created the Issue; wait briefly and re-read
    await new Promise((resolve) => setTimeout(resolve, 700));
    const latest = await db
      .prepare("SELECT canonical_slug, status, stars, reason FROM onboard_queue WHERE slug = ?")
      .bind(canonicalKey)
      .first<Pick<OnboardQueueRow, "canonical_slug" | "status" | "stars" | "reason">>();
    if (latest?.status === "issue_created") {
      const existingNum = parseIssueNumber(latest.reason);
      if (existingNum) {
        return {
          kind: "issue_created",
          canonicalSlug: latest.canonical_slug,
          stars: latest.stars,
          issueNumber: existingNum,
          issueUrl: buildIssueHtmlUrl(existingNum),
          reason: triggerReason,
        };
      }
    }
    if (!allowTakeoverQueued && (latest?.status === "queued" || latest?.status === "processing")) {
      return { kind: latest.status, canonicalSlug: latest.canonical_slug, stars: latest.stars };
    }
    return {
      kind: "api_error",
      canonicalSlug: inspection.canonicalSlug,
      reason: "Submission is already in progress; please retry in a few seconds.",
    };
  }

  // 5. Global daily auto-issue cap (reuses onboard_daily_quota with 'issue:YYYY-MM-DD' key)
  const issueQuotaKey = `issue:${utcDateString()}`;
  const hasIssueQuota = await consumeQuotaKey(db, issueQuotaKey, dailyIssueCap);
  if (!hasIssueQuota) {
    await db
      .prepare("UPDATE onboard_queue SET status = 'failed', reason = 'daily issue cap reached', updated_at = ? WHERE slug = ? AND status = 'creating_issue'")
      .bind(nowSec, canonicalKey)
      .run();
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: `Daily auto-submission capacity (${dailyIssueCap}/day) reached; please submit directly via GitHub Issue.`,
    };
  }

  // 6. Create the GitHub Issue automatically
  const created = await createAutoReviewIssue(inspection, triggerReason, token);
  if (!created) {
    await releaseQuotaKey(db, issueQuotaKey);
    await db
      .prepare("UPDATE onboard_queue SET status = 'failed', reason = 'issue creation failed', updated_at = ? WHERE slug = ? AND status = 'creating_issue'")
      .bind(nowSec, canonicalKey)
      .run();
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: "Automatic issue submission is temporarily unavailable; please submit via the pre-filled GitHub Issue link.",
    };
  }

  await db
    .prepare(
      `UPDATE onboard_queue
       SET canonical_slug = ?, status = 'issue_created', stars = ?, reason = ?, created_at = ?, updated_at = ?
       WHERE slug = ?`,
    )
    .bind(inspection.canonicalSlug, inspection.stars, `issue:${created.number}`, nowSec, nowSec, canonicalKey)
    .run();

  return {
    kind: "issue_created",
    canonicalSlug: inspection.canonicalSlug,
    stars: inspection.stars,
    issueNumber: created.number,
    issueUrl: created.htmlUrl,
    reason: triggerReason,
  };
}

/**
 * Core link verification, auto-onboarding (100★+), and automatic review Issue creation (<100★ or >80KB).
 * Shared by both POST /api/activate and GET /{locale}/{owner}/{repo}.
 */
async function evaluateAndTriggerOnboard(
  owner: string,
  repo: string,
  forceRetry: boolean,
  env: OnboardEnv,
  ctx: ExecutionContext,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<OnboardOutcome> {
  const fallbackSlug = `${owner}/${repo}`;
  if (!env.DB || !env.GITHUB_DISPATCH_TOKEN?.trim()) {
    return { kind: "api_error", canonicalSlug: fallbackSlug, reason: "Onboarding service is not configured" };
  }

  const minAutoStars = parsePositiveInt(env.ONBOARD_MIN_STARS, DEFAULT_MIN_AUTO_STARS, 0);
  const dailyCap = parsePositiveInt(env.ONBOARD_DAILY_CAP, DEFAULT_DAILY_AUTO_CAP, 0);
  const instantAutoEnabled = dailyCap > 0;
  const dailyIssueCap = parsePositiveInt(env.ONBOARD_DAILY_ISSUE_CAP, DEFAULT_DAILY_ISSUE_CAP, 1);
  const ownerDailyLimit = parsePositiveInt(env.ONBOARD_OWNER_DAILY_ISSUES, DEFAULT_OWNER_DAILY_ISSUES, 1);

  const slugKey = fallbackSlug.toLowerCase();
  const nowSec = Math.floor(Date.now() / 1000);
  const token = env.GITHUB_DISPATCH_TOKEN.trim();

  try {
    const existing = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
      .bind(slugKey)
      .first<OnboardQueueRow>();

    if (existing) {
      if (existing.status === "done") {
        const indexed = await resolveCanonicalRepo(existing.canonical_slug);
        if (indexed) {
          return { kind: "ready", canonicalSlug: indexed };
        }
        if (nowSec - existing.updated_at < DONE_DEPLOY_GRACE_SEC) {
          return { kind: "processing", canonicalSlug: existing.canonical_slug, stars: existing.stars };
        }
        if (!forceRetry && existing.attempts >= MAX_ONBOARD_ATTEMPTS) {
          return {
            kind: "ineligible",
            canonicalSlug: existing.canonical_slug,
            stars: existing.stars,
            reason: existing.reason || "Onboarding completed previously; deployment pending",
          };
        }
      }

      if (instantAutoEnabled && existing.status === "queued") {
        if (nowSec - existing.updated_at >= REDISPATCH_STALE_SEC && existing.attempts <= MAX_ONBOARD_ATTEMPTS) {
          ctx.waitUntil(
            (async () => {
              await env.DB!.prepare("UPDATE onboard_queue SET updated_at = ? WHERE slug = ?").bind(nowSec, slugKey).run();
              await dispatchOnboardWorkflow(token);
            })(),
          );
        }
        return { kind: "queued", canonicalSlug: existing.canonical_slug, stars: existing.stars };
      }

      if (instantAutoEnabled && existing.status === "processing" && nowSec - existing.updated_at < PROCESSING_STALE_SEC) {
        return { kind: "processing", canonicalSlug: existing.canonical_slug, stars: existing.stars };
      }

      if (existing.status === "issue_created") {
        const issueNum = parseIssueNumber(existing.reason);
        if (issueNum) {
          return {
            kind: "issue_created",
            canonicalSlug: existing.canonical_slug,
            stars: existing.stars,
            issueNumber: issueNum,
            issueUrl: buildIssueHtmlUrl(issueNum),
            reason: "",
          };
        }
      }

      if (!forceRetry && nowSec - existing.updated_at < NEGATIVE_CACHE_TTL_SEC) {
        if (existing.status === "not_linked") {
          return { kind: "not_linked", canonicalSlug: existing.canonical_slug, stars: existing.stars, reason: existing.reason };
        }
        if (existing.status === "ineligible" || existing.status === "failed") {
          return { kind: "ineligible", canonicalSlug: existing.canonical_slug, stars: existing.stars, reason: existing.reason };
        }
      }
    }

    const inspection = await inspectGithubRepo(owner, repo, token, minAutoStars);
    if (inspection.status === "api_error") {
      return { kind: "api_error", canonicalSlug: inspection.canonicalSlug, reason: inspection.reason };
    }
    if (inspection.status === "not_found") {
      return { kind: "not_found", canonicalSlug: inspection.canonicalSlug, reason: inspection.reason };
    }

    // Re-check static index after GitHub resolves canonical owner/repo (catches historical renames/transfers)
    const indexedCanonical = await resolveCanonicalRepo(inspection.canonicalSlug);
    if (indexedCanonical) {
      if (slugKey !== indexedCanonical.toLowerCase()) {
        ctx.waitUntil(
          env.DB.prepare(
            `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
             VALUES (?, ?, 'done', ?, 'redirect', 0, ?, ?)
             ON CONFLICT(slug) DO UPDATE SET
               canonical_slug = excluded.canonical_slug,
               status = 'done',
               stars = excluded.stars,
               reason = 'redirect',
               updated_at = excluded.updated_at`,
          )
            .bind(slugKey, indexedCanonical, inspection.stars, nowSec, nowSec)
            .run()
            .catch(() => {}),
        );
      }
      return { kind: "ready", canonicalSlug: indexedCanonical };
    }

    if (inspection.status === "not_linked" || inspection.status === "ineligible") {
      await env.DB.prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 0, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = excluded.status,
           stars = excluded.stars,
           reason = excluded.reason,
           updated_at = excluded.updated_at`,
      )
        .bind(slugKey, inspection.canonicalSlug, inspection.status, inspection.stars, inspection.reason, nowSec, nowSec)
        .run();

      if (inspection.status === "not_linked") {
        return {
          kind: "not_linked",
          canonicalSlug: inspection.canonicalSlug,
          stars: inspection.stars,
          reason: inspection.reason,
        };
      }
      return {
        kind: "ineligible",
        canonicalSlug: inspection.canonicalSlug,
        stars: inspection.stars,
        reason: inspection.reason,
      };
    }

    const canonicalKey = inspection.canonicalSlug.toLowerCase();
    if (canonicalKey !== slugKey) {
      const existingCanonical = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
        .bind(canonicalKey)
        .first<OnboardQueueRow>();
      if (instantAutoEnabled && existingCanonical?.status === "queued") {
        return { kind: "queued", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (instantAutoEnabled && existingCanonical?.status === "processing" && nowSec - existingCanonical.updated_at < PROCESSING_STALE_SEC) {
        return { kind: "processing", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (existingCanonical?.status === "done" && nowSec - existingCanonical.updated_at < DONE_DEPLOY_GRACE_SEC) {
        return { kind: "processing", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (existingCanonical?.status === "issue_created") {
        const issueNum = parseIssueNumber(existingCanonical.reason);
        if (issueNum) {
          return {
            kind: "issue_created",
            canonicalSlug: existingCanonical.canonical_slug,
            stars: existingCanonical.stars,
            issueNumber: issueNum,
            issueUrl: buildIssueHtmlUrl(issueNum),
            reason: "",
          };
        }
      }
    }

    // Channel A: 100★+ and README <= 80 KB -> Instant automatic translation (only when ONBOARD_DAILY_CAP > 0)
    if (instantAutoEnabled && inspection.status === "eligible_auto") {
      const staleProcessingCutoff = nowSec - PROCESSING_STALE_SEC;
      const staleDoneCutoff = nowSec - DONE_DEPLOY_GRACE_SEC;
      const enqueueRes = await env.DB.prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, 'queued', ?, '', 1, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = 'queued',
           stars = excluded.stars,
           reason = '',
           attempts = onboard_queue.attempts + 1,
           updated_at = excluded.updated_at
         WHERE (
             onboard_queue.status NOT IN ('queued', 'processing', 'done', 'issue_created', 'creating_issue')
             OR (onboard_queue.status = 'processing' AND onboard_queue.updated_at < ?)
             OR (onboard_queue.status = 'done' AND onboard_queue.updated_at < ?)
           )
           AND onboard_queue.attempts < ?`,
      )
        .bind(
          canonicalKey,
          inspection.canonicalSlug,
          inspection.stars,
          nowSec,
          nowSec,
          staleProcessingCutoff,
          staleDoneCutoff,
          MAX_ONBOARD_ATTEMPTS,
        )
        .run();

      if ((enqueueRes.meta?.changes ?? 0) === 0) {
        const latest = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
          .bind(canonicalKey)
          .first<OnboardQueueRow>();
        if (latest) {
          if (latest.status === "queued" && latest.attempts <= MAX_ONBOARD_ATTEMPTS) {
            return { kind: "queued", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "processing" && nowSec - latest.updated_at < PROCESSING_STALE_SEC) {
            return { kind: "processing", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "done" && nowSec - latest.updated_at < DONE_DEPLOY_GRACE_SEC) {
            return { kind: "processing", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "issue_created") {
            const issueNum = parseIssueNumber(latest.reason);
            if (issueNum) {
              return {
                kind: "issue_created",
                canonicalSlug: latest.canonical_slug,
                stars: latest.stars,
                issueNumber: issueNum,
                issueUrl: buildIssueHtmlUrl(issueNum),
                reason: "",
              };
            }
          }
          if (latest.attempts >= MAX_ONBOARD_ATTEMPTS) {
            return ensureAutoReviewIssue(
              env.DB,
              inspection,
              `Automatic onboarding reached retry limit (${MAX_ONBOARD_ATTEMPTS} attempts)`,
              token,
              nowSec,
              dailyIssueCap,
              ownerDailyLimit,
            );
          }
        }
        return { kind: "queued", canonicalSlug: inspection.canonicalSlug, stars: inspection.stars };
      }

      const hasQuota = await consumeQuotaKey(env.DB, utcDateString(), dailyCap);
      if (hasQuota) {
        ctx.waitUntil(dispatchOnboardWorkflow(token));
        return { kind: "queued", canonicalSlug: inspection.canonicalSlug, stars: inspection.stars };
      }

      // Daily auto-onboard cap reached -> release queued lock and gracefully route to automatic review Issue
      await env.DB.prepare(
        `UPDATE onboard_queue
         SET status = 'failed',
             reason = 'daily cap reached',
             attempts = CASE WHEN attempts > 0 THEN attempts - 1 ELSE 0 END,
             updated_at = ?
         WHERE slug = ? AND status = 'queued'`,
      )
        .bind(nowSec, canonicalKey)
        .run();

      return ensureAutoReviewIssue(
        env.DB,
        inspection,
        `Daily instant auto-onboard cap (${dailyCap}/day) reached`,
        token,
        nowSec,
        dailyIssueCap,
        ownerDailyLimit,
      );
    }

    // Channel B: Automatic GitHub Issue creation for maintainer review (all repos when instant auto-onboard is off)
    const reviewReason =
      !instantAutoEnabled && inspection.status === "eligible_auto"
        ? "Queued for daily maintainer review"
        : inspection.reason;
    return ensureAutoReviewIssue(
      env.DB,
      inspection,
      reviewReason,
      token,
      nowSec,
      dailyIssueCap,
      ownerDailyLimit,
      !instantAutoEnabled,
    );
  } catch (err) {
    console.error("[onboard] Edge onboard error:", err);
    return {
      kind: "api_error",
      canonicalSlug: fallbackSlug,
      reason: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}

function renderWaitingPage(locale: string, canonicalSlug: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const title = isZh ? `正在生成 ${safeSlug} 多语言译文 | zdoc.app` : `Generating translations for ${safeSlug} | zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，正在自动收录" : "zdoc Link Detected — Generating Translations";
  const body = isZh
    ? `我们已确认 <strong>${safeSlug}</strong> 的官方 README 嵌入了 zdoc.app 链接，系统正在后台生成 9 语种译文并部署上线（通常需要 2–4 分钟）。本页面将自动检测并在上线后刷新。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README. Our pipeline is generating 9-language translations and deploying now (typically 2–4 minutes). This page will refresh automatically once live.`;
  const ghLabel = isZh ? "先去 GitHub 查看原文" : "Read Original on GitHub";
  const statusLabel = isZh ? "后台自动构建中，每 15 秒检测一次上线状态..." : "Building in the background, checking status every 15s...";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .muted { color: #8b949e; } .btn-sec { border-color: #30363d; color: #e6edf3; } }
    .card { max-width: 540px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.04); }
    .spinner { width: 32px; height: 32px; border: 3px solid rgba(37,99,235,0.2); border-top-color: #2563eb; border-radius: 50%; animation: spin 0.9s linear infinite; margin: 0 auto 20px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    h1 { font-size: 22px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 20px; }
    .muted { color: #6b7280; font-size: 13px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 20px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <div class="spinner" id="spinner" aria-hidden="true"></div>
    <h1 id="heading">${heading}</h1>
    <p id="body-text">${body}</p>
    <p class="muted" id="status-text">${statusLabel}</p>
    <div class="actions" id="actions">
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
      <a class="btn-sec" href="/${safeLocale}">zdoc.app</a>
    </div>
  </main>
  <script>
    (function () {
      var slug = ${JSON.stringify(canonicalSlug)};
      var locale = ${JSON.stringify(locale)};
      var isZh = ${JSON.stringify(isZh)};
      var attempts = 0;
      var timer = null;
      function stop() {
        if (timer) { clearInterval(timer); timer = null; }
        var sp = document.getElementById("spinner");
        if (sp) sp.style.display = "none";
      }
      function poll() {
        attempts++;
        if (attempts > 100) {
          stop();
          var st = document.getElementById("status-text");
          if (st) st.textContent = isZh ? "后台仍在处理中，请稍后刷新页面查看。" : "Still processing in the background. Please refresh later.";
          return;
        }
        fetch("/api/onboard-status?repo=" + encodeURIComponent(slug), { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (!d) return;
            if (d.status === "ready") {
              stop();
              window.location.replace("/" + locale + "/" + (d.canonical || slug));
            } else if (d.status === "issue_created") {
              stop();
              var h = document.getElementById("heading");
              var b = document.getElementById("body-text");
              var st = document.getElementById("status-text");
              var acts = document.getElementById("actions");
              if (h) h.textContent = isZh ? "已转入人工处理队列" : "Moved to Manual Review Queue";
              if (b) b.textContent = isZh
                ? "自动翻译遇到异常，系统已自动创建追踪记录（Issue #" + (d.issueNumber || "") + "），维护者处理完成后将自动上线。"
                : "Automatic translation hit an issue and was moved to maintainer review (Issue #" + (d.issueNumber || "") + "). It will go live once processed.";
              if (st) st.textContent = "";
              if (acts && d.issueUrl) {
                var a = document.createElement("a");
                a.className = "btn-pri";
                a.href = d.issueUrl;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = isZh ? ("查看处理进度 (Issue #" + (d.issueNumber || "") + ")") : ("Track Progress (Issue #" + (d.issueNumber || "") + ")");
                acts.insertBefore(a, acts.firstChild);
              }
            } else if (d.status === "failed" || d.status === "ineligible") {
              stop();
              var st2 = document.getElementById("status-text");
              if (st2) st2.textContent = (isZh ? "自动收录未能完成：" : "Automatic onboarding could not complete: ") + (d.reason || "");
            }
          })
          .catch(function () {});
      }
      timer = setInterval(poll, 15000);
    })();
  </script>
</body>
</html>`;
  return htmlResponse(html, 202);
}

function renderReviewSubmittedPage(locale: string, canonicalSlug: string, issueNumber: number, issueUrl: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const safeIssueUrl = escapeHtml(issueUrl);
  const title = isZh ? `已提交收录 ${safeSlug} | zdoc.app` : `Submitted ${safeSlug} | zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，已自动进入收录队列" : "zdoc Link Verified — Queued for Publishing";
  const body = isZh
    ? `我们已确认 <strong>${safeSlug}</strong> 的官方 README 包含 zdoc.app 链接，并为你自动创建了收录追踪记录（<strong>Issue #${issueNumber}</strong>）。维护者确认后将完成 9 语种翻译并上线（通常 24 小时内），你无需进行任何其他操作。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README and automatically queued it for publishing (<strong>Issue #${issueNumber}</strong>). Once confirmed by a maintainer, 9-language translations will be published (typically within 24 hours) with no further action needed.`;
  const trackLabel = isZh ? `查看收录进度 (Issue #${issueNumber})` : `Track Progress (Issue #${issueNumber})`;
  const ghLabel = isZh ? "返回 GitHub 原仓库" : "View on GitHub";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .btn-sec { border-color: #30363d; color: #e6edf3; } .badge { background: rgba(34,197,94,0.16); color: #4ade80; } }
    .card { max-width: 560px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.04); }
    .badge { width: 40px; height: 40px; border-radius: 9999px; background: #dcfce7; color: #15803d; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 20px; font-weight: 700; }
    h1 { font-size: 21px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 20px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 22px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge" aria-hidden="true">✓</div>
    <h1>${heading}</h1>
    <p>${body}</p>
    <div class="actions">
      <a class="btn-pri" href="${safeIssueUrl}" target="_blank" rel="noopener noreferrer">${trackLabel}</a>
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(html, 202);
}

function renderManualFallbackPage(locale: string, canonicalSlug: string, issueUrl: string, reason: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const safeIssueUrl = escapeHtml(issueUrl);
  const title = isZh ? `申请收录 ${safeSlug} | zdoc.app` : `Submit ${safeSlug} to zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，点击完成收录提交" : "zdoc Link Verified — Complete Submission";
  const body = isZh
    ? `我们已检测到 <strong>${safeSlug}</strong> 的官方 README 包含 zdoc.app 链接。请点击下方按钮打开已自动填好的 GitHub Issue 完成提交，确认后即自动翻译上线。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README. Click below to open a pre-filled GitHub Issue and complete your submission.`;
  const submitLabel = isZh ? "一键提交收录申请（GitHub Issue）" : "Submit Onboarding Request (GitHub Issue)";
  const ghLabel = isZh ? "返回 GitHub 原仓库" : "View on GitHub";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .muted { color: #8b949e; } .btn-sec { border-color: #30363d; color: #e6edf3; } }
    .card { max-width: 560px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; }
    h1 { font-size: 21px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 16px; }
    .muted { color: #6b7280; font-size: 13px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 22px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <h1>${heading}</h1>
    <p>${body}</p>
    ${reason ? `<p class="muted">${escapeHtml(reason)}</p>` : ""}
    <div class="actions">
      <a class="btn-pri" href="${safeIssueUrl}" target="_blank" rel="noopener noreferrer">${submitLabel}</a>
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(html, 202);
}

/**
 * Edge self-healing auto-onboarding check for unindexed localized repo requests.
 * Returns a Response (202 waiting / review-submitted page) when handled, or null to fall back to default 404.
 */
export async function maybeHandleAutoOnboard(
  request: Request,
  url: URL,
  locale: string,
  owner: string,
  repo: string,
  env: OnboardEnv,
  ctx: ExecutionContext,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<Response | null> {
  if (request.method !== "GET") return null;
  if (!env.DB || !env.GITHUB_DISPATCH_TOKEN?.trim()) return null;
  if (!isValidRepoSlugParts(owner, repo)) return null;

  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT_UA_RE.test(ua)) return null;

  const forceRetry = url.searchParams.get("retry") === "1";
  const outcome = await evaluateAndTriggerOnboard(owner, repo, forceRetry, env, ctx, resolveCanonicalRepo);

  if (outcome.kind === "ready") {
    const dest = new URL(`/${locale}/${outcome.canonicalSlug}${url.search}`, url.origin);
    return Response.redirect(dest.toString(), 301);
  }
  if (outcome.kind === "queued" || outcome.kind === "processing") {
    return renderWaitingPage(locale, outcome.canonicalSlug);
  }
  if (outcome.kind === "issue_created") {
    return renderReviewSubmittedPage(locale, outcome.canonicalSlug, outcome.issueNumber, outcome.issueUrl);
  }
  if (outcome.kind === "manual_fallback") {
    return renderManualFallbackPage(locale, outcome.canonicalSlug, outcome.issueUrl, outcome.reason);
  }
  return null;
}

/**
 * Lightweight edge lookup for /add page: detects canonical casing, source language, and indexed state.
 * Uses only 1 GitHub API call (/readme) + 10-min Edge Cache; zero API calls for indexed repos.
 */
export async function handleRepoInfoRequest(
  request: Request,
  url: URL,
  env: OnboardEnv,
  ctx: ExecutionContext,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
  resolveSourceLang: (canonicalSlug: string) => Promise<string | null>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAllowedSameOriginBrowserRequest(request, url)) {
    return jsonResponse({ error: "Forbidden" }, 403);
  }

  const rawRepo = url.searchParams.get("repo")?.trim() || "";
  const parts = rawRepo.split("/").filter(Boolean);
  if (parts.length !== 2 || !isValidRepoSlugParts(parts[0], parts[1])) {
    return jsonResponse({ error: "Invalid repo parameter" }, 400);
  }

  const [owner, repo] = parts;
  const fallbackSlug = `${owner}/${repo}`;

  // 1. Fast path: already indexed in static site maps
  const indexedCanonical = await resolveCanonicalRepo(fallbackSlug);
  if (indexedCanonical) {
    const sourceLang = (await resolveSourceLang(indexedCanonical)) || "en";
    return jsonResponse(
      {
        indexed: true,
        exists: true,
        canonicalSlug: indexedCanonical,
        sourceLang,
        hasZdocLink: null,
      },
      200,
      { "Cache-Control": "public, max-age=60, s-maxage=300" },
    );
  }

  // 2. Check Cloudflare Edge Cache
  const cache = (caches as unknown as { default?: Cache }).default;
  const cacheKey = new Request(`${url.origin}/api/repo-info?repo=${encodeURIComponent(fallbackSlug.toLowerCase())}`, {
    method: "GET",
  });
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const token = env.GITHUB_DISPATCH_TOKEN?.trim();
  if (!token) {
    return jsonResponse({
      indexed: false,
      exists: null,
      canonicalSlug: fallbackSlug,
      sourceLang: "en",
      hasZdocLink: null,
    });
  }

  try {
    const readmeRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`,
      { headers: githubHeaders(token) },
    );

    if (readmeRes.status === 404) {
      const res = jsonResponse(
        {
          indexed: false,
          exists: false,
          canonicalSlug: fallbackSlug,
          sourceLang: "en",
          hasZdocLink: false,
        },
        200,
        { "Cache-Control": "public, max-age=30, s-maxage=120" },
      );
      if (cache) ctx.waitUntil(cache.put(cacheKey, res.clone()));
      return res;
    }

    if (!readmeRes.ok) {
      return jsonResponse({
        indexed: false,
        exists: null,
        canonicalSlug: fallbackSlug,
        sourceLang: "en",
        hasZdocLink: null,
      });
    }

    const readmeData = (await readmeRes.json()) as { url?: string; content?: string };
    const canonicalSlug = extractCanonicalSlugFromReadmeUrl(readmeData.url, fallbackSlug);
    const [canonicalOwner, canonicalRepo] = canonicalSlug.split("/");
    const readmeText = decodeBase64Utf8(readmeData.content || "");
    const sourceLang = detectReadmeLang(readmeText);
    const hasZdocLink =
      readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
      readmeContainsRepoZdocLink(readmeText, owner, repo);

    const res = jsonResponse(
      {
        indexed: false,
        exists: true,
        canonicalSlug,
        sourceLang,
        hasZdocLink,
      },
      200,
      { "Cache-Control": `public, max-age=30, s-maxage=${REPO_INFO_CACHE_TTL_SEC}` },
    );
    if (cache) ctx.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  } catch {
    return jsonResponse({
      indexed: false,
      exists: null,
      canonicalSlug: fallbackSlug,
      sourceLang: "en",
      hasZdocLink: null,
    });
  }
}

/**
 * In-place activation API called by /{locale}/add when the maintainer clicks "Verify & Activate".
 */
export async function handleActivateRequest(
  request: Request,
  url: URL,
  env: OnboardEnv,
  ctx: ExecutionContext,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAllowedSameOriginBrowserRequest(request, url)) {
    return jsonResponse({ error: "Forbidden" }, 403);
  }

  let body: { repo?: string };
  try {
    body = (await request.json()) as { repo?: string };
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
  const parts = rawRepo.split("/").filter(Boolean);
  if (parts.length !== 2 || !isValidRepoSlugParts(parts[0], parts[1])) {
    return jsonResponse({ error: "Invalid repo parameter" }, 400);
  }

  const [owner, repo] = parts;
  const refererLocale = (() => {
    try {
      const ref = request.headers.get("referer");
      if (!ref) return "unknown";
      const seg = new URL(ref).pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
      return ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"].includes(seg) ? seg : "unknown";
    } catch {
      return "unknown";
    }
  })();

  const indexedCanonical = await resolveCanonicalRepo(`${owner}/${repo}`);
  if (indexedCanonical) {
    ctx.waitUntil(recordServerFunnelEvent(request, url, env, "add_repo_submit", refererLocale, "ready"));
    ctx.waitUntil(recordServerFunnelEvent(request, url, env, "add_repo_accepted", refererLocale, "ready"));
    return jsonResponse({ status: "ready", canonicalSlug: indexedCanonical });
  }

  // Always force fresh README inspection when the maintainer explicitly clicks Activate
  const outcome = await evaluateAndTriggerOnboard(owner, repo, true, env, ctx, resolveCanonicalRepo);
  ctx.waitUntil(recordServerFunnelEvent(request, url, env, "add_repo_submit", refererLocale, outcome.kind));
  if (
    outcome.kind === "ready" ||
    outcome.kind === "queued" ||
    outcome.kind === "processing" ||
    outcome.kind === "issue_created"
  ) {
    ctx.waitUntil(recordServerFunnelEvent(request, url, env, "add_repo_accepted", refererLocale, outcome.kind));
  }
  switch (outcome.kind) {
    case "ready":
      return jsonResponse({ status: "ready", canonicalSlug: outcome.canonicalSlug });
    case "queued":
    case "processing":
      return jsonResponse({
        status: outcome.kind,
        canonicalSlug: outcome.canonicalSlug,
        stars: outcome.stars,
      });
    case "issue_created":
      return jsonResponse({
        status: "issue_created",
        canonicalSlug: outcome.canonicalSlug,
        stars: outcome.stars,
        issueNumber: outcome.issueNumber,
        issueUrl: outcome.issueUrl,
      });
    case "not_linked":
      return jsonResponse({
        status: "not_linked",
        canonicalSlug: outcome.canonicalSlug,
        stars: outcome.stars,
        reason: outcome.reason,
      });
    case "not_found":
      return jsonResponse({
        status: "not_found",
        canonicalSlug: outcome.canonicalSlug,
        reason: outcome.reason,
      });
    case "ineligible":
      return jsonResponse({
        status: "ineligible",
        canonicalSlug: outcome.canonicalSlug,
        stars: outcome.stars,
        reason: outcome.reason,
      });
    case "manual_fallback":
      return jsonResponse({
        status: "manual_fallback",
        canonicalSlug: outcome.canonicalSlug,
        stars: outcome.stars,
        issueUrl: outcome.issueUrl,
        reason: outcome.reason,
      });
    case "api_error":
    default:
      return jsonResponse(
        {
          status: "api_error",
          canonicalSlug: outcome.canonicalSlug,
          reason: outcome.reason,
        },
        502,
      );
  }
}

export async function handleOnboardStatusRequest(
  request: Request,
  url: URL,
  env: OnboardEnv,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  const rawRepo = url.searchParams.get("repo")?.trim() || "";
  const parts = rawRepo.split("/").filter(Boolean);
  if (parts.length !== 2 || !isValidRepoSlugParts(parts[0], parts[1])) {
    return jsonResponse({ error: "Invalid repo parameter" }, 400);
  }

  const canonical = await resolveCanonicalRepo(rawRepo);
  if (canonical) {
    return jsonResponse({ status: "ready", canonical });
  }

  if (!env.DB) {
    return jsonResponse({ status: "not_indexed" });
  }

  try {
    const row = await env.DB.prepare("SELECT canonical_slug, status, stars, reason, updated_at FROM onboard_queue WHERE slug = ?")
      .bind(rawRepo.toLowerCase())
      .first<Pick<OnboardQueueRow, "canonical_slug" | "status" | "stars" | "reason" | "updated_at">>();

    if (!row) {
      return jsonResponse({ status: "not_indexed" });
    }
    const issueNumber = row.status === "issue_created" ? parseIssueNumber(row.reason) : null;
    return jsonResponse({
      status: row.status,
      canonical: row.canonical_slug,
      stars: row.stars,
      reason: issueNumber ? "" : row.reason,
      issueNumber: issueNumber || undefined,
      issueUrl: issueNumber ? buildIssueHtmlUrl(issueNumber) : undefined,
      updatedAt: row.updated_at,
    });
  } catch (err) {
    console.error("[api/onboard-status] D1 error:", err);
    return jsonResponse({ error: "Status unavailable" }, 500);
  }
}

export async function handleInternalQueueFetch(request: Request, url: URL, env: OnboardEnv): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAuthorizedInternal(request, env)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Database not configured" }, 503);
  }

  const rawLimit = Number.parseInt(url.searchParams.get("limit") || "5", 10);
  const limit = Math.min(10, Math.max(1, Number.isFinite(rawLimit) ? rawLimit : 5));
  const nowSec = Math.floor(Date.now() / 1000);
  const staleCutoff = nowSec - PROCESSING_STALE_SEC;

  try {
    const res = await env.DB.prepare(
      `SELECT slug, canonical_slug, stars, status, attempts
       FROM onboard_queue
       WHERE (status = 'queued' AND attempts <= ?)
          OR (status = 'processing' AND updated_at < ? AND attempts < ?)
       ORDER BY created_at ASC
       LIMIT ?`,
    )
      .bind(MAX_ONBOARD_ATTEMPTS, staleCutoff, MAX_ONBOARD_ATTEMPTS, limit + 1)
      .all<{ slug: string; canonical_slug: string; stars: number; status: string; attempts: number }>();

    const rows = res.results || [];
    const hasMore = rows.length > limit;
    const items = rows.slice(0, limit);
    if (items.length > 0) {
      await env.DB.batch(
        items.map((item) =>
          item.status === "processing"
            ? env.DB!.prepare(
                "UPDATE onboard_queue SET status = 'processing', attempts = attempts + 1, updated_at = ? WHERE slug = ?",
              ).bind(nowSec, item.slug)
            : env.DB!.prepare("UPDATE onboard_queue SET status = 'processing', updated_at = ? WHERE slug = ?").bind(
                nowSec,
                item.slug,
              ),
        ),
      );
    }

    return jsonResponse({
      items: items.map(({ slug, canonical_slug, stars }) => ({ slug, canonical_slug, stars })),
      hasMore,
    });
  } catch (err) {
    console.error("[api/internal/onboard-queue] D1 error:", err);
    return jsonResponse({ error: "Queue fetch failed" }, 500);
  }
}

export async function handleInternalQueueComplete(request: Request, env: OnboardEnv): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAuthorizedInternal(request, env)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Database not configured" }, 503);
  }

  let body: { results?: Array<{ slug?: string; status?: string; reason?: string }> };
  try {
    body = (await request.json()) as { results?: Array<{ slug?: string; status?: string; reason?: string }> };
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const allowedStatuses = new Set(["done", "failed", "queued", "issue_created"]);
  const updates = (body.results || []).filter(
    (r) => typeof r.slug === "string" && r.slug.includes("/") && typeof r.status === "string" && allowedStatuses.has(r.status),
  );

  if (updates.length === 0) {
    return jsonResponse({ updated: 0 });
  }

  const nowSec = Math.floor(Date.now() / 1000);
  try {
    await env.DB.batch(
      updates.map((u) =>
        env.DB!.prepare("UPDATE onboard_queue SET status = ?, reason = ?, updated_at = ? WHERE slug = ?").bind(
          u.status!,
          (u.reason || "").slice(0, 300),
          nowSec,
          u.slug!.toLowerCase(),
        ),
      ),
    );
    return jsonResponse({ updated: updates.length });
  } catch (err) {
    console.error("[api/internal/onboard-complete] D1 error:", err);
    return jsonResponse({ error: "Queue update failed" }, 500);
  }
}
