<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="LandPPT Logo" />

# LandPPT

Eine LLM-basierte Plattform zur Erstellung von Präsentationen: Geben Sie ein Thema ein oder laden Sie Dokumente hoch, um bearbeitbare HTML-/SVG-Folien zu generieren – inklusive Vortragsnotizen, seitenweiser Vertonung, Erklärvideos und Export in mehrere Formate.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**简体中文** · [English](README_EN.md) · Aktuelle Version `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[Dokumentation](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [Bereitstellungsanleitung](deploy/README.md)

</div>

## ❤️ Sponsoren

Dieses Projekt wird von <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API (A6 Token-Börse)</a> gesponsert · **[Hier erscheinen?](mailto:ai@yydsapp.com)**

<details open>
<summary>Zum Einklappen klicken</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API (A6 Token-Börse)" width="280"></a></td>
    <td>
      <strong>AI-Token-Handelsplattform · Preisvergleich für Token</strong><br>
      🛒 <strong>Zehntausende Angebote, zentraler Preisvergleich</strong>: GPT-Multiplikatoren ab 0,01; intelligentes Routing wählt automatisch schnelle und günstige Kanäle – ein Key für Modelle im gesamten Netzwerk<br>
      🛡 <strong>Verifizierte Kanäle, 10-fache Entschädigung bei Fälschung</strong>: Strenge Prüfung gegen Verwässerung, Fälschung und überhöhte Token-Abrechnung – niedriger Preis ohne Qualitätsverlust<br>
      🎁 <strong>Täglich 10 Mio. kostenlose Token</strong>: Automatische tägliche Aktualisierung für die tägliche Nutzung; für jeden eingeladenen Freund, der sich registriert, gibt es weitere 10 Mio. Token, die niemals verfallen
    </td>
  </tr>
</table>

</details>

## Vorschau der Oberfläche

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="Produktvorstellungsseite" />
      <br /><sub>Produktvorstellungsseite</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="Startseite und aktuelle Projekte" />
      <br /><sub>Startseite und aktuelle Projekte</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="Editor-Arbeitsbereich: Thema Antikes Rom" />
      <br /><sub>Editor-Arbeitsbereich und KI-Assistent (Beispiel 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="Editor-Arbeitsbereich: Thema Jacken" />
      <br /><sub>Editor-Arbeitsbereich und KI-Assistent (Beispiel 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>Weitere Beispiele anzeigen (Redemanuskript / Export)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="Beispiel für Redemanuskript-Generierung" />
  <br /><sub>Redemanuskript-Generierung</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="Beispiel für Exportergebnis" />
  <br /><sub>Exportergebnis</sub>
</p>

</details>

## Hauptfunktionen

- **Dokumentenanalyse in mehreren Formaten & Recherche**: Unterstützt `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg` und `.png` (Office-Dateien werden über MarkItDown analysiert und müssen bearbeitbaren Text enthalten; `.doc` / `.xls` / `.ppt` werden nicht unterstützt). Unterstützt Websuche und Zusammenfassungen über Tavily und SearXNG.
- **Zwei Modi für die Folienerstellung**:
  - *Standardmodus (HTML)*: Anforderungsklärung → Gliederungsbearbeitung → Aufgabenverfolgung → parallele Generierung von HTML-Folien mit Unterstützung für globale Master-Vorlagen, Szenariovorlagen und KI-Seitenleisten-Chat.
  - *Schnellmodus (SVG-Vorlagenpaket)*: Nach der Generierung strukturierter Inhalte durch die KI werden passende Layouts aus wiederverwendbaren Vorlagenpaketen ausgewählt und mit SVG-Komponenten befüllt; unterstützt integrierte Pakete, importierte Pakete, Erstellung aus `.pptx` / `.potx` / `.ppsx` („visuelle Nachbildung“ oder „Original-Hintergrundbild beibehalten“, max. 50 MB / 40 Seiten pro Datei) sowie KI-gestützte Erstellung.
- **Multi-Modell & rollenbasiertes Routing**: Unterstützt OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama sowie OpenAI-kompatible Schnittstellen (DeepSeek, Moonshot, Qwen usw.). Für Gliederung, Folien, Bearbeitung, Vorlagen und Redemanuskripte können jeweils eigene Modelle festgelegt werden.
- **Bilder aus mehreren Quellen**: Integriert lokale Bildbibliotheken, Pixabay / Unsplash und KI-Bildgenerierung (OpenAI DALL·E, Gemini, SiliconFlow, Pollinations); standardmäßig deaktiviert (`ENABLE_IMAGE_SERVICE=true` zum Aktivieren).
- **Redemanuskripte, Vertonung & Erklärvideos**: Erstellt DOCX-/Markdown-/PPT-Notizen als Redemanuskript; unterstützt seitenweise Sprachsynthese mit Edge-TTS, Fish Audio und ComfyUI Qwen3-TD sowie den Export von 1080p-MP4-Videos (30/60 fps) mit Untertiteln über `ffmpeg`. Öffentliche Freigabeseiten unterstützen die Wiedergabe von Audio und Untertiteln.
- **Konten & mandantenfähige Bereitstellung**: Unterstützt Anmeldung per Benutzername/E-Mail, GitHub / Linux Do OAuth, E-Mail-Verifizierung, Registrierungs-Rate-Limiting, Cloudflare Turnstile sowie ein optionales Credit-System. Hintergrundaufgaben (PDF / PPTX / Video) können asynchron über einen Worker ausgeführt werden.
- **Automatisierte Anbindung**: Integrierter Streamable-HTTP-MCP-Dienst, OpenAI-kompatible Endpunkte (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) und eine REST-API mit API-Key-Authentifizierung.

### PPTX und weitere Exportformate

Neben PDF, HTML, Bildern, DOCX und Markdown unterstützt PPTX folgende 5 Exportmethoden:

| Exportmethode | Geeignete Seiten | Merkmale | Zusätzliche Abhängigkeiten |
| :--- | :--- | :--- | :--- |
| Clientseitiger PPTX-Export (Beta) | HTML-Seiten | Konvertierung im Browser; Text und unterstützte Formen bleiben bearbeitbar | Keine |
| Native SVG-Objekte PPTX | SVG-Seiten | Wandelt Text und Formen in native PowerPoint-Objekte um | Keine |
| Vektortreue SVG-PPTX | SVG-Seiten | Eine vollständige SVG-Ebene pro Seite für höhere Wiedergabetreue | Keine |
| Bildbasierte PPTX | Alle | Serverseitige Screenshots; beste Treue bei komplexen Layouts, Inhalt nicht bearbeitbar | Keine |
| Standard-PPTX (Legacy) | HTML-Seiten | Wird nur angezeigt, wenn ein Administrator die Funktion aktiviert und eine Lizenz hinterlegt | `APRYSE_LICENSE_KEY` |

## Schnellstart

### Voraussetzungen

- Python 3.11+ (lokale Ausführung aus dem Quellcode)
- Node.js 22.12+ (erforderlich zum lokalen Erstellen der Frontend-Assets)
- SQLite 3 (lokaler Standard, keine externe Datenbank erforderlich)
- `ffmpeg` (erforderlich für den Export von Erklärvideos)
- Docker & Docker Compose (optional für Container-Bereitstellung)

### Methode 1: Lokale Ausführung (uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# 编译 Ant Design 前端资源
npm ci --prefix frontend
npm run build --prefix frontend

# 安装 Python 依赖
uv sync --extra dev

# 初始化配置（至少填写一个 AI 提供商的 API Key）
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>Installation mit pip (ohne uv)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### Methode 2: Docker Compose (für Produktion empfohlen)

`docker-compose.yml` orchestriert `landppt` (Web), `worker`, PostgreSQL, Valkey, RustFS (inkl. automatischer Bucket-Erstellung `rustfs-init`) und `pptx-renderer`:

```bash
cp .env.example .env
# 生产启动前至少修改：AI API Key、SECRET_KEY、POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Web-Oberfläche: `http://localhost:8000` (über `LANDPPT_PORT` anpassbar)
- API-Dokumentation: `http://localhost:8000/docs`
- Health-Check: `http://localhost:8000/health`
- RustFS-Konsole: `http://localhost:9001` (kompatibel mit Legacy-Variablen `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD`)

> Die Produktionskonfiguration deaktiviert die automatische Admin-Initialisierung standardmäßig; setzen Sie bei der Erstbereitstellung `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` samt Benutzername/Passwort und ändern bzw. deaktivieren Sie diese nach der Anmeldung rechtzeitig.

### Methode 3: Einzelner Docker-Container

```bash
# 先在当前目录准备 .env（至少包含 AI API Key）
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### Methode 4: Ein-Klick-Bereitstellung auf Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

Einzelknoten-Bereitstellung mit dem offiziellen Image `bradleylzh/landppt` und PostgreSQL; Dateien werden im persistenten Volume `/app/data` gespeichert. Bei jeder Bereitstellung werden automatisch ein zufälliger `SECRET_KEY` und ein Admin-Passwort generiert (siehe Umgebungsvariable `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD`).

<details>
<summary>Entwicklungs-Hot-Reload, Frontend-Debugging & UI-Regressionstests</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- Die Entwicklungs-Compose-Konfiguration bindet den lokalen Quellcode ein und aktiviert Hot-Reload; Standard-Admin-Konto ist `admin` / `admin123` (nur für lokale Nutzung).
- Der Frontend-Quellcode befindet sich unter `frontend/` und wird nach `src/landppt/web/static/antd/` kompiliert; während der Entwicklung kann `npm run dev --prefix frontend` im Watch-Modus laufen.
- Installieren Sie vor isolierten UI-Regressionstests zunächst Chromium:

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### Datenbankmigrationen

Beim Start werden Migrationen standardmäßig automatisch erkannt und ausgeführt (über `LANDPPT_AUTO_MIGRATE_ON_STARTUP=false` deaktivierbar). Bei einer gemeinsam genutzten Datenbank über mehrere Knoten oder beim Upgrade von älteren Versionen auf die Vorlagenpaket-Funktion (Migration `019`, die alten Vorlagen Felder wie `template_kind` hinzufügt und die Versionstabelle erstellt) wird empfohlen, die Migration vor dem Start der neuen Version separat auszuführen:

```bash
uv run python -m landppt.cli migrate
# Compose 环境：
# docker compose exec landppt python -m landppt.cli migrate
```

Hinweise zu gemeinsamem Speicher, Renderer-Isolierung und Migrations-Jobs für Helm und Argo CD finden Sie in [deploy/README.md](deploy/README.md#helm-and-argo-cd).

## Konfiguration

Alle Umgebungsvariablen finden Sie in [`.env.example`](.env.example), die Definition im Quellcode unter `src/landppt/core/config.py`.

### Minimale Konfiguration (lokal)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# 也可改用 ANTHROPIC_API_KEY / GOOGLE_API_KEY / 本地 Ollama

HOST=0.0.0.0
PORT=8000
```

### Pflichtänderungen für die Produktion

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 首次部署可临时设为 true 并指定管理员账号密码
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 多密钥格式：LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 生产数据库与缓存
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### Häufige optionale Einstellungen

```env
# 按角色分配模型
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# 深度研究
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 图像服务（默认关闭）
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 配音（可选）
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# 账号 / OAuth / 积分 / 旧版 PPTX 导出
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## Abhängigkeiten & Funktionsgrenzen

| Funktion | Erforderliche Abhängigkeiten | Hinweise |
| :--- | :--- | :--- |
| Basisgenerierung (Gliederung / HTML-PPT) | Mindestens ein AI-Provider-Key | Auch lokale Offline-Inferenz über Ollama möglich |
| Tiefenrecherche | `TAVILY_API_KEY` oder SearXNG | Optional |
| Web- / KI-Bilder | `ENABLE_IMAGE_SERVICE=true` + jeweiliger Key | Standardmäßig deaktiviert |
| Vorlagenpakete aus PPTX erstellen | LibreOffice `pptx-renderer` + Vorlagenmodell | In Compose enthalten; visuelle Nachbildung erfordert ein multimodales Modell mit Bildeingabe |
| Erklärvideo-Export (MP4) | `ffmpeg` | Optional ComfyUI / Fish Audio TTS |
| Legacy-Standard-PPTX-Export | `APRYSE_LICENSE_KEY` (kommerzielle Lizenz) | Standardmäßig deaktiviert; clientseitiger Export benötigt dies nicht |
| Produktion: Mehrbenutzer & asynchrone Tasks | PostgreSQL + Valkey + RustFS + Worker | `docker-compose.yml` empfohlen |

## MCP & Automatisierung

Melden Sie sich nach dem Start bei LandPPT an, erstellen Sie unter `Profil → API Key` (`/auth/profile#apikeys`) einen Schlüssel und kopieren Sie unter `Profil → MCP-Konfiguration` (`/auth/profile#mcp`) den Header-Wert mit dem Präfix `Bearer `. Tragen Sie in einem Agenten mit Streamable-HTTP-Unterstützung Folgendes ein:

| Feld | Wert |
| :--- | :--- |
| Servername | `LandPPT` |
| Typ | Streamable HTTP (Verbindung per URL) |
| URL | `http://127.0.0.1:8000/mcp` |
| Header | `Authorization: Bearer <API Key>` (oder `X-API-Key: <API Key>`) |

Häufige Tools und Abläufe:

- **Generierungsablauf**: `landppt_create_project` → `landppt_generate` (nacheinander `outline`, `free_template`, `slides`; Projekte mit ausgewähltem Vorlagenpaket überspringen `free_template`) → `landppt_confirm_template` → `landppt_get_task`.
- **Dateien exportieren**: Rufen Sie `landppt_export` mit `project_id` und `format` auf. `pptx_client` führt die Konvertierungs-Engine des Editors in serverseitigem Chromium aus, um gespeicherte HTML-Folien ohne Apryse als bearbeitbare PPTX zu exportieren; `html` exportiert ein HTML-ZIP. `pdf` und das Legacy-Standardformat `pptx` funktionieren unverändert.
- **Dateien herunterladen**: Prüfen Sie den Fortschritt mit `landppt_get_task(task_id)`. Nach Abschluss lässt sich `download_url` mit demselben API-Key oder einer Browser-Sitzung herunterladen. Für Downloads ohne Anmeldung rufen Sie bei `html`- oder `pptx_client`-Tasks `landppt_get_download(task_id, confirm=true)` auf. Der Link ist 15 Minuten gültig und berechtigt zum Download dieser einen Datei; eine Neuausstellung macht den alten Link ungültig.
- **Weitere Aktionen abrufen**: Über `landppt_search` / `landppt_describe` / `landppt_call` lassen sich Endpunkte für Bearbeitung, Bilder, Redemanuskripte, Vertonung usw. aufrufen (MCP-Limit pro Anfrage: 4 MiB; größere Dateien bitte über das Web-UI oder REST hochladen).
- **Berechtigungen & Sicherheit**: Schlüssel erben die Kontoberechtigungen (MP4-Export und unbeaufsichtigte Abläufe erfordern Admin-Rechte). Für das Löschen von Projekten, Wiederherstellen von Versionen und Erstellen öffentlicher Freigabelinks muss `confirm=true` übergeben werden.
- **Fernzugriff & Helm**: Standardmäßig werden nur lokale Hosts akzeptiert; konfigurieren Sie für Remote-Deployments HTTPS und setzen Sie `LANDPPT_MCP_HOSTS=ppt.example.com` (mehrere Domains kommagetrennt; nicht standardmäßige Ports müssen angegeben werden). Mit `LANDPPT_ENABLE_MCP=false` lässt sich MCP deaktivieren; in Helm ist MCP standardmäßig deaktiviert.

## Projektstruktur

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI 主应用（api / web / services / database / core）
│   └── summeryanyfile/   # 文档解析与摘要工作流
├── frontend/             # Ant Design + Vite 前端源码
├── assets/screenshots/   # README 预览截图
├── deploy/               # 部署说明与运维配置
├── helm/                 # Helm Chart
├── docs/                 # 专项配置文档
├── tests/                # 单元与 UI 回归测试
├── docker-compose.yml    # 生产编排（Web + Worker + PG + Valkey + RustFS + Renderer）
└── docker-compose-dev.yaml
```

## Häufige Fragen (FAQ)

**Zeigen Bildlinks hinter einem Reverse Proxy weiterhin auf `localhost:8000`?**  
Öffnen Sie `https://your-domain.com/ai-config`, tragen Sie unter „Anwendungskonfiguration → Basis-URL (`BASE_URL`)“ Ihre externe Domain ein und speichern Sie. Details finden Sie in [docs/base_url_configuration.md](docs/base_url_configuration.md).

**Liefern die Vorlagenlisten- oder Vorlagenpaket-Endpunkte nach einem Upgrade Fehler 500?**  
Prüfen Sie die Anwendungs- und Migrations-Job-Logs, um sicherzustellen, dass Migration `019` abgeschlossen wurde; falls nicht, führen Sie sie wie unter [Datenbankmigrationen](#数据库迁移) beschrieben manuell aus.

**Muss Jev für den Schnellmodus separat konfiguriert werden?**  
Nein, standardmäßig wählen vorhandene KI-Modelle oder Regeln das Layout. Wenn Sie ein eigenes Entscheidungsmodell wünschen, können Sie unter „Systemkonfiguration → Entscheidungsmodell-Konfiguration“ Protokoll, Endpunkt-URL, Modell und Schlüssel eintragen und die Verbindung testen.

**Wie aktiviere ich das PPTX-Vorlagenpaket-Rendering bei Quellcode- oder Einzelcontainer-Bereitstellung?**  
Starten Sie zusätzlich [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml), richten Sie `LANDPPT_PPTX_RENDER_SPOOL` der Anwendung auf dasselbe gemeinsame Verzeichnis wie beim Renderer aus und achten Sie auf konsistente Lese-/Schreibrechte des Container-Benutzers. Der Renderer muss keinen HTTP-Port freigeben.

**Wie wird Fish Audio für Erklär-Audio konfiguriert?**  
Tragen Sie unter „Generierungsparameter → TTS-Sprachsynthese → Fish Audio“ den API-Key ein und wählen Sie anschließend im Editor-Vortragswerkzeug oder in den unbeaufsichtigten Einstellungen Fish Audio aus (Standardmodell `s2.1-pro-free`, die Stimmen-ID kann leer bleiben).

## Mitwirken & Sponsoring

Melden Sie Fehler oder reichen Sie Pull Requests gerne über [Issues](https://github.com/sligter/LandPPT/issues) ein (bitte halten Sie sich an Conventional Commits, z. B. `feat(outline): ...` / `fix(web): ...`):

1. Forken Sie das Repository und erstellen Sie einen Branch (`git checkout -b feat/your-feature`)
2. Committen Sie Ihre Änderungen und führen Sie die relevanten pytest-Tests aus
3. Öffnen Sie einen Pull Request mit den Verifizierungsbefehlen; bei UI- oder Vorlagenänderungen fügen Sie bitte Screenshots bei

Bei Interesse an einem Sponsoring schreiben Sie an [ai@yydsapp.com](mailto:ai@yydsapp.com) oder tauschen Sie sich in den [Discussions](https://github.com/sligter/LandPPT/discussions) aus.

[Linux Do](https://linux.do/) — Eine Community von Entwicklern für Entwickler.

## Lizenz

Dieses Projekt steht unter der [Apache License 2.0](LICENSE). Der optionale Legacy-Standard-PPTX-Export über Apryse unterliegt dessen eigenen kommerziellen Lizenzbedingungen; prüfen Sie vor der Aktivierung die Lizenzkonformität.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
