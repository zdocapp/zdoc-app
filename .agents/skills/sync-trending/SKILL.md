---
name: sync-trending
description: >-
  独立执行每日 GitHub Trending 同步任务：默认执行 Part A（抓取最新榜单快照、补齐 9 语种项目简介并进行独立轻量审校、校验提交）；Part B（英文仓 en -> zh 预览预收录）默认停用，仅在维护者明确要求时按需执行。
---

# 每日 GitHub Trending 同步技能（`sync-trending`）

> **执行角色**：主会话独立任务（完全幂等）。**默认仅执行 Part A（榜单快照与 9 语种简介）**；**Part B（英文仓 `en -> zh` 预收录）已默认停用**，仅当维护者明确指定（如“连同预收录一起跑”或“只跑今日预收录”）时才按需执行。

---

## 一、红线约束

1. **禁碰 `.env`**：禁止读取、打印、修改或提交任何 `.env` 文件。
2. **禁调用外部付费 API**：严禁运行不带 `--fetch-only` 的 `sync-trending.mjs`；所有简介翻译与审校均由当前 Agent 与独立子会话完成。
3. **只提交不推送**：仅做本地 `git commit`，禁止自动 `git push`。

---

## 二、Part A：同步今日 Trending 榜单与 9 语种简介

1. **抓取并合并当日快照**（自动复用近 7 天未变更条目的既有译文）：
   ```bash
   node content/scripts/sync-trending.mjs --fetch-only
   ```
2. **翻译并轻量审校新增简介**（仅当输出提示 `need translation > 0` 时执行）：
   * 主会话直接补全当日 `content/trending/YYYY/MM/YYYY-MM-DD.json` 中缺失的 9 语种 `descriptions`（仅修改缺失的 `descriptions` 字段，严禁改动其他字段，保持 2 空格缩进合法 JSON）。
   * 派发 **1 个轻量独立审校子会话**，**仅审校本次新增翻译的条目**（不改已缓存复用的老条目；重点核验罗曼/斯拉夫语形容词性数一致、`framework`/`agent`/`SDK`/`CLI` 等通用技术词不生硬直译、中日全角标点统一）并直接就地修复确认问题。
3. **确定性校验**：
   ```bash
   node content/scripts/sync-trending.mjs --validate-only
   ```
4. **按需提交**（仅当 `git status --porcelain content/trending/` 有变动时）：
   ```bash
   git add content/trending/YYYY/MM/YYYY-MM-DD.json
   git commit -m "chore(trending): sync GitHub Trending YYYY-MM-DD"
   ```

---

## 三、Part B（默认停用，仅按需手动触发）：预收录今日英文 Trending 仓（仅 `en -> zh`）

> 默认跳过本节，仅在维护者明确要求执行 Trending 预收录时运行。

1. **扫描合格候选**（脚本自动跳过已收录仓、非英文源仓、自带原生中文 README 的仓以及超大/过短仓）：
   ```bash
   node content/scripts/prepare-trending-onboard.mjs --json
   ```
2. **单仓串行预收录**：若 `eligible` 非空，按**单仓串行**依次对每个候选执行 [sync-repo](../sync-repo/SKILL.md) 的 **`preview` 模式**（保障 `content/registry.json` 与仓目录同 commit 原子性）：
   * 阶段 0：`node content/scripts/prepare-trending-onboard.mjs --apply --repo {trending_slug} --json`（自动注册 `target_langs: ["zh"]`、`origin: "trending"`、`preview_since` 并复用 Trending 9 语种简介）；
   * 阶段 1：派发独立 [translate-readme](../translate-readme/SKILL.md) 子会话（仅翻 `zh` + 补齐可能缺失的 `missing_description_langs` 确保 9 语种完整）；
   * 阶段 2：派发独立 [review-translation](../review-translation/SKILL.md) 子会话（**必审** `zh` 正文 + 9 语种 `descriptions`）；
   * 阶段 3：主会话复验 `--strict` 并单仓原子提交：
     ```bash
     git add content/registry.json content/repos/{owner}/{repo}
     git commit -m "translation({owner}/{repo}): initial 1 language (trending zh preview)"
     ```

---

## 四、输出汇总

汇报当日快照文件与新增翻译条目数、轻量审校结论；若本轮显式启用了 Part B，补充汇报候选筛选数 / 成功预收录仓列表 / 跳过或失败明细。
