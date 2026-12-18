#!/usr/bin/env node
/**
 * Deterministic meta.json updater for zdoc-content.
 * Stamps real UTC timestamps and current source.sha for completed translation files,
 * eliminating manual timestamp drift and parallel-subagent write races on meta.json.
 *
 * Usage:
 *   node content/scripts/update-meta.mjs --repo owner/repo --lang zh
 *   node content/scripts/update-meta.mjs --repo owner/repo --lang de,es,fr,ja,ko,pt,ru,zh
 *   node content/scripts/update-meta.mjs --repo owner/repo --all-existing
 *   node content/scripts/update-meta.mjs --repo owner/repo --source-lang zh --all-existing --json
 *   node content/scripts/update-meta.mjs --repo owner/repo --descriptions-file /tmp/desc.json --lang zh
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SUPPORTED_LANG_SET } from "./lib/readme-utils.mjs";
import { REPOS_DIR, findRegistryEntry, readRegistry } from "./lib/registry.mjs";

export function parseArgs(argv) {
  const args = {
    repo: "",
    langs: [],
    allExisting: false,
    sourceLang: "",
    translatedAt: "",
    descriptionsFile: "",
    descriptionsJson: "",
    json: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repo = argv[++i].trim();
    } else if (a === "--lang" && argv[i + 1]) {
      for (const part of argv[++i].split(",")) {
        const code = part.trim().toLowerCase();
        if (code && !args.langs.includes(code)) args.langs.push(code);
      }
    } else if (a === "--all-existing") {
      args.allExisting = true;
    } else if (a === "--source-lang" && argv[i + 1]) {
      args.sourceLang = argv[++i].trim().toLowerCase();
    } else if (a === "--translated-at" && argv[i + 1]) {
      args.translatedAt = argv[++i].trim();
    } else if (a === "--descriptions-file" && argv[i + 1]) {
      args.descriptionsFile = argv[++i].trim();
    } else if (a === "--descriptions-json" && argv[i + 1]) {
      args.descriptionsJson = argv[++i];
    } else if (a === "--json") {
      args.json = true;
    }
  }
  return args;
}

function sortRecordKeys(obj) {
  const sorted = {};
  for (const key of Object.keys(obj || {}).sort()) {
    sorted[key] = obj[key];
  }
  return sorted;
}

/**
 * Pure helper applying deterministic updates to a repo's meta.json object.
 */
export function applyMetaUpdates(meta, options = {}) {
  const {
    langs = [],
    sourceLang = "",
    descriptions = null,
    translatedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    verifyTranslationFile = null,
  } = options;

  if (!meta || typeof meta !== "object") {
    throw new Error("Invalid meta.json object");
  }
  const srcSha = meta.source?.sha;
  if (typeof srcSha !== "string" || !srcSha.trim()) {
    throw new Error("meta.json is missing source.sha");
  }

  const next = {
    ...meta,
    source: { ...meta.source },
    descriptions: { ...(meta.descriptions || {}) },
    translations: { ...(meta.translations || {}) },
  };

  if (sourceLang) {
    if (!SUPPORTED_LANG_SET.has(sourceLang) && sourceLang !== "und") {
      throw new Error(`Invalid --source-lang "${sourceLang}"`);
    }
    next.source.lang = sourceLang;
    if (next.translations[sourceLang]) {
      delete next.translations[sourceLang];
    }
  }

  const effectiveSourceLang = next.source.lang;

  if (descriptions && typeof descriptions === "object") {
    for (const [lang, text] of Object.entries(descriptions)) {
      if (!SUPPORTED_LANG_SET.has(lang)) {
        throw new Error(`Unsupported language "${lang}" in descriptions`);
      }
      if (typeof text !== "string") {
        throw new Error(`descriptions.${lang} must be a string`);
      }
      next.descriptions[lang] = text;
    }
    next.descriptions = sortRecordKeys(next.descriptions);
  }

  const updatedLangs = [];
  for (const lang of langs) {
    if (!SUPPORTED_LANG_SET.has(lang)) {
      throw new Error(`Unsupported language "${lang}"`);
    }
    if (lang === effectiveSourceLang) {
      throw new Error(`Cannot stamp translation metadata for source.lang "${lang}"`);
    }
    if (typeof verifyTranslationFile === "function") {
      verifyTranslationFile(lang);
    }
    next.translations[lang] = {
      source_sha: srcSha,
      translated_at: translatedAt,
    };
    updatedLangs.push(lang);
  }

  next.translations = sortRecordKeys(next.translations);

  return {
    meta: next,
    updated_langs: updatedLangs.sort(),
    source_sha: srcSha,
    translated_at: translatedAt,
  };
}

function resolveRepoCoords(rawSlug) {
  try {
    const registry = readRegistry();
    const entry = findRegistryEntry(registry, rawSlug);
    if (entry) return { owner: entry.owner, repo: entry.repo };
  } catch {
    // Fallback to raw slug
  }
  const [owner, repo] = String(rawSlug || "").split("/");
  if (!owner || !repo) {
    throw new Error(`Invalid --repo "${rawSlug}" (expected owner/repo)`);
  }
  return { owner, repo };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.repo) {
    console.error("Usage: node content/scripts/update-meta.mjs --repo owner/repo [--lang zh[,ja] | --all-existing] [--source-lang <code>] [--descriptions-file <path>] [--json]");
    process.exit(1);
  }

  const { owner, repo } = resolveRepoCoords(args.repo);
  const repoDir = path.join(REPOS_DIR, owner, repo);
  const metaPath = path.join(repoDir, "meta.json");
  const translationsDir = path.join(repoDir, "translations");

  if (!fs.existsSync(metaPath)) {
    console.error(`[update-meta] meta.json not found: ${metaPath}`);
    process.exit(1);
  }

  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  const effectiveSourceLang = args.sourceLang || meta.source?.lang || "en";

  let targetLangs = [...args.langs];
  if (args.allExisting) {
    if (!fs.existsSync(translationsDir)) {
      console.error(`[update-meta] translations directory not found: ${translationsDir}`);
      process.exit(1);
    }
    const diskLangs = fs
      .readdirSync(translationsDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.slice(0, -3))
      .filter((l) => SUPPORTED_LANG_SET.has(l) && l !== effectiveSourceLang)
      .sort();
    for (const l of diskLangs) {
      if (!targetLangs.includes(l)) targetLangs.push(l);
    }
  }

  let descriptions = null;
  if (args.descriptionsFile) {
    descriptions = JSON.parse(fs.readFileSync(args.descriptionsFile, "utf8"));
  } else if (args.descriptionsJson) {
    descriptions = JSON.parse(args.descriptionsJson);
  }

  if (targetLangs.length === 0 && !args.sourceLang && !descriptions) {
    console.error("[update-meta] Nothing to update. Pass --lang, --all-existing, --source-lang, or --descriptions-file.");
    process.exit(1);
  }

  const translatedAt = args.translatedAt || new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  if (Number.isNaN(Date.parse(translatedAt)) || !translatedAt.includes("T")) {
    console.error(`[update-meta] Invalid ISO 8601 --translated-at: "${translatedAt}"`);
    process.exit(1);
  }

  const result = applyMetaUpdates(meta, {
    langs: targetLangs,
    sourceLang: args.sourceLang,
    descriptions,
    translatedAt,
    verifyTranslationFile: (lang) => {
      const mdPath = path.join(translationsDir, `${lang}.md`);
      if (!fs.existsSync(mdPath)) {
        throw new Error(`Missing translation file: ${mdPath}`);
      }
      if (!fs.readFileSync(mdPath, "utf8").trim()) {
        throw new Error(`Translation file is empty: ${mdPath}`);
      }
    },
  });

  fs.writeFileSync(metaPath, `${JSON.stringify(result.meta, null, 2)}\n`, "utf8");

  const payload = {
    repo: `${owner}/${repo}`,
    source_lang: result.meta.source.lang,
    source_sha: result.source_sha,
    updated_langs: result.updated_langs,
    translated_at: result.translated_at,
    descriptions_updated: Boolean(descriptions),
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(
    `[update-meta] Updated ${payload.repo} (sha=${payload.source_sha.slice(0, 7)}, langs=[${payload.updated_langs.join(",")}]${payload.descriptions_updated ? ", descriptions=merged" : ""}).`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error("[update-meta] Fatal:", err.message || err);
    process.exit(1);
  }
}
