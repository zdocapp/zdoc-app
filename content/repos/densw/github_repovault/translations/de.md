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

GitHub RepoVault ist ein Local-First-Wissensdatenbank-Tool für GitHub-Ressourcen. Es sammelt GitHub-Repositories, Artikel und Videolinks, ruft automatisch Metadaten ab, kategorisiert und organisiert sie und synchronisiert Repository-READMEs in eine Markdown-Wissensdatenbank, die direkt in Obsidian geöffnet werden kann.

Dieses Projekt eignet sich für alle, die häufig Open-Source-Projekte mit Sternen markieren und Ressourcen aus Star / Watching / Fork in einer lokalen Wissensbasis konsolidieren möchten. Alle Laufzeitdaten werden standardmäßig lokal gespeichert; API-Keys und GitHub-Tokens werden ausschließlich aus Umgebungsvariablen oder `.env` gelesen und niemals in die Datenbank geschrieben.

## Oberflächenvorschau

![RepoVault-Startseitenvorschau](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Hauptfunktionen

- Massenimport von Links: Unterstützt das manuelle Einfügen mehrerer URLs.
- Import von GitHub-Konten: Unterstützt den Import von Repositories aus Star, Watching und Fork.
- Import aus dem Browserverlauf: Extrahiert besuchte GitHub-Repositories aus dem lokalen Browserverlauf.
- README-Synchronisierung: Speichert bevorzugt die ursprüngliche `README.md` des Upstream-Repositories.
- Chinesische README: Speichert bei Erkennung einer nativen chinesischen README diese als `README_ZH.md` oder bezieht eine synchronisierte chinesische Version über zdoc.
- KI-gestützte Kategorisierung: Kann DeepSeek oder OpenAI nutzen, um Kategorien, Zusammenfassungen, Tags und Speicherbegründungen zu generieren; ohne Key greift eine Offline-Fallback-Kategorisierung.
- Obsidian-freundlich: Erzeugt Markdown-Verzeichnisse und -Indizes nach dem Schema `Kategorie/Unterkategorie/Ressourcenname`.
- Lokale Git-Wartung: Kann gespeicherte GitHub-Repositories lokal nach `repos/` klonen oder pullen (`clone` / `pull`).
- Lokale Web-Oberfläche: FastAPI + Jinja2-Templates + natives JavaScript, ohne Frontend-Build-Pipeline.

## Tech-Stack

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- Natives JavaScript / CSS
- pytest
- Docker / Docker Compose

## Schnellstart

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

Öffnen Sie:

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

Öffnen Sie:

```text
http://127.0.0.1:8011
```

## Docker-Start

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Standard-Dienstadresse:

```text
http://127.0.0.1:8011
```

Docker bindet Laufzeitdaten in den Host ein:

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Diese Verzeichnisse sind lokale Laufzeitartefakte und sollten nicht in öffentliche Repositories committet werden.

## Konfigurationshinweise

Kopieren Sie `.env.example` nach `.env` und füllen Sie die Felder nach Bedarf aus:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Häufige Konfigurationsoptionen:

| Option | Beschreibung |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API Key für KI-Kategorisierung oder Übersetzungs-Fallback |
| `OPENAI_API_KEY` | OpenAI API Key für KI-Kategorisierung oder Übersetzungs-Fallback |
| `GITHUB_TOKEN` | GitHub Personal Access Token zur Erhöhung des API-Rate-Limits |
| `GITHUB_API_BASE_URL` | GitHub-API-Adresse, Standard `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Quelle für chinesische READMEs, wahlweise `zdoc`, `api` oder `disabled` |

Wenn kein KI-Key konfiguriert ist, funktioniert das Projekt dennoch – Kategorisierung und Zusammenfassung nutzen dann Offline-Regeln als Fallback.

## Arbeitsablauf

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

Aufbau der Kernverzeichnisse:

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

## API-Übersicht

| Methode | Pfad | Beschreibung |
| --- | --- | --- |
| `POST` | `/api/links` | Einen oder mehrere Links einreichen |
| `GET` | `/api/items` | Ressourcenliste abfragen |
| `PATCH` | `/api/items/{id}` | Ressourceninformationen bearbeiten |
| `DELETE` | `/api/items/{id}` | In den Papierkorb verschieben |
| `POST` | `/api/items/{id}/restore` | Aus dem Papierkorb wiederherstellen |
| `DELETE` | `/api/items/{id}/permanent` | Indexeintrag dauerhaft löschen |
| `POST` | `/api/items/{id}/reclassify` | Neu kategorisieren |
| `POST` | `/api/import/browser-history` | GitHub-Repositories aus dem Browserverlauf importieren |
| `POST` | `/api/import/github` | Aus GitHub Star / Watching / Fork importieren |
| `POST` | `/api/git/update/{id}` | Einzelnes Repository aktualisieren und README synchronisieren |
| `POST` | `/api/git/update-all` | Alle GitHub-Repositories aktualisieren |
| `POST` | `/api/readme/backfill` | Fehlende READMEs im Batch nachsynchronisieren |
| `GET` | `/api/settings` | Öffentliche Konfiguration anzeigen |
| `PUT` | `/api/settings` | Lokale Konfiguration aktualisieren |
| `POST` | `/api/github/token` | GitHub-Token für den aktuellen Prozess setzen |
| `DELETE` | `/api/github/token` | GitHub-Token aus dem aktuellen Prozess löschen |

Import-Endpunkte unterstützen `?wait=1`, damit Skripte auf den Abschluss der Aufgabe warten können.

## Entwicklung und Tests

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Projektkonventionen:

- Das Backend bleibt FastAPI-basiert und setzt auf Local-First-Dateisystemspeicherung.
- Das Frontend verwendet natives JavaScript ohne Node-Build-Toolchain.
- Bei neuen Konfigurationsoptionen `.env.example` und README synchron aktualisieren.
- Bei neuen Endpunkten oder zentralem Verhalten pytest-Tests ergänzen.
- Keine `.env`, Datenbanken, persönlichen Wissensdatenbanken, geklonten Repositories oder Cache-Verzeichnisse committen.

## Sicherheitshinweise

Bitte committen Sie Folgendes nicht:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Jegliche API-Keys, GitHub-Tokens, privaten Schlüssel, Cookies oder Browserverlaufsdatenbanken

`.env.example` im Repository enthält nur leere Felder; echte Geheimnisse gehören ausschließlich in die lokale `.env` oder Systemumgebungsvariablen.

Für GitHub-Tokens wird das Prinzip der minimalen Berechtigungen empfohlen. Für die README-Synchronisierung öffentlicher Repositories reicht in der Regel Lesezugriff auf öffentliche Inhalte; bei privaten Repositories vergeben Sie bitte nur Lesezugriff nach Bedarf.

## Häufige Fragen

### GitHub API 403 oder erschöpftes Rate-Limit

Setzen Sie `GITHUB_TOKEN` in `.env` oder fügen Sie vorübergehend ein GitHub Personal Access Token auf der Einstellungsseite ein und versuchen Sie es erneut.

### Keine chinesische README generiert

Prüfen Sie `TRANSLATION_PROVIDER`:

- `zdoc`: Versucht, die chinesische README von zdoc abzurufen.
- `api`: Verwendet das konfigurierte DeepSeek oder OpenAI zur Übersetzung.
- `disabled`: Speichert nur die ursprüngliche Upstream-README sowie im Repository bereits vorhandene chinesische READMEs.

## Lizenz

Dieses Projekt steht unter der [MIT License](LICENSE). Sie dürfen den Code frei verwenden, kopieren, verändern und verbreiten, müssen jedoch den ursprünglichen Copyright-Hinweis und den Lizenztext beibehalten.
