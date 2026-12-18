#!/usr/bin/env node
/**
 * Deterministic git diff analyzer for incremental README updates.
 * Evaluates whether a repository's uncommitted `source/README.md` diff qualifies
 * to skip the independent review pass (lightweight non-prose or tiny edit)
 * or requires full independent review.
 *
 * Usage:
 *   node content/scripts/diff-summary.mjs --repo owner/repo [--json]
 *   node content/scripts/diff-summary.mjs --repo owner/repo --staged [--json]
 */

import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REPO_ROOT, findRegistryEntry, readRegistry } from "./lib/registry.mjs";

const MAX_SKIP_PROSE_LINES = 5;
const MAX_SKIP_PROSE_WORDS = 80;
const MAX_SKIP_PROSE_CHARS = 300;

export function parseArgs(argv) {
  const args = { repo: "", staged: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) args.repo = argv[++i].trim();
    else if (a === "--staged") args.staged = true;
    else if (a === "--json") args.json = true;
  }
  return args;
}

function stripNonProseTokens(line) {
  return String(line || "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/\b[vV]?\d+(?:\.\d+){1,3}(?:[-+][A-Za-z0-9._-]+)?\b/g, " ")
    .replace(/^[\s>*+-]+/, " ")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isHeadingLine(line) {
  const trimmed = String(line || "").trim();
  return /^#{1,6}\s+\S/.test(trimmed) || /<h[1-6]\b[^>]*>/i.test(trimmed);
}

function isSubstantiveProse(cleaned) {
  if (!cleaned) return false;
  // Ignore lines that contain only punctuation, numbers, emojis, or symbols
  return /[\p{L}]/u.test(cleaned);
}

function countWords(text) {
  const latinWords = (text.match(/[A-Za-zÀ-ÖØ-öø-ÿА-Яа-яЁё0-9]+/g) || []).length;
  const cjkChars = (text.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) || []).length;
  return latinWords + Math.ceil(cjkChars / 2);
}

/**
 * Pure diff analyzer over unified `git diff` output for `source/README.md`.
 * Rule parity with daily-maintenance:
 *   Skip review ONLY when:
 *     - has_diff is true
 *     - heading_changed is false
 *     - AND (code_only_or_meta_only is true OR (prose_lines < 5 && prose_words < 80 && prose_chars < 300))
 */
export function analyzeReadmeDiff(diffText) {
  const lines = String(diffText || "").split(/\r?\n/);
  let changedLines = 0;
  let proseLines = 0;
  let proseWords = 0;
  let proseChars = 0;
  let headingChanged = false;

  // Track fence parity inside added/removed hunk streams best-effort
  let inAddedFence = false;
  let inRemovedFence = false;

  for (const raw of lines) {
    if (
      raw.startsWith("diff --git ") ||
      raw.startsWith("index ") ||
      raw.startsWith("--- ") ||
      raw.startsWith("+++ ") ||
      raw.startsWith("@@ ") ||
      raw.startsWith("\\ No newline")
    ) {
      if (raw.startsWith("@@ ")) {
        inAddedFence = false;
        inRemovedFence = false;
      }
      continue;
    }

    const isAdd = raw.startsWith("+");
    const isDel = raw.startsWith("-");
    if (!isAdd && !isDel) continue;

    changedLines++;
    const content = raw.slice(1);
    const trimmed = content.trim();

    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      if (isAdd) inAddedFence = !inAddedFence;
      if (isDel) inRemovedFence = !inRemovedFence;
      continue;
    }

    if ((isAdd && inAddedFence) || (isDel && inRemovedFence)) {
      continue;
    }

    if (isHeadingLine(content)) {
      headingChanged = true;
    }

    const cleaned = stripNonProseTokens(content);
    if (isSubstantiveProse(cleaned)) {
      proseLines++;
      proseWords += countWords(cleaned);
      proseChars += cleaned.length;
    }
  }

  const hasDiff = changedLines > 0;
  const codeOnlyOrMetaOnly = hasDiff && proseLines === 0 && !headingChanged;

  let reviewRecommended = true;
  let reason = "substantive_prose_change";

  if (!hasDiff) {
    reviewRecommended = false;
    reason = "no_diff";
  } else if (headingChanged) {
    reviewRecommended = true;
    reason = "heading_changed";
  } else if (codeOnlyOrMetaOnly) {
    reviewRecommended = false;
    reason = "code_link_badge_or_version_only";
  } else if (
    proseLines < MAX_SKIP_PROSE_LINES &&
    proseWords < MAX_SKIP_PROSE_WORDS &&
    proseChars < MAX_SKIP_PROSE_CHARS
  ) {
    reviewRecommended = false;
    reason = "tiny_prose_change";
  }

  return {
    has_diff: hasDiff,
    changed_lines: changedLines,
    prose_lines: proseLines,
    prose_words: proseWords,
    prose_chars: proseChars,
    heading_changed: headingChanged,
    code_only_or_meta_only: codeOnlyOrMetaOnly,
    review_recommended: reviewRecommended,
    reason,
  };
}

function runGitDiff(relPath, staged) {
  const args = ["diff", ...(staged ? ["--cached"] : []), "--unified=0", "--", relPath];
  const candidates = ["/opt/homebrew/bin/git", "/Library/Developer/CommandLineTools/usr/bin/git", "git"];
  let lastErr = "";
  for (const bin of candidates) {
    const res = spawnSync(bin, args, { cwd: REPO_ROOT, encoding: "utf8" });
    if (!res.error && res.status === 0) {
      return res.stdout || "";
    }
    lastErr = res.stderr || res.error?.message || `exit ${res.status}`;
  }
  throw new Error(`Failed to run git diff for ${relPath}: ${lastErr.trim()}`);
}

function resolveRepoCoords(rawSlug) {
  try {
    const registry = readRegistry();
    const entry = findRegistryEntry(registry, rawSlug);
    if (entry) return { owner: entry.owner, repo: entry.repo };
  } catch {
    // Fallback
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
    console.error("Usage: node content/scripts/diff-summary.mjs --repo owner/repo [--staged] [--json]");
    process.exit(1);
  }

  const { owner, repo } = resolveRepoCoords(args.repo);
  const relPath = `content/repos/${owner}/${repo}/source/README.md`;
  const diffText = runGitDiff(relPath, args.staged);
  const analysis = analyzeReadmeDiff(diffText);
  const payload = { repo: `${owner}/${repo}`, path: relPath, ...analysis };

  if (args.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(
    `[diff-summary] ${payload.repo}: changed_lines=${payload.changed_lines}, prose_lines=${payload.prose_lines}, prose_words=${payload.prose_words}, prose_chars=${payload.prose_chars}, heading_changed=${payload.heading_changed} -> review_recommended=${payload.review_recommended} (${payload.reason})`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error("[diff-summary] Fatal:", err.message || err);
    process.exit(1);
  }
}
