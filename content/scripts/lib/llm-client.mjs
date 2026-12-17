/**
 * Zero-dependency multi-provider LLM REST client & cost tracker for zdoc-app.
 *
 * Supports 3 wire protocols covering virtually all mainstream LLMs:
 *   1. `gemini`        — Google AI Studio native REST API (supports thinkingBudget & thoughtsTokenCount)
 *   2. `openai-compat` — OpenAI / DeepSeek / OpenRouter / Qwen / Doubao / Kimi / SiliconFlow / etc.
 *   3. `anthropic`     — Anthropic Claude Messages API (supports ephemeral prompt caching)
 *
 * Provider presets:
 *   - gemini        (VERIFIED 2026-12-17 against official Google AI docs; default: gemini-3.5-flash-lite, key: GEMINI_API_KEY)
 *   - deepseek      (VERIFIED 2026-12-17 against api-docs.deepseek.com; default: deepseek-flash, key: DEEPSEEK_API_KEY)
 *   - openai        (UNVERIFIED placeholder — re-verify model/pricing/limits before production use)
 *   - anthropic     (UNVERIFIED placeholder — re-verify model/pricing/limits before production use)
 *   - openrouter    (UNVERIFIED placeholder — re-verify model/pricing/limits before production use)
 *   - openai-compat (UNVERIFIED custom gateway — set LLM_BASE_URL + LLM_MODEL + optional price/limit envs)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");

export const PROVIDER_PRESETS = {
  gemini: {
    wire: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com",
    // Official active stable replacement for deprecated gemini-2.5-flash (verified 2026-12-17)
    defaultModel: "gemini-3.5-flash-lite",
    envKeys: ["LLM_API_KEY", "GEMINI_API_KEY", "GOOGLE_API_KEY"],
    verified: true,
  },
  deepseek: {
    wire: "openai-compat",
    baseUrl: "https://api.deepseek.com",
    // Official active Flash model: DeepSeek-V4.1-Flash-1214 (verified 2026-12-17)
    defaultModel: "deepseek-flash",
    envKeys: ["LLM_API_KEY", "DEEPSEEK_API_KEY"],
    verified: true,
  },
  // =========================================================================
  // UNVERIFIED PROVIDERS BELOW — interfaces only!
  // Before using any unverified provider in production, re-verify its current
  // model IDs, pricing, caching rules, and max output limits against official docs.
  // =========================================================================
  openai: {
    wire: "openai-compat",
    baseUrl: "https://api.openai.com/v1",
    defaultModel: "gpt-4.1-mini",
    envKeys: ["LLM_API_KEY", "OPENAI_API_KEY"],
    verified: false,
  },
  openrouter: {
    wire: "openai-compat",
    baseUrl: "https://openrouter.ai/api/v1",
    defaultModel: "google/gemini-3.5-flash-lite",
    envKeys: ["LLM_API_KEY", "OPENROUTER_API_KEY"],
    verified: false,
  },
  anthropic: {
    wire: "anthropic",
    baseUrl: "https://api.anthropic.com",
    defaultModel: "claude-sonnet-4-5",
    envKeys: ["LLM_API_KEY", "ANTHROPIC_API_KEY"],
    verified: false,
  },
  "openai-compat": {
    wire: "openai-compat",
    baseUrl: "",
    defaultModel: "",
    envKeys: ["LLM_API_KEY", "OPENAI_API_KEY"],
    verified: false,
  },
};

/**
 * Unified model specification table (matched by longest normalized substring).
 * Combines USD pricing per 1M tokens, context/output token limits, and thinking/protocol capabilities.
 *
 * Verification status:
 *   - Google Gemini section: VERIFIED on 2026-12-17 against official Google AI Studio / ai.google.dev docs.
 *     * Gemini 2.0 Flash / Flash-Lite were shut down in June 2026 and removed.
 *     * Gemini 2.5 Flash was deprecated on 2026-12-01 (auto-routed to gemini-3.5-flash-lite); kept as legacy entry only.
 *     * Gemini 3.x & 4.x use `thinkingLevel` (NOT `thinkingBudget`, which causes HTTP 400 on Gemini 4.x / 3.x).
 *     * Context cache read discount: 90% off on Gemini 2.5/3.x; 95% off (implicit) on Gemini 4.x.
 *     * All generated thinking tokens are billed at the output token rate and count toward `maxOutputTokens`.
 *   - DeepSeek section: VERIFIED on 2026-12-17 against https://api-docs.deepseek.com/quick_start/pricing/ & /guides/thinking_mode/.
 *     * Active models: `deepseek-flash` (DeepSeek-V4.1-Flash-1214) and `deepseek-v4-pro` (DeepSeek-V4-Pro-0813).
 *     * Context window: 1M tokens; Max output: 384K (393,216 tokens).
 *     * Thinking mode is ON by default (`reasoning_effort: high`); switch via `thinking: { type: "disabled" | "enabled" }` + `reasoning_effort`.
 *     * Peak vs Off-Peak pricing: off-peak is 50% of peak rates (peak = Mon–Fri 01:00–04:00 & 06:00–10:00 UTC, i.e. BJT 9-12 & 14-18).
 *   - OpenAI / Anthropic sections: UNVERIFIED placeholders (`verified: false`) — re-verify before use!
 *
 * Env overrides:
 *   - LLM_INPUT_PRICE_PER_M / LLM_OUTPUT_PRICE_PER_M / LLM_CACHED_INPUT_PRICE_PER_M
 *   - LLM_MAX_OUTPUT_TOKENS
 */
const MODEL_SPECS = [
  // =========================================================================
  // Google Gemini — VERIFIED 2026-12-17 (Google AI Studio / ai.google.dev)
  // =========================================================================
  {
    match: "gemini-3.5-flash-lite",
    verified: true,
    input: 0.3,
    cached: 0.03,
    output: 2.5,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["MINIMAL", "LOW", "MEDIUM", "HIGH"],
  },
  {
    match: "gemini-3.5-flash",
    verified: true,
    input: 1.5,
    cached: 0.15,
    output: 9.0,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["MINIMAL", "LOW", "MEDIUM", "HIGH"],
  },
  {
    // Note: Introductory promo ($0.75/$3.75) runs through 2026-12-31; using standard rate ($1.50/$7.50)
    // so budget circuit breaker never underestimates cost after 2027-01-01.
    match: "gemini-3.8-flash",
    verified: true,
    input: 1.5,
    cached: 0.075,
    output: 7.5,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["LOW", "MEDIUM", "HIGH"],
  },
  {
    match: "gemini-3.1-pro",
    verified: true,
    input: 2.0,
    cached: 0.2,
    output: 12.0,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 64000,
    thinkingMode: "level",
    supportedThinkingLevels: ["LOW", "MEDIUM", "HIGH"],
    longContextThreshold: 200_000,
    longContextPricing: { input: 4.0, cached: 0.4, output: 18.0 },
  },
  {
    // Gemini 4 family: unified 1M context window (input + thinking + output), 65,536 default sync output, implicit 95% cache discount
    match: "gemini-4-hydrogen",
    verified: true,
    input: 1.5,
    cached: 0.075,
    output: 7.5,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["LOW", "MEDIUM", "HIGH", "XHIGH"],
  },
  {
    match: "gemini-4-neon",
    verified: true,
    input: 3.0,
    cached: 0.15,
    output: 15.0,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["LOW", "MEDIUM", "HIGH", "XHIGH"],
  },
  {
    match: "gemini-4-carbon",
    verified: true,
    input: 4.0,
    cached: 0.2,
    output: 20.0,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "level",
    supportedThinkingLevels: ["LOW", "MEDIUM", "HIGH", "XHIGH"],
  },
  // Legacy Gemini 2.5 (deprecated / auto-routed; retained only for explicit legacy overrides)
  {
    match: "gemini-2.5-flash-lite",
    verified: true,
    deprecated: true,
    input: 0.1,
    cached: 0.01,
    output: 0.4,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "budget",
    minThinkingBudget: 0,
  },
  {
    match: "gemini-2.5-flash",
    verified: true,
    deprecated: true,
    input: 0.3,
    cached: 0.03,
    output: 2.5,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "budget",
    minThinkingBudget: 0,
  },
  {
    match: "gemini-2.5-pro",
    verified: true,
    deprecated: true,
    input: 1.25,
    cached: 0.125,
    output: 10.0,
    maxInputTokens: 1_048_576,
    maxOutputTokens: 65536,
    thinkingMode: "budget",
    minThinkingBudget: 128,
    longContextThreshold: 200_000,
    longContextPricing: { input: 2.5, cached: 0.25, output: 15.0 },
  },

  // =========================================================================
  // DeepSeek — VERIFIED 2026-12-17 (https://api-docs.deepseek.com/quick_start/pricing/)
  // Peak USD rates listed; off-peak (outside UTC Mon-Fri 01:00-04:00 & 06:00-10:00) is 0.5x.
  // =========================================================================
  {
    match: "deepseek-flash",
    verified: true,
    input: 0.3,
    cached: 0.006,
    output: 1.2,
    offPeakSchedule: "deepseek",
    offPeakMultiplier: 0.5,
    maxInputTokens: 1_000_000,
    maxOutputTokens: 393_216,
    thinkingMode: "deepseek",
  },
  {
    // Legacy alias accepted by DeepSeek API and served/billed identically to deepseek-flash (V4.1-Flash-1214)
    match: "deepseek-v4-flash",
    verified: true,
    deprecated: true,
    input: 0.3,
    cached: 0.006,
    output: 1.2,
    offPeakSchedule: "deepseek",
    offPeakMultiplier: 0.5,
    maxInputTokens: 1_000_000,
    maxOutputTokens: 393_216,
    thinkingMode: "deepseek",
  },
  {
    match: "deepseek-v4-pro",
    verified: true,
    input: 1.32,
    cached: 0.044,
    output: 3.96,
    offPeakSchedule: "deepseek",
    offPeakMultiplier: 0.5,
    maxInputTokens: 1_000_000,
    maxOutputTokens: 393_216,
    thinkingMode: "deepseek",
  },

  // =========================================================================
  // OpenAI — UNVERIFIED PLACEHOLDER (re-verify against official OpenAI API docs before use)
  // =========================================================================
  { match: "gpt-4.1-nano", verified: false, input: 0.1, cached: 0.025, output: 0.4, maxOutputTokens: 32768 },
  { match: "gpt-4.1-mini", verified: false, input: 0.4, cached: 0.1, output: 1.6, maxOutputTokens: 32768 },
  { match: "gpt-4.1", verified: false, input: 2.0, cached: 0.5, output: 8.0, maxOutputTokens: 32768 },
  { match: "gpt-4o-mini", verified: false, input: 0.15, cached: 0.075, output: 0.6, maxOutputTokens: 16384 },
  { match: "gpt-4o", verified: false, input: 2.5, cached: 1.25, output: 10.0, maxOutputTokens: 16384 },
  { match: "gpt-5-mini", verified: false, input: 0.25, cached: 0.025, output: 2.0, maxOutputTokens: 128000, reasoningModel: true },
  { match: "gpt-5", verified: false, input: 1.25, cached: 0.125, output: 10.0, maxOutputTokens: 128000, reasoningModel: true },
  { match: "o3-mini", verified: false, input: 1.1, cached: 0.55, output: 4.4, maxOutputTokens: 100000, reasoningModel: true },
  { match: "o4-mini", verified: false, input: 1.1, cached: 0.275, output: 4.4, maxOutputTokens: 100000, reasoningModel: true },

  // =========================================================================
  // Anthropic Claude — UNVERIFIED PLACEHOLDER (re-verify against official Anthropic API docs before use)
  // =========================================================================
  { match: "claude-haiku-4-5", verified: false, input: 1.0, cached: 0.1, cacheWrite: 1.25, output: 5.0, maxOutputTokens: 64000 },
  { match: "claude-3-5-haiku", verified: false, input: 0.8, cached: 0.08, cacheWrite: 1.0, output: 4.0, maxOutputTokens: 8192 },
  { match: "claude-sonnet-4", verified: false, input: 3.0, cached: 0.3, cacheWrite: 3.75, output: 15.0, maxOutputTokens: 64000 },
  { match: "claude-3-7-sonnet", verified: false, input: 3.0, cached: 0.3, cacheWrite: 3.75, output: 15.0, maxOutputTokens: 64000 },
  { match: "claude-3-5-sonnet", verified: false, input: 3.0, cached: 0.3, cacheWrite: 3.75, output: 15.0, maxOutputTokens: 8192 },
  { match: "claude-opus-4", verified: false, input: 15.0, cached: 1.5, cacheWrite: 18.75, output: 75.0, maxOutputTokens: 32000 },
];

const SORTED_MODEL_SPECS = [...MODEL_SPECS].sort((a, b) => b.match.length - a.match.length);

const FALLBACK_SPEC = {
  verified: false,
  deprecated: false,
  input: 1.0,
  cached: 0.25,
  cacheWrite: 1.0,
  output: 4.0,
  maxInputTokens: null,
  maxOutputTokens: null,
  thinkingMode: null,
  supportedThinkingLevels: null,
  minThinkingBudget: null,
  reasoningModel: false,
  longContextThreshold: 0,
  longContextPricing: null,
  offPeakSchedule: null,
  offPeakMultiplier: 1,
  estimated: true,
};

const warnedUnverifiedModels = new Set();

const RETRY_BACKOFF_MS = [5000, 15000, 30000, 60000];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readEnvKeyFromDotEnv(keyNames) {
  const wanted = new Set(keyNames);
  const found = new Map();
  for (const envPath of [path.join(CONTENT_ROOT, ".env"), path.join(REPO_ROOT, ".env")]) {
    if (!fs.existsSync(envPath)) continue;
    try {
      const content = fs.readFileSync(envPath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx === -1) continue;
        const key = line.slice(0, eqIdx).trim();
        if (!wanted.has(key) || found.has(key)) continue;
        let val = line.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (val) found.set(key, val.trim());
      }
    } catch {
      // Ignore unreadable local .env
    }
  }
  for (const key of keyNames) {
    if (found.has(key)) return found.get(key);
  }
  return "";
}

export function normalizeProvider(raw) {
  const p = String(raw || process.env.LLM_PROVIDER || "gemini").trim().toLowerCase();
  if (p === "google" || p === "google-ai") return "gemini";
  if (p === "claude") return "anthropic";
  if (p === "openai-compatible" || p === "compatible") return "openai-compat";
  if (Object.prototype.hasOwnProperty.call(PROVIDER_PRESETS, p)) return p;
  throw new Error(
    `Unsupported LLM provider "${raw}". Expected one of: ${Object.keys(PROVIDER_PRESETS).join(", ")}`
  );
}

export function resolveLLMConfig({ provider, model, baseUrl, apiKey } = {}) {
  const normProvider = normalizeProvider(provider);
  const preset = PROVIDER_PRESETS[normProvider];

  const resolvedModel =
    String(model || "").trim() ||
    String(process.env.LLM_MODEL || "").trim() ||
    (normProvider === "gemini" ? String(process.env.GEMINI_MODEL || "").trim() : "") ||
    preset.defaultModel;

  if (!resolvedModel) {
    throw new Error(`Missing model name for provider "${normProvider}". Pass --model or set LLM_MODEL.`);
  }

  const resolvedBaseUrl = (
    String(baseUrl || "").trim() ||
    String(process.env.LLM_BASE_URL || "").trim() ||
    preset.baseUrl
  ).replace(/\/+$/, "");

  if (!resolvedBaseUrl) {
    throw new Error(`Missing base URL for provider "${normProvider}". Pass --base-url or set LLM_BASE_URL.`);
  }

  let resolvedKey = String(apiKey || "").trim();
  if (!resolvedKey) {
    for (const k of preset.envKeys) {
      if (process.env[k]?.trim()) {
        resolvedKey = process.env[k].trim();
        break;
      }
    }
  }
  if (!resolvedKey) {
    resolvedKey = readEnvKeyFromDotEnv(preset.envKeys);
  }

  return {
    provider: normProvider,
    wire: preset.wire,
    model: resolvedModel,
    baseUrl: resolvedBaseUrl,
    apiKey: resolvedKey,
    envKeys: preset.envKeys,
  };
}

function normalizeModelName(model) {
  return String(model || "")
    .trim()
    .toLowerCase()
    .replace(/^[^/]+\//, ""); // Strip OpenRouter vendor prefix e.g. "google/gemini-2.5-flash"
}

export function resolveModelSpec(model, env = process.env) {
  const norm = normalizeModelName(model);
  const matched = SORTED_MODEL_SPECS.find((row) => norm.includes(row.match)) || null;

  const base = matched
    ? {
        verified: Boolean(matched.verified),
        deprecated: Boolean(matched.deprecated),
        input: matched.input,
        cached: matched.cached,
        cacheWrite: matched.cacheWrite ?? matched.input,
        output: matched.output,
        maxInputTokens: matched.maxInputTokens ?? null,
        maxOutputTokens: matched.maxOutputTokens ?? null,
        thinkingMode: matched.thinkingMode ?? null,
        supportedThinkingLevels: matched.supportedThinkingLevels ?? null,
        minThinkingBudget: matched.minThinkingBudget ?? null,
        reasoningModel: Boolean(matched.reasoningModel),
        longContextThreshold: matched.longContextThreshold || 0,
        longContextPricing: matched.longContextPricing || null,
        offPeakSchedule: matched.offPeakSchedule ?? null,
        offPeakMultiplier: matched.offPeakMultiplier ?? 1,
        estimated: !matched.verified,
      }
    : {
        ...FALLBACK_SPEC,
        // Future-proof unknown Gemini 3+/4+ models
        thinkingMode: /gemini-[34]/.test(norm) ? "level" : null,
        supportedThinkingLevels: /gemini-[34]/.test(norm) ? ["LOW", "MEDIUM", "HIGH"] : null,
        maxOutputTokens: /gemini-[34]/.test(norm) ? 65536 : null,
        reasoningModel: /^(?:o[134](?:-|$)|gpt-5)/.test(norm),
      };

  const envIn = Number(env.LLM_INPUT_PRICE_PER_M);
  const envOut = Number(env.LLM_OUTPUT_PRICE_PER_M);
  if (Number.isFinite(envIn) && envIn >= 0 && Number.isFinite(envOut) && envOut >= 0) {
    const envCached = Number(env.LLM_CACHED_INPUT_PRICE_PER_M);
    base.input = envIn;
    base.output = envOut;
    base.cached = Number.isFinite(envCached) && envCached >= 0 ? envCached : envIn * 0.1;
    base.cacheWrite = envIn;
    base.longContextThreshold = 0;
    base.longContextPricing = null;
    base.offPeakSchedule = null;
    base.offPeakMultiplier = 1;
    base.estimated = false;
  }

  const envMaxOut = Number(env.LLM_MAX_OUTPUT_TOKENS);
  if (Number.isFinite(envMaxOut) && envMaxOut > 0) {
    base.maxOutputTokens = Math.round(envMaxOut);
  }

  return base;
}

export function resolveModelPricing(model, env = process.env) {
  return resolveModelSpec(model, env);
}

/**
 * DeepSeek Peak Hours (official docs):
 *   Monday–Friday, 01:00–04:00 UTC and 06:00–10:00 UTC (BJT 09:00–12:00 & 14:00–18:00),
 *   excluding Chinese public holidays (not tracked locally; conservative peak assumed on weekdays).
 * All other times (evenings, nights, weekends) are Off-Peak (50% discount).
 */
export function isDeepSeekPeakUtc(now = new Date()) {
  const day = now.getUTCDay(); // 0 = Sun, 1..5 = Mon..Fri, 6 = Sat
  if (day === 0 || day === 6) return false;
  const hour = now.getUTCHours();
  return (hour >= 1 && hour < 4) || (hour >= 6 && hour < 10);
}

export function calculateCostUsd(model, usage, env = process.env, now = new Date()) {
  const spec = resolveModelSpec(model, env);
  const uncachedInput = Math.max(0, Number(usage?.uncachedInputTokens ?? 0));
  const cachedInput = Math.max(0, Number(usage?.cachedInputTokens ?? 0));
  const cacheWriteInput = Math.max(0, Number(usage?.cacheWriteInputTokens ?? 0));
  const output = Math.max(0, Number(usage?.outputTokens ?? 0));
  const thinking = Math.max(0, Number(usage?.thinkingTokens ?? 0));
  const totalPrompt = uncachedInput + cachedInput + cacheWriteInput;

  const isLongContext = Boolean(spec.longContextThreshold && spec.longContextPricing && totalPrompt > spec.longContextThreshold);
  const inRate = isLongContext ? spec.longContextPricing.input : spec.input;
  const cachedRate = isLongContext ? spec.longContextPricing.cached : spec.cached;
  const cacheWriteRate = isLongContext ? spec.longContextPricing.input : spec.cacheWrite ?? spec.input;
  const outRate = isLongContext ? spec.longContextPricing.output : spec.output;

  const timeMult =
    spec.offPeakSchedule === "deepseek" && !isDeepSeekPeakUtc(now) ? spec.offPeakMultiplier : 1;

  const cost =
    ((uncachedInput * inRate +
      cachedInput * cachedRate +
      cacheWriteInput * cacheWriteRate +
      (output + thinking) * outRate) /
      1_000_000) *
    timeMult;

  return {
    costUsd: Number.isFinite(cost) ? cost : 0,
    estimated: Boolean(spec.estimated),
    verified: Boolean(spec.verified),
    offPeak: timeMult < 1,
  };
}

export function clampMaxTokens(model, requested, env = process.env) {
  const req = Math.max(1, Math.round(Number(requested) || 16384));
  const spec = resolveModelSpec(model, env);
  return spec.maxOutputTokens ? Math.min(req, spec.maxOutputTokens) : req;
}

const THINKING_LEVEL_ORDER = ["MINIMAL", "LOW", "MEDIUM", "HIGH", "XHIGH"];

/**
 * Builds the exact Gemini `thinkingConfig` object for the target model generation:
 *   - Gemini 3.x / 4.x: `{ thinkingLevel: "MINIMAL" | "LOW" | "MEDIUM" | "HIGH" | "XHIGH" }`
 *     (clamped to the model's supported levels; NEVER sends `thinkingBudget` which throws HTTP 400).
 *   - Legacy Gemini 2.5: `{ thinkingBudget: <int> }` (clamped to >= `minThinkingBudget`).
 */
export function resolveGeminiThinkingConfig(model, { thinkingLevel = null, thinkingBudget = null } = {}, env = process.env) {
  const spec = resolveModelSpec(model, env);
  if (!spec.thinkingMode) return null;

  if (spec.thinkingMode === "level") {
    const supported = spec.supportedThinkingLevels || ["LOW", "MEDIUM", "HIGH"];
    let desired = "";
    if (thinkingLevel !== undefined && thinkingLevel !== null && String(thinkingLevel).trim()) {
      desired = String(thinkingLevel).trim().toUpperCase();
    } else if (thinkingBudget !== undefined && thinkingBudget !== null && thinkingBudget !== "") {
      const n = Number(thinkingBudget);
      if (Number.isFinite(n)) {
        if (n === 0) desired = "MINIMAL";
        else if (n > 0 && n <= 1024) desired = "LOW";
        else if (n > 1024 && n <= 4096) desired = "MEDIUM";
        else if (n > 4096) desired = "HIGH";
      }
    }
    if (!desired) return null;
    if (supported.includes(desired)) return { thinkingLevel: desired };

    // Clamp to nearest supported level (e.g. MINIMAL -> LOW on gemini-3.8-flash / gemini-4-*)
    const desiredIdx = THINKING_LEVEL_ORDER.indexOf(desired);
    if (desiredIdx === -1) return null;
    const minSupportedIdx = THINKING_LEVEL_ORDER.indexOf(supported[0]);
    const maxSupportedIdx = THINKING_LEVEL_ORDER.indexOf(supported[supported.length - 1]);
    if (desiredIdx < minSupportedIdx) return { thinkingLevel: supported[0] };
    if (desiredIdx > maxSupportedIdx) return { thinkingLevel: supported[supported.length - 1] };
    return { thinkingLevel: supported[0] };
  }

  if (spec.thinkingMode === "budget") {
    const minBudget = spec.minThinkingBudget ?? 0;
    if (thinkingBudget !== undefined && thinkingBudget !== null && thinkingBudget !== "") {
      const n = Number(thinkingBudget);
      if (Number.isFinite(n) && n >= 0) {
        return { thinkingBudget: Math.max(minBudget, Math.round(n)) };
      }
      if (n === -1) return { thinkingBudget: -1 };
    }
    if (thinkingLevel !== undefined && thinkingLevel !== null && String(thinkingLevel).trim()) {
      const lvl = String(thinkingLevel).trim().toUpperCase();
      const map = { MINIMAL: 0, LOW: 512, MEDIUM: 2048, HIGH: 8192, XHIGH: 16384 };
      if (Object.prototype.hasOwnProperty.call(map, lvl)) {
        return { thinkingBudget: Math.max(minBudget, map[lvl]) };
      }
    }
  }
  return null;
}

/**
 * Builds DeepSeek OpenAI-format thinking parameters (`thinking` + `reasoning_effort`).
 * DeepSeek V4.1 Flash / V4 Pro enable thinking (`high`) by default; we explicitly map:
 *   - MINIMAL / NONE / DISABLED -> `{ thinking: { type: "disabled" } }`
 *   - LOW                       -> `{ thinking: { type: "enabled" }, reasoning_effort: "low" }`
 *   - MEDIUM / HIGH             -> `{ thinking: { type: "enabled" }, reasoning_effort: "high" }`
 *   - XHIGH / MAX               -> `{ thinking: { type: "enabled" }, reasoning_effort: "max" }`
 */
export function resolveDeepSeekThinkingParams(model, { thinkingLevel = null } = {}, env = process.env) {
  const spec = resolveModelSpec(model, env);
  if (spec.thinkingMode !== "deepseek") return null;
  if (thinkingLevel === undefined || thinkingLevel === null || !String(thinkingLevel).trim()) return null;

  const lvl = String(thinkingLevel).trim().toUpperCase();
  if (lvl === "MINIMAL" || lvl === "NONE" || lvl === "DISABLED" || lvl === "OFF") {
    return { thinking: { type: "disabled" } };
  }
  if (lvl === "LOW") {
    return { thinking: { type: "enabled" }, reasoning_effort: "low" };
  }
  if (lvl === "MEDIUM" || lvl === "HIGH") {
    return { thinking: { type: "enabled" }, reasoning_effort: "high" };
  }
  if (lvl === "XHIGH" || lvl === "MAX") {
    return { thinking: { type: "enabled" }, reasoning_effort: "max" };
  }
  return null;
}

export function normalizeThinkingBudget(model, thinkingBudget, env = process.env) {
  const cfg = resolveGeminiThinkingConfig(model, { thinkingBudget }, env);
  return cfg && typeof cfg.thinkingBudget === "number" ? cfg.thinkingBudget : null;
}

export function formatUsd(amount) {
  const n = Number(amount) || 0;
  if (n === 0) return "$0.0000";
  if (n < 0.01) return `$${n.toFixed(4)}`;
  if (n < 1) return `$${n.toFixed(3)}`;
  return `$${n.toFixed(2)}`;
}

export function extractJsonPayload(text) {
  const raw = String(text || "").trim();
  if (!raw) return null;

  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    const direct = JSON.parse(cleaned);
    if (direct && typeof direct === "object") return direct;
  } catch {
    // Fall through to balanced brace scan
  }

  let depth = 0;
  let start = -1;
  let inString = false;
  let escaped = false;
  let lastValid = null;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0 && start !== -1) {
        const candidate = cleaned.slice(start, i + 1);
        try {
          const parsed = JSON.parse(candidate);
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            lastValid = parsed;
          }
        } catch {
          // Keep scanning
        }
        start = -1;
      }
    }
  }
  return lastValid;
}

function parseRetryAfterMs(headerVal) {
  if (!headerVal) return 0;
  const sec = Number(headerVal);
  if (Number.isFinite(sec) && sec > 0) return Math.min(sec * 1000, 120000);
  const dateMs = Date.parse(headerVal);
  if (!Number.isNaN(dateMs)) {
    const delta = dateMs - Date.now();
    if (delta > 0) return Math.min(delta, 120000);
  }
  return 0;
}

function isRetryableStatus(status) {
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504 || status === 529;
}

async function callGeminiWire(cfg, opts, fetchImpl) {
  const url = `${cfg.baseUrl}/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent`;
  const generationConfig = {
    temperature: opts.temperature ?? 0.1,
    maxOutputTokens: clampMaxTokens(cfg.model, opts.maxTokens ?? 16384),
  };
  if (opts.jsonMode) {
    generationConfig.responseMimeType = "application/json";
  }
  const thinkingConfig = resolveGeminiThinkingConfig(cfg.model, {
    thinkingLevel: opts.thinkingLevel,
    thinkingBudget: opts.thinkingBudget,
  });
  if (thinkingConfig) {
    generationConfig.thinkingConfig = thinkingConfig;
  }

  const body = {
    contents: [{ role: "user", parts: [{ text: opts.userPrompt }] }],
    generationConfig,
  };
  if (opts.systemPrompt) {
    body.systemInstruction = { parts: [{ text: opts.systemPrompt }] };
  }

  const res = await fetchImpl(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": cfg.apiKey,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(opts.timeoutMs ?? 180000),
  });

  const textBody = await res.text();
  if (!res.ok) {
    const err = new Error(`Gemini API HTTP ${res.status}: ${textBody.slice(0, 300)}`);
    err.status = res.status;
    err.retryAfterMs = parseRetryAfterMs(res.headers?.get?.("retry-after"));
    throw err;
  }

  const data = JSON.parse(textBody);
  const candidate = data?.candidates?.[0];
  const finishReason = candidate?.finishReason || "";
  if (data?.promptFeedback?.blockReason) {
    const err = new Error(`Gemini policy/safety block: ${data.promptFeedback.blockReason}`);
    err.status = 400;
    err.isPolicy = true;
    throw err;
  }
  if (/SAFETY|RECITATION|PROHIBITED|BLOCKLIST/i.test(finishReason)) {
    const err = new Error(`Gemini stopped with finishReason=${finishReason}`);
    err.status = 400;
    err.isPolicy = true;
    throw err;
  }

  const parts = candidate?.content?.parts || [];
  // Filter out Gemini thought parts (`part.thought === true`)
  const text = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");

  if (!text.trim()) {
    const err = new Error(`Gemini returned empty text (finishReason=${finishReason || "unknown"})`);
    err.status = 502;
    throw err;
  }

  const um = data?.usageMetadata || {};
  const promptTotal = Number(um.promptTokenCount) || 0;
  const cached = Number(um.cachedContentTokenCount) || 0;
  const uncached = Math.max(0, promptTotal - cached);
  const output = Number(um.candidatesTokenCount) || 0;
  const thinking = Number(um.thoughtsTokenCount) || 0;

  return {
    text,
    finishReason,
    usage: {
      inputTokens: promptTotal,
      uncachedInputTokens: uncached,
      cachedInputTokens: cached,
      cacheWriteInputTokens: 0,
      outputTokens: output,
      thinkingTokens: thinking,
    },
  };
}

async function callOpenAICompatWire(cfg, opts, fetchImpl) {
  const url = `${cfg.baseUrl}/chat/completions`;
  const messages = [];
  if (opts.systemPrompt) {
    messages.push({ role: "system", content: opts.systemPrompt });
  }
  messages.push({ role: "user", content: opts.userPrompt });

  const maxTokens = clampMaxTokens(cfg.model, opts.maxTokens ?? 16384);
  const { reasoningModel } = resolveModelSpec(cfg.model);
  const deepSeekThinking = resolveDeepSeekThinkingParams(cfg.model, { thinkingLevel: opts.thinkingLevel });
  const body = {
    model: cfg.model,
    messages,
    ...(reasoningModel
      ? { max_completion_tokens: maxTokens }
      : { temperature: opts.temperature ?? 0.1, max_tokens: maxTokens }),
    ...(deepSeekThinking || {}),
  };
  if (opts.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${cfg.apiKey}`,
  };
  if (cfg.provider === "openrouter") {
    headers["HTTP-Referer"] = "https://zdoc.app";
    headers["X-Title"] = "zdoc.app";
  }

  const res = await fetchImpl(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(opts.timeoutMs ?? 180000),
  });

  const textBody = await res.text();
  if (!res.ok) {
    const err = new Error(`${cfg.provider} API HTTP ${res.status}: ${textBody.slice(0, 300)}`);
    err.status = res.status;
    err.retryAfterMs = parseRetryAfterMs(res.headers?.get?.("retry-after"));
    throw err;
  }

  const data = JSON.parse(textBody);
  const choice = data?.choices?.[0];
  const finishReason = choice?.finish_reason || "";
  if (finishReason === "content_filter") {
    const err = new Error(`${cfg.provider} policy/content_filter block`);
    err.status = 400;
    err.isPolicy = true;
    throw err;
  }

  const content = choice?.message?.content;
  const text =
    typeof content === "string"
      ? content
      : Array.isArray(content)
        ? content.map((c) => (typeof c === "string" ? c : c?.text || "")).join("")
        : "";

  if (!text.trim()) {
    const err = new Error(`${cfg.provider} returned empty text (finish_reason=${finishReason || "unknown"})`);
    err.status = 502;
    throw err;
  }

  const u = data?.usage || {};
  const promptTotal = Number(u.prompt_tokens) || 0;
  // DeepSeek exposes prompt_cache_hit_tokens; OpenAI/OpenRouter expose prompt_tokens_details.cached_tokens
  const cached =
    Number(u.prompt_cache_hit_tokens) ||
    Number(u.prompt_tokens_details?.cached_tokens) ||
    0;
  const uncached = Math.max(0, promptTotal - cached);
  const completionTotal = Number(u.completion_tokens) || 0;
  const reasoning = Number(u.completion_tokens_details?.reasoning_tokens) || 0;
  const output = Math.max(0, completionTotal - reasoning);

  return {
    text,
    finishReason,
    usage: {
      inputTokens: promptTotal,
      uncachedInputTokens: uncached,
      cachedInputTokens: cached,
      cacheWriteInputTokens: 0,
      outputTokens: output,
      thinkingTokens: reasoning,
    },
  };
}

async function callAnthropicWire(cfg, opts, fetchImpl) {
  const url = `${cfg.baseUrl}/v1/messages`;
  const userText = opts.jsonMode
    ? `${opts.userPrompt}\n\nIMPORTANT: Reply with ONLY a single valid raw JSON object (no markdown fences, no commentary).`
    : opts.userPrompt;

  const body = {
    model: cfg.model,
    max_tokens: clampMaxTokens(cfg.model, opts.maxTokens ?? 16384),
    temperature: opts.temperature ?? 0.1,
    messages: [{ role: "user", content: userText }],
  };
  if (opts.systemPrompt) {
    body.system = [
      {
        type: "text",
        text: opts.systemPrompt,
        cache_control: { type: "ephemeral" },
      },
    ];
  }

  const res = await fetchImpl(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": cfg.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(opts.timeoutMs ?? 180000),
  });

  const textBody = await res.text();
  if (!res.ok) {
    const err = new Error(`Anthropic API HTTP ${res.status}: ${textBody.slice(0, 300)}`);
    err.status = res.status;
    err.retryAfterMs = parseRetryAfterMs(res.headers?.get?.("retry-after"));
    throw err;
  }

  const data = JSON.parse(textBody);
  const finishReason = data?.stop_reason || "";
  const blocks = Array.isArray(data?.content) ? data.content : [];
  const text = blocks
    .filter((b) => b?.type === "text" && typeof b.text === "string")
    .map((b) => b.text)
    .join("");

  if (!text.trim()) {
    const err = new Error(`Anthropic returned empty text (stop_reason=${finishReason || "unknown"})`);
    err.status = 502;
    throw err;
  }

  const u = data?.usage || {};
  const uncached = Number(u.input_tokens) || 0;
  const cached = Number(u.cache_read_input_tokens) || 0;
  const cacheWrite = Number(u.cache_creation_input_tokens) || 0;
  const output = Number(u.output_tokens) || 0;

  return {
    text,
    finishReason,
    usage: {
      inputTokens: uncached + cached + cacheWrite,
      uncachedInputTokens: uncached,
      cachedInputTokens: cached,
      cacheWriteInputTokens: cacheWrite,
      outputTokens: output,
      thinkingTokens: 0,
    },
  };
}

export async function callLLM({
  provider,
  model,
  baseUrl,
  apiKey,
  systemPrompt = "",
  userPrompt,
  jsonMode = false,
  maxTokens = 16384,
  temperature = 0.1,
  thinkingLevel = null,
  thinkingBudget = null,
  timeoutMs = 180000,
  maxRetries = RETRY_BACKOFF_MS.length,
  fetchImpl = globalThis.fetch,
  sleepFn = sleep,
  label = "llm",
  costTracker = null,
  costGroup = "",
} = {}) {
  if (!userPrompt || !String(userPrompt).trim()) {
    throw new Error("callLLM requires a non-empty userPrompt");
  }

  const cfg = resolveLLMConfig({ provider, model, baseUrl, apiKey });
  if (!cfg.apiKey) {
    throw new Error(
      `Missing API key for provider "${cfg.provider}". Set one of: ${cfg.envKeys.join(", ")}.`
    );
  }

  const spec = resolveModelSpec(cfg.model);
  const warnKey = `${cfg.provider}/${cfg.model}`;
  if (!spec.verified && !warnedUnverifiedModels.has(warnKey)) {
    warnedUnverifiedModels.add(warnKey);
    console.warn(
      `[llm-client] WARNING: Model spec for "${warnKey}" is UNVERIFIED placeholder config (pricing/limits not yet verified against official vendor docs). Re-verify before production use.`
    );
  }

  const wireFn =
    cfg.wire === "gemini"
      ? callGeminiWire
      : cfg.wire === "anthropic"
        ? callAnthropicWire
        : callOpenAICompatWire;

  const startMs = Date.now();
  let lastErr = null;
  const attempts = Math.max(0, maxRetries) + 1;

  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const raw = await wireFn(
        cfg,
        { systemPrompt, userPrompt, jsonMode, maxTokens, temperature, thinkingLevel, thinkingBudget, timeoutMs },
        fetchImpl
      );
      const { costUsd, estimated } = calculateCostUsd(cfg.model, raw.usage);
      const result = {
        text: raw.text,
        finishReason: raw.finishReason,
        provider: cfg.provider,
        model: cfg.model,
        usage: raw.usage,
        costUsd,
        pricingEstimated: estimated,
        elapsedMs: Date.now() - startMs,
      };
      if (costTracker) {
        costTracker.record(costGroup || label, result);
      }
      return result;
    } catch (err) {
      lastErr = err;
      const retryable =
        !err.isPolicy &&
        (isRetryableStatus(err.status) ||
          err.name === "TimeoutError" ||
          err.name === "AbortError" ||
          !err.status);

      if (!retryable || attempt >= attempts - 1) {
        throw err;
      }

      const baseWait = RETRY_BACKOFF_MS[Math.min(attempt, RETRY_BACKOFF_MS.length - 1)];
      const waitMs = Math.max(baseWait, err.retryAfterMs || 0) + Math.floor(Math.random() * 1500);
      console.warn(
        `[llm-client] [${label}] ${cfg.provider}/${cfg.model} failed (${err.status || err.name}): ${err.message.slice(0, 140)}; retrying in ${(waitMs / 1000).toFixed(1)}s (${attempt + 1}/${attempts - 1})...`
      );
      await sleepFn(waitMs);
    }
  }
  throw lastErr;
}

export class CostTracker {
  constructor({ maxCostUsd = Infinity } = {}) {
    this.maxCostUsd = Number.isFinite(maxCostUsd) && maxCostUsd > 0 ? maxCostUsd : Infinity;
    this.totalCalls = 0;
    this.totalCostUsd = 0;
    this.inputTokens = 0;
    this.cachedInputTokens = 0;
    this.outputTokens = 0;
    this.thinkingTokens = 0;
    this.pricingEstimated = false;
    this.byGroup = new Map();
  }

  record(group, result) {
    const key = String(group || "default");
    const u = result?.usage || {};
    const cost = Number(result?.costUsd) || 0;

    this.totalCalls++;
    this.totalCostUsd += cost;
    this.inputTokens += Number(u.inputTokens) || 0;
    this.cachedInputTokens += Number(u.cachedInputTokens) || 0;
    this.outputTokens += Number(u.outputTokens) || 0;
    this.thinkingTokens += Number(u.thinkingTokens) || 0;
    if (result?.pricingEstimated) this.pricingEstimated = true;

    if (!this.byGroup.has(key)) {
      this.byGroup.set(key, {
        group: key,
        calls: 0,
        costUsd: 0,
        inputTokens: 0,
        cachedInputTokens: 0,
        outputTokens: 0,
        thinkingTokens: 0,
      });
    }
    const g = this.byGroup.get(key);
    g.calls++;
    g.costUsd += cost;
    g.inputTokens += Number(u.inputTokens) || 0;
    g.cachedInputTokens += Number(u.cachedInputTokens) || 0;
    g.outputTokens += Number(u.outputTokens) || 0;
    g.thinkingTokens += Number(u.thinkingTokens) || 0;
  }

  isBudgetExceeded() {
    return this.totalCostUsd >= this.maxCostUsd;
  }

  getGroup(group) {
    return this.byGroup.get(String(group || "default")) || null;
  }

  toSummary() {
    return {
      max_cost_usd: Number.isFinite(this.maxCostUsd) ? this.maxCostUsd : null,
      total_calls: this.totalCalls,
      total_cost_usd: Number(this.totalCostUsd.toFixed(6)),
      input_tokens: this.inputTokens,
      cached_input_tokens: this.cachedInputTokens,
      output_tokens: this.outputTokens,
      thinking_tokens: this.thinkingTokens,
      pricing_estimated: this.pricingEstimated,
      groups: [...this.byGroup.values()].map((g) => ({
        ...g,
        costUsd: Number(g.costUsd.toFixed(6)),
      })),
    };
  }
}
