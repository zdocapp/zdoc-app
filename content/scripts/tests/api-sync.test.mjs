import assert from "node:assert/strict";
import test from "node:test";
import {
  CostTracker,
  calculateCostUsd,
  callLLM,
  clampMaxTokens,
  extractJsonPayload,
  isDeepSeekPeakUtc,
  normalizeProvider,
  normalizeThinkingBudget,
  resolveDeepSeekThinkingParams,
  resolveGeminiThinkingConfig,
  resolveLLMConfig,
  resolveModelSpec,
} from "../lib/llm-client.mjs";
import { applyTrendingTranslations } from "../sync-trending.mjs";
import {
  applySurgicalEdits,
  buildWindowedTranslationSnippets,
  classifyRepoForApiSync,
  evaluateIncrementalGuard,
  extractDescriptionTranslations,
  isWhitespaceOnlyDiff,
  measureDiffContent,
  parseUnifiedDiffHunks,
  stripAccidentalOuterFence,
} from "../daily-api-sync.mjs";

test("normalizeProvider & resolveLLMConfig presets", () => {
  assert.equal(normalizeProvider("google"), "gemini");
  assert.equal(normalizeProvider("Claude"), "anthropic");
  assert.equal(normalizeProvider("deepseek"), "deepseek");

  const ds = resolveLLMConfig({ provider: "deepseek", apiKey: "test-key" });
  assert.equal(ds.wire, "openai-compat");
  assert.equal(ds.baseUrl, "https://api.deepseek.com");
  assert.equal(ds.model, "deepseek-flash");

  const gem = resolveLLMConfig({ provider: "gemini", apiKey: "test-key" });
  assert.equal(gem.wire, "gemini");
  assert.equal(gem.model, "gemini-3.5-flash-lite");

  const ant = resolveLLMConfig({ provider: "anthropic", apiKey: "test-key" });
  assert.equal(ant.wire, "anthropic");
  assert.equal(ant.model, "claude-sonnet-4-5");

  // Google & DeepSeek models are verified; OpenAI & Anthropic placeholders remain explicitly unverified
  assert.equal(resolveModelSpec("gemini-3.5-flash-lite").verified, true);
  assert.equal(resolveModelSpec("gemini-4-hydrogen").verified, true);
  assert.equal(resolveModelSpec("deepseek-flash").verified, true);
  assert.equal(resolveModelSpec("deepseek-v4-pro").verified, true);
  assert.equal(resolveModelSpec("gpt-4.1-mini").verified, false);
  assert.equal(resolveModelSpec("claude-sonnet-4-5").verified, false);
});

test("resolveGeminiThinkingConfig handles Gemini 3/4 thinkingLevel and legacy 2.5 thinkingBudget", () => {
  // Gemini 3.5 Flash-Lite supports MINIMAL/LOW/MEDIUM/HIGH via thinkingLevel (never thinkingBudget)
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-3.5-flash-lite", { thinkingLevel: "MINIMAL" }), {
    thinkingLevel: "MINIMAL",
  });
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-3.5-flash-lite", { thinkingBudget: 0 }), {
    thinkingLevel: "MINIMAL",
  });

  // Gemini 3.8 Flash and Gemini 4 clamp MINIMAL -> LOW (never sends unsupported MINIMAL)
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-3.8-flash", { thinkingLevel: "MINIMAL" }), {
    thinkingLevel: "LOW",
  });
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-4-hydrogen", { thinkingLevel: "MINIMAL" }), {
    thinkingLevel: "LOW",
  });
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-4-carbon", { thinkingLevel: "XHIGH" }), {
    thinkingLevel: "XHIGH",
  });

  // Legacy Gemini 2.5 uses thinkingBudget (Pro clamped >= 128)
  assert.equal(normalizeThinkingBudget("gemini-2.5-flash", 0), 0);
  assert.equal(normalizeThinkingBudget("gemini-2.5-pro", 0), 128);
  assert.equal(normalizeThinkingBudget("gemini-2.5-pro", 512), 512);
  assert.deepEqual(resolveGeminiThinkingConfig("gemini-2.5-pro", { thinkingLevel: "MINIMAL" }), {
    thinkingBudget: 128,
  });
  assert.equal(normalizeThinkingBudget("deepseek-chat", 0), null);
});

test("calculateCostUsd accounts for verified 90%/95% cache discounts, thinking tokens, and >200K tiers", () => {
  // Verified Gemini 3.5 Flash-Lite: input 0.30, cached 0.03 (90% off), output 2.50 (thinking billed as output)
  const g35 = calculateCostUsd("gemini-3.5-flash-lite", {
    uncachedInputTokens: 1_000_000,
    cachedInputTokens: 1_000_000,
    outputTokens: 500_000,
    thinkingTokens: 500_000,
  });
  assert.equal(g35.verified, true);
  assert.equal(g35.estimated, false);
  assert.ok(Math.abs(g35.costUsd - (0.3 + 0.03 + 2.5)) < 1e-6);

  // Verified Gemini 4 Hydrogen: input 1.50, cached 0.075 (95% off), output 7.50
  const g4 = calculateCostUsd("gemini-4-hydrogen", {
    uncachedInputTokens: 1_000_000,
    cachedInputTokens: 1_000_000,
    outputTokens: 1_000_000,
  });
  assert.equal(g4.verified, true);
  assert.ok(Math.abs(g4.costUsd - (1.5 + 0.075 + 7.5)) < 1e-6);

  // Verified Gemini 2.5 Pro >200K tier: input 2.50, cached 0.25, output 15.00
  const g25p = calculateCostUsd("gemini-2.5-pro", {
    uncachedInputTokens: 250_000,
    cachedInputTokens: 0,
    outputTokens: 100_000,
  });
  assert.ok(Math.abs(g25p.costUsd - (0.25 * 2.5 + 0.1 * 15.0)) < 1e-6);

  // Verified DeepSeek Flash Peak vs Off-Peak (50% discount) pricing
  const peakTime = new Date("2026-12-17T02:30:00Z"); // Thursday 10:30 BJT (Peak)
  const offPeakTime = new Date("2026-12-17T16:23:00Z"); // Friday 00:23 BJT (Off-Peak)
  assert.equal(isDeepSeekPeakUtc(peakTime), true);
  assert.equal(isDeepSeekPeakUtc(offPeakTime), false);

  const dsPeak = calculateCostUsd(
    "deepseek-flash",
    { uncachedInputTokens: 1_000_000, cachedInputTokens: 1_000_000, outputTokens: 1_000_000 },
    process.env,
    peakTime
  );
  assert.equal(dsPeak.verified, true);
  assert.equal(dsPeak.estimated, false);
  assert.equal(dsPeak.offPeak, false);
  assert.ok(Math.abs(dsPeak.costUsd - (0.3 + 0.006 + 1.2)) < 1e-6);

  const dsOffPeak = calculateCostUsd(
    "deepseek-flash",
    { uncachedInputTokens: 1_000_000, cachedInputTokens: 1_000_000, outputTokens: 1_000_000 },
    process.env,
    offPeakTime
  );
  assert.equal(dsOffPeak.offPeak, true);
  assert.ok(Math.abs(dsOffPeak.costUsd - (0.15 + 0.003 + 0.6)) < 1e-6);

  // Unverified OpenAI placeholder flags estimated=true & verified=false
  const oai = calculateCostUsd("gpt-4.1-mini", {
    uncachedInputTokens: 1_000_000,
    cachedInputTokens: 0,
    outputTokens: 1_000_000,
  });
  assert.equal(oai.verified, false);
  assert.equal(oai.estimated, true);

  // Custom env override
  const custom = calculateCostUsd(
    "my-custom-model",
    { uncachedInputTokens: 1_000_000, outputTokens: 1_000_000 },
    { LLM_INPUT_PRICE_PER_M: "0.5", LLM_OUTPUT_PRICE_PER_M: "2.0" }
  );
  assert.equal(custom.estimated, false);
  assert.ok(Math.abs(custom.costUsd - 2.5) < 1e-6);
});

test("callLLM works across Gemini (thinkingLevel), DeepSeek (openai-compat), and Anthropic wires + retries 429", async () => {
  // 1. Gemini 3.5 Flash-Lite wire with 1x 429 retry + thinkingLevel + thought part filtering
  let geminiCalls = 0;
  const tracker = new CostTracker({ maxCostUsd: 0.5 });
  const gemRes = await callLLM({
    provider: "gemini",
    model: "gemini-3.5-flash-lite",
    apiKey: "fake-gem-key",
    systemPrompt: "sys",
    userPrompt: "hello",
    jsonMode: true,
    thinkingLevel: "MINIMAL",
    costTracker: tracker,
    costGroup: "org/repo",
    sleepFn: async () => {},
    fetchImpl: async (url, init) => {
      geminiCalls++;
      assert.ok(url.includes("/v1beta/models/gemini-3.5-flash-lite:generateContent"));
      const body = JSON.parse(init.body);
      assert.equal(body.generationConfig.responseMimeType, "application/json");
      assert.deepEqual(body.generationConfig.thinkingConfig, { thinkingLevel: "MINIMAL" });
      if (geminiCalls === 1) {
        return { ok: false, status: 429, headers: new Headers(), text: async () => "rate limit" };
      }
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () =>
          JSON.stringify({
            candidates: [
              {
                finishReason: "STOP",
                content: {
                  parts: [
                    { thought: true, text: "internal reasoning" },
                    { text: '{"mode":"noop","edits":[]}' },
                  ],
                },
              },
            ],
            usageMetadata: {
              promptTokenCount: 1000,
              cachedContentTokenCount: 200,
              candidatesTokenCount: 50,
              thoughtsTokenCount: 10,
            },
          }),
      };
    },
  });
  assert.equal(geminiCalls, 2);
  assert.deepEqual(extractJsonPayload(gemRes.text), { mode: "noop", edits: [] });
  assert.equal(gemRes.usage.cachedInputTokens, 200);
  assert.equal(gemRes.usage.thinkingTokens, 10);
  assert.equal(tracker.totalCalls, 1);

  // 2. DeepSeek V4.1 Flash wire (openai-compat + explicit thinking disabled on MINIMAL)
  const dsRes = await callLLM({
    provider: "deepseek",
    apiKey: "fake-ds-key",
    systemPrompt: "sys",
    userPrompt: "translate",
    jsonMode: true,
    thinkingLevel: "MINIMAL",
    fetchImpl: async (url, init) => {
      assert.equal(url, "https://api.deepseek.com/chat/completions");
      const body = JSON.parse(init.body);
      assert.equal(body.model, "deepseek-flash");
      assert.equal(body.response_format.type, "json_object");
      assert.deepEqual(body.thinking, { type: "disabled" });
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () =>
          JSON.stringify({
            choices: [{ finish_reason: "stop", message: { content: '{"ok":true}' } }],
            usage: { prompt_tokens: 1000, prompt_cache_hit_tokens: 600, completion_tokens: 100 },
          }),
      };
    },
  });
  assert.equal(dsRes.usage.cachedInputTokens, 600);
  assert.equal(dsRes.usage.uncachedInputTokens, 400);
  assert.deepEqual(resolveDeepSeekThinkingParams("deepseek-flash", { thinkingLevel: "LOW" }), {
    thinking: { type: "enabled" },
    reasoning_effort: "low",
  });

  // 3. Anthropic wire (ephemeral cache_control)
  const antRes = await callLLM({
    provider: "anthropic",
    apiKey: "fake-ant-key",
    systemPrompt: "rules",
    userPrompt: "patch",
    jsonMode: true,
    fetchImpl: async (url, init) => {
      assert.equal(url, "https://api.anthropic.com/v1/messages");
      const body = JSON.parse(init.body);
      assert.equal(body.system[0].cache_control.type, "ephemeral");
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () =>
          JSON.stringify({
            stop_reason: "end_turn",
            content: [{ type: "text", text: '```json\n{"mode":"noop","edits":[]}\n```' }],
            usage: { input_tokens: 300, cache_read_input_tokens: 700, cache_creation_input_tokens: 0, output_tokens: 40 },
          }),
      };
    },
  });
  assert.equal(antRes.usage.cachedInputTokens, 700);
  assert.deepEqual(extractJsonPayload(antRes.text), { mode: "noop", edits: [] });
});

test("applySurgicalEdits handles unique replacements, rejects ambiguous/missing anchors, preserves CRLF", () => {
  const original = "# 标题\n\n第一段旧内容。\n\n第二段保留。\n";
  const okRes = applySurgicalEdits(original, [
    { old_text: "第一段旧内容。", new_text: "第一段新内容。" },
  ]);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.applied, 1);
  assert.equal(okRes.content, "# 标题\n\n第一段新内容。\n\n第二段保留。\n");

  const missRes = applySurgicalEdits(original, [{ old_text: "不存在的文本", new_text: "x" }]);
  assert.equal(missRes.ok, false);

  const dupRes = applySurgicalEdits("foo\nbar\nfoo\n", [{ old_text: "foo", new_text: "baz" }]);
  assert.equal(dupRes.ok, false);
  assert.match(dupRes.reason, /ambiguous/);

  const crlfRes = applySurgicalEdits("a\r\nb\r\n", [{ old_text: "b", new_text: "c" }]);
  assert.equal(crlfRes.ok, true);
  assert.equal(crlfRes.content, "a\r\nc\r\n");
});

test("stripAccidentalOuterFence strips outer markdown wrapper safely", () => {
  const wrapped = "```markdown\n# Hello\n\n```js\nconsole.log(1)\n```\n```";
  assert.equal(stripAccidentalOuterFence(wrapped, "# Hello\n"), "# Hello\n\n```js\nconsole.log(1)\n```\n");

  const normal = "# Hello\n\n```js\nconsole.log(1)\n```";
  assert.equal(stripAccidentalOuterFence(normal, "# Hello\n"), "# Hello\n\n```js\nconsole.log(1)\n```\n");
});

test("classifyRepoForApiSync & evaluateIncrementalGuard enforce cloud scope boundaries", () => {
  assert.equal(classifyRepoForApiSync({ status: "NEW" }).action, "defer_local");
  assert.equal(classifyRepoForApiSync({ status: "INCOMPLETE", missing_langs: ["zh"] }).action, "defer_local");
  assert.equal(classifyRepoForApiSync({ status: "OUTDATED", missing_langs: ["ja"] }).action, "defer_local");
  assert.equal(classifyRepoForApiSync({ status: "OUTDATED", missing_langs: [] }).action, "incremental");
  assert.equal(classifyRepoForApiSync({ status: "RENAMED" }).action, "rename");

  const diffInfo = measureDiffContent("--- a\n+++ b\n@@ -1,2 +1,2 @@\n-old\n+new\n", "line1\nline2\nline3\nline4\n");
  assert.equal(
    evaluateIncrementalGuard({ sourceBytes: 20_000, diffInfo, maxBytes: 51_200, maxDiffBytes: 16_384 }).allowed,
    true
  );
  assert.equal(
    evaluateIncrementalGuard({ sourceBytes: 80_000, diffInfo, maxBytes: 51_200, maxDiffBytes: 16_384 }).allowed,
    false
  );
});

test("applyTrendingTranslations merges only descriptions without altering repo metadata", () => {
  const repos = [
    { rank: 1, owner: "acme", repo: "tool", stars: 1234, description: "Fast CLI tool", descriptions: { en: "Fast CLI tool" } },
  ];
  const count = applyTrendingTranslations(repos, {
    "acme/tool": {
      de: "Schnelles CLI-Tool",
      en: "Fast CLI tool",
      es: "Herramienta CLI rápida",
      fr: "Outil CLI rapide",
      ja: "高速な CLI ツール",
      ko: "빠른 CLI 도구",
      pt: "Ferramenta CLI rápida",
      ru: "Быстрый CLI-инструмент",
      zh: "快速的 CLI 工具",
    },
  });
  assert.equal(count, 1);
  assert.equal(repos[0].stars, 1234);
  assert.equal(repos[0].descriptions.zh, "快速的 CLI 工具");
  assert.equal(Object.keys(repos[0].descriptions).length, 9);
});

test("clampMaxTokens respects per-model ceilings and OpenAI reasoning wire uses max_completion_tokens", async () => {
  assert.equal(clampMaxTokens("deepseek-flash", 24576), 24576);
  assert.equal(clampMaxTokens("deepseek-flash", 500000), 393216);
  assert.equal(clampMaxTokens("gpt-4o", 24576), 16384);
  assert.equal(clampMaxTokens("gpt-4.1-mini", 24576), 24576);
  assert.equal(clampMaxTokens("claude-3-5-sonnet-20241022", 24576), 8192);
  assert.equal(clampMaxTokens("claude-sonnet-4-5", 24576), 24576);
  assert.equal(clampMaxTokens("gemini-3.5-flash-lite", 24576), 24576);
  assert.equal(clampMaxTokens("my-custom-model", 24576, { LLM_MAX_OUTPUT_TOKENS: "4096" }), 4096);

  // Verify DeepSeek Flash wire allows 24576 (within 384K ceiling) and passes thinkingLevel=LOW properly
  await callLLM({
    provider: "deepseek",
    model: "deepseek-flash",
    apiKey: "fake-ds",
    userPrompt: "hi",
    maxTokens: 24576,
    thinkingLevel: "LOW",
    fetchImpl: async (_url, init) => {
      const body = JSON.parse(init.body);
      assert.equal(body.max_tokens, 24576);
      assert.deepEqual(body.thinking, { type: "enabled" });
      assert.equal(body.reasoning_effort, "low");
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () =>
          JSON.stringify({
            choices: [{ finish_reason: "stop", message: { content: "ok" } }],
            usage: { prompt_tokens: 10, completion_tokens: 5 },
          }),
      };
    },
  });

  // Verify OpenAI reasoning model (gpt-5) uses max_completion_tokens and omits temperature
  await callLLM({
    provider: "openai",
    model: "gpt-5",
    apiKey: "fake-oai",
    userPrompt: "hi",
    maxTokens: 16384,
    fetchImpl: async (_url, init) => {
      const body = JSON.parse(init.body);
      assert.equal(body.max_completion_tokens, 16384);
      assert.equal("max_tokens" in body, false);
      assert.equal("temperature" in body, false);
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () =>
          JSON.stringify({
            choices: [{ finish_reason: "stop", message: { content: "ok" } }],
            usage: { prompt_tokens: 10, completion_tokens: 5 },
          }),
      };
    },
  });
});

test("isWhitespaceOnlyDiff detects whitespace-only vs substantive diffs", () => {
  const wsDiff = [
    "--- a/README.md",
    "+++ b/README.md",
    "@@ -1,3 +1,4 @@",
    "-Hello world  ",
    "+Hello world",
    "+",
  ].join("\n");
  assert.equal(isWhitespaceOnlyDiff(wsDiff), true);

  const realDiff = [
    "--- a/README.md",
    "+++ b/README.md",
    "@@ -1,2 +1,2 @@",
    "-Hello world",
    "+Hello new world",
  ].join("\n");
  assert.equal(isWhitespaceOnlyDiff(realDiff), false);
});

test("extractDescriptionTranslations unwraps nested wrappers and rejects incomplete maps", () => {
  const full = {
    de: "d",
    en: "e",
    es: "s",
    fr: "f",
    ja: "j",
    ko: "k",
    pt: "p",
    ru: "r",
    zh: "z",
  };
  assert.equal(extractDescriptionTranslations(full).ok, true);
  assert.equal(extractDescriptionTranslations({ descriptions: full }).ok, true);
  assert.equal(extractDescriptionTranslations({ translations: full }).ok, true);

  const missing = extractDescriptionTranslations({ descriptions: { en: "only en" } });
  assert.equal(missing.ok, false);
  assert.match(missing.reason, /missing required language/);
});

test("evaluateIncrementalGuard & buildWindowedTranslationSnippets localize large-repo hunks safely", () => {
  const smallDiff = measureDiffContent("--- a\n+++ b\n@@ -1,2 +1,3 @@\n-old\n+new\n+added\n", "a\nb\nc\n");
  const bigDiff = { ...smallDiff, diffBytes: 12_000 };

  // Large repo (>50 KB, <=600 KB) allowed when diff <= 8 KB, deferred when diff > 8 KB
  assert.equal(
    evaluateIncrementalGuard({
      sourceBytes: 420_000,
      diffInfo: smallDiff,
      maxBytes: 614_400,
      maxDiffBytes: 16_384,
      fullRewriteMaxBytes: 51_200,
      patchDiffThreshold: 8_192,
    }).allowed,
    true
  );
  const largeDiffGuard = evaluateIncrementalGuard({
    sourceBytes: 420_000,
    diffInfo: bigDiff,
    maxBytes: 614_400,
    maxDiffBytes: 16_384,
    fullRewriteMaxBytes: 51_200,
    patchDiffThreshold: 8_192,
  });
  assert.equal(largeDiffGuard.allowed, false);
  assert.match(largeDiffGuard.reason, /windowed patch limit/);

  // Build synthetic 120-line source & translated awesome-list with unique URL anchors
  const srcLines = ["# Awesome Demo", ""];
  const zhLines = ["# 精选演示项目", ""];
  for (let i = 1; i <= 120; i++) {
    srcLines.push(`- [Tool ${i}](https://github.com/org/tool-${i}) - English description for tool ${i}.`);
    zhLines.push(`- [Tool ${i}](https://github.com/org/tool-${i}) - 工具 ${i} 的中文简介。`);
  }
  const sourceMd = srcLines.join("\n") + "\n";
  const existingZh = zhLines.join("\n") + "\n";

  const unifiedDiff = [
    "--- a/README.md",
    "+++ b/README.md",
    "@@ -20,3 +20,4 @@",
    " - [Tool 19](https://github.com/org/tool-19) - English description for tool 19.",
    " - [Tool 20](https://github.com/org/tool-20) - English description for tool 20.",
    "+- [Tool 20b](https://github.com/org/tool-20b) - Brand new tool.",
    " - [Tool 21](https://github.com/org/tool-21) - English description for tool 21.",
    "@@ -95,3 +96,4 @@",
    " - [Tool 94](https://github.com/org/tool-94) - English description for tool 94.",
    " - [Tool 95](https://github.com/org/tool-95) - English description for tool 95.",
    "+- [Tool 95b](https://github.com/org/tool-95b) - Another new tool.",
    " - [Tool 96](https://github.com/org/tool-96) - English description for tool 96.",
  ].join("\n");

  const hunks = parseUnifiedDiffHunks(unifiedDiff);
  assert.equal(hunks.length, 2);

  const win = buildWindowedTranslationSnippets({
    unifiedDiff,
    sourceMd,
    existingTranslation: existingZh,
    padLines: 5,
    padBytes: 1024,
    maxWindowBytes: 8192,
  });
  assert.equal(win.ok, true);
  assert.equal(win.windowCount, 2);
  assert.ok(win.text.includes("https://github.com/org/tool-20"));
  assert.ok(win.text.includes("https://github.com/org/tool-95"));
  assert.ok(!win.text.includes("https://github.com/org/tool-60"));
  assert.ok(win.windowBytes < Buffer.byteLength(existingZh, "utf8") / 2);

  // Unanchorable hunk fails safely (0 wasted LLM tokens)
  const unanchorableDiff = [
    "--- a/README.md",
    "+++ b/README.md",
    "@@ -50,2 +50,3 @@",
    " plain prose without anchors",
    "+new line",
  ].join("\n");
  const miss = buildWindowedTranslationSnippets({
    unifiedDiff: unanchorableDiff,
    sourceMd: "plain prose without anchors\n".repeat(100),
    existingTranslation: "完全没有锚点的中文纯文本\n".repeat(100),
  });
  assert.equal(miss.ok, false);

  // Exceeding maxWindowBytes fails safely
  const capped = buildWindowedTranslationSnippets({
    unifiedDiff,
    sourceMd,
    existingTranslation: existingZh,
    padLines: 5,
    padBytes: 1024,
    maxWindowBytes: 200,
  });
  assert.equal(capped.ok, false);
  assert.match(capped.reason, /exceed cap/);
});
