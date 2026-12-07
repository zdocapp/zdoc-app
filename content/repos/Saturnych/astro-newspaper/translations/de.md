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

Online-Zeitung, erstellt mit [Astro](https://astro.build): Artikel, Rubriken, Tags, Autoren, Archiv, Suche, RSS und Sitemap.

## Voraussetzungen

- Node.js `>= 22.23.4`
- yarn oder npm

## Schnellstart

```sh
cp .env.example .env.local
npm install
npm run dev
```

Entwicklungsserver: `http://localhost:4444`

Hintergrundmodus:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## Datenquelle (`PUBLIC_DATA_SOURCE`)

| Wert       | Beschreibung |
| ---------- | ------------ |
| `markdown` | Lokale `.md`-Dateien (`PRIVATE_MARKDOWN_ARTICLES_DIR`, sonst pro Locale `markdownArticlesDir` — z. B. `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (HTTP-Query-API) |

Benennung der Umgebungsvariablen: `PUBLIC_*` für Browser-sichere Werte, `PRIVATE_*` für Secrets. Siehe [`.env.example`](.env.example).

Die grundlegende Markenkonfiguration befindet sich in `src/config.ts` (aktives Locale-Preset + `sharedSiteConfig`). Presets: `src/config/presets/ru.ts` (Standard — einzelnes RU-Locale, präfixlose URLs wie `/archive`) und `src/config/presets/bilingual.ts` (EN+RU-Beispiel mit `/[locale]/…`). Der Wechsel erfolgt durch Ändern des Imports in `src/config.ts`. Navigation pro Locale, UI-Texte, Markdown-Verzeichnisse und statische Seitentexte (`about` / `support`) liegen in `src/config/locales/{code}.ts`. Bei einem einzelnen Locale ist der Sprachumschalter ausgeblendet und öffentliche URLs lassen das Sprachsegment weg (`/ru/archive` → 301 `/archive`). Bei mehreren Locales wird die UI-Sprache in `localStorage` (`astronews-locale`) gespeichert; Seiten werden unter `/[locale]/…` ausgeliefert. Die kanonische Website-URL stammt aus `PUBLIC_SITE_URL`, mit `fallbackSiteUrl` in `sharedSiteConfig`, wenn die Umgebungsvariable nicht gesetzt ist. Links zu Artikelquellen: `PUBLIC_SHOW_ARTICLE_SOURCE` (überschreibt `sharedSiteConfig.showArticleSource`). DB/R2-Secrets: `.env.example` und `env.schema` in `astro.config.ts`. Node-Version: `.nvmrc` / `package.json#engines`.

Schriftarten: `@fontsource`-Subsets nur für `cyrillic` / `cyrillic-ext` / `latin`. Der Markdown-Provider cached Artikel anhand der Datei-mtime. Titelbilder laufen über `astro:assets` / Vercel Image. Artikel-HTML wird beim Lesen (alle Provider) und vor `set:html` bereinigt. Fallback-OG-Bild: `public/og-default.jpg` (1200×630).

### Supabase-Einrichtung

1. Erstellen Sie ein Projekt in [Supabase](https://supabase.com).
2. Öffnen Sie den **SQL Editor**, fügen Sie die einzige Bootstrap-Datei [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) ein und führen Sie sie aus (Tabellen, FTS, RPCs, RLS, Schema-Cache-Reload). Kann bei älteren Projekten sicher erneut ausgeführt werden, um `articles.year` für Archivlisten hinzuzufügen bzw. nachzutragen.
3. **Bestehende Projekte (Skalierungs-Upgrade für 100k+ Artikel):** Führen Sie außerdem einmalig [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) aus — ergänzt denormalisierte Felder `month` / `ym` / `reading_minutes` / `search_meta`, erstellt den gekürzten `search_vector` (inklusive `search_meta`) neu sowie kombinierte Feed-/Archiv-Indizes und aktualisierte Funktionen `search_articles` / `get_archive_years`. Rechnen Sie bei einem großen Korpus mit mehreren Minuten Laufzeit. Führen Sie danach die Inhaltsmigration erneut aus, damit Upserts diese Felder aktuell halten.
4. Umgebungsvariablen für die App (`PUBLIC_DATA_SOURCE=supabase`):
   - `PRIVATE_SUPABASE_URL` — Projekt-URL
   - `PRIVATE_SUPABASE_KEY` — **anon / publishable** Key (nur lesend über RLS)
5. Umgebungsvariablen für die Inhaltsmigration:
   - Setzen Sie `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`); dieser umgeht RLS für Upserts
   - Geben Sie `service_role` niemals in den Client und committen Sie ihn nicht in Git
   - `PRIVATE_SUPABASE_KEY` allein reicht nach Aktivierung von RLS für die Migration nicht aus

Diese Datei ist die Supabase-SQL-Wahrheitsquelle: gekürzter `search_vector` + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, Trigramm-Indizes und reines SELECT-RLS für `anon` / `authenticated`. Für selbst gehostetes Postgres verwenden Sie [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) (gleiche FTS-/Index-Strategie; der Provider sucht über `websearch_to_tsquery`, nicht `ILIKE`).

### Cloudflare-D1-Einrichtung

Funktioniert aus der aktuellen Astro/Vercel-SSR-Laufzeit über die D1 **HTTP-Query-API** (gleiches SQLite-Schema wie Turso).

1. Erstellen Sie eine D1-Datenbank im [Cloudflare-Dashboard](https://dash.cloudflare.com/) (oder mit `npx wrangler d1 create masthead-news`).
2. Schema anwenden: [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (enthält FTS5 für die Suche und `articles.year` für Archivlisten).
   Bestehende Datenbanken ohne FTS: Führen Sie zusätzlich [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) aus
   (nur DDL/Trigger — danach füllt `npm run migrate` `articles_fts` in kleinen Batches nach; ein einzelnes
   `INSERT…SELECT` über einen großen Korpus überschreitet die D1-CPU-Zeitlimits).
   Bestehende Datenbanken ohne `articles.year`: Führen Sie [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql) aus
   (nur DDL/Indizes — das Archiv funktioniert über den `published_at`-Fallback; Upserts setzen `year`.
   Gedrosseltes Backfill: `npm run backfill:year` — ein einzelnes `UPDATE` über einen großen Korpus
   überschreitet die D1-CPU-/Überlastungslimits).
   Bestehende DBs, die `month` / `ym` / `reading_minutes` / `search_meta` benötigen: Führen Sie
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   aus (nur DDL — danach befüllt `npm run migrate` die Werte beim Upsert; wenden Sie
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) erneut an, damit FTS-Trigger `search_meta` anhängen).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. Umgebungsvariablen (`PUBLIC_DATA_SOURCE=d1`):
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (oder `PRIVATE_R2_ACCOUNT_ID` wiederverwenden)
   - `PRIVATE_D1_DATABASE_ID` — Datenbank-UUID
   - `PRIVATE_D1_API_TOKEN` — Token mit **D1 Read** + **D1 Write**
4. Inhalte migrieren: `PUBLIC_DATA_SOURCE=d1 npm run migrate`

Hinweis: Die öffentliche D1-REST-API ist ratenbegrenzt und für App-/Admin-Zwecke gedacht. Für sehr hohe QPS betreiben Sie Astro mit dem Cloudflare-Adapter und nativem D1-Binding oder schalten Sie einen kleinen Worker-Proxy vor D1.

### Inhaltsmigration

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### Medien-Upload (Cloudflare R2 oder Supabase Storage S3)

Einheitliches Skript: [`scripts/upload-media.ts`](scripts/upload-media.ts) (`--target=r2|supabase`).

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

Medien-URLs der Website verwenden `PUBLIC_MEDIA_BASE_URL` (R2-CDN oder öffentliche Supabase-Bucket-URL). Lassen Sie den Wert leer, um Assets aus `public/` direkt über das Website-Root auszuliefern (`public/_assets/…` → `/_assets/…`).

## Nützliche Befehle

| Befehl                  | Aktion |
| ----------------------- | ------ |
| `npm run build`         | Produktions-Build |
| `npm run preview`       | Lokale Vorschau |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | Unit-Tests (`tests/*.test.ts`) |
| `npm run test:postgres` | Postgres-Provider-Tests |

CI (Branch `vercel`): lint → format → `astro check` → Unit-Tests → Deploy. Node-Version aus `.nvmrc`.

## llms.txt (`/llms.txt`)

Website-Übersicht für KI-Agenten gemäß dem [llms.txt](https://llmstxt.org/) v2.1-Vorschlag: H1 + Zusammenfassung, `Base URL:`, Hinweise zu **wann verwenden** sowie kuratierte Linklisten (Hauptseiten, RSS / Search for Agents / Sitemap, aktuelle Artikel). HTML-Seiten verweisen außerdem per `<link rel="describedby" href="/llms.txt" />`.

Implementierung: [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Markdown-Aushandlung (`Accept: text/markdown`)

Dokumentrouten (Startseite, Artikel, About/Support, Taxonomie, Archiv, 404) unterstützen [Accept: text/markdown](https://acceptmarkdown.com/): Dieselbe URL liefert Markdown mit `Content-Type: text/markdown; charset=utf-8` und `Vary: Accept`. Browser erhalten weiterhin HTML. Ein ausschließlich nicht unterstützter `Accept`-Header ergibt `406`.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

Implementierung: [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

Selbstgehostetes Gegenstück zu [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/): KI-Agenten können eine Such-API auf der Website entdecken und relevante Artikelpassagen als **Markdown** abrufen (keine KI-generierte Antwort).

**Erkennung** — jede HTML-Seite enthält:

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(`PUBLIC_SITE_URL` / `fallbackSiteUrl` wird für die Endpunkt-URL verwendet.)

**Index abfragen**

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

**Antwort** — `200` `text/markdown; charset=utf-8` mit `Accept-Query: text/plain, application/json`:

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| Fall | Verhalten |
| ---- | --------- |
| Fehlendes `q` | `400` — `Missing query parameter: ?q=` |
| Leeres `q` | Nutzungs-/Hilfe-Markdown |
| Keine Treffer | `No results found.` |
| Treffer | Bis zu **10** Passagen, Scores ≥ **0.4** |

Implementierung: [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). Die Suche nutzt den aktiven `PUBLIC_DATA_SOURCE`-Provider (`searchArticles`) mit lexikalischem Ranking. Anders als bei Cloudflares gehostetem AI Search gibt es keinen separaten Crawl-/Index-Job und keine hybride Vektorsuche.

## Routen

**Einzelnes Locale (Standard-RU-Preset)** — öffentliche URLs ohne Sprachsegment:

- `/`, `/page/N` — Startseiten-Feed
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- Präfix-Aliase (`/ru/...`) leiten per 301 auf den Pfad ohne Präfix weiter

**Mehrere Locales (zweisprachiges Preset)** — `/{locale}/…`:

- `/` leitet weich auf `/[locale]` weiter (`Accept-Language` / gespeicherte Präferenz)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- Bereichs-URLs ohne Präfix leiten auf die präfigierte Form weiter

Außerdem: `/sitemap.xml`, `/robots.txt`, `/llms.txt` ([llms.txt](https://llmstxt.org/) v2.1-Übersicht für Agenten), `/.well-known/search` (Search for Agents — Markdown-Passagen für `?q=`)

## Deployment

Adapter `@astrojs/vercel`, Cache-Header in `vercel.json`.
