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

Journal en ligne conçu avec [Astro](https://astro.build) : articles, rubriques, étiquettes, auteurs, archives, recherche, RSS et sitemap.

## Prérequis

- Node.js `>= 22.23.4`
- yarn ou npm

## Démarrage rapide

```sh
cp .env.example .env.local
npm install
npm run dev
```

Serveur de développement : `http://localhost:4444`

Mode arrière-plan :

```sh
npm run dev:bg
npm run dev:status
npm run dev:logs
npm run dev:stop
```

## Source de données (`PUBLIC_DATA_SOURCE`)

| Valeur     | Description |
| ---------- | ----------- |
| `markdown` | Fichiers `.md` locaux (`PRIVATE_MARKDOWN_ARTICLES_DIR`, sinon `markdownArticlesDir` par locale — ex. `src/content/{en,ru}/articles`) |
| `turso`    | LibSQL / Turso |
| `supabase` | Supabase (PostgREST) |
| `postgres` | PostgreSQL |
| `d1`       | Cloudflare D1 (API de requête HTTP) |

Convention de nommage des variables d'environnement : `PUBLIC_*` pour les valeurs sûres côté navigateur, `PRIVATE_*` pour les secrets. Voir [`.env.example`](.env.example).

Les éléments essentiels de l'identité visuelle se trouvent dans `src/config.ts` (préréglage de locale actif + `sharedSiteConfig`). Préréglages : `src/config/presets/ru.ts` (par défaut — locale RU unique, URL sans préfixe comme `/archive`) et `src/config/presets/bilingual.ts` (exemple EN+RU avec `/[locale]/…`). Changez-le en modifiant l'import dans `src/config.ts`. La navigation par locale, les chaînes d'interface, les répertoires Markdown et les textes des pages statiques (`about` / `support`) se trouvent dans `src/config/locales/{code}.ts`. Avec une seule locale, le sélecteur de langue est masqué et les URL publiques omettent le segment de langue (`/ru/archive` → 301 `/archive`). Avec plusieurs locales, la langue de l'interface est stockée dans `localStorage` (`astronews-locale`) ; les pages sont servies sous `/[locale]/…`. L'URL canonique du site provient de `PUBLIC_SITE_URL`, avec `fallbackSiteUrl` dans `sharedSiteConfig` lorsque la variable d'environnement n'est pas définie. Liens vers la source des articles : `PUBLIC_SHOW_ARTICLE_SOURCE` (remplace `sharedSiteConfig.showArticleSource`). Secrets BD/R2 : `.env.example` et `env.schema` dans `astro.config.ts`. Version de Node : `.nvmrc` / `package.json#engines`.

Polices : sous-ensembles `@fontsource` pour `cyrillic` / `cyrillic-ext` / `latin` uniquement. Le fournisseur Markdown met en cache les articles selon le `mtime` du fichier. Les couvertures passent par `astro:assets` / Vercel Image. Le HTML des articles est assaini à la lecture (tous fournisseurs) et avant `set:html`. Image OG de secours : `public/og-default.jpg` (1200×630).

### Configuration de Supabase

1. Créez un projet dans [Supabase](https://supabase.com).
2. Ouvrez **SQL Editor**, collez et exécutez l'unique fichier d'amorçage [`scripts/schema.supabase.sql`](scripts/schema.supabase.sql) (tables, FTS, RPC, RLS, rechargement du cache de schéma). Peut être réexécuté sans risque sur d'anciens projets pour ajouter/remplir `articles.year` pour les listes d'archives.
3. **Projets existants (mise à niveau pour 100k+ articles) :** exécutez également [`scripts/migrate-pg-scale.sql`](scripts/migrate-pg-scale.sql) une fois — ajoute `month` / `ym` / `reading_minutes` / `search_meta` dénormalisés, reconstruit le `search_vector` tronqué (inclut `search_meta`), les index composites de flux/archives et les fonctions `search_articles` / `get_archive_years` actualisées. Prévoyez plusieurs minutes sur un grand corpus. Relancez ensuite la migration de contenu pour que les upserts maintiennent ces champs à jour.
4. Variables d'environnement pour l'application (`PUBLIC_DATA_SOURCE=supabase`) :
   - `PRIVATE_SUPABASE_URL` — URL du projet
   - `PRIVATE_SUPABASE_KEY` — clé **anon / publishable** (lecture seule via RLS)
5. Variables d'environnement pour la migration de contenu :
   - définissez `PRIVATE_SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API → `service_role`) ; elle contourne RLS pour les upserts
   - ne mettez jamais `service_role` côté client et ne la commitez pas dans git
   - `PRIVATE_SUPABASE_KEY` seule ne suffit pas pour migrer après activation de RLS

Ce fichier est la source de vérité SQL pour Supabase : `search_vector` tronqué + GIN/`btree_gin`, `search_articles`, `get_authors_paginated`, `get_archive_years`, index trigrammes et RLS `SELECT` uniquement pour `anon` / `authenticated`. Pour Postgres auto-hébergé, utilisez [`scripts/schema.postgres.sql`](scripts/schema.postgres.sql) (même stratégie FTS/index ; le fournisseur recherche via `websearch_to_tsquery`, et non `ILIKE`).

### Configuration de Cloudflare D1

Fonctionne depuis le runtime SSR actuel d'Astro/Vercel via l'**API de requête HTTP** de D1 (même schéma SQLite que Turso).

1. Créez une base de données D1 dans le [tableau de bord Cloudflare](https://dash.cloudflare.com/) (ou avec `npx wrangler d1 create masthead-news`).
2. Appliquez le schéma : [`scripts/schema.d1.sql`](scripts/schema.d1.sql) (inclut FTS5 pour la recherche et `articles.year` pour les listes d'archives).
   Bases existantes sans FTS : exécutez également [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql)
   (DDL/triggers uniquement — puis `npm run migrate` remplit `articles_fts` par petits lots ; un seul
   `INSERT…SELECT` sur un grand corpus dépasse les limites de temps CPU de D1).
   Bases existantes sans `articles.year` : exécutez [`scripts/migrate-articles-year.sql`](scripts/migrate-articles-year.sql)
   (DDL/index uniquement — les archives fonctionnent via le repli sur `published_at` ; les upserts définissent `year`.
   Remplissage progressif : `npm run backfill:year` — un seul `UPDATE` sur un grand corpus
   dépasse les limites CPU / surcharge de D1).
   Bases existantes nécessitant `month` / `ym` / `reading_minutes` / `search_meta` : exécutez
   [`scripts/migrate-articles-service-fields.sql`](scripts/migrate-articles-service-fields.sql)
   (DDL uniquement — puis `npm run migrate` remplit les valeurs lors de l'upsert ; réappliquez
   [`scripts/migrate-d1-fts.sql`](scripts/migrate-d1-fts.sql) afin que les déclencheurs FTS ajoutent `search_meta`).

```sh
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/schema.d1.sql
# existing DB upgrade:
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-d1-fts.sql
npx wrangler d1 execute <DATABASE_NAME> --remote --file=./scripts/migrate-articles-year.sql
```

3. Variables d'environnement (`PUBLIC_DATA_SOURCE=d1`) :
   - `PRIVATE_CLOUDFLARE_ACCOUNT_ID` (ou réutilisez `PRIVATE_R2_ACCOUNT_ID`)
   - `PRIVATE_D1_DATABASE_ID` — UUID de la base de données
   - `PRIVATE_D1_API_TOKEN` — jeton avec **D1 Read** + **D1 Write**
4. Migrez le contenu : `PUBLIC_DATA_SOURCE=d1 npm run migrate`

Remarque : l'API REST publique de D1 est soumise à une limitation de débit et destinée à un usage applicatif/admin. Pour un QPS très élevé, déployez Astro sur l'adaptateur Cloudflare avec un binding D1 natif, ou placez un petit Worker proxy devant D1.

### Migration de contenu

```sh
npm run migrate
npm run migrate:skip
npm run migrate:env
npm run backfill:year      # paced articles.year backfill (D1/Turso/Postgres)
npm run backfill:year:env
```

### Téléversement des médias (Cloudflare R2 ou Supabase Storage S3)

Script unifié : [`scripts/upload-media.ts`](scripts/upload-media.ts) (`--target=r2|supabase`).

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

Les URL des médias du site utilisent `PUBLIC_MEDIA_BASE_URL` (CDN R2 ou URL publique du bucket Supabase). Laissez-la vide pour servir les ressources depuis `public/` à la racine du site (`public/_assets/…` → `/_assets/…`).

## Commandes utiles

| Commande                | Action |
| ----------------------- | ------ |
| `npm run build`         | Build de production |
| `npm run preview`       | Aperçu local |
| `npm run astro:check`   | `astro check` |
| `npm run lint`          | ESLint |
| `npm run verify`        | astro:check + lint + format:check |
| `npm test`              | Tests unitaires (`tests/*.test.ts`) |
| `npm run test:postgres` | Tests du fournisseur Postgres |

CI (branche `vercel`) : lint → format → `astro check` → tests unitaires → déploiement. Version de Node issue de `.nvmrc`.

## llms.txt (`/llms.txt`)

Vue d'ensemble du site pour les agents d'IA selon la proposition [llms.txt](https://llmstxt.org/) v2.1 : H1 + résumé, `Base URL:`, indications **quand l'utiliser** et listes de liens sélectionnés (pages principales, RSS / Search for Agents / sitemap, articles récents). Les pages HTML annoncent également `<link rel="describedby" href="/llms.txt" />`.

Implémentation : [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) + [`src/lib/llmsTxt.ts`](src/lib/llmsTxt.ts).

## Négociation Markdown (`Accept: text/markdown`)

Les routes de documents (accueil, articles, about/support, taxonomie, archives, 404) prennent en charge [Accept: text/markdown](https://acceptmarkdown.com/) : la même URL renvoie du Markdown avec `Content-Type: text/markdown; charset=utf-8` et `Vary: Accept`. Les navigateurs continuent de recevoir du HTML. Un en-tête `Accept` uniquement non pris en charge renvoie `406`.

```bash
curl -sI -H "Accept: text/markdown" https://example.com/
curl -s  -H "Accept: text/markdown" https://example.com/articles/2026/03/slug
```

Implémentation : [`src/middleware.ts`](src/middleware.ts) + [`src/lib/acceptNegotiation.ts`](src/lib/acceptNegotiation.ts) + [`src/lib/markdownViews.ts`](src/lib/markdownViews.ts).

## Search for Agents (`/.well-known/search`)

Équivalent auto-hébergé de [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/) : les agents d'IA peuvent découvrir une API de recherche sur le site et récupérer des passages d'articles pertinents au format **Markdown** (et non une réponse générée par l'IA).

**Découverte** — chaque page HTML inclut :

```html
<meta name="agent:instructions" content="Use this search API…" />
<meta name="agent:endpoint" content="https://example.com/.well-known/search?q={query}" />
<meta name="agent:method" content="GET" />
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/" />
```

(`PUBLIC_SITE_URL` / `fallbackSiteUrl` est utilisé pour l'URL du point de terminaison.)

**Interroger l'index**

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

**Réponse** — `200` `text/markdown; charset=utf-8` avec `Accept-Query: text/plain, application/json` :

```md
# Search results for: "транспорт"

## https://example.com/articles/2026/11/slug (score: 0.950)

# Title
…
---
```

| Cas | Comportement |
| --- | ------------ |
| `q` manquant | `400` — `Missing query parameter: ?q=` |
| `q` vide | Markdown d'utilisation / aide |
| Aucune correspondance | `No results found.` |
| Résultats | Jusqu'à **10** passages, scores ≥ **0.4** |

Implémentation : [`src/pages/.well-known/search.ts`](src/pages/.well-known/search.ts) + [`src/lib/agentSearch.ts`](src/lib/agentSearch.ts). La recherche utilise le fournisseur `PUBLIC_DATA_SOURCE` actif (`searchArticles`) avec classement lexical. Contrairement à AI Search hébergé par Cloudflare, il n'y a ni tâche séparée d'exploration/indexation ni recherche vectorielle hybride.

## Routes

**Locale unique (préréglage RU par défaut)** — URL publiques sans segment de langue :

- `/`, `/page/N` — flux d'accueil
- `/articles/...`, `/authors`, `/author/[slug]`, `/rubrics`, `/rubric/[slug]`, `/tags`, `/tag/...`
- `/archive`, `/search`, `/saved`, `/about`, `/support`, `/rss.xml`
- Les alias préfixés (`/ru/...`) redirigent en 301 vers le chemin sans préfixe

**Plusieurs locales (préréglage bilingue)** — `/{locale}/…` :

- `/` redirige en douceur vers `/[locale]` (`Accept-Language` / préférence stockée)
- `/[locale]/articles/...`, `/[locale]/authors`, `/[locale]/archive`, …
- Les URL de section sans préfixe redirigent vers la forme préfixée

Également : `/sitemap.xml`, `/robots.txt`, `/llms.txt` (aperçu [llms.txt](https://llmstxt.org/) v2.1 pour les agents), `/.well-known/search` (Search for Agents — passages Markdown pour `?q=`)

## Déploiement

Adaptateur `@astrojs/vercel`, en-têtes de cache dans `vercel.json`.
