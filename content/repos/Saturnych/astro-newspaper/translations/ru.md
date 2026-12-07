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

Онлайн-газета на базе [Astro](https://astro.build): статьи, рубрики, теги, авторы, архив, поиск, RSS и sitemap.

## Требования

- Node.js `>= 22.23.4`
- yarn или npm

## Быстрый старт

```sh
cp .env.example .env.local
npm install
npm run dev
```

Сервер разработки: `http://localhost:4444`

Фоновый режим:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## Источник данных (`PUBLIC_DATA_SOURCE`)

| Значение   | Описание |
| ---------- | -------- |
| `markdown` | Локальные `.md`-файлы (`PRIVATE_MARKDOWN_ARTICLES_DIR`, иначе `markdownArticlesDir` для каждой локали — например, `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (HTTP Query API) |

Именование переменных окружения: `PUBLIC_*` для безопасных для браузера значений, `PRIVATE_*` для секретов. См. [`.env.example`](.env.example).

Основные настройки бренда находятся в `src/config.ts` (активный пресет локали + `sharedSiteConfig`). Пресеты: `src/config/presets/ru.ts` (по умолчанию — одна локаль RU, URL без префикса вроде `/archive`) и `src/config/presets/bilingual.ts` (пример EN+RU с `/[locale]/…`). Переключение выполняется изменением импорта в `src/config.ts`. Навигация по локалям, строки интерфейса, каталоги Markdown и тексты статических страниц (`about` / `support`) расположены в `src/config/locales/{code}.ts`. При одной локали переключатель языка скрыт, а публичные URL опускают языковой сегмент (`/ru/archive` → 301 `/archive`). При нескольких локалях язык интерфейса сохраняется в `localStorage` (`astronews-locale`); страницы отдаются по `/[locale]/…`. Канонический URL сайта берется из `PUBLIC_SITE_URL`, а если переменная не задана — из `fallbackSiteUrl` в `sharedSiteConfig`. Ссылки на источник статьи: `PUBLIC_SHOW_ARTICLE_SOURCE` (переопределяет `sharedSiteConfig.showArticleSource`). Секреты БД/R2: `.env.example` и `env.schema` в `astro.config.ts`. Версия Node: `.nvmrc` / `package.json#engines`.

Шрифты: подмножества `@fontsource` только для `cyrillic` / `cyrillic-ext` / `latin`. Провайдер Markdown кэширует статьи по `mtime` файла. Обложки проходят через `astro:assets` / Vercel Image. HTML статей очищается при чтении (все провайдеры) и перед `set:html`. Резервное OG-изображение: `public/og-default.jpg` (1200×630).

### Настройка Supabase

1. Создайте проект в [Supabase](https://supabase.com).
2. Откройте **SQL Editor**, вставьте и выполните единый файл инициализации [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) (таблицы, FTS, RPC, RLS, обновление кэша схемы). Его можно безопасно запускать повторно на старых проектах для добавления/заполнения `articles.year` для списков архива.
3. **Существующие проекты (обновление масштабирования для 100k+ статей):** также выполните один раз [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) — добавляет денормализованные поля `month` / `ym` / `reading_minutes` / `search_meta`, пересобирает усеченный `search_vector` (включает `search_meta`), составные индексы ленты/архива и обновленные функции `search_articles` / `get_archive_years`. На большом корпусе это может занять несколько минут. Затем повторно запустите миграцию контента, чтобы upsert-операции поддерживали эти поля актуальными.
4. Переменные окружения для приложения (`PUBLIC_DATA_SOURCE=supabase`):
   - `PRIVATE_SUPABASE_URL` — URL проекта
   - `PRIVATE_SUPABASE_KEY` — ключ **anon / publishable** (только чтение через RLS)
5. Переменные окружения для миграции контента:
   - задайте `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`); он обходит RLS для upsert-операций
   - никогда не передавайте `service_role` на клиент и не коммитьте его в git
   - одного `PRIVATE_SUPABASE_KEY` недостаточно для миграции после включения RLS

Этот файл — источник истины SQL для Supabase: усеченный `search_vector` + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, триграммные индексы и RLS только для `SELECT` для `anon` / `authenticated`. Для self-hosted Postgres используйте [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) (та же стратегия FTS/индексов; провайдер ищет через `websearch_to_tsquery`, а не `ILIKE`).

### Настройка Cloudflare D1

Работает из текущего SSR-рантайма Astro/Vercel через D1 **HTTP Query API** (та же схема SQLite, что и у Turso).

1. Создайте базу данных D1 в [панели Cloudflare](https://dash.cloudflare.com/) (или командой `npx wrangler d1 create masthead-news`).
2. Примените схему: [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (включает FTS5 для поиска и `articles.year` для списков архива).
   Для существующих БД без FTS также выполните [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)
   (только DDL/триггеры — затем `npm run migrate` заполнит `articles_fts` небольшими пакетами; одиночный
   `INSERT…SELECT` по большому корпусу превысит лимиты процессорного времени D1).
   Для существующих БД без `articles.year` выполните [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)
   (только DDL/индексы — архив работает через резервный вариант по `published_at`; upsert-операции задают `year`.
   Поэтапное заполнение: `npm run backfill:year` — одиночный `UPDATE` по большому корпусу
   превысит лимиты CPU / перегрузки D1).
   Для существующих БД, которым нужны `month` / `ym` / `reading_minutes` / `search_meta`: выполните
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   (только DDL — затем `npm run migrate` заполнит значения при upsert; повторно примените
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql), чтобы триггеры FTS добавляли `search_meta`).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. Переменные окружения (`PUBLIC_DATA_SOURCE=d1`):
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (или переиспользуйте `PRIVATE_R2_ACCOUNT_ID`)
   - `PRIVATE_D1_DATABASE_ID` — UUID базы данных
   - `PRIVATE_D1_API_TOKEN` — токен с правами **D1 Read** + **D1 Write**
4. Мигрируйте контент: `PUBLIC_DATA_SOURCE=d1 npm run migrate`

Примечание: публичный REST API D1 ограничен по частоте запросов и предназначен для приложения/админки. Для очень высокого QPS переведите Astro на адаптер Cloudflare с нативным биндингом D1 или поставьте перед D1 небольшой Worker-прокси.

### Миграция контента

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### Загрузка медиафайлов (Cloudflare R2 или Supabase Storage S3)

Единый скрипт: [`scripts/upload-media.ts`](scripts/upload-media.ts) (`--target=r2|supabase`).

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

URL медиафайлов сайта используют `PUBLIC_MEDIA_BASE_URL` (CDN R2 или публичный URL бакета Supabase). Оставьте пустым, чтобы отдавать ресурсы из `public/` в корне сайта (`public/_assets/…` → `/_assets/…`).

## Полезные команды

| Команда                 | Действие |
| ----------------------- | -------- |
| `npm run build`         | Продакшен-сборка |
| `npm run preview`       | Локальный предпросмотр |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | Модульные тесты (`tests/*.test.ts`) |
| `npm run test:postgres` | Тесты провайдера Postgres |

CI (ветка `vercel`): lint → format → `astro check` → модульные тесты → деплой. Версия Node берется из `.nvmrc`.

## llms.txt (`/llms.txt`)

Обзор сайта для ИИ-агентов по предложению [llms.txt](https://llmstxt.org/) v2.1: H1 + сводка, `Base URL:`, рекомендации **когда использовать** и подобранные списки ссылок (основные страницы, RSS / Search for Agents / sitemap, свежие статьи). HTML-страницы также содержат `<link rel="describedby" href="/llms.txt" />`.

Реализация: [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Согласование Markdown (`Accept: text/markdown`)

Маршруты документов (главная, статьи, about/support, таксономия, архив, 404) поддерживают [Accept: text/markdown](https://acceptmarkdown.com/): тот же URL возвращает Markdown с заголовками `Content-Type: text/markdown; charset=utf-8` и `Vary: Accept`. Браузеры по-прежнему получают HTML. Неподдерживаемый `Accept` без альтернатив возвращает `406`.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

Реализация: [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

Автономный аналог [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/): ИИ-агенты могут обнаружить поисковый API на сайте и получать релевантные фрагменты статей в формате **Markdown** (а не сгенерированный ИИ ответ).

**Обнаружение** — каждая HTML-страница включает:

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(Для URL конечной точки используется `PUBLIC_SITE_URL` / `fallbackSiteUrl`.)

**Запрос к индексу**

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

**Ответ** — `200` `text/markdown; charset=utf-8` с `Accept-Query: text/plain, application/json`:

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| Случай | Поведение |
| ------ | --------- |
| Отсутствует `q` | `400` — `Missing query parameter: ?q=` |
| Пустой `q` | Markdown со справкой / инструкцией |
| Нет совпадений | `No results found.` |
| Найдено | До **10** фрагментов, оценка ≥ **0.4** |

Реализация: [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). Поиск использует активный провайдер `PUBLIC_DATA_SOURCE` (`searchArticles`) с лексическим ранжированием. В отличие от облачного Cloudflare AI Search, здесь нет отдельного задания обхода/индексации или гибридного векторного поиска.

## Маршруты

**Одна локаль (пресет RU по умолчанию)** — публичные URL без языкового сегмента:

- `/`, `/page/N` — лента главной страницы
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- Алиасы с префиксом (`/ru/...`) перенаправляются с кодом 301 на путь без префикса

**Несколько локалей (двуязычный пресет)** — `/{locale}/…`:

- `/` мягко перенаправляет на `/[locale]` (`Accept-Language` / сохраненное предпочтение)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- URL разделов без префикса перенаправляются на вариант с префиксом

Также: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (обзор [llms.txt](https://llmstxt.org/) v2.1 для агентов), `/.well-known/search` (Search for Agents — фрагменты в Markdown для `?q=`)

## Деплой

Адаптер `@astrojs/vercel`, заголовки кэширования в `vercel.json`.
