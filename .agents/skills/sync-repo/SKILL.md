---
name: sync-repo
description: >-
  对单个 GitHub 仓库执行完整的 zdoc.app 内容闭环（注册/拉源 → 派发独立翻译子会话 → 按门槛派发独立审校子会话 → 严格校验与单仓原子提交）。支持新仓上架（onboard）、预收录（preview）、增量更新（update）、语种扩充（expand）与改名搬迁（rename），适合单独处理或调试任意单个仓库。
---

# 单仓生命周期闭环技能（`sync-repo`）

> **执行角色**：**主会话编排协议**（不可作为嵌套子会话运行）。所有 `content/registry.json` 写入与单仓原子 `git commit` 均由主会话掌控；翻译与审校由主会话派发**完全隔离的 Worker 子会话**执行。

---

## 一、支持的 5 种操作模式

| 模式 (`action`) | 典型场景 | 是否修改 `registry.json` | 审校门槛 |
| :--- | :--- | :---: | :--- |
| `onboard` | 正式上架新仓（如 `approved` Issue，或手动收录） | 是 | **必审** |
| `preview` | 预收录仓库（如 Trending `en -> zh` 或 Outreach 预收录） | 是 | **必审** |
| `update` | 同步已有仓库的上游 README 更新（`OUTDATED` / `INCOMPLETE`） | 否 | `INCOMPLETE` **必审**；`OUTDATED` 由 `diff-summary.mjs` 判定 |
| `expand` | 补翻 `reconcile-registry.mjs` 新增的 `target_langs` | 否（已由 reconcile 更新） | **必审**（仅审新增语种） |
| `rename` | 上游仓库改名/迁组（`RENAMED`，0 token 目录搬迁） | 是（写 `aliases`） | 跳过（无内容变动） |

---

## 二、红线约束

1. **禁碰 `.env`**：禁止读取、打印、修改或提交任何 `.env` 文件。
2. **禁止手改 `registry.json`**：只允许通过官方脚本（`register-repo.mjs` / `prepare-trending-onboard.mjs` / `check-updates.mjs` / `reconcile-registry.mjs`）写入，严禁手工重排既有条目。
3. **只提交不推送**：默认仅做单仓本地 `git commit`，禁止自动 `git push`（除非用户明确要求）。
4. **子会话隔离**：
   * 翻译（Phase A）与审校（Phase B）必须是**两个完全隔离的全新子会话**，严禁共享上下文；
   * Worker 子会话严禁操作 Git 或修改 `content/registry.json`；
   * 主会话只做轻量调度，不在主会话直接通读长 README 或做全文翻译。

---

## 三、标准执行流程

### 阶段 0：准备与拉源（主会话执行）

按 `action` 选择对应确定性命令：

* **`onboard`（正式新仓）**：
  ```bash
  node content/scripts/register-repo.mjs --repo {owner}/{repo} [--preserve-terms "A,B"] [--target-langs all|zh,ja] --sync-source --json
  ```
* **`preview`（预收录仓）**：
  * 来自 Trending 候选（自动复用 Trending 9 语种简介）：
    ```bash
    node content/scripts/prepare-trending-onboard.mjs --apply --repo {trending_slug} --json
    ```
  * 其他来源（如 Outreach 或手动指定）：
    ```bash
    node content/scripts/register-repo.mjs --repo {owner}/{repo} --preview --target-langs <all|zh|...> --origin <outreach|manual> [--preserve-terms "A,B"] --sync-source --json
    ```
* **`update` / `rename`（已有仓同步）**：
  ```bash
  node content/scripts/check-updates.mjs --repo {owner}/{repo} --sync-source --json
  ```
  * 若返回 `UP_TO_DATE`：直接结束并汇报跳过。
  * 若返回 `RENAMED`（纯改名无正文变化）：直接跳至 **阶段 3** 提交搬迁与 `registry.json`。
  * 若返回 `OUTDATED`：立即运行确定性门槛判定（保存 `review_recommended` 与 `reason`）：
    ```bash
    node content/scripts/diff-summary.mjs --repo {owner}/{repo} --json
    ```
* **`expand`（补翻新增语种）**：源已就绪，记录待补翻的新增语种清单 `added_langs`。

---

### 阶段 1：Phase A — 独立翻译子会话

向全新 Worker 子会话传入以下契约，要求其严格按 [translate-readme](../translate-readme/SKILL.md) 执行：
* `repo`: `{owner}/{repo}`
* `mode`: `onboard`/`preview` 用 `full`；`update(OUTDATED)` 用 `incremental`；`update(INCOMPLETE)`/`expand` 用 `expand`
* `target_langs`: 本次需要翻译的语种列表
* `preserve_terms`: 从 `registry.json` 与入参合并的保留词

**大仓自适应拆分策略（防上下文截断）**：
* **普通仓（`source/README.md` ≤ 25 KB，或仅 1~2 个语种）**：派发 **1 个** `translate-readme` 子会话（`write_meta: true`），一次性完成所有目标语种与 9 语种 `descriptions`，通过 `validate.mjs --repo {owner}/{repo} --strict` 后返回。
* **超大仓（`source/README.md` > 25 KB 且目标语种 ≥ 4 个）**：
  1. 主会话按 1~2 个语种为一组，并发派发多个 `translate-readme` 子会话（统一传 `write_meta: false`，各自用 `validate.mjs --repo {owner}/{repo} --lang <组内语种> --strict` 验收）；
  2. 全部子会话返回后，主会话（或 1 个轻量辅助子会话）补全 9 语种 `meta.json.descriptions` 并运行确定性合并脚本：
     ```bash
     node content/scripts/update-meta.mjs --repo {owner}/{repo} --all-existing
     node content/scripts/validate.mjs --repo {owner}/{repo} --strict
     ```

---

### 阶段 2：Phase B — 独立审校子会话

* **跳过条件**：仅当 `action === update`、`status === OUTDATED` 且 `diff-summary.mjs` 返回 `review_recommended: false` 时，才跳过本阶段并记为 `跳过：轻量增量 (<reason>)`。其余所有场景（`onboard`、`preview`、`INCOMPLETE`、`expand`、`review_recommended: true`）**一律必审**。
* **派发方式**：另起**与 Phase A 完全隔离的全新 Worker 子会话**，按 [review-translation](../review-translation/SKILL.md) 流水线模式（`pipeline: true`）执行单轮审校与 P0/P1 修复：
  * `onboard` / `preview`：`mode: full`，覆盖全部已翻语种 + 9 语种 `descriptions`；
  * `update(OUTDATED)`：`mode: incremental`，基于未提交 `git diff` 审校变更段落 + 9 语种 `descriptions`；
  * `expand` / `update(INCOMPLETE)`：`mode: langs`，聚焦本次补翻的语种 + 9 语种 `descriptions`。

---

### 阶段 3：Phase C — 终检、原子提交与失败兜底（主会话执行）

1. **越界检查与终检**：
   * 检查 `git status --short`，确认子会话未修改目标仓之外的任何文件；
   * 复验 `node content/scripts/validate.mjs --repo {owner}/{repo} --strict` 确保 **0 errors, 0 warnings**（纯 `rename` 也需通过）。
2. **按场景执行单仓原子提交**：
   * `onboard`（首次上架）：
     ```bash
     git add content/registry.json content/repos/{owner}/{repo}
     git commit -m "translation({owner}/{repo}): initial <N> language(s)"
     # 全 8 语种写作 initial 8 languages，1 语种写作 initial 1 language
     ```
   * `preview`（预收录）：
     ```bash
     git add content/registry.json content/repos/{owner}/{repo}
     git commit -m "translation({owner}/{repo}): initial <N> language(s) (<origin> preview)"
     ```
   * `update`（增量同步 / 补全）：
     ```bash
     git add content/repos/{owner}/{repo}
     git commit -m "translation({owner}/{repo}): sync README update"
     ```
   * `expand`（补翻新增语种）：
     ```bash
     git add content/repos/{owner}/{repo}
     git commit -m "translation({owner}/{repo}): add <langs> translation(s)"
     ```
   * `rename`（纯改名搬迁）：
     ```bash
     git add content/registry.json content/repos/
     git commit -m "chore({owner}/{repo}): migrate renamed repo from <old_slug>"
     ```
3. **失败回滚兜底**：若某阶段失败且无法恢复，立即清理本次未提交半成品（还原 `content/registry.json` 与 `content/repos/{owner}/{repo}` 未提交变更），记录失败原因后退出，不留下脏工作区，也不阻塞批处理中的其余仓库。
