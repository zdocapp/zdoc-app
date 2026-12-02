import { BOT_UA_RE, type AnalyticsEnv } from "./analytics";

export interface OnboardEnv extends AnalyticsEnv {
  GITHUB_DISPATCH_TOKEN?: string;
  ONBOARD_API_SECRET?: string;
  ONBOARD_MIN_STARS?: string;
  ONBOARD_DAILY_CAP?: string;
}

const DEFAULT_MIN_AUTO_STARS = 100;
const DEFAULT_DAILY_AUTO_CAP = 25;
const MIN_README_BYTES = 500;
const MAX_README_BYTES = 81_920; // 80 KB
const NEGATIVE_CACHE_TTL_SEC = 600; // 10 minutes
const REDISPATCH_STALE_SEC = 1800; // 30 minutes
const PROCESSING_STALE_SEC = 3600; // 1 hour

const GITHUB_WORKFLOW_OWNER = "zdocapp";
const GITHUB_WORKFLOW_REPO = "zdoc-app";
const GITHUB_WORKFLOW_FILE = "onboard-repos.yml";

const VALID_OWNER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const VALID_REPO_RE = /^[A-Za-z0-9._-]{1,100}$/;

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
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
  ok: boolean;
  status: "eligible" | "not_found" | "not_linked" | "below_stars" | "ineligible" | "api_error";
  canonicalSlug: string;
  stars: number;
  reason: string;
}

async function inspectGithubRepo(
  owner: string,
  repo: string,
  token: string,
  minAutoStars: number,
): Promise<GithubInspection> {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-edge-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
    Authorization: `Bearer ${token}`,
  };

  try {
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      { headers },
    );
    if (repoRes.status === 404) {
      return { ok: false, status: "not_found", canonicalSlug: `${owner}/${repo}`, stars: 0, reason: "Repository not found" };
    }
    if (!repoRes.ok) {
      return {
        ok: false,
        status: "api_error",
        canonicalSlug: `${owner}/${repo}`,
        stars: 0,
        reason: `GitHub API returned ${repoRes.status}`,
      };
    }

    const repoData = (await repoRes.json()) as {
      owner?: { login?: string };
      name?: string;
      private?: boolean;
      fork?: boolean;
      archived?: boolean;
      disabled?: boolean;
      stargazers_count?: number;
    };

    const canonicalOwner = repoData.owner?.login || owner;
    const canonicalRepo = repoData.name || repo;
    const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
    const stars = Number(repoData.stargazers_count) || 0;

    if (repoData.private || repoData.fork || repoData.archived || repoData.disabled) {
      return {
        ok: false,
        status: "ineligible",
        canonicalSlug,
        stars,
        reason: "Repository is private, forked, archived, or disabled",
      };
    }

    const readmeRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
      { headers },
    );
    if (!readmeRes.ok) {
      return {
        ok: false,
        status: "not_linked",
        canonicalSlug,
        stars,
        reason: "No readable README found",
      };
    }

    const readmeData = (await readmeRes.json()) as { content?: string; size?: number };
    const readmeText = decodeBase64Utf8(readmeData.content || "");
    const readmeBytes = new TextEncoder().encode(readmeText).byteLength;

    const hasOwnLink =
      readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
      readmeContainsRepoZdocLink(readmeText, owner, repo);

    if (!hasOwnLink) {
      return {
        ok: false,
        status: "not_linked",
        canonicalSlug,
        stars,
        reason: "README does not contain a zdoc.app link pointing to this repository",
      };
    }

    if (readmeBytes < MIN_README_BYTES || readmeBytes > MAX_README_BYTES) {
      return {
        ok: false,
        status: "ineligible",
        canonicalSlug,
        stars,
        reason: `README size ${(readmeBytes / 1024).toFixed(1)} KB is outside auto-onboard bounds (0.5–80 KB)`,
      };
    }

    if (stars < minAutoStars) {
      return {
        ok: false,
        status: "below_stars",
        canonicalSlug,
        stars,
        reason: `Repository has ${stars} stars (auto-onboard requires ${minAutoStars}+ stars)`,
      };
    }

    return { ok: true, status: "eligible", canonicalSlug, stars, reason: "" };
  } catch (err) {
    return {
      ok: false,
      status: "api_error",
      canonicalSlug: `${owner}/${repo}`,
      stars: 0,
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
        headers: {
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "zdoc-edge-onboard/1.0",
          "X-GitHub-Api-Version": "2022-11-28",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ref: "main" }),
      },
    );
    return res.status === 204 || res.ok;
  } catch {
    return false;
  }
}

async function consumeDailyQuota(db: D1Database, dailyCap: number): Promise<boolean> {
  const today = utcDateString();
  await db.prepare("INSERT OR IGNORE INTO onboard_daily_quota (date, count) VALUES (?, 0)").bind(today).run();
  const updateRes = await db
    .prepare("UPDATE onboard_daily_quota SET count = count + 1 WHERE date = ? AND count < ?")
    .bind(today, dailyCap)
    .run();
  return (updateRes.meta?.changes ?? 0) > 0;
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
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <div class="spinner" aria-hidden="true"></div>
    <h1>${heading}</h1>
    <p>${body}</p>
    <p class="muted" id="status-text">${statusLabel}</p>
    <div class="actions">
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
      <a class="btn-sec" href="/${safeLocale}">zdoc.app</a>
    </div>
  </main>
  <script>
    (function () {
      var slug = ${JSON.stringify(canonicalSlug)};
      var locale = ${JSON.stringify(locale)};
      var attempts = 0;
      function poll() {
        attempts++;
        if (attempts > 40) return;
        fetch("/api/onboard-status?repo=" + encodeURIComponent(slug), { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (!d) return;
            if (d.status === "ready") {
              window.location.replace("/" + locale + "/" + (d.canonical || slug));
            }
          })
          .catch(function () {});
      }
      setInterval(poll, 15000);
    })();
  </script>
</body>
</html>`;
  return htmlResponse(html, 202);
}

function renderManualReviewPage(locale: string, canonicalSlug: string, stars: number, minStars: number, reason: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const issueUrl = escapeHtml(buildSubmitIssueUrl(canonicalSlug, stars));
  const title = isZh ? `申请收录 ${safeSlug} | zdoc.app` : `Submit ${safeSlug} to zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，提交 Issue 即可快速收录" : "zdoc Link Detected — Request Quick Review";
  const body = isZh
    ? `我们已检测到 <strong>${safeSlug}</strong>（当前 ${stars}★）的官方 README 包含 zdoc.app 链接。目前 <strong>${minStars}★ 以上</strong>仓库支持全自动秒收，${minStars}★ 以下仓库请点击下方按钮在公开仓库一键提交申请（已自动预填信息），审核打标后即自动上线。`
    : `We detected a zdoc.app link in <strong>${safeSlug}</strong> (${stars}★). Repositories with <strong>${minStars}+ stars</strong> are onboarded automatically; for projects under ${minStars} stars, click below to submit a pre-filled request on GitHub for quick approval.`;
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
      <a class="btn-pri" href="${issueUrl}" target="_blank" rel="noopener noreferrer">${submitLabel}</a>
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(html, 404);
}

/**
 * Edge self-healing auto-onboarding check for unindexed localized repo requests.
 * Returns a Response (202 waiting page or tailored 404 guide) when handled, or null to fall back to default 404.
 */
export async function maybeHandleAutoOnboard(
  request: Request,
  url: URL,
  locale: string,
  owner: string,
  repo: string,
  env: OnboardEnv,
  ctx: ExecutionContext,
): Promise<Response | null> {
  if (request.method !== "GET") return null;
  if (!env.DB || !env.GITHUB_DISPATCH_TOKEN?.trim()) return null;
  if (!isValidRepoSlugParts(owner, repo)) return null;

  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT_UA_RE.test(ua)) return null;

  const minAutoStars = Math.max(0, Number.parseInt(env.ONBOARD_MIN_STARS || "", 10) || DEFAULT_MIN_AUTO_STARS);
  const dailyCap = Math.max(1, Number.parseInt(env.ONBOARD_DAILY_CAP || "", 10) || DEFAULT_DAILY_AUTO_CAP);
  const slugKey = `${owner}/${repo}`.toLowerCase();
  const nowSec = Math.floor(Date.now() / 1000);
  const forceRetry = url.searchParams.get("retry") === "1";
  const token = env.GITHUB_DISPATCH_TOKEN.trim();

  try {
    const existing = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
      .bind(slugKey)
      .first<OnboardQueueRow>();

    if (existing) {
      if (existing.status === "queued") {
        if (nowSec - existing.updated_at >= REDISPATCH_STALE_SEC) {
          ctx.waitUntil(
            (async () => {
              await env.DB!.prepare("UPDATE onboard_queue SET updated_at = ? WHERE slug = ?").bind(nowSec, slugKey).run();
              await dispatchOnboardWorkflow(token);
            })(),
          );
        }
        return renderWaitingPage(locale, existing.canonical_slug);
      }

      if (existing.status === "processing" && nowSec - existing.updated_at < PROCESSING_STALE_SEC) {
        return renderWaitingPage(locale, existing.canonical_slug);
      }

      if (!forceRetry && nowSec - existing.updated_at < NEGATIVE_CACHE_TTL_SEC) {
        if (existing.status === "below_stars") {
          return renderManualReviewPage(locale, existing.canonical_slug, existing.stars, minAutoStars, "");
        }
        if (existing.status === "not_linked" || existing.status === "ineligible" || existing.status === "failed") {
          return null;
        }
      }
    }

    const inspection = await inspectGithubRepo(owner, repo, token, minAutoStars);
    if (inspection.status === "api_error" || inspection.status === "not_found") {
      return null;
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

      if (inspection.status === "ineligible" && inspection.reason.includes("README size")) {
        return renderManualReviewPage(locale, inspection.canonicalSlug, inspection.stars, minAutoStars, inspection.reason);
      }
      return null;
    }

    if (inspection.status === "below_stars") {
      await env.DB.prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, 'below_stars', ?, ?, 0, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = 'below_stars',
           stars = excluded.stars,
           reason = excluded.reason,
           updated_at = excluded.updated_at`,
      )
        .bind(slugKey, inspection.canonicalSlug, inspection.stars, inspection.reason, nowSec, nowSec)
        .run();
      return renderManualReviewPage(locale, inspection.canonicalSlug, inspection.stars, minAutoStars, "");
    }

    const canonicalKey = inspection.canonicalSlug.toLowerCase();
    if (canonicalKey !== slugKey) {
      const existingCanonical = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
        .bind(canonicalKey)
        .first<OnboardQueueRow>();
      if (existingCanonical && (existingCanonical.status === "queued" || existingCanonical.status === "processing")) {
        return renderWaitingPage(locale, existingCanonical.canonical_slug);
      }
    }

    // All 5 gates passed! Consume daily cap atomically and enqueue in D1
    const hasQuota = await consumeDailyQuota(env.DB, dailyCap);
    if (!hasQuota) {
      return renderManualReviewPage(
        locale,
        inspection.canonicalSlug,
        inspection.stars,
        minAutoStars,
        `Daily auto-onboarding capacity (${dailyCap}/day) reached; please retry tomorrow or submit an Issue.`,
      );
    }

    await env.DB.prepare(
      `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
       VALUES (?, ?, 'queued', ?, '', 1, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET
         canonical_slug = excluded.canonical_slug,
         status = 'queued',
         stars = excluded.stars,
         reason = '',
         attempts = onboard_queue.attempts + 1,
         updated_at = excluded.updated_at`,
    )
      .bind(canonicalKey, inspection.canonicalSlug, inspection.stars, nowSec, nowSec)
      .run();

    ctx.waitUntil(dispatchOnboardWorkflow(token));
    return renderWaitingPage(locale, inspection.canonicalSlug);
  } catch (err) {
    console.error("[onboard] Edge auto-onboard error:", err);
    return null;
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
    return jsonResponse({
      status: row.status,
      canonical: row.canonical_slug,
      stars: row.stars,
      reason: row.reason,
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
      `SELECT slug, canonical_slug, stars
       FROM onboard_queue
       WHERE status = 'queued' OR (status = 'processing' AND updated_at < ?)
       ORDER BY created_at ASC
       LIMIT ?`,
    )
      .bind(staleCutoff, limit)
      .all<{ slug: string; canonical_slug: string; stars: number }>();

    const items = res.results || [];
    if (items.length > 0) {
      await env.DB.batch(
        items.map((item) =>
          env.DB!.prepare("UPDATE onboard_queue SET status = 'processing', updated_at = ? WHERE slug = ?").bind(
            nowSec,
            item.slug,
          ),
        ),
      );
    }

    return jsonResponse({ items });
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

  const allowedStatuses = new Set(["done", "failed", "queued"]);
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
