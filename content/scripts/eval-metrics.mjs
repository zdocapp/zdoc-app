#!/usr/bin/env node
/**
 * Read-only translation quality metrics & blind-evaluation preparer for `evaluate-translation`.
 * Reuses `evaluateTranslationContent` from `validate.mjs` for 100% structural parser parity.
 *
 * Strictly read-only on `content/`: never modifies repository files; any blind copies or
 * fetched upstream native READMEs are written under OS temp dir (`/tmp/zdoc-eval/`).
 *
 * Usage:
 *   # 1. Evaluate a single language or all 8 languages of an indexed repo:
 *   node content/scripts/eval-metrics.mjs --repo owner/repo --lang all [--json]
 *   node content/scripts/eval-metrics.mjs --repo owner/repo --lang zh,ja [--json]
 *
 *   # 2. Evaluate / blind-compare multiple candidate files against a source README:
 *   node content/scripts/eval-metrics.mjs --source path/to/README.md --lang zh \
 *     --candidate gemini=/tmp/gemini-zh.md --candidate deepseek=/tmp/deepseek-zh.md \
 *     [--blind] [--json]
 *
 *   # 3. Compare our zdoc translation against the upstream repo's native translated README:
 *   node content/scripts/eval-metrics.mjs --repo owner/repo --lang zh --with-upstream-native [--blind] [--json]
 */

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ghRequest } from "./lib/github-client.mjs";
import {
  SUPPORTED_LANG_SET,
  detectNativeLangReadmes,
  guessSourceLang,
} from "./lib/readme-utils.mjs";
import { REPOS_DIR, findRegistryEntry, readRegistry } from "./lib/registry.mjs";
import { evaluateTranslationContent } from "./validate.mjs";

export function parseCandidateSpec(raw) {
  const str = String(raw || "").trim();
  if (!str) throw new Error("Empty --candidate specification");
  const eqIdx = str.indexOf("=");
  if (eqIdx > 0 && !str.slice(0, eqIdx).includes(path.sep)) {
    const label = str.slice(0, eqIdx).trim();
    const filePath = path.resolve(str.slice(eqIdx + 1).trim());
    return { label, path: filePath };
  }
  const filePath = path.resolve(str);
  const label = path.basename(filePath, path.extname(filePath));
  return { label, path: filePath };
}

export function parseArgs(argv) {
  const args = {
    repo: "",
    source: "",
    sourceLang: "",
    langs: [],
    allLangs: false,
    candidates: [],
    withUpstreamNative: false,
    upstreamNativeRepo: "",
    blind: false,
    seed: "",
    json: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repo = argv[++i].trim();
    } else if (a === "--source" && argv[i + 1]) {
      args.source = path.resolve(argv[++i].trim());
    } else if (a === "--source-lang" && argv[i + 1]) {
      args.sourceLang = argv[++i].trim().toLowerCase();
    } else if (a === "--lang" && argv[i + 1]) {
      const val = argv[++i].trim().toLowerCase();
      if (val === "all") {
        args.allLangs = true;
      } else {
        for (const part of val.split(",")) {
          const code = part.trim().toLowerCase();
          if (code && !args.langs.includes(code)) args.langs.push(code);
        }
      }
    } else if (a === "--candidate" && argv[i + 1]) {
      args.candidates.push(parseCandidateSpec(argv[++i]));
    } else if (a === "--with-upstream-native") {
      args.withUpstreamNative = true;
    } else if (a === "--upstream-native" && argv[i + 1]) {
      args.withUpstreamNative = true;
      args.upstreamNativeRepo = argv[++i].trim();
    } else if (a === "--blind") {
      args.blind = true;
    } else if (a === "--seed" && argv[i + 1]) {
      args.seed = argv[++i].trim();
    } else if (a === "--json") {
      args.json = true;
    }
  }
  return args;
}

function deterministicShuffle(items, seed) {
  const arr = [...items];
  const hashOf = (idx) =>
    crypto.createHash("sha256").update(`${seed}:${idx}:${arr[idx].label}`).digest("hex");
  if (seed) {
    return arr
      .map((item, idx) => ({ item, key: hashOf(idx) }))
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((x) => x.item);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Creates anonymized Candidate A / B / C... mappings for blind evaluation.
 * Pure helper; caller handles optional temp file materialization.
 */
export function createBlindMapping(candidates, seed = "") {
  const shuffled = deterministicShuffle(candidates, seed);
  return shuffled.map((cand, idx) => {
    const letter = String.fromCharCode(65 + idx);
    const blindId = `candidate-${letter.toLowerCase()}`;
    const blindLabel = `Candidate ${letter}`;
    return {
      blind_id: blindId,
      blind_label: blindLabel,
      real_label: cand.label,
      real_path: cand.path,
      lang: cand.lang,
      origin: cand.origin || "local",
    };
  });
}

function resolveRepoCoords(rawSlug) {
  try {
    const registry = readRegistry();
    const entry = findRegistryEntry(registry, rawSlug);
    if (entry) return { owner: entry.owner, repo: entry.repo, entry };
  } catch {
    // Fallback
  }
  const [owner, repo] = String(rawSlug || "").split("/");
  if (!owner || !repo) {
    throw new Error(`Invalid --repo "${rawSlug}" (expected owner/repo)`);
  }
  return { owner, repo, entry: null };
}

function resolveUpstreamNativeRelPath(matchStr) {
  if (matchStr.startsWith("file:")) return matchStr.slice(5);
  if (matchStr.startsWith("link:")) {
    const link = matchStr.slice(5);
    if (!/^https?:\/\//i.test(link)) {
      return link.replace(/^\.\/+/, "").replace(/^\/+/, "");
    }
    const blobMatch = link.match(/github\.com\/[^/]+\/[^/]+\/(?:blob|raw)\/[^/]+\/(.+)$/i);
    if (blobMatch) return blobMatch[1];
    const rawMatch = link.match(/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\/(.+)$/i);
    if (rawMatch) return rawMatch[1];
  }
  return null;
}

async function fetchUpstreamNativeReadme(repoSlug, lang, sourceMd) {
  const [reqOwner, reqRepo] = repoSlug.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) {
    throw new Error(`Upstream repository not found: ${repoSlug}`);
  }
  const owner = info.owner?.login || reqOwner;
  const repo = info.name || reqRepo;
  const canonicalSlug = `${owner}/${repo}`;

  const rootEntries = await ghRequest(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`, {
    allow404: true,
  });
  const rootFileNames = Array.isArray(rootEntries)
    ? rootEntries.filter((e) => e && e.type === "file" && typeof e.name === "string").map((e) => e.name)
    : [];

  let readmeForDetection = sourceMd;
  if (!readmeForDetection) {
    const rInfo = await ghRequest(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`, {
      allow404: true,
    });
    readmeForDetection = rInfo?.content ? Buffer.from(rInfo.content, "base64").toString("utf8") : "";
  }

  const detected = detectNativeLangReadmes(readmeForDetection, rootFileNames, [canonicalSlug, repoSlug]);
  const matches = detected.matchesByLang[lang] || [];
  if (matches.length === 0) {
    throw new Error(
      `No native "${lang}" README detected in upstream ${canonicalSlug} (detected native langs: ${detected.langs.join(", ") || "none"})`
    );
  }

  const relCandidates = matches.map(resolveUpstreamNativeRelPath).filter(Boolean);
  for (const relPath of relCandidates) {
    const encodedPath = relPath.split("/").map(encodeURIComponent).join("/");
    const fileRes = await ghRequest(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`,
      { allow404: true }
    );
    if (fileRes?.content) {
      const content = Buffer.from(fileRes.content, "base64").toString("utf8");
      const outDir = path.join(os.tmpdir(), "zdoc-eval", "upstream-native");
      fs.mkdirSync(outDir, { recursive: true });
      const outPath = path.join(outDir, `${owner}__${repo}-${lang}.md`);
      fs.writeFileSync(outPath, content, "utf8");
      return {
        label: `upstream-native:${relPath}`,
        path: outPath,
        lang,
        origin: "upstream_native",
        upstream_path: relPath,
        upstream_sha: fileRes.sha || null,
      };
    }
  }

  throw new Error(`Found native "${lang}" candidates (${matches.join(", ")}) in ${canonicalSlug}, but could not fetch file content.`);
}

export function evaluateCandidates(sourceMd, sourceLang, candidates) {
  return candidates.map((cand) => {
    const content = fs.readFileSync(cand.path, "utf8");
    const evalRes = evaluateTranslationContent(sourceMd, content, {
      lang: cand.lang,
      sourceLang,
      tag: cand.label,
    });
    const headingCoveragePct =
      evalRes.metrics.headings.source > 0
        ? Number(((evalRes.metrics.headings.translated / evalRes.metrics.headings.source) * 100).toFixed(1))
        : 100;

    return {
      label: cand.label,
      lang: cand.lang,
      path: cand.path,
      origin: cand.origin || "local",
      ...(cand.upstream_path ? { upstream_path: cand.upstream_path } : {}),
      strict_pass: evalRes.errors.length === 0 && evalRes.warnings.length === 0,
      error_count: evalRes.errors.length,
      warning_count: evalRes.warnings.length,
      errors: evalRes.errors,
      warnings: evalRes.warnings,
      heading_coverage_pct: headingCoveragePct,
      metrics: evalRes.metrics,
    };
  });
}

function formatTable(rows) {
  const header = [
    "| 候选 / 语种 | 语言 | 严格门禁 | 错误/警告 | 长度比 | 代码块 | 链接匹配 | 行内标识 | 标题匹配 | 表格 | CJK硬折行 |",
    "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
  ];
  const body = rows.map((r) => {
    const m = r.metrics;
    const gate = r.strict_pass ? "PASS" : r.error_count > 0 ? "FAIL" : "WARN";
    const cb = `${m.code_blocks.translated}/${m.code_blocks.source}${m.code_blocks.unclosed ? "!" : ""}`;
    const hd = `${m.headings.translated}/${m.headings.source}${m.headings.hierarchy_match ? "" : "*"}`;
    const tb = `${m.tables.translated}/${m.tables.source}${m.tables.column_match && !m.tables.has_malformed_row ? "" : "*"}`;
    return `| ${r.label} | ${r.lang} | ${gate} | ${r.error_count}/${r.warning_count} | ${(m.char_ratio * 100).toFixed(0)}% | ${cb} | ${m.urls.match_pct}% | ${m.inline_identifiers.retention_pct}% | ${hd} | ${tb} | ${m.cjk_hard_wrap_count} |`;
  });
  return [...header, ...body].join("\n");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  let sourcePath = args.source;
  let sourceLang = args.sourceLang;
  let repoSlug = args.repo;
  let repoDir = "";
  let preserveTerms = [];

  if (args.repo) {
    const { owner, repo, entry } = resolveRepoCoords(args.repo);
    repoSlug = `${owner}/${repo}`;
    repoDir = path.join(REPOS_DIR, owner, repo);
    if (!sourcePath) sourcePath = path.join(repoDir, "source", "README.md");
    if (Array.isArray(entry?.preserve_terms)) preserveTerms = entry.preserve_terms;
    const metaPath = path.join(repoDir, "meta.json");
    if (!sourceLang && fs.existsSync(metaPath)) {
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
        if (meta?.source?.lang) sourceLang = meta.source.lang;
      } catch {
        // Fallback to heuristic
      }
    }
  }

  if (!sourcePath || !fs.existsSync(sourcePath)) {
    console.error(
      "Usage:\n" +
        "  node content/scripts/eval-metrics.mjs --repo owner/repo --lang all|zh|zh,ja [--with-upstream-native] [--blind] [--json]\n" +
        "  node content/scripts/eval-metrics.mjs --source <README.md> --lang zh --candidate modelA=/tmp/a.md --candidate modelB=/tmp/b.md [--blind] [--json]"
    );
    process.exit(1);
  }

  const sourceMd = fs.readFileSync(sourcePath, "utf8");
  if (!sourceLang) sourceLang = guessSourceLang(sourceMd);

  const candidates = [];

  // Mode A: Explicit candidate files
  if (args.candidates.length > 0) {
    const lang = args.langs[0];
    if (!lang || !SUPPORTED_LANG_SET.has(lang)) {
      throw new Error("When passing --candidate, specify a valid target --lang (e.g. --lang zh).");
    }
    for (const c of args.candidates) {
      if (!fs.existsSync(c.path)) throw new Error(`Candidate file not found: ${c.path}`);
      candidates.push({ label: c.label, path: c.path, lang, origin: "candidate_file" });
    }
  }

  // Mode B: Indexed repo translations (single lang, subset, or all 8 langs)
  if (repoDir && (args.candidates.length === 0 || args.withUpstreamNative)) {
    const translationsDir = path.join(repoDir, "translations");
    let targetLangs = [];
    if (args.allLangs || args.langs.length === 0) {
      if (fs.existsSync(translationsDir)) {
        targetLangs = fs
          .readdirSync(translationsDir)
          .filter((f) => f.endsWith(".md"))
          .map((f) => f.slice(0, -3))
          .filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang)
          .sort();
      }
    } else {
      targetLangs = args.langs.filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang);
    }

    for (const lang of targetLangs) {
      const mdPath = path.join(translationsDir, `${lang}.md`);
      if (!fs.existsSync(mdPath)) {
        throw new Error(`Translation file not found for ${repoSlug}[${lang}]: ${mdPath}`);
      }
      candidates.push({
        label: args.withUpstreamNative ? `zdoc:${lang}` : `${repoSlug}[${lang}]`,
        path: mdPath,
        lang,
        origin: "zdoc_repo",
      });
    }
  }

  // Mode C: Optionally fetch upstream repo's native translated README
  if (args.withUpstreamNative) {
    const targetRepo = args.upstreamNativeRepo || repoSlug;
    if (!targetRepo) {
      throw new Error("--with-upstream-native requires --repo owner/repo or --upstream-native owner/repo");
    }
    const lang = args.langs[0];
    if (!lang || !SUPPORTED_LANG_SET.has(lang)) {
      throw new Error("--with-upstream-native requires a specific --lang (e.g. --lang zh)");
    }
    const nativeCand = await fetchUpstreamNativeReadme(targetRepo, lang, sourceMd);
    candidates.push(nativeCand);
  }

  if (candidates.length === 0) {
    throw new Error("No translation candidates found to evaluate.");
  }

  const results = evaluateCandidates(sourceMd, sourceLang, candidates);

  let blindInfo = null;
  if (args.blind && candidates.length >= 2) {
    const mapping = createBlindMapping(candidates, args.seed);
    const runId = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const blindDir = path.join(os.tmpdir(), "zdoc-eval", `blind-${runId}`);
    const blindCandsDir = path.join(blindDir, "candidates");
    fs.mkdirSync(blindCandsDir, { recursive: true });

    const blindEntries = mapping.map((m) => {
      const blindFile = path.join(blindCandsDir, `${m.blind_id}.md`);
      fs.copyFileSync(m.real_path, blindFile);
      const matchedResult = results.find((r) => r.label === m.real_label && r.path === m.real_path);
      return {
        ...m,
        blind_path: blindFile,
        metrics_summary: matchedResult
          ? {
              strict_pass: matchedResult.strict_pass,
              error_count: matchedResult.error_count,
              warning_count: matchedResult.warning_count,
              errors: matchedResult.errors.map((e) => e.replaceAll(m.real_label, m.blind_label)),
              warnings: matchedResult.warnings.map((w) => w.replaceAll(m.real_label, m.blind_label)),
              heading_coverage_pct: matchedResult.heading_coverage_pct,
              metrics: matchedResult.metrics,
            }
          : null,
      };
    });

    const keyMapPath = path.join(blindDir, "blind-map.json");
    fs.writeFileSync(
      keyMapPath,
      `${JSON.stringify(
        blindEntries.map(({ blind_id, blind_label, real_label, real_path, origin }) => ({
          blind_id,
          blind_label,
          real_label,
          real_path,
          origin,
        })),
        null,
        2
      )}\n`,
      "utf8"
    );

    const blindPayloadPath = path.join(blindDir, "metrics-blind.json");
    fs.writeFileSync(
      blindPayloadPath,
      `${JSON.stringify(
        {
          source_path: sourcePath,
          source_lang: sourceLang,
          preserve_terms: preserveTerms,
          candidates: blindEntries.map(({ blind_id, blind_label, lang, blind_path, metrics_summary }) => ({
            blind_id,
            blind_label,
            lang,
            path: blind_path,
            ...metrics_summary,
          })),
        },
        null,
        2
      )}\n`,
      "utf8"
    );

    blindInfo = {
      blind_dir: blindDir,
      blind_map_path: keyMapPath,
      blind_metrics_path: blindPayloadPath,
      candidates: blindEntries.map(({ blind_id, blind_label, blind_path }) => ({
        blind_id,
        blind_label,
        path: blind_path,
      })),
    };
  }

  const payload = {
    repo: repoSlug || null,
    source_path: sourcePath,
    source_lang: sourceLang,
    source_bytes: Buffer.byteLength(sourceMd, "utf8"),
    preserve_terms: preserveTerms,
    candidate_count: results.length,
    blind: blindInfo,
    results,
  };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`=== Translation Hard Metrics (${repoSlug || path.basename(sourcePath)}, src=${sourceLang}, ${(payload.source_bytes / 1024).toFixed(1)} KB) ===\n`);
  console.log(formatTable(results));
  if (blindInfo) {
    console.log(`\n[blind] Materialized ${blindInfo.candidates.length} anonymized candidate(s) in ${blindInfo.blind_dir}`);
    console.log(`[blind] Evaluator input (no real names): ${blindInfo.blind_metrics_path}`);
    console.log(`[blind] Unblind key (main session only): ${blindInfo.blind_map_path}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[eval-metrics] Fatal:", err.message || err);
    process.exit(1);
  });
}
