<div align="center">

# zdoc.app

**Free, zero-clutter 9-language README translations for open-source GitHub repositories — automatically synced daily.**

[Website](https://zdoc.app) · [Add Your Repo (30s)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Submit via Issue](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

</div>

---

## Why Maintainers Use zdoc.app

- **Zero repository clutter** — Keep your repo and git history clean. No need to maintain 8 separate `README_xx.md` files or review noisy translation PRs.
- **Daily automatic incremental sync** — Whenever your upstream `README.md` changes, zdoc detects the commit and updates only the modified sections across all languages.
- **Free real-time reader analytics** — Every project page includes a live multi-language UV/PV dashboard so you can see where your global readers come from (`简体中文`, `日本語`, `한국어`, `Español`, etc.).
- **Open, verifiable pipeline** — Every translated file, strict quality check (`validate.mjs --strict`), and sync workflow lives transparently in this public repository.

## Supported Languages (9)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## Featured Projects Powered by zdoc.app

| Repository | Live Previews |
| --- | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) |
| [`semantica-agi/semantica`](https://github.com/semantica-agi/semantica) | [中文](https://zdoc.app/zh/semantica-agi/semantica) · [日本語](https://zdoc.app/ja/semantica-agi/semantica) · [한국어](https://zdoc.app/ko/semantica-agi/semantica) · [Español](https://zdoc.app/es/semantica-agi/semantica) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) |
| [`ai-boost/awesome-prompts`](https://github.com/ai-boost/awesome-prompts) | [中文](https://zdoc.app/zh/ai-boost/awesome-prompts) · [日本語](https://zdoc.app/ja/ai-boost/awesome-prompts) · [한국어](https://zdoc.app/ko/ai-boost/awesome-prompts) · [Español](https://zdoc.app/es/ai-boost/awesome-prompts) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) |

## Add Your Repository in 30 Seconds

1. Open **[zdoc.app/en/add](https://zdoc.app/en/add)** (or **[zdoc.app/zh/add](https://zdoc.app/zh/add)**) and enter `owner/repo` — your source README language is auto-excluded from the snippet.
2. Copy the generated Markdown or HTML language bar into the top of your `README.md` and push.
3. Click **Verify Link & Activate** (or simply click any zdoc link you just added) — repos with 100+ stars publish all 9 languages automatically in ~2–4 minutes, and smaller repos are automatically queued for quick confirmation with no manual Issue form required.

---

<details>
<summary><strong>Developer & Operations Guide (Monorepo Architecture, Commands & Workflows)</strong></summary>

### Repository Layout

```text
zdoc-app/
├── AGENTS.md                 # AI Agent translation & engineering handbook
├── package.json              # Root convenience scripts
├── content/                  # Single source of truth for multi-language README content
│   ├── content-contract.md   # Directory layout & meta.json contract
│   ├── registry.json         # Indexed repositories registry
│   ├── scripts/              # check-updates, validate, daily-agent-sync, onboard-repos, reconcile-registry
│   ├── trending/YYYY/MM/     # Daily GitHub Trending 9-language archive snapshots
│   └── repos/{owner}/{repo}/ # meta.json + source/README.md + translations/{lang}.md
└── web/                      # Astro 5 SSG + Tailwind CSS v4 + Cloudflare Workers (Static Assets + D1)
    ├── wrangler.jsonc        # Workers + Static Assets + D1 binding config
    ├── migrations/           # D1 SQL migrations (analytics + auto-onboard queue)
    ├── worker/               # Edge router, D1 analytics, and link-verified auto-onboard
    └── src/                  # Static pages, components, 9-language UI messages, Markdown pipeline
```

### Common Commands

```bash
# Install frontend dependencies
pnpm --dir web install

# Content checks & strict contract validation
npm run content:check
npm run content:validate:strict
npm run content:auto-sync -- --dry-run

# Frontend dev / typecheck + full SSG build / local Worker preview
npm run dev
npm run build
npm run preview
```

### Automated GitHub Actions Workflows

| Workflow | Schedule / Trigger | Purpose |
| --- | --- | --- |
| [`daily-sync.yml`](./.github/workflows/daily-sync.yml) | Daily `00:23` CST (+ `02:37` CST backup) | Incremental README sync (<=100 KB full / <=40 KB diff for giant repos, 25 repos / 35 min budget), GitHub Trending 9-lang sync, partner link-loss detection, and preview sync-status reconciliation |
| [`onboard-repos.yml`](./.github/workflows/onboard-repos.yml) | Worker `workflow_dispatch` / Issue `approved` label | Drains edge D1 auto-onboard queue (`100★+` linked repos) and processes maintainer-approved `<100★` Issues |

### Cloudflare Workers Deployment

Connect this repository in Cloudflare **Workers & Pages**:

- **Root directory**: `web`
- **Build command**: `pnpm build`
- **Deploy command**: `npx wrangler deploy`
- **Environment variables**: `NODE_VERSION=22`, `SITE_URL=https://zdoc.app`
- **Worker Secrets** (set in Dashboard as `Secret`, never in `wrangler.jsonc`): `GITHUB_DISPATCH_TOKEN` (Fine-grained PAT with `Actions: write` + `Issues: write` on `zdocapp/zdoc-app`), `ONBOARD_API_SECRET`
- **D1 Migrations**: `pnpm --dir web exec wrangler d1 migrations apply zdoc-uv --remote`

</details>
