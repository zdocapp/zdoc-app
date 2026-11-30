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
└── web/                      # Astro 5 SSG + Tailwind CSS v4 + Cloudflare Pages
    ├── functions/            # Cloudflare Pages _middleware.ts（语言跳转、旧路由兼容、大小写 301）
    ├── public/               # 静态资源、_routes.json、robots.txt
    └── src/                  # 静态页面、组件、9 语种 UI 文案、构建期 Markdown 渲染管线
```

## 常用命令

```bash
# 安装前端依赖
pnpm --dir web install

# 内容层：探测上游 README 更新 / 校验全部仓库
npm run content:check
npm run content:validate:strict

# 前端层：本地开发 / 类型检查 + 全量静态构建 / 本地预览产物
npm run dev
npm run build
npm run preview
```

## Cloudflare Pages 部署配置

直接连接本仓库即可，无需跨仓拉取脚本或 Deploy Hook：

- **Root directory**：`web`
- **Build command**：`pnpm build`
- **Build output directory**：`dist`
- **Environment variables**：
  - `NODE_VERSION=22`
  - `SITE_URL=https://zdoc.app`

> 提示：批量翻译完成后建议按批次 `git push`，每次 push 只触发一次全量构建（约 10 秒）。
