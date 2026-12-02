# zdoc-app

`zdoc.app` v2 统一仓库：\$0/月纯静态架构，将多语言 README 内容生产层（`content/`）与静态前端展示层（`web/`）清晰解耦在同一仓库中。

## 仓库结构

```text
zdoc-app/
├── AGENTS.md                 # AI Agent 统一工作手册（CLAUDE.md / GEMINI.md 指向此处）
├── package.json              # 根目录快捷命令
├── content/                  # 多语言 GitHub README 数据真源
│   ├── content-contract.md   # 目录结构与 meta.json 数据契约
│   ├── registry.json         # 收录仓库注册表
│   ├── scripts/              # check-updates.mjs、validate.mjs、daily-agent-sync.mjs、sync-trending.mjs
│   ├── trending/YYYY/MM/     # 每日 GitHub Trending 9 语种归档快照（YYYY-MM-DD.json，单一真源）
│   └── repos/{owner}/{repo}/ # meta.json + source/README.md + translations/{lang}.md
└── web/                      # Astro 5 SSG + Tailwind CSS v4 + Cloudflare Workers (Static Assets)
    ├── wrangler.jsonc        # Workers + Static Assets 配置（静态直出优先，未命中回退 Worker）
    ├── worker/               # 边缘路由 Worker（语言跳转、旧路由兼容、大小写 301、404 兜底）
    ├── public/               # 静态资源、robots.txt
    └── src/                  # 静态页面、组件、9 语种 UI 文案、构建期 Markdown 渲染管线
```

## 常用命令

```bash
# 安装前端依赖
pnpm --dir web install

# 内容层：探测上游 README 更新 / 校验全部仓库
npm run content:check
npm run content:validate:strict
npm run content:auto-sync -- --dry-run

# 前端层：本地开发 / 类型检查 + 全量静态构建 / 本地 Worker 预览
npm run dev
npm run build
npm run preview
```

## Cloudflare Workers 部署配置

在 Cloudflare 控制台 **Workers & Pages → Create → Import a repository** 直接连接本仓库：

- **Root directory（根目录）**：`web`
- **Build command（构建命令）**：`pnpm build`
- **Deploy command（部署命令）**：`npx wrangler deploy`
- **Non-production branch deploy command（预览命令）**：`npx wrangler preview`
- **Environment variables（环境变量）**：
  - `NODE_VERSION=22`
  - `SITE_URL=https://zdoc.app`

> 说明：`web/wrangler.jsonc` 配置了 `assets.directory = "./dist"` 与 `run_worker_first = ["/"]`。所有已收录的静态页面与 `/raw/*.md` 均由边缘免费静态直出，不消耗 Worker 调用额度；仅根路径 `/`、旧链重定向、大小写纠偏与 404 会进入 Worker。

## 每日全自动同步（GitHub Actions + Gemini CLI）

仓库内置 [.github/workflows/daily-sync.yml](./.github/workflows/daily-sync.yml)、[content/scripts/daily-agent-sync.mjs](./content/scripts/daily-agent-sync.mjs) 与 [content/scripts/sync-trending.mjs](./content/scripts/sync-trending.mjs)，每天北京时间 **00:23**（`16:23 UTC` 错峰主触发，并在 **02:37** / `18:37 UTC` 设幂等兜底补偿）自动完成 README 增量更新与 GitHub Trending 9 语种同步：

1. 在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中新增 1 个 Secret：
   - `GEMINI_API_KEY`：来自 Google AI Studio 的 API Key
2. 工作流执行流程：
   - 无上游更新时约 15 秒直接退出（不装依赖、0 Token 消耗）；
   - 有更新时按仓隔离调用无头 `gemini` Agent 执行增量翻译（单轮默认上限 `25` 仓 + `35` 分钟软时间预算，超出优雅顺延至兜底槽，不丢失已完成提交）；
   - 体积护栏按任务类型区分：全量翻译（`NEW` / `INCOMPLETE`）默认拦截 `> 100 KB` 原文，已收录巨型仓库的纯增量更新（`OUTDATED`）改为按上游 diff 体积拦截（默认 `> 40 KB` 才跳过并提 Issue，常规小幅增量自动定点同步）；
   - 单仓通过 `validate.mjs --strict`（0 error, 0 warning）才提交，失败自动回滚不阻塞其他仓；
   - 全部通过全量 `validate:strict` 与 `pnpm --dir web build` 后自动 `git push main`，触发 Cloudflare Workers 自动上线。
3. 支持在 GitHub **Actions → Daily README Auto Sync → Run workflow** 手动触发单仓测试或 `--dry-run` 演练。
