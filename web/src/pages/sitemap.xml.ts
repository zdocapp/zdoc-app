import type { APIRoute } from "astro";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { getAllRepos, getTrendingData } from "@/lib/content";

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://zdoc.app").replace(/\/$/, "");
  const urls: Array<{ loc: string; lastmod?: string }> = [];
  const trending = getTrendingData();

  for (const locale of SUPPORTED_LOCALES) {
    urls.push({ loc: `${origin}/${locale}` });
    urls.push({ loc: `${origin}/${locale}/trending`, lastmod: trending?.updated_at });
    urls.push({ loc: `${origin}/${locale}/share` });
  }

  for (const record of getAllRepos()) {
    const { owner, repo, source, translations } = record.meta;
    for (const locale of record.allRenderableLangs) {
      const lastmod =
        locale === source.lang ? source.committed_at : translations[locale]?.translated_at || source.committed_at;
      urls.push({
        loc: `${origin}/${locale}/${owner}/${repo}`,
        lastmod,
      });
    }
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls.map((u) =>
      u.lastmod
        ? `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`
        : `  <url><loc>${u.loc}</loc></url>`
    ),
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
