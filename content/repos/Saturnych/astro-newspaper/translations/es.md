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

Periódico en línea construido con [Astro](https://astro.build): artículos, secciones, etiquetas, autores, archivo, búsqueda, RSS y sitemap.

## Requisitos

- Node.js `>= 22.23.4`
- yarn o npm

## Inicio rápido

```sh
cp .env.example .env.local
npm install
npm run dev
```

Servidor de desarrollo: `http://localhost:4444`

Modo en segundo plano:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## Fuente de datos (`PUBLIC_DATA_SOURCE`)

| Valor      | Descripción |
| ---------- | ----------- |
| `markdown` | Archivos `.md` locales (`PRIVATE_MARKDOWN_ARTICLES_DIR`, si no `markdownArticlesDir` por idioma — p. ej. `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (API de consultas HTTP) |

Convención de nombres de variables de entorno: `PUBLIC_*` para valores seguros en el navegador, `PRIVATE_*` para secretos. Consulta [`.env.example`](.env.example).

La configuración principal de marca reside en `src/config.ts` (preset de idioma activo + `sharedSiteConfig`). Presets: `src/config/presets/ru.ts` (predeterminado — idioma RU único, URLs sin prefijo como `/archive`) y `src/config/presets/bilingual.ts` (ejemplo EN+RU con `/[locale]/…`). Cambia el preset modificando la importación en `src/config.ts`. La navegación por idioma, las cadenas de la interfaz, los directorios de Markdown y los textos de páginas estáticas (`about` / `support`) están en `src/config/locales/{code}.ts`. Con un solo idioma, el selector de idioma se oculta y las URLs públicas omiten el segmento de idioma (`/ru/archive` → 301 `/archive`). Con múltiples idiomas, el idioma de la interfaz se guarda en `localStorage` (`astronews-locale`); las páginas se sirven como `/[locale]/…`. La URL canónica del sitio proviene de `PUBLIC_SITE_URL`, usando `fallbackSiteUrl` en `sharedSiteConfig` cuando la variable de entorno no está definida. Enlaces a la fuente del artículo: `PUBLIC_SHOW_ARTICLE_SOURCE` (sobrescribe `sharedSiteConfig.showArticleSource`). Secretos de BD/R2: `.env.example` y `env.schema` en `astro.config.ts`. Versión de Node: `.nvmrc` / `package.json#engines`.

Fuentes: subconjuntos de `@fontsource` únicamente para `cyrillic` / `cyrillic-ext` / `latin`. El proveedor de Markdown almacena en caché los artículos según el `mtime` del archivo. Las portadas pasan por `astro:assets` / Vercel Image. El HTML de los artículos se sanea al leerse (todos los proveedores) y antes de `set:html`. Imagen OG de respaldo: `public/og-default.jpg` (1200×630).

### Configuración de Supabase

1. Crea un proyecto en [Supabase](https://supabase.com).
2. Abre **SQL Editor**, pega y ejecuta el único archivo de arranque [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) (tablas, FTS, RPCs, RLS, recarga de caché de esquema). Es seguro volver a ejecutarlo en proyectos antiguos para añadir/rellenar `articles.year` en los listados de archivo.
3. **Proyectos existentes (actualización de escala para 100k+ artículos):** ejecuta también [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) una vez — añade `month` / `ym` / `reading_minutes` / `search_meta` desnormalizados, reconstruye el `search_vector` truncado (incluye `search_meta`), índices compuestos de feed/archivo y funciones actualizadas `search_articles` / `get_archive_years`. Espera varios minutos en un corpus grande. Luego vuelve a ejecutar la migración de contenido para que los upserts mantengan estos campos actualizados.
4. Variables de entorno para la aplicación (`PUBLIC_DATA_SOURCE=supabase`):
   - `PRIVATE_SUPABASE_URL` — URL del proyecto
   - `PRIVATE_SUPABASE_KEY` — clave **anon / publishable** (solo lectura mediante RLS)
5. Variables de entorno para la migración de contenido:
   - define `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`); omite RLS para hacer upserts
   - nunca expongas `service_role` en el cliente ni lo subas a git
   - `PRIVATE_SUPABASE_KEY` por sí sola no basta para migrar tras habilitar RLS

Ese archivo es la fuente de verdad SQL de Supabase: `search_vector` truncado + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, índices trigram y RLS solo de `SELECT` para `anon` / `authenticated`. Para Postgres autoalojado usa [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) (misma estrategia de FTS/índices; el proveedor busca mediante `websearch_to_tsquery`, no `ILIKE`).

### Configuración de Cloudflare D1

Funciona desde el entorno SSR actual de Astro/Vercel mediante la **API de consultas HTTP** de D1 (mismo esquema SQLite que Turso).

1. Crea una base de datos D1 en el [panel de Cloudflare](https://dash.cloudflare.com/) (o con `npx wrangler d1 create masthead-news`).
2. Aplica el esquema: [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (incluye FTS5 para búsqueda y `articles.year` para listados de archivo).
   Bases de datos existentes sin FTS: ejecuta también [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)
   (solo DDL/triggers — luego `npm run migrate` rellena `articles_fts` en lotes pequeños; un único
   `INSERT…SELECT` sobre un corpus grande supera los límites de tiempo de CPU de D1).
   Bases de datos existentes sin `articles.year`: ejecuta [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)
   (solo DDL/índices — el archivo funciona mediante respaldo con `published_at`; los upserts establecen `year`.
   Relleno dosificado: `npm run backfill:year` — un único `UPDATE` sobre un corpus grande
   supera los límites de CPU / sobrecarga de D1).
   Bases de datos existentes que necesiten `month` / `ym` / `reading_minutes` / `search_meta`: ejecuta
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   (solo DDL — luego `npm run migrate` rellena los valores al hacer upsert; vuelve a aplicar
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) para que los triggers de FTS añadan `search_meta`).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. Variables de entorno (`PUBLIC_DATA_SOURCE=d1`):
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (o reutiliza `PRIVATE_R2_ACCOUNT_ID`)
   - `PRIVATE_D1_DATABASE_ID` — UUID de la base de datos
   - `PRIVATE_D1_API_TOKEN` — token con **D1 Read** + **D1 Write**
4. Migra el contenido: `PUBLIC_DATA_SOURCE=d1 npm run migrate`

Nota: la API REST pública de D1 tiene límite de tasa y está pensada para uso de aplicación/administración. Para QPS muy altos, ejecuta Astro con el adaptador de Cloudflare y un binding nativo de D1, o coloca un pequeño Worker proxy delante de D1.

### Migración de contenido

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### Carga de medios (Cloudflare R2 o Supabase Storage S3)

Script unificado: [`scripts/upload-media.ts`](scripts/upload-media.ts) (`--target=r2|supabase`).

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

Las URLs de medios del sitio usan `PUBLIC_MEDIA_BASE_URL` (CDN de R2 o URL pública del bucket de Supabase). Déjala vacía para servir los recursos desde `public/` en la raíz del sitio (`public/_assets/…` → `/_assets/…`).

## Comandos útiles

| Comando                 | Acción |
| ----------------------- | ------ |
| `npm run build`         | Compilación de producción |
| `npm run preview`       | Vista previa local |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | Pruebas unitarias (`tests/*.test.ts`) |
| `npm run test:postgres` | Pruebas del proveedor Postgres |

CI (rama `vercel`): lint → format → `astro check` → pruebas unitarias → despliegue. Versión de Node desde `.nvmrc`.

## llms.txt (`/llms.txt`)

Resumen del sitio para agentes de IA según la propuesta [llms.txt](https://llmstxt.org/) v2.1: H1 + resumen, `Base URL:`, guía de **cuándo usar** y listas curadas de enlaces (páginas principales, RSS / Search for Agents / sitemap, artículos recientes). Las páginas HTML también anuncian `<link rel="describedby" href="/llms.txt" />`.

Implementación: [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Negociación de Markdown (`Accept: text/markdown`)

Las rutas de documentos (inicio, artículos, about/support, taxonomía, archivo, 404) respetan [Accept: text/markdown](https://acceptmarkdown.com/): la misma URL devuelve Markdown con `Content-Type: text/markdown; charset=utf-8` y `Vary: Accept`. Los navegadores siguen recibiendo HTML. Un `Accept` únicamente no compatible devuelve `406`.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

Implementación: [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

Equivalente autoalojado de [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/): los agentes de IA pueden descubrir una API de búsqueda en el sitio y recuperar pasajes relevantes de artículos como **Markdown** (no una respuesta generada por IA).

**Descubrimiento** — cada página HTML incluye:

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(`PUBLIC_SITE_URL` / `fallbackSiteUrl` se usa para la URL del endpoint.)

**Consultar el índice**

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

**Respuesta** — `200` `text/markdown; charset=utf-8` con `Accept-Query: text/plain, application/json`:

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| Caso | Comportamiento |
| ---- | -------------- |
| Falta `q` | `400` — `Missing query parameter: ?q=` |
| `q` vacío | Markdown de uso / ayuda |
| Sin coincidencias | `No results found.` |
| Resultados | Hasta **10** pasajes, puntuaciones ≥ **0.4** |

Implementación: [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). La búsqueda utiliza el proveedor activo de `PUBLIC_DATA_SOURCE` (`searchArticles`) con clasificación léxica. A diferencia de AI Search alojado en Cloudflare, no hay un trabajo separado de rastreo/indexación ni búsqueda vectorial híbrida.

## Rutas

**Idioma único (preset RU predeterminado)** — URLs públicas sin segmento de idioma:

- `/`, `/page/N` — feed principal
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- Los alias con prefijo (`/ru/...`) redirigen con 301 a la ruta sin prefijo

**Múltiples idiomas (preset bilingüe)** — `/{locale}/…`:

- `/` redirige de forma suave a `/[locale]` (`Accept-Language` / preferencia guardada)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- Las URLs de sección sin prefijo redirigen a la forma con prefijo

Además: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (resumen [llms.txt](https://llmstxt.org/) v2.1 para agentes), `/.well-known/search` (Search for Agents — pasajes en Markdown para `?q=`)

## Despliegue

Adaptador `@astrojs/vercel`, encabezados de caché en `vercel.json`.
