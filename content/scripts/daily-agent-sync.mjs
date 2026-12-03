#!/usr/bin/env node
/**
 * Automated daily sync orchestrator powered by Gemini CLI (headless Agent).
 *
 * Flow per repository:
 *   1. Detect NEW / OUTDATED / INCOMPLETE / RENAMED repos via check-updates.mjs --json
 *   2. Process pure RENAMED repos deterministically (0 LLM tokens, no cap)
 *   3. Enforce dynamic --max-repos and --time-budget-ms soft stop (deferring remainder cleanly)
 *   4. Sync upstream source/README.md + meta.json (--sync-source)
 *   5. Enforce size/diff guard:
 *      - Normal repos (<= --max-bytes): always allowed
 *      - Giant repos (> --max-bytes): allowed for pure OUTDATED incremental updates (no missing_langs)
 *        when upstream diff content <= --max-diff-bytes, using surgical large-file prompt
 *   6. Translate via Gemini CLI:
 *      - Small OUTDATED diffs (<= --parallel-diff-threshold, non-giant): fast single-session incremental patch
 *      - NEW / INCOMPLETE / large OUTDATED diffs / giant incremental updates:
 *        * Phase 0: Lightweight source.lang verification & 9-language descriptions JSON
 *        * Phase 1: Per-language parallel Gemini CLI workers (default 8-way, 20 min/lang, 2.5s stagger)
 *        * Phase 2: Deterministic meta.json.translations update (0 LLM tokens, zero write races)
 *        * Phase 3: Structured validate.mjs --strict --json + 1-round targeted single-language repair
 *   7. Enforce path scope guard (`git status --porcelain -uall` + registry snapshot protection)
 *   8. Enforce strict contract gate (0 errors & 0 warnings)
 *   9. Commit per-repo on pass, or roll back cleanly on failure without blocking other repos
 *
 * Usage:
 *   node content/scripts/daily-agent-sync.mjs --dry-run
 *   node content/scripts/daily-agent-sync.mjs --repo simular-ai/Agent-S
 *   node content/scripts/daily-agent-sync.mjs --max-repos 25 --lang-concurrency 8 --lang-timeout-ms 1200000
 */

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
  ja: "日本語 (Japanese) — polite, natural technical Japanese (keep です/ます or plain style consistent throughout)",
  ko: "한국어 (Korean) — natural technical Korean (keep 합니다/해요 or concise documentation style consistent throughout)",
  pt: "Português (Portuguese) — standard technical Portuguese",
  ru: "Русский (Russian) — standard technical Russian",
  zh: "简体中文 (Simplified Chinese) — professional, fluent technical Chinese with balanced spacing between CJK and ASCII",
};

const MAX_CAPTURE_BYTES = 256 * 1024;
const PHASE0_TIMEOUT_MS = 180000; // 3 min for lightweight metadata + source_lang check
const REPAIR_TIMEOUT_MS = 600000; // 10 min for targeted single-language validation repair
const QUICK_RETRY_THRESHOLD_MS = 300000; // Auto-retry once if a non-429 worker fails quickly (<5 min, e.g. transient 503)
export const RATE_LIMIT_BACKOFF_MS = [30000, 60000, 120000, 240000, 360000]; // 5 escalating rounds: 30s -> 1m -> 2m -> 4m -> 6m (13.5m total)
const RATE_LIMIT_RETRY_CONCURRENCY = 2; // Cool-down retry concurrency to avoid re-triggering burst 429
const RATE_LIMIT_RETRY_STAGGER_MS = 3000;
const RATE_LIMIT_MIN_RUN_HEADROOM_MS = 4 * 60 * 1000; // Stop retrying if <4m left before retry deadline

export function parseArgs(argv) {
  const args = {
    repos: [],
    maxRepos: 25,
    maxBytes: 102400, // 100 KB full-translation guard
    maxDiffBytes: 40960, // 40 KB incremental diff guard for giant READMEs
    timeBudgetMs: 35 * 60 * 1000, // 35 min soft budget before deferring remaining repos
    timeoutMs: 600000, // 10 min for single-session small incremental updates
    langConcurrency: 8, // 8 parallel workers (1 per target language)
    langTimeoutMs: 1200000, // 20 min per language worker
    langStaggerMs: 2500, // 2.5s launch stagger between parallel workers
    parallelDiffThreshold: 4096, // 4 KB diff threshold to switch OUTDATED into per-language parallel mode
    preserveRegistry: false,
    model: process.env.GEMINI_MODEL?.trim() || "",
    dryRun: false,
    reportPath: path.join(REPO_ROOT, ".tmp", "daily-sync-report.json"),
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--repo" && argv[i + 1]) {
      args.repos.push(argv[++i]);
    } else if (a === "--max-repos" && argv[i + 1]) {
      args.maxRepos = Math.max(1, Number(argv[++i]) || 25);
    } else if (a === "--max-bytes" && argv[i + 1]) {
      args.maxBytes = Math.max(1024, Number(argv[++i]) || 102400);
    } else if (a === "--max-diff-bytes" && argv[i + 1]) {
      args.maxDiffBytes = Math.max(1024, Number(argv[++i]) || 40960);
    } else if (a === "--time-budget-ms" && argv[i + 1]) {
      args.timeBudgetMs = Math.max(60000, Number(argv[++i]) || 35 * 60 * 1000);
    } else if (a === "--timeout-ms" && argv[i + 1]) {
      args.timeoutMs = Math.max(30000, Number(argv[++i]) || 600000);
    } else if (a === "--lang-concurrency" && argv[i + 1]) {
      args.langConcurrency = Math.min(8, Math.max(1, Number(argv[++i]) || 8));
    } else if (a === "--lang-timeout-ms" && argv[i + 1]) {
      args.langTimeoutMs = Math.max(60000, Number(argv[++i]) || 1200000);
    } else if (a === "--lang-stagger-ms" && argv[i + 1]) {
      args.langStaggerMs = Math.max(0, Number(argv[++i]) || 2500);
    } else if (a === "--parallel-diff-threshold" && argv[i + 1]) {
      args.parallelDiffThreshold = Math.max(0, Number(argv[++i]) || 4096);
    } else if (a === "--preserve-registry") {
      args.preserveRegistry = true;
    } else if (a === "--model" && argv[i + 1]) {
      args.model = argv[++i].trim();
    } else if (a === "--dry-run") {
      args.dryRun = true;
    } else if (a === "--report" && argv[i + 1]) {
      args.reportPath = path.resolve(REPO_ROOT, argv[++i]);
    }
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

export function isRateLimitResult(res) {
  if (!res || res.status === 0 || res.timedOut) return false;
  const combined = `${res.stderr || ""}\n${res.stdout || ""}`;
  if (/POLICY_DECISION_DENY|safety|blocked/i.test(combined)) return false;
  return /\b429\b|too many requests|rate[- ]?limit(?:ed)?|RESOURCE_EXHAUSTED|quota exceeded|monthly spending cap/i.test(
    combined
  );
}

export async function runWithRateLimitRetry(
  runAttempt,
  {
    label = "gemini",
    backoffSchedule = RATE_LIMIT_BACKOFF_MS,
    deadlineMs = Infinity,
    minHeadroomMs = RATE_LIMIT_MIN_RUN_HEADROOM_MS,
    quickRetryDelayMs = 5000,
    sleepFn = sleep,
    nowFn = Date.now,
    jitterMs = 2000,
  } = {}
) {
  let res = await runAttempt(0);
  if (res.status === 0 || res.timedOut) return res;

  if (!isRateLimitResult(res)) {
    const combined = `${res.stderr || ""}\n${res.stdout || ""}`;
    const isPolicy = /POLICY_DECISION_DENY|safety|blocked/i.test(combined);
    if (!isPolicy && quickRetryDelayMs > 0 && res.elapsedMs < QUICK_RETRY_THRESHOLD_MS) {
      await sleepFn(quickRetryDelayMs);
      res = await runAttempt(1);
    }
    return res;
  }

  for (let i = 0; i < backoffSchedule.length; i++) {
    const round = i + 1;
    const baseWait = backoffSchedule[i];
    const waitMs = baseWait + (jitterMs > 0 ? Math.floor(Math.random() * jitterMs) : 0);
    if (Number.isFinite(deadlineMs) && nowFn() + waitMs + minHeadroomMs > deadlineMs) {
      console.warn(
        `[daily-sync] [${label}] Hit HTTP 429, stopping before retry round ${round}/${backoffSchedule.length} (waiting ${Math.round(waitMs / 1000)}s would exceed retry deadline).`
      );
      break;
    }
    console.warn(
      `[daily-sync] [${label}] Hit HTTP 429; cooling down ${Math.round(waitMs / 1000)}s before retry round ${round}/${backoffSchedule.length}...`
    );
    await sleepFn(waitMs);
    res = await runAttempt(round);
    if (res.status === 0 || res.timedOut || !isRateLimitResult(res)) {
      return res;
    }
  }
  return res;
}

export async function runParallelWithRateLimitRounds(
  langs,
  runOneLang,
  {
    label = "phase",
    concurrency = 8,
    staggerMs = 2500,
    backoffSchedule = RATE_LIMIT_BACKOFF_MS,
    retryConcurrency = RATE_LIMIT_RETRY_CONCURRENCY,
    retryStaggerMs = RATE_LIMIT_RETRY_STAGGER_MS,
    deadlineMs = Infinity,
    minHeadroomMs = RATE_LIMIT_MIN_RUN_HEADROOM_MS,
    sleepFn = sleep,
    nowFn = Date.now,
    jitterMs = 2000,
  } = {}
) {
  const resultsByLang = new Map();
  const initialResults = await runWithConcurrency(langs, concurrency, staggerMs, (lang) =>
    runOneLang(lang, { round: 0, isRateLimitRound: false })
  );
  for (const r of initialResults) resultsByLang.set(r.lang, r);

  for (let i = 0; i < backoffSchedule.length; i++) {
    const round = i + 1;
    const allCurrent = langs.map((l) => resultsByLang.get(l));
    const failed = allCurrent.filter((r) => !r?.ok);
    if (failed.length === 0) break;

    const rateLimited = failed.filter((r) => r.rateLimited);
    const hardFailed = failed.filter((r) => !r.rateLimited);
    if (rateLimited.length === 0) break;
    if (hardFailed.length > 0) {
      console.warn(
        `[daily-sync] [${label}] Skipping 429 retry rounds because non-429 failure(s) already occurred: [${hardFailed.map((f) => f.lang).join(", ")}]`
      );
      break;
    }

    const baseWait = backoffSchedule[i];
    const waitMs = baseWait + (jitterMs > 0 ? Math.floor(Math.random() * jitterMs) : 0);
    if (Number.isFinite(deadlineMs) && nowFn() + waitMs + minHeadroomMs > deadlineMs) {
      console.warn(
        `[daily-sync] [${label}] Stopping before 429 retry round ${round}/${backoffSchedule.length} for [${rateLimited.map((f) => f.lang).join(", ")}] (waiting ${Math.round(waitMs / 1000)}s would exceed retry deadline).`
      );
      break;
    }

    const retryLangs = rateLimited.map((r) => r.lang);
    const effectiveRetryConc = Math.min(retryConcurrency, retryLangs.length);
    console.warn(
      `[daily-sync] [${label}] ${retryLangs.length}/${langs.length} language(s) hit HTTP 429 ([${retryLangs.join(", ")}]); cooling down ${Math.round(waitMs / 1000)}s before retry round ${round}/${backoffSchedule.length} (concurrency=${effectiveRetryConc})...`
    );
    await sleepFn(waitMs);

    const retryResults = await runWithConcurrency(retryLangs, effectiveRetryConc, retryStaggerMs, (lang) =>
      runOneLang(lang, { round, isRateLimitRound: true })
    );
    for (const r of retryResults) resultsByLang.set(r.lang, r);
  }

  return langs.map((l) => resultsByLang.get(l));
}

function appendCapped(current, chunk) {
  const next = current + chunk;
  if (next.length <= MAX_CAPTURE_BYTES) return next;
  return next.slice(-MAX_CAPTURE_BYTES);
}

function terminateChildTree(child, signal) {
  if (!child || !child.pid) return;
  if (process.platform !== "win32") {
    try {
      process.kill(-child.pid, signal);
      return;
    } catch {
      // Fall back to direct child kill if group already exited
    }
  }
  try {
    child.kill(signal);
  } catch {
    // Already exited
  }
}

function runGeminiAsync(geminiArgs, { timeoutMs, label = "gemini" }) {
  return new Promise((resolve) => {
    const startMs = Date.now();
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let settled = false;
    let killTimer = null;

    const child = spawn("gemini", geminiArgs, {
      cwd: REPO_ROOT,
      env: { ...process.env, GEMINI_CLI_TRUST_WORKSPACE: "true" },
      detached: process.platform !== "win32",
      stdio: ["ignore", "pipe", "pipe"],
    });

    const timeoutTimer = setTimeout(() => {
      timedOut = true;
      console.warn(`[daily-sync] [${label}] Timed out after ${Math.round(timeoutMs / 1000)}s; terminating process group...`);
      terminateChildTree(child, "SIGTERM");
      killTimer = setTimeout(() => {
        terminateChildTree(child, "SIGKILL");
      }, 5000);
      killTimer.unref?.();
    }, timeoutMs);
    timeoutTimer.unref?.();

    child.stdout?.on("data", (buf) => {
      stdout = appendCapped(stdout, buf.toString("utf8"));
    });
    child.stderr?.on("data", (buf) => {
      stderr = appendCapped(stderr, buf.toString("utf8"));
    });

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutTimer);
      if (killTimer) clearTimeout(killTimer);
      resolve({
        ...result,
        timedOut,
        stdout,
        stderr,
        elapsedMs: Date.now() - startMs,
      });
    };

    child.on("error", (err) => {
      finish({ status: null, signal: null, error: err });
    });
    child.on("close", (code, signal) => {
      finish({ status: code, signal, error: null });
    });
  });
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

function rollbackRepo(oldSlug, newSlug = oldSlug, touchedRegistry = false) {
  if (touchedRegistry) {
    run("git", ["checkout", "--", "content/registry.json"]);
  }
  const slugs = [...new Set([oldSlug, newSlug].filter(Boolean))];
  for (const slug of slugs) {
    const relDir = `content/repos/${slug}`;
    run("git", ["checkout", "--", relDir]);
    run("git", ["clean", "-fd", relDir]);
    // Clean up empty parent owner directory if brand-new owner failed onboarding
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

function capturePreservedSnapshots(preserveRegistry) {
  const snapshots = new Map();
  const st = run("git", ["status", "--porcelain", "--", "content/registry.json"]);
  if (preserveRegistry || (st.status === 0 && st.stdout.trim().length > 0)) {
    if (fs.existsSync(REGISTRY_PATH)) {
      snapshots.set("content/registry.json", fs.readFileSync(REGISTRY_PATH, "utf8"));
    }
  }
  return snapshots;
}

export function revertStrayChangesOutside(allowedPrefixes, preservedSnapshots = new Map()) {
  const prefixes = Array.isArray(allowedPrefixes) ? allowedPrefixes : [allowedPrefixes];
  // CRITICAL: `-uall` expands untracked directories to individual files so new owner dirs are never `rm -rf`'d.
  const st = run("git", ["-c", "core.quotepath=false", "status", "--porcelain", "-uall"]);
  if (st.status !== 0 || !st.stdout) return [];
  const reverted = [];
  for (const rawLine of st.stdout.split(/\r?\n/)) {
    if (!rawLine.trim()) continue;
    let filePath = rawLine.slice(3).trim().replace(/^"|"$/g, "");
    if (filePath.includes(" -> ")) {
      filePath = filePath.split(" -> ").pop().trim().replace(/^"|"$/g, "");
    }
    if (!filePath || filePath.startsWith(".tmp/")) continue;

    if (preservedSnapshots.has(filePath)) {
      const absPath = path.join(REPO_ROOT, filePath);
      const expected = preservedSnapshots.get(filePath);
      const current = fs.existsSync(absPath) ? fs.readFileSync(absPath, "utf8") : null;
      if (current !== expected) {
        fs.writeFileSync(absPath, expected, "utf8");
        reverted.push(`${filePath} (restored snapshot)`);
      }
      continue;
    }

    if (!prefixes.some((p) => filePath === p || filePath.startsWith(p))) {
      reverted.push(filePath);
      const tracked = run("git", ["ls-files", "--error-unmatch", filePath]).status === 0;
      if (tracked) {
        run("git", ["checkout", "--", filePath]);
      } else {
        fs.rmSync(path.join(REPO_ROOT, filePath), { recursive: true, force: true });
      }
    }
  }
  return reverted;
}

export function measureDiffContentBytes(unifiedDiffText) {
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
  return { diffBytes, addedLines, removedLines };
}

function computeSourceDiff(oldSlug, newSlug, isRenamed, fallbackBytes = 0) {
  const relDir = `content/repos/${newSlug}`;
  const srcPath = path.join(REPO_ROOT, relDir, "source", "README.md");

  if (!isRenamed) {
    const statRes = run("git", ["diff", "--stat", "--", `${relDir}/source/README.md`]);
    const unifiedRes = run("git", ["diff", "--unified=0", "--", `${relDir}/source/README.md`]);
    const metrics = measureDiffContentBytes(unifiedRes.stdout || "");
    return {
      diffStat: (statRes.stdout || "").trim(),
      ...metrics,
      failed: unifiedRes.status !== 0 && !unifiedRes.stdout,
    };
  }

  const oldRes = run("git", ["show", `HEAD:content/repos/${oldSlug}/source/README.md`]);
  if (oldRes.status !== 0) {
    return {
      diffStat: "",
      diffBytes: fallbackBytes,
      addedLines: 0,
      removedLines: 0,
      failed: true,
    };
  }

  const tmpOldPath = path.join(
    os.tmpdir(),
    `zdoc-old-readme-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.md`
  );
  try {
    fs.writeFileSync(tmpOldPath, oldRes.stdout || "", "utf8");
    const statRes = run("git", ["diff", "--no-index", "--stat", "--", tmpOldPath, srcPath]);
    const unifiedRes = run("git", ["diff", "--no-index", "--unified=0", "--", tmpOldPath, srcPath]);
    const metrics = measureDiffContentBytes(unifiedRes.stdout || "");
    return {
      diffStat: (statRes.stdout || "").trim(),
      ...metrics,
      failed: false,
    };
  } finally {
    fs.rmSync(tmpOldPath, { force: true });
  }
}

export function evaluateSizeGuard({ item, sourceBytes, diffInfo, maxBytes, maxDiffBytes }) {
  if (sourceBytes <= maxBytes) {
    return { allowed: true, isLargeFileIncremental: false, reason: "" };
  }

  const kb = (sourceBytes / 1024).toFixed(1);
  const limitKb = (maxBytes / 1024).toFixed(0);
  const missingLangs = item.missing_langs || [];
  const isPureIncremental = item.status === "OUTDATED" && missingLangs.length === 0;

  if (!isPureIncremental) {
    const reason =
      item.status === "OUTDATED"
        ? `README size ${kb} KB exceeds full-translation limit (${limitKb} KB) and has missing languages [${missingLangs.join(", ")}]; recommend manual Agent sync`
        : `README size ${kb} KB exceeds auto-sync limit (${limitKb} KB) for ${item.status}; recommend manual Agent sync`;
    return { allowed: false, isLargeFileIncremental: false, reason };
  }

  const diffBytes = diffInfo ? diffInfo.diffBytes : sourceBytes;
  if (diffInfo?.failed || diffBytes > maxDiffBytes) {
    const diffKb = (diffBytes / 1024).toFixed(1);
    const limitDiffKb = (maxDiffBytes / 1024).toFixed(0);
    const lineSummary =
      diffInfo && !diffInfo.failed ? ` (+${diffInfo.addedLines}/-${diffInfo.removedLines} lines)` : "";
    return {
      allowed: false,
      isLargeFileIncremental: false,
      reason: `Incremental diff size ${diffKb} KB${lineSummary} on ${kb} KB README exceeds auto-sync diff limit (${limitDiffKb} KB); recommend manual Agent sync`,
    };
  }

  return { allowed: true, isLargeFileIncremental: true, reason: "" };
}

function getRegistryEntry(slug) {
  try {
    const reg = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
    const key = slug.toLowerCase();
    const entry = (reg.repos || []).find((r) => `${r.owner}/${r.repo}`.toLowerCase() === key);
    return {
      entry: entry || null,
      supportedLangs: Array.isArray(reg.supported_langs) && reg.supported_langs.length > 0 ? reg.supported_langs : SUPPORTED_LANGS,
    };
  } catch {
    return { entry: null, supportedLangs: SUPPORTED_LANGS };
  }
}

export function extractJsonObject(text) {
  const cleaned = String(text || "")
    .replace(/```json\s*/gi, "")
    .replace(/```/g, "")
    .trim();
  if (!cleaned) return null;

  try {
    const direct = JSON.parse(cleaned);
    if (direct && typeof direct === "object" && !Array.isArray(direct)) return direct;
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

export function groupValidationIssuesByLang(slug, errors, warnings) {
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

function formatGeminiFailure(res, label) {
  if (res.timedOut) {
    const tail = `${res.stderr || ""}\n${res.stdout || ""}`.trim().replace(/\s+/g, " ").slice(-180);
    return `${label}: timed out after ${Math.round(res.elapsedMs / 1000)}s${tail ? ` (last output: ${tail})` : ""}`;
  }
  if (res.error) {
    return `${label}: ${res.error.message}`;
  }
  const combined = `${res.stderr || ""}\n${res.stdout || ""}`;
  if (/POLICY_DECISION_DENY|safety|blocked/i.test(combined)) {
    return `${label}: Gemini policy/safety refusal (use Doubao/Codex manual fallback)`;
  }
  const tail = combined.trim().replace(/\s+/g, " ").slice(-220);
  return `${label}: exited ${res.status}${res.signal ? ` (signal ${res.signal})` : ""}${tail ? `: ${tail}` : ""}`;
}

export function buildAgentPrompt(item, diffInfo, effectiveSlug = item.repo, options = {}) {
  const slug = effectiveSlug;
  const relDir = `content/repos/${slug}`;
  const isOutdated = item.status === "OUTDATED";
  const targetLangs = [...new Set([...(item.missing_langs || []), ...(item.stale_langs || [])])].sort();
  const { isLargeFileIncremental = false, sourceBytes = 0 } = options;
  const diffStat = typeof diffInfo === "string" ? diffInfo : diffInfo?.diffStat || "";

  const lines = [
    `请严格遵守仓库根目录的 AGENTS.md 和 content/content-contract.md 规范，处理仓库 ${slug}（当前状态：${item.status}，源语言：${item.source_lang}）。`,
    "",
    "硬性约束：",
    `- 仅允许修改 ${relDir}/translations/*.md 和 ${relDir}/meta.json，禁止修改任何其他文件。`,
    "- 上游 source/README.md 与 meta.json 基础字段已提前同步到本地，**不要运行 check-updates.mjs，不要发起网络请求，不要执行 git commit 或 git push**。",
    "- 所有 URL、相对路径、图片/徽章链接、HTML 属性、GitHub Callouts 标签和代码块内的代码必须保持原样不改，禁止截断或省略。",
    `- 更新 ${relDir}/meta.json 时，保留原有字段，按需更新 9 语种 descriptions（确保 descriptions[source.lang] 语种与 source.lang 一致），并将每个目标语种的 translations[lang].source_sha 设为当前 source.sha，translated_at 设为当前真实 UTC ISO 8601 时间（通过系统时间获取，禁止编造未来时间）。`,
  ];

  if (isOutdated) {
    const diffCmd =
      item.renamed_from && item.renamed_from !== slug
        ? `git show HEAD:content/repos/${item.renamed_from}/source/README.md | diff -u - ${relDir}/source/README.md`
        : `git diff --unified=3 -- ${relDir}/source/README.md`;
    if (isLargeFileIncremental) {
      const kb = (sourceBytes / 1024).toFixed(1);
      const diffKb = ((diffInfo?.diffBytes || 0) / 1024).toFixed(1);
      const lineStat = `+${diffInfo?.addedLines || 0}/-${diffInfo?.removedLines || 0} 行`;
      lines.push(
        "",
        `任务类型：大文件精准增量更新（原文 ${kb} KB，本次变更仅 ${diffKb} KB / ${lineStat}；需要更新语种：${targetLangs.join(", ")}）。`,
        `- **大文件增量硬约束**：严禁整文件读取或整文件重写 \`${relDir}/source/README.md\` 或任何 \`${relDir}/translations/*.md\`（防止上下文溢出与输出截断）。`,
        `- 请先运行 \`${diffCmd}\` 查看本次上游精确变更及前后上下文锚点。`,
        diffStat ? `- 本次原文变更统计：\n${diffStat}` : "",
        `- 对每个目标语种译文，仅通过关键字搜索或行号局部读取定位锚点附近少量上下文，使用精准局部替换（或短小的 Node/Python 定点 patch 脚本）同步新增/修改/删除的条目，确保其余未改动段落逐字节保持原样。`
      );
    } else {
      lines.push(
        "",
        `任务类型：增量更新（需要更新语种：${targetLangs.join(", ")}）。`,
        `- 请先运行 \`${diffCmd}\` 查看本次上游变更内容。`,
        diffStat ? `- 本次原文变更统计：\n${diffStat}` : "",
        "- 优先对每个目标语种译文做精准增量修改，保留未改动段落的既有译文；若上游重写比例超过 60%，则重新完整翻译。"
      );
    }
  } else {
    lines.push(
      "",
      `任务类型：${item.status === "NEW" ? "首次收录" : "补齐缺失/过期语种"}（需要处理语种：${targetLangs.join(", ")}）。`,
      `- 请阅读 ${relDir}/source/README.md 确认真实主语种 source.lang，完整翻译上述目标语种并写入 ${relDir}/translations/{lang}.md。`
    );
  }

  lines.push(
    "",
    `完成后请运行 \`node content/scripts/validate.mjs --repo ${slug} --strict\` 确认 0 error(s), 0 warning(s)；若校验出现任何 error 或 warning 请直接修复直至通过。`
  );

  return lines.filter((l) => l !== "").join("\n");
}

function buildMetadataPrompt({ slug, guessedLang, readmeExcerpt, rawDescription, preserveTerms }) {
  const preserveNote =
    preserveTerms.length > 0 ? `Keep these terms untranslated: ${preserveTerms.join(", ")}.` : "Keep product/project/brand names untranslated.";
  return [
    "Do NOT invoke any tools, shell commands, or file reads/writes. All required inputs are provided inline below.",
    `Task: Verify the primary language of the README for GitHub repository "${slug}" and translate its short description into all 9 supported languages (de, en, es, fr, ja, ko, pt, ru, zh).`,
    "",
    "Rules:",
    '- `source_lang` MUST be one of: "de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh".',
    `- Heuristic initial guess is "${guessedLang}"; correct it if the README excerpt is clearly written in another of those 9 languages.`,
    "- If `raw_description` is empty (\"\"), set every language value in `descriptions` to \"\".",
    "- If `raw_description` is non-empty, translate it accurately and concisely into all 9 languages, ensuring `descriptions[source_lang]` is written in `source_lang` even if the GitHub repo bio was in a different language.",
    `- ${preserveNote}`,
    "- Reply ONLY with a single valid raw JSON object matching this schema (no markdown explanation):",
    '{"source_lang":"en","descriptions":{"de":"","en":"","es":"","fr":"","ja":"","ko":"","pt":"","ru":"","zh":""}}',
    "",
    `raw_description: ${JSON.stringify(rawDescription || "")}`,
    "",
    "README excerpt (first ~4000 chars):",
    "<<<README_EXCERPT",
    readmeExcerpt,
    "README_EXCERPT",
  ].join("\n");
}

function buildSingleLangPrompt({
  slug,
  status,
  sourceLang,
  targetLang,
  preserveTerms,
  diffInfo,
  renamedFrom,
  isLargeFileIncremental,
  sourceBytes,
}) {
  const relDir = `content/repos/${slug}`;
  const targetFile = `${relDir}/translations/${targetLang}.md`;
  const langGuide = LANG_GUIDES[targetLang] || targetLang;
  const preserveLine =
    preserveTerms.length > 0
      ? `- Keep these preserve_terms verbatim: ${preserveTerms.join(", ")} (plus brand/project/API/CLI names).`
      : "- Keep product, brand, open-source project, license, CLI, and API names verbatim.";

  const lines = [
    `Translate ONLY ONE target language for repository "${slug}": ${sourceLang} -> ${targetLang} (${langGuide}).`,
    "",
    "STRICT FILE & CONCURRENCY BOUNDARIES (other workers are translating other languages in parallel):",
    `- You may ONLY write/edit: \`${targetFile}\`.`,
    "- NEVER modify `meta.json`, `content/registry.json`, `source/README.md`, or any other `translations/*.md` file.",
    "- Do NOT read `AGENTS.md`, `content/content-contract.md`, or unrelated repo files — all required rules are listed here.",
    "- Do NOT run `check-updates.mjs`, `validate.mjs`, network requests, `git add`, `git commit`, or `git push`.",
    "",
    "TRANSLATION & FORMAT REDLINES:",
    "- Output pure translated Markdown to the target file. NO preamble/epilogue, NO translator notes, NO added YAML frontmatter, NO omissions or truncation (`...`).",
    "- Preserve verbatim: ALL fenced code blocks (``` / ~~~, language tags, code & comments inside), inline code (`...`), CLI commands, env vars, config keys, file paths, versions, and API symbols.",
    "- Preserve verbatim: ALL URLs, relative links (`./docs/...`, `assets/...`), image `src`, shields.io badges, HTML tags & attributes (`href`, `src`, `width`, `align`, `class`, `<picture>`, `<source>`, `<details>`, `<summary>`, `<table>`), and anchor IDs. Only translate visible reader text (e.g. `<summary>` title, table text, image `alt`).",
    "- Preserve GitHub Callout markers (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) in exact English uppercase; only translate the body text.",
    "- Preserve multilingual navigation bars (e.g. `English | 中文 | 日本語 ...`) with each language's native name and original URL unchanged.",
    "- Keep heading levels (`#`), table column counts, and list indentation strictly matching the source.",
    preserveLine,
  ];

  const isOutdated = status === "OUTDATED" && fs.existsSync(path.join(REPO_ROOT, targetFile));
  if (isOutdated) {
    const diffCmd =
      renamedFrom && renamedFrom !== slug
        ? `git show HEAD:content/repos/${renamedFrom}/source/README.md | diff -u - ${relDir}/source/README.md`
        : `git diff --unified=3 -- ${relDir}/source/README.md`;
    const diffStat = diffInfo?.diffStat || "";
    if (isLargeFileIncremental) {
      const kb = (sourceBytes / 1024).toFixed(1);
      const diffKb = ((diffInfo?.diffBytes || 0) / 1024).toFixed(1);
      lines.push(
        "",
        `TASK MODE: Large-file surgical incremental update (source ${kb} KB, diff ${diffKb} KB).`,
        `- Do NOT read or rewrite the entire \`${relDir}/source/README.md\` or \`${targetFile}\`.`,
        `- Run \`${diffCmd}\` to inspect the exact upstream changes and surrounding anchors.`,
        diffStat ? `- Diff summary:\n${diffStat}` : "",
        `- Locate only the affected sections in \`${targetFile}\` via targeted search/line reads and apply precise local edits so untouched sections remain byte-identical.`
      );
    } else {
      lines.push(
        "",
        `TASK MODE: Incremental update for \`${targetFile}\`.`,
        `- Run \`${diffCmd}\` to see what changed in \`${relDir}/source/README.md\`.`,
        diffStat ? `- Diff summary:\n${diffStat}` : "",
        `- Update only the corresponding sections in \`${targetFile}\` while keeping untouched paragraphs consistent; if >60% of the README was rewritten, re-translate the full file cleanly.`
      );
    }
  } else {
    lines.push(
      "",
      `TASK MODE: Complete full translation from \`${relDir}/source/README.md\` -> \`${targetFile}\`.`,
      `- Read the entire \`${relDir}/source/README.md\` and write the complete, faithful ${langGuide} translation to \`${targetFile}\`.`
    );
  }

  return lines.filter((l) => l !== "").join("\n");
}

function buildRepairLangPrompt({ slug, sourceLang, targetLang, issues, preserveTerms }) {
  const relDir = `content/repos/${slug}`;
  const targetFile = `${relDir}/translations/${targetLang}.md`;
  const langGuide = LANG_GUIDES[targetLang] || targetLang;
  return [
    `Fix validation errors/warnings in \`${targetFile}\` for repository "${slug}" (${sourceLang} -> ${targetLang}: ${langGuide}).`,
    "",
    "STRICT SCOPE:",
    `- You may ONLY edit \`${targetFile}\`. Do NOT touch \`meta.json\`, \`source/README.md\`, or any other file.`,
    "- Do NOT run `git commit`, `git push`, or network commands.",
    preserveTerms.length > 0 ? `- Keep preserve_terms verbatim: ${preserveTerms.join(", ")}.` : "",
    "",
    "VALIDATION ISSUES TO FIX (must reach 0 errors and 0 warnings):",
    ...issues.map((i) => `- ${i}`),
    "",
    `Compare \`${targetFile}\` against \`${relDir}/source/README.md\`, fix every listed issue (restore exact URLs, balance fenced code blocks, preserve GitHub callouts, remove any forbidden preamble, or complete missing translated sections), and save \`${targetFile}\`.`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}

async function runPhase0Metadata({ slug, item, relDir, metaPath, meta, preserveTerms, model, retryDeadlineMs }) {
  const srcPath = path.join(REPO_ROOT, relDir, "source", "README.md");
  const sourceMd = fs.existsSync(srcPath) ? fs.readFileSync(srcPath, "utf8") : "";
  const currentLang = VALID_LANG_SET.has(meta.source?.lang) ? meta.source.lang : "en";
  const rawDesc =
    typeof meta.descriptions?.[currentLang] === "string"
      ? meta.descriptions[currentLang]
      : Object.values(meta.descriptions || {}).find((v) => typeof v === "string" && v.trim()) || "";

  const allDescriptionsPresent = SUPPORTED_LANGS.every((l) => {
    const val = meta.descriptions?.[l];
    if (typeof val !== "string") return false;
    return rawDesc.trim() ? val.trim().length > 0 : true;
  });

  if (item.status !== "NEW" && allDescriptionsPresent) {
    return { ok: true, sourceLang: currentLang, skipped: true };
  }

  // If existing repo (non-NEW) has empty description, fill all 9 languages deterministically with ""
  if (item.status !== "NEW" && !rawDesc.trim()) {
    meta.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, ""]));
    fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
    return { ok: true, sourceLang: currentLang, skipped: true };
  }

  const prompt = buildMetadataPrompt({
    slug,
    guessedLang: currentLang,
    readmeExcerpt: sourceMd.slice(0, 4000),
    rawDescription: rawDesc,
    preserveTerms,
  });
  const geminiArgs = ["-p", prompt, "--yolo"];
  if (model) geminiArgs.unshift("-m", model);

  console.log(`[daily-sync] [phase0:${slug}] Verifying source.lang & translating 9-lang descriptions...`);
  const res = await runWithRateLimitRetry(
    (round) =>
      runGeminiAsync(geminiArgs, {
        timeoutMs: PHASE0_TIMEOUT_MS,
        label: round === 0 ? `phase0:${slug}` : `phase0:${slug}:r${round}`,
      }),
    {
      label: `phase0:${slug}`,
      deadlineMs: retryDeadlineMs,
      quickRetryDelayMs: 5000,
    }
  );

  if (res.status !== 0) {
    // Graceful fallback when description is empty: keep heuristic source_lang and fill empty strings
    if (!rawDesc.trim()) {
      meta.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, ""]));
      fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
      console.warn(`[daily-sync] [phase0:${slug}] Metadata check failed, falling back to heuristic source.lang=${currentLang}`);
      return { ok: true, sourceLang: currentLang, skipped: false };
    }
    return { ok: false, reason: formatGeminiFailure(res, "phase0 metadata") };
  }

  const parsed = extractJsonObject(res.stdout);
  if (!parsed) {
    if (!rawDesc.trim()) {
      meta.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, ""]));
      fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
      return { ok: true, sourceLang: currentLang, skipped: false };
    }
    return { ok: false, reason: `phase0 metadata returned non-JSON output: ${res.stdout.trim().slice(-180)}` };
  }

  const verifiedLang =
    item.status === "NEW" && VALID_LANG_SET.has(parsed.source_lang) ? parsed.source_lang : currentLang;
  if (verifiedLang !== meta.source.lang) {
    console.log(`[daily-sync] [phase0:${slug}] Corrected source.lang: ${meta.source.lang} -> ${verifiedLang}`);
    meta.source.lang = verifiedLang;
    // Remove stale translation entry/file if it matches the newly verified source language
    if (meta.translations?.[verifiedLang]) {
      delete meta.translations[verifiedLang];
    }
    const staleSrcFile = path.join(REPO_ROOT, relDir, "translations", `${verifiedLang}.md`);
    if (fs.existsSync(staleSrcFile)) fs.unlinkSync(staleSrcFile);
  }

  const nextDescriptions = { ...(meta.descriptions || {}) };
  if (!rawDesc.trim()) {
    for (const l of SUPPORTED_LANGS) nextDescriptions[l] = "";
  } else {
    const parsedDescs = parsed.descriptions && typeof parsed.descriptions === "object" ? parsed.descriptions : {};
    for (const l of SUPPORTED_LANGS) {
      if (typeof parsedDescs[l] === "string" && parsedDescs[l].trim()) {
        nextDescriptions[l] = parsedDescs[l].trim();
      } else if (typeof nextDescriptions[l] !== "string") {
        nextDescriptions[l] = rawDesc.trim();
      }
    }
  }
  meta.descriptions = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, nextDescriptions[l] ?? ""]));
  fs.writeFileSync(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
  console.log(`[daily-sync] [phase0:${slug}] Done in ${(res.elapsedMs / 1000).toFixed(1)}s (source.lang=${verifiedLang}).`);
  return { ok: true, sourceLang: verifiedLang, skipped: false };
}

async function runParallelTranslationPipeline({
  item,
  newSlug,
  relDir,
  diffInfo,
  guard,
  sourceBytes,
  args,
  allowedPrefixes,
  preservedSnapshots,
  retryDeadlineMs,
}) {
  const metaPath = path.join(REPO_ROOT, relDir, "meta.json");
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  const { entry, supportedLangs } = getRegistryEntry(newSlug);
  const preserveTerms = Array.isArray(entry?.preserve_terms) ? entry.preserve_terms : [];

  // Phase 0: Verify source.lang & populate 9-lang descriptions BEFORE launching parallel workers
  const p0 = await runPhase0Metadata({
    slug: newSlug,
    item,
    relDir,
    metaPath,
    meta,
    preserveTerms,
    model: args.model,
    retryDeadlineMs,
  });
  const revertedP0 = revertStrayChangesOutside(allowedPrefixes, preservedSnapshots);
  if (revertedP0.length > 0) {
    console.warn(`[daily-sync] Reverted stray edits after phase0 outside ${relDir}: ${revertedP0.join(", ")}`);
  }
  if (!p0.ok) {
    return { ok: false, reason: p0.reason };
  }

  const verifiedSourceLang = p0.sourceLang;
  const baseLangs =
    Array.isArray(entry?.target_langs) && entry.target_langs.length > 0 ? entry.target_langs : supportedLangs;
  const expectedTargets = baseLangs.filter((l) => l !== verifiedSourceLang).sort();

  const targetLangs =
    item.status === "NEW"
      ? expectedTargets
      : [...new Set([...(item.missing_langs || []), ...(item.stale_langs || [])])]
          .filter((l) => l !== verifiedSourceLang && expectedTargets.includes(l))
          .sort();

  if (targetLangs.length === 0) {
    return { ok: true };
  }

  fs.mkdirSync(path.join(REPO_ROOT, relDir, "translations"), { recursive: true });
  console.log(
    `[daily-sync] [phase1:${newSlug}] Launching ${targetLangs.length} language worker(s) [${targetLangs.join(", ")}] (concurrency=${Math.min(args.langConcurrency, targetLangs.length)}, timeout=${Math.round(args.langTimeoutMs / 60000)}m/lang, stagger=${args.langStaggerMs}ms)...`
  );

  // Phase 1: Per-language parallel Gemini CLI workers (each writes ONLY translations/{lang}.md)
  // On HTTP 429, keep all succeeded languages and run up to 5 escalating cool-down retry rounds at low concurrency.
  const workerResults = await runParallelWithRateLimitRounds(
    targetLangs,
    async (lang, { round, isRateLimitRound }) => {
      const label = round === 0 ? `${newSlug}:${lang}` : `${newSlug}:${lang}:r${round}`;
      const prompt = buildSingleLangPrompt({
        slug: newSlug,
        status: item.status,
        sourceLang: verifiedSourceLang,
        targetLang: lang,
        preserveTerms,
        diffInfo,
        renamedFrom: item.renamed_from,
        isLargeFileIncremental: guard.isLargeFileIncremental,
        sourceBytes,
      });
      const geminiArgs = ["-p", prompt, "--yolo"];
      if (args.model) geminiArgs.unshift("-m", args.model);

      console.log(`[daily-sync] [${label}] started`);
      let res = await runGeminiAsync(geminiArgs, { timeoutMs: args.langTimeoutMs, label });

      const rateLimited = isRateLimitResult(res);
      const combined = `${res.stderr || ""}\n${res.stdout || ""}`;
      const isPolicy = /POLICY_DECISION_DENY|safety|blocked/i.test(combined);
      if (
        !isRateLimitRound &&
        !rateLimited &&
        res.status !== 0 &&
        !res.timedOut &&
        !isPolicy &&
        res.elapsedMs < QUICK_RETRY_THRESHOLD_MS
      ) {
        console.warn(
          `[daily-sync] [${label}] failed quickly (${(res.elapsedMs / 1000).toFixed(1)}s, exit=${res.status}); retrying once after 10s...`
        );
        await sleep(10000);
        res = await runGeminiAsync(geminiArgs, { timeoutMs: args.langTimeoutMs, label: `${label}:retry` });
      }

      const mdPath = path.join(REPO_ROOT, relDir, "translations", `${lang}.md`);
      const fileOk = fs.existsSync(mdPath) && fs.readFileSync(mdPath, "utf8").trim().length > 0;
      if (res.status === 0 && fileOk) {
        console.log(`[daily-sync] [${label}] completed in ${(res.elapsedMs / 1000).toFixed(1)}s`);
        return { lang, ok: true, rateLimited: false, elapsedMs: res.elapsedMs };
      }

      const finalRateLimited = isRateLimitResult(res);
      const reason =
        res.status === 0 && !fileOk
          ? `${label}: exited 0 but translations/${lang}.md is missing or empty`
          : formatGeminiFailure(res, label);
      console.error(`[daily-sync] [${label}] FAILED${finalRateLimited ? " (429)" : ""}: ${reason}`);
      return { lang, ok: false, rateLimited: finalRateLimited, elapsedMs: res.elapsedMs, reason };
    },
    {
      label: `phase1:${newSlug}`,
      concurrency: args.langConcurrency,
      staggerMs: args.langStaggerMs,
      deadlineMs: retryDeadlineMs,
    }
  );

  // Revert any stray files after all parallel workers finish
  const revertedP1 = revertStrayChangesOutside(allowedPrefixes, preservedSnapshots);
  if (revertedP1.length > 0) {
    console.warn(`[daily-sync] Reverted stray edits outside ${relDir}: ${revertedP1.join(", ")}`);
  }

  const failedWorkers = workerResults.filter((r) => !r.ok);
  if (failedWorkers.length > 0) {
    const okLangs = workerResults.filter((r) => r.ok).map((r) => r.lang);
    const summary = failedWorkers.map((f) => f.reason).join(" | ");
    return {
      ok: false,
      reason: `${failedWorkers.length}/${targetLangs.length} language(s) failed (ok: [${okLangs.join(", ")}]): ${summary.slice(0, 400)}`,
    };
  }

  // Phase 2: Deterministically update meta.json.translations (0 LLM tokens, zero race conditions)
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
  // Ensure keys are sorted alphabetically and source.lang is never present in translations
  delete freshMeta.translations[freshMeta.source.lang];
  freshMeta.translations = Object.fromEntries(
    Object.keys(freshMeta.translations)
      .sort()
      .map((k) => [k, freshMeta.translations[k]])
  );
  fs.writeFileSync(metaPath, `${JSON.stringify(freshMeta, null, 2)}\n`, "utf8");

  // Phase 3: Structured strict validation + 1-round targeted per-language repair
  let val = runValidateJson(newSlug);
  if (!val.ok) {
    const { byLang, repoLevel } = groupValidationIssuesByLang(newSlug, val.errors, val.warnings);
    if (byLang.size > 0 && repoLevel.length === 0) {
      const repairLangs = [...byLang.keys()].sort();
      console.log(
        `[daily-sync] [phase3:${newSlug}] Validation found issues in [${repairLangs.join(", ")}]; running targeted repair...`
      );
      await runParallelWithRateLimitRounds(
        repairLangs,
        async (lang, { round }) => {
          const label = round === 0 ? `${newSlug}:${lang}:repair` : `${newSlug}:${lang}:repair:r${round}`;
          const repairPrompt = buildRepairLangPrompt({
            slug: newSlug,
            sourceLang: freshMeta.source.lang,
            targetLang: lang,
            issues: byLang.get(lang),
            preserveTerms,
          });
          const geminiArgs = ["-p", repairPrompt, "--yolo"];
          if (args.model) geminiArgs.unshift("-m", args.model);
          const r = await runGeminiAsync(geminiArgs, { timeoutMs: REPAIR_TIMEOUT_MS, label });
          const rl = isRateLimitResult(r);
          console.log(`[daily-sync] [${label}] finished in ${(r.elapsedMs / 1000).toFixed(1)}s (exit=${r.status}${rl ? ", 429" : ""})`);
          return { lang, ok: r.status === 0, rateLimited: rl, elapsedMs: r.elapsedMs };
        },
        {
          label: `phase3:${newSlug}`,
          concurrency: args.langConcurrency,
          staggerMs: args.langStaggerMs,
          deadlineMs: retryDeadlineMs,
        }
      );

      const revertedP3 = revertStrayChangesOutside(allowedPrefixes, preservedSnapshots);
      if (revertedP3.length > 0) {
        console.warn(`[daily-sync] Reverted stray edits after repair: ${revertedP3.join(", ")}`);
      }

      // Refresh translated_at for repaired languages
      const repairIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      for (const lang of repairLangs) {
        if (freshMeta.translations[lang]) {
          freshMeta.translations[lang].translated_at = repairIso;
        }
      }
      fs.writeFileSync(metaPath, `${JSON.stringify(freshMeta, null, 2)}\n`, "utf8");

      val = runValidateJson(newSlug);
    }
  }

  if (!val.ok) {
    const details = [...val.errors, ...val.warnings].join("; ").slice(0, 320);
    return { ok: false, reason: `validate --strict failed (${val.errors.length} errors, ${val.warnings.length} warnings): ${details}` };
  }

  return { ok: true };
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

function appendStepSummary(report) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) return;
  const deferred = report.deferred || [];
  const linkLost = report.link_lost || [];
  const lines = [
    "## zdoc Daily Agent Sync Summary",
    "",
    `- **Checked**: ${report.checked}`,
    `- **Updated**: ${report.updated.length}`,
    `- **Deferred**: ${deferred.length}`,
    `- **Skipped**: ${report.skipped.length}`,
    `- **Link Lost**: ${linkLost.length}`,
    `- **Failed**: ${report.failed.length}`,
    "",
  ];
  if (report.updated.length > 0) {
    lines.push("### Updated", "| Repo | Action | Commit |", "| --- | --- | --- |");
    for (const u of report.updated) {
      lines.push(`| \`${u.repo}\` | ${u.status} | \`${u.commit}\` |`);
    }
    lines.push("");
  }
  if (deferred.length > 0) {
    lines.push("### Deferred (Next Slot)", "| Repo | Reason |", "| --- | --- |");
    for (const d of deferred) {
      lines.push(`| \`${d.repo}\` | ${d.reason} |`);
    }
    lines.push("");
  }
  if (linkLost.length > 0) {
    lines.push("### Partner Link Lost", "| Repo | Reason |", "| --- | --- |");
    for (const l of linkLost) {
      lines.push(`| \`${l.repo}\` | ${l.reason} |`);
    }
    lines.push("");
  }
  if (report.skipped.length > 0) {
    lines.push("### Skipped (Needs Attention)", "| Repo | Reason |", "| --- | --- |");
    for (const s of report.skipped) {
      lines.push(`| \`${s.repo}\` | ${s.reason} |`);
    }
    lines.push("");
  }
  if (report.failed.length > 0) {
    lines.push("### Failed (Needs Manual Fallback)", "| Repo | Reason |", "| --- | --- |");
    for (const f of report.failed) {
      lines.push(`| \`${f.repo}\` | ${f.reason.replace(/\n+/g, " ").slice(0, 240)} |`);
    }
    lines.push("");
  }
  fs.appendFileSync(summaryFile, `${lines.join("\n")}\n`, "utf8");
}

async function main() {
  const startedAtMs = Date.now();
  const args = parseArgs(process.argv.slice(2));
  const report = {
    started_at: new Date(startedAtMs).toISOString(),
    dry_run: args.dryRun,
    checked: 0,
    updated: [],
    deferred: [],
    skipped: [],
    link_lost: [],
    failed: [],
  };

  // 1. Read-only check across enabled repos
  const checkArgs = [CHECK_SCRIPT, "--json"];
  for (const r of args.repos) checkArgs.push("--repo", r);
  const checkRes = run(process.execPath, checkArgs);
  if (!checkRes.stdout?.trim()) {
    console.error("Failed to run check-updates.mjs:", checkRes.stderr);
    process.exit(1);
  }

  let parsed;
  try {
    parsed = JSON.parse(checkRes.stdout);
  } catch (err) {
    console.error("Failed to parse check-updates JSON:", err.message);
    console.error(checkRes.stdout.slice(0, 500));
    process.exit(1);
  }

  const results = parsed.results || [];
  report.checked = results.length;

  for (const item of results) {
    if (item.status === "ERROR") {
      report.failed.push({ repo: item.repo, reason: `check-updates error: ${item.error}` });
    }
    if (item.link_lost) {
      report.link_lost.push({
        repo: item.repo,
        reason: "Upstream README no longer contains a zdoc.app / readme-i18n.com link",
      });
    }
  }

  const pureRenames = results.filter((r) => r.status === "RENAMED");
  const actionable = results.filter((r) => ["NEW", "OUTDATED", "INCOMPLETE"].includes(r.status));
  console.log(
    `[daily-sync] Checked ${results.length} repo(s): ${pureRenames.length} pure rename(s), ${actionable.length} translation update(s), ${report.failed.length} check error(s).`
  );

  if (pureRenames.length === 0 && actionable.length === 0) {
    report.finished_at = new Date().toISOString();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    console.log("[daily-sync] All repositories are up to date.");
    return;
  }

  if (args.dryRun) {
    for (const item of pureRenames) {
      console.log(`[dry-run] Would migrate renamed repo ${item.repo} -> ${item.renamed_to}`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (RENAMED -> ${item.renamed_to})` });
    }
    const previewBatch = actionable.slice(0, args.maxRepos);
    const previewOverflow = actionable.slice(args.maxRepos);
    for (const item of previewBatch) {
      const renameNote = item.renamed_to ? `, renamed -> ${item.renamed_to}` : "";
      console.log(`[dry-run] Would sync ${item.repo} (${item.status}${renameNote})`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (${item.status}${renameNote})` });
    }
    for (const overflow of previewOverflow) {
      console.log(`[dry-run] Would defer ${overflow.repo} (--max-repos=${args.maxRepos})`);
      report.deferred.push({
        repo: overflow.repo,
        reason: `Deferred by --max-repos=${args.maxRepos} cap (will process on next run)`,
      });
    }
    report.finished_at = new Date().toISOString();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    return;
  }

  // 2a. Process pure renames deterministically (0 LLM tokens, no size/time cap)
  for (const item of pureRenames) {
    const oldSlug = item.repo;
    let newSlug = item.renamed_to || oldSlug;
    console.log(`\n[daily-sync] === Migrating renamed repo ${oldSlug} -> ${newSlug} ===`);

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
      const syncedItem = syncJson.results?.[0];
      if (syncedItem?.renamed_to) newSlug = syncedItem.renamed_to;
    } catch {
      // Fallback to pre-detected newSlug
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

    const hash = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
    console.log(`[daily-sync] SUCCESS migrated ${oldSlug} -> ${newSlug} (commit ${hash})`);
    report.updated.push({ repo: newSlug, status: "RENAMED", commit: hash });
  }

  if (actionable.length === 0) {
    report.finished_at = new Date().toISOString();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    console.log(
      `\n[daily-sync] Done: ${report.updated.length} updated, ${report.deferred.length} deferred, ${report.skipped.length} skipped, ${report.failed.length} failed.`
    );
    return;
  }

  if (!process.env.GEMINI_API_KEY?.trim()) {
    console.error("[daily-sync] Missing GEMINI_API_KEY environment variable.");
    process.exit(1);
  }

  // 2b. Process each translation repo in isolation with dynamic cap + time-budget soft stop
  let translatedAttempted = 0;
  for (let idx = 0; idx < actionable.length; idx++) {
    const item = actionable[idx];

    if (translatedAttempted >= args.maxRepos) {
      for (const remaining of actionable.slice(idx)) {
        report.deferred.push({
          repo: remaining.repo,
          reason: `Deferred by --max-repos=${args.maxRepos} cap (will process on next slot)`,
        });
      }
      console.log(
        `[daily-sync] Reached --max-repos=${args.maxRepos}; deferred ${actionable.length - idx} remaining repo(s).`
      );
      break;
    }

    const elapsedMs = Date.now() - startedAtMs;
    if (translatedAttempted > 0 && elapsedMs >= args.timeBudgetMs) {
      const elapsedMin = (elapsedMs / 60000).toFixed(1);
      const budgetMin = (args.timeBudgetMs / 60000).toFixed(0);
      for (const remaining of actionable.slice(idx)) {
        report.deferred.push({
          repo: remaining.repo,
          reason: `Deferred by time budget (${elapsedMin}m >= ${budgetMin}m); will process on next slot`,
        });
      }
      console.log(
        `[daily-sync] Time budget reached (${elapsedMin}m >= ${budgetMin}m); gracefully deferring ${actionable.length - idx} remaining repo(s).`
      );
      break;
    }

    const oldSlug = item.repo;
    let newSlug = item.renamed_to || oldSlug;
    let isRenamed = Boolean(item.renamed_to && item.renamed_to !== oldSlug);

    console.log(`\n[daily-sync] === Processing ${oldSlug} (${item.status}${isRenamed ? ` + RENAMED -> ${newSlug}` : ""}) ===`);

    // Snapshot caller's pending content/registry.json (e.g. from onboard-repos.mjs) before running Gemini
    const preservedSnapshots = capturePreservedSnapshots(args.preserveRegistry);

    // Sync upstream source (also applies directory & registry migration if renamed)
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
      const syncedItem = syncJson.results?.[0];
      if (syncedItem?.renamed_to) {
        newSlug = syncedItem.renamed_to;
        isRenamed = newSlug !== oldSlug;
      }
    } catch {
      // Fallback to pre-detected newSlug
    }

    const relDir = `content/repos/${newSlug}`;
    const srcPath = path.join(REPO_ROOT, relDir, "source", "README.md");
    const sourceBytes = fs.existsSync(srcPath) ? fs.statSync(srcPath).size : 0;

    const diffInfo =
      item.status === "OUTDATED" ? computeSourceDiff(oldSlug, newSlug, isRenamed, sourceBytes) : null;

    // Size / incremental diff guard (skipped repos do NOT consume maxRepos quota)
    const guard = evaluateSizeGuard({
      item,
      sourceBytes,
      diffInfo,
      maxBytes: args.maxBytes,
      maxDiffBytes: args.maxDiffBytes,
    });
    if (!guard.allowed) {
      console.log(`[daily-sync] Skipping ${newSlug}: ${guard.reason}`);
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.skipped.push({ repo: newSlug, reason: guard.reason });
      continue;
    }

    translatedAttempted++;
    if (guard.isLargeFileIncremental) {
      console.log(
        `[daily-sync] Large-file surgical incremental mode for ${newSlug}: README ${(sourceBytes / 1024).toFixed(1)} KB, diff ${(diffInfo.diffBytes / 1024).toFixed(1)} KB (+${diffInfo.addedLines}/-${diffInfo.removedLines} lines).`
      );
    }

    const allowedPrefixes = isRenamed
      ? ["content/registry.json", `content/repos/${oldSlug}/`, `${relDir}/`]
      : [`${relDir}/`];

    const useSingleSessionSmallOutdated =
      item.status === "OUTDATED" &&
      !guard.isLargeFileIncremental &&
      diffInfo &&
      !diffInfo.failed &&
      diffInfo.diffBytes <= args.parallelDiffThreshold;

    // Safe retry deadline: single-repo invocations get >=35m; multi-repo runs stay within soft timeBudget + 10m buffer
    const retryDeadlineMs =
      actionable.length === 1
        ? Date.now() + Math.max(args.timeBudgetMs, 35 * 60 * 1000)
        : startedAtMs + args.timeBudgetMs + 10 * 60 * 1000;

    if (useSingleSessionSmallOutdated) {
      // Fast single-session path for tiny OUTDATED diffs (<= 4 KB)
      const prompt = buildAgentPrompt(item, diffInfo, newSlug, {
        isLargeFileIncremental: false,
        sourceBytes,
      });
      const geminiArgs = ["-p", prompt, "--yolo"];
      if (args.model) geminiArgs.unshift("-m", args.model);

      console.log(
        `[daily-sync] Launching single-session Gemini CLI for small OUTDATED diff on ${newSlug} (${diffInfo.diffBytes} B)${args.model ? ` (model=${args.model})` : ""}...`
      );
      const agentRes = await runWithRateLimitRetry(
        (round) =>
          runGeminiAsync(geminiArgs, {
            timeoutMs: args.timeoutMs,
            label: round === 0 ? newSlug : `${newSlug}:r${round}`,
          }),
        {
          label: newSlug,
          deadlineMs: retryDeadlineMs,
          quickRetryDelayMs: 10000,
        }
      );

      const reverted = revertStrayChangesOutside(allowedPrefixes, preservedSnapshots);
      if (reverted.length > 0) {
        console.warn(`[daily-sync] Reverted stray edits outside ${relDir}: ${reverted.join(", ")}`);
      }

      if (agentRes.status !== 0) {
        rollbackRepo(oldSlug, newSlug, isRenamed);
        report.failed.push({ repo: newSlug, reason: formatGeminiFailure(agentRes, newSlug) });
        continue;
      }

      const val = runValidateJson(newSlug);
      if (!val.ok) {
        rollbackRepo(oldSlug, newSlug, isRenamed);
        report.failed.push({
          repo: newSlug,
          reason: `validate --strict failed (${val.errors.length} errors, ${val.warnings.length} warnings): ${[...val.errors, ...val.warnings].join("; ").slice(0, 240)}`,
        });
        continue;
      }
    } else {
      // Per-language parallel pipeline (Phase 0 -> Phase 1 8-way 20m/lang -> Phase 2 meta -> Phase 3 validate+repair)
      const pipeRes = await runParallelTranslationPipeline({
        item,
        newSlug,
        relDir,
        diffInfo,
        guard,
        sourceBytes,
        args,
        allowedPrefixes,
        preservedSnapshots,
        retryDeadlineMs,
      });
      if (!pipeRes.ok) {
        rollbackRepo(oldSlug, newSlug, isRenamed);
        report.failed.push({ repo: newSlug, reason: pipeRes.reason });
        continue;
      }
    }

    // Commit single repo (include registry & old path removal if renamed)
    const addPaths = isRenamed
      ? ["content/registry.json", `content/repos/${oldSlug}`, relDir]
      : [relDir];
    const addRes = run("git", ["add", "-A", "--", ...new Set(addPaths)]);
    const commitMsg =
      item.status === "NEW"
        ? `translation(${newSlug}): initial 8 languages`
        : isRenamed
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

    const hash = run("git", ["rev-parse", "--short", "HEAD"]).stdout.trim();
    console.log(`[daily-sync] SUCCESS ${newSlug} -> commit ${hash}`);
    report.updated.push({ repo: newSlug, status: isRenamed ? `${item.status}+RENAMED` : item.status, commit: hash });
  }

  report.finished_at = new Date().toISOString();
  writeReport(args.reportPath, report);
  appendStepSummary(report);

  console.log(
    `\n[daily-sync] Done: ${report.updated.length} updated, ${report.deferred.length} deferred, ${report.skipped.length} skipped, ${report.failed.length} failed.`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[daily-sync] Fatal:", err);
    process.exit(1);
  });
}
