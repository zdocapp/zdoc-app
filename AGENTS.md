# zdoc 工作手册（Agent Guide）

本仓库是 `zdoc.app` v2 的统一 Monorepo，由两个完全解耦的顶层目录组成：

- `content/`：多语言 GitHub README 数据真源、确定性脚本与严格校验门禁（契约见 [content/content-contract.md](./content/content-contract.md)）。
- `web/`：纯静态 Astro 5 + Tailwind CSS v4 前端站点与 Cloudflare Workers Static Assets 边缘路由（构建期通过 `ZDOC_CONTENT_DIR` 只读加载 `../content`）。

---

## 一、全局红线（所有任务无条件遵守）

1. **禁碰 `.env`**：**禁止读取、打印、修改或提交任何 `.env` 文件**——脚本会自动静默加载环境变量或 `content/.env` 中的 `GITHUB_TOKEN`。
2. **只提交不推送**：默认只做本地 `git commit`，**禁止自动 `git push`**（除非用户明确要求）。
3. **确定性交给脚本**：禁止手写 `curl` 调 GitHub API，禁止手工覆写/重排 `content/registry.json`，禁止跳过 `content/scripts/validate.mjs --strict`。
4. **收录排序原则**：首页「推荐项目」严格按 `content/registry.json` 中 `repos` 数组的先后顺序展示；**新增仓库必须追加到数组末尾**，严禁插入顶部/中间或重排既有条目。
5. **禁外部付费 API / CLI Agent**：本地维护严禁运行 `daily-agent-sync.mjs`、`onboard-repos.mjs`、不带 `--fetch-only` 的 `sync-trending.mjs` 或 `gemini` CLI；所有翻译与审校由当前 Coding Agent 及其派发的隔离 Worker 子会话完成。

---

## 二、技能体系索引（优先按需加载对应 Skill）

完整使用场景与维护节奏见 [docs/skills-guide.md](./docs/skills-guide.md)。本项目所有技能统一沉淀在 `.agents/skills/`：

| 技能 | 角色 | 职责与适用时机 |
| :--- | :--- | :--- |
| [daily-maintenance](./.agents/skills/daily-maintenance/SKILL.md) | 顶层编排（主会话） | 每日例行全量维护：串联 Issue 审查、Trending 榜单同步、新仓上架、增量同步、Registry 校准与全量构建 |
| [triage-issues](./.agents/skills/triage-issues/SKILL.md) | 独立任务（主会话） | 独立审查开放的 `repo-request` Issues 并通过模板脚本打标/回复 |
| [sync-trending](./.agents/skills/sync-trending/SKILL.md) | 独立任务（主会话） | 同步每日 GitHub Trending 榜单与 9 语种简介审校（Part B 英文仓预收录默认停用，按需手动触发） |
| [sync-repo](./.agents/skills/sync-repo/SKILL.md) | 单仓引擎（主会话） | 对单个仓库执行完整闭环（`onboard` / `preview` / `update` / `expand` / `rename` + 单仓原子提交） |
| [outreach-pr](./.agents/skills/outreach-pr/SKILL.md) | 主动扩张（主会话） | 两段式外联：预收录 → 确认线上 200 → 隔离工作区起草最小化 PR → 人工确认后走 `gh` CLI 提交 |
| [translate-readme](./.agents/skills/translate-readme/SKILL.md) | Worker 子会话 | **翻译规范唯一真源**：单仓 1~8 语种全量/增量/补全翻译、格式红线与严格自检 |
| [review-translation](./.agents/skills/review-translation/SKILL.md) | Worker 子会话 | **审校规范唯一真源**：独立上下文母语视角质检、P0/P1 修复与 9 语种简介核验 |
| [evaluate-translation](./.agents/skills/evaluate-translation/SKILL.md) | 只读评测（主会话 + 隔离只读子会话） | **只读质检与横评裁判**：单译文打分、单仓全 8 语种体检、多模型盲测对比与原生译文对标报告 |

---

## 三、`content/` 基础约定

### 1. 支持的 9 种语言（ISO 639-1 字母序）

`de`（Deutsch）、`en`（English）、`es`（Español）、`fr`（Français）、`ja`（日本語）、`ko`（한국어）、`pt`（Português）、`ru`（Русский）、`zh`（简体中文）。

* 默认覆盖除 `source.lang` 外的全部 **8 种**目标语言；若 `content/registry.json` 为某仓配置了 `target_langs` 子集，则正文仅需覆盖子集中除 `source.lang` 外的语种；
* 无论正文覆盖多少语种，均需补全 `meta.json.descriptions` 全部 **9 种语言**（原仓库简介为空字符串 `""` 时各语种保持 `""`）。

### 2. 常用确定性脚本速查

```bash
node content/scripts/check-updates.mjs [--repo owner/repo] [--sync-source] [--json]
node content/scripts/register-repo.mjs --repo owner/repo [--preview] [--target-langs all|zh] [--origin <slug>] [--sync-source]
node content/scripts/update-meta.mjs --repo owner/repo --lang zh[,ja] | --all-existing
node content/scripts/diff-summary.mjs --repo owner/repo --json
node content/scripts/validate.mjs [--repo owner/repo] [--lang zh] [--strict]
node content/scripts/reconcile-registry.mjs [--commit]
node content/scripts/outreach-pr.mjs --check|--prepare|--submit|--record --repo owner/repo
node content/scripts/eval-metrics.mjs --repo owner/repo --lang all|zh [--with-upstream-native] [--blind] [--json]
```

---

## 四、`web/` 前端开发与校验规范

* 技术栈：**Astro 5 SSG + Tailwind CSS v4 + Cloudflare Workers (Static Assets)**。
* 数据解耦边界：`web/` 仅在构建期通过 `web/src/lib/content.ts` 读取 `../content`（或 `ZDOC_CONTENT_DIR` 环境变量），不要在前端代码中引入 `content/scripts/` 或服务端动态运行时依赖。
* 任何对 `web/` 的修改，提交前必须运行：
  ```bash
  pnpm --dir web build
  ```
  确保 `astro check`（0 errors / 0 warnings / 0 hints）与全量静态构建通过，且提交信息使用 `feat(web):` / `fix(web):` / `chore(web):` 前缀。
