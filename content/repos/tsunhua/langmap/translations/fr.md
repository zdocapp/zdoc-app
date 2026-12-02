# LangMap

LangMap est une plateforme de carte linguistique en ligne, open source et portée par la communauté, dédiée à la collecte de phrases et d'expressions de langues du monde entier, à la mise en évidence des différences entre les langues et à l'offre d'une ressource d'apprentissage précieuse pour les passionnés de langues.

**[→ Commencer à utiliser langmap.io](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## Fonctionnalités principales

- **Carte des langues** — Carte thermique sur la page d'accueil visualisant la répartition mondiale et la richesse du corpus de chaque langue (Leaflet + OpenStreetMap)
- **Recherche d'expressions** — Prend en charge la recherche et le filtrage multidimensionnels par mot-clé, langue, région, etc., pour comparer les traductions entre langues au sein d'un groupe d'expressions (Expression Group)
- **Contribuer des expressions** — Les utilisateurs peuvent soumettre de nouvelles expressions ou soumettre en lot des expressions multilingues partageant le même sens ; le système les regroupe automatiquement dans un Expression Group
- **Manuel d'apprentissage (Handbook)** — Notes d'étude structurées basées sur Markdown ; l'intégration de groupes d'expressions permet de changer dynamiquement la langue cible et d'afficher les traductions en temps réel
- **Collections** — Créez des collections d'expressions publiques ou privées pour les organiser et les partager facilement
- **Liste des langues** — Parcourez toutes les entrées par langue et consultez les statistiques du corpus pour chaque langue
- **Interface multilingue** — Prend en charge le changement dynamique de langue de l'interface, avec contribution de traductions en ligne par la communauté

> Pour la planification détaillée des fonctionnalités, consultez le [PRD](./docs/specs/PRD.md) ; pour l'architecture technique, consultez la [Conception de l'architecture système](./docs/design/system/architecture.md).

## Stack technique

| Couche | Technologie |
|------|------|
| Frontend | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Backend | Hono + TypeScript + Cloudflare Workers |
| Base de données | PostgreSQL + R2 (stockage d'objets) |
| Déploiement | Cloudflare Workers + Assets |

## Développement

### Prérequis

- Node.js >= 22
- npm

### Développement frontend

```bash
cd web
npm install
npm run dev
```

### Développement backend

```bash
cd backend
npm install
npm run dev
```

Le backend s'exécute avec Wrangler en local et se connecte à une base PostgreSQL locale ou de test via `DATABASE_URL` ; R2 utilise une émulation locale. Les traductions appellent l'API compatible OpenAI de Cloudflare Workers AI via le SDK officiel `openai` côté serveur Worker.

### Développement full-stack local

```bash
./dev.sh
```

`./dev.sh` démarre le frontend et le Worker, et vérifie `DATABASE_URL` dans `backend/.dev.vars` ou les variables d'environnement. Le schéma et les migrations de la base de données sont gérés par `scripts/postgres/manage.py` et ne sont ni recréés ni effacés par le script de développement.

- `./dev.sh` : Démarre les services full-stack locaux.
- `./dev.sh --port=8790` : Lie l'API locale au port spécifié, tout en conservant le proxy du frontend vers ce port.
- Sous macOS, PostgreSQL peut être installé via Homebrew ; l'application et l'importateur ne dépendent ni de Homebrew ni de `psql`.

La traduction nécessite de configurer les identifiants Cloudflare dans `backend/.dev.vars` (ce fichier n'est pas commité) :

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

Wrangler en local charge automatiquement `.dev.vars` dans le Worker ; les jetons sans le préfixe `VITE_` ne sont pas exposés au navigateur via `import.meta.env` de Vite. Lors du déploiement sur Cloudflare, l'ID de compte est déjà configuré dans `backend/wrangler.jsonc` ; définissez le jeton API en tant que secret Worker :

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Build complet

```bash
./build.sh
```

Ce script installe les dépendances frontend, compile l'application frontend et copie les fichiers générés dans le répertoire `backend/public`.

### Configuration de la base de données

Après avoir créé une base de données PostgreSQL vide, initialisez la base de référence avec `DATABASE_URL` :

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

Sous macOS, vous pouvez installer et démarrer un PostgreSQL local avec Homebrew :

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

Le fichier `.dev.vars` local nécessite au minimum :

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Les fichiers CSV canoniques du dictionnaire sont d'abord validés avec `--check`, puis appliqués avec `--apply` en utilisant la même `DATABASE_URL` ; les points d'entrée et contrats de champs sont documentés dans l'[inventaire des scripts](./docs/runbooks/scripts-inventory.md).

### Guide de contribution

1. Forkez ce dépôt
2. Créez une branche de fonctionnalité (`git checkout -b feat/your-feature`)
3. Commitez vos modifications (`git commit -m 'feat: add your feature'`)
4. Poussez la branche (`git push origin feat/your-feature`)
5. Ouvrez une Pull Request

## Déploiement

Après avoir poussé du code sur la branche `main`, Cloudflare compile et déploie automatiquement sans intervention manuelle.

Pour déployer manuellement :

```bash
./deploy.sh
```

Cette commande compile d'abord le frontend, puis utilise Wrangler pour déployer à la fois les ressources statiques frontend (via Cloudflare Assets) et l'API backend (via Cloudflare Workers) sur le réseau périphérique de Cloudflare.

Pour valider le contenu du déploiement sans mise en ligne réelle :

```bash
./deploy.sh --dry-run
```

Lorsque le backend n'a pas changé, vous pouvez ignorer le build frontend :

```bash
./deploy.sh --skip-build
```

## Documentation

- [Document des exigences métier (BRD)](./docs/specs/BRD.md)
- [Document des exigences produit (PRD)](./docs/specs/PRD.md)
- [Conception de l'architecture système](./docs/design/system/architecture.md)
- [Documentation API](./docs/api/)
- [Conception des modules fonctionnels](./docs/design/features/)

## Licence

[Apache-2.0](./LICENSE)
