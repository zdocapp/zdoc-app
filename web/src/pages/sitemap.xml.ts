import type { APIRoute } from "astro";
import { SUPPORTED_LOCALES, isSupportedLocale, type Locale } from "@/i18n/config";
import { getAllRepos, getTrendingData } from "@/lib/content";

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  alternates: Array<{ hreflang: string; href: string }>;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildAlternates(
  origin: string,
  pathSuffix: string,
  locales: readonly Locale[],
  preferredDefault?: Locale,
): Array<{ hreflang: string; href: string }> {
  const list: Array<{ hreflang: string; href: string }> = locales.map((lang) => ({
    hreflang: lang,
    href: `${origin}/${lang}${pathSuffix}`,
  }));
  const defaultLocale =
    preferredDefault && locales.includes(preferredDefault)
      ? preferredDefault
      : locales.includes("en")
        ? "en"
        : locales[0];
  if (defaultLocale) {
    list.push({
      hreflang: "x-default",
      href: `${origin}/${defaultLocale}${pathSuffix}`,
    });
  }
  return list;
}

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://zdoc.app").replace(/\/$/, "");
  const entries: SitemapEntry[] = [];
  const trending = getTrendingData();
  const repos = getAllRepos();

  let latestTimestamp = trending?.updated_at ? Date.parse(trending.updated_at) : 0;
  let latestIso = trending?.updated_at;
  for (const record of repos) {
    const candidates = [
      record.meta.source.committed_at,
      ...Object.values(record.meta.translations || {}).map((t) => t.translated_at),
    ];
    for (const iso of candidates) {
      const ts = iso ? Date.parse(iso) : NaN;
      if (Number.isFinite(ts) && ts > latestTimestamp) {
        latestTimestamp = ts;
        latestIso = iso;
      }
    }
  }

  const homeAlternates = buildAlternates(origin, "", SUPPORTED_LOCALES, "en");
  const trendingAlternates = buildAlternates(origin, "/trending", SUPPORTED_LOCALES, "en");
  const addAlternates = buildAlternates(origin, "/add", SUPPORTED_LOCALES, "en");

  for (const locale of SUPPORTED_LOCALES) {
    entries.push({
      loc: `${origin}/${locale}`,
      lastmod: latestIso,
      alternates: homeAlternates,
    });
    entries.push({
      loc: `${origin}/${locale}/trending`,
      lastmod: trending?.updated_at,
      alternates: trendingAlternates,
    });
    entries.push({
      loc: `${origin}/${locale}/add`,
      alternates: addAlternates,
    });
  }

  for (const record of repos) {
    const { owner, repo, source, translations } = record.meta;
    const pathSuffix = `/${owner}/${repo}`;
    const fallbackLocale: Locale | undefined = isSupportedLocale(source.lang) ? (source.lang as Locale) : undefined;
    const preferredDefault: Locale | undefined = record.allRenderableLangs.includes("en") ? "en" : fallbackLocale;
    const alternates = buildAlternates(origin, pathSuffix, record.allRenderableLangs, preferredDefault);

    for (const locale of record.allRenderableLangs) {
      const lastmod =
        locale === source.lang ? source.committed_at : translations[locale]?.translated_at || source.committed_at;
      entries.push({
        loc: `${origin}/${locale}${pathSuffix}`,
        lastmod,
        alternates,
      });
    }
  }

  const urlBlocks = entries.map((entry) => {
    const lines = [
      `  <url>`,
      `    <loc>${escapeXml(entry.loc)}</loc>`,
      ...(entry.lastmod ? [`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`] : []),
      ...entry.alternates.map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
      ),
      `  </url>`,
    ];
    return lines.join("\n");
  });

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...urlBlocks,
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
