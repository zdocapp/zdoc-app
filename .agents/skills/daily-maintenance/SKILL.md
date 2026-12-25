---
name: daily-maintenance
description: >-
  zdoc.app 每日例行维护顶层编排技能：按序串联 Issue 审查（triage-issues）、GitHub Trending 榜单同步（sync-trending 仅 Part A）、已批准新仓上架与已有仓增量同步（sync-repo）、Registry 校准与全量静态构建验收。当用户要求执行“每日维护”或“全量日常同步”时使用。
---

# zdoc.app 每日例行维护编排技能（`daily-maintenance`）

> **定位**：薄编排层，本身完全幂等。所有单任务规则均沉淀在对应原子/领域技能中，本技能只负责**执行顺序、批量调度、全量验收与统一汇总**。

---

## 一、红线约束

1. **禁碰 `.env`**：禁止读取、打印、修改或提交任何 `.env` 文件。
2. **禁调用外部付费 API / CLI Agent**：严禁运行 `daily-agent-sync.mjs`、`onboard-repos.mjs`、不带 `--fetch-only` 的 `sync-trending.mjs` 或 `gemini` CLI；所有工作由当前 Coding Agent 及独立 Worker 子会话完成。
3. **主会话 / Worker 分工**：主会话负责脚本、注册、单仓原子 `git commit`、全量构建与汇报；所有翻译与审校由主会话按 [sync-repo](../sync-repo/SKILL.md) 规范派发隔离的 [translate-readme](../translate-readme/SKILL.md) / [review-translation](../review-translation/SKILL.md) 子会话完成。
4. **只提交不推送**：只做本地 `git commit`，禁止自动 `git push`（除非用户明确要求）。

---

## 二、编排执行顺序

### Step 1：拉取最新代码
确认 `git status` 工作区干净后执行：`git pull --rebase origin main`。

### Step 2：审查 `repo-request` Issues
按 [triage-issues](../triage-issues/SKILL.md) 完整执行待审 Issue 分流，记下新批准单中声明的 `preserve_terms`。

### Step 3：同步今日 GitHub Trending 榜单（仅 Part A，不做自动预收录）
按 [sync-trending](../sync-trending/SKILL.md) 默认流程执行 **Part A（榜单快照与 9 语种简介）**；**不再自动执行 Part B（英文仓 `en -> zh` 预收录）**，除非维护者本轮明确指令开启。

### Step 4：上架已 `approved` 的新仓 Issues
1. 获取待上架清单：`node content/scripts/local-onboard-issues.mjs --json`
2. 若 `pending` 非空，按**单仓串行**依次调用 [sync-repo](../sync-repo/SKILL.md) 的 **`onboard` 模式**（传入该单记录的 `preserve_terms`）。
3. 若 `already_indexed` 存在未关闭旧单，在汇总中提醒（推送 `main` 后由 `close-published-issues.yml` 自动关单；如需本地补关可运行 `--close-published`）。

### Step 5：同步已有仓库 README 更新
1. 探测待更新仓库：`node content/scripts/check-updates.mjs --json`（建议中小仓优先、>100 KB 巨型仓放最后）。
2. 各仓目录独立且不改 `registry.json`（除 `RENAMED` 外），可**单仓串行或 2~3 仓小批量并发**按 [sync-repo](../sync-repo/SKILL.md) 的 **`update` / `rename` 模式**推进：
   * 主会话批量执行 `--sync-source` 与 `diff-summary.mjs` 审校门槛判定；
   * 并发派发各仓的 `translate-readme` →（按门槛）`review-translation` Worker 子会话；
   * 批次完成后主会话按**单仓串行**复验 `--strict` 并执行单仓原子提交（`RENAMED` 单独执行 0-token 搬迁提交）。

### Step 6：校准 Registry（激活挂链 / 休眠超时预览 / 扩充语种）
运行 `node content/scripts/reconcile-registry.mjs --commit`（无变动自动跳过）。
若输出 `[EXPANDED]`，对每个扩充仓库依次按 [sync-repo](../sync-repo/SKILL.md) 的 **`expand` 模式**补翻并审校新增语种。

### Step 7：全量验收与汇总汇报
1. 若本轮产生了任意新 commit，必须运行全量验收（无变更则跳过）：
   ```bash
   npm run content:validate:strict
   pnpm --dir web build
   ```
2. 向维护者输出简洁汇总，等待审核并执行 `git push origin main`：
   * **Issue 审查明细**：`approved` / `needs-info`（区分 `missing_zdoc_link` 与 `invalid_zdoc_link` 并附 `found_zdoc_urls`）/ `rejected` / `needs-human-review` / 已收录关闭 / 重复单；
   * **本地新增 commit 列表**与 **Trending / 新仓 / 增量 / 改名 / `invalid` Issues 明细**；
   * **独立审校实效摘要**：逐仓列出审校状态（`已审：修复 X P0 / Y P1`、`已审：无问题`、`跳过：轻量增量`）及可选待抽检页面提示；
   * **全量校验与构建结果**。
