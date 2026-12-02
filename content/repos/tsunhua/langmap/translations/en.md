# LangMap

LangMap is an open-source, community-driven language map platform that collects phrases and expressions from languages around the world, showcases differences between languages, and provides a valuable resource for language enthusiasts.

**[→ Get started on langmap.io](https://langmap.io/)**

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


## Key Features

- **Language Map** — Homepage heatmap visualizing the global distribution and corpus richness of each language (Leaflet + OpenStreetMap)
- **Expression Search** — Supports multi-dimensional search and filtering by keyword, language, region, etc., to compare translations across languages within an Expression Group
- **Contribute Expressions** — Users can submit new expressions or batch-submit multilingual expressions for the same meaning across languages, automatically grouped into an Expression Group
- **Handbook** — Markdown-based structured study notes; embedded Expression Groups dynamically switch target languages and render translations in real time
- **Collections** — Create public or private expression collections for easy organization and sharing
- **Language List** — Browse all entries by language and view corpus statistics for each language
- **Multilingual UI** — Supports dynamic UI language switching, with community-contributed online translations

> For detailed feature planning, see the [PRD](./docs/specs/PRD.md); for technical architecture, see [System Architecture Design](./docs/design/system/architecture.md).

## Tech Stack

| Layer | Technology |
|------|------|
| Frontend | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Backend | Hono + TypeScript + Cloudflare Workers |
| Database | PostgreSQL + R2 (Object Storage) |
| Deployment | Cloudflare Workers + Assets |

## Development

### Prerequisites

- Node.js >= 22
- npm

### Frontend Development

```bash
cd web
npm install
npm run dev
```

### Backend Development

```bash
cd backend
npm install
npm run dev
```

The backend runs with local Wrangler and connects to local or test PostgreSQL via `DATABASE_URL`; R2 uses local emulation. Translations call the Cloudflare Workers AI OpenAI-compatible API through the official `openai` SDK on the Worker server side.

### Local Full-Stack Development

```bash
./dev.sh
```

`./dev.sh` starts both the frontend and Worker, and checks `DATABASE_URL` in `backend/.dev.vars` or environment variables. Database schemas and migrations are managed by `scripts/postgres/manage.py` and are not rebuilt or cleared in the dev script.

- `./dev.sh`: Start local full-stack services.
- `./dev.sh --port=8790`: Bind the local API to a specified port while the frontend still proxies to that port.
- On macOS, PostgreSQL can be installed via Homebrew; the application and importer do not depend on Homebrew or `psql`.

Translation requires configuring Cloudflare credentials in `backend/.dev.vars` (this file is not committed):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

Local Wrangler automatically loads `.dev.vars` into the Worker; tokens without the `VITE_` prefix will not be exposed to the browser via Vite's `import.meta.env`. When deploying to Cloudflare, the account ID is already configured in `backend/wrangler.jsonc`; set the API token as a Worker secret:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Full Build

```bash
./build.sh
```

This script installs frontend dependencies, builds the frontend application, and copies the output to the `backend/public` directory.

### Database Setup

After creating an empty PostgreSQL database, initialize the baseline using `DATABASE_URL`:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

On macOS, you can install and start a local PostgreSQL instance with Homebrew:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

At minimum, local `.dev.vars` requires:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Canonical dictionary CSVs are first validated with `--check`, then applied with `--apply` using the same `DATABASE_URL`; entry points and field contracts are documented in the [scripts inventory](./docs/runbooks/scripts-inventory.md).

### Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes (`git commit -m 'feat: add your feature'`)
4. Push to the branch (`git push origin feat/your-feature`)
5. Open a Pull Request

## Deployment

After pushing code to the `main` branch, Cloudflare automatically builds and deploys without manual intervention.

To deploy manually:

```bash
./deploy.sh
```

This command first builds the frontend, then uses Wrangler to deploy both the frontend static assets (via Cloudflare Assets) and the backend API (via Cloudflare Workers) to the Cloudflare edge network.

To validate deployment contents without going live:

```bash
./deploy.sh --dry-run
```

When the backend has not changed, you can skip the frontend build:

```bash
./deploy.sh --skip-build
```

## Documentation

- [Business Requirements Document (BRD)](./docs/specs/BRD.md)
- [Product Requirements Document (PRD)](./docs/specs/PRD.md)
- [System Architecture Design](./docs/design/system/architecture.md)
- [API Documentation](./docs/api/)
- [Feature Module Design](./docs/design/features/)

## License

[Apache-2.0](./LICENSE)
