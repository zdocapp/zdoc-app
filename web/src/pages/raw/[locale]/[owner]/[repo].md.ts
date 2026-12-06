import type { APIRoute } from "astro";
import type { Locale } from "@/i18n/config";
import { getAllRepos, getRepoMarkdown, type RepoRecord } from "@/lib/content";

export function getStaticPaths() {
  const repos = getAllRepos();
  const paths: Array<{
    params: { locale: Locale; owner: string; repo: string };
    props: { record: RepoRecord };
  }> = [];

  for (const record of repos) {
    for (const locale of record.allRenderableLangs) {
      paths.push({
        params: {
          locale,
          owner: record.meta.owner,
          repo: record.meta.repo,
        },
        props: { record },
      });
    }
  }
  return paths;
}

export const GET: APIRoute = ({ params, props }) => {
  const locale = params.locale as Locale;
  const record = (props as { record: RepoRecord }).record;
  const md = getRepoMarkdown(record, locale);
  if (!md) {
    return new Response("Not Found", { status: 404 });
  }
  return new Response(md.content, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
};
