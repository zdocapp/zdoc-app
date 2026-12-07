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

[Astro](https://astro.build) で構築されたオンライン新聞サイト：記事、欄（ルーブリック）、タグ、著者、アーカイブ、検索、RSS、サイトマップを備えています。

## 動作要件

- Node.js `>= 22.23.4`
- yarn または npm

## クイックスタート

```sh
cp .env.example .env.local
npm install
npm run dev
```

開発サーバー: `http://localhost:4444`

バックグラウンドモード:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## データソース (`PUBLIC_DATA_SOURCE`)

| 値         | 説明 |
| ---------- | ---- |
| `markdown` | ローカルの `.md` ファイル（`PRIVATE_MARKDOWN_ARTICLES_DIR`、未設定時はロケールごとの `markdownArticlesDir` — 例: `src/content/{en,ru}/articles`） |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (HTTP クエリ API) |

環境変数の命名規則：ブラウザ公開可能な値は `PUBLIC_*`、シークレットは `PRIVATE_*`。[`.env.example`](.env.example) を参照してください。

ブランディングの基本設定は `src/config.ts`（有効なロケールプリセット + `sharedSiteConfig`）にあります。プリセットは `src/config/presets/ru.ts`（デフォルト — 単一 RU ロケール、`/archive` のようなプレフィックスなし URL）と `src/config/presets/bilingual.ts`（`/[locale]/…` を使う EN+RU の例）です。`src/config.ts` の import を変更して切り替えます。ロケール別のナビゲーション、UI 文字列、Markdown ディレクトリ、静的ページの文言（`about` / `support`）は `src/config/locales/{code}.ts` にあります。単一ロケールの場合は言語スイッチャーが非表示になり、公開 URL から言語セグメントが省略されます（`/ru/archive` → 301 `/archive`）。複数ロケールの場合は UI 言語が `localStorage`（`astronews-locale`）に保存され、ページは `/[locale]/…` として配信されます。正規サイト URL は `PUBLIC_SITE_URL` から取得し、未設定時は `sharedSiteConfig` の `fallbackSiteUrl` が使われます。記事ソースリンクは `PUBLIC_SHOW_ARTICLE_SOURCE`（`sharedSiteConfig.showArticleSource` を上書き）で制御します。DB/R2 のシークレットは `.env.example` および `astro.config.ts` の `env.schema`、Node バージョンは `.nvmrc` / `package.json#engines` を参照してください。

フォント：`@fontsource` は `cyrillic` / `cyrillic-ext` / `latin` サブセットのみを使用します。Markdown プロバイダーはファイルの mtime に基づいて記事をキャッシュします。カバー画像は `astro:assets` / Vercel Image を経由します。記事 HTML は読み込み時（全プロバイダー）および `set:html` 前にサニタイズされます。フォールバック OG 画像：`public/og-default.jpg`（1200×630）。

### Supabase のセットアップ

1. [Supabase](https://supabase.com) でプロジェクトを作成します。
2. **SQL Editor** を開き、単一のブートストラップファイル [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) を貼り付けて実行します（テーブル、FTS、RPC、RLS、スキーマキャッシュのリロード）。古いプロジェクトでアーカイブ一覧用に `articles.year` を追加・バックフィルする際も安全に再実行できます。
3. **既存プロジェクト（10万件以上の記事向けスケールアップグレード）：** [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) も一度実行してください — 非正規化カラム `month` / `ym` / `reading_minutes` / `search_meta` を追加し、切り詰められた `search_vector`（`search_meta` を含む）、複合フィード/アーカイブインデックス、および更新された `search_articles` / `get_archive_years` を再構築します。大規模コーパスでは数分かかります。その後、upsert でこれらのフィールドを最新に保つためコンテンツ移行を再実行してください。
4. アプリ用環境変数（`PUBLIC_DATA_SOURCE=supabase`）：
   - `PRIVATE_SUPABASE_URL` — プロジェクト URL
   - `PRIVATE_SUPABASE_KEY` — **anon / publishable** キー（RLS により読み取り専用）
5. コンテンツ移行用環境変数：
   - `PRIVATE_SUPABASE_SERVICE_ROLE_KEY`（Project Settings → API → `service_role`）を設定します。upsert のために RLS をバイパスします
   - `service_role` をクライアントに含めたり、git にコミットしたりしないでください
   - RLS 有効化後の移行には `PRIVATE_SUPABASE_KEY` のみでは不十分です

このファイルが Supabase SQL の真実のソースです：切り詰められた `search_vector` + GIN/`btree_gin`、`search_articles`、`get_authors_paginated`、`get_archive_years`、トライグラムインデックス、`anon` / `authenticated` 向けの SELECT 専用 RLS が含まれます。セルフホスト Postgres の場合は [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) を使用してください（同じ FTS/インデックス戦略で、プロバイダーは `ILIKE` ではなく `websearch_to_tsquery` で検索します）。

### Cloudflare D1 のセットアップ

現在の Astro/Vercel SSR ランタイムから D1 の **HTTP クエリ API** 経由で動作します（Turso と同じ SQLite スキーマ）。

1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/)（または `npx wrangler d1 create masthead-news`）で D1 データベースを作成します。
2. スキーマを適用します：[`scripts/schema.d1.sql`](scripts/schema.d1.sql)（検索用 FTS5 とアーカイブ一覧用 `articles.year` を含む）。
   FTS 未導入の既存 DB では [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) も実行してください
   （DDL/トリガーのみ — その後 `npm run migrate` が小さなバッチで `articles_fts` をバックフィルします。大規模コーパスに対する単一の `INSERT…SELECT` は D1 の CPU 時間制限に達します）。
   `articles.year` がない既存 DB では [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql) を実行してください
   （DDL/インデックスのみ — アーカイブは `published_at` フォールバックで動作し、upsert 時に `year` が設定されます。
   段階的バックフィル：`npm run backfill:year` — 大規模コーパスへの単一 `UPDATE` は D1 の CPU/過負荷制限に達します）。
   `month` / `ym` / `reading_minutes` / `search_meta` が必要な既存 DB：[`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql) を実行してください
   （DDL のみ — その後 `npm run migrate` が upsert 時に値を埋めます。FTS トリガーが `search_meta` を追記するよう [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) も再適用してください）。

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. 環境変数（`PUBLIC_DATA_SOURCE=d1`）：
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID`（または `PRIVATE_R2_ACCOUNT_ID` を再利用）
   - `PRIVATE_D1_DATABASE_ID` — データベース UUID
   - `PRIVATE_D1_API_TOKEN` — **D1 Read** + **D1 Write** 権限付きトークン
4. コンテンツ移行：`PUBLIC_DATA_SOURCE=d1 npm run migrate`

注意：公開 D1 REST API にはレート制限があり、アプリ/管理用途向けです。非常に高い QPS が必要な場合は、Astro をネイティブ D1 バインディング付きの Cloudflare アダプターで動かすか、D1 の前段に小さな Worker プロキシを配置してください。

### コンテンツ移行

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### メディアアップロード（Cloudflare R2 または Supabase Storage S3）

統合スクリプト：[`scripts/upload-media.ts`](scripts/upload-media.ts)（`--target=r2|supabase`）。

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

サイトのメディア URL には `PUBLIC_MEDIA_BASE_URL`（R2 CDN または Supabase 公開バケット URL）を使用します。空のままにすると、サイトルートで `public/` からアセットが配信されます（`public/_assets/…` → `/_assets/…`）。

## 主なコマンド

| コマンド                | 内容 |
| ----------------------- | ---- |
| `npm run build`         | 本番ビルド |
| `npm run preview`       | ローカルプレビュー |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | ユニットテスト（`tests/*.test.ts`） |
| `npm run test:postgres` | Postgres プロバイダーテスト |

CI（`vercel` ブランチ）：lint → format → `astro check` → ユニットテスト → デプロイ。Node バージョンは `.nvmrc` を参照。

## llms.txt (`/llms.txt`)

[llms.txt](https://llmstxt.org/) v2.1 提案に準拠した AI エージェント向けサイト概要：H1 + 概要、`Base URL:`、**使用タイミング**の案内、厳選リンクリスト（主要ページ、RSS / Search for Agents / サイトマップ、最新記事）。HTML ページも `<link rel="describedby" href="/llms.txt" />` を広告します。

実装：[`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts)。

## Markdown ネゴシエーション（`Accept: text/markdown`）

ドキュメントルート（ホーム、記事、about/support、タクソノミー、アーカイブ、404）は [Accept: text/markdown](https://acceptmarkdown.com/) に対応しています。同じ URL が `Content-Type: text/markdown; charset=utf-8` および `Vary: Accept` 付きで Markdown を返します。ブラウザには引き続き HTML が返されます。非対応メディアタイプのみの Accept は `406` になります。

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

実装：[`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts)。

## Search for Agents (`/.well-known/search`)

[Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/) のセルフホスト版相当機能です。AI エージェントがサイト上の検索 API を発見し、関連する記事の一節を（AI 生成回答ではなく）**Markdown** として取得できます。

**ディスカバリー** — すべての HTML ページに以下が含まれます：

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

（エンドポイント URL には `PUBLIC_SITE_URL` / `fallbackSiteUrl` が使用されます。）

**インデックスへのクエリ**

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

**レスポンス** — `200` `text/markdown; charset=utf-8`（`Accept-Query: text/plain, application/json` 付き）：

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| ケース | 挙動 |
| ------ | ---- |
| `q` なし | `400` — `Missing query parameter: ?q=` |
| `q` が空 | 使い方 / ヘルプの Markdown |
| 一致なし | `No results found.` |
| ヒット | 最大 **10** 件の一節、スコア ≥ **0.4** |

実装：[`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts)。検索はアクティブな `PUBLIC_DATA_SOURCE` プロバイダー（`searchArticles`）と語彙ランキングを使用します。Cloudflare のホスト型 AI Search とは異なり、個別のクロール/インデックスジョブやハイブリッドベクトル検索はありません。

## ルート

**単一ロケール（デフォルト RU プリセット）** — 言語セグメントなしの公開 URL：

- `/`, `/page/N` — ホームフィード
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- プレフィックス付きエイリアス（`/ru/...`）はプレフィックスなしパスへ 301 リダイレクト

**複数ロケール（バイリンガルプリセット）** — `/{locale}/…`：

- `/` は `/[locale]` へソフトリダイレクト（`Accept-Language` / 保存された設定）
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- プレフィックスなしのセクション URL はプレフィックス付き形式へリダイレクト

その他：`/sitemap.xml`、`/robots.txt`、`/llms.txt`（エージェント向け [llms.txt](https://llmstxt.org/) v2.1 概要）、`/.well-known/search`（Search for Agents — `?q=` に対する Markdown パッセージ）

## デプロイ

アダプターは `@astrojs/vercel`、キャッシュヘッダーは `vercel.json` で設定します。
