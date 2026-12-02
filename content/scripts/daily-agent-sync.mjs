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
 *   6. Invoke `gemini -p ... --yolo` in headless mode to perform incremental translation
 *   7. Enforce path scope guard (revert any stray edits outside content/repos/<slug>)
 *   8. Enforce strict contract gate (`validate.mjs --repo <slug> --strict`, 0 errors & 0 warnings)
 *   9. Commit per-repo on pass, or roll back cleanly on failure without blocking other repos
 *
 * Usage:
 *   node content/scripts/daily-agent-sync.mjs --dry-run
 *   node content/scripts/daily-agent-sync.mjs --repo simular-ai/Agent-S
 *   node content/scripts/daily-agent-sync.mjs --max-repos 25 --max-bytes 102400 --max-diff-bytes 40960 --time-budget-ms 2100000
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const CHECK_SCRIPT = path.join(CONTENT_ROOT, "scripts", "check-updates.mjs");
const VALIDATE_SCRIPT = path.join(CONTENT_ROOT, "scripts", "validate.mjs");

export function parseArgs(argv) {
  const args = {
    repos: [],
    maxRepos: 25,
    maxBytes: 102400, // 100 KB full-translation guard
    maxDiffBytes: 40960, // 40 KB incremental diff guard for giant READMEs
    timeBudgetMs: 35 * 60 * 1000, // 35 min soft budget before deferring remaining repos
    timeoutMs: 600000, // 10 min per repo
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

function rollbackRepo(oldSlug, newSlug = oldSlug, touchedRegistry = false) {
  if (touchedRegistry) {
    run("git", ["checkout", "--", "content/registry.json"]);
  }
  const slugs = [...new Set([oldSlug, newSlug].filter(Boolean))];
  for (const slug of slugs) {
    const relDir = `content/repos/${slug}`;
    run("git", ["checkout", "--", relDir]);
    run("git", ["clean", "-fd", relDir]);
  }
}

function revertStrayChangesOutside(allowedPrefixes) {
  const prefixes = Array.isArray(allowedPrefixes) ? allowedPrefixes : [allowedPrefixes];
  const st = run("git", ["status", "--porcelain"]);
  if (st.status !== 0 || !st.stdout) return [];
  const reverted = [];
  for (const rawLine of st.stdout.split(/\r?\n/)) {
    if (!rawLine.trim()) continue;
    const filePath = rawLine.slice(3).trim().replace(/^"|"$/g, "");
    if (!filePath || filePath.startsWith(".tmp/")) continue;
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

function main() {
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

    const valRes = run(process.execPath, [VALIDATE_SCRIPT, "--repo", newSlug, "--strict"]);
    if (valRes.status !== 0) {
      rollbackRepo(oldSlug, newSlug, true);
      report.failed.push({
        repo: newSlug,
        reason: `rename validate --strict failed: ${(valRes.stdout || valRes.stderr || "").trim().slice(0, 240)}`,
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

    // Invoke Gemini CLI in headless mode
    const prompt = buildAgentPrompt(item, diffInfo, newSlug, {
      isLargeFileIncremental: guard.isLargeFileIncremental,
      sourceBytes,
    });
    const geminiArgs = ["-p", prompt, "--yolo"];
    if (args.model) geminiArgs.unshift("-m", args.model);

    console.log(`[daily-sync] Launching Gemini CLI for ${newSlug}${args.model ? ` (model=${args.model})` : ""}...`);
    const agentRes = run("gemini", geminiArgs, {
      timeout: args.timeoutMs,
      env: { ...process.env, GEMINI_CLI_TRUST_WORKSPACE: "true" },
    });

    // Revert any stray files touched outside this repo directory (allow registry/old dir when renamed)
    const allowedPrefixes = isRenamed
      ? ["content/registry.json", `content/repos/${oldSlug}/`, `${relDir}/`]
      : [`${relDir}/`];
    const reverted = revertStrayChangesOutside(allowedPrefixes);
    if (reverted.length > 0) {
      console.warn(`[daily-sync] Reverted stray edits outside ${relDir}: ${reverted.join(", ")}`);
    }

    if (agentRes.error) {
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.failed.push({ repo: newSlug, reason: `gemini CLI error: ${agentRes.error.message}` });
      continue;
    }

    if (agentRes.status !== 0) {
      const combined = `${agentRes.stderr || ""}\n${agentRes.stdout || ""}`;
      const isPolicy = /POLICY_DECISION_DENY|safety|blocked/i.test(combined);
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.failed.push({
        repo: newSlug,
        reason: isPolicy
          ? "Gemini policy/safety refusal (use Doubao/Codex manual fallback)"
          : `gemini CLI exited ${agentRes.status}: ${combined.trim().slice(-240)}`,
      });
      continue;
    }

    // Strict validation gate (0 errors, 0 warnings)
    const valRes = run(process.execPath, [VALIDATE_SCRIPT, "--repo", newSlug, "--strict"]);
    if (valRes.status !== 0) {
      rollbackRepo(oldSlug, newSlug, isRenamed);
      report.failed.push({
        repo: newSlug,
        reason: `validate --strict failed: ${(valRes.stdout || valRes.stderr || "").trim().slice(0, 240)}`,
      });
      continue;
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
  main();
}
