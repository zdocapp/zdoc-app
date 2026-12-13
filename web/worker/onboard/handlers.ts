import { BOT_UA_RE } from "../analytics";
import { recordServerFunnelEvent } from "../metrics";
import { renderManualFallbackPage, renderReviewSubmittedPage, renderWaitingPage } from "./pages";
import { evaluateAndTriggerOnboard } from "./service";
import {
  MAX_ONBOARD_ATTEMPTS,
  PROCESSING_STALE_SEC,
  REPO_INFO_CACHE_TTL_SEC,
  buildIssueHtmlUrl,
  decodeBase64Utf8,
  detectReadmeLang,
  extractCanonicalSlugFromReadmeUrl,
  githubHeaders,
  isAllowedSameOriginBrowserRequest,
  isAuthorizedInternal,
  isValidRepoSlugParts,
  jsonResponse,
  parseIssueNumber,
  readmeContainsRepoZdocLink,
  type OnboardEnv,
  type OnboardQueueRow,
} from "./utils";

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
