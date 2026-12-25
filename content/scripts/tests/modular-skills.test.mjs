import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { analyzeReadmeDiff } from "../diff-summary.mjs";
import { createBlindMapping, evaluateCandidates, parseCandidateSpec } from "../eval-metrics.mjs";
import { extractSlugFromIssue, isValidSlug } from "../lib/issue-templates.mjs";
import { detectNativeLangReadmes, hasNativeChineseReadme } from "../lib/readme-utils.mjs";
import {
  DEFAULT_OUTREACH_LOG_PATH,
  buildRecommendedOutreachLangs,
  readOutreachLog,
  resolveOutreachLogPath,
  upsertOutreachLog,
  writeOutreachLog,
} from "../outreach-pr.mjs";
import { parseTargetLangsOption, upsertRegistryEntry } from "../register-repo.mjs";
import { applyMetaUpdates } from "../update-meta.mjs";
import { evaluateTranslationContent, parseArgs as parseValidateArgs, validateRepo } from "../validate.mjs";

test("detectNativeLangReadmes detects multi-language native files/links and ignores zdoc.app & external repos", () => {
  const readme = [
    "[中文](https://zdoc.app/zh/acme/demo) | [日本語](./README_ja.md)",
    "[Español](https://github.com/acme/demo/blob/main/docs/README.es.md)",
    "[Deutsch](https://github.com/other/repo/blob/main/README_de.md)",
  ].join("\n");

  const res = detectNativeLangReadmes(readme, ["README.md", "README_ko.md", "LICENSE"], ["acme/demo"]);
  assert.deepEqual(res.langs, ["es", "ja", "ko"]);
  assert.deepEqual(res.matchesByLang.ko, ["file:README_ko.md"]);
  assert.deepEqual(res.matchesByLang.ja, ["link:README_ja.md"]);
  assert.equal(res.matchesByLang.zh, undefined);
  assert.equal(res.matchesByLang.de, undefined);

  const zhCheck = hasNativeChineseReadme(readme, ["README.md", "README_zh-CN.md"], ["acme/demo"]);
  assert.equal(zhCheck.detected, true);
  assert.deepEqual(zhCheck.matches, ["file:README_zh-CN.md"]);
});

test("upsertRegistryEntry appends new repos to end and supports additive target_langs upgrade", () => {
  const registry = {
    schema_version: 1,
    supported_langs: ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"],
    repos: [
      {
        owner: "ExistingOrg",
        repo: "FirstRepo",
        enabled: true,
        featured: true,
        has_zdoc_link: true,
        preserve_terms: [],
      },
    ],
  };

  const upstream = {
    canonicalOwner: "Acme",
    canonicalRepo: "Tool",
    canonicalSlug: "Acme/Tool",
    hasZdocLink: false,
    detectedSourceLang: "en",
    embeddedLangs: [],
    targetLangs: null,
  };

  const created = upsertRegistryEntry(registry, upstream, {
    rawSlug: "acme/tool",
    preview: true,
    targetLangs: parseTargetLangsOption("zh"),
    origin: "trending",
    preserveTerms: ["AcmeCLI"],
    todayUtc: "2026-12-18",
  });

  assert.equal(created.action, "created");
  assert.equal(registry.repos.length, 2);
  assert.equal(registry.repos[0].repo, "FirstRepo");
  assert.equal(registry.repos[1].repo, "Tool");
  assert.deepEqual(registry.repos[1].target_langs, ["zh"]);
  assert.equal(registry.repos[1].origin, "trending");
  assert.equal(registry.repos[1].preview_since, "2026-12-18");

  // Additive upgrade from Trending zh-only preview to all 8 languages for outreach
  const upgraded = upsertRegistryEntry(registry, upstream, {
    rawSlug: "Acme/Tool",
    preview: true,
    targetLangs: parseTargetLangsOption("all"),
    origin: "outreach",
    preserveTerms: ["AcmeSDK"],
    todayUtc: "2026-12-18",
  });

  assert.equal(upgraded.action, "updated");
  assert.equal(upgraded.upgraded_langs, true);
  assert.equal(registry.repos[1].target_langs, undefined);
  assert.equal(registry.repos[1].origin, "trending"); // preserves existing origin unless forceOrigin
  assert.deepEqual(registry.repos[1].preserve_terms, ["AcmeCLI", "AcmeSDK"]);

  // Never downgrades has_zdoc_link: true to false
  registry.repos[1].has_zdoc_link = true;
  delete registry.repos[1].preview_since;
  upsertRegistryEntry(registry, { ...upstream, hasZdocLink: false }, { preview: true });
  assert.equal(registry.repos[1].has_zdoc_link, true);
  assert.equal(registry.repos[1].preview_since, undefined);
});

test("applyMetaUpdates stamps real SHA & sorted keys and prevents source.lang collision", () => {
  const baseMeta = {
    schema_version: 1,
    owner: "Acme",
    repo: "Tool",
    default_branch: "main",
    stargazers_count: 100,
    topics: [],
    featured: false,
    has_zdoc_link: false,
    source: {
      lang: "en",
      path: "README.md",
      sha: "abcdef1234567890",
      committed_at: "2026-12-18T00:00:00Z",
    },
    descriptions: { en: "Fast CLI tool" },
    translations: {},
  };

  const res = applyMetaUpdates(baseMeta, {
    langs: ["zh", "de"],
    descriptions: { zh: "快速 CLI 工具", de: "Schnelles CLI-Tool" },
    translatedAt: "2026-12-18T08:00:00Z",
  });

  assert.deepEqual(Object.keys(res.meta.translations), ["de", "zh"]);
  assert.equal(res.meta.translations.zh.source_sha, "abcdef1234567890");
  assert.equal(res.meta.translations.zh.translated_at, "2026-12-18T08:00:00Z");
  assert.deepEqual(Object.keys(res.meta.descriptions), ["de", "en", "zh"]);

  assert.throws(
    () => applyMetaUpdates(baseMeta, { langs: ["en"] }),
    /Cannot stamp translation metadata for source\.lang/
  );
});

test("analyzeReadmeDiff distinguishes lightweight diffs from substantive prose or heading changes", () => {
  const badgeOnlyDiff = [
    "diff --git a/README.md b/README.md",
    "@@ -1,2 +1,2 @@",
    "-[![v1.0.0](https://img.shields.io/badge/v1.0.0-blue)](https://example.com/v1.0.0)",
    "+[![v1.1.0](https://img.shields.io/badge/v1.1.0-blue)](https://example.com/v1.1.0)",
  ].join("\n");
  const r1 = analyzeReadmeDiff(badgeOnlyDiff);
  assert.equal(r1.review_recommended, false);
  assert.equal(r1.code_only_or_meta_only, true);

  const tinyProseDiff = [
    "@@ -10,1 +10,1 @@",
    "-Supports Node 20 and above.",
    "+Supports Node 22 and above.",
  ].join("\n");
  const r2 = analyzeReadmeDiff(tinyProseDiff);
  assert.equal(r2.review_recommended, false);
  assert.equal(r2.reason, "tiny_prose_change");

  const headingDiff = [
    "@@ -20,1 +20,1 @@",
    "-## Installation",
    "+## Quick Start Guide",
  ].join("\n");
  const r3 = analyzeReadmeDiff(headingDiff);
  assert.equal(r3.review_recommended, true);
  assert.equal(r3.heading_changed, true);
  assert.equal(r3.reason, "heading_changed");

  const largeProseDiff = [
    "@@ -30,1 +30,6 @@",
    "+This release introduces a completely redesigned architecture for multi-agent workflows.",
    "+Developers can now compose independent skills for translation, review, and issue triage.",
    "+Each module exposes a strict contract and deterministic script guardrails.",
    "+Parallel fan-out execution prevents context truncation on very large documentation files.",
    "+Full static validation runs automatically before any atomic commit lands.",
  ].join("\n");
  const r4 = analyzeReadmeDiff(largeProseDiff);
  assert.equal(r4.review_recommended, true);
  assert.equal(r4.reason, "substantive_prose_change");
});

test("validateRepo --lang subset mode validates target content without failing on unstamped meta or sibling langs", () => {
  const parsed = parseValidateArgs(["--repo", "Acme/Tool", "--lang", "zh,ja", "--strict"]);
  assert.deepEqual(parsed.langs, ["zh", "ja"]);

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "zdoc-validate-test-"));
  try {
    const repoDir = path.join(tmpRoot, "Acme", "Tool");
    fs.mkdirSync(path.join(repoDir, "source"), { recursive: true });
    fs.mkdirSync(path.join(repoDir, "translations"), { recursive: true });

    const sourceMd = [
      "# Acme Tool",
      "",
      "Acme Tool helps developers automate multilingual README synchronization safely across open-source repositories.",
      "",
      "```bash",
      "npx acme-tool --sync",
      "```",
      "",
      "See [Documentation](https://example.com/docs) for details.",
    ].join("\n");

    const zhMd = [
      "# Acme Tool",
      "",
      "Acme Tool 帮助开发者在开源仓库中安全地自动化同步多语言 README 文档。",
      "",
      "```bash",
      "npx acme-tool --sync",
      "```",
      "",
      "详见 [文档](https://example.com/docs)。",
    ].join("\n");

    fs.writeFileSync(path.join(repoDir, "source", "README.md"), sourceMd, "utf8");
    fs.writeFileSync(path.join(repoDir, "translations", "zh.md"), zhMd, "utf8");
    fs.writeFileSync(
      path.join(repoDir, "meta.json"),
      JSON.stringify({
        schema_version: 1,
        owner: "Acme",
        repo: "Tool",
        default_branch: "main",
        stargazers_count: 42,
        topics: ["cli"],
        featured: false,
        has_zdoc_link: false,
        source: {
          lang: "en",
          path: "README.md",
          sha: "1111222233334444",
          committed_at: "2026-12-18T00:00:00Z",
        },
        descriptions: { en: "Automate README sync" },
        translations: {},
      }),
      "utf8"
    );

    const supported = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];
    const entry = { owner: "Acme", repo: "Tool", enabled: true };

    // Subset --lang zh mode succeeds even before meta.json.translations.zh or sibling langs exist
    const subsetRes = validateRepo({ owner: "Acme", repo: "Tool" }, entry, supported, {
      langs: ["zh"],
      reposDir: tmpRoot,
    });
    assert.deepEqual(subsetRes.errors, []);
    assert.deepEqual(subsetRes.warnings, []);

    // Full repo mode still catches missing meta & sibling languages
    const fullRes = validateRepo({ owner: "Acme", repo: "Tool" }, entry, supported, {
      reposDir: tmpRoot,
    });
    assert.ok(fullRes.errors.some((e) => e.includes("orphan file translations/zh.md")));
    assert.ok(fullRes.errors.some((e) => e.includes('missing target language "de"')));
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("outreach-pr helpers exclude native langs and upsert outreach log idempotently", () => {
  const plan = buildRecommendedOutreachLangs("all", "en", ["zh", "ja"]);
  assert.deepEqual(plan.excluded_native, ["ja", "zh"]);
  assert.deepEqual(plan.recommended, ["de", "es", "fr", "ko", "pt", "ru"]);

  const log = { schema_version: 1, entries: [] };
  const first = upsertOutreachLog(log, {
    repo: "Acme/Tool",
    pr_url: "https://github.com/Acme/Tool/pull/42",
    status: "open",
    target_langs: ["zh", "de"],
    actor: "maintainer",
    submitted_at: "2026-12-18T09:00:00Z",
  });
  assert.equal(first.action, "created");
  assert.deepEqual(log.entries[0].target_langs, ["de", "zh"]);

  const second = upsertOutreachLog(log, {
    repo: "acme/tool",
    pr_url: "https://github.com/Acme/Tool/pull/42",
    status: "merged",
    target_langs: ["de", "zh"],
    actor: "maintainer",
    submitted_at: "2026-12-18T09:00:00Z",
  });
  assert.equal(second.action, "updated");
  assert.equal(log.entries.length, 1);
  assert.equal(log.entries[0].status, "merged");

  // Default outreach log path stays in gitignored .local/, never inside tracked content/
  assert.ok(DEFAULT_OUTREACH_LOG_PATH.endsWith(path.join(".local", "outreach-log.json")));
  assert.equal(resolveOutreachLogPath("", {}), DEFAULT_OUTREACH_LOG_PATH);
  assert.equal(
    resolveOutreachLogPath("", { ZDOC_OUTREACH_LOG: "/tmp/custom-outreach.json" }),
    path.resolve("/tmp/custom-outreach.json")
  );
  assert.equal(
    resolveOutreachLogPath("/tmp/explicit-outreach.json", { ZDOC_OUTREACH_LOG: "/tmp/ignored.json" }),
    path.resolve("/tmp/explicit-outreach.json")
  );

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zdoc-outreach-log-test-"));
  try {
    const nestedLogPath = path.join(tmpDir, "private", "outreach-log.json");
    writeOutreachLog(log, nestedLogPath);
    const reloaded = readOutreachLog(nestedLogPath);
    assert.equal(reloaded.entries.length, 1);
    assert.equal(reloaded.entries[0].status, "merged");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("evaluateTranslationContent & eval-metrics compute hard metrics and deterministic blind mappings", () => {
  const sourceMd = [
    "# Demo Project",
    "",
    "Run `npm run build` and check [Docs](https://example.com/docs).",
    "",
    "```bash",
    "echo hello",
    "```",
  ].join("\n");

  const goodZh = [
    "# Demo Project",
    "",
    "运行 `npm run build` 并查看 [文档](https://example.com/docs)。",
    "",
    "```bash",
    "echo hello",
    "```",
  ].join("\n");

  const flawedZh = [
    "# Demo Project",
    "",
    "运行 `npm run build` 并查看文档。",
    "",
    "```text",
    "echo hello",
    "```",
  ].join("\n");

  const goodRes = evaluateTranslationContent(sourceMd, goodZh, { lang: "zh", sourceLang: "en", tag: "good" });
  assert.deepEqual(goodRes.errors, []);
  assert.deepEqual(goodRes.warnings, []);
  assert.equal(goodRes.metrics.urls.match_pct, 100);
  assert.equal(goodRes.metrics.code_blocks.lang_mismatches, 0);

  const flawedRes = evaluateTranslationContent(sourceMd, flawedZh, { lang: "zh", sourceLang: "en", tag: "flawed" });
  assert.equal(flawedRes.metrics.urls.missing, 1);
  assert.equal(flawedRes.metrics.urls.match_pct, 0);
  assert.equal(flawedRes.metrics.code_blocks.lang_mismatches, 1);
  assert.ok(flawedRes.warnings.length >= 2);

  const spec = parseCandidateSpec("gemini=/tmp/gemini-zh.md");
  assert.equal(spec.label, "gemini");
  assert.ok(spec.path.endsWith("gemini-zh.md"));

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zdoc-eval-unit-"));
  try {
    const aPath = path.join(tmpDir, "model-a.md");
    const bPath = path.join(tmpDir, "model-b.md");
    fs.writeFileSync(aPath, goodZh, "utf8");
    fs.writeFileSync(bPath, flawedZh, "utf8");

    const cands = [
      { label: "model-a", path: aPath, lang: "zh" },
      { label: "model-b", path: bPath, lang: "zh" },
    ];
    const evals = evaluateCandidates(sourceMd, "en", cands);
    assert.equal(evals[0].strict_pass, true);
    assert.equal(evals[1].strict_pass, false);

    const blind1 = createBlindMapping(cands, "fixed-seed");
    const blind2 = createBlindMapping(cands, "fixed-seed");
    assert.deepEqual(blind1, blind2);
    assert.deepEqual(
      blind1.map((b) => b.blind_label),
      ["Candidate A", "Candidate B"]
    );
    assert.deepEqual(
      blind1.map((b) => b.real_label).sort(),
      ["model-a", "model-b"]
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("extractSlugFromIssue supports self-repo zdocapp/zdoc-app without hijacking other repo requests", () => {
  assert.equal(isValidSlug("zdocapp/zdoc-app"), true);
  assert.equal(isValidSlug("zdocapp/zdoc-app", { allowSelf: false }), false);
  assert.equal(isValidSlug("owner/repo"), false);

  assert.equal(
    extractSlugFromIssue("[Add Repo] zdocapp/zdoc-app", "https://github.com/zdocapp/zdoc-app"),
    "zdocapp/zdoc-app"
  );
  assert.equal(
    extractSlugFromIssue("Add self repo", "Please index https://github.com/zdocapp/zdoc-app"),
    "zdocapp/zdoc-app"
  );
  assert.equal(
    extractSlugFromIssue(
      "Please add my project",
      "Submitted via https://github.com/zdocapp/zdoc-app/issues/new for https://github.com/acme/demo"
    ),
    "acme/demo"
  );
});
