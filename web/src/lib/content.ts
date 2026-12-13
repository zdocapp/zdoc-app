import fs from "node:fs";
import path from "node:path";
import { SUPPORTED_LOCALES, type Locale } from "@/i18n/config";

export interface TranslationMeta {
  source_sha: string;
  translated_at: string;
}

export interface RepoMeta {
  schema_version: number;
  owner: string;
  repo: string;
  default_branch: string;
  stargazers_count: number;
  topics: string[];
  featured: boolean;
  has_zdoc_link: boolean;
  source: {
    lang: string;
    path: string;
    sha: string;
    committed_at: string;
  };
  descriptions: Record<string, string>;
  translations: Record<string, TranslationMeta>;
}

export interface RepoRecord {
  meta: RepoMeta;
  availableLangs: Locale[];
  allRenderableLangs: Locale[];
  autoSync: boolean;
  origin?: string;
  previewSince?: string;
  dirPath: string;
}

interface RegistryFile {
  schema_version: number;
  supported_langs?: string[];
  repos?: Array<{
    owner: string;
    repo: string;
    enabled?: boolean;
    featured?: boolean;
    has_zdoc_link?: boolean;
    auto_sync?: boolean;
    preview_since?: string;
    origin?: string;
    aliases?: string[];
  }>;
}

let cachedRepos: RepoRecord[] | null = null;

export function getContentRoot(): string {
  const configured = process.env.ZDOC_CONTENT_DIR;
  if (configured) {
    return path.resolve(process.cwd(), configured);
  }
  return path.resolve(process.cwd(), "../content");
}

function readRegistryIndex(contentRoot: string): {
  disabledSet: Set<string>;
  pausedSyncSet: Set<string>;
  originMap: Map<string, string>;
  previewSinceMap: Map<string, string>;
  orderMap: Map<string, number>;
} {
  const disabledSet = new Set<string>();
  const pausedSyncSet = new Set<string>();
  const originMap = new Map<string, string>();
  const previewSinceMap = new Map<string, string>();
  const orderMap = new Map<string, number>();
  const registryPath = path.join(contentRoot, "registry.json");
  if (!fs.existsSync(registryPath)) {
    return { disabledSet, pausedSyncSet, originMap, previewSinceMap, orderMap };
  }
  try {
    const reg = JSON.parse(fs.readFileSync(registryPath, "utf8")) as RegistryFile;
    (reg.repos || []).forEach((item, index) => {
      const key = `${item.owner}/${item.repo}`.toLowerCase();
      if (!orderMap.has(key)) {
        orderMap.set(key, index);
      }
      if (item.enabled === false) {
        disabledSet.add(key);
      }
      if (item.auto_sync === false) {
        pausedSyncSet.add(key);
      }
      if (typeof item.origin === "string" && item.origin.trim()) {
        originMap.set(key, item.origin.trim());
      }
      if (typeof item.preview_since === "string" && item.preview_since.trim()) {
        previewSinceMap.set(key, item.preview_since.trim());
      }
    });
  } catch {
    // Ignore malformed registry here; validator enforces it in content/
  }
  return { disabledSet, pausedSyncSet, originMap, previewSinceMap, orderMap };
}

export function getAllRepos(): RepoRecord[] {
  if (cachedRepos) return cachedRepos;

  const contentRoot = getContentRoot();
  const reposDir = path.join(contentRoot, "repos");
  if (!fs.existsSync(reposDir)) {
    throw new Error(`zdoc content repos directory not found at: ${reposDir}. Set ZDOC_CONTENT_DIR to override.`);
  }

  const { disabledSet, pausedSyncSet, originMap, previewSinceMap, orderMap } = readRegistryIndex(contentRoot);
  const records: RepoRecord[] = [];

  for (const owner of fs.readdirSync(reposDir)) {
    const ownerDir = path.join(reposDir, owner);
    if (!fs.statSync(ownerDir).isDirectory()) continue;

    for (const repo of fs.readdirSync(ownerDir)) {
      const repoDir = path.join(ownerDir, repo);
      if (!fs.statSync(repoDir).isDirectory()) continue;
      if (disabledSet.has(`${owner}/${repo}`.toLowerCase())) continue;

      const metaPath = path.join(repoDir, "meta.json");
      const sourcePath = path.join(repoDir, "source", "README.md");
      if (!fs.existsSync(metaPath) || !fs.existsSync(sourcePath)) continue;

      const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as RepoMeta;
      const availableLangs = Object.keys(meta.translations || {})
        .filter((l): l is Locale => (SUPPORTED_LOCALES as readonly string[]).includes(l))
        .filter((l) => fs.existsSync(path.join(repoDir, "translations", `${l}.md`)))
        .sort();

      const renderSet = new Set<Locale>(availableLangs);
      if ((SUPPORTED_LOCALES as readonly string[]).includes(meta.source.lang)) {
        renderSet.add(meta.source.lang as Locale);
      }

      const slugKey = `${owner}/${repo}`.toLowerCase();
      records.push({
        meta,
        availableLangs,
        allRenderableLangs: [...renderSet].sort(),
        autoSync: !pausedSyncSet.has(slugKey),
        origin: originMap.get(slugKey),
        previewSince: previewSinceMap.get(slugKey),
        dirPath: repoDir,
      });
    }
  }

  records.sort((a, b) => {
    const idxA = orderMap.get(`${a.meta.owner}/${a.meta.repo}`.toLowerCase());
    const idxB = orderMap.get(`${b.meta.owner}/${b.meta.repo}`.toLowerCase());
    if (idxA !== undefined && idxB !== undefined) return idxA - idxB;
    if (idxA !== undefined) return -1;
    if (idxB !== undefined) return 1;
    return b.meta.stargazers_count - a.meta.stargazers_count;
  });
  cachedRepos = records;
  return records;
}

export function getFeaturedRepos(): RepoRecord[] {
  return getAllRepos().filter((r) => r.meta.featured);
}

export function getRepoBySlug(owner: string, repo: string): RepoRecord | undefined {
  return getAllRepos().find((r) => r.meta.owner === owner && r.meta.repo === repo);
}

export function getRepoMarkdown(record: RepoRecord, locale: Locale): { content: string; isOriginal: boolean } | null {
  if (record.meta.source.lang === locale) {
    const srcPath = path.join(record.dirPath, "source", "README.md");
    if (!fs.existsSync(srcPath)) return null;
    return { content: fs.readFileSync(srcPath, "utf8"), isOriginal: true };
  }

  const transPath = path.join(record.dirPath, "translations", `${locale}.md`);
  if (!fs.existsSync(transPath)) return null;
  return { content: fs.readFileSync(transPath, "utf8"), isOriginal: false };
}

export function getRepoDescription(meta: RepoMeta, locale: Locale): string {
  return meta.descriptions?.[locale] || meta.descriptions?.[meta.source.lang] || meta.descriptions?.en || "";
}

export function getRepoCaseMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const r of getAllRepos()) {
    const canonical = `${r.meta.owner}/${r.meta.repo}`;
    map[canonical.toLowerCase()] = canonical;
  }

  // Include historical repo rename/transfer aliases declared in content/registry.json
  const registryPath = path.join(getContentRoot(), "registry.json");
  if (fs.existsSync(registryPath)) {
    try {
      const reg = JSON.parse(fs.readFileSync(registryPath, "utf8")) as RegistryFile;
      for (const item of reg.repos || []) {
        if (item.enabled === false || !Array.isArray(item.aliases)) continue;
        const canonical = map[`${item.owner}/${item.repo}`.toLowerCase()];
        if (!canonical) continue;
        for (const alias of item.aliases) {
          if (typeof alias !== "string") continue;
          const aliasKey = alias.trim().toLowerCase();
          if (aliasKey && !map[aliasKey]) {
            map[aliasKey] = canonical;
          }
        }
      }
    } catch {
      // Ignore malformed registry here; validator enforces it in content/
    }
  }

  return map;
}

export function getRepoSourceLangMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const r of getAllRepos()) {
    const canonical = `${r.meta.owner}/${r.meta.repo}`;
    const sourceLang = (SUPPORTED_LOCALES as readonly string[]).includes(r.meta.source.lang)
      ? r.meta.source.lang
      : r.allRenderableLangs[0] || "en";
    map[canonical] = sourceLang;
  }
  return map;
}

export interface TrendingBuilder {
  username: string;
  profile_url: string;
  avatar: string;
}

export interface TrendingRepoItem {
  rank: number;
  owner: string;
  repo: string;
  url: string;
  description: string;
  descriptions: Record<string, string>;
  language: string;
  language_color: string;
  stars: number;
  forks: number;
  today_stars: number;
  built_by: TrendingBuilder[];
}

export interface TrendingData {
  schema_version: number;
  date: string;
  updated_at: string;
  repos: TrendingRepoItem[];
}

let cachedTrending: TrendingData | null | undefined = undefined;

function findLatestTrendingPath(contentRoot: string): string | null {
  const trendingDir = path.join(contentRoot, "trending");
  if (!fs.existsSync(trendingDir)) return null;

  const years = fs
    .readdirSync(trendingDir)
    .filter((d) => /^\d{4}$/.test(d))
    .sort()
    .reverse();

  for (const year of years) {
    const yearDir = path.join(trendingDir, year);
    if (!fs.statSync(yearDir).isDirectory()) continue;
    const months = fs
      .readdirSync(yearDir)
      .filter((d) => /^\d{2}$/.test(d))
      .sort()
      .reverse();

    for (const month of months) {
      const monthDir = path.join(yearDir, month);
      if (!fs.statSync(monthDir).isDirectory()) continue;
      const days = fs
        .readdirSync(monthDir)
        .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
        .sort()
        .reverse();

      if (days.length > 0) {
        return path.join(monthDir, days[0]);
      }
    }
  }
  return null;
}

export function getTrendingData(): TrendingData | null {
  if (cachedTrending !== undefined) return cachedTrending;
  const trendingPath = findLatestTrendingPath(getContentRoot());
  if (!trendingPath) {
    cachedTrending = null;
    return null;
  }
  try {
    cachedTrending = JSON.parse(fs.readFileSync(trendingPath, "utf8")) as TrendingData;
    return cachedTrending;
  } catch {
    cachedTrending = null;
    return null;
  }
}

export function getTrendingDescription(item: TrendingRepoItem, locale: Locale): string {
  return item.descriptions?.[locale] || item.descriptions?.en || item.description || "";
}

export function getIndexedRepoMap(): Map<
  string,
  { owner: string; repo: string; sourceLang: string; langs: Set<Locale> }
> {
  const map = new Map<string, { owner: string; repo: string; sourceLang: string; langs: Set<Locale> }>();
  for (const r of getAllRepos()) {
    map.set(`${r.meta.owner}/${r.meta.repo}`.toLowerCase(), {
      owner: r.meta.owner,
      repo: r.meta.repo,
      sourceLang: r.meta.source.lang,
      langs: new Set(r.allRenderableLangs),
    });
  }
  return map;
}
