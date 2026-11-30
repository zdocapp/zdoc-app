const SUPPORTED_LOCALES = new Set(["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"]);
const DEFAULT_LOCALE = "en";

let cachedCaseMap: Record<string, string> | null = null;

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

async function getCaseMap(context: EventContext<unknown, string, Record<string, unknown>>): Promise<Record<string, string>> {
  if (cachedCaseMap) return cachedCaseMap;
  try {
    const origin = new URL(context.request.url).origin;
    const assets = (context.env as { ASSETS?: Fetcher } | undefined)?.ASSETS;
    const res = assets
      ? await assets.fetch(new Request(`${origin}/repo-case-map.json`))
      : await fetch(`${origin}/repo-case-map.json`);
    if (res.ok) {
      cachedCaseMap = (await res.json()) as Record<string, string>;
      return cachedCaseMap;
    }
  } catch {
    // Non-fatal fallback
  }
  return {};
}

export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const pathname = url.pathname;
  const segments = pathname.split("/").filter(Boolean);

  // 1. Root path "/" -> redirect based on Accept-Language
  if (segments.length === 0) {
    const target = formatLangCode(url.searchParams.get("lang")) || detectLocaleFromHeader(context.request.headers.get("accept-language"));
    const dest = new URL(`/${target}`, url.origin);
    return Response.redirect(dest.toString(), 302);
  }

  const first = segments[0];
  const hasLocalePrefix = SUPPORTED_LOCALES.has(first);

  // 2. Legacy /blob/ or /tree/ paths -> redirect to original GitHub page (preserve external links)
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

  // 3. Unlocalized paths (including legacy ?lang=xx links like /owner/repo?lang=zh or /share)
  if (!hasLocalePrefix) {
    // Skip file-like paths (e.g. /favicon.ico)
    if (segments[segments.length - 1]?.includes(".")) {
      return context.next();
    }
    const langParam = formatLangCode(url.searchParams.get("lang"));
    const targetLocale = langParam || detectLocaleFromHeader(context.request.headers.get("accept-language"));

    // Resolve canonical owner/repo casing if applicable
    let restPath = `/${segments.join("/")}`;
    if (segments.length === 2) {
      const caseMap = await getCaseMap(context);
      const canonical = caseMap[`${segments[0]}/${segments[1]}`.toLowerCase()];
      if (canonical) restPath = `/${canonical}`;
    }

    const dest = new URL(`/${targetLocale}${restPath}`, url.origin);
    url.searchParams.forEach((v, k) => {
      if (k !== "lang") dest.searchParams.set(k, v);
    });
    return Response.redirect(dest.toString(), 302);
  }

  // 4. Localized repo path with non-canonical casing (e.g. /zh/hulaspark/hula -> /zh/HuLaSpark/HuLa)
  if (hasLocalePrefix && segments.length === 3) {
    const slug = `${segments[1]}/${segments[2]}`;
    const caseMap = await getCaseMap(context);
    const canonical = caseMap[slug.toLowerCase()];
    if (canonical && canonical !== slug) {
      const dest = new URL(`/${first}/${canonical}${url.search}`, url.origin);
      return Response.redirect(dest.toString(), 301);
    }
  }

  return context.next();
};
