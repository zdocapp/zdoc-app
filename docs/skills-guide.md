# zdoc.app 技能使用说明书

> 给维护者与外部贡献者的速查手册：不需要记脚本参数，只需看“我想做什么”，直接告诉 Coding Agent 调用对应技能即可。

---

## 一、我想做什么 → 用哪个技能（速查表）

| 我想做什么 | 调用技能 | 怎么跟 Agent 说（示例） |
| :--- | :--- | :--- |
| **每天做一次全量例行维护**（审 Issue + 同步 Trending + 新仓上架 + 已有仓增量同步 + 构建验收） | [`daily-maintenance`](../.agents/skills/daily-maintenance/SKILL.md) | “跑一遍 `daily-maintenance` 每日维护” |
| **只处理开放的提交申请 Issues**（审核/打标/回复，不翻译） | [`triage-issues`](../.agents/skills/triage-issues/SKILL.md) | “用 `triage-issues` 审查一下当前开放的 repo-request Issues” |
| **只同步今日 GitHub Trending 榜单**（抓榜、9 语种简介翻译审校；预收录默认停用） | [`sync-trending`](../.agents/skills/sync-trending/SKILL.md) | “运行 `sync-trending`”（如需手动加跑预收录再明确说明） |
| **单独上架 / 预收录 / 增量同步某一个仓库**（完整闭环并提交） | [`sync-repo`](../.agents/skills/sync-repo/SKILL.md) | “用 `sync-repo` 正式上架 `owner/repo`” / “用 `sync-repo` 同步 `owner/repo` 的 README 更新” |
| **单独翻译或调试某一个仓库的 1~8 种语言**（不提交 Git，适合调优/重翻） | [`translate-readme`](../.agents/skills/translate-readme/SKILL.md) | “用 `translate-readme` 把 `owner/repo` 重新翻译为 `zh` 和 `ja`” |
| **单独审校润色某一个仓库的译文质量**（直接修改译文并严格校验） | [`review-translation`](../.agents/skills/review-translation/SKILL.md) | “用 `review-translation` 审校修复 `owner/repo` 的全部译文” |
| **只读评测译文质量 / 全 8 语种体检 / 多模型盲测横评 / 对标原仓原生译文** | [`evaluate-translation`](../.agents/skills/evaluate-translation/SKILL.md) | “用 `evaluate-translation` 评测 `owner/repo` 全部 8 语种” / “盲测对比 `a.md` 和 `b.md`” / “对比 `owner/repo` 中文译文和原仓自带 `README_zh.md`” |
| **主动选一个热门开源仓预收录并向对方提 PR**（先上线 200，再人工确认发 PR） | [`outreach-pr`](../.agents/skills/outreach-pr/SKILL.md) | “用 `outreach-pr` 对 `owner/repo` 做 Stage 1 预收录” → 推送上线后：“继续执行 `outreach-pr` Stage 2 起草 PR” |

---

## 二、维护节奏建议（什么时候用什么）

### 每天必做（1 个入口）
* 直接跑 **`daily-maintenance`**。它会自动串联 `triage-issues` → `sync-trending` → `sync-repo`（新仓 + 增量）→ Registry 校准 → 全量构建验收。
* 跑完后检查汇总报告与本地 commit，确认无误再手动执行 `git push origin main`。

### 平时按需单跑（调试 / 加急 / 扩张）
* **有新用户催单或只想清 Issue**：单跑 **`triage-issues`**；想立刻单独上架其中某个仓，单跑 **`sync-repo`**。
* **想提前刷一次今日 Trending**：单跑 **`sync-trending`**（完全幂等，同一天可多次跑）。
* **某个仓库翻译质量不满意或想修单个语种**：单跑 **`translate-readme`** 或 **`review-translation`**。
* **迭代调优模型 / Prompt、想做只读打分或多模型横评**：单跑 **`evaluate-translation`**（支持一句话扫全 8 语种、多模型盲测对比、以及与目标仓自带原生译文对标，不修改任何文件）。
* **主动拓展收录范围**：挑中目标开源仓后跑 **`outreach-pr`**（先预收录并推送上线，确认 `zdoc.app` 返回 200 后，由你审核 diff 与文案再确认发出 PR）。

---

## 三、8 个技能的分层关系

```text
日常编排与业务任务（主会话执行，负责注册与单仓原子 commit）
  ├── daily-maintenance     ← 每日一键全量编排（串联下方技能）
  ├── triage-issues         ← Issue 审查分流
  ├── sync-trending         ← Trending 榜单快照与 9 语种简介（预收录默认停用）
  ├── sync-repo             ← 单仓闭环（注册/拉源 → 翻译 → 审校 → 原子提交）
  └── outreach-pr           ← 主动预收录 + 线上 200 校验 + 上游提 PR（需人工确认）

原子内容执行（隔离 Worker 子会话，不碰 Git 与 registry.json）
  ├── translate-readme      ← 单仓翻译（1~8 语种全量 / 增量 / 补全）
  ├── review-translation    ← 独立上下文审校与 P0/P1 修复（会改译文）
  └── evaluate-translation  ← 严格只读质量评测、全 8 语种体检与多模型盲测报告（不改文件）
```

---

## 四、使用前记住 3 条约定

1. **只提交不推送**：所有技能默认只做本地 `git commit`，最终推送 `git push origin main` 永远由维护者把关。
2. **外部 PR 必经确认**：`outreach-pr` 默认只输出干跑预览，必须先确认线上页面返回 HTTP 200 且由维护者明确同意后才会创建 PR。
3. **脚本兜底确定性**：所有技能底层都调用 `content/scripts/` 的零依赖脚本，常用独立核验命令：
   ```bash
   npm run content:validate:strict   # 全量译文与契约严格校验
   npm run content:test              # 脚本单元测试
   npm run build                     # 全量前端静态构建检查
   ```
