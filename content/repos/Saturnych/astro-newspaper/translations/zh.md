# Astro Herald (astro-newspaper)

[**English**](./README.md) ·
[Deutsch](./README.de.md) ·
[Español](./README.es.md) ·
[Français](./README.fr.md) ·
[日本語](./README.ja.md) ·
[한국어](./README.ko.md) ·
[Português](./README.pt.md) ·
[Русский](./README.ru.md) ·
[中文](./README.zh-CN.md)

基于 [Astro](https://astro.build) 构建的在线报纸站点：支持文章、栏目、标签、作者、归档、搜索、RSS 与站点地图。

## 环境要求

- Node.js `>= 22.23.4`
- yarn 或 npm

## 快速开始

```sh
cp .env.example .env.local
npm install
npm run dev
```

开发服务器：`http://localhost:4444`

后台运行模式：

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## 数据源（`PUBLIC_DATA_SOURCE`）

| 值         | 说明 |
| ---------- | ---- |
| `markdown` | 本地 `.md` 文件（`PRIVATE_MARKDOWN_ARTICLES_DIR`，未配置时使用各语言对应的 `markdownArticlesDir` —— 例如 `src/content/{en,ru}/articles`） |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1（HTTP 查询 API） |

环境变量命名规范：`PUBLIC_*` 用于浏览器端安全的公开值，`PRIVATE_*` 用于敏感密钥。详见 [`.env.example`](.env.example)。

站点品牌基础配置位于 `src/config.ts`（当前启用的语言预设 + `sharedSiteConfig`）。预设包括：`src/config/presets/ru.ts`（默认 —— 单一 RU 语言，无前缀 URL，如 `/archive`）和 `src/config/presets/bilingual.ts`（EN+RU 双语示例，使用 `/[locale]/…`）。通过修改 `src/config.ts` 中的导入即可切换。各语言的导航、界面文案、Markdown 目录以及静态页面文案（`about` / `support`）位于 `src/config/locales/{code}.ts`。单语言模式下会隐藏语言切换器，且公开 URL 会省略语言路径段（`/ru/archive` → 301 `/archive`）。多语言模式下界面语言保存在 `localStorage`（`astronews-locale`）中，页面路径为 `/[locale]/…`。站点规范 URL 来自 `PUBLIC_SITE_URL`，未设置时使用 `sharedSiteConfig` 中的 `fallbackSiteUrl`。文章来源链接开关为 `PUBLIC_SHOW_ARTICLE_SOURCE`（覆盖 `sharedSiteConfig.showArticleSource`）。数据库与 R2 密钥见 `.env.example` 与 `astro.config.ts` 中的 `env.schema`。Node 版本见 `.nvmrc` / `package.json#engines`。

字体：`@fontsource` 仅包含 `cyrillic` / `cyrillic-ext` / `latin` 子集。Markdown 数据源按文件 `mtime` 缓存文章。封面图通过 `astro:assets` / Vercel Image 处理。文章 HTML 在读取时（所有数据源）及传入 `set:html` 前均会进行清洗消毒。默认兜底 OG 图片：`public/og-default.jpg`（1200×630）。

### Supabase 配置

1. 在 [Supabase](https://supabase.com) 创建一个项目。
2. 打开 **SQL Editor**，粘贴并执行唯一的初始化引导文件 [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql)（包含建表、全文检索 FTS、RPC、RLS 以及 Schema 缓存重载）。在旧项目上可安全重复执行，用于为归档列表补充/回填 `articles.year`。
3. **现有项目（10 万+ 文章规模升级）：** 还需运行一次 [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) —— 添加反规范化的 `month` / `ym` / `reading_minutes` / `search_meta` 字段，重建截断的 `search_vector`（包含 `search_meta`）、复合信息流/归档索引，以及更新后的 `search_articles` / `get_archive_years`。对于大型语料库预计需要几分钟。之后重新运行内容迁移，以便 upsert 保持这些字段为最新。
4. 应用环境变量（`PUBLIC_DATA_SOURCE=supabase`）：
   - `PRIVATE_SUPABASE_URL` — 项目 URL
   - `PRIVATE_SUPABASE_KEY` — **anon / publishable** 密钥（通过 RLS 限制为只读）
5. 内容迁移环境变量：
   - 设置 `PRIVATE_SUPABASE_SERVICE_ROLE_KEY`（Project Settings → API → `service_role`）；用于在执行 upsert 时绕过 RLS
   - 切勿将 `service_role` 放入客户端或提交到 git
   - 启用 RLS 后，仅凭 `PRIVATE_SUPABASE_KEY` 无法完成迁移

该文件是 Supabase SQL 的真源：包含截断的 `search_vector` + GIN/`btree_gin`、`search_articles`、`get_authors_paginated`、`get_archive_years`、trigram 索引，以及面向 `anon` / `authenticated` 的仅 `SELECT` RLS 策略。对于自托管 Postgres，请使用 [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql)（相同的 FTS/索引策略；数据提供程序通过 `websearch_to_tsquery` 而非 `ILIKE` 进行搜索）。

### Cloudflare D1 配置

可通过 D1 **HTTP 查询 API** 从当前的 Astro/Vercel SSR 运行时访问（与 Turso 使用相同的 SQLite 表结构）。

1. 在 [Cloudflare 控制台](https://dash.cloudflare.com/)创建 D1 数据库（或运行 `npx wrangler d1 create masthead-news`）。
2. 应用表结构：[`scripts/schema.d1.sql`](scripts/schema.d1.sql)（包含用于搜索的 FTS5 和用于归档列表的 `articles.year`）。
   未启用 FTS 的现有数据库：还需执行 [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)
   （仅包含 DDL/触发器 —— 随后 `npm run migrate` 会分小批回填 `articles_fts`；对大型语料库执行单条
   `INSERT…SELECT` 会触发 D1 CPU 超时限制）。
   缺少 `articles.year` 的现有数据库：执行 [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)
   （仅包含 DDL/索引 —— 归档会通过 `published_at` 兜底正常工作；upsert 操作会自动写入 `year`。
   限速回填：`npm run backfill:year` —— 对大型语料库执行单条 `UPDATE` 会触发 D1 CPU / 过载限制）。
   需要 `month` / `ym` / `reading_minutes` / `search_meta` 的现有数据库：请运行
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   （仅 DDL —— 随后 `npm run migrate` 会在 upsert 时填充数值；重新应用
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) 以便 FTS 触发器追加 `search_meta`）。

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. 环境变量（`PUBLIC_DATA_SOURCE=d1`）：
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID`（或复用 `PRIVATE_R2_ACCOUNT_ID`）
   - `PRIVATE_D1_DATABASE_ID` — 数据库 UUID
   - `PRIVATE_D1_API_TOKEN` — 具备 **D1 Read** + **D1 Write** 权限的令牌
4. 迁移内容：`PUBLIC_DATA_SOURCE=d1 npm run migrate`

注意：公共 D1 REST API 存在速率限制，仅适用于应用/管理端使用。若需要极高 QPS，请将 Astro 部署在带原生 D1 绑定的 Cloudflare 适配器上，或在 D1 前置一个轻量 Worker 代理。

### 内容迁移

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### 媒体上传（Cloudflare R2 或 Supabase Storage S3）

统一脚本：[`scripts/upload-media.ts`](scripts/upload-media.ts)（`--target=r2|supabase`）。

```sh
# Cloudflare R2 (default)
npm run media:upload:r2
npm run r2:upload

# Supabase Storage (S3 API keys from Dashboard → Storage)
npm run media:upload:supabase
npm run supabase:upload:dry-run

# Shared flags: --dir, --prefix, --env-file, --dry-run, --force
npm run media:upload -- --target=supabase --dir public/_assets --dry-run
```

站点媒体 URL 使用 `PUBLIC_MEDIA_BASE_URL`（R2 CDN 或 Supabase 公开存储桶 URL）。留空则会直接从站点根目录的 `public/` 提供静态资源（`public/_assets/…` → `/_assets/…`）。

## 常用命令

| 命令                    | 作用 |
| ----------------------- | ---- |
| `npm run build`         | 生产构建 |
| `npm run preview`       | 本地预览 |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint 检查 |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | 单元测试（`tests/*.test.ts`） |
| `npm run test:postgres` | Postgres 数据源测试 |

CI（`vercel` 分支）：lint → format → `astro check` → 单元测试 → 部署。Node 版本取自 `.nvmrc`。

## llms.txt (`/llms.txt`)

遵循 [llms.txt](https://llmstxt.org/) v2.1 提案的 AI 智能体站点概览：包含 H1 + 摘要、`Base URL:`、**何时使用**说明以及精选链接列表（主要页面、RSS / Search for Agents / 站点地图、最新文章）。HTML 页面也会通过 `<link rel="describedby" href="/llms.txt" />` 声明该文件。

实现文件：[`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts)。

## Markdown 内容协商（`Accept: text/markdown`）

文档路由（首页、文章、about/support、分类、归档、404）支持 [Accept: text/markdown](https://acceptmarkdown.com/)：同一 URL 会返回 `Content-Type: text/markdown; charset=utf-8` 与 `Vary: Accept` 的 Markdown 内容。浏览器仍正常接收 HTML。仅包含不支持类型的 `Accept` 请求将返回 `406`。

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

实现文件：[`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts)。

## Search for Agents (`/.well-known/search`)

[Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/) 的自托管实现：AI 智能体可在站点上发现搜索 API，并以 **Markdown** 格式检索相关文章片段（而非 AI 生成的回答）。

**发现机制** —— 每个 HTML 页面均包含：

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

（端点 URL 使用 `PUBLIC_SITE_URL` / `fallbackSiteUrl`。）

**查询索引**

```sh
# GET
curl --get "http://localhost:4444/.well-known/search" \
  --data-urlencode "q=транспорт"

# QUERY (RFC 10008) — plain text
curl -X QUERY "http://localhost:4444/.well-known/search" \
  --header "Content-Type: text/plain" \
  --data "транспорт"

# QUERY — JSON body
curl -X QUERY "http://localhost:4444/.well-known/search" \
  --header "Content-Type: application/json" \
  --data '{"q":"транспорт"}'
```

**响应** —— `200` `text/markdown; charset=utf-8`，附带 `Accept-Query: text/plain, application/json`：

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| 情况 | 行为 |
| ---- | ---- |
| 缺少 `q` | `400` — `Missing query parameter: ?q=` |
| `q` 为空 | 用法 / 帮助 Markdown |
| 无匹配项 | `No results found.` |
| 命中结果 | 最多 **10** 个片段，评分 ≥ **0.4** |

实现文件：[`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts)。搜索使用当前启用的 `PUBLIC_DATA_SOURCE` 数据源（`searchArticles`）并结合词法排序。与 Cloudflare 托管的 AI Search 不同，本项目没有独立的抓取/索引任务或混合向量检索。

## 路由

**单语言（默认 RU 预设）** —— 不带语言路径段的公开 URL：

- `/`, `/page/N` — 首页信息流
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- 带前缀的别名（`/ru/...`）会 301 重定向至无前缀路径

**多语言（双语预设）** —— `/{locale}/…`：

- `/` 软重定向至 `/[locale]`（依据 `Accept-Language` / 已保存偏好）
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- 无前缀的栏目 URL 会重定向至带前缀形式

此外还包括：`/sitemap.xml`、`/robots.txt`、`/llms.txt`（面向智能体的 [llms.txt](https://llmstxt.org/) v2.1 概览）、`/.well-known/search`（Search for Agents —— `?q=` 的 Markdown 片段）

## 部署

使用 `@astrojs/vercel` 适配器，缓存响应头配置在 `vercel.json`。
