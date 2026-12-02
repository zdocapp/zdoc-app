# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

GitHub RepoVault is a local-first GitHub resource knowledge vault tool. It collects GitHub repositories, articles, and video links, automatically fetches metadata, categorizes and organizes them, and syncs repository READMEs into a Markdown knowledge vault that can be opened directly in Obsidian.

The project is suited for anyone who frequently stars open-source projects and wants to consolidate resources from Star / Watching / Fork into a local knowledge base. All runtime data is stored locally by default, and API keys and GitHub tokens are read only from environment variables or `.env`, never written to the database.

## Interface Preview

![RepoVault Home Preview](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Key Features

- Batch link import: supports manually pasting multiple URLs.
- GitHub account import: supports importing starred, watched, and forked repositories.
- Browser history import: extracts visited GitHub repositories from local browser history.
- README sync: prioritizes saving the original upstream `README.md`.
- Chinese README: saves native Chinese READMEs as `README_ZH.md` when found, or fetches a synced Chinese version via zdoc.
- AI-assisted classification: can use DeepSeek or OpenAI to generate categories, summaries, tags, and save reasons; falls back to offline rules when no key is configured.
- Obsidian-friendly: generates Markdown directories and indexes organized by `Category/Subcategory/ResourceName`.
- Local Git maintenance: can clone / pull saved GitHub repositories into local `repos/`.
- Local web UI: FastAPI + Jinja2 templates + vanilla JavaScript, with no frontend build step.

## Tech Stack

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- Vanilla JavaScript / CSS
- pytest
- Docker / Docker Compose

## Quick Start

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Open:

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Open:

```text
http://127.0.0.1:8011
```

## Docker Startup

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Default service address:

```text
http://127.0.0.1:8011
```

Docker mounts runtime data to the host:

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

These directories are local runtime artifacts and are not recommended to be committed to public repositories.

## Configuration

Copy `.env.example` to `.env` and fill in as needed:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Common settings:

| Setting | Description |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API key for AI classification or translation fallback |
| `OPENAI_API_KEY` | OpenAI API key for AI classification or translation fallback |
| `GITHUB_TOKEN` | GitHub Personal Access Token to increase API rate limits |
| `GITHUB_API_BASE_URL` | GitHub API base URL, defaults to `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Source for Chinese READMEs; options: `zdoc`, `api`, `disabled` |

If no AI key is configured, the project still runs, falling back to offline rules for classification and summaries.

## Workflow

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

Core directory layout:

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## API Overview

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/links` | Submit one or more links |
| `GET` | `/api/items` | Query resource list |
| `PATCH` | `/api/items/{id}` | Edit resource metadata |
| `DELETE` | `/api/items/{id}` | Move to trash |
| `POST` | `/api/items/{id}/restore` | Restore from trash |
| `DELETE` | `/api/items/{id}/permanent` | Permanently delete index record |
| `POST` | `/api/items/{id}/reclassify` | Reclassify |
| `POST` | `/api/import/browser-history` | Import GitHub repositories from browser history |
| `POST` | `/api/import/github` | Import from GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Update a single repository and sync README |
| `POST` | `/api/git/update-all` | Update all GitHub repositories |
| `POST` | `/api/readme/backfill` | Batch backfill README sync |
| `GET` | `/api/settings` | View public configuration |
| `PUT` | `/api/settings` | Update local configuration |
| `POST` | `/api/github/token` | Set GitHub token for the current process |
| `DELETE` | `/api/github/token` | Clear GitHub token from the current process |

Import endpoints support `?wait=1` so scripts can wait for task completion.

## Development & Testing

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Project conventions:

- Keep the backend FastAPI-based and local-filesystem-first.
- Use vanilla JavaScript on the frontend without introducing a Node build chain.
- Keep `.env.example` and README in sync when adding new configuration options.
- Add pytest coverage when adding new endpoints or key behaviors.
- Never commit `.env`, databases, personal vaults, cloned repositories, or cache directories.

## Security Notes

Do not commit the following:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Any API keys, GitHub tokens, private keys, cookies, or browser history databases

`.env.example` in the repository only contains empty fields; real secrets should only live in your local `.env` or system environment variables.

Least-privilege permissions are recommended for GitHub tokens. Public repository README syncing usually only requires read access to public content; if accessing private repositories, grant read-only permissions as needed.

## FAQ

### GitHub API 403 or insufficient rate limit

Set `GITHUB_TOKEN` in `.env`, or temporarily paste a GitHub Personal Access Token on the settings page and retry.

### No Chinese README generated

Check `TRANSLATION_PROVIDER`:

- `zdoc`: attempts to fetch the Chinese README from zdoc.
- `api`: uses configured DeepSeek or OpenAI for translation.
- `disabled`: saves only the original upstream README and any existing Chinese README in the repository.

## License

This project is open-sourced under the [MIT License](LICENSE). You are free to use, copy, modify, and distribute this code, provided the original copyright notice and license text are retained.
