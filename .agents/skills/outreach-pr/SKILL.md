---
name: outreach-pr
description: >-
  主动向目标开源仓库推广 zdoc.app 的两段式技能：Stage 1 完成资格/防重/原生多语言检查并调用 sync-repo 预收录（默认全 8 语种）；Stage 2 验证线上 zdoc.app 页面返回 HTTP 200 后，在隔离临时目录适配目标仓库 README 风格起草最小化 PR，并在强制人工确认后通过 gh CLI 提交与记录本地私有台账（不入 Git）。
---

# 主动预收录与上游提 PR 技能（`outreach-pr`）

> **执行角色**：主会话独立任务（高敏感外部写操作，**强制两段式 + 人工确认红线**）。
> **默认策略**：预收录默认覆盖除源语言外的全 **8 种语言**（也支持按需指定 `--target-langs zh`），外联台账仅保存在本地 gitignored 私有路径 `.local/outreach-log.json`（可通过环境变量 `ZDOC_OUTREACH_LOG` 覆盖），**严禁提交到公开仓库**。

---

## 一、红线约束（必须全部满足）

1. **先上线 200，再提 PR**：严禁在 `https://zdoc.app/{lang}/{owner}/{repo}` 返回 HTTP 200 前向上游创建 PR（避免维护者点开 404 当垃圾 PR 关闭）。
2. **绝不重复骚扰**：若脚本检测到目标仓已挂 zdoc 链、上游存在历史 open/closed zdoc PR（通过 GitHub API 实时检索）或本地私有台账 `.local/outreach-log.json` 已有记录，立即停止，严禁二次打扰。
3. **尊重原生翻译与贡献规范**：
   * 绝不替换或删除目标仓已人工维护的原生 `README_xx.md`，仅补充上游缺失语种；
   * 若目标仓 `CONTRIBUTING.md` 明确禁止自动/外部翻译 PR，立即放弃。
4. **强制人工审批门槛**：在执行带 `--confirm` 的 `--submit` 前，必须先运行 `--submit` 干跑预览，把**提 PR 的 GitHub 账号 `@actor`、完整 README diff、PR 标题与正文**展示给维护者并获得明确同意后，才可提交。
5. **鉴权隔离与工作区隔离**：外部 fork/clone/PR 严格走本地 `gh` CLI（不碰 `.env`），临时克隆目录放在系统临时目录（`/tmp/zdoc-outreach/`），严禁在 `zdoc-app` 仓库内嵌套 clone。
6. **外联台账永不入库**：`zdoc-app` 是公开仓库，PR 推广记录与状态追踪仅存于本地未追踪的 `.local/outreach-log.json`（或 `ZDOC_OUTREACH_LOG` 指定路径），**严禁 `git add` 或提交任何外联台账文件**。

---

## 二、Stage 1：资格检查与本地预收录

### 1. 资格、防重与原生语种探测
```bash
node content/scripts/outreach-pr.mjs --check --repo {owner}/{repo} --target-langs all --json
```
* 若 `blockers` 非空（已挂链 / 归档 / 已有历史 PR / 已有外联记录 / 全语种均已有原生译文），直接向维护者汇报原因并停止。
* 记下脚本输出的 `recommended_zdoc_langs`（已自动剔除源语言及上游原生已有语种）。

### 2. 调用 `sync-repo` 完成预收录
* 若该仓尚未完整收录或需要从子集升级为全 8 语种，按 [sync-repo](../sync-repo/SKILL.md) 的 **`preview` 模式**执行：
  * 注册命令：`node content/scripts/register-repo.mjs --repo {owner}/{repo} --preview --target-langs all --origin outreach --sync-source --json`
  * 依次走完独立 `translate-readme` → 独立 `review-translation`（必审）→ `--strict` 校验与单仓原子提交。
* 若 `all_live_200: false`，**在此暂停并提醒维护者**：先将本次预收录 commit 推送到 `origin/main` 并等待线上部署生效，再进入 Stage 2。

---

## 三、Stage 2：线上 200 校验、起草 PR 与人工确认提交

### 1. 复核线上页面 200 可访问
```bash
node content/scripts/outreach-pr.mjs --check --repo {owner}/{repo} --target-langs all --json
```
确认 `ready_for_pr: true` 且 `all_live_200: true`（所有拟放入 PR 的链接全部返回 HTTP 200）。

### 2. 准备隔离临时工作区
```bash
node content/scripts/outreach-pr.mjs --prepare --repo {owner}/{repo} --json
```
* 记录返回的 `workdir`、`actor`、`readme_path` 与 `contributing_paths`。
* 如存在 `CONTRIBUTING.md` 或 PR 模板，先阅读确认无冲突要求。

### 3. 适配上游风格，做最小化 README 编辑
仅修改 `workdir` 下的 `README.md`：
* **视觉一致**：观察原 README 顶部是居中 HTML `<p align="center">`、Shields 徽章还是纯 Markdown 导航行，用**完全一致的风格**加入紧凑的一行多语言链接（仅放 `recommended_zdoc_langs`，保留上游已有的原生翻译链接）。
* **零侵入**：不改动原 README 的其他任何排版、徽章或正文。
* **PR 文案规范**（写入 `/tmp/zdoc-outreach/{owner}__{repo}-pr.md`）：
  * 使用与上游仓库一致的语言（通常为简洁礼貌的英文）；
  * 直截了当说明：已为本项目生成了可在线预览的零侵入多语言 README（附上 2~3 个代表性线上预览链接方便维护者一键点开验质），说明不向仓库塞入 `README_xx.md`、每日按 diff 增量同步、随时删链接即可退出；
  * 语气克制真诚，不带营销口号或夸张承诺。

### 4. 干跑预览 → 人工确认 → 正式提交
1. **先执行干跑预览（不推送、不建 PR）**：
   ```bash
   node content/scripts/outreach-pr.mjs --submit \
     --repo {owner}/{repo} \
     --workdir <workdir> \
     --title "<PR 标题>" \
     --body-file <body-file> \
     --langs <recommended_zdoc_langs 逗号分隔>
   ```
2. 向维护者完整展示 `@actor`、目标仓、README diff、PR 标题与正文，**等待维护者明确确认**。
3. **获得确认后**追加 `--confirm` 执行推送、创建 PR 并自动写入本地私有台账 `.local/outreach-log.json`（已 gitignore，无需也严禁提交到仓库）：
   ```bash
   node content/scripts/outreach-pr.mjs --submit \
     --repo {owner}/{repo} \
     --workdir <workdir> \
     --title "<PR 标题>" \
     --body-file <body-file> \
     --langs <recommended_zdoc_langs 逗号分隔> \
     --confirm
   ```
