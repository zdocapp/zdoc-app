import { handleStatsRequest, handleUvRequest } from "./analytics";
import {
  handleEventRequest,
  handleInternalMetricsRequest,
  handleInternalTrafficRequest,
  handleInternalTrendingRequest,
} from "./metrics";
import {
  handleActivateRequest,
  handleInternalQueueComplete,
  handleInternalQueueFetch,
  handleOnboardStatusRequest,
  handleRepoInfoRequest,
  maybeHandleAutoOnboard,
  type OnboardEnv,
} from "./onboard";
import { handleDailySyncCron } from "./scheduled";

interface Env extends OnboardEnv {
  ASSETS: Fetcher;
}

const SUPPORTED_LOCALES = new Set(["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"]);
const DEFAULT_LOCALE = "en";

let cachedCaseMap: Record<string, string> | null = null;
let cachedSourceMap: Record<string, string> | null = null;

function formatLangCode(raw: string | null | undefined): string | null {
  if (!raw || raw === "und") return null;
  const base = raw.trim().split("-")[0]?.toLowerCase();
  if (base && SUPPORTED_LOCALES.has(base)) return base;
  return null;
}

function detectLocaleFromHeader(acceptLanguage: string | null): string {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const candidates = acceptLanguage.split(",");
  for (const candidate of candidates) {
    const code = formatLangCode(candidate.split(";")[0]);
    if (code) return code;
  }
  return DEFAULT_LOCALE;
}

async function getCaseMap(origin: string, env: Env): Promise<Record<string, string>> {
  if (cachedCaseMap) return cachedCaseMap;
  try {
    const res = await env.ASSETS.fetch(new Request(`${origin}/repo-case-map.json`));
    if (res.ok) {
      cachedCaseMap = (await res.json()) as Record<string, string>;
      return cachedCaseMap;
    }
  } catch {
    // Non-fatal fallback
  }
  return {};
}

async function getSourceMap(origin: string, env: Env): Promise<Record<string, string>> {
  if (cachedSourceMap) return cachedSourceMap;
  try {
    const res = await env.ASSETS.fetch(new Request(`${origin}/repo-source-map.json`));
    if (res.ok) {
      cachedSourceMap = (await res.json()) as Record<string, string>;
      return cachedSourceMap;
    }
  } catch {
    // Non-fatal fallback
  }
  return {};
}

async function hasStaticRepoPage(origin: string, locale: string, canonical: string, env: Env): Promise<boolean> {
  try {
    const res = await env.ASSETS.fetch(new Request(`${origin}/${locale}/${canonical}/index.html`, { method: "HEAD" }));
    return res.status >= 200 && res.status < 400;
  } catch {
    return false;
  }
}

function createRedirect(location: string, status: 301 | 302, varyAcceptLanguage = false): Response {
  const headers: Record<string, string> = { Location: location };
  if (varyAcceptLanguage) {
    headers.Vary = "Accept-Language";
  }
  return new Response(null, { status, headers });
}

async function serveNotFound(origin: string, env: Env): Promise<Response> {
  try {
    const notFoundRes = await env.ASSETS.fetch(new Request(`${origin}/404.html`));
    if (notFoundRes.ok) {
      return new Response(notFoundRes.body, {
        status: 404,
        headers: notFoundRes.headers,
      });
    }
  } catch {
    // Fallback to plain text 404
  }
  return new Response("Not Found", { status: 404 });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const segments = url.pathname.split("/").filter(Boolean);

    // 0. API routes (/api/uv, /api/stats, /api/repo-info, /api/activate, /api/onboard-status, internal queue)
    if (segments[0] === "api") {
      const resolveCanonicalRepo = async (slug: string): Promise<string | null> => {
        const caseMap = await getCaseMap(url.origin, env);
        return caseMap[slug.toLowerCase()] || null;
      };
      const resolveSourceLang = async (canonicalSlug: string): Promise<string | null> => {
        const sourceMap = await getSourceMap(url.origin, env);
        return sourceMap[canonicalSlug] || null;
      };
      if (url.pathname === "/api/uv") {
        return handleUvRequest(request, url, env, ctx, SUPPORTED_LOCALES, resolveCanonicalRepo);
      }
      if (url.pathname === "/api/stats") {
        return handleStatsRequest(request, url, env, resolveCanonicalRepo);
      }
      if (url.pathname === "/api/e") {
        return handleEventRequest(request, url, env, ctx, SUPPORTED_LOCALES, resolveCanonicalRepo);
      }
      if (url.pathname === "/api/internal/metrics") {
        return handleInternalMetricsRequest(request, url, env, SUPPORTED_LOCALES);
      }
      if (url.pathname === "/api/internal/traffic") {
        return handleInternalTrafficRequest(request, url, env, SUPPORTED_LOCALES);
      }
      if (url.pathname === "/api/internal/trending") {
        return handleInternalTrendingRequest(request, url, env, SUPPORTED_LOCALES);
      }
      if (url.pathname === "/api/repo-info") {
        return handleRepoInfoRequest(request, url, env, ctx, resolveCanonicalRepo, resolveSourceLang);
      }
      if (url.pathname === "/api/activate") {
        return handleActivateRequest(request, url, env, ctx, resolveCanonicalRepo);
      }
      if (url.pathname === "/api/onboard-status") {
        return handleOnboardStatusRequest(request, url, env, resolveCanonicalRepo);
      }
      if (url.pathname === "/api/internal/onboard-queue") {
        return handleInternalQueueFetch(request, url, env);
      }
      if (url.pathname === "/api/internal/onboard-complete") {
        return handleInternalQueueComplete(request, env);
      }
      return new Response(JSON.stringify({ error: "Not Found" }), {
        status: 404,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }

    // 1. Root path "/" -> redirect based on ?lang= or Accept-Language (preserving UTM and other query params)
    if (segments.length === 0) {
      const langParam = formatLangCode(url.searchParams.get("lang"));
      const target = langParam || detectLocaleFromHeader(request.headers.get("accept-language"));
      const dest = new URL(`/${target}`, url.origin);
      url.searchParams.forEach((v, k) => {
        if (k !== "lang") dest.searchParams.set(k, v);
      });
      return createRedirect(dest.toString(), 302, !langParam);
    }

    const first = segments[0];
    const hasLocalePrefix = SUPPORTED_LOCALES.has(first);

    // 1b. Admin routes (/admin/*) -> serve static asset directly without locale redirect
    if (first === "admin") {
      if (segments.length === 1) {
        return createRedirect(new URL("/admin/traffic", url.origin).toString(), 302);
      }
      const assetRes = await env.ASSETS.fetch(request);
      return assetRes.status === 404 ? serveNotFound(url.origin, env) : assetRes;
    }

    // 2. Legacy /blob/ or /tree/ paths -> redirect to original GitHub page
    if (hasLocalePrefix && segments.length >= 5 && (segments[3] === "blob" || segments[3] === "tree")) {
      const owner = segments[1];
      const repo = segments[2];
      const rest = segments.slice(3).join("/");
      return Response.redirect(`https://github.com/${owner}/${repo}/${rest}`, 302);
    }
    if (!hasLocalePrefix && segments.length >= 4 && (segments[2] === "blob" || segments[2] === "tree")) {
      const owner = segments[0];
      const repo = segments[1];
      const rest = segments.slice(2).join("/");
      return Response.redirect(`https://github.com/${owner}/${repo}/${rest}`, 302);
    }

    // 3. Unlocalized paths (including legacy ?lang=xx links like /owner/repo?lang=zh or /add)
    if (!hasLocalePrefix) {
      if (segments[segments.length - 1]?.includes(".")) {
        const assetRes = await env.ASSETS.fetch(request);
        return assetRes.status === 404 ? serveNotFound(url.origin, env) : assetRes;
      }
      const langParam = formatLangCode(url.searchParams.get("lang"));
      const targetLocale = langParam || detectLocaleFromHeader(request.headers.get("accept-language"));

      let restPath = `/${segments.join("/")}`;
      let resolvedLocale = targetLocale;
      let missingLang: string | null = null;

      if (segments.length === 2) {
        const caseMap = await getCaseMap(url.origin, env);
        const canonical = caseMap[`${segments[0]}/${segments[1]}`.toLowerCase()];
        if (canonical) {
          restPath = `/${canonical}`;
          const exists = await hasStaticRepoPage(url.origin, targetLocale, canonical, env);
          if (!exists) {
            const sourceMap = await getSourceMap(url.origin, env);
            const sourceLang = sourceMap[canonical];
            if (sourceLang && sourceLang !== targetLocale) {
              resolvedLocale = sourceLang;
              missingLang = targetLocale;
            }
          }
        }
      }

      const dest = new URL(`/${resolvedLocale}${restPath}`, url.origin);
      url.searchParams.forEach((v, k) => {
        if (k !== "lang") dest.searchParams.set(k, v);
      });
      if (missingLang) {
        dest.searchParams.set("missing_lang", missingLang);
      }
      // Explicit ?lang=xx links that resolve cleanly should 301 to consolidate external link equity
      const status: 301 | 302 = langParam && !missingLang ? 301 : 302;
      return createRedirect(dest.toString(), status, !langParam);
    }

    // 4. Localized repo path with non-canonical casing (e.g. /zh/hulaspark/hula -> /zh/HuLaSpark/HuLa)
    if (hasLocalePrefix && segments.length === 3) {
      const slug = `${segments[1]}/${segments[2]}`;
      const caseMap = await getCaseMap(url.origin, env);
      const canonical = caseMap[slug.toLowerCase()];
      if (canonical && canonical !== slug) {
        const dest = new URL(`/${first}/${canonical}${url.search}`, url.origin);
        return Response.redirect(dest.toString(), 301);
      }
    }

    // 5. Try static asset (in case a path fell through); for an indexed repo missing this locale, fall back to its original README
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status !== 404) {
      return assetRes;
    }

    if (hasLocalePrefix && segments.length === 3) {
      const caseMap = await getCaseMap(url.origin, env);
      const canonical = caseMap[`${segments[1]}/${segments[2]}`.toLowerCase()];
      if (canonical) {
        const sourceMap = await getSourceMap(url.origin, env);
        const sourceLang = sourceMap[canonical];
        if (sourceLang && sourceLang !== first) {
          const dest = new URL(`/${sourceLang}/${canonical}`, url.origin);
          url.searchParams.forEach((v, k) => dest.searchParams.set(k, v));
          dest.searchParams.set("missing_lang", first);
          return Response.redirect(dest.toString(), 302);
        }
      } else {
        const resolveCanonicalRepo = async (slug: string): Promise<string | null> => {
          const map = await getCaseMap(url.origin, env);
          return map[slug.toLowerCase()] || null;
        };
        const onboardRes = await maybeHandleAutoOnboard(
          request,
          url,
          first,
          segments[1],
          segments[2],
          env,
          ctx,
          resolveCanonicalRepo,
        );
        if (onboardRes) {
          return onboardRes;
        }
      }
    }

    return serveNotFound(url.origin, env);
  },

  async scheduled(controller: ScheduledController, env: Env): Promise<void> {
    await handleDailySyncCron(controller, env);
  },
} satisfies ExportedHandler<Env>;
