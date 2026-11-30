# zdoc web

`zdoc.app` v2 纯静态前端站点（基于 **Astro 5 SSG + Tailwind CSS v4 + Cloudflare Workers Static Assets**），只负责内容渲染、多语言路由兼容与轻量交互，与内容数据层（`../content`）保持完全解耦。

## 目录结构

```text
web/
├── wrangler.jsonc          # Cloudflare Workers + Static Assets 配置
├── worker/
│   └── index.ts            # 边缘 Worker：根路径语言跳转、?lang= 兼容、/blob|/tree 跳转、大小写 301、404 兜底
├── public/
│   ├── ads/                # 赞助商静态图片
│   ├── icon.png
│   └── robots.txt
└── src/
    ├── components/         # Astro 轻量组件（AppHeader / MarkdownViewer / AiCtaDropdown / RepoCard / AdBanner 等）
    ├── i18n/               # 9 种语言文案与格式化工具
    ├── layouts/            # 公共 HTML Layout（含防闪烁主题脚本与 SEO hreflang）
    ├── lib/                # content/ 数据加载、构建期 Markdown 渲染管线（remark/rehype）
    ├── pages/              # 静态页面路由、/raw/*.md 静态端点、/sitemap.xml、404 未收录兜底页
    └── styles/             # 全局主题变量、github-markdown.css、highlight.js 明暗主题
```

## 本地开发与构建

默认自动读取同仓的 `../content`（也可通过环境变量 `ZDOC_CONTENT_DIR` 指定其他路径）：

```bash
pnpm install
pnpm dev      # Astro 本地开发（http://localhost:4321）
pnpm build    # 类型检查 + 全量静态构建输出至 dist/
pnpm preview  # 预览静态构建产物
```

## Cloudflare Workers 部署说明

1. **Root directory**：`web`
2. **Build command**：`pnpm build`
3. **Deploy command**：`npx wrangler deploy`
4. **Preview command**：`npx wrangler versions upload`
5. **环境变量**：
   * `NODE_VERSION=22`
   * `SITE_URL=https://zdoc.app`
