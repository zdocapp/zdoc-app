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
│   ├── scripts/              # check-updates.mjs（探测/同步）、validate.mjs（严格校验）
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
- **Non-production branch deploy command（预览命令）**：`npx wrangler versions upload`
- **Environment variables（环境变量）**：
  - `NODE_VERSION=22`
  - `SITE_URL=https://zdoc.app`

> 说明：`web/wrangler.jsonc` 配置了 `assets.directory = "./dist"` 与 `run_worker_first = ["/"]`。所有已收录的静态页面与 `/raw/*.md` 均由边缘免费静态直出，不消耗 Worker 调用额度；仅根路径 `/`、旧链重定向、大小写纠偏与 404 会进入 Worker。
