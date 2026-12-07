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

[Astro](https://astro.build)로 구축된 온라인 신문 사이트입니다. 기사, 섹션(루브릭), 태그, 작성자, 아카이브, 검색, RSS 및 사이트맵을 제공합니다.

## 요구 사항

- Node.js `>= 22.23.4`
- yarn 또는 npm

## 빠른 시작

```sh
cp .env.example .env.local
npm install
npm run dev
```

개발 서버: `http://localhost:4444`

백그라운드 모드:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## 데이터 소스 (`PUBLIC_DATA_SOURCE`)

| 값         | 설명 |
| ---------- | ---- |
| `markdown` | 로컬 `.md` 파일 (`PRIVATE_MARKDOWN_ARTICLES_DIR`, 미설정 시 로케일별 `markdownArticlesDir` — 예: `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (HTTP 쿼리 API) |

환경 변수 명명 규칙: 브라우저에 노출 가능한 값은 `PUBLIC_*`, 비밀 키는 `PRIVATE_*`. [`.env.example`](.env.example)을 참고하세요.

브랜딩 기본 설정은 `src/config.ts`(활성 로케일 프리셋 + `sharedSiteConfig`)에 있습니다. 프리셋은 `src/config/presets/ru.ts`(기본값 — 단일 RU 로케일, `/archive` 같은 접두사 없는 URL)와 `src/config/presets/bilingual.ts`(`/[locale]/…`을 사용하는 EN+RU 예제)가 있습니다. `src/config.ts`에서 import를 변경해 전환합니다. 로케일별 내비게이션, UI 문자열, Markdown 디렉터리, 정적 페이지 문구(`about` / `support`)는 `src/config/locales/{code}.ts`에 있습니다. 단일 로케일일 때는 언어 전환기가 숨겨지며 공개 URL에서 언어 세그먼트가 생략됩니다(`/ru/archive` → 301 `/archive`). 다중 로케일일 때는 UI 언어가 `localStorage`(`astronews-locale`)에 저장되고 페이지는 `/[locale]/…`로 제공됩니다. 정규 사이트 URL은 `PUBLIC_SITE_URL`에서 가져오며, 미설정 시 `sharedSiteConfig`의 `fallbackSiteUrl`을 사용합니다. 기사 원문 링크 표시는 `PUBLIC_SHOW_ARTICLE_SOURCE`(`sharedSiteConfig.showArticleSource` 재정의)로 제어합니다. DB/R2 비밀 키는 `.env.example` 및 `astro.config.ts`의 `env.schema`를, Node 버전은 `.nvmrc` / `package.json#engines`를 확인하세요.

글꼴: `@fontsource`는 `cyrillic` / `cyrillic-ext` / `latin` 서브셋만 포함합니다. Markdown 프로바이더는 파일 `mtime`을 기준으로 기사를 캐시합니다. 커버 이미지는 `astro:assets` / Vercel Image를 거칩니다. 기사 HTML은 읽기 시(모든 프로바이더) 및 `set:html` 적용 전에 새니타이즈됩니다. 기본 OG 이미지: `public/og-default.jpg` (1200×630).

### Supabase 설정

1. [Supabase](https://supabase.com)에서 프로젝트를 생성합니다.
2. **SQL Editor**를 열고 단일 부트스트랩 파일 [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql)을 붙여넣어 실행합니다(테이블, FTS, RPC, RLS, 스키마 캐시 리로드). 이전 프로젝트에서 아카이브 목록용 `articles.year`를 추가/백필할 때도 안전하게 재실행할 수 있습니다.
3. **기존 프로젝트(10만 개 이상 기사 규모 업그레이드):** [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql)도 한 번 실행하세요 — 비정규화된 `month` / `ym` / `reading_minutes` / `search_meta`를 추가하고, 잘린 `search_vector`(`search_meta` 포함), 복합 피드/아카이브 인덱스, 갱신된 `search_articles` / `get_archive_years`를 재구축합니다. 대규모 코퍼스에서는 몇 분이 걸릴 수 있습니다. 그런 다음 upsert가 이러한 필드를 최신 상태로 유지하도록 콘텐츠 마이그레이션을 다시 실행하세요.
4. 앱용 환경 변수 (`PUBLIC_DATA_SOURCE=supabase`):
   - `PRIVATE_SUPABASE_URL` — 프로젝트 URL
   - `PRIVATE_SUPABASE_KEY` — **anon / publishable** 키 (RLS를 통한 읽기 전용)
5. 콘텐츠 마이그레이션용 환경 변수:
   - `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`)를 설정합니다. upsert를 위해 RLS를 우회합니다
   - `service_role`을 클라이언트에 넣거나 git에 커밋하지 마세요
   - RLS 활성화 후 마이그레이션에는 `PRIVATE_SUPABASE_KEY`만으로 충분하지 않습니다

이 파일이 Supabase SQL의 단일 진실 원천입니다: 잘린 `search_vector` + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, 트라이그램 인덱스, `anon` / `authenticated`용 SELECT 전용 RLS. 자체 호스팅 Postgres의 경우 [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql)을 사용하세요(동일한 FTS/인덱스 전략이며 프로바이더는 `ILIKE`가 아닌 `websearch_to_tsquery`로 검색합니다).

### Cloudflare D1 설정

현재 Astro/Vercel SSR 런타임에서 D1 **HTTP 쿼리 API**를 통해 동작합니다(Turso와 동일한 SQLite 스키마).

1. [Cloudflare 대시보드](https://dash.cloudflare.com/)에서 D1 데이터베이스를 생성합니다(또는 `npx wrangler d1 create masthead-news`).
2. 스키마 적용: [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (검색용 FTS5와 아카이브 목록용 `articles.year` 포함).
   FTS가 없는 기존 DB: [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)도 실행하세요
   (DDL/트리거만 포함 — 이후 `npm run migrate`가 작은 배치로 `articles_fts`를 백필합니다. 큰 코퍼스에 대한 단일 `INSERT…SELECT`는 D1 CPU 시간 제한에 걸립니다).
   `articles.year`가 없는 기존 DB: [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)을 실행하세요
   (DDL/인덱스만 포함 — 아카이브는 `published_at` 폴백으로 동작하며 upsert 시 `year`가 설정됩니다.
   속도 조절 백필: `npm run backfill:year` — 큰 코퍼스에 대한 단일 `UPDATE`는 D1 CPU / 과부하 제한에 걸립니다).
   `month` / `ym` / `reading_minutes` / `search_meta`가 필요한 기존 DB: [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)을 실행하세요
   (DDL 전용 — 이후 `npm run migrate`가 upsert 시 값을 채웁니다. FTS 트리거가 `search_meta`를 추가하도록 [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)을 다시 적용하세요).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. 환경 변수 (`PUBLIC_DATA_SOURCE=d1`):
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (또는 `PRIVATE_R2_ACCOUNT_ID` 재사용)
   - `PRIVATE_D1_DATABASE_ID` — 데이터베이스 UUID
   - `PRIVATE_D1_API_TOKEN` — **D1 Read** + **D1 Write** 권한 토큰
4. 콘텐츠 마이그레이션: `PUBLIC_DATA_SOURCE=d1 npm run migrate`

참고: 공개 D1 REST API는 속도 제한이 있으며 앱/관리자 용도입니다. 매우 높은 QPS가 필요하면 네이티브 D1 바인딩이 있는 Cloudflare 어댑터에서 Astro를 실행하거나 D1 앞에 작은 Worker 프록시를 두세요.

### 콘텐츠 마이그레이션

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### 미디어 업로드 (Cloudflare R2 또는 Supabase Storage S3)

통합 스크립트: [`scripts/upload-media.ts`](scripts/upload-media.ts) (`--target=r2|supabase`).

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

사이트 미디어 URL은 `PUBLIC_MEDIA_BASE_URL`(R2 CDN 또는 Supabase 공개 버킷 URL)을 사용합니다. 비워 두면 사이트 루트의 `public/`에서 에셋을 제공합니다(`public/_assets/…` → `/_assets/…`).

## 유용한 명령어

| 명령어                  | 동작 |
| ----------------------- | ---- |
| `npm run build`         | 프로덕션 빌드 |
| `npm run preview`       | 로컬 미리보기 |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | 단위 테스트 (`tests/*.test.ts`) |
| `npm run test:postgres` | Postgres 프로바이더 테스트 |

CI (`vercel` 브랜치): lint → format → `astro check` → 단위 테스트 → 배포. Node 버전은 `.nvmrc` 기준.

## llms.txt (`/llms.txt`)

[llms.txt](https://llmstxt.org/) v2.1 제안에 따른 AI 에이전트용 사이트 개요입니다: H1 + 요약, `Base URL:`, **사용 시점** 안내, 엄선된 링크 목록(주요 페이지, RSS / Search for Agents / 사이트맵, 최신 기사). HTML 페이지도 `<link rel="describedby" href="/llms.txt" />`를 알립니다.

구현: [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Markdown 협상 (`Accept: text/markdown`)

문서 라우트(홈, 기사, about/support, 분류, 아카이브, 404)는 [Accept: text/markdown](https://acceptmarkdown.com/)을 지원합니다. 동일한 URL이 `Content-Type: text/markdown; charset=utf-8` 및 `Vary: Accept`와 함께 Markdown을 반환합니다. 브라우저는 계속 HTML을 받습니다. 미지원 형식만 포함된 Accept 헤더에는 `406`을 반환합니다.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

구현: [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

[Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)의 셀프 호스팅 구현입니다. AI 에이전트가 사이트의 검색 API를 검색하고 관련 기사 구절을 (AI 생성 답변이 아닌) **Markdown**으로 가져올 수 있습니다.

**디스커버리** — 모든 HTML 페이지에 포함됩니다:

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(엔드포인트 URL에는 `PUBLIC_SITE_URL` / `fallbackSiteUrl`이 사용됩니다.)

**인덱스 조회**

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

**응답** — `200` `text/markdown; charset=utf-8` (`Accept-Query: text/plain, application/json` 포함):

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| 경우 | 동작 |
| ---- | ---- |
| `q` 누락 | `400` — `Missing query parameter: ?q=` |
| 빈 `q` | 사용법 / 도움말 Markdown |
| 일치 없음 | `No results found.` |
| 결과 있음 | 최대 **10**개 구절, 점수 ≥ **0.4** |

구현: [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). 검색은 활성 `PUBLIC_DATA_SOURCE` 프로바이더(`searchArticles`)와 어휘 랭킹을 사용합니다. Cloudflare 호스팅 AI Search와 달리 별도의 크롤링/인덱싱 작업이나 하이브리드 벡터 검색은 없습니다.

## 라우트

**단일 로케일 (기본 RU 프리셋)** — 언어 세그먼트가 없는 공개 URL:

- `/`, `/page/N` — 홈 피드
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- 접두사 별칭(`/ru/...`)은 접두사 없는 경로로 301 리다이렉트

**다중 로케일 (이중 언어 프리셋)** — `/{locale}/…`:

- `/`는 `/[locale]`로 소프트 리다이렉트 (`Accept-Language` / 저장된 기본 설정)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- 접두사 없는 섹션 URL은 접두사 형식으로 리다이렉트

추가 경로: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (에이전트용 [llms.txt](https://llmstxt.org/) v2.1 개요), `/.well-known/search` (Search for Agents — `?q=`용 Markdown 구절)

## 배포

어댑터 `@astrojs/vercel`, 캐시 헤더는 `vercel.json`에 정의되어 있습니다.
