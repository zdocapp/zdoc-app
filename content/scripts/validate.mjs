#!/usr/bin/env node
/**
 * Zero-dependency contract & translation quality validator for zdoc-content.
 *
 * Usage:
 *   node scripts/validate.mjs
 *   node scripts/validate.mjs --repo onlook-dev/onlook
 *   node scripts/validate.mjs --strict
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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

function parseArgs(argv) {
  const args = { repos: [], strict: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i]);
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
        continue;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen && rest === "") {
        inFence = false;
        fenceChar = "";
        fenceLen = 0;
        currentBlock = null;
        continue;
      }
    }

    if (inFence) {
      currentBlock.lines.push(line);
      if (line.trim()) currentBlock.nonEmptyCount++;
    } else {
      proseLines.push(line);
    }
  }

  return {
    prose: proseLines.join("\n"),
    blocks,
    blockCount: blocks.length,
    unclosed: inFence,
  };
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

function validateRepo({ owner, repo }, registryEntry, supportedLangs) {
  const errors = [];
  const warnings = [];
  const tag = `${owner}/${repo}`;
  const repoDir = path.join(REPOS_DIR, owner, repo);
  const metaPath = path.join(repoDir, "meta.json");
  const sourcePath = path.join(repoDir, "source", "README.md");
  const translationsDir = path.join(repoDir, "translations");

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

  const sourceStructure = sourceMd ? parseMarkdownStructure(sourceMd) : { prose: "", blocks: [], blockCount: 0, unclosed: false };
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

  // Check descriptions
  if (!meta.descriptions || typeof meta.descriptions !== "object") {
    errors.push(`${tag}: missing descriptions object`);
  } else {
    if (src.lang && src.lang !== "und" && typeof meta.descriptions[src.lang] !== "string") {
      errors.push(`${tag}: descriptions missing source lang "${src.lang}"`);
    }
    const hasSrcDesc = src.lang && typeof meta.descriptions[src.lang] === "string" && meta.descriptions[src.lang].trim().length > 0;
    for (const lang of expectedTargets) {
      if (typeof meta.descriptions[lang] !== "string") {
        errors.push(`${tag}: descriptions missing target lang "${lang}"`);
      } else if (hasSrcDesc && !meta.descriptions[lang].trim()) {
        warnings.push(`${tag}[${lang}]: descriptions.${lang} is empty while source description is non-empty`);
      }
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

  for (const lang of metaKeys) {
    if (!VALID_LANGS.has(lang)) {
      errors.push(`${tag}: unsupported lang "${lang}" in meta.json.translations`);
      continue;
    }
    const entryMeta = transMeta[lang];
    if (!entryMeta || typeof entryMeta.source_sha !== "string" || !entryMeta.source_sha) {
      errors.push(`${tag}[${lang}]: missing source_sha`);
    } else if (src.sha && entryMeta.source_sha !== src.sha) {
      errors.push(`${tag}[${lang}]: source_sha (${entryMeta.source_sha.slice(0, 7)}) != source.sha (${src.sha.slice(0, 7)})`);
    }
    if (!isIsoDate(entryMeta?.translated_at)) {
      errors.push(`${tag}[${lang}]: invalid translated_at "${entryMeta?.translated_at}"`);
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

  let registry;
  try {
    registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  } catch (e) {
    console.error(`ERROR: invalid registry.json (${e.message})`);
    process.exit(1);
  }

  if (registry.schema_version !== 1) errors.push("registry.json: schema_version must be 1");
  const supportedLangs = registry.supported_langs;
  if (!Array.isArray(supportedLangs) || supportedLangs.length === 0) {
    errors.push("registry.json: supported_langs must be a non-empty array");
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
    const res = validateRepo(t, entry, supportedLangs || [...VALID_LANGS]);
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

main();
