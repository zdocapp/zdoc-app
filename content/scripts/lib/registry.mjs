/**
 * Shared registry.json & repository metadata helpers for content/scripts/*.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SUPPORTED_LANGS } from "./readme-utils.mjs";

export const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
export const CONTENT_ENV_PATH = path.join(CONTENT_ROOT, ".env");
export const REGISTRY_PATH = path.join(CONTENT_ROOT, "registry.json");
export const REPOS_DIR = path.join(CONTENT_ROOT, "repos");

export function readRegistry(rawText = null) {
  return JSON.parse(rawText ?? fs.readFileSync(REGISTRY_PATH, "utf8"));
}

export function formatRegistry(registry) {
  const repoLines = (registry.repos || []).map((entry) => {
    const ordered = {
      owner: entry.owner,
      repo: entry.repo,
      enabled: entry.enabled,
      featured: entry.featured,
      has_zdoc_link: entry.has_zdoc_link,
      preserve_terms: entry.preserve_terms || [],
    };
    if (Array.isArray(entry.aliases) && entry.aliases.length > 0) {
      ordered.aliases = entry.aliases;
    }
    if (Array.isArray(entry.target_langs) && entry.target_langs.length > 0) {
      ordered.target_langs = entry.target_langs;
    }
    for (const [k, v] of Object.entries(entry)) {
      if (!(k in ordered)) ordered[k] = v;
    }
    const pairs = Object.entries(ordered).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`);
    return `    { ${pairs.join(", ")} }`;
  });

  return [
    "{",
    `  "schema_version": ${JSON.stringify(registry.schema_version ?? 1)},`,
    `  "supported_langs": ${JSON.stringify(registry.supported_langs || SUPPORTED_LANGS)},`,
    '  "repos": [',
    repoLines.join(",\n"),
    "  ]",
    "}",
    "",
  ].join("\n");
}

export function findRegistryEntry(registry, slug) {
  const lower = String(slug || "").toLowerCase();
  return (registry.repos || []).find((r) => {
    if (`${r.owner}/${r.repo}`.toLowerCase() === lower) return true;
    return Array.isArray(r.aliases) && r.aliases.some((a) => String(a).toLowerCase() === lower);
  });
}

export function hasCompleteLocalTranslations(entry) {
  if (!entry || entry.enabled === false) return false;
  const repoDir = path.join(REPOS_DIR, entry.owner, entry.repo);
  const metaPath = path.join(repoDir, "meta.json");
  if (!fs.existsSync(metaPath)) return false;
  try {
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
    const sourceLang = meta.source?.lang || "en";
    const base =
      Array.isArray(entry.target_langs) && entry.target_langs.length > 0 ? entry.target_langs : SUPPORTED_LANGS;
    let required = base.filter((l) => l !== sourceLang);
    if (required.length === 0) {
      required = SUPPORTED_LANGS.filter((l) => l !== sourceLang);
    }
    return required.every((l) => fs.existsSync(path.join(repoDir, "translations", `${l}.md`)));
  } catch {
    return false;
  }
}

export function readOriginMainFile(relPath) {
  const gitCandidates = ["/opt/homebrew/bin/git", "/Library/Developer/CommandLineTools/usr/bin/git", "git"];
  for (const bin of gitCandidates) {
    const res = spawnSync(bin, ["show", `origin/main:${relPath}`], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    });
    if (res.status === 0 && res.stdout.trim()) {
      return res.stdout;
    }
  }
  return null;
}

export function readOriginMainRegistry() {
  const raw = readOriginMainFile("content/registry.json");
  return raw ? readRegistry(raw) : null;
}

export function readPublishedMeta(owner, repo, allowLocal) {
  const relMeta = `content/repos/${owner}/${repo}/meta.json`;
  try {
    if (allowLocal) {
      const localPath = path.join(REPO_ROOT, relMeta);
      if (fs.existsSync(localPath)) return JSON.parse(fs.readFileSync(localPath, "utf8"));
    } else {
      const raw = readOriginMainFile(relMeta);
      if (raw) return JSON.parse(raw);
    }
  } catch {
    // Fallback to registry entry info
  }
  return null;
}
