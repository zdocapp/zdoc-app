#!/usr/bin/env node
/**
 * Automated daily sync orchestrator powered by Gemini CLI (headless Agent).
 *
 * Flow per repository:
 *   1. Detect NEW / OUTDATED / INCOMPLETE repos via check-updates.mjs --json
 *   2. Sync upstream source/README.md + meta.json (--sync-source)
 *   3. Enforce size guard (skip giant READMEs > --max-bytes to protect budget & CI time)
 *   4. Invoke `gemini -p ... --yolo` in headless mode to perform surgical incremental translation
 *   5. Enforce path scope guard (revert any stray edits outside content/repos/<slug>)
 *   6. Enforce strict contract gate (`validate.mjs --repo <slug> --strict`, 0 errors & 0 warnings)
 *   7. Commit per-repo on pass, or roll back cleanly on failure without blocking other repos
 *
 * Usage:
 *   node content/scripts/daily-agent-sync.mjs --dry-run
 *   node content/scripts/daily-agent-sync.mjs --repo simular-ai/Agent-S
 *   node content/scripts/daily-agent-sync.mjs --max-repos 5 --max-bytes 102400
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(CONTENT_ROOT, "..");
const CHECK_SCRIPT = path.join(CONTENT_ROOT, "scripts", "check-updates.mjs");
const VALIDATE_SCRIPT = path.join(CONTENT_ROOT, "scripts", "validate.mjs");

function parseArgs(argv) {
  const args = {
    repos: [],
    maxRepos: 5,
    maxBytes: 102400, // 100 KB default guard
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
      args.maxRepos = Math.max(1, Number(argv[++i]) || 5);
    } else if (a === "--max-bytes" && argv[i + 1]) {
      args.maxBytes = Math.max(1024, Number(argv[++i]) || 102400);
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

function buildAgentPrompt(item, diffStat, effectiveSlug = item.repo) {
  const slug = effectiveSlug;
  const relDir = `content/repos/${slug}`;
  const isOutdated = item.status === "OUTDATED";
  const targetLangs = [...new Set([...(item.missing_langs || []), ...(item.stale_langs || [])])].sort();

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
        ? `git diff HEAD:content/repos/${item.renamed_from}/source/README.md ${relDir}/source/README.md`
        : `git diff ${relDir}/source/README.md`;
    lines.push(
      "",
      `任务类型：增量更新（需要更新语种：${targetLangs.join(", ")}）。`,
      `- 请先运行 \`${diffCmd}\` 查看本次上游变更内容。`,
      diffStat ? `- 本次原文变更统计：\n${diffStat}` : "",
      "- 优先对每个目标语种译文做精准增量修改，保留未改动段落的既有译文；若上游重写比例超过 60%，则重新完整翻译。"
    );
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
  const lines = [
    "## zdoc Daily Agent Sync Summary",
    "",
    `- **Checked**: ${report.checked}`,
    `- **Updated**: ${report.updated.length}`,
    `- **Skipped**: ${report.skipped.length}`,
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
  if (report.skipped.length > 0) {
    lines.push("### Skipped", "| Repo | Reason |", "| --- | --- |");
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
  const args = parseArgs(process.argv.slice(2));
  const report = {
    started_at: new Date().toISOString(),
    dry_run: args.dryRun,
    checked: 0,
    updated: [],
    skipped: [],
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
  }

  const pureRenames = results.filter((r) => r.status === "RENAMED");
  const actionable = results.filter((r) => ["NEW", "OUTDATED", "INCOMPLETE"].includes(r.status));
  console.log(
    `[daily-sync] Checked ${results.length} repo(s): ${pureRenames.length} pure rename(s), ${actionable.length} translation update(s), ${report.failed.length} check error(s).`
  );

  if (pureRenames.length === 0 && actionable.length === 0) {
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    console.log("[daily-sync] All repositories are up to date.");
    return;
  }

  if (actionable.length > args.maxRepos) {
    for (const overflow of actionable.slice(args.maxRepos)) {
      report.skipped.push({
        repo: overflow.repo,
        reason: `Deferred by --max-repos=${args.maxRepos} cap (will process on next run)`,
      });
    }
  }

  const batch = actionable.slice(0, args.maxRepos);

  if (args.dryRun) {
    for (const item of pureRenames) {
      console.log(`[dry-run] Would migrate renamed repo ${item.repo} -> ${item.renamed_to}`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (RENAMED -> ${item.renamed_to})` });
    }
    for (const item of batch) {
      const renameNote = item.renamed_to ? `, renamed -> ${item.renamed_to}` : "";
      console.log(`[dry-run] Would sync ${item.repo} (${item.status}${renameNote})`);
      report.skipped.push({ repo: item.repo, reason: `dry-run (${item.status}${renameNote})` });
    }
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    return;
  }

  // 2a. Process pure renames deterministically (0 LLM tokens, no size cap)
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

  if (batch.length === 0) {
    report.finished_at = new Date().toISOString();
    writeReport(args.reportPath, report);
    appendStepSummary(report);
    console.log(
      `\n[daily-sync] Done: ${report.updated.length} updated, ${report.skipped.length} skipped, ${report.failed.length} failed.`
    );
    return;
  }

  if (!process.env.GEMINI_API_KEY?.trim()) {
    console.error("[daily-sync] Missing GEMINI_API_KEY environment variable.");
    process.exit(1);
  }

  // 2b. Process each translation repo in isolation
  for (const item of batch) {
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

    // Size guard
    if (fs.existsSync(srcPath)) {
      const bytes = fs.statSync(srcPath).size;
      if (bytes > args.maxBytes) {
        const kb = (bytes / 1024).toFixed(1);
        const limitKb = (args.maxBytes / 1024).toFixed(0);
        console.log(`[daily-sync] Skipping ${newSlug}: source/README.md is ${kb} KB (> ${limitKb} KB limit).`);
        rollbackRepo(oldSlug, newSlug, isRenamed);
        report.skipped.push({
          repo: newSlug,
          reason: `README size ${kb} KB exceeds auto-sync limit (${limitKb} KB); recommend manual Agent sync`,
        });
        continue;
      }
    }

    const diffStat =
      item.status === "OUTDATED"
        ? (isRenamed
            ? run("git", ["diff", "--stat", `HEAD:content/repos/${oldSlug}/source/README.md`, `${relDir}/source/README.md`])
            : run("git", ["diff", "--stat", `${relDir}/source/README.md`])
          ).stdout.trim()
        : "";

    // Invoke Gemini CLI in headless mode
    const prompt = buildAgentPrompt(item, diffStat, newSlug);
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
    `\n[daily-sync] Done: ${report.updated.length} updated, ${report.skipped.length} skipped, ${report.failed.length} failed.`
  );
}

main();
