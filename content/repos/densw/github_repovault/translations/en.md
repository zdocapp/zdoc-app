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

RepoVault is a locally hosted bookmark vault for open-source projects. Paste a GitHub link to save it, or sync your own GitHub Stars. When you forget a repository name, search by purpose, tags, and personal notes. If you worry a project might be deleted, enable source backup to keep a local ZIP copy.

![RepoVault desktop collection using sample data](docs/images/home.png)

## Daily Workflow

1. **Save** — Paste repository, file, README, or Issue links into the home input box, one per line. Saving by link does not require starring the repo. The same repository collected from different entry points is merged into one entry, while specific page links remain in the details view.
2. **Organize** — Describe purpose with categories and tags. Pin frequently visited projects and jot down your own use case. You can also manually import repositories from Watching, Fork, or browser history.
3. **Find** — Try searching for "screen recording GIF". Multiple terms can match across different fields. You can also filter by category, source, or save time, or search inside local READMEs.
4. **Protect Source** — Enable source backup for important projects and confirm the local file after the first successful download. Pinned status and source backup can be toggled independently.

## Sync & Updates

| Task | Default Frequency | Behavior |
| --- | --- | --- |
| Sync my Stars | Off by default; when enabled: check on startup, check new items hourly, full reconciliation daily | Requires a GitHub Token that can read your Stars. Initial sync fetches all items in batches; unstarred flags are only updated after a full check succeeds |
| Refresh saved metadata | Daily (configurable to weekly) | Checks descriptions and READMEs for all active GitHub bookmarks, including link-only items |
| Back up important projects | Downloads immediately when enabled, then follows metadata checks | Downloads and verifies a new ZIP when the default branch commit changes; replaces the local file only on success |

Scheduled tasks do not run while the service is stopped; overdue items are caught up after restart. Run only one service process to avoid concurrent background jobs. Unstarring does not remove local bookmarks; moving an item to the trash pauses updates.

**Each important project keeps only the latest successful source backup.** If the upstream repository is unreachable or download verification fails, the existing local file is preserved. Turning off backup only stops future updates. When permanently deleting an item, check whether to delete the ZIP as well. Backups do not include full Git history, other branches, submodules, or Release assets. Do not rely on it for Git LFS large files or external dependencies. For earlier versions or protection against local drive failure, keep separate backups.

## Quick Start

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Open [Local Vault](http://127.0.0.1:8011) in your browser.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Open [Local Vault](http://127.0.0.1:8011) in your browser.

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
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

These directories are local runtime artifacts and should not be committed to public repositories.

## Configuration

Copy `.env.example` to `.env` and fill in as needed:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

Common settings:

| Setting | Description |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API key for AI classification or translation fallback |
| `OPENAI_API_KEY` | OpenAI API key for AI classification or translation fallback |
| `GITHUB_TOKEN` | GitHub Personal Access Token to increase API rate limits |
| `GITHUB_API_BASE_URL` | GitHub API base URL, defaults to `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Source for Chinese READMEs; options: `zdoc`, `api`, `disabled` |

Fresh installations default to local rule-based classification with external translation disabled. No AI key is required to bookmark public projects. Enabling online classification or translation sends the required content to the selected provider. When upgrading an existing instance, review your existing settings and `.env` to avoid unintended external calls. GitHub requests still require internet access, while saved content can be viewed offline.

## Local Storage

Back up your existing data and keep your `.env` before upgrading. Missing database columns are added automatically on startup. Default paths:

| Path | Contents |
| --- | --- |
| `data/knowledge.db` | SQLite bookmark records, categories, tags, personal notes, and settings |
| `data/backups/<id>.zip` | The single automatic source backup for an important project |
| `data/backups/<id>.md`, `<id>.json` | Most recently fetched README and check status |
| `vault/` | Project notes and indexes ready to open in Obsidian |
| `repos/` | Working directory for manual Git clone/pull operations, independent of scheduled ZIP backups |

## API Overview

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/links` | Submit one or more links |
| `POST` | `/api/stars` | Full sync of your Stars, merged by source |
| `POST` | `/api/check` | Immediately check all active GitHub bookmarks |
| `POST` | `/api/items/{id}/check` | Check a single repository |
| `GET` | `/api/items/{id}/zip` | Download the saved source archive |
| `POST` | `/api/categories` | Create or update categories |
| `GET` | `/api/items` | Query resource list |
| `PATCH` | `/api/items/{id}` | Edit resource metadata |
| `DELETE` | `/api/items/{id}` | Move to trash |
| `POST` | `/api/items/{id}/restore` | Restore from trash |
| `DELETE` | `/api/items/{id}/permanent` | Permanently delete a trashed record; pass `?delete_zip=true` explicitly to also delete the source archive |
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

Browser history and GitHub batch import endpoints support `?wait=1`. Send `PATCH /api/items/{id}` with `{"backup_enabled":true}` to enable source backup. Send `PUT /api/settings` with `{"refresh_days":"7","sync_stars":"1"}` to switch to weekly metadata checks and enable Star sync.

## Development & Testing

The app uses Python 3.10+, FastAPI, SQLite, Jinja2, and vanilla JavaScript/CSS. No frontend build step is required.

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

### GitHub API 403 or rate limit exceeded

Set `GITHUB_TOKEN` in `.env`, or temporarily paste a GitHub Personal Access Token on the settings page and retry.

### No Chinese README generated

Check `TRANSLATION_PROVIDER`:

- `zdoc`: fetches translations from indexed public repository pages. Go to "Settings → Classification & Translation → README Translation", select `zdoc` and save, then click "Check Now" on the project detail page. Scheduled checks also refresh translations. The Chinese file `README_ZH.md` is stored alongside local project notes and can be viewed or downloaded from the detail page. It is never pushed upstream or written into the source ZIP. Existing files are kept if a repo is not indexed or fetching fails.
- `api`: uses configured DeepSeek or OpenAI for translation.
- `disabled`: saves only the original upstream README and any existing Chinese README in the repository.

## License

This project is open-sourced under the [MIT License](LICENSE). You are free to use, copy, modify, and distribute this code, provided the original copyright notice and license text are retained.
