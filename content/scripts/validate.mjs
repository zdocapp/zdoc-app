#!/usr/bin/env node
/**
 * Zero-dependency contract & translation quality validator for zdoc-content.
 *
 * Usage:
 *   node scripts/validate.mjs
 *   node scripts/validate.mjs --repo onlook-dev/onlook
 *   node scripts/validate.mjs --repo onlook-dev/onlook --lang zh,ja --strict
 *   node scripts/validate.mjs --strict
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatRegistry } from "./lib/registry.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const REPOS_DIR = path.join(ROOT, "repos");

const VALID_LANGS = new Set(["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"]);
const CALLOUT_REGEX = /^\s*>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/gm;
const FORBIDDEN_PATTERNS = [
  { name: "legacy <x-sep> marker", regex: /<x-sep>/i },
  { name: "legacy block comment marker", regex: /<!--\s*block[-_ ]/i },
  { name: "AI preamble", regex: /^(?:here is the translat|sure,?\s+here|以下是翻译|好的，这是翻译)/i },
];

export function parseArgs(argv) {
  const args = { repos: [], langs: [], strict: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i]);
    } else if (a === "--lang" && argv[i + 1]) {
      for (const part of argv[++i].split(",")) {
        const code = part.trim().toLowerCase();
        if (code && !args.langs.includes(code)) args.langs.push(code);
      }
    } else if (a === "--strict") {
      args.strict = true;
    } else if (a === "--json") {
      args.json = true;
    }
  }
  return args;
}

function isIsoDate(val) {
  return typeof val === "string" && !Number.isNaN(Date.parse(val)) && val.includes("T");
}

function parseMarkdownStructure(md) {
  const lines = md.split(/\r?\n/);
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;
  const proseLines = [];
  const nonFenceLines = [];
  const blocks = [];
  let currentBlock = null;

  for (const line of lines) {
    const trimmed = line.replace(/^\s{0,3}/, "");
    const match = trimmed.match(/^(`{3,}|~{3,})(.*)$/);
    if (match) {
      const marker = match[1];
      const rest = match[2].trim();
      if (!inFence) {
        inFence = true;
        fenceChar = marker[0];
        fenceLen = marker.length;
        currentBlock = {
          lang: (rest.split(/\s+/)[0] || "").toLowerCase(),
          lines: [],
          nonEmptyCount: 0,
        };
        blocks.push(currentBlock);
        nonFenceLines.push("");
        continue;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen && rest === "") {
        inFence = false;
        fenceChar = "";
        fenceLen = 0;
        currentBlock = null;
        nonFenceLines.push("");
        continue;
      }
    }

    if (inFence) {
      currentBlock.lines.push(line);
      if (line.trim()) currentBlock.nonEmptyCount++;
      nonFenceLines.push("");
    } else {
      proseLines.push(line);
      nonFenceLines.push(line);
    }
  }

  return {
    prose: proseLines.join("\n"),
    nonFenceLines,
    blocks,
    blockCount: blocks.length,
    unclosed: inFence,
  };
}

function stripHtmlCommentsPreserveLines(text) {
  return text.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ""));
}

function getBlockquoteDepth(line) {
  const m = line.match(/^(\s*(?:>\s*)+)/);
  if (!m) return 0;
  return (m[1].match(/>/g) || []).length;
}

function stripBlockquotePrefix(line) {
  return line.replace(/^\s*(?:>\s?)+/, "");
}

function findUnmatchedBackticks(nonFenceLines) {
  const lines = stripHtmlCommentsPreserveLines(nonFenceLines.join("\n")).split("\n");
  const blocks = [];
  let curLines = [];
  let curBqDepth = -1;

  const flush = () => {
    if (curLines.length > 0) {
      blocks.push(curLines);
      curLines = [];
      curBqDepth = -1;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const lineNum = i + 1;
    if (!raw.trim()) {
      flush();
      continue;
    }

    const bqDepth = getBlockquoteDepth(raw);
    const body = stripBlockquotePrefix(raw);
    const isStandaloneBlock =
      /^\s{0,3}#{1,6}\s/.test(body) ||
      /^\s{0,3}(?:---+|\*\*\*+|___+)\s*$/.test(body) ||
      /^\s*\|.*\|\s*$/.test(body);

    if (isStandaloneBlock) {
      flush();
      blocks.push([{ text: body, lineNum }]);
      continue;
    }

    const isListStart = /^\s*(?:[-*+]|\d+\.)\s+/.test(body);
    if (isListStart || (curLines.length > 0 && bqDepth !== curBqDepth)) {
      flush();
    }

    curBqDepth = bqDepth;
    curLines.push({ text: body, lineNum });
  }
  flush();

  const unmatched = [];
  for (const blk of blocks) {
    let text = "";
    const charLine = [];
    for (let idx = 0; idx < blk.length; idx++) {
      if (idx > 0) {
        text += "\n";
        charLine.push(blk[idx].lineNum);
      }
      const part = blk[idx].text;
      text += part;
      for (let c = 0; c < part.length; c++) charLine.push(blk[idx].lineNum);
    }

    let i = 0;
    while (i < text.length) {
      if (text[i] === "\\" && i + 1 < text.length) {
        i += 2;
        continue;
      }
      if (text[i] !== "`") {
        i++;
        continue;
      }
      let j = i;
      while (j < text.length && text[j] === "`") j++;
      const runLen = j - i;
      let k = j;
      let matched = false;
      while (k < text.length) {
        if (text[k] === "`") {
          let m = k;
          while (m < text.length && text[m] === "`") m++;
          if (m - k === runLen) {
            matched = true;
            i = m;
            break;
          }
          k = m;
        } else {
          k++;
        }
      }
      if (!matched) {
        const snippet = text
          .slice(Math.max(0, i - 20), Math.min(text.length, j + 25))
          .replace(/\s+/g, " ")
          .trim();
        unmatched.push({ line: charLine[i] || blk[0].lineNum, snippet });
        i = j;
      }
    }
  }

  return unmatched;
}

function findCjkHardWraps(nonFenceLines, lang) {
  if (lang !== "zh" && lang !== "ja") return [];
  const lines = stripHtmlCommentsPreserveLines(nonFenceLines.join("\n")).split("\n");
  const cjkEnd =
    lang === "zh"
      ? /[\u4e00-\u9fff，。、；：！？）》】」』]$/
      : /[\u3040-\u30ff\u4e00-\u9fff、。「」『』（）！？]$/;
  const cjkStart =
    lang === "zh"
      ? /^(?:[\u4e00-\u9fff（《【「『`]|\[)/
      : /^(?:[\u3040-\u30ff\u4e00-\u9fff（「『`]|\[)/;

  const hits = [];
  let htmlDepth = 0;
  const openContainerRe = /<(?:table|pre|svg|style|script)\b[^>]*>/gi;
  const closeContainerRe = /<\/(?:table|pre|svg|style|script)>/gi;

  for (let i = 0; i < lines.length - 1; i++) {
    const a = lines[i];
    const b = lines[i + 1];

    const opens = (a.match(openContainerRe) || []).length;
    const closes = (a.match(closeContainerRe) || []).length;
    htmlDepth = Math.max(0, htmlDepth + opens - closes);
    if (htmlDepth > 0) continue;

    if (!a.trim() || !b.trim()) continue;
    // Preserve explicit Markdown hard line breaks (2+ trailing spaces, trailing backslash, or <br>)
    if (/(?: {2,}|\\)$/.test(a) || /<br\s*\/?>\s*$/i.test(a)) continue;
    if (getBlockquoteDepth(a) !== getBlockquoteDepth(b)) continue;

    const aText = stripBlockquotePrefix(a);
    const bText = stripBlockquotePrefix(b);
    if (/^\s*(?:#|\||<|\[[^\]]+\]:)/.test(aText) || /<\/?[a-z][^>]*>\s*$/i.test(aText)) continue;
    if (/^\s*(?:#|\||[-*+]\s|\d+\.\s|<|\[!\[|!\[|\[[^\]]+\]:|(?:---+|\*\*\*+|___+)\s*$)/.test(bText)) continue;

    if (cjkEnd.test(aText.trimEnd()) && cjkStart.test(bText.trimStart())) {
      hits.push(i + 1);
    }
  }
  return hits;
}

const BADGE_IMAGE_RE =
  /(?:img\.shields\.io|badgen\.net|badge\.fury\.io|codecov\.io|coveralls\.io|komarev\.com|visitor-badge|hits\.seeyoufarm|api\.producthunt\.com|\/badge\.svg(?:[?#]|$)|\/badges?\/)/i;

function hasTargetScriptForLang(text, lang) {
  if (lang === "zh") return /[\u4e00-\u9fff]/.test(text);
  if (lang === "ja") return /[\u3040-\u30ff\u4e00-\u9fff]/.test(text);
  if (lang === "ko") return /[\uac00-\ud7af]/.test(text);
  if (lang === "ru") return /[\u0400-\u04ff]/.test(text);
  return false;
}

function findUntranslatedLongAltAndSummary(nonFenceLines, srcClean, lang, srcLang) {
  if (srcLang !== "en" || lang === "en" || !srcClean) return { alts: [], summaries: [] };
  const clean = stripHtmlCommentsPreserveLines(nonFenceLines.join("\n"));
  const srcNormalized = srcClean.replace(/\s+/g, " ");
  const isNonLatin = ["zh", "ja", "ko", "ru"].includes(lang);
  const minAltWords = isNonLatin ? 8 : 10;
  const alts = [];
  const summaries = [];

  for (const m of clean.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = m[1];
    const srcM = attrs.match(/\bsrc=(?:"([^"]*)"|'([^']*)')/i);
    const imgSrc = srcM?.[1] || srcM?.[2] || "";
    if (BADGE_IMAGE_RE.test(imgSrc)) continue;
    const altM = attrs.match(/\balt=(?:"([^"]*)"|'([^']*)')/i);
    const alt = (altM?.[1] || altM?.[2] || "").replace(/\s+/g, " ").trim();
    if (!alt) continue;
    const words = alt.match(/[A-Za-z]{2,}/g) || [];
    if (words.length >= minAltWords && !hasTargetScriptForLang(alt, lang) && srcNormalized.includes(alt)) {
      alts.push(alt);
    }
  }

  for (const m of clean.matchAll(/!\[([^\]\n]{20,})\]\(([^)\s]+)/g)) {
    const alt = m[1].replace(/\s+/g, " ").trim();
    const imgSrc = m[2];
    if (BADGE_IMAGE_RE.test(imgSrc)) continue;
    const words = alt.match(/[A-Za-z]{2,}/g) || [];
    if (words.length >= minAltWords && !hasTargetScriptForLang(alt, lang) && srcNormalized.includes(alt)) {
      alts.push(alt);
    }
  }

  for (const m of clean.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)) {
    const inner = m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const words = inner.match(/[A-Za-z]{2,}/g) || [];
    if (words.length >= 10 && !hasTargetScriptForLang(inner, lang) && srcNormalized.includes(inner)) {
      summaries.push(inner);
    }
  }

  return { alts, summaries };
}

function validateDescriptionsQuality(tag, descriptions) {
  const errors = [];
  const warnings = [];
  if (!descriptions || typeof descriptions !== "object") return { errors, warnings };

  const scriptChecks = {
    zh: { re: /[\u4e00-\u9fff]/, name: "Chinese characters" },
    ja: { re: /[\u3040-\u30ff\u4e00-\u9fff]/, name: "Japanese kana/kanji" },
    ko: { re: /[\uac00-\ud7af]/, name: "Korean Hangul" },
    ru: { re: /[\u0400-\u04ff]/, name: "Cyrillic characters" },
  };

  for (const [lang, raw] of Object.entries(descriptions)) {
    if (typeof raw !== "string") continue;
    const v = raw.trim();
    if (!v) continue;

    if ((lang === "zh" || lang === "ja") && v.includes("。") && /\.$/.test(v) && !/\.\.\.$/.test(v)) {
      warnings.push(`${tag}[${lang}]: descriptions.${lang} mixes full-width "。" with trailing ASCII "."`);
    }

    const check = scriptChecks[lang];
    if (check && v.length >= 20 && !check.re.test(v)) {
      errors.push(`${tag}[${lang}]: descriptions.${lang} lacks ${check.name} (possible wrong language or untranslated)`);
    }
  }

  return { errors, warnings };
}

function isCodeIdentifier(tok) {
  if (!/^[\x21-\x7e]+$/.test(tok)) return false; // single non-whitespace ASCII token
  if (/^[+-]?\d[\d.,%]*$/.test(tok)) return false; // pure number / percentage
  if (!/[A-Za-z]/.test(tok)) return false; // must contain letters
  if (tok.startsWith("\\")) return false; // LaTeX command
  return (
    /^--?[A-Za-z0-9]/.test(tok) ||
    /[/_.:$=()[\]]/.test(tok) ||
    /[a-z][A-Z]/.test(tok) ||
    /^[A-Z][a-z]+[A-Z]/.test(tok) ||
    /^[A-Z][A-Z0-9_]{2,}$/.test(tok)
  );
}

function extractInlineCodeIdentifiers(prose) {
  const tokens = new Set();
  for (const m of prose.matchAll(/(`+)([^`\n]+?)\1/g)) {
    const tok = m[2].trim();
    if (isCodeIdentifier(tok)) tokens.add(tok);
  }
  return tokens;
}

function extractHeadings(prose) {
  const levels = [];
  for (const line of prose.split(/\r?\n/)) {
    const m = line.match(/^(#{1,6})\s+\S/);
    if (m) levels.push(m[1].length);
  }
  return levels;
}

function extractTables(prose) {
  const lines = prose.split(/\r?\n/);
  const tables = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const sep = lines[i + 1].trim();
    if (/^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(sep) && lines[i].includes("|")) {
      const cols = sep.replace(/^\|/, "").replace(/\|$/, "").split("|").length;
      let rows = 0;
      let badRow = false;
      let j = i + 2;
      while (j < lines.length && lines[j].trim() !== "" && lines[j].includes("|")) {
        const cleaned = lines[j]
          .trim()
          .replace(/`[^`]*`/g, "X")
          .replace(/\\\|/g, "X")
          .replace(/^\|/, "")
          .replace(/\|$/, "");
        if (cleaned.split("|").length !== cols) badRow = true;
        rows++;
        j++;
      }
      tables.push({ cols, rows, badRow });
      i = j - 1;
    }
  }
  return tables;
}

function extractRelativeLinks(prose) {
  const rels = new Set();
  for (const m of prose.matchAll(/\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)) {
    const target = m[1].trim();
    if (!target || target.startsWith("#") || /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
    rels.add(target);
  }
  for (const m of prose.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) {
    const target = m[1].trim();
    if (!target || target.startsWith("#") || /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
    rels.add(target);
  }
  return rels;
}

const STRUCTURAL_HTML_TAGS = ["details", "summary", "picture", "table"];

function countStructuralHtmlTags(prose) {
  const counts = {};
  for (const tag of STRUCTURAL_HTML_TAGS) {
    counts[tag] = {
      open: (prose.match(new RegExp(`<${tag}\\b`, "gi")) || []).length,
      close: (prose.match(new RegExp(`</${tag}>`, "gi")) || []).length,
    };
  }
  return counts;
}

function countCallouts(md) {
  const counts = {};
  for (const m of md.matchAll(CALLOUT_REGEX)) {
    const type = m[1];
    counts[type] = (counts[type] || 0) + 1;
  }
  return counts;
}

function extractUrls(md) {
  const urls = new Set();
  const re = /https?:\/\/[^\s"'<>)\]`]+/g;
  for (const m of md.matchAll(re)) {
    const normalized = m[0]
      .replace(/&amp;/g, "&")
      .replace(/[.,;!?。，、；：！？）》】]+$/, "");
    // Skip placeholder template hosts like http://[your-ip] (per RFC 3986, `[` in host is only valid for IPv6 literals)
    if (/^https?:\/\/\[(?!(?=[0-9a-fA-F:.]*:)[0-9a-fA-F:.]+$)/.test(normalized)) continue;
    if (normalized) urls.add(normalized);
  }
  return urls;
}

function stripNonProse(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/https?:\/\/[^\s"'<>)\]]+/g, " ")
    .replace(/<[^>]+>/g, " ");
}

function extractProseLines(md) {
  const withoutFences = md.replace(/```[\s\S]*?```/g, "\n").replace(/~~~[\s\S]*?~~~/g, "\n");
  const out = [];
  for (const raw of withoutFences.split(/\r?\n/)) {
    const t = raw.trim();
    if (t.length < 40) continue;
    if (/^[<|:\-\s]+$/.test(t)) continue;
    if (/^(?:<|!\[|\[!\[|https?:\/\/|<!--)/.test(t)) continue;
    // Strip markdown links so pure link lists with no prose don't skew overlap
    const textOnly = t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`[^`]*`/g, "").trim();
    if (textOnly.length >= 30) out.push(t);
  }
  return out;
}

function checkTranslationSubstance(tag, lang, srcLang, sourceMd, content) {
  const errs = [];
  if (!sourceMd) return errs;

  // 1. Exact verbatim copy of source/README.md
  if (sourceMd.trim().length >= 80 && content.trim() === sourceMd.trim()) {
    errs.push(`${tag}[${lang}]: translation is verbatim identical to source/README.md (untranslated)`);
    return errs;
  }

  // 2. High prose-line overlap with source
  const srcProseLines = extractProseLines(sourceMd);
  if (srcProseLines.length >= 6) {
    const srcLineSet = new Set(srcProseLines);
    const transProseLines = extractProseLines(content);
    let identical = 0;
    for (const line of transProseLines) {
      if (srcLineSet.has(line)) identical++;
    }
    const overlap = identical / srcProseLines.length;
    if (overlap >= 0.8) {
      errs.push(
        `${tag}[${lang}]: ${Math.round(overlap * 100)}% of prose lines are identical to source/README.md (appears untranslated)`
      );
    }
  }

  // 3. Target script sanity check on non-trivial READMEs
  const srcProseLen = stripNonProse(sourceMd).replace(/\s+/g, "").length;
  if (srcProseLen >= 120) {
    const cleaned = stripNonProse(content);
    const han = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
    const kana = (cleaned.match(/[\u3040-\u30ff]/g) || []).length;
    const hangul = (cleaned.match(/[\uac00-\ud7af]/g) || []).length;
    const cyrillic = (cleaned.match(/[\u0400-\u04ff]/g) || []).length;
    const latin = (cleaned.match(/[A-Za-z]/g) || []).length;

    if (lang === "zh" && han < 10) {
      errs.push(`${tag}[${lang}]: target "zh" lacks Chinese characters (han=${han})`);
    } else if (lang === "ja" && kana < 5) {
      errs.push(`${tag}[${lang}]: target "ja" lacks Japanese kana characters (kana=${kana})`);
    } else if (lang === "ko" && hangul < 5) {
      errs.push(`${tag}[${lang}]: target "ko" lacks Korean Hangul characters (hangul=${hangul})`);
    } else if (lang === "ru" && cyrillic < 10) {
      errs.push(`${tag}[${lang}]: target "ru" lacks Cyrillic characters (cyrillic=${cyrillic})`);
    } else if (srcLang === "zh" && ["de", "en", "es", "fr", "pt"].includes(lang) && han >= 30 && han * 2 > latin) {
      errs.push(`${tag}[${lang}]: target "${lang}" from "zh" source is still predominantly Chinese (han=${han}, latin=${latin})`);
    }
  }

  return errs;
}

function discoverExistingRepos() {
  if (!fs.existsSync(REPOS_DIR)) return [];
  const found = [];
  for (const owner of fs.readdirSync(REPOS_DIR)) {
    const ownerDir = path.join(REPOS_DIR, owner);
    if (!fs.statSync(ownerDir).isDirectory()) continue;
    for (const repo of fs.readdirSync(ownerDir)) {
      const repoDir = path.join(ownerDir, repo);
      if (!fs.statSync(repoDir).isDirectory()) continue;
      found.push({ owner, repo });
    }
  }
  return found;
}

/**
 * Evaluates a single translated Markdown document against its source Markdown,
 * returning both strict contract errors/warnings and structured quantitative metrics.
 * Used by `eval-metrics.mjs` to ensure 100% parser parity with `validate.mjs --strict`.
 */
export function evaluateTranslationContent(sourceMd, translatedMd, options = {}) {
  const { lang = "zh", sourceLang = "en", tag = "eval" } = options;
  const errors = [];
  const warnings = [];

  const srcText = String(sourceMd || "");
  const content = String(translatedMd || "");

  const sourceStructure = srcText
    ? parseMarkdownStructure(srcText)
    : { prose: "", nonFenceLines: [], blocks: [], blockCount: 0, unclosed: false };
  const sourceCleanText = srcText ? stripHtmlCommentsPreserveLines(sourceStructure.nonFenceLines.join("\n")) : "";
  const sourceUnmatchedBackticks = srcText ? findUnmatchedBackticks(sourceStructure.nonFenceLines) : [];
  const sourceCallouts = srcText ? countCallouts(srcText) : {};
  const sourceUrls = srcText ? extractUrls(srcText) : new Set();
  const sourceInlineIds = srcText ? extractInlineCodeIdentifiers(sourceStructure.prose) : new Set();
  const sourceHeadings = srcText ? extractHeadings(sourceStructure.prose) : [];
  const sourceTables = srcText ? extractTables(sourceStructure.prose) : [];
  const sourceRelLinks = srcText ? extractRelativeLinks(sourceStructure.prose) : new Set();
  const sourceHtmlTags = srcText ? countStructuralHtmlTags(sourceStructure.prose) : null;

  const metrics = {
    source_bytes: Buffer.byteLength(srcText, "utf8"),
    translated_bytes: Buffer.byteLength(content, "utf8"),
    source_chars: srcText.length,
    translated_chars: content.length,
    char_ratio: srcText.length > 0 ? Number((content.length / srcText.length).toFixed(3)) : 0,
    code_blocks: {
      source: sourceStructure.blockCount,
      translated: 0,
      lang_mismatches: 0,
      line_drifts: 0,
      unclosed: false,
    },
    inline_identifiers: {
      source: sourceInlineIds.size,
      retained: sourceInlineIds.size,
      missing: 0,
      retention_pct: 100,
    },
    headings: {
      source: sourceHeadings.length,
      translated: 0,
      hierarchy_match: true,
    },
    tables: {
      source: sourceTables.length,
      translated: 0,
      column_match: true,
      has_malformed_row: false,
    },
    urls: {
      source: sourceUrls.size,
      missing: 0,
      extra: 0,
      match_pct: 100,
    },
    relative_links: {
      source: sourceRelLinks.size,
      missing: 0,
      extra: 0,
    },
    html_tags_balanced: true,
    callouts_match: true,
    untranslated_alt_count: 0,
    untranslated_summary_count: 0,
    cjk_hard_wrap_count: 0,
  };

  if (!content.trim()) {
    errors.push(`${tag}[${lang}]: translation content is empty`);
    return { errors, warnings, metrics };
  }

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      errors.push(`${tag}[${lang}]: contains forbidden ${rule.name}`);
    }
  }

  errors.push(...checkTranslationSubstance(tag, lang, sourceLang, srcText, content));

  const structure = parseMarkdownStructure(content);
  metrics.code_blocks.translated = structure.blockCount;
  metrics.code_blocks.unclosed = structure.unclosed;

  if (structure.unclosed) {
    errors.push(`${tag}[${lang}]: unclosed fenced code block detected`);
  } else if (srcText && structure.blockCount !== sourceStructure.blockCount) {
    warnings.push(
      `${tag}[${lang}]: fenced code block count mismatch (source=${sourceStructure.blockCount}, translated=${structure.blockCount})`
    );
  } else if (srcText) {
    const langDiffs = [];
    const lineDiffs = [];
    for (let i = 0; i < structure.blocks.length; i++) {
      const sBlock = sourceStructure.blocks[i];
      const tBlock = structure.blocks[i];
      if (sBlock.lang !== tBlock.lang) {
        langDiffs.push(`#${i + 1}:${sBlock.lang || "(none)"}->${tBlock.lang || "(none)"}`);
      }
      if (sBlock.nonEmptyCount > 0 && tBlock.nonEmptyCount === 0) {
        errors.push(`${tag}[${lang}]: fenced code block #${i + 1} is empty (source has ${sBlock.nonEmptyCount} lines)`);
      } else if (
        sBlock.nonEmptyCount >= 5 &&
        Math.abs(tBlock.nonEmptyCount - sBlock.nonEmptyCount) / sBlock.nonEmptyCount > 0.3
      ) {
        lineDiffs.push(`#${i + 1}(${sBlock.lang || "text"}:${sBlock.nonEmptyCount}->${tBlock.nonEmptyCount})`);
      }
    }
    metrics.code_blocks.lang_mismatches = langDiffs.length;
    metrics.code_blocks.line_drifts = lineDiffs.length;
    if (langDiffs.length > 0) {
      warnings.push(`${tag}[${lang}]: fenced code block language mismatch (${langDiffs.slice(0, 3).join(", ")}${langDiffs.length > 3 ? " ..." : ""})`);
    }
    if (lineDiffs.length > 0) {
      warnings.push(`${tag}[${lang}]: fenced code block line-count drift (${lineDiffs.slice(0, 3).join(", ")}${lineDiffs.length > 3 ? " ..." : ""})`);
    }
  }

  if (srcText && sourceInlineIds.size > 0) {
    const transInlineIds = extractInlineCodeIdentifiers(structure.prose);
    const missingIds = [...sourceInlineIds].filter((tok) => !transInlineIds.has(tok));
    metrics.inline_identifiers.missing = missingIds.length;
    metrics.inline_identifiers.retained = sourceInlineIds.size - missingIds.length;
    metrics.inline_identifiers.retention_pct = Number(
      (((sourceInlineIds.size - missingIds.length) / sourceInlineIds.size) * 100).toFixed(1)
    );
    if (missingIds.length > 0) {
      const sample = missingIds.slice(0, 4).join(", ");
      warnings.push(
        `${tag}[${lang}]: missing inline code identifier(s) (${missingIds.length}): ${sample}${missingIds.length > 4 ? " ..." : ""}`
      );
    }
  }

  if (srcText && sourceHeadings.length > 0) {
    const transHeadings = extractHeadings(structure.prose);
    metrics.headings.translated = transHeadings.length;
    if (transHeadings.length !== sourceHeadings.length) {
      metrics.headings.hierarchy_match = false;
      warnings.push(`${tag}[${lang}]: heading count mismatch (source=${sourceHeadings.length}, translated=${transHeadings.length})`);
    } else if (transHeadings.join(",") !== sourceHeadings.join(",")) {
      metrics.headings.hierarchy_match = false;
      warnings.push(`${tag}[${lang}]: heading level hierarchy mismatch vs source`);
    }
  }

  if (srcText) {
    const transTables = extractTables(structure.prose);
    metrics.tables.translated = transTables.length;
    if (transTables.length !== sourceTables.length) {
      metrics.tables.column_match = false;
      warnings.push(`${tag}[${lang}]: Markdown table count mismatch (source=${sourceTables.length}, translated=${transTables.length})`);
    } else {
      for (let i = 0; i < transTables.length; i++) {
        if (transTables[i].cols !== sourceTables[i].cols) {
          metrics.tables.column_match = false;
          warnings.push(
            `${tag}[${lang}]: Markdown table #${i + 1} column count mismatch (source=${sourceTables[i].cols}, translated=${transTables[i].cols})`
          );
          break;
        }
      }
    }
    if (transTables.some((t) => t.badRow) && !sourceTables.some((t) => t.badRow)) {
      metrics.tables.has_malformed_row = true;
      warnings.push(`${tag}[${lang}]: malformed Markdown table row detected (column count differs from header)`);
    }
  }

  if (srcText && sourceHtmlTags) {
    const transHtmlTags = countStructuralHtmlTags(structure.prose);
    for (const htmlTag of STRUCTURAL_HTML_TAGS) {
      const s = sourceHtmlTags[htmlTag];
      const t = transHtmlTags[htmlTag];
      if (t.open !== s.open || t.close !== s.close) {
        metrics.html_tags_balanced = false;
        warnings.push(
          `${tag}[${lang}]: <${htmlTag}> tag count mismatch (source=${s.open}/${s.close}, translated=${t.open}/${t.close})`
        );
      }
    }
  }

  const callouts = countCallouts(content);
  for (const [type, expectedCount] of Object.entries(sourceCallouts)) {
    const actualCount = callouts[type] || 0;
    if (actualCount !== expectedCount) {
      metrics.callouts_match = false;
      errors.push(`${tag}[${lang}]: GitHub callout [!${type}] count mismatch (source=${expectedCount}, translated=${actualCount})`);
    }
  }

  if (srcText.length >= 400) {
    const ratio = content.length / srcText.length;
    if (ratio < 0.25) {
      warnings.push(`${tag}[${lang}]: suspiciously short translation (${Math.round(ratio * 100)}% of source length)`);
    }
  }

  if (srcText) {
    const transUrls = extractUrls(content);
    const missingUrls = [...sourceUrls].filter((u) => !transUrls.has(u));
    const extraUrls = [...transUrls].filter((u) => !sourceUrls.has(u));
    metrics.urls.missing = missingUrls.length;
    metrics.urls.extra = extraUrls.length;
    if (sourceUrls.size > 0) {
      metrics.urls.match_pct = Number((((sourceUrls.size - missingUrls.length) / sourceUrls.size) * 100).toFixed(1));
    }
    if (missingUrls.length > 0 || extraUrls.length > 0) {
      const parts = [];
      if (missingUrls.length > 0) {
        const sample = missingUrls.slice(0, 3).join(", ");
        parts.push(`missing(${missingUrls.length}): ${sample}${missingUrls.length > 3 ? " ..." : ""}`);
      }
      if (extraUrls.length > 0) {
        const sample = extraUrls.slice(0, 3).join(", ");
        parts.push(`extra(${extraUrls.length}): ${sample}${extraUrls.length > 3 ? " ..." : ""}`);
      }
      warnings.push(`${tag}[${lang}]: URL mismatch (${parts.join("; ")})`);
    }

    const transRelLinks = extractRelativeLinks(structure.prose);
    const missingRels = [...sourceRelLinks].filter((u) => !transRelLinks.has(u));
    const extraRels = [...transRelLinks].filter((u) => !sourceRelLinks.has(u));
    metrics.relative_links.missing = missingRels.length;
    metrics.relative_links.extra = extraRels.length;
    if (missingRels.length > 0 || extraRels.length > 0) {
      const parts = [];
      if (missingRels.length > 0) {
        const sample = missingRels.slice(0, 3).join(", ");
        parts.push(`missing(${missingRels.length}): ${sample}${missingRels.length > 3 ? " ..." : ""}`);
      }
      if (extraRels.length > 0) {
        const sample = extraRels.slice(0, 3).join(", ");
        parts.push(`extra(${extraRels.length}): ${sample}${extraRels.length > 3 ? " ..." : ""}`);
      }
      warnings.push(`${tag}[${lang}]: relative path mismatch (${parts.join("; ")})`);
    }

    const transUnmatchedBackticks = findUnmatchedBackticks(structure.nonFenceLines);
    if (transUnmatchedBackticks.length > sourceUnmatchedBackticks.length) {
      const first = transUnmatchedBackticks[0];
      errors.push(
        `${tag}[${lang}]: unmatched inline backtick detected (source=${sourceUnmatchedBackticks.length}, translated=${transUnmatchedBackticks.length}, first at L${first.line}: "${first.snippet}")`
      );
    }

    const { alts: untranslatedAlts, summaries: untranslatedSummaries } = findUntranslatedLongAltAndSummary(
      structure.nonFenceLines,
      sourceCleanText,
      lang,
      sourceLang
    );
    metrics.untranslated_alt_count = untranslatedAlts.length;
    metrics.untranslated_summary_count = untranslatedSummaries.length;
    if (untranslatedAlts.length > 0) {
      const sample = untranslatedAlts[0].slice(0, 70);
      warnings.push(
        `${tag}[${lang}]: untranslated long image alt (${untranslatedAlts.length}): "${sample}${untranslatedAlts[0].length > 70 ? "..." : ""}"`
      );
    }
    if (untranslatedSummaries.length > 0) {
      const sample = untranslatedSummaries[0].slice(0, 70);
      warnings.push(
        `${tag}[${lang}]: untranslated long <summary> (${untranslatedSummaries.length}): "${sample}${untranslatedSummaries[0].length > 70 ? "..." : ""}"`
      );
    }
  }

  if (lang === "zh" || lang === "ja") {
    const wrapLines = findCjkHardWraps(structure.nonFenceLines, lang);
    metrics.cjk_hard_wrap_count = wrapLines.length;
    if (wrapLines.length > 0) {
      const sampleLines = wrapLines.slice(0, 5).map((n) => `L${n}`).join(", ");
      warnings.push(
        `${tag}[${lang}]: ${lang} prose contains ${wrapLines.length} hard-wrapped line break(s) (${sampleLines}${wrapLines.length > 5 ? " ..." : ""})`
      );
    }
  }

  return { errors, warnings, metrics };
}

export function validateRepo({ owner, repo }, registryEntry, supportedLangs, options = {}) {
  const errors = [];
  const warnings = [];
  const tag = `${owner}/${repo}`;
  const reposRoot = options.reposDir || REPOS_DIR;
  const repoDir = path.join(reposRoot, owner, repo);
  const metaPath = path.join(repoDir, "meta.json");
  const sourcePath = path.join(repoDir, "source", "README.md");
  const translationsDir = path.join(repoDir, "translations");
  const langFilter = Array.isArray(options.langs) && options.langs.length > 0 ? options.langs : null;

  if (!fs.existsSync(metaPath)) {
    errors.push(`${tag}: missing meta.json`);
    return { errors, warnings };
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  } catch (e) {
    errors.push(`${tag}: invalid JSON in meta.json (${e.message})`);
    return { errors, warnings };
  }

  if (meta.schema_version !== 1) errors.push(`${tag}: meta.json schema_version must be 1`);
  if (meta.owner !== owner) errors.push(`${tag}: meta.json owner "${meta.owner}" != directory "${owner}"`);
  if (meta.repo !== repo) errors.push(`${tag}: meta.json repo "${meta.repo}" != directory "${repo}"`);
  if (typeof meta.default_branch !== "string" || !meta.default_branch) errors.push(`${tag}: invalid default_branch`);
  if (typeof meta.stargazers_count !== "number" || meta.stargazers_count < 0) errors.push(`${tag}: invalid stargazers_count`);
  if (!Array.isArray(meta.topics)) errors.push(`${tag}: topics must be an array`);
  if (typeof meta.featured !== "boolean") errors.push(`${tag}: featured must be boolean`);
  if (typeof meta.has_zdoc_link !== "boolean") errors.push(`${tag}: has_zdoc_link must be boolean`);

  const src = meta.source || {};
  const validSourceLang = VALID_LANGS.has(src.lang) || src.lang === "und";
  if (!validSourceLang) errors.push(`${tag}: invalid source.lang "${src.lang}"`);
  if (typeof src.path !== "string" || !src.path) errors.push(`${tag}: missing source.path`);
  if (typeof src.sha !== "string" || !src.sha) errors.push(`${tag}: missing source.sha`);
  if (!isIsoDate(src.committed_at)) errors.push(`${tag}: invalid source.committed_at "${src.committed_at}"`);

  let sourceMd = "";
  if (!fs.existsSync(sourcePath)) {
    errors.push(`${tag}: missing source/README.md`);
  } else {
    sourceMd = fs.readFileSync(sourcePath, "utf8");
    if (!sourceMd.trim()) errors.push(`${tag}: source/README.md is empty`);
  }

  const sourceStructure = sourceMd
    ? parseMarkdownStructure(sourceMd)
    : { prose: "", nonFenceLines: [], blocks: [], blockCount: 0, unclosed: false };
  const sourceCleanText = sourceMd ? stripHtmlCommentsPreserveLines(sourceStructure.nonFenceLines.join("\n")) : "";
  const sourceUnmatchedBackticks = sourceMd ? findUnmatchedBackticks(sourceStructure.nonFenceLines) : [];
  const sourceCallouts = sourceMd ? countCallouts(sourceMd) : {};
  const sourceUrls = sourceMd ? extractUrls(sourceMd) : new Set();
  const sourceInlineIds = sourceMd ? extractInlineCodeIdentifiers(sourceStructure.prose) : new Set();
  const sourceHeadings = sourceMd ? extractHeadings(sourceStructure.prose) : [];
  const sourceTables = sourceMd ? extractTables(sourceStructure.prose) : [];
  const sourceRelLinks = sourceMd ? extractRelativeLinks(sourceStructure.prose) : new Set();
  const sourceHtmlTags = sourceMd ? countStructuralHtmlTags(sourceStructure.prose) : null;

  // Expected target languages
  const baseLangs =
    Array.isArray(registryEntry?.target_langs) && registryEntry.target_langs.length > 0 ? registryEntry.target_langs : supportedLangs;
  const expectedTargets = baseLangs.filter((l) => l !== src.lang).sort();

  // Check descriptions (skipped in --lang subset content-check mode; enforced in full repo validation)
  if (!langFilter) {
    if (!meta.descriptions || typeof meta.descriptions !== "object") {
      errors.push(`${tag}: missing descriptions object`);
    } else {
      if (src.lang && src.lang !== "und" && typeof meta.descriptions[src.lang] !== "string") {
        errors.push(`${tag}: descriptions missing source lang "${src.lang}"`);
      }
      const hasSrcDesc = src.lang && typeof meta.descriptions[src.lang] === "string" && meta.descriptions[src.lang].trim().length > 0;
      const expectedTargetSet = new Set(expectedTargets);
      for (const lang of expectedTargets) {
        if (typeof meta.descriptions[lang] !== "string") {
          errors.push(`${tag}: descriptions missing target lang "${lang}"`);
        } else if (hasSrcDesc && !meta.descriptions[lang].trim()) {
          warnings.push(`${tag}[${lang}]: descriptions.${lang} is empty while source description is non-empty`);
        }
      }
      for (const lang of supportedLangs) {
        if (lang === src.lang || expectedTargetSet.has(lang)) continue;
        if (typeof meta.descriptions[lang] !== "string") {
          warnings.push(`${tag}: descriptions missing supported lang "${lang}" (all ${supportedLangs.length} languages should be populated)`);
        } else if (hasSrcDesc && !meta.descriptions[lang].trim()) {
          warnings.push(`${tag}[${lang}]: descriptions.${lang} is empty while source description is non-empty`);
        }
      }
      const descQuality = validateDescriptionsQuality(tag, meta.descriptions);
      errors.push(...descQuality.errors);
      warnings.push(...descQuality.warnings);
    }
  }

  // Check translations metadata vs filesystem
  const transMeta = meta.translations && typeof meta.translations === "object" ? meta.translations : null;
  if (!transMeta) {
    errors.push(`${tag}: missing translations object`);
    return { errors, warnings };
  }

  if (src.lang && transMeta[src.lang]) {
    errors.push(`${tag}: translations must NOT contain source.lang "${src.lang}"`);
  }

  let langsToValidate = [];
  if (langFilter) {
    for (const lang of langFilter) {
      if (!VALID_LANGS.has(lang)) {
        errors.push(`${tag}: unsupported --lang "${lang}"`);
        continue;
      }
      if (lang === src.lang) {
        errors.push(`${tag}: --lang "${lang}" matches source.lang`);
        continue;
      }
      langsToValidate.push(lang);
    }
  } else {
    const diskFiles = fs.existsSync(translationsDir)
      ? fs
          .readdirSync(translationsDir)
          .filter((f) => f.endsWith(".md"))
          .map((f) => f.slice(0, -3))
      : [];
    const diskSet = new Set(diskFiles);
    const metaKeys = Object.keys(transMeta);
    const metaSet = new Set(metaKeys);

    for (const lang of diskSet) {
      if (!VALID_LANGS.has(lang)) errors.push(`${tag}: unsupported translation file translations/${lang}.md`);
      if (lang === src.lang) errors.push(`${tag}: translations/${lang}.md should not exist for source.lang`);
      if (!metaSet.has(lang)) errors.push(`${tag}: orphan file translations/${lang}.md not declared in meta.json`);
    }

    for (const lang of expectedTargets) {
      if (!metaSet.has(lang)) {
        errors.push(`${tag}: missing target language "${lang}" in meta.json.translations`);
      }
    }
    langsToValidate = metaKeys;
  }

  for (const lang of langsToValidate) {
    if (!VALID_LANGS.has(lang)) {
      errors.push(`${tag}: unsupported lang "${lang}" in meta.json.translations`);
      continue;
    }
    const entryMeta = transMeta[lang];
    if (!langFilter || entryMeta !== undefined) {
      if (!entryMeta || typeof entryMeta.source_sha !== "string" || !entryMeta.source_sha) {
        errors.push(`${tag}[${lang}]: missing source_sha`);
      } else if (src.sha && entryMeta.source_sha !== src.sha) {
        errors.push(`${tag}[${lang}]: source_sha (${entryMeta.source_sha.slice(0, 7)}) != source.sha (${src.sha.slice(0, 7)})`);
      }
      if (!isIsoDate(entryMeta?.translated_at)) {
        errors.push(`${tag}[${lang}]: invalid translated_at "${entryMeta?.translated_at}"`);
      }
    }

    const mdPath = path.join(translationsDir, `${lang}.md`);
    if (!fs.existsSync(mdPath)) {
      errors.push(`${tag}[${lang}]: missing file translations/${lang}.md`);
      continue;
    }

    const content = fs.readFileSync(mdPath, "utf8");
    if (!content.trim()) {
      errors.push(`${tag}[${lang}]: translations/${lang}.md is empty`);
      continue;
    }

    // Forbidden patterns
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        errors.push(`${tag}[${lang}]: contains forbidden ${rule.name}`);
      }
    }

    // Untranslated copy & target script sanity check
    errors.push(...checkTranslationSubstance(tag, lang, src.lang, sourceMd, content));

    // Fenced code block balance, language tags, and structural parity
    const structure = parseMarkdownStructure(content);
    if (structure.unclosed) {
      errors.push(`${tag}[${lang}]: unclosed fenced code block detected`);
    } else if (sourceMd && structure.blockCount !== sourceStructure.blockCount) {
      warnings.push(
        `${tag}[${lang}]: fenced code block count mismatch (source=${sourceStructure.blockCount}, translated=${structure.blockCount})`
      );
    } else if (sourceMd) {
      const langDiffs = [];
      const lineDiffs = [];
      for (let i = 0; i < structure.blocks.length; i++) {
        const sBlock = sourceStructure.blocks[i];
        const tBlock = structure.blocks[i];
        if (sBlock.lang !== tBlock.lang) {
          langDiffs.push(`#${i + 1}:${sBlock.lang || "(none)"}->${tBlock.lang || "(none)"}`);
        }
        if (sBlock.nonEmptyCount > 0 && tBlock.nonEmptyCount === 0) {
          errors.push(`${tag}[${lang}]: fenced code block #${i + 1} is empty (source has ${sBlock.nonEmptyCount} lines)`);
        } else if (
          sBlock.nonEmptyCount >= 5 &&
          Math.abs(tBlock.nonEmptyCount - sBlock.nonEmptyCount) / sBlock.nonEmptyCount > 0.3
        ) {
          lineDiffs.push(`#${i + 1}(${sBlock.lang || "text"}:${sBlock.nonEmptyCount}->${tBlock.nonEmptyCount})`);
        }
      }
      if (langDiffs.length > 0) {
        warnings.push(`${tag}[${lang}]: fenced code block language mismatch (${langDiffs.slice(0, 3).join(", ")}${langDiffs.length > 3 ? " ..." : ""})`);
      }
      if (lineDiffs.length > 0) {
        warnings.push(`${tag}[${lang}]: fenced code block line-count drift (${lineDiffs.slice(0, 3).join(", ")}${lineDiffs.length > 3 ? " ..." : ""})`);
      }
    }

    // Inline code identifier preservation (CLI flags, paths, camelCase/PascalCase, env vars, etc.)
    if (sourceMd && sourceInlineIds.size > 0) {
      const transInlineIds = extractInlineCodeIdentifiers(structure.prose);
      const missingIds = [...sourceInlineIds].filter((tok) => !transInlineIds.has(tok));
      if (missingIds.length > 0) {
        const sample = missingIds.slice(0, 4).join(", ");
        warnings.push(
          `${tag}[${lang}]: missing inline code identifier(s) (${missingIds.length}): ${sample}${missingIds.length > 4 ? " ..." : ""}`
        );
      }
    }

    // Heading count & level hierarchy parity
    if (sourceMd && sourceHeadings.length > 0) {
      const transHeadings = extractHeadings(structure.prose);
      if (transHeadings.length !== sourceHeadings.length) {
        warnings.push(`${tag}[${lang}]: heading count mismatch (source=${sourceHeadings.length}, translated=${transHeadings.length})`);
      } else if (transHeadings.join(",") !== sourceHeadings.join(",")) {
        warnings.push(`${tag}[${lang}]: heading level hierarchy mismatch vs source`);
      }
    }

    // Markdown table count, column parity & malformed row check
    if (sourceMd) {
      const transTables = extractTables(structure.prose);
      if (transTables.length !== sourceTables.length) {
        warnings.push(`${tag}[${lang}]: Markdown table count mismatch (source=${sourceTables.length}, translated=${transTables.length})`);
      } else {
        for (let i = 0; i < transTables.length; i++) {
          if (transTables[i].cols !== sourceTables[i].cols) {
            warnings.push(
              `${tag}[${lang}]: Markdown table #${i + 1} column count mismatch (source=${sourceTables[i].cols}, translated=${transTables[i].cols})`
            );
            break;
          }
        }
      }
      if (transTables.some((t) => t.badRow) && !sourceTables.some((t) => t.badRow)) {
        warnings.push(`${tag}[${lang}]: malformed Markdown table row detected (column count differs from header)`);
      }
    }

    // Structural HTML tag open/close parity (<details>, <summary>, <picture>, <table>)
    if (sourceMd && sourceHtmlTags) {
      const transHtmlTags = countStructuralHtmlTags(structure.prose);
      for (const htmlTag of STRUCTURAL_HTML_TAGS) {
        const s = sourceHtmlTags[htmlTag];
        const t = transHtmlTags[htmlTag];
        if (t.open !== s.open || t.close !== s.close) {
          warnings.push(
            `${tag}[${lang}]: <${htmlTag}> tag count mismatch (source=${s.open}/${s.close}, translated=${t.open}/${t.close})`
          );
        }
      }
    }

    // GitHub Callout preservation
    const callouts = countCallouts(content);
    for (const [type, expectedCount] of Object.entries(sourceCallouts)) {
      const actualCount = callouts[type] || 0;
      if (actualCount !== expectedCount) {
        errors.push(`${tag}[${lang}]: GitHub callout [!${type}] count mismatch (source=${expectedCount}, translated=${actualCount})`);
      }
    }

    // Length truncation heuristic (warn if translated is < 25% of source char length on non-trivial READMEs)
    if (sourceMd.length >= 400) {
      const ratio = content.length / sourceMd.length;
      if (ratio < 0.25) {
        warnings.push(`${tag}[${lang}]: suspiciously short translation (${Math.round(ratio * 100)}% of source length)`);
      }
    }

    // URL consistency check (warn on missing or altered/extra URLs compared to source)
    if (sourceMd) {
      const transUrls = extractUrls(content);
      const missingUrls = [...sourceUrls].filter((u) => !transUrls.has(u));
      const extraUrls = [...transUrls].filter((u) => !sourceUrls.has(u));
      if (missingUrls.length > 0 || extraUrls.length > 0) {
        const parts = [];
        if (missingUrls.length > 0) {
          const sample = missingUrls.slice(0, 3).join(", ");
          parts.push(`missing(${missingUrls.length}): ${sample}${missingUrls.length > 3 ? " ..." : ""}`);
        }
        if (extraUrls.length > 0) {
          const sample = extraUrls.slice(0, 3).join(", ");
          parts.push(`extra(${extraUrls.length}): ${sample}${extraUrls.length > 3 ? " ..." : ""}`);
        }
        warnings.push(`${tag}[${lang}]: URL mismatch (${parts.join("; ")})`);
      }

      // Relative link & image path consistency check
      const transRelLinks = extractRelativeLinks(structure.prose);
      const missingRels = [...sourceRelLinks].filter((u) => !transRelLinks.has(u));
      const extraRels = [...transRelLinks].filter((u) => !sourceRelLinks.has(u));
      if (missingRels.length > 0 || extraRels.length > 0) {
        const parts = [];
        if (missingRels.length > 0) {
          const sample = missingRels.slice(0, 3).join(", ");
          parts.push(`missing(${missingRels.length}): ${sample}${missingRels.length > 3 ? " ..." : ""}`);
        }
        if (extraRels.length > 0) {
          const sample = extraRels.slice(0, 3).join(", ");
          parts.push(`extra(${extraRels.length}): ${sample}${extraRels.length > 3 ? " ..." : ""}`);
        }
        warnings.push(`${tag}[${lang}]: relative path mismatch (${parts.join("; ")})`);
      }

      // Unmatched inline backtick check (CommonMark block-level code span parity)
      const transUnmatchedBackticks = findUnmatchedBackticks(structure.nonFenceLines);
      if (transUnmatchedBackticks.length > sourceUnmatchedBackticks.length) {
        const first = transUnmatchedBackticks[0];
        errors.push(
          `${tag}[${lang}]: unmatched inline backtick detected (source=${sourceUnmatchedBackticks.length}, translated=${transUnmatchedBackticks.length}, first at L${first.line}: "${first.snippet}")`
        );
      }

      // Untranslated long image alt / long <summary> text check
      const { alts: untranslatedAlts, summaries: untranslatedSummaries } = findUntranslatedLongAltAndSummary(
        structure.nonFenceLines,
        sourceCleanText,
        lang,
        src.lang
      );
      if (untranslatedAlts.length > 0) {
        const sample = untranslatedAlts[0].slice(0, 70);
        warnings.push(
          `${tag}[${lang}]: untranslated long image alt (${untranslatedAlts.length}): "${sample}${untranslatedAlts[0].length > 70 ? "..." : ""}"`
        );
      }
      if (untranslatedSummaries.length > 0) {
        const sample = untranslatedSummaries[0].slice(0, 70);
        warnings.push(
          `${tag}[${lang}]: untranslated long <summary> (${untranslatedSummaries.length}): "${sample}${untranslatedSummaries[0].length > 70 ? "..." : ""}"`
        );
      }
    }

    // CJK soft line-break check (zh/ja prose paragraphs should not keep 80-col hard wraps)
    if (lang === "zh" || lang === "ja") {
      const wrapLines = findCjkHardWraps(structure.nonFenceLines, lang);
      if (wrapLines.length > 0) {
        const sampleLines = wrapLines.slice(0, 5).map((n) => `L${n}`).join(", ");
        warnings.push(
          `${tag}[${lang}]: ${lang} prose contains ${wrapLines.length} hard-wrapped line break(s) (${sampleLines}${wrapLines.length > 5 ? " ..." : ""})`
        );
      }
    }
  }

  return { errors, warnings };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error("ERROR: registry.json not found.");
    process.exit(1);
  }

  let rawRegistryText;
  let registry;
  try {
    rawRegistryText = fs.readFileSync(REGISTRY_PATH, "utf8");
    registry = JSON.parse(rawRegistryText);
  } catch (e) {
    console.error(`ERROR: invalid registry.json (${e.message})`);
    process.exit(1);
  }

  if (registry.schema_version !== 1) errors.push("registry.json: schema_version must be 1");
  const supportedLangs = registry.supported_langs;
  if (!Array.isArray(supportedLangs) || supportedLangs.length === 0) {
    errors.push("registry.json: supported_langs must be a non-empty array");
  }
  if (rawRegistryText.replace(/\r\n/g, "\n") !== formatRegistry(registry)) {
    warnings.push(
      "registry.json: formatting drifted from compact single-line formatRegistry() layout (use official scripts or formatRegistry() to restore)"
    );
  }

  const registryMap = new Map();
  const aliasMap = new Map();
  for (const r of registry.repos || []) {
    const slug = `${r.owner}/${r.repo}`;
    const key = slug.toLowerCase();
    if (registryMap.has(key)) errors.push(`registry.json: duplicate repo ${slug}`);
    if (r.auto_sync !== undefined && typeof r.auto_sync !== "boolean") {
      errors.push(`registry.json: ${slug} auto_sync must be a boolean`);
    }
    if (r.preview_since !== undefined && (typeof r.preview_since !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(r.preview_since))) {
      errors.push(`registry.json: ${slug} preview_since must be YYYY-MM-DD`);
    }
    if (r.origin !== undefined && (typeof r.origin !== "string" || !/^[a-z0-9_-]{1,32}$/.test(r.origin))) {
      errors.push(`registry.json: ${slug} origin must be a lowercase slug (e.g. "trending")`);
    }
    registryMap.set(key, r);
  }
  for (const r of registry.repos || []) {
    if (r.aliases === undefined) continue;
    const slug = `${r.owner}/${r.repo}`;
    const canonicalKey = slug.toLowerCase();
    if (!Array.isArray(r.aliases)) {
      errors.push(`registry.json: ${slug} aliases must be an array of "owner/repo" strings`);
      continue;
    }
    for (const rawAlias of r.aliases) {
      if (typeof rawAlias !== "string" || !/^[^/\s]+\/[^/\s]+$/.test(rawAlias)) {
        errors.push(`registry.json: ${slug} has invalid alias "${rawAlias}"`);
        continue;
      }
      const aliasKey = rawAlias.toLowerCase();
      if (aliasKey === canonicalKey) {
        errors.push(`registry.json: ${slug} alias "${rawAlias}" duplicates its own canonical name`);
      } else if (registryMap.has(aliasKey)) {
        errors.push(`registry.json: ${slug} alias "${rawAlias}" collides with an existing repo`);
      } else if (aliasMap.has(aliasKey)) {
        errors.push(`registry.json: duplicate alias "${rawAlias}" (also declared on ${aliasMap.get(aliasKey)})`);
      } else {
        aliasMap.set(aliasKey, slug);
      }
    }
  }

  let targets = [];
  if (args.repos.length > 0) {
    for (const raw of args.repos) {
      const [owner, repo] = raw.split("/");
      const entry = registryMap.get(raw.toLowerCase());
      targets.push({ owner: entry?.owner || owner, repo: entry?.repo || repo });
    }
  } else if (args.strict) {
    targets = (registry.repos || []).filter((r) => r.enabled !== false).map((r) => ({ owner: r.owner, repo: r.repo }));
  } else {
    targets = discoverExistingRepos();
  }

  for (const t of targets) {
    const entry = registryMap.get(`${t.owner}/${t.repo}`.toLowerCase());
    const res = validateRepo(t, entry, supportedLangs || [...VALID_LANGS], {
      langs: args.langs,
    });
    errors.push(...res.errors);
    warnings.push(...res.warnings);
  }

  if (args.json) {
    console.log(
      JSON.stringify(
        {
          validated: targets.length,
          errors,
          warnings,
          ok: errors.length === 0,
        },
        null,
        2
      )
    );
    if (errors.length > 0) process.exit(1);
    return;
  }

  console.log(`Validated ${targets.length} repo(s): ${errors.length} error(s), ${warnings.length} warning(s).`);

  if (warnings.length > 0) {
    console.log("\nWarnings:");
    for (const w of warnings) console.log(`  [WARN]  ${w}`);
  }
  if (errors.length > 0) {
    console.log("\nErrors:");
    for (const e of errors) console.log(`  [ERROR] ${e}`);
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
