#!/usr/bin/env node
/**
 * Direct multi-provider LLM API incremental README sync orchestrator for zdoc-app.
 *
 * Design principles:
 *   1. Cloud handles ONLY pure `OUTDATED` incremental updates (plus 0-token pure `RENAMED`).
 *      `NEW`, `INCOMPLETE`, and giant repos (> --max-bytes or diff > --max-diff-bytes)
 *      are deferred cleanly to local Coding Agent workflows.
 *   2. Zero headless Coding Agent CLI overhead: uses single-turn REST API calls via
 *      `lib/llm-client.mjs` (switchable across Gemini / DeepSeek / OpenAI / Anthropic / OpenRouter).
 *   3. Surgical patch-first incremental updates (`old_text -> new_text` JSON edits) cut output
 *      tokens by 70-90% and keep untouched paragraphs byte-identical, with automatic fallback
 *      to full-file rewrite if a patch anchor does not match uniquely.
 *   4. Strict contract gate (`validate.mjs --strict --json`) + 1-round targeted single-language
 *      repair + hard daily USD cost circuit breaker (`--max-cost-usd`).
 *
 * Usage:
 *   node content/scripts/daily-api-sync.mjs --dry-run
 *   node content/scripts/daily-api-sync.mjs --repo owner/repo --provider gemini --model gemini-3.5-flash-lite
 *   node content/scripts/daily-api-sync.mjs --provider deepseek --model deepseek-flash --max-cost-usd 1.00
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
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
const REGISTRY_PATH = path.join(CONTENT_ROOT, "registry.json");
const CHECK_SCRIPT = path.join(CONTENT_ROOT, "scripts", "check-updates.mjs");
const VALIDATE_SCRIPT = path.join(CONTENT_ROOT, "scripts", "validate.mjs");

const SUPPORTED_LANGS = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];
const VALID_LANG_SET = new Set(SUPPORTED_LANGS);

const LANG_GUIDES = {
  de: "Deutsch (German) — natural, rigorous technical German",
  en: "English — clear, idiomatic technical English",
  es: "Español (Spanish) — neutral international technical Spanish",
  fr: "Français (French) — standard technical French",
  ja: "日本語 (Japanese) — polite, natural technical Japanese (keep です/ます or plain style consistent throughout; unwrap hard ~80-col prose line breaks within paragraphs)",
  ko: "한국어 (Korean) — natural technical Korean (keep 합니다/해요 or concise style consistent throughout)",
  pt: "Português (Portuguese) — standard technical Portuguese",
  ru: "Русский (Russian) — standard technical Russian",
  zh: "简体中文 (Simplified Chinese) — professional, fluent technical Chinese with balanced CJK-ASCII spacing; unwrap hard ~80-col prose line breaks within paragraphs",
};

export function parseArgs(argv) {
  const args = {
    repos: [],
    provider: process.env.LLM_PROVIDER?.trim() || "gemini",
    model: process.env.LLM_MODEL?.trim() || process.env.GEMINI_MODEL?.trim() || "",
    baseUrl: process.env.LLM_BASE_URL?.trim() || "",
    thinkingLevel: process.env.LLM_THINKING_LEVEL?.trim() || "MINIMAL",
    thinkingBudget: null,
    maxRepos: 15,
    maxBytes: 51200, // 50 KB source cap (covers ~94% of repos; giant repos deferred to local)
    maxDiffBytes: 16384, // 16 KB incremental diff cap
    patchDiffThreshold: 8192, // <= 8 KB diff uses surgical JSON patch mode first
    maxCostUsd: 1.0, // Hard USD circuit breaker per run
    timeBudgetMs: 25 * 60 * 1000, // 25 min soft time budget
    langConcurrency: 4,
    langStaggerMs: 400,
    timeoutMs: 180000,
    dryRun: false,
    noCommit: false,
    reportPath: path.join(REPO_ROOT, ".tmp", "daily-sync-report.json"),
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) args.repos.push(argv[++i].trim());
    else if (a === "--provider" && argv[i + 1]) args.provider = argv[++i].trim();
    else if (a === "--model" && argv[i + 1]) args.model = argv[++i].trim();
    else if (a === "--base-url" && argv[i + 1]) args.baseUrl = argv[++i].trim();
    else if (a === "--thinking-level" && argv[i + 1]) args.thinkingLevel = argv[++i].trim().toUpperCase();
    else if (a === "--thinking-budget" && argv[i + 1]) {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n >= 0) args.thinkingBudget = Math.round(n);
    } else if (a === "--max-repos" && argv[i + 1]) args.maxRepos = Math.max(1, Number(argv[++i]) || 15);
    else if (a === "--max-bytes" && argv[i + 1]) args.maxBytes = Math.max(1024, Number(argv[++i]) || 51200);
    else if (a === "--max-diff-bytes" && argv[i + 1]) args.maxDiffBytes = Math.max(512, Number(argv[++i]) || 16384);
    else if (a === "--patch-diff-threshold" && argv[i + 1]) {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n >= 0) args.patchDiffThreshold = Math.round(n);
    } else if (a === "--max-cost-usd" && argv[i + 1]) {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n > 0) args.maxCostUsd = n;
    } else if (a === "--time-budget-ms" && argv[i + 1]) {
      args.timeBudgetMs = Math.max(60000, Number(argv[++i]) || 25 * 60 * 1000);
    } else if (a === "--lang-concurrency" && argv[i + 1]) {
      args.langConcurrency = Math.min(8, Math.max(1, Number(argv[++i]) || 4));
    } else if (a === "--lang-stagger-ms" && argv[i + 1]) {
      args.langStaggerMs = Math.max(0, Number(argv[++i]) || 400);
    } else if (a === "--timeout-ms" && argv[i + 1]) {
      args.timeoutMs = Math.max(30000, Number(argv[++i]) || 180000);
    } else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--no-commit") args.noCommit = true;
    else if (a === "--report" && argv[i + 1]) args.reportPath = path.resolve(REPO_ROOT, argv[++i]);
  }
  return args;
}

function run(cmd, cmdArgs, options = {}) {
  return spawnSync(cmd, cmdArgs, {
    cwd: REPO_ROOT,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
    ...options,
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithConcurrency(items, concurrency, staggerMs, workerFn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  const workerCount = Math.min(Math.max(1, concurrency), items.length);

  async function runWorker(slot) {
    if (slot > 0 && staggerMs > 0) {
      await sleep(slot * staggerMs);
    }
    while (true) {
      const idx = nextIdx++;
      if (idx >= items.length) break;
      results[idx] = await workerFn(items[idx], idx);
    }
  }

  await Promise.all(Array.from({ length: workerCount }, (_, slot) => runWorker(slot)));
  return results;
}

export function classifyRepoForApiSync(item) {
  if (!item) return { action: "skip", reason: "empty item" };
  if (item.status === "RENAMED") {
    return { action: "rename", reason: "" };
  }
  if (item.status === "NEW") {
    return {
      action: "defer_local",
      reason: "NEW repository onboarding is deferred to local Coding Agent",
    };
  }
  if (item.status === "INCOMPLETE") {
    return {
      action: "defer_local",
      reason: `INCOMPLETE repository (missing: [${(item.missing_langs || []).join(", ")}]) is deferred to local Coding Agent`,
    };
  }
  if (item.status === "OUTDATED") {
    const missing = item.missing_langs || [];
    if (missing.length > 0) {
      return {
        action: "defer_local",
        reason: `OUTDATED repository has missing languages [${missing.join(", ")}]; deferred to local Coding Agent`,
      };
    }
    return { action: "incremental", reason: "" };
  }
  return { action: "skip", reason: `status=${item.status}` };
}

export function isWhitespaceOnlyDiff(unifiedDiffText) {
  const added = [];
  const removed = [];
  for (const line of String(unifiedDiffText || "").split(/\r?\n/)) {
    if (line.startsWith("+") && !line.startsWith("+++")) {
      const normalized = line.slice(1).trim();
      if (normalized) added.push(normalized);
    } else if (line.startsWith("-") && !line.startsWith("---")) {
      const normalized = line.slice(1).trim();
      if (normalized) removed.push(normalized);
    }
  }
  if (added.length !== removed.length) return false;
  for (let i = 0; i < added.length; i++) {
    if (added[i] !== removed[i]) return false;
  }
  return true;
}

export function extractDescriptionTranslations(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, reason: "description translation returned non-JSON object" };
  }
  const candidate =
    parsed.descriptions && typeof parsed.descriptions === "object" && !Array.isArray(parsed.descriptions)
      ? parsed.descriptions
      : parsed.translations && typeof parsed.translations === "object" && !Array.isArray(parsed.translations)
        ? parsed.translations
        : parsed;

  const missing = [];
  const descriptions = {};
  for (const l of SUPPORTED_LANGS) {
    if (typeof candidate[l] === "string" && candidate[l].trim()) {
      descriptions[l] = candidate[l].trim();
    } else {
      missing.push(l);
    }
  }
  if (missing.length > 0) {
    return {
      ok: false,
      reason: `description translation missing required language(s): [${missing.join(", ")}]`,
    };
  }
  return { ok: true, descriptions };
}

export function measureDiffContent(unifiedDiffText, sourceText = "") {
  let diffBytes = 0;
  let addedLines = 0;
  let removedLines = 0;
  for (const line of String(unifiedDiffText || "").split(/\r?\n/)) {
    if (line.startsWith("+") && !line.startsWith("+++")) {
      addedLines++;
      diffBytes += Buffer.byteLength(`${line.slice(1)}\n`, "utf8");
    } else if (line.startsWith("-") && !line.startsWith("---")) {
      removedLines++;
      diffBytes += Buffer.byteLength(`${line.slice(1)}\n`, "utf8");
    }
  }
  const sourceLines = Math.max(1, String(sourceText || "").split(/\r?\n/).length);
  const changedRatio = (addedLines + removedLines) / sourceLines;
  return { diffBytes, addedLines, removedLines, sourceLines, changedRatio };
}

export function evaluateIncrementalGuard({ sourceBytes, diffInfo, maxBytes, maxDiffBytes }) {
  if (sourceBytes > maxBytes) {
    return {
      allowed: false,
      reason: `README size ${(sourceBytes / 1024).toFixed(1)} KB exceeds cloud API limit (${(maxBytes / 1024).toFixed(0)} KB); deferred to local Coding Agent`,
    };
  }
  if (!diffInfo || diffInfo.failed) {
    return {
      allowed: false,
      reason: "Unable to compute upstream unified diff; deferred to local Coding Agent",
    };
  }
  if (diffInfo.diffBytes > maxDiffBytes) {
    return {
      allowed: false,
      reason: `Incremental diff ${(diffInfo.diffBytes / 1024).toFixed(1)} KB (+${diffInfo.addedLines}/-${diffInfo.removedLines} lines) exceeds cloud API diff limit (${(maxDiffBytes / 1024).toFixed(0)} KB); deferred to local Coding Agent`,
    };
  }
  return { allowed: true, reason: "" };
}

export function applySurgicalEdits(originalText, edits) {
  if (!Array.isArray(edits)) {
    return { ok: false, reason: "edits is not an array", content: originalText };
  }
  const hadCrlf = originalText.includes("\r\n");
  let working = originalText.replace(/\r\n/g, "\n");
  let applied = 0;

  for (let i = 0; i < edits.length; i++) {
    const edit = edits[i];
    if (!edit || typeof edit.old_text !== "string" || typeof edit.new_text !== "string") {
      return { ok: false, reason: `edit[${i}] missing string old_text/new_text`, content: originalText };
    }
    const oldNorm = edit.old_text.replace(/\r\n/g, "\n");
    const newNorm = edit.new_text.replace(/\r\n/g, "\n");
    if (!oldNorm) {
      return { ok: false, reason: `edit[${i}] has empty old_text`, content: originalText };
    }
    if (oldNorm === newNorm) continue;

    const firstIdx = working.indexOf(oldNorm);
    if (firstIdx === -1) {
      return {
        ok: false,
        reason: `edit[${i}] old_text not found: ${JSON.stringify(oldNorm.slice(0, 80))}`,
        content: originalText,
      };
    }
    const secondIdx = working.indexOf(oldNorm, firstIdx + 1);
    if (secondIdx !== -1) {
      return {
        ok: false,
        reason: `edit[${i}] old_text matched multiple locations (ambiguous): ${JSON.stringify(oldNorm.slice(0, 80))}`,
        content: originalText,
      };
    }

    working = working.slice(0, firstIdx) + newNorm + working.slice(firstIdx + oldNorm.length);
    applied++;
  }

  if (originalText.endsWith("\n") && !working.endsWith("\n")) {
    working += "\n";
  }
  const finalContent = hadCrlf ? working.replace(/\n/g, "\r\n") : working;
  return { ok: true, applied, content: finalContent };
}

export function stripAccidentalOuterFence(outputText, sourceText = "") {
  const trimmed = String(outputText || "").trim();
  if (!trimmed) return "";
  const sourceTrimmed = String(sourceText || "").trim();
  // Only strip if the entire output is wrapped in a single ```markdown / ```md / ``` fence AND source isn't
  if (/^```(?:markdown|md)?\s*\n[\s\S]*\n```$/i.test(trimmed) && !/^```/.test(sourceTrimmed)) {
    const lines = trimmed.split(/\r?\n/);
    if (lines.length >= 3 && /^```(?:markdown|md)?\s*$/i.test(lines[0]) && /^```\s*$/.test(lines[lines.length - 1])) {
      const inner = lines.slice(1, -1).join("\n");
      // Make sure we didn't unwrap two separate sibling code blocks by verifying inner fences remain balanced
      const fenceCount = (inner.match(/^\s{0,3}(?:`{3,}|~{3,})/gm) || []).length;
      if (fenceCount % 2 === 0) {
        return `${inner}\n`;
      }
    }
  }
  return `${trimmed}\n`;
}

function getRegistryEntry(slug) {
  try {
    const reg = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
    const key = slug.toLowerCase();
    const entry = (reg.repos || []).find((r) => `${r.owner}/${r.repo}`.toLowerCase() === key);
    return {
      entry: entry || null,
      supportedLangs:
        Array.isArray(reg.supported_langs) && reg.supported_langs.length > 0 ? reg.supported_langs : SUPPORTED_LANGS,
    };
  } catch {
    return { entry: null, supportedLangs: SUPPORTED_LANGS };
  }
}

function rollbackRepo(oldSlug, newSlug = oldSlug, touchedRegistry = false) {
  if (touchedRegistry) {
    run("git", ["checkout", "--", "content/registry.json"]);
  }
  const slugs = [...new Set([oldSlug, newSlug].filter(Boolean))];
  for (const slug of slugs) {
    const relDir = `content/repos/${slug}`;
    run("git", ["checkout", "--", relDir]);
    run("git", ["clean", "-fd", relDir]);
    const ownerDir = path.join(REPO_ROOT, "content", "repos", slug.split("/")[0]);
    try {
      if (fs.existsSync(ownerDir) && fs.readdirSync(ownerDir).length === 0) {
        fs.rmdirSync(ownerDir);
      }
    } catch {
      // Non-fatal cleanup
    }
  }
}

function computeSourceDiff(oldSlug, newSlug, isRenamed, sourceText) {
  const relDir = `content/repos/${newSlug}`;
  const srcPath = path.join(REPO_ROOT, relDir, "source", "README.md");

  if (!isRenamed) {
    const statRes = run("git", ["diff", "--stat", "--", `${relDir}/source/README.md`]);
    const unifiedRes = run("git", ["diff", "--unified=5", "--", `${relDir}/source/README.md`]);
    const unifiedDiff = unifiedRes.stdout || "";
    const metrics = measureDiffContent(unifiedDiff, sourceText);
    return {
      diffStat: (statRes.stdout || "").trim(),
      unifiedDiff,
      ...metrics,
      failed: unifiedRes.status !== 0 && !unifiedDiff,
    };
  }

  const oldRes = run("git", ["show", `HEAD:content/repos/${oldSlug}/source/README.md`]);
  if (oldRes.status !== 0) {
    return {
      diffStat: "",
      unifiedDiff: "",
      diffBytes: Buffer.byteLength(sourceText || "", "utf8"),
      addedLines: 0,
      removedLines: 0,
      sourceLines: Math.max(1, String(sourceText || "").split(/\r?\n/).length),
      changedRatio: 1,
      failed: true,
    };
  }

  const tmpOldPath = path.join(
    os.tmpdir(),
    `zdoc-api-old-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.md`
  );
  try {
    fs.writeFileSync(tmpOldPath, oldRes.stdout || "", "utf8");
    const statRes = run("git", ["diff", "--no-index", "--stat", "--", tmpOldPath, srcPath]);
    const unifiedRes = run("git", ["diff", "--no-index", "--unified=5", "--", tmpOldPath, srcPath]);
    const unifiedDiff = unifiedRes.stdout || "";
    const metrics = measureDiffContent(unifiedDiff, sourceText);
    return {
      diffStat: (statRes.stdout || "").trim(),
      unifiedDiff,
      ...metrics,
      failed: false,
    };
  } finally {
    fs.rmSync(tmpOldPath, { force: true });
  }
}

function runValidateJson(slug) {
  const res = run(process.execPath, [VALIDATE_SCRIPT, "--repo", slug, "--strict", "--json"]);
  if (res.stdout?.trim()) {
    try {
      const parsed = JSON.parse(res.stdout);
      return {
        ok: (parsed.errors?.length || 0) === 0 && (parsed.warnings?.length || 0) === 0,
        errors: Array.isArray(parsed.errors) ? parsed.errors : [],
        warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
        raw: res.stdout,
      };
    } catch {
      // Fallback below
    }
  }
  const msg = (res.stdout || res.stderr || `validate.mjs exited ${res.status}`).trim();
  return {
    ok: res.status === 0,
    errors: res.status === 0 ? [] : [msg.slice(0, 300)],
    warnings: [],
    raw: msg,
  };
}

function groupValidationIssuesByLang(slug, errors, warnings) {
  const byLang = new Map();
  const repoLevel = [];
  const prefix = `${slug}[`;

  const add = (kind, msg) => {
    if (msg.startsWith(prefix)) {
      const closeIdx = msg.indexOf("]:", prefix.length);
      if (closeIdx !== -1) {
        const lang = msg.slice(prefix.length, closeIdx);
        if (VALID_LANG_SET.has(lang)) {
          if (!byLang.has(lang)) byLang.set(lang, []);
          byLang.get(lang).push(`[${kind}] ${msg}`);
          return;
        }
      }
    }
    repoLevel.push(`[${kind}] ${msg}`);
  };

  for (const e of errors || []) add("ERROR", e);
  for (const w of warnings || []) add("WARN", w);
  return { byLang, repoLevel };
}

const SHARED_FORMAT_REDLINES = [
  "TRANSLATION & FORMAT REDLINES (STRICTLY ENFORCED BY STATIC VALIDATOR):",
  "1. Preserve ALL fenced code blocks (``` / ~~~, language tags, code & comments inside), inline code (`...`), CLI commands, env vars, config keys, file paths, versions, and API symbols VERBATIM.",
  "2. Preserve ALL URLs, relative links (`./docs/...`, `assets/...`), image `src`, shields.io badges, HTML tags & attributes (`href`, `src`, `width`, `align`, `class`, `<picture>`, `<source>`, `<details>`, `<summary>`, `<table>`), and anchor IDs VERBATIM. Only translate human-facing text (e.g. `<summary>`, table cells, image `alt`).",
  "3. Preserve GitHub Callout markers (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) in EXACT English uppercase.",
  "4. Preserve multilingual navigation bars (`English | 中文 | 日本語 ...`) with native language names and original URLs untouched.",
  "5. Match heading levels (`#`), table column counts, and list indentation strictly.",
  "6. NO AI preamble/epilogue, NO translator notes, NO added YAML frontmatter, NO omissions or truncation (`...`).",
  "7. For `zh` and `ja`, unwrap hard ~80-column prose line breaks inside a paragraph into a single continuous line (except inside lists, headings, code blocks, explicit `<br>`/`\\`, or HTML blocks).",
].join("\n");

function buildPatchSystemPrompt({ slug, sourceLang, preserveTerms, unifiedDiff }) {
  const preserveLine =
    preserveTerms.length > 0
      ? `Keep these preserve_terms verbatim: ${preserveTerms.join(", ")} (plus brand/project/API/CLI names).`
      : "Keep product, brand, open-source project, license, CLI, and API names verbatim.";

  return [
    `You are a surgical incremental technical README translator for zdoc.app (repository: "${slug}", source language: ${sourceLang}).`,
    preserveLine,
    "",
    SHARED_FORMAT_REDLINES,
    "",
    "SURGICAL PATCH OUTPUT FORMAT:",
    "- Inspect the upstream unified diff below and produce minimal exact search-and-replace edits to sync the existing target translation.",
    "- Every `old_text` MUST be an exact, verbatim, uniquely matching substring copied from the existing translation (include 1-2 surrounding unchanged lines when needed to guarantee uniqueness).",
    "- Keep untouched paragraphs byte-identical. Do NOT rewrite unchanged sections.",
    '- If the upstream diff only modified whitespace/formatting that requires zero changes to the translation, return `{"mode":"noop","edits":[]}`.',
    '- If the diff is too entangled or >40% of the file changed, return `{"mode":"full","edits":[]}` so the caller falls back to full-file update.',
    "- Reply ONLY with a single valid JSON object (no markdown fences, no commentary):",
    '  {"mode":"patch","edits":[{"old_text":"...","new_text":"..."}]}',
    "",
    "UPSTREAM SOURCE UNIFIED DIFF:",
    "<<<UPSTREAM_DIFF",
    unifiedDiff,
    "UPSTREAM_DIFF",
  ].join("\n");
}

function buildPatchUserPrompt({ targetLang, existingTranslation }) {
  const langGuide = LANG_GUIDES[targetLang] || targetLang;
  return [
    `Target language: ${targetLang} (${langGuide}).`,
    "Apply the upstream diff to this existing translation by returning surgical JSON edits:",
    "<<<EXISTING_TRANSLATION",
    existingTranslation,
    "EXISTING_TRANSLATION",
  ].join("\n");
}

function buildFullUpdatePrompts({ slug, sourceLang, targetLang, preserveTerms, sourceMd, unifiedDiff, existingTranslation }) {
  const langGuide = LANG_GUIDES[targetLang] || targetLang;
  const preserveLine =
    preserveTerms.length > 0
      ? `Keep these preserve_terms verbatim: ${preserveTerms.join(", ")} (plus brand/project/API/CLI names).`
      : "Keep product, brand, open-source project, license, CLI, and API names verbatim.";

  const systemPrompt = [
    `You are a senior technical README translator for zdoc.app (repository: "${slug}").`,
    `Translate/update ${sourceLang} -> ${targetLang} (${langGuide}).`,
    preserveLine,
    "",
    SHARED_FORMAT_REDLINES,
    "",
    "OUTPUT REQUIREMENT:",
    "- Output ONLY the complete, updated pure Markdown translation file.",
    "- Do NOT wrap the entire document in ```markdown fences. Do NOT add any preamble or explanation.",
    "- Keep already-translated untouched sections consistent with the existing translation while accurately reflecting every change in the latest source README.",
  ].join("\n");

  const userPrompt = [
    "UPSTREAM UNIFIED DIFF (for focus):",
    "<<<UPSTREAM_DIFF",
    unifiedDiff,
    "UPSTREAM_DIFF",
    "",
    "LATEST FULL SOURCE README:",
    "<<<SOURCE_README",
    sourceMd,
    "SOURCE_README",
    "",
    "EXISTING TARGET TRANSLATION (preserve style & untouched sections):",
    "<<<EXISTING_TRANSLATION",
    existingTranslation,
    "EXISTING_TRANSLATION",
  ].join("\n");

  return { systemPrompt, userPrompt };
}

function buildRepairPrompts({ slug, sourceLang, targetLang, preserveTerms, issues, sourceMd, currentTranslation }) {
  const langGuide = LANG_GUIDES[targetLang] || targetLang;
  const preserveLine =
    preserveTerms.length > 0
      ? `Keep these preserve_terms verbatim: ${preserveTerms.join(", ")}.`
      : "Keep product/project/brand/API/CLI names verbatim.";

  const systemPrompt = [
    `You are fixing strict validation errors/warnings in a translated README for "${slug}" (${sourceLang} -> ${targetLang}: ${langGuide}).`,
    preserveLine,
    "",
    SHARED_FORMAT_REDLINES,
    "",
    "OUTPUT REQUIREMENT:",
    "- Fix EVERY listed validation error/warning while keeping the rest of the translation intact.",
    "- Output ONLY the complete fixed pure Markdown translation (no outer ```markdown fences, no preamble).",
  ].join("\n");

  const userPrompt = [
    "VALIDATION ISSUES TO FIX (must reach 0 errors and 0 warnings):",
    ...issues.map((i) => `- ${i}`),
    "",
    "SOURCE README (ground truth for structure, code blocks, URLs, callouts):",
    "<<<SOURCE_README",
    sourceMd,
    "SOURCE_README",
    "",
    "CURRENT TRANSLATION TO FIX:",
    "<<<CURRENT_TRANSLATION",
    currentTranslation,
    "CURRENT_TRANSLATION",
  ].join("\n");

  return { systemPrompt, userPrompt };
}

function readPrevMetaFromHead(oldSlug) {
  const prevMetaRes = run("git", ["show", `HEAD:content/repos/${oldSlug}/meta.json`]);
  if (prevMetaRes.status !== 0 || !prevMetaRes.stdout?.trim()) return null;
  try {
    return JSON.parse(prevMetaRes.stdout);
  } catch {
    return null;
  }
}

async function syncDescriptionsIfNeeded({ newSlug, prevMeta, meta, metaPath, preserveTerms, llmCfg, args, costTracker }) {
  const sourceLang = VALID_LANG_SET.has(meta.source?.lang) ? meta.source.lang : "en";
  const currentSourceDesc = typeof meta.descriptions?.[sourceLang] === "string" ? meta.descriptions[sourceLang].trim() : "";

  let prevSourceDesc = currentSourceDesc;
  if (prevMeta) {
    const prevLang = VALID_LANG_SET.has(prevMeta.source?.lang) ? prevMeta.source.lang : sourceLang;
    prevSourceDesc = typeof prevMeta.descriptions?.[prevLang] === "string" ? prevMeta.descriptions[prevLang].trim() : "";
  }

  const allPresent = SUPPORTED_LANGS.every((l) => {
    const v = meta.descriptions?.[l];
    if (typeof v !== "string") return false;
    return currentSourceDesc ? v.trim().length > 0 : true;
  });

  if (allPresent && currentSourceDesc === prevSourceDesc) {
    return { ok: true, skipped: true };
  }

  if (!currentSourceDesc) {
    meta.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, ""]));
    fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
    return { ok: true, skipped: true };
  }

  const preserveNote =
    preserveTerms.length > 0 ? `Keep verbatim: ${preserveTerms.join(", ")}.` : "Keep product/project names verbatim.";
  const systemPrompt = [
    "Translate a single GitHub repository description into all 9 languages: de, en, es, fr, ja, ko, pt, ru, zh.",
    preserveNote,
    'Return ONLY a valid JSON object: {"de":"...","en":"...","es":"...","fr":"...","ja":"...","ko":"...","pt":"...","ru":"...","zh":"..."}',
  ].join("\n");
  const userPrompt = `Repository: ${newSlug}\nSource language: ${sourceLang}\nDescription: ${JSON.stringify(currentSourceDesc)}`;

  const res = await callLLM({
    provider: llmCfg.provider,
    model: llmCfg.model,
    baseUrl: llmCfg.baseUrl,
    apiKey: llmCfg.apiKey,
    systemPrompt,
    userPrompt,
    jsonMode: true,
    maxTokens: 2048,
    temperature: 0.1,
    thinkingLevel: "MINIMAL",
    thinkingBudget: 0,
    timeoutMs: args.timeoutMs,
    label: `${newSlug}:desc`,
    costTracker,
    costGroup: newSlug,
  });

  const parsed = extractJsonPayload(res.text);
  const extracted = extractDescriptionTranslations(parsed);
  if (!extracted.ok) {
    return { ok: false, reason: extracted.reason };
  }
  meta.descriptions = extracted.descriptions;
  fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
  return { ok: true, skipped: false };
}

async function runIncrementalRepoPipeline({
  oldSlug,
  newSlug,
  relDir,
  sourceMd,
  diffInfo,
  llmCfg,
  args,
  costTracker,
}) {
  const metaPath = path.join(REPO_ROOT, relDir, "meta.json");
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  const { entry, supportedLangs } = getRegistryEntry(newSlug);
  const preserveTerms = Array.isArray(entry?.preserve_terms) ? entry.preserve_terms : [];
  const sourceLang = VALID_LANG_SET.has(meta.source?.lang) ? meta.source.lang : "en";

  const baseLangs =
    Array.isArray(entry?.target_langs) && entry.target_langs.length > 0 ? entry.target_langs : supportedLangs;
  const targetLangs = baseLangs.filter((l) => l !== sourceLang).sort();

  const prevMeta = readPrevMetaFromHead(oldSlug);

  const descRes = await syncDescriptionsIfNeeded({
    newSlug,
    prevMeta,
    meta,
    metaPath,
    preserveTerms,
    llmCfg,
    args,
    costTracker,
  });
  if (!descRes.ok) {
    return { ok: false, mode: "desc", reason: descRes.reason };
  }

  const whitespaceOnly = isWhitespaceOnlyDiff(diffInfo.unifiedDiff);
  const preferPatchRepo = !whitespaceOnly && diffInfo.diffBytes <= args.patchDiffThreshold && diffInfo.changedRatio < 0.4;
  const sharedPatchSystemPrompt = preferPatchRepo
    ? buildPatchSystemPrompt({
        slug: newSlug,
        sourceLang,
        preserveTerms,
        unifiedDiff: diffInfo.unifiedDiff,
      })
    : "";

  const modesUsed = new Set();

  console.log(
    `[api-sync] [${newSlug}] Syncing ${targetLangs.length} lang(s) [${targetLangs.join(", ")}] via ${llmCfg.provider}/${llmCfg.model} (diff=${(diffInfo.diffBytes / 1024).toFixed(1)} KB, ratio=${(diffInfo.changedRatio * 100).toFixed(0)}%, mode=${whitespaceOnly ? "whitespace-noop" : preferPatchRepo ? "patch-first" : "full"})...`
  );

  const workerResults = await runWithConcurrency(
    targetLangs,
    args.langConcurrency,
    args.langStaggerMs,
    async (lang) => {
      const targetPath = path.join(REPO_ROOT, relDir, "translations", `${lang}.md`);
      if (!fs.existsSync(targetPath)) {
        return { lang, ok: false, reason: `missing existing translation file translations/${lang}.md` };
      }
      const existingMd = fs.readFileSync(targetPath, "utf8");
      const wasUpToDateBeforeSync =
        !prevMeta?.source?.sha || prevMeta?.translations?.[lang]?.source_sha === prevMeta.source.sha;

      // Pure whitespace/newline upstream change on an already-synced language requires 0 LLM tokens
      if (whitespaceOnly && wasUpToDateBeforeSync) {
        modesUsed.add("whitespace-noop");
        return { lang, ok: true, mode: "whitespace-noop" };
      }

      const usePatchForLang = preferPatchRepo && wasUpToDateBeforeSync;
      let finalContent = null;
      let usedMode = "full";

      if (usePatchForLang) {
        try {
          const patchRes = await callLLM({
            provider: llmCfg.provider,
            model: llmCfg.model,
            baseUrl: llmCfg.baseUrl,
            apiKey: llmCfg.apiKey,
            systemPrompt: sharedPatchSystemPrompt,
            userPrompt: buildPatchUserPrompt({ targetLang: lang, existingTranslation: existingMd }),
            jsonMode: true,
            maxTokens: 8192,
            temperature: 0.1,
            thinkingLevel: args.thinkingLevel,
            thinkingBudget: args.thinkingBudget,
            timeoutMs: args.timeoutMs,
            label: `${newSlug}:${lang}:patch`,
            costTracker,
            costGroup: newSlug,
          });

          const parsed = extractJsonPayload(patchRes.text);
          if (parsed && parsed.mode === "patch" && Array.isArray(parsed.edits)) {
            const applied = applySurgicalEdits(existingMd, parsed.edits);
            if (applied.ok && applied.applied > 0) {
              finalContent = applied.content;
              usedMode = "patch";
            } else if (applied.ok && applied.applied === 0) {
              console.warn(
                `[api-sync] [${newSlug}:${lang}] Patch returned 0 applied edits on non-whitespace diff; falling back to full-file update.`
              );
            } else {
              console.warn(
                `[api-sync] [${newSlug}:${lang}] Patch apply failed (${applied.reason}); falling back to full-file update.`
              );
            }
          } else {
            console.warn(
              `[api-sync] [${newSlug}:${lang}] Patch response returned mode=${parsed?.mode || "invalid"}; falling back to full-file update.`
            );
          }
        } catch (err) {
          if (err.isPolicy) {
            return { lang, ok: false, reason: err.message };
          }
          console.warn(
            `[api-sync] [${newSlug}:${lang}] Patch API call failed (${err.message.slice(0, 140)}); falling back to full-file update.`
          );
        }
      }

      if (finalContent === null) {
        try {
          const { systemPrompt, userPrompt } = buildFullUpdatePrompts({
            slug: newSlug,
            sourceLang,
            targetLang: lang,
            preserveTerms,
            sourceMd,
            unifiedDiff: diffInfo.unifiedDiff,
            existingTranslation: existingMd,
          });
          const fullRes = await callLLM({
            provider: llmCfg.provider,
            model: llmCfg.model,
            baseUrl: llmCfg.baseUrl,
            apiKey: llmCfg.apiKey,
            systemPrompt,
            userPrompt,
            jsonMode: false,
            maxTokens: 24576,
            temperature: 0.1,
            thinkingLevel: args.thinkingLevel,
            thinkingBudget: args.thinkingBudget,
            timeoutMs: args.timeoutMs,
            label: `${newSlug}:${lang}:full`,
            costTracker,
            costGroup: newSlug,
          });
          finalContent = stripAccidentalOuterFence(fullRes.text, sourceMd);
          usedMode = usePatchForLang ? "patch->full" : "full";
        } catch (err) {
          return { lang, ok: false, reason: err.message };
        }
      }

      if (!finalContent || !finalContent.trim()) {
        return { lang, ok: false, reason: "empty translated output" };
      }

      fs.writeFileSync(targetPath, finalContent, "utf8");
      modesUsed.add(usedMode);
      return { lang, ok: true, mode: usedMode };
    }
  );

  const failedWorkers = workerResults.filter((r) => !r.ok);
  if (failedWorkers.length > 0) {
    const summary = failedWorkers.map((f) => `${f.lang}: ${f.reason}`).join(" | ");
    return {
      ok: false,
      mode: [...modesUsed].join("+") || "failed",
      reason: `${failedWorkers.length}/${targetLangs.length} language(s) failed: ${summary.slice(0, 380)}`,
    };
  }

  // Deterministically update meta.json.translations (0 LLM tokens)
  const freshMeta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  if (!freshMeta.translations || typeof freshMeta.translations !== "object") {
    freshMeta.translations = {};
  }
  const nowIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  for (const lang of targetLangs) {
    freshMeta.translations[lang] = {
      source_sha: freshMeta.source.sha,
      translated_at: nowIso,
    };
  }
  delete freshMeta.translations[freshMeta.source.lang];
  freshMeta.translations = Object.fromEntries(
    Object.keys(freshMeta.translations)
      .sort()
      .map((k) => [k, freshMeta.translations[k]])
  );
  fs.writeFileSync(metaPath, `${JSON.stringify(freshMeta, null, 2)}\n`, "utf8");

  // Strict validation + 1-round targeted single-language API repair
  let val = runValidateJson(newSlug);
  if (!val.ok) {
    const { byLang, repoLevel } = groupValidationIssuesByLang(newSlug, val.errors, val.warnings);
    if (byLang.size > 0 && repoLevel.length === 0 && !costTracker.isBudgetExceeded()) {
      const repairLangs = [...byLang.keys()].sort();
      console.log(
        `[api-sync] [${newSlug}] Validation flagged [${repairLangs.join(", ")}]; running 1-round targeted API repair...`
      );
      modesUsed.add("repair");

      await runWithConcurrency(repairLangs, args.langConcurrency, args.langStaggerMs, async (lang) => {
        const targetPath = path.join(REPO_ROOT, relDir, "translations", `${lang}.md`);
        const currentTranslation = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, "utf8") : "";
        const { systemPrompt, userPrompt } = buildRepairPrompts({
          slug: newSlug,
          sourceLang: freshMeta.source.lang,
          targetLang: lang,
          preserveTerms,
          issues: byLang.get(lang),
          sourceMd,
          currentTranslation,
        });
        try {
          const repairRes = await callLLM({
            provider: llmCfg.provider,
            model: llmCfg.model,
            baseUrl: llmCfg.baseUrl,
            apiKey: llmCfg.apiKey,
            systemPrompt,
            userPrompt,
            jsonMode: false,
            maxTokens: 24576,
            temperature: 0.1,
            thinkingLevel: args.thinkingLevel === "MINIMAL" ? "LOW" : args.thinkingLevel,
            thinkingBudget: args.thinkingBudget !== null ? Math.max(args.thinkingBudget, 512) : null,
            timeoutMs: args.timeoutMs,
            label: `${newSlug}:${lang}:repair`,
            costTracker,
            costGroup: newSlug,
          });
          const fixed = stripAccidentalOuterFence(repairRes.text, sourceMd);
          if (fixed.trim()) {
            fs.writeFileSync(targetPath, fixed, "utf8");
          }
        } catch (err) {
          console.warn(`[api-sync] [${newSlug}:${lang}:repair] failed: ${err.message.slice(0, 160)}`);
        }
      });

      const repairIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      for (const lang of repairLangs) {
        if (freshMeta.translations[lang]) freshMeta.translations[lang].translated_at = repairIso;
      }
      fs.writeFileSync(metaPath, `${JSON.stringify(freshMeta, null, 2)}\n`, "utf8");
      val = runValidateJson(newSlug);
    }
  }

  if (!val.ok) {
    const details = [...val.errors, ...val.warnings].join("; ").slice(0, 320);
    return {
      ok: false,
      mode: [...modesUsed].join("+") || "failed",
      reason: `validate --strict failed (${val.errors.length} errors, ${val.warnings.length} warnings): ${details}`,
    };
  }

  return { ok: true, mode: [...modesUsed].join("+") || "patch" };
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

function appendStepSummary(report) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) return;
  const c = report.cost || {};
  const lines = [
    "## zdoc Daily API Incremental Sync Summary",
    "",
    `- **LLM**: \`${report.provider}/${report.model}\` (thinkingLevel=\`${report.thinking_level || "-"}\`, budget cap=\`${formatUsd(report.max_cost_usd)}\`)`,
    `- **Total API Cost**: **${formatUsd(c.total_cost_usd || 0)}**${c.pricing_estimated ? " *(estimated)*" : ""} (${c.total_calls || 0} calls | in=${c.input_tokens || 0}, cached=${c.cached_input_tokens || 0}, out=${c.output_tokens || 0}, think=${c.thinking_tokens || 0})`,
    `- **Checked**: ${report.checked} | **Updated**: ${report.updated.length} | **Deferred (Local)**: ${report.deferred_local.length} | **Deferred (Budget/Cap)**: ${report.deferred_budget.length} | **Link Lost**: ${report.link_lost.length} | **Failed**: ${report.failed.length}`,
    "",
  ];
  if (report.updated.length > 0) {
    lines.push(
      "### Updated",
      "| Repo | Action | Mode | Calls | Tokens (in/out/think) | Cost | Commit |",
      "| --- | --- | --- | ---: | ---: | ---: | --- |"
    );
    for (const u of report.updated) {
      const tok = u.tokens ? `${u.tokens.in}/${u.tokens.out}/${u.tokens.think}` : "-";
      lines.push(
        `| \`${u.repo}\` | ${u.status} | \`${u.mode || "-"}\` | ${u.calls ?? 0} | ${tok} | ${formatUsd(u.cost_usd || 0)} | \`${u.commit || "no-commit"}\` |`
      );
    }
    lines.push("");
  }
  if (report.deferred_local.length > 0) {
    lines.push("### Deferred to Local Coding Agent", "| Repo | Reason |", "| --- | --- |");
    for (const d of report.deferred_local) {
      lines.push(`| \`${d.repo}\` | ${d.reason} |`);
    }
    lines.push("");
  }
  if (report.deferred_budget.length > 0) {
    lines.push("### Deferred by Budget / Cap", "| Repo | Reason |", "| --- | --- |");
    for (const d of report.deferred_budget) {
      lines.push(`| \`${d.repo}\` | ${d.reason} |`);
    }
    lines.push("");
  }
  if (report.link_lost.length > 0) {
    lines.push("### Partner Link Lost", "| Repo | Reason |", "| --- | --- |");
    for (const l of report.link_lost) {
      lines.push(`| \`${l.repo}\` | ${l.reason} |`);
    }
    lines.push("");
  }
  if (report.failed.length > 0) {
    lines.push("### Failed (Needs Local Fallback)", "| Repo | Reason |", "| --- | --- |");
    for (const f of report.failed) {
      lines.push(`| \`${f.repo}\` | ${String(f.reason || "").replace(/\n+/g, " ").slice(0, 240)} |`);
    }
    lines.push("");
  }
  fs.appendFileSync(summaryFile, `${lines.join("\n")}\n`, "utf8");
}

async function main() {
  const startedAtMs = Date.now();
  const args = parseArgs(process.argv.slice(2));
  const llmCfg = resolveLLMConfig({
    provider: args.provider,
    model: args.model,
    baseUrl: args.baseUrl,
  });
  const costTracker = new CostTracker({ maxCostUsd: args.maxCostUsd });

  const report = {
    started_at: new Date(startedAtMs).toISOString(),
    finished_at: null,
    dry_run: args.dryRun,
    provider: llmCfg.provider,
    model: llmCfg.model,
    thinking_level: args.thinkingLevel,
    thinking_budget: args.thinkingBudget,
    max_cost_usd: args.maxCostUsd,
    checked: 0,
    updated: [],
    deferred_local: [],
    deferred_budget: [],
    skipped: [],
    link_lost: [],
    failed: [],
    cost: costTracker.toSummary(),
  };

  // 1. Read-only check across enabled repos
  const checkArgs = [CHECK_SCRIPT, "--json"];
  for (const r of args.repos) checkArgs.push("--repo", r);
  const checkRes = run(process.execPath, checkArgs);
  if (!checkRes.stdout?.trim()) {
    console.error("[api-sync] Failed to run check-updates.mjs:", checkRes.stderr);
    process.exit(1);
  }

  let parsed;
  try {
    parsed = JSON.parse(checkRes.stdout);
  } catch (err) {
    console.error("[api-sync] Failed to parse check-updates JSON:", err.message);
    process.exit(1);
  }

  const results = parsed.results || [];
  report.checked = results.length;

  const pureRenames = [];
  const incrementalQueue = [];

  for (const item of results) {
    if (item.status === "ERROR") {
      report.failed.push({ repo: item.repo, reason: `check-updates error: ${item.error}` });
      continue;
    }
    if (item.link_lost) {
      report.link_lost.push({
        repo: item.repo,
        reason: "Upstream README no longer contains a zdoc.app / readme-i18n.com link",
      });
    }
    const cls = classifyRepoForApiSync(item);
    if (cls.action === "rename") {
      pureRenames.push(item);
    } else if (cls.action === "incremental") {
      incrementalQueue.push(item);
    } else if (cls.action === "defer_local") {
      report.deferred_local.push({ repo: item.repo, reason: cls.reason });
    }
  }

  console.log(
    `[api-sync] Checked ${results.length} repo(s): ${pureRenames.length} pure rename(s), ${incrementalQueue.length} pure OUTDATED incremental(s), ${report.deferred_local.length} deferred to local, ${report.failed.length} check error(s).`
  );

  if (args.dryRun) {
    for (const item of pureRenames) {
      console.log(`[dry-run] Would migrate renamed repo ${item.repo} -> ${item.renamed_to}`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (RENAMED -> ${item.renamed_to})` });
    }
    for (const item of incrementalQueue.slice(0, args.maxRepos)) {
      console.log(`[dry-run] Would incrementally sync ${item.repo} via ${llmCfg.provider}/${llmCfg.model}`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (OUTDATED via ${llmCfg.provider}/${llmCfg.model})` });
    }
    for (const overflow of incrementalQueue.slice(args.maxRepos)) {
      report.deferred_budget.push({
        repo: overflow.repo,
        reason: `Deferred by --max-repos=${args.maxRepos}`,
      });
    }
    report.finished_at = new Date().toISOString();
    report.cost = costTracker.toSummary();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    return;
  }

  // 2a. Process pure renames deterministically (0 LLM tokens)
  for (const item of pureRenames) {
    const oldSlug = item.repo;
    let newSlug = item.renamed_to || oldSlug;
    console.log(`\n[api-sync] === Migrating renamed repo ${oldSlug} -> ${newSlug} ===`);

    const syncRes = run(process.execPath, [CHECK_SCRIPT, "--repo", oldSlug, "--sync-source", "--json"]);
    if (syncRes.status !== 0) {
      rollbackRepo(oldSlug, newSlug, true);
      report.failed.push({
        repo: oldSlug,
        reason: `rename sync failed: ${(syncRes.stderr || syncRes.stdout || "").trim().slice(0, 200)}`,
      });
      continue;
    }

    try {
      const syncJson = JSON.parse(syncRes.stdout);
      if (syncJson.results?.[0]?.renamed_to) newSlug = syncJson.results[0].renamed_to;
    } catch {
      // Keep pre-detected newSlug
    }

    const val = runValidateJson(newSlug);
    if (!val.ok) {
      rollbackRepo(oldSlug, newSlug, true);
      report.failed.push({
        repo: newSlug,
        reason: `rename validate --strict failed: ${[...val.errors, ...val.warnings].join("; ").slice(0, 240)}`,
      });
      continue;
    }

    let hash = "no-commit";
    if (!args.noCommit) {
      const addPaths = ["content/registry.json", `content/repos/${oldSlug}`, `content/repos/${newSlug}`];
      const addRes = run("git", ["add", "-A", "--", ...new Set(addPaths)]);
      const commitRes = run("git", ["commit", "-m", `chore(content): migrate ${oldSlug} -> ${newSlug}`]);
      if (addRes.status !== 0 || commitRes.status !== 0) {
        rollbackRepo(oldSlug, newSlug, true);
        report.failed.push({
          repo: newSlug,
          reason: `rename git commit failed: ${(commitRes.stderr || commitRes.stdout || "").trim().slice(0, 200)}`,
        });
        continue;
      }
      hash = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
    }
    report.updated.push({ repo: newSlug, status: "RENAMED", mode: "0-token", calls: 0, cost_usd: 0, commit: hash });
  }

  if (incrementalQueue.length === 0) {
    report.finished_at = new Date().toISOString();
    report.cost = costTracker.toSummary();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    console.log("[api-sync] No pure OUTDATED incremental repos to translate.");
    return;
  }

  if (!llmCfg.apiKey) {
    console.error(
      `[api-sync] Missing API key for provider "${llmCfg.provider}". Set one of: ${llmCfg.envKeys.join(", ")}.`
    );
    process.exit(1);
  }

  // 2b. Process pure OUTDATED incremental updates with budget & time guards
  let attempted = 0;
  for (let idx = 0; idx < incrementalQueue.length; idx++) {
    const item = incrementalQueue[idx];

    if (costTracker.isBudgetExceeded()) {
      for (const rem of incrementalQueue.slice(idx)) {
        report.deferred_budget.push({
          repo: rem.repo,
          reason: `Deferred by hard cost budget (${formatUsd(costTracker.totalCostUsd)} >= ${formatUsd(args.maxCostUsd)})`,
        });
      }
      console.warn(
        `[api-sync] Reached hard cost budget (${formatUsd(costTracker.totalCostUsd)} >= ${formatUsd(args.maxCostUsd)}); deferring ${incrementalQueue.length - idx} remaining repo(s).`
      );
      break;
    }

    if (attempted >= args.maxRepos) {
      for (const rem of incrementalQueue.slice(idx)) {
        report.deferred_budget.push({
          repo: rem.repo,
          reason: `Deferred by --max-repos=${args.maxRepos}`,
        });
      }
      break;
    }

    const elapsedMs = Date.now() - startedAtMs;
    if (attempted > 0 && elapsedMs >= args.timeBudgetMs) {
      for (const rem of incrementalQueue.slice(idx)) {
        report.deferred_budget.push({
          repo: rem.repo,
          reason: `Deferred by time budget (${(elapsedMs / 60000).toFixed(1)}m >= ${(args.timeBudgetMs / 60000).toFixed(0)}m)`,
        });
      }
      break;
    }

    const oldSlug = item.repo;
    let newSlug = item.renamed_to || oldSlug;
    let isRenamed = Boolean(item.renamed_to && item.renamed_to !== oldSlug);
    console.log(`\n[api-sync] === Processing ${oldSlug} (OUTDATED${isRenamed ? ` + RENAMED -> ${newSlug}` : ""}) ===`);

    const syncRes = run(process.execPath, [CHECK_SCRIPT, "--repo", oldSlug, "--sync-source", "--json"]);
    if (syncRes.status !== 0) {
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.failed.push({
        repo: oldSlug,
        reason: `source sync failed: ${(syncRes.stderr || syncRes.stdout || "").trim().slice(0, 200)}`,
      });
      continue;
    }

    try {
      const syncJson = JSON.parse(syncRes.stdout);
      if (syncJson.results?.[0]?.renamed_to) {
        newSlug = syncJson.results[0].renamed_to;
        isRenamed = newSlug !== oldSlug;
      }
    } catch {
      // Keep pre-detected newSlug
    }

    const relDir = `content/repos/${newSlug}`;
    const srcPath = path.join(REPO_ROOT, relDir, "source", "README.md");
    const sourceMd = fs.existsSync(srcPath) ? fs.readFileSync(srcPath, "utf8") : "";
    const sourceBytes = Buffer.byteLength(sourceMd, "utf8");
    const diffInfo = computeSourceDiff(oldSlug, newSlug, isRenamed, sourceMd);

    const guard = evaluateIncrementalGuard({
      sourceBytes,
      diffInfo,
      maxBytes: args.maxBytes,
      maxDiffBytes: args.maxDiffBytes,
    });
    if (!guard.allowed) {
      console.log(`[api-sync] Deferring ${newSlug} to local: ${guard.reason}`);
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.deferred_local.push({ repo: newSlug, reason: guard.reason });
      continue;
    }

    attempted++;
    const pipeRes = await runIncrementalRepoPipeline({
      oldSlug,
      newSlug,
      relDir,
      sourceMd,
      diffInfo,
      llmCfg,
      args,
      costTracker,
    });

    const groupStats = costTracker.getGroup(newSlug);

    if (!pipeRes.ok) {
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.failed.push({
        repo: newSlug,
        reason: pipeRes.reason,
        cost_usd: Number((groupStats?.costUsd || 0).toFixed(6)),
      });
      continue;
    }

    let hash = "no-commit";
    if (!args.noCommit) {
      const addPaths = isRenamed ? ["content/registry.json", `content/repos/${oldSlug}`, relDir] : [relDir];
      const addRes = run("git", ["add", "-A", "--", ...new Set(addPaths)]);
      const commitMsg = isRenamed
        ? `translation(${newSlug}): migrate from ${oldSlug} and sync README update`
        : `translation(${newSlug}): sync README update`;
      const commitRes = run("git", ["commit", "-m", commitMsg]);
      if (addRes.status !== 0 || commitRes.status !== 0) {
        rollbackRepo(oldSlug, newSlug, isRenamed);
        report.failed.push({
          repo: newSlug,
          reason: `git commit failed: ${(commitRes.stderr || commitRes.stdout || "").trim().slice(0, 200)}`,
        });
        continue;
      }
      hash = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
    }

    console.log(
      `[api-sync] SUCCESS ${newSlug} (${pipeRes.mode}) -> ${hash} | calls=${groupStats?.calls || 0}, cost=${formatUsd(groupStats?.costUsd || 0)}`
    );
    report.updated.push({
      repo: newSlug,
      status: isRenamed ? "OUTDATED+RENAMED" : "OUTDATED",
      mode: pipeRes.mode,
      calls: groupStats?.calls || 0,
      tokens: {
        in: groupStats?.inputTokens || 0,
        cached: groupStats?.cachedInputTokens || 0,
        out: groupStats?.outputTokens || 0,
        think: groupStats?.thinkingTokens || 0,
      },
      cost_usd: Number((groupStats?.costUsd || 0).toFixed(6)),
      commit: hash,
    });
  }

  report.finished_at = new Date().toISOString();
  report.cost = costTracker.toSummary();
  writeReport(args.reportPath, report);
  appendStepSummary(report);

  console.log(
    `\n[api-sync] Done: ${report.updated.length} updated, ${report.deferred_local.length} deferred(local), ${report.deferred_budget.length} deferred(budget), ${report.failed.length} failed | Total API cost: ${formatUsd(costTracker.totalCostUsd)} (${costTracker.totalCalls} calls).`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[api-sync] Fatal:", err);
    process.exit(1);
  });
}
