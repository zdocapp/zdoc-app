# Claude Code OpenAI API Wrapper

Ein OpenAI-API-kompatibler Wrapper für Claude Code, mit dem Sie Claude Code über jede beliebige OpenAI-Client-Bibliothek verwenden können. **Jetzt betrieben mit dem offiziellen Claude Agent SDK v0.1.36** mit erweiterter Authentifizierung und neuen Funktionen.

---

## ko-Branch: Integration von Doom Emacs + gptel

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **Dieser Abschnitt gilt speziell für den Fork des `ko`-Branches. Upstream-Funktionen finden Sie weiter unten.**

Dieser Fork ist für **Doom Emacs + gptel**-Benutzer optimiert, die das Flatrate-Abonnement von Claude Code über eine OpenAI-kompatible API nutzen möchten.

### Schnellstart (gptel-Benutzer)

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### gptel-Konfiguration (Emacs)

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### Leistungsoptimierung (exklusiv im ko-Branch)

Zwei Umgebungsvariablen sorgen für eine **~57 % schnellere Antwortzeit** (10 s → 4,3 s):

| Variable | Standard | Effekt |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | MCP/Plugins deaktivieren (-31 %) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | Nur 8 Kern-Tools verwenden (-39 %) |

**Beibehaltene Kern-Tools:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### Funktionen des ko-Branches

- **NixOS-Unterstützung** über `flake.nix`
- **Leistungsoptimierungen** (Independent Mode, Minimal Tools)
- **Übersichtliches Start-Banner** mit Modusanzeige
- **bd (beads) Issue-Tracking** für die Entwicklung

### Zugehörige Dateien

- gptel-Konfiguration: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Docker-Runner: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- Architektur: `docs/ARCHITECTURE_ANALYSIS.md`
- Änderungsprotokoll: `CHANGELOG.md`

---

## Version

**Aktuelle Version:** 2.2.0
- **Interaktive Landingpage:** API-Explorer unter der Root-URL mit Live-Endpunkttests
- **Anthropic Messages API:** Nativer Endpunkt `/v1/messages` neben dem OpenAI-Format
- **Explizite Authentifizierungsauswahl:** Neue Umgebungsvariable `CLAUDE_AUTH_METHOD` zur Steuerung der Authentifizierung
- **Fix für Tool-Ausführung:** `enable_tools: true` aktiviert Claude-Code-Tools nun ordnungsgemäß

**Upgrade von v1.x?**
1. Neuesten Code abrufen: `git pull origin main`
2. Abhängigkeiten aktualisieren: `poetry install`
3. Server neu starten – fertig!

**Migrationsressourcen:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) – Detaillierter Migrationsstatus für v2.0.0
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) – Umfassende Migrationsstrategie und technische Details

## Status

🎉 **Produktionsbereit** – Alle Kernfunktionen funktionieren und sind getestet:
- ✅ Chat-Completions-Endpunkt mit dem **offiziellen Claude Agent SDK v0.1.36**
- ✅ **Anthropic Messages API** (`/v1/messages`) für native Kompatibilität
- ✅ Streaming- und Non-Streaming-Antworten
- ✅ Volle Kompatibilität mit dem OpenAI SDK
- ✅ **Interaktive Landingpage** mit API-Explorer
- ✅ **Multi-Provider-Authentifizierung** (API-Schlüssel, Bedrock, Vertex AI, CLI-Auth)
- ✅ **Unterstützung für System-Prompts** über SDK-Optionen
- ✅ Modellauswahl mit Validierung
- ✅ **Standardmäßig schnell** – Tools für OpenAI-Kompatibilität deaktiviert (5–10x schneller)
- ✅ Optionale Tool-Nutzung (Read, Write, Bash usw.) bei expliziter Aktivierung
- ✅ **Echtzeit-Kosten- und Token-Tracking** aus dem SDK
- ✅ **Sitzungskontinuität** mit Gesprächsverlauf über mehrere Anfragen hinweg
- ✅ **Endpunkte zur Sitzungsverwaltung** für vollständige Sitzungskontrolle
- ✅ Endpunkte für Health, Auth-Status und Modelle
- ✅ **Entwicklungsmodus** mit Auto-Reload

## Funktionen

### 🔥 **Kern-API-Kompatibilität**
- OpenAI-kompatibler Endpunkt `/v1/chat/completions`
- Anthropic-kompatibler Endpunkt `/v1/messages`
- Unterstützung für Streaming- und Non-Streaming-Antworten
- Kompatibel mit dem OpenAI Python SDK und allen OpenAI-Client-Bibliotheken
- Automatische Modellvalidierung und -auswahl

### 🛠 **Integration des Claude Agent SDK**
- **Offizielle Integration des Claude Agent SDK** (v0.1.18) 🆕
- **Echtzeit-Kosten-Tracking** – tatsächliche Kosten aus SDK-Metadaten
- **Präzise Token-Zählung** – Eingabe-/Ausgabe-Tokens aus dem SDK
- **Sitzungsverwaltung** – saubere Sitzungs-IDs und Kontinuität
- **Verbesserte Fehlerbehandlung** mit detaillierter Authentifizierungsdiagnose
- **Moderne SDK-Funktionen** – Neueste Fähigkeiten und Verbesserungen

### 🔐 **Multi-Provider-Authentifizierung**
- **Automatische Erkennung** der Authentifizierungsmethode
- **Claude CLI Auth** – funktioniert mit bestehendem `claude auth`-Setup
- **Direkter API-Schlüssel** – Umgebungsvariable `ANTHROPIC_API_KEY`
- **AWS Bedrock** – Unternehmensauthentifizierung mit AWS-Anmeldedaten
- **Google Vertex AI** – Unterstützung für GCP-Authentifizierung

### ⚡ **Erweiterte Funktionen**
- **Unterstützung für System-Prompts** über SDK-Optionen
- **Optionale Tool-Nutzung** – Claude-Code-Tools (Read, Write, Bash usw.) bei Bedarf aktivieren
- **Schneller Standardmodus** – Tools standardmäßig für OpenAI-API-Kompatibilität deaktiviert
- **Entwicklungsmodus** mit Auto-Reload (`uvicorn --reload`)
- **Interaktiver API-Schlüssel-Schutz** – Optionale Sicherheit mit automatisch generierten Tokens
- **Umfassendes Logging** und Debugging-Funktionen

### 🌐 **Interaktive Landingpage**
- **API-Explorer** unter der Root-URL (`http://localhost:8000/`)
- **Live-Endpunkttests** – Aufklappbare Akkordeons rufen Echtzeitdaten ab
- **Hell-/Dunkel-Theme-Umschalter** – Speichert die Präferenz in localStorage
- **In die Zwischenablage kopieren** – Ein-Klick-Kopie für Schnellstart-Befehle
- **Versions-Badge** und GitHub-Link

## Schnellstart

Starten Sie in weniger als 2 Minuten:

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **Das war's!** Ihre OpenAI-kompatible Claude-Code-API läuft unter `http://localhost:8000`

## Voraussetzungen

1. **Python 3.10+**: Erforderlich für den Server (unterstützt Python 3.10, 3.11, 3.12, 3.13)

2. **Poetry**: Für die Abhängigkeitsverwaltung
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **Authentifizierung**: Wählen Sie eine Methode:
   - **Option A**: Umgebungsvariable setzen (empfohlen)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **Option B**: Über CLI authentifizieren
     ```bash
     claude auth login
     ```
   - **Option C**: AWS Bedrock oder Google Vertex AI verwenden (siehe Abschnitt Konfiguration)

> **Hinweis:** Die Claude Code CLI ist im SDK gebündelt (v0.1.36+). Keine separate Node.js- oder npm-Installation erforderlich!

## Installation

1. Klonen Sie das Repository:
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Installieren Sie die Abhängigkeiten mit Poetry:
   ```bash
   poetry install
   ```

   Dadurch wird eine virtuelle Umgebung erstellt und alle Abhängigkeiten werden installiert.

3. Konfigurieren Sie die Umgebung:
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## Konfiguration

Bearbeiten Sie die Datei `.env`:

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **Konfiguration des Arbeitsverzeichnisses**

Standardmäßig läuft Claude Code in einem **isolierten temporären Verzeichnis**, um zu verhindern, dass es auf den Quellcode des Wrappers zugreift. Dies erhöht die Sicherheit, da Claude Code nur auf den von Ihnen vorgesehenen Arbeitsbereich zugreifen kann.

**Konfigurationsoptionen:**

1. **Standard (Empfohlen)**: Erstellt automatisch einen temporären isolierten Arbeitsbereich
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **Benutzerdefiniertes Verzeichnis**: Legen Sie ein bestimmtes Arbeitsverzeichnis fest
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **Über .env-Datei**: Fügen Sie es Ihrer `.env`-Datei hinzu
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**Wichtige Hinweise:**
- Das temporäre Verzeichnis wird automatisch bereinigt, wenn der Server stoppt
- Dies verhindert, dass Claude Code versehentlich seinen eigenen Wrapper-Code verändert
- Plattformübergreifend kompatibel (Windows, macOS, Linux)

### 🔐 **API-Sicherheitskonfiguration**

Der Server unterstützt **interaktiven API-Schlüssel-Schutz** für sicheren Fernzugriff:

1. **Kein API-Schlüssel gesetzt**: Der Server fragt beim Start „Enable API key protection? (y/N)“
   - **No** wählen (Standard): Der Server läuft ohne Authentifizierung
   - **Yes** wählen: Der Server generiert einen sicheren API-Schlüssel und zeigt ihn an

2. **Umgebungs-API-Schlüssel gesetzt**: Verwendet den konfigurierten `API_KEY` ohne Nachfrage

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**Ideal für:**
- 🏠 **Lokale Entwicklung** – Keine Authentifizierung nötig
- 🌐 **Fernzugriff** – Mit generierten Tokens absichern
- 🔒 **VPN/Tailscale** – Zusätzliche Sicherheitsebene für Remote-Endpunkte

### 🛡️ **Ratenbegrenzung (Rate Limiting)**

Integrierte Ratenbegrenzung schützt vor Missbrauch und sorgt für faire Nutzung:

- **Chat Completions** (`/v1/chat/completions`): 10 Anfragen/Minute
- **Debug-Anfragen** (`/v1/debug/request`): 2 Anfragen/Minute
- **Auth-Status** (`/v1/auth/status`): 10 Anfragen/Minute
- **Health-Check** (`/health`): 30 Anfragen/Minute

Ratenlimits werden pro IP-Adresse mit einem Fixed-Window-Algorithmus angewendet. Bei Überschreitung gibt die API HTTP 429 mit einer strukturierten Fehlerantwort zurück:

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

Konfigurieren Sie die Ratenbegrenzung über Umgebungsvariablen:

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## Server starten

1. Überprüfen Sie, ob Claude Code installiert ist und funktioniert:
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. Starten Sie den Server:

   **Entwicklungsmodus (empfohlen – lädt bei Änderungen automatisch neu):**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **Produktionsmodus:**
   ```bash
   poetry run python main.py
   ```

   **Port-Optionen für den Produktionsmodus:**
   - Standard: Verwendet Port 8000 (oder `PORT` aus `.env`)
   - Wenn der Port belegt ist, wird automatisch der nächste freie Port gesucht
   - Benutzerdefinierten Port angeben: `poetry run python main.py 9000`
   - In der Umgebung setzen: `PORT=9000 poetry run python main.py`

## Docker

Erstellen Sie den Wrapper und führen Sie ihn in einem Docker-Container aus.

### Build

```bash
docker build -t claude-wrapper:latest .
```

### Ausführen

**Produktion:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**Mit benutzerdefiniertem Arbeitsbereich:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**Entwicklung (Hot Reload):**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

Starten: `docker-compose up -d` | Stoppen: `docker-compose down`

### Umgebungsvariablen

| Variable | Beschreibung | Standard |
|----------|-------------|---------|
| `PORT` | Server-Port | `8000` |
| `MAX_TIMEOUT` | Anfrage-Timeout (Sekunden) | `300` |
| `CLAUDE_CWD` | Arbeitsverzeichnis | temp dir |
| `CLAUDE_AUTH_METHOD` | Auth-Methode: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | Direkter API-Schlüssel | - |
| `API_KEYS` | Kommagetrennte Client-API-Schlüssel | - |

### Verwaltung

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### Testen

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## Anwendungsbeispiele

### Mit curl

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### Mit dem OpenAI Python SDK

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## Unterstützte Modelle

Alle Claude-Modelle bis Februar 2026 werden unterstützt:

### Claude 4.6 (Neueste – Februar 2026)
- **`claude-sonnet-4-6`** ⭐ Bestes Preis-Leistungs-Verhältnis – Schnell + intelligent, agentische Suche, 3 $/15 $ pro 1 Mio. Tokens
- **`claude-opus-4-6`** 🎯 Höchste Intelligenz – 200K/1M Kontext, 128K Ausgabe, adaptives Denken

### Claude 4.5-Familie (Herbst 2025)
- **`claude-sonnet-4-5-20250929`** – Starkes Coding-Modell, schnell
- **`claude-haiku-4-5-20251001`** ⚡ Am schnellsten – Nahezu Frontier-Intelligenz zu niedrigsten Kosten

### Ältere Modelle
- `claude-opus-4-5-20251101` – Opus 4.5 (Nov. 2025)
- `claude-opus-4-1-20250805` – Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` – Ursprüngliche 4.0-Familie

**Hinweis:** Der Parameter `model` wird über die Modellauswahl des SDK an Claude Code übergeben.

## Sitzungskontinuität 🆕

Der Wrapper unterstützt jetzt **Sitzungskontinuität**, sodass Sie den Gesprächskontext über mehrere Anfragen hinweg beibehalten können. Dies ist eine leistungsstarke Funktion, die über die Standard-OpenAI-API hinausgeht.

### Funktionsweise

- **Zustandsloser Modus** (Standard): Jede Anfrage ist unabhängig, genau wie bei der Standard-OpenAI-API
- **Sitzungsmodus**: Geben Sie eine `session_id` an, um den Gesprächsverlauf über Anfragen hinweg beizubehalten

### Sitzungen mit dem OpenAI SDK verwenden

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### Sitzungen mit curl verwenden

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### Sitzungsverwaltung

Der Wrapper stellt Endpunkte zur Verwaltung aktiver Sitzungen bereit:

- `GET /v1/sessions` – Alle aktiven Sitzungen auflisten
- `GET /v1/sessions/{session_id}` – Sitzungsdetails abrufen
- `DELETE /v1/sessions/{session_id}` – Eine Sitzung löschen
- `GET /v1/sessions/stats` – Sitzungsstatistiken abrufen

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### Sitzungsfunktionen

- **Automatischer Ablauf**: Sitzungen laufen nach 1 Stunde Inaktivität ab
- **Streaming-Unterstützung**: Sitzungskontinuität funktioniert sowohl bei Streaming- als auch bei Non-Streaming-Anfragen
- **Speicherpersistenz**: Der vollständige Gesprächsverlauf bleibt innerhalb der Sitzung erhalten
- **Effiziente Speicherung**: Nur aktive Sitzungen werden im Arbeitsspeicher gehalten

### Beispiele

Siehe `examples/session_continuity.py` für umfassende Python-Beispiele und `examples/session_curl_example.sh` für curl-Beispiele.

## API-Endpunkte

### Kernendpunkte
- `GET /` – Interaktive Landingpage mit API-Explorer
- `POST /v1/chat/completions` – OpenAI-kompatible Chat-Completions (unterstützt `session_id`)
- `POST /v1/messages` – Anthropic-kompatibler Messages-Endpunkt
- `GET /v1/models` – Verfügbare Modelle auflisten
- `GET /v1/auth/status` – Authentifizierungsstatus und Konfiguration prüfen
- `GET /version` – API-Version abrufen
- `GET /health` – Health-Check-Endpunkt

### Endpunkte zur Sitzungsverwaltung 🆕
- `GET /v1/sessions` – Alle aktiven Sitzungen auflisten
- `GET /v1/sessions/{session_id}` – Detaillierte Sitzungsinformationen abrufen
- `DELETE /v1/sessions/{session_id}` – Eine bestimmte Sitzung löschen
- `GET /v1/sessions/stats` – Statistiken des Sitzungsmanagers abrufen

## Einschränkungen & Roadmap

### 🚫 **Aktuelle Einschränkungen**
- **Bilder in Nachrichten** werden in Textplatzhalter umgewandelt
- **Function Calling** wird nicht unterstützt (Tools arbeiten automatisch basierend auf Prompts)
- **OpenAI-Parameter** noch nicht zugeordnet: `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **Mehrfachantworten** (`n > 1`) werden nicht unterstützt

### 🛣 **Geplante Erweiterungen** 
- [ ] **Tool-Konfiguration** – Endpunkte für erlaubte/nicht erlaubte Tools  
- [ ] **Zuordnung von OpenAI-Parametern** – Unterstützung für `temperature`, `top_p`, `max_tokens`
- [ ] **Verbessertes Streaming** – Bessere Chunk-Verarbeitung
- [ ] **MCP-Integration** – Unterstützung für Model-Context-Protocol-Server

### ✅ **Neueste Verbesserungen (v2.2.0)**
- **Interaktive Landingpage**: API-Explorer mit Live-Endpunkttests
- **Anthropic Messages API**: Nativer Endpunkt `/v1/messages`
- **Explizite Authentifizierungsauswahl**: Umgebungsvariable `CLAUDE_AUTH_METHOD`
- **Fix für Tool-Ausführung**: `enable_tools: true` funktioniert jetzt ordnungsgemäß

### ✅ **Funktionen von v2.0.0 - v2.1.0**
- Claude Agent SDK v0.1.36 mit gebündelter CLI
- Multi-Provider-Auth (CLI, API-Schlüssel, Bedrock, Vertex AI)
- Sitzungskontinuität und -verwaltung
- Echtzeit-Kosten- und Token-Tracking
- Unterstützung für System-Prompts

## Fehlerbehebung

1. **Claude CLI nicht gefunden**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **Authentifizierungsfehler**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **Timeout-Fehler**:
   - Erhöhen Sie `MAX_TIMEOUT` in `.env`
   - Hinweis: Claude Code kann bei komplexen Anfragen etwas Zeit benötigen

## Tests

### 🧪 **Schnelltest-Suite**
Testen Sie alle Endpunkte mit einem einfachen Skript:
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **Basis-Test-Suite**
Führen Sie die umfassende Test-Suite aus:
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

Die Test-Suite erkennt automatisch, ob der API-Schlüssel-Schutz aktiviert ist, und gibt hilfreiche Hinweise zur Bereitstellung der erforderlichen Authentifizierung.

### 🔍 **Authentifizierungstest**
Authentifizierungsstatus prüfen:
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **Entwicklungswerkzeuge**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **Erwartete Ergebnisse**
Alle Tests sollten Folgendes anzeigen:
- **4/4 Endpunkt-Tests bestanden**
- **4/4 Basis-Tests bestanden** 
- **Authentifizierungsmethode erkannt** (claude_cli, anthropic, bedrock oder vertex)
- **Echtes Kosten-Tracking** (z. B. $0.001–0.005 pro Testaufruf)
- **Präzise Token-Zahlen** aus den SDK-Metadaten

## Einhaltung der Nutzungsbedingungen

Dieser Wrapper ist so konzipiert, dass er mit den [Nutzungsbedingungen von Anthropic](https://www.anthropic.com/legal) konform ist.

### Anforderungen an Benutzer

> **Wichtig:** Sie müssen über ein eigenes gültiges Claude-Abonnement oder einen eigenen API-Zugang verfügen, um diesen Wrapper zu verwenden.

- **Claude Pro- oder Max-Abonnement** – Für die CLI-Authentifizierung (`claude auth login`)
- **Anthropic API-Schlüssel** – Verfügbar unter [platform.claude.com](https://platform.claude.com)
- **AWS Bedrock oder Google Vertex AI** – Für Unternehmens-Cloud-Authentifizierung

Dieser Wrapper stellt keinen eigenen Claude-Zugang bereit – er bietet eine OpenAI-kompatible Schnittstelle zu Claude-Diensten, auf die Sie bereits Zugriff haben.

### Funktionsweise dieses Wrappers

- **Verwendet das offizielle Claude Agent SDK** – Dasselbe SDK, das Anthropic für Entwickler bereitstellt
- **Jeder Benutzer authentifiziert sich individuell** – Keine gemeinsame Nutzung oder Bündelung von Anmeldedaten
- **Nur Formatübersetzung** – Wandelt Anfragen im OpenAI-Format in Claude-SDK-Aufrufe um
- **Kein Weiterverkauf** – Benutzer greifen über ihre eigenen Abonnements/API-Schlüssel auf Claude zu

### Private vs. kommerzielle Nutzung

| Anwendungsfall | Empfohlene Authentifizierung | Hinweise |
|----------|---------------------------|-------|
| Private Projekte | CLI-Auth (Pro/Max) oder API-Schlüssel | In moderatem Umfang zulässig |
| Geschäftlich/Kommerziell | API-Schlüssel, Bedrock oder Vertex AI | Nutzen Sie [platform.claude.com](https://platform.claude.com) |
| Anwendungen mit hohem Volumen | Bedrock oder Vertex AI | Unternehmensauthentifizierung empfohlen |

**Hinweis zu Verbraucherplänen:** Claude Pro- und Max-Abonnements sind in erster Linie für die individuelle, interaktive Nutzung konzipiert. Die Nutzung über Wrapper oder automatisierte Implementierungen ist für private Projekte in moderatem Umfang akzeptabel. Für geschäftliche Zwecke oder Anwendungen mit starkem Wachstum sind die kommerziellen API-Angebote von Anthropic unter [platform.claude.com](https://platform.claude.com) besser geeignet.

### Authentifizierungsmethoden

| Methode | Bedingungen | Konformität |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | Ausdrücklich für programmatischen Zugriff erlaubt |
| AWS Bedrock | Commercial Terms | Ausdrücklich für programmatischen Zugriff erlaubt |
| Google Vertex AI | Commercial Terms | Ausdrücklich für programmatischen Zugriff erlaubt |
| CLI Auth (Pro/Max) | Consumer Terms | Verwendet das offizielle SDK mit offiziellen Authentifizierungsmethoden |

### Hinweis zur CLI-Authentifizierung

Die Verwendung von CLI Auth (`claude auth login`) mit diesem Wrapper ist funktional gleichwertig mit der direkten Nutzung von Claude Code – beide verwenden das Claude Agent SDK mit Ihrem persönlichen Abonnement. Anthropic stellt das SDK mit CLI-Auth-Unterstützung bereit, und dieser Wrapper bietet lediglich ein alternatives Schnittstellenformat.

### Was dieser Wrapper NICHT tut

- Teilt oder bündelt keine Anmeldedaten zwischen Benutzern
- Enthält oder legt keine API-Schlüssel oder Anmeldedaten offen
- Verkauft keinen API-Zugang weiter
- Trainiert keine konkurrierenden KI-Modelle
- Scrapt oder sammelt keine Daten
- Umgeht keine Authentifizierung oder Ratenbegrenzungen

### Pflichten der Benutzer

Durch die Nutzung dieses Wrappers erklären Sie sich einverstanden:
- Die [Nutzungsbedingungen von Anthropic](https://www.anthropic.com/legal/consumer-terms) einzuhalten
- Die [Nutzungsrichtlinie von Anthropic](https://www.anthropic.com/legal/aup) einzuhalten
- Ihr eigenes gültiges Claude-Abonnement oder Ihren eigenen API-Zugang zu verwenden
- Ihre Anmeldedaten nicht mit anderen zu teilen
- Für geschäftliche Anwendungen den kommerziellen API-Zugang zu nutzen

### Haftungsausschluss

Dies ist ein unabhängiges Open-Source-Projekt, das weder mit Anthropic verbunden ist noch von Anthropic unterstützt wird. Benutzer sind selbst dafür verantwortlich sicherzustellen, dass ihre Nutzung den Bedingungen von Anthropic entspricht. Anthropic behält sich das Recht vor, seine Nutzungsbedingungen jederzeit zu ändern.

Verwenden Sie im Zweifelsfall die Authentifizierung über `ANTHROPIC_API_KEY`, die gemäß den Commercial Terms ausdrücklich für den programmatischen Zugriff erlaubt ist.

Die offiziellen Bedingungen von Anthropic finden Sie hier:
- [Nutzungsrichtlinie (Usage Policy)](https://www.anthropic.com/legal/aup)
- [Verbraucherbedingungen (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [Kommerzielle Bedingungen (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## Lizenz

MIT-Lizenz

## Mitwirken

Beiträge sind willkommen! Bitte eröffnen Sie ein Issue oder reichen Sie einen Pull Request ein.
