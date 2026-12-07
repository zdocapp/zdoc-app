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

Jornal online construído com [Astro](https://astro.build): artigos, rubricas, tags, autores, arquivo, busca, RSS e sitemap.

## Requisitos

- Node.js `>= 22.23.4`
- yarn ou npm

## Início rápido

```sh
cp .env.example .env.local
npm install
npm run dev
```

Servidor de desenvolvimento: `http://localhost:4444`

Modo em segundo plano:

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## Fonte de dados (`PUBLIC_DATA_SOURCE`)

| Valor      | Descrição |
| ---------- | --------- |
| `markdown` | Arquivos `.md` locais (`PRIVATE_MARKDOWN_ARTICLES_DIR`, senão `markdownArticlesDir` por idioma — ex.: `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (API de consulta HTTP) |

Nomenclatura de variáveis de ambiente: `PUBLIC_*` para valores seguros no navegador, `PRIVATE_*` para segredos. Veja [`.env.example`](.env.example).

As configurações essenciais de marca ficam em `src/config.ts` (preset de idioma ativo + `sharedSiteConfig`). Presets: `src/config/presets/ru.ts` (padrão — idioma único RU, URLs sem prefixo como `/archive`) e `src/config/presets/bilingual.ts` (exemplo EN+RU com `/[locale]/…`). Alterne mudando a importação em `src/config.ts`. Navegação por idioma, textos da interface, diretórios Markdown e textos de páginas estáticas (`about` / `support`) ficam em `src/config/locales/{code}.ts`. Com um único idioma, o seletor de idioma fica oculto e as URLs públicas omitem o segmento de idioma (`/ru/archive` → 301 `/archive`). Com múltiplos idiomas, o idioma da interface é salvo em `localStorage` (`astronews-locale`); as páginas são servidas em `/[locale]/…`. A URL canônica do site vem de `PUBLIC_SITE_URL`, usando `fallbackSiteUrl` em `sharedSiteConfig` quando a variável de ambiente não está definida. Links de fonte dos artigos: `PUBLIC_SHOW_ARTICLE_SOURCE` (sobrescreve `sharedSiteConfig.showArticleSource`). Segredos de BD/R2: `.env.example` e `env.schema` em `astro.config.ts`. Versão do Node: `.nvmrc` / `package.json#engines`.

Fontes: subconjuntos `@fontsource` apenas para `cyrillic` / `cyrillic-ext` / `latin`. O provedor Markdown armazena artigos em cache pelo `mtime` do arquivo. Capas passam por `astro:assets` / Vercel Image. O HTML dos artigos é sanitizado na leitura (todos os provedores) e antes de `set:html`. Imagem OG padrão de fallback: `public/og-default.jpg` (1200×630).

### Configuração do Supabase

1. Crie um projeto no [Supabase](https://supabase.com).
2. Abra o **SQL Editor**, cole e execute o único arquivo de inicialização [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) (tabelas, FTS, RPCs, RLS, recarga de cache de esquema). Pode ser reexecutado com segurança em projetos antigos para adicionar/preencher `articles.year` nas listagens de arquivo.
3. **Projetos existentes (atualização de escala para 100k+ artigos):** execute também [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) uma vez — adiciona `month` / `ym` / `reading_minutes` / `search_meta` desnormalizados, reconstrói o `search_vector` truncado (inclui `search_meta`), índices compostos de feed/arquivo e funções `search_articles` / `get_archive_years` atualizadas. Espere vários minutos em um corpus grande. Em seguida, execute novamente a migração de conteúdo para que os upserts mantenham esses campos atualizados.
4. Variáveis de ambiente para o app (`PUBLIC_DATA_SOURCE=supabase`):
   - `PRIVATE_SUPABASE_URL` — URL do projeto
   - `PRIVATE_SUPABASE_KEY` — chave **anon / publishable** (somente leitura via RLS)
5. Variáveis de ambiente para migração de conteúdo:
   - defina `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`); ela ignora o RLS para upserts
   - nunca coloque `service_role` no cliente nem faça commit dela no git
   - `PRIVATE_SUPABASE_KEY` sozinha não basta para migrar após habilitar o RLS

Esse arquivo é a fonte de verdade SQL do Supabase: `search_vector` truncado + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, índices trigram e RLS apenas de `SELECT` para `anon` / `authenticated`. Para Postgres auto-hospedado, use [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) (mesma estratégia de FTS/índices; o provedor busca via `websearch_to_tsquery`, não `ILIKE`).

### Configuração do Cloudflare D1

Funciona a partir do runtime SSR atual do Astro/Vercel via **API de consulta HTTP** do D1 (mesmo esquema SQLite do Turso).

1. Crie um banco D1 no [painel da Cloudflare](https://dash.cloudflare.com/) (ou `npx wrangler d1 create masthead-news`).
2. Aplique o esquema: [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (inclui FTS5 para busca e `articles.year` para listagens de arquivo).
   Bancos existentes sem FTS: execute também [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)
   (apenas DDL/triggers — depois `npm run migrate` preenche `articles_fts` em pequenos lotes; um único
   `INSERT…SELECT` em um corpus grande atinge os limites de tempo de CPU do D1).
   Bancos existentes sem `articles.year`: execute [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)
   (apenas DDL/índices — o arquivo funciona via fallback em `published_at`; upserts definem `year`.
   Preenchimento cadenciado: `npm run backfill:year` — um único `UPDATE` em um corpus grande
   atinge os limites de CPU / sobrecarga do D1).
   Bancos existentes que precisam de `month` / `ym` / `reading_minutes` / `search_meta`: execute
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   (apenas DDL — depois `npm run migrate` preenche os valores no upsert; reaplique
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) para que os triggers de FTS adicionem `search_meta`).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. Variáveis de ambiente (`PUBLIC_DATA_SOURCE=d1`):
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (ou reutilize `PRIVATE_R2_ACCOUNT_ID`)
   - `PRIVATE_D1_DATABASE_ID` — UUID do banco
   - `PRIVATE_D1_API_TOKEN` — token com **D1 Read** + **D1 Write**
4. Migre o conteúdo: `PUBLIC_DATA_SOURCE=d1 npm run migrate`

Observação: a API REST pública do D1 tem limite de taxa e destina-se ao uso de app/admin. Para QPS muito alto, execute o Astro com o adaptador da Cloudflare e binding nativo de D1, ou coloque um pequeno Worker proxy na frente do D1.

### Migração de conteúdo

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### Upload de mídia (Cloudflare R2 ou Supabase Storage S3)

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

As URLs de mídia do site usam `PUBLIC_MEDIA_BASE_URL` (CDN do R2 ou URL pública do bucket Supabase). Deixe vazio para servir os ativos de `public/` na raiz do site (`public/_assets/…` → `/_assets/…`).

## Comandos úteis

| Comando                 | Ação |
| ----------------------- | ---- |
| `npm run build`         | Build de produção |
| `npm run preview`       | Pré-visualização local |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | Testes unitários (`tests/*.test.ts`) |
| `npm run test:postgres` | Testes do provedor Postgres |

CI (branch `vercel`): lint → format → `astro check` → testes unitários → deploy. Node a partir de `.nvmrc`.

## llms.txt (`/llms.txt`)

Visão geral do site para agentes de IA conforme a proposta [llms.txt](https://llmstxt.org/) v2.1: H1 + resumo, `Base URL:`, orientação de **quando usar** e listas selecionadas de links (páginas principais, RSS / Search for Agents / sitemap, artigos recentes). As páginas HTML também anunciam `<link rel="describedby" href="/llms.txt" />`.

Implementação: [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Negociação de Markdown (`Accept: text/markdown`)

As rotas de documentos (início, artigos, about/support, taxonomia, arquivo, 404) respeitam [Accept: text/markdown](https://acceptmarkdown.com/): a mesma URL retorna Markdown com `Content-Type: text/markdown; charset=utf-8` e `Vary: Accept`. Navegadores continuam recebendo HTML. Um cabeçalho `Accept` apenas não suportado retorna `406`.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

Implementação: [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

Equivalente auto-hospedado do [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/): agentes de IA podem descobrir uma API de busca no site e recuperar trechos relevantes de artigos como **Markdown** (não uma resposta gerada por IA).

**Descoberta** — toda página HTML inclui:

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(`PUBLIC_SITE_URL` / `fallbackSiteUrl` é usada para a URL do endpoint.)

**Consultar o índice**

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

**Resposta** — `200` `text/markdown; charset=utf-8` com `Accept-Query: text/plain, application/json`:

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| Caso | Comportamento |
| ---- | ------------- |
| Sem `q` | `400` — `Missing query parameter: ?q=` |
| `q` vazio | Markdown de uso / ajuda |
| Sem correspondências | `No results found.` |
| Resultados | Até **10** trechos, pontuações ≥ **0.4** |

Implementação: [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). A busca usa o provedor ativo de `PUBLIC_DATA_SOURCE` (`searchArticles`) com ranqueamento léxico. Ao contrário do AI Search hospedado pela Cloudflare, não há tarefa separada de rastreamento/indexação nem busca vetorial híbrida.

## Rotas

**Idioma único (preset RU padrão)** — URLs públicas sem segmento de idioma:

- `/`, `/page/N` — feed inicial
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- Aliases com prefixo (`/ru/...`) redirecionam com 301 para o caminho sem prefixo

**Múltiplos idiomas (preset bilíngue)** — `/{locale}/…`:

- `/` redireciona suavemente para `/[locale]` (`Accept-Language` / preferência salva)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- URLs de seção sem prefixo redirecionam para a forma prefixada

Também: `/sitemap.xml`, `/robots.txt`, `/llms.txt` (visão geral [llms.txt](https://llmstxt.org/) v2.1 para agentes), `/.well-known/search` (Search for Agents — trechos em Markdown para `?q=`)

## Deploy

Adaptador `@astrojs/vercel`, cabeçalhos de cache em `vercel.json`.
