#!/usr/bin/env node
/**
 * Zero-dependency GitHub Trending fetcher + direct multi-provider LLM API 9-language description translator.
 *
 * Writes `content/trending/YYYY/MM/YYYY-MM-DD.json` (single source of truth, append-only daily archive):
 *   - Latest GitHub Trending repositories (~16-25/day), merged and deduplicated across multiple runs on the same day
 *   - Latest fetched ranking appears first; earlier-today repos no longer on the live list are retained at the end
 *   - Reuses existing 9-language translations from today's file and the most recent 7 daily archive files when description is unchanged
 *   - Invokes direct single-turn JSON LLM API (`lib/llm-client.mjs`) ONLY for new/changed descriptions and deterministically merges `descriptions`
 *
 * Usage:
 *   node content/scripts/sync-trending.mjs --fetch-only
 *   node content/scripts/sync-trending.mjs --validate-only [--date YYYY-MM-DD]
 *   node content/scripts/sync-trending.mjs [--provider gemini|deepseek|openai|anthropic] [--model <model>] [--commit]
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CostTracker,
  callLLM,
  extractJsonPayload,
  formatUsd,
  resolveLLMConfig,
} from "./lib/llm-client.mjs";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const TRENDING_DIR = path.join(CONTENT_ROOT, "trending");
const SUPPORTED_LANGS = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];

function parseArgs(argv) {
  const args = {
    fetchOnly: false,
    validateOnly: false,
    date: "",
    commit: false,
    provider: process.env.LLM_PROVIDER?.trim() || "gemini",
    model: process.env.TRENDING_MODEL?.trim() || process.env.LLM_MODEL?.trim() || process.env.GEMINI_MODEL?.trim() || "",
    baseUrl: process.env.LLM_BASE_URL?.trim() || "",
    thinkingLevel: process.env.LLM_THINKING_LEVEL?.trim() || "MINIMAL",
    thinkingBudget: null,
    timeoutMs: 120000,
    cacheDays: 7,
    reportPath: "",
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fetch-only") args.fetchOnly = true;
    else if (a === "--validate-only") args.validateOnly = true;
    else if (a === "--date" && argv[i + 1]) args.date = argv[++i].trim();
    else if (a === "--commit") args.commit = true;
    else if (a === "--provider" && argv[i + 1]) args.provider = argv[++i].trim();
    else if (a === "--model" && argv[i + 1]) args.model = argv[++i].trim();
    else if (a === "--base-url" && argv[i + 1]) args.baseUrl = argv[++i].trim();
    else if (a === "--thinking-level" && argv[i + 1]) args.thinkingLevel = argv[++i].trim().toUpperCase();
    else if (a === "--thinking-budget" && argv[i + 1]) {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n >= 0) args.thinkingBudget = Math.round(n);
    } else if (a === "--timeout-ms" && argv[i + 1]) args.timeoutMs = Math.max(30000, Number(argv[++i]) || 120000);
    else if (a === "--report" && argv[i + 1]) args.reportPath = path.resolve(REPO_ROOT, argv[++i]);
  }
  return args;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function parseCount(raw) {
  if (!raw) return 0;
  const digits = raw.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function parseTrendingHtml(html) {
  const articleRegex = /<article\b[^>]*class="[^"]*\bBox-row\b[^"]*"[^>]*>([\s\S]*?)<\/article>/gi;
  const repos = [];
  let match;

  while ((match = articleRegex.exec(html)) !== null) {
    const block = match[1];

    const h2Match = block.match(/<h2\b[^>]*>[\s\S]*?<a\b[^>]*href="\/([^/"\s]+)\/([^/"\s#?]+)"[^>]*>/i);
    if (!h2Match) continue;
    const owner = decodeHtmlEntities(h2Match[1]);
    const repo = decodeHtmlEntities(h2Match[2]);

    const descMatch = block.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
    const description = descMatch ? stripTags(descMatch[1]) : "";

    const langMatch = block.match(/itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\/span>/i);
    const language = langMatch ? stripTags(langMatch[1]) : "";
    const colorMatch = block.match(/repo-language-color[^>]*style="[^"]*background-color:\s*(#[0-9a-fA-F]{3,6})/i);
    const language_color = colorMatch ? colorMatch[1] : "";

    const starsMatch = block.match(/<a\b[^>]*href="\/[^"]+\/stargazers"[^>]*>([\s\S]*?)<\/a>/i);
    const stars = starsMatch ? parseCount(stripTags(starsMatch[1])) : 0;

    const forksMatch = block.match(/<a\b[^>]*href="\/[^"]+\/forks"[^>]*>([\s\S]*?)<\/a>/i);
    const forks = forksMatch ? parseCount(stripTags(forksMatch[1])) : 0;

    const todayMatch = block.match(/<span\b[^>]*class="[^"]*float-sm-right[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
    const today_stars = todayMatch ? parseCount(stripTags(todayMatch[1])) : 0;

    const built_by = [];
    const builtBySection = block.match(/Built by[\s\S]*?<\/span>/i);
    if (builtBySection) {
      const aRegex = /<a\b[^>]*href="\/([^/"\s]+)"[^>]*>[\s\S]*?<img\b[^>]*src="([^"]+)"[^>]*>/gi;
      let am;
      while ((am = aRegex.exec(builtBySection[0])) !== null) {
        built_by.push({
          username: decodeHtmlEntities(am[1]),
          profile_url: `https://github.com/${decodeHtmlEntities(am[1])}`,
          avatar: decodeHtmlEntities(am[2]),
        });
      }
    }

    repos.push({
      rank: repos.length + 1,
      owner,
      repo,
      url: `https://github.com/${owner}/${repo}`,
      description,
      descriptions: {},
      language,
      language_color,
      stars,
      forks,
      today_stars,
      built_by,
    });
  }

  return repos;
}

function listRecentTrendingFiles(limit) {
  if (!fs.existsSync(TRENDING_DIR)) return [];
  const files = [];
  const years = fs
    .readdirSync(TRENDING_DIR)
    .filter((d) => /^\d{4}$/.test(d))
    .sort()
    .reverse();

  for (const year of years) {
    const yearDir = path.join(TRENDING_DIR, year);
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

      for (const day of days) {
        files.push(path.join(monthDir, day));
        if (files.length >= limit) return files;
      }
    }
  }
  return files;
}

function readExistingCache(cacheDays) {
  const cache = new Map();
  for (const filePath of listRecentTrendingFiles(cacheDays)) {
    try {
      const prev = JSON.parse(fs.readFileSync(filePath, "utf8"));
      for (const item of prev.repos || []) {
        const key = `${item.owner}/${item.repo}`.toLowerCase();
        if (cache.has(key)) continue;
        if (item.description && item.descriptions && typeof item.descriptions === "object") {
          const hasAll = SUPPORTED_LANGS.every(
            (l) => typeof item.descriptions[l] === "string" && item.descriptions[l].trim().length > 0
          );
          if (hasAll) {
            cache.set(key, { description: item.description, descriptions: item.descriptions });
          }
        }
      }
    } catch {
      // Ignore unreadable archive file
    }
  }
  return cache;
}

function hasCompleteDescriptions(descriptions) {
  if (!descriptions || typeof descriptions !== "object") return false;
  return SUPPORTED_LANGS.every(
    (l) => typeof descriptions[l] === "string" && descriptions[l].trim().length > 0
  );
}

function normalizeEmptyDescriptions() {
  const out = {};
  for (const l of SUPPORTED_LANGS) out[l] = "";
  return out;
}

function resolveDescriptions(item, prevItem, cache) {
  const key = `${item.owner}/${item.repo}`.toLowerCase();
  if (!item.description) {
    return { descriptions: normalizeEmptyDescriptions(), reused: false, needsTranslation: false };
  }

  if (prevItem && prevItem.description === item.description && hasCompleteDescriptions(prevItem.descriptions)) {
    const copied = {};
    for (const l of SUPPORTED_LANGS) copied[l] = prevItem.descriptions[l];
    return { descriptions: copied, reused: true, needsTranslation: false };
  }

  const cached = cache.get(key);
  if (cached && cached.description === item.description) {
    const copied = {};
    for (const l of SUPPORTED_LANGS) copied[l] = cached.descriptions[l];
    return { descriptions: copied, reused: true, needsTranslation: false };
  }

  const partial = {};
  if (
    prevItem &&
    prevItem.description === item.description &&
    prevItem.descriptions &&
    typeof prevItem.descriptions === "object"
  ) {
    for (const l of SUPPORTED_LANGS) {
      if (typeof prevItem.descriptions[l] === "string" && prevItem.descriptions[l].trim().length > 0) {
        partial[l] = prevItem.descriptions[l];
      }
    }
  }
  if (!partial.en) {
    partial.en = item.description;
  }

  return { descriptions: partial, reused: false, needsTranslation: true };
}

export function mergeTrendingRepos(fetchedRepos, existingRepos = [], cache = new Map()) {
  const prevByKey = new Map();
  for (const prev of existingRepos) {
    if (!prev || !prev.owner || !prev.repo) continue;
    const key = `${prev.owner}/${prev.repo}`.toLowerCase();
    if (!prevByKey.has(key)) {
      prevByKey.set(key, prev);
    }
  }

  const seen = new Set();
  const merged = [];
  let reusedCount = 0;
  let newCount = 0;
  let updatedCount = 0;
  let retainedCount = 0;
  const needTranslation = [];

  // Latest fetched repos appear first in their fresh ranking order, deduplicated by owner/repo.
  for (const item of fetchedRepos) {
    if (!item || !item.owner || !item.repo) continue;
    const key = `${item.owner}/${item.repo}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const prevItem = prevByKey.get(key);
    if (prevItem) updatedCount++;
    else newCount++;

    const { descriptions, reused, needsTranslation } = resolveDescriptions(item, prevItem, cache);
    if (reused) reusedCount++;
    if (needsTranslation) needTranslation.push(`${item.owner}/${item.repo}`);

    merged.push({
      ...item,
      rank: merged.length + 1,
      descriptions,
    });
  }

  // Append earlier-today repos not present in the latest fetch, preserving their previous order.
  for (const prev of existingRepos) {
    if (!prev || !prev.owner || !prev.repo) continue;
    const key = `${prev.owner}/${prev.repo}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    retainedCount++;

    const { descriptions, reused, needsTranslation } = resolveDescriptions(prev, prev, cache);
    if (reused) reusedCount++;
    if (needsTranslation) needTranslation.push(`${prev.owner}/${prev.repo}`);

    merged.push({
      ...prev,
      rank: merged.length + 1,
      descriptions,
    });
  }

  return {
    repos: merged,
    stats: {
      fetchedCount: fetchedRepos.length,
      existingCount: existingRepos.length,
      newCount,
      updatedCount,
      retainedCount,
      reusedCount,
    },
    needTranslation,
  };
}

export function validateTrendingData(data) {
  if (!data || !Array.isArray(data.repos) || data.repos.length === 0) {
    return "trending file has empty or missing repos array";
  }
  const seen = new Set();
  for (let i = 0; i < data.repos.length; i++) {
    const item = data.repos[i];
    if (!item.owner || !item.repo || !item.url) {
      return `Invalid repo item at index ${i} (rank ${item.rank})`;
    }
    const key = `${item.owner}/${item.repo}`.toLowerCase();
    if (seen.has(key)) {
      return `Duplicate repo ${item.owner}/${item.repo} at rank ${item.rank}`;
    }
    seen.add(key);
    if (item.rank !== i + 1) {
      return `Non-contiguous rank for ${item.owner}/${item.repo}: expected ${i + 1}, got ${item.rank}`;
    }
    if (item.description && item.description.trim().length > 0) {
      const scriptChecks = {
        zh: { re: /[\u4e00-\u9fff]/, name: "Chinese characters" },
        ja: { re: /[\u3040-\u30ff\u4e00-\u9fff]/, name: "Japanese kana/kanji" },
        ko: { re: /[\uac00-\ud7af]/, name: "Korean Hangul" },
        ru: { re: /[\u0400-\u04ff]/, name: "Cyrillic characters" },
      };
      for (const lang of SUPPORTED_LANGS) {
        const raw = item.descriptions?.[lang];
        if (typeof raw !== "string" || !raw.trim()) {
          return `Missing descriptions.${lang} for ${item.owner}/${item.repo}`;
        }
        const v = raw.trim();
        if ((lang === "zh" || lang === "ja") && v.includes("。") && /\.$/.test(v) && !/\.\.\.$/.test(v)) {
          return `Mixed punctuation in descriptions.${lang} for ${item.owner}/${item.repo} (full-width "。" with trailing ".")`;
        }
        const check = scriptChecks[lang];
        if (check && v.length >= 20 && !check.re.test(v)) {
          return `descriptions.${lang} for ${item.owner}/${item.repo} lacks ${check.name}`;
        }
      }
    }
  }
  return null;
}

async function fetchTrendingRepos() {
  const res = await fetch("https://github.com/trending", {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; zdoc-trending-bot/2.0)",
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });
  if (!res.ok) {
    throw new Error(`GitHub Trending returned HTTP ${res.status}`);
  }
  const html = await res.text();
  const repos = parseTrendingHtml(html);
  if (repos.length === 0) {
    throw new Error("Parsed 0 repositories from https://github.com/trending (HTML structure may have changed)");
  }
  return repos;
}

function run(cmd, cmdArgs, options = {}) {
  return spawnSync(cmd, cmdArgs, {
    cwd: REPO_ROOT,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
    ...options,
  });
}

function buildTrendingTranslationPrompts(items, validationFeedback = "") {
  const systemPrompt = [
    "You are a concise, idiomatic technical translator for zdoc.app (a GitHub repository directory).",
    "Translate each repository's one-line description into ALL 9 supported languages: de, en, es, fr, ja, ko, pt, ru, zh.",
    "",
    "Strict rules:",
    "- Keep product names, repository names, proper nouns, protocols, and standard developer acronyms (AI, LLM, SDK, CLI, MCP, API, GPU, SQL, etc.) untranslated.",
    "- If the original description is not in English, ensure `en` is translated into clear, natural technical English.",
    "- Use natural technical phrasing in each target language (proper gender/number agreement in de/es/fr/pt/ru; concise natural Japanese/Korean; clean Simplified Chinese with balanced CJK-ASCII spacing).",
    "- For `zh` and `ja`, do NOT mix full-width '。' with a trailing ASCII period '.'.",
    "- Return ONLY a single valid JSON object matching this exact schema (no commentary, no markdown fences):",
    '  {"translations":{"owner/repo":{"de":"...","en":"...","es":"...","fr":"...","ja":"...","ko":"...","pt":"...","ru":"..." ,"zh":"..."}}}',
  ].join("\n");

  const payload = items.map((it) => ({
    repo: `${it.owner}/${it.repo}`,
    description: it.description,
  }));

  const userLines = [
    `Translate the following ${payload.length} repository description(s) into all 9 languages (de, en, es, fr, ja, ko, pt, ru, zh):`,
    JSON.stringify(payload, null, 2),
  ];
  if (validationFeedback) {
    userLines.push("", `Previous output failed validation (${validationFeedback}). Fix it and return complete valid JSON for every listed repo.`);
  }
  return { systemPrompt, userPrompt: userLines.join("\n") };
}

export function applyTrendingTranslations(repos, translationsMap) {
  if (!translationsMap || typeof translationsMap !== "object") return 0;
  const byLower = new Map();
  for (const [slug, descs] of Object.entries(translationsMap)) {
    if (descs && typeof descs === "object") {
      byLower.set(slug.toLowerCase(), descs);
    }
  }

  let updated = 0;
  for (const item of repos) {
    if (!item.description || !item.description.trim()) continue;
    const key = `${item.owner}/${item.repo}`.toLowerCase();
    const translated = byLower.get(key);
    if (!translated) continue;
    const next = { ...(item.descriptions || {}) };
    for (const lang of SUPPORTED_LANGS) {
      if (typeof translated[lang] === "string" && translated[lang].trim()) {
        next[lang] = translated[lang].trim();
      }
    }
    item.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, next[l] || ""]));
    updated++;
  }
  return updated;
}

function restoreTarget(targetPath, prevRaw) {
  if (prevRaw !== null) {
    fs.writeFileSync(targetPath, prevRaw, "utf8");
  } else if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
}

function appendTrendingSummary(report) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) return;
  const c = report.cost || {};
  const lines = [
    "### GitHub Trending Sync",
    "",
    `- **Date**: \`${report.date}\` | **Repos**: ${report.total_repos} (${report.translated_count} newly translated, ${report.reused_count} cached)`,
    `- **LLM**: \`${report.provider || "-"}/${report.model || "-"}\` | **Calls**: ${c.total_calls ?? 0} | **Tokens**: in=${c.input_tokens ?? 0} (cached=${c.cached_input_tokens ?? 0}), out=${c.output_tokens ?? 0}, think=${c.thinking_tokens ?? 0} | **Cost**: **${formatUsd(c.total_cost_usd ?? 0)}**`,
    "",
  ];
  fs.appendFileSync(summaryFile, `${lines.join("\n")}\n`, "utf8");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const now = new Date();
  const bjtDate = args.date || new Date(now.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bjtDate)) {
    console.error(`[trending] Invalid --date value "${bjtDate}"; expected YYYY-MM-DD.`);
    process.exit(1);
  }
  const [year, month] = bjtDate.split("-");
  const relTarget = `content/trending/${year}/${month}/${bjtDate}.json`;
  const targetPath = path.join(REPO_ROOT, relTarget);

  if (args.validateOnly) {
    if (!fs.existsSync(targetPath)) {
      console.error(`[trending] File not found: ${relTarget}`);
      process.exit(1);
    }
    let data;
    try {
      data = JSON.parse(fs.readFileSync(targetPath, "utf8"));
    } catch (err) {
      console.error(`[trending] Invalid JSON in ${relTarget}:`, err.message);
      process.exit(1);
    }
    const errMsg = validateTrendingData(data);
    if (errMsg) {
      console.error(`[trending] Validation failed (${relTarget}): ${errMsg}`);
      process.exit(1);
    }
    console.log(`[trending] Validated ${relTarget} (${data.repos.length} repos, unique, contiguous ranks, all 9 languages).`);
    return;
  }

  const prevRaw = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, "utf8") : null;
  let prevData = null;
  let existingRepos = [];
  if (prevRaw) {
    try {
      const parsed = JSON.parse(prevRaw);
      if (parsed && Array.isArray(parsed.repos)) {
        prevData = parsed;
        existingRepos = parsed.repos;
      }
    } catch (err) {
      console.warn(`[trending] Warning: existing ${relTarget} is invalid JSON (${err.message}); rebuilding from fresh fetch.`);
    }
  }
  const cache = readExistingCache(args.cacheDays);

  console.log("[trending] Fetching https://github.com/trending ...");
  const fetchedRepos = await fetchTrendingRepos();

  const { repos, stats, needTranslation } = mergeTrendingRepos(fetchedRepos, existingRepos, cache);

  const reposUnchanged =
    prevData !== null &&
    prevData.schema_version === 1 &&
    prevData.date === bjtDate &&
    JSON.stringify(prevData.repos) === JSON.stringify(repos);

  if (reposUnchanged) {
    console.log(
      `[trending] No changes for ${relTarget}: ${repos.length} repos (${needTranslation.length} need translation).`
    );
  } else {
    const payload = {
      schema_version: 1,
      date: bjtDate,
      updated_at: now.toISOString(),
      repos,
    };

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    const mergeSummary =
      stats.existingCount > 0
        ? `${stats.fetchedCount} fetched: ${stats.newCount} new, ${stats.updatedCount} updated; ${stats.retainedCount} retained from earlier today`
        : `${stats.fetchedCount} fetched`;
    console.log(
      `[trending] Wrote ${relTarget}: ${repos.length} repos (${mergeSummary}; reused ${stats.reusedCount} cached translations, ${needTranslation.length} need translation).`
    );
  }
  if (needTranslation.length > 0) {
    console.log(`[trending] Needs translation: ${needTranslation.join(", ")}`);
  }

  if (args.fetchOnly) {
    console.log("[trending] --fetch-only complete.");
    return;
  }

  const costTracker = new CostTracker();
  let resolvedProvider = args.provider;
  let resolvedModel = args.model;

  if (needTranslation.length > 0) {
    let llmCfg;
    try {
      llmCfg = resolveLLMConfig({
        provider: args.provider,
        model: args.model,
        baseUrl: args.baseUrl,
      });
    } catch (err) {
      console.error(`[trending] Invalid LLM configuration: ${err.message}`);
      restoreTarget(targetPath, prevRaw);
      process.exit(1);
    }
    resolvedProvider = llmCfg.provider;
    resolvedModel = llmCfg.model;
    if (!llmCfg.apiKey) {
      console.error(`[trending] Missing API key for provider "${llmCfg.provider}" (expected one of: ${llmCfg.envKeys.join(", ")}).`);
      restoreTarget(targetPath, prevRaw);
      process.exit(1);
    }

    const needSet = new Set(needTranslation.map((s) => s.toLowerCase()));
    const targetItems = repos.filter((r) => needSet.has(`${r.owner}/${r.repo}`.toLowerCase()) && r.description?.trim());

    let lastErr = "";
    let translatedOk = false;
    for (let attempt = 0; attempt < 2; attempt++) {
      const { systemPrompt, userPrompt } = buildTrendingTranslationPrompts(targetItems, lastErr);
      console.log(
        `[trending] Calling ${llmCfg.provider}/${llmCfg.model} API to translate ${targetItems.length} description(s)${attempt > 0 ? " (retry)" : ""}...`
      );
      try {
        const res = await callLLM({
          provider: llmCfg.provider,
          model: llmCfg.model,
          baseUrl: llmCfg.baseUrl,
          apiKey: llmCfg.apiKey,
          systemPrompt,
          userPrompt,
          jsonMode: true,
          maxTokens: 8192,
          temperature: 0.1,
          thinkingLevel: args.thinkingLevel,
          thinkingBudget: args.thinkingBudget,
          timeoutMs: args.timeoutMs,
          label: `trending:${bjtDate}`,
          costTracker,
          costGroup: "trending",
        });

        const parsed = extractJsonPayload(res.text);
        const translationsMap =
          parsed?.translations && typeof parsed.translations === "object" ? parsed.translations : parsed;
        if (!translationsMap || typeof translationsMap !== "object") {
          lastErr = "LLM response did not contain a valid JSON translations object";
          continue;
        }

        applyTrendingTranslations(repos, translationsMap);
        const payload = {
          schema_version: 1,
          date: bjtDate,
          updated_at: now.toISOString(),
          repos,
        };
        const errMsg = validateTrendingData(payload);
        if (errMsg) {
          lastErr = errMsg;
          console.warn(`[trending] Validation after API attempt ${attempt + 1} failed: ${errMsg}`);
          continue;
        }

        fs.writeFileSync(targetPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
        console.log(
          `[trending] Translated ${targetItems.length} description(s) via ${llmCfg.provider}/${llmCfg.model} in ${(res.elapsedMs / 1000).toFixed(1)}s (in=${res.usage.inputTokens}, out=${res.usage.outputTokens}, think=${res.usage.thinkingTokens}, cost=${formatUsd(res.costUsd)}).`
        );
        translatedOk = true;
        break;
      } catch (err) {
        lastErr = err.message;
        console.error(`[trending] API translation attempt ${attempt + 1} error: ${err.message}`);
      }
    }

    if (!translatedOk) {
      console.error(`[trending] Failed to translate descriptions: ${lastErr}`);
      restoreTarget(targetPath, prevRaw);
      process.exit(1);
    }
  }

  let finalData;
  try {
    finalData = JSON.parse(fs.readFileSync(targetPath, "utf8"));
  } catch (err) {
    console.error("[trending] Invalid JSON after translation:", err.message);
    restoreTarget(targetPath, prevRaw);
    process.exit(1);
  }

  const errMsg = validateTrendingData(finalData);
  if (errMsg) {
    console.error(`[trending] Validation failed: ${errMsg}`);
    restoreTarget(targetPath, prevRaw);
    process.exit(1);
  }

  console.log(`[trending] Validated ${relTarget} (${finalData.repos.length} repos, all 9 languages).`);

  const trendingReport = {
    date: bjtDate,
    total_repos: finalData.repos.length,
    translated_count: needTranslation.length,
    reused_count: stats.reusedCount,
    provider: resolvedProvider,
    model: resolvedModel,
    cost: costTracker.toSummary(),
  };
  if (args.reportPath) {
    fs.mkdirSync(path.dirname(args.reportPath), { recursive: true });
    fs.writeFileSync(args.reportPath, `${JSON.stringify(trendingReport, null, 2)}\n`, "utf8");
  }
  appendTrendingSummary(trendingReport);

  if (args.commit) {
    const diffCheck = run("git", ["status", "--porcelain", relTarget]);
    if (diffCheck.stdout.trim()) {
      run("git", ["add", relTarget]);
      const commitRes = run("git", ["commit", "-m", `chore(trending): sync GitHub Trending ${bjtDate}`]);
      if (commitRes.status !== 0) {
        console.error("[trending] git commit failed:", commitRes.stderr || commitRes.stdout);
        process.exit(1);
      }
      const hash = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
      console.log(`[trending] Committed ${relTarget} -> ${hash}`);
    } else {
      console.log("[trending] No changes to commit.");
    }
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((err) => {
    console.error("[trending] Fatal:", err.message);
    process.exit(1);
  });
}
