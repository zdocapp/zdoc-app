# Gitingest

[![Screenshot der Gitingest-Startseite](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

Verwandeln Sie jedes Git-Repository in einen Prompt-freundlichen Text-Ingest für LLMs.

Sie können auch in jeder GitHub-URL `hub` durch `ingest` ersetzen, um auf den entsprechenden Digest zuzugreifen.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Chrome-Erweiterung](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Firefox-Add-on](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 Funktionen

- **Einfacher Code-Kontext**: Erhalten Sie einen Text-Digest aus einer Git-Repository-URL oder einem Verzeichnis
- **Intelligente Formatierung**: Optimiertes Ausgabeformat für LLM-Prompts
- **Statistiken über**:
  - Datei- und Verzeichnisstruktur
  - Größe des Extrakts
  - Token-Anzahl
- **CLI-Tool**: Als Shell-Befehl ausführen
- **Python-Paket**: In Ihrem Code importieren

## 📚 Voraussetzungen

- Python 3.8+
- Für private Repositories: Ein GitHub Personal Access Token (PAT). [Erstellen Sie Ihr Token **hier**!](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 Installation

Gitingest ist auf [PyPI](https://pypi.org/project/gitingest/) verfügbar.
Sie können es mit `pip` installieren:

```bash
pip install gitingest
```

oder

```bash
pip install gitingest[server]
```

um Server-Abhängigkeiten für das Self-Hosting einzuschließen.

Es kann jedoch sinnvoll sein, `pipx` für die Installation zu verwenden.
Sie können `pipx` mit Ihrem bevorzugten Paketmanager installieren.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

Wenn Sie pipx zum ersten Mal verwenden, führen Sie aus:

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 Nutzung der Browser-Erweiterung

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Gitingest-Erweiterung im Chrome Web Store herunterladen"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Verfügbar im Chrome Web Store" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Gitingest-Erweiterung in Firefox Add-ons herunterladen"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Add-on für Firefox herunterladen" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Gitingest-Erweiterung in Microsoft Edge Add-ons herunterladen"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="In den Edge Add-ons herunterladen" /></a>
<!-- markdownlint-enable MD033 -->

Die Erweiterung ist Open Source unter [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension).

Issues und Feature-Anfragen sind im Repository willkommen.

## 💡 Nutzung über die Kommandozeile

Das Kommandozeilen-Tool `gitingest` ermöglicht es Ihnen, Codebasen zu analysieren und einen Text-Dump ihres Inhalts zu erstellen.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

Für private Repositories verwenden Sie die Option `--token/-t`.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

Standardmäßig werden Dateien, die in `.gitignore` aufgeführt sind, übersprungen. Verwenden Sie `--include-gitignored`, wenn Sie diese Dateien im Digest benötigen.

Standardmäßig wird der Digest in eine Textdatei (`digest.txt`) in Ihrem aktuellen Arbeitsverzeichnis geschrieben. Sie können die Ausgabe auf zwei Arten anpassen:

- Verwenden Sie `--output/-o <filename>`, um in eine bestimmte Datei zu schreiben.
- Verwenden Sie `--output/-o -`, um direkt nach `STDOUT` auszugeben (nützlich für das Weiterleiten an andere Tools).

Weitere Optionen und Nutzungsdetails finden Sie mit:

```bash
gitingest --help
```

## 🐍 Nutzung als Python-Paket

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

Für private Repositories können Sie ein Token übergeben:

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

Standardmäßig wird hierbei keine Datei geschrieben, dies lässt sich jedoch mit dem Argument `output` aktivieren.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Nutzung in Jupyter Notebooks

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Das liegt daran, dass Jupyter Notebooks standardmäßig asynchron arbeiten.

## 🐳 Self-Hosting

### Mit Docker

1. Image erstellen:

   ``` bash
   docker build -t gitingest .
   ```

2. Container ausführen:

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

Die Anwendung ist unter `http://localhost:8000` erreichbar.

Wenn Sie sie unter einer Domain hosten, können Sie die erlaubten Hostnamen über die Umgebungsvariable `ALLOWED_HOSTS` festlegen.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### Umgebungsvariablen

Die Anwendung kann über die folgenden Umgebungsvariablen konfiguriert werden:

- **ALLOWED_HOSTS**: Kommagetrennte Liste erlaubter Hostnamen (Standard: „gitingest.com, *.gitingest.com, localhost, 127.0.0.1“)
- **GITINGEST_METRICS_ENABLED**: Prometheus-Metrikserver aktivieren (beliebigen Wert setzen zum Aktivieren)
- **GITINGEST_METRICS_HOST**: Host für den Metrikserver (Standard: „127.0.0.1“)
- **GITINGEST_METRICS_PORT**: Port für den Metrikserver (Standard: „9090“)
- **GITINGEST_SENTRY_ENABLED**: Sentry-Fehlerverfolgung aktivieren (beliebigen Wert setzen zum Aktivieren)
- **GITINGEST_SENTRY_DSN**: Sentry-DSN (erforderlich, wenn Sentry aktiviert ist)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**: Abtastrate für Leistungsdaten (Standard: „1.0“, Bereich: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**: Abtastrate für Profilsitzungen (Standard: „1.0“, Bereich: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**: Profil-Lebenszyklusmodus (Standard: „trace“)
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**: Standardmäßig personenbezogene Daten senden (Standard: „true“)
- **S3_ALIAS_HOST**: Öffentliche URL/CDN für den Zugriff auf S3-Ressourcen (Standard: „127.0.0.1:9000/gitingest-bucket“)
- **S3_DIRECTORY_PREFIX**: Optionales Präfix für S3-Dateipfade (falls gesetzt, wird allen S3-Pfaden vorangestellt)

### Mit Docker Compose

Das Projekt enthält eine Datei `compose.yml`, mit der Sie die Anwendung einfach sowohl in Entwicklungs- als auch in Produktionsumgebungen ausführen können.

#### Struktur der Compose-Datei

Die Datei `compose.yml` verwendet YAML-Anchoring mit `&app-base` und `<<: *app-base`, um eine gemeinsame Konfiguration zu definieren, die von den Services geteilt wird:

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### Services

Die Datei definiert drei Services:

1. **app**: Produktions-Service-Konfiguration
   - Verwendet das Profil `prod`
   - Setzt die Sentry-Umgebung auf „production“
   - Für stabilen Betrieb mit `restart: unless-stopped` konfiguriert

2. **app-dev**: Entwicklungs-Service-Konfiguration
   - Verwendet das Profil `dev`
   - Aktiviert den Debug-Modus
   - Bindet den Quellcode für Live-Entwicklung ein
   - Nutzt Hot-Reloading für schnellere Entwicklung

3. **minio**: S3-kompatibler Objektspeicher für die Entwicklung
   - Verwendet das Profil `dev` (nur im Entwicklungsmodus verfügbar)
   - Bietet S3-kompatiblen Speicher für die lokale Entwicklung
   - Erreichbar über:
     - API: Port 9000 ([localhost:9000](http://localhost:9000))
     - Web-Konsole: Port 9001 ([localhost:9001](http://localhost:9001))
   - Standard-Admin-Zugangsdaten:
     - Benutzername: `minioadmin`
     - Passwort: `minioadmin`
   - Konfigurierbar über Umgebungsvariablen:
     - `MINIO_ROOT_USER`: Benutzerdefinierter Admin-Benutzername (Standard: minioadmin)
     - `MINIO_ROOT_PASSWORD`: Benutzerdefiniertes Admin-Passwort (Standard: minioadmin)
   - Beinhaltet persistenten Speicher über ein Docker-Volume
   - Erstellt automatisch einen Bucket und anwendungsspezifische Zugangsdaten:
     - Bucket-Name: `gitingest-bucket` (konfigurierbar über `S3_BUCKET_NAME`)
     - Access Key: `gitingest` (konfigurierbar über `S3_ACCESS_KEY`)
     - Secret Key: `gitingest123` (konfigurierbar über `S3_SECRET_KEY`)
   - Diese Zugangsdaten werden automatisch über Umgebungsvariablen an den Service `app-dev` übergeben:
     - `S3_ENDPOINT`: URL des MinIO-Servers
     - `S3_ACCESS_KEY`: Access Key für den S3-Bucket
     - `S3_SECRET_KEY`: Secret Key für den S3-Bucket
     - `S3_BUCKET_NAME`: Name des S3-Buckets
     - `S3_REGION`: Region für den S3-Bucket (Standard: us-east-1)
     - `S3_ALIAS_HOST`: Öffentliche URL/CDN für den Zugriff auf S3-Ressourcen (Standard: „127.0.0.1:9000/gitingest-bucket“)

#### Anwendungsbeispiele

So starten Sie die Anwendung im Entwicklungsmodus:

```bash
docker compose --profile dev up
```

So starten Sie die Anwendung im Produktionsmodus:

```bash
docker compose --profile prod up -d
```

So bauen und starten Sie die Anwendung:

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 Mitwirken

### Nicht-technische Möglichkeiten mitzuwirken

- **Issue erstellen**: Wenn Sie einen Fehler finden oder eine Idee für eine neue Funktion haben, [erstellen Sie bitte ein Issue](https://github.com/coderamp-labs/gitingest/issues/new) auf GitHub. Das hilft uns, Ihre Anfrage zu verfolgen und zu priorisieren.
- **Weitersagen**: Wenn Ihnen Gitingest gefällt, teilen Sie es bitte mit Ihren Freunden, Kollegen und in den sozialen Medien. Das hilft uns, die Community zu vergrößern und Gitingest noch besser zu machen.
- **Gitingest nutzen**: Das beste Feedback entsteht durch den Einsatz in der Praxis! Wenn Sie auf Probleme stoßen oder Verbesserungsideen haben, lassen Sie es uns bitte wissen, indem Sie ein [Issue auf GitHub erstellen](https://github.com/coderamp-labs/gitingest/issues/new) oder uns auf [Discord](https://discord.com/invite/zerRaGK9EC) kontaktieren.

### Technische Möglichkeiten mitzuwirken

Gitingest soll für Erst-Mitwirkende leicht zugänglich sein, mit einer einfachen Python- und HTML-Codebasis. Wenn Sie Hilfe bei der Arbeit am Code benötigen, erreichen Sie uns auf [Discord](https://discord.com/invite/zerRaGK9EC). Detaillierte Anweisungen zur Erstellung eines Pull Requests finden Sie in [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🛠️ Tech-Stack

- [Tailwind CSS](https://tailwindcss.com) - Frontend
- [FastAPI](https://github.com/fastapi/fastapi) - Backend-Framework
- [Jinja2](https://jinja.palletsprojects.com) - HTML-Templating
- [tiktoken](https://github.com/openai/tiktoken) - Token-Schätzung
- [posthog](https://github.com/PostHog/posthog) - Großartige Analysen
- [Sentry](https://sentry.io) - Fehlerverfolgung und Leistungsüberwachung

### Sie suchen ein JavaScript/FileSystemNode-Paket?

Schauen Sie sich die NPM-Alternative 📦 Repomix an: <https://github.com/yamadashy/repomix>

## 🚀 Projektwachstum

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
