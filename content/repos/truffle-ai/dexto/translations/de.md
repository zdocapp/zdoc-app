Dexto 2.0 CLI: Verwalten Sie Ihre Dexto Cloud-Agenten, Chats, Sandboxes und Sites und führen Sie KI-Agenten direkt im Terminal aus.

Node.js 20 oder neuer funktioniert; 22 wird empfohlen. Verwenden Sie npm. Einmalige Installation:

```sh
npm install -g dexto
```

Falls npm mit EACCES fehlschlägt, verwenden Sie kein sudo; nutzen Sie das [Installationsskript](https://www.dexto.ai/docs/cli/#install-script)
(installiert unter `~/.dexto`, ohne Admin-Rechte).

`dexto login --device` gibt einen Link und einen Code auf stderr aus und wartet dann auf die Bestätigung. Führen Sie den Befehl so aus,
dass Sie die Ausgabe während des Wartens lesen können, und geben Sie beides an die Person weiter.
Bestätigen Sie die Anmeldung nicht in deren Namen. Prüfen Sie das erste Kontoergebnis:

```sh
dexto whoami --json
```

Bei Erfolg wird Exit-Code 0 mit Ihrer Kontoidentität zurückgegeben. Abgemeldete Kontobefehle beenden sich mit Code 3 und
`needs_sign_in`; führen Sie auf einem Headless-Rechner `dexto login --device` aus und versuchen Sie es erneut. Installation und
`dexto --version` erfordern keine Anmeldung. Konto- und Workspace-Anfragen schon; Modellläufe benötigen außerdem ein
konfiguriertes Modell oder Guthaben. Diese Prüfung startet keinen Modelllauf.

Authentifizierungsreihenfolge: Jeder Befehl verwendet zuerst `--api-key`, dann `DEXTO_API_KEY` und schließlich die im Profil gespeicherte
`dexto login`-Anmeldung oder einen gespeicherten API-Schlüssel. Ein für einen Lauf gesetzter Schlüssel (einschließlich eines in einer `.env`-Datei)
hat daher Vorrang vor einer Anmeldung und wird über seine eigene Organisation abgerechnet. Heben Sie `DEXTO_API_KEY` auf, um die Anmeldung zu
verwenden; `dexto whoami` zeigt an, welche Methode verwendet wird.

Neue Benutzer, die sich mit Google oder GitHub registrieren, erhalten einmalig 5 $ Nutzungsguthaben pro verifizierter E-Mail-Adresse.

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>Ein offenes Agent-Harness für KI-Anwendungen – inklusive eines leistungsstarken Coding-Agenten.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## Was ist Dexto?

Dexto ist ein **Agent-Harness** – die Orchestrierungsschicht, die LLMs in zuverlässige, zustandsbehaftete Agenten verwandelt, die Aktionen ausführen, Kontext behalten und sich von Fehlern erholen können.

Man kann es sich wie ein Betriebssystem für KI-Agenten vorstellen:

| Komponente | Analogie | Rolle |
|-----------|---------|------|
| **LLM** | CPU | Rohe Rechenleistung |
| **Kontextfenster** | RAM | Arbeitsspeicher |
| **Dexto** | Betriebssystem | Orchestrierung, Zustand, Tools, Wiederherstellung |
| **Ihr Agent** | Anwendung | Domänenspezifische Logik und Clients |

### Warum Dexto?

- **Konfigurationsgesteuert**: Definieren Sie Agenten in YAML. Tauschen Sie Modelle und Tools aus, ohne Code anzufassen.
- **Alles inklusive**: Sitzungsverwaltung, Tool-Orchestrierung, Speicher, multimodale Unterstützung und Observability – sofort einsatzbereit.
- **Überall ausführbar**: Lokal, in der Cloud oder hybrid. CLI, Discord, Telegram oder eingebettet in Ihre App.

### Was Sie erstellen können

- **Coding-Agenten** – Code autonom erstellen, debuggen und refaktorieren
- **Autonome Agenten** – Planen, ausführen und an Benutzerziele anpassen
- **Digitale Begleiter** – Assistenten, die sich an Kontext erinnern und Bedürfnisse voraussehen
- **MCP-Clients & -Server** – Tools, Dateien und APIs über das Model Context Protocol verbinden
- **Multi-Agenten-Systeme** – Agenten, die zusammenarbeiten, delegieren und komplexe Aufgaben gemeinsam lösen

---

## Coding-Agent

Dexto wird mit einem **produktionsreifen Coding-Agenten** geliefert, den Sie sofort über die CLI verwenden können.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**Was er kann:**
- Neue Apps von Grund auf erstellen
- Code in Ihrer gesamten Codebasis lesen, schreiben und refaktorieren
- Shell-Befehle ausführen und Tests laufen lassen
- Spezialisierte Sub-Agenten für Erkundung und Planung starten
- Kontext über Sitzungen hinweg mit persistentem Speicher behalten
- Mit jedem von über 50 LLMs arbeiten (Modelle mitten in der Konversation wechseln)

**Sofort einsatzbereite Oberflächen:**
- **CLI** – Terminal-nativ mit `/commands`, Streaming-Ausgabe und Sitzungsverwaltung

Der Coding-Agent ist nur ein Beispiel dafür, was Sie bauen können. Erstellen Sie Ihre eigenen Agenten durch Definition einer YAML-Konfiguration – dieselbe Architektur, Ihre Domäne.

---

## Schnellstart

### Installieren

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

Upgrade, Deinstallation und Migrations-Fehlerbehebung finden Sie in der Dokumentation:
- Installationsanleitung: https://cli.dexto.ai/docs/getting-started/installation
- CLI-Befehlsreferenz: https://cli.dexto.ai/docs/guides/cli/overview

### Ausführen

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**Weitere Optionen:**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**In der interaktiven CLI** geben Sie `/` ein, um Befehle zu erkunden – Modelle wechseln, Sitzungen verwalten, Tools konfigurieren und mehr.

### Einstellungen verwalten

Wechseln Sie Modelle mit `/model` in der interaktiven CLI oder übergeben Sie `-m <model>`.

Logs werden unter `~/.dexto/logs/` gespeichert. Verwenden Sie `DEXTO_LOG_LEVEL=debug` für ausführliche Ausgaben.

---

## Kernfunktionen

### 50+ LLMs, sofortiges Umschalten

Wechseln Sie Modelle mitten im Gespräch – ohne Codeänderungen, ohne Neustarts.

| Anbieter | Modelle |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku (mit Extended Thinking) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **Lokal** | Ollama, GGUF via node-llama-cpp (Llama, Qwen, Mistral usw.) |
| **+ Gateways** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**Lokal ausführen für Datenschutz**: Lokale Modelle halten Daten auf Ihrem Rechner mit automatischer GPU-Erkennung (Metal, CUDA, Vulkan).

### MCP-Integration (30+ Tools)

Verbinden Sie sich mit Model-Context-Protocol-Servern – Puppeteer, Linear, ElevenLabs, Firecrawl, Sora und mehr.

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

Durchsuchen und fügen Sie Server über `/mcp`-Befehle in der CLI hinzu.

### Human-in-the-Loop-Kontrollen

Feingranulare Kontrolle darüber, was Ihr Agent tun darf:

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

Agenten merken sich pro Sitzung, welche Tools Sie genehmigt haben.

### Persistente Sitzungen & Speicher

Konversationen bleiben über Neustarts hinweg erhalten. Erstellen Sie Erinnerungen, die das Verhalten des Agenten prägen.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### Multi-Agenten-Systeme

Agenten können spezialisierte Sub-Agenten starten, um komplexe Teilaufgaben zu bearbeiten. Der Coding-Agent nutzt dies zum Delegieren der Codebasis-Erkundung:

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**Integrierte Sub-Agenten:**
- **explore-agent** – Schnelle, schreibgeschützte Codebasis-Erkundung

Jeder Agent in der [Agent Registry](#agent-registry) kann als Sub-Agent gestartet werden – einschließlich eigener Agenten, die Sie erstellen und registrieren.

Sub-Agenten laufen ephemer, räumen sich nach Abschluss automatisch auf und leiten Tool-Genehmigungen an den übergeordneten Agenten weiter – so sehen Benutzer einen einheitlichen Genehmigungsablauf.

---

## Ausführungsmodi

| Modus | Befehl | Anwendungsfall |
|------|---------|----------|
| **CLI** | `dexto` | Interaktiver Chat im Terminal |
| **Headless** | `dexto run "task"` | Einzelne Aufgabe; JSON bei Pipe-Ausgabe |

Plattform-Integrationen: [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

Erstellen Sie KI-Agenten programmgesteuert. Alles, was die CLI kann, kann auch Ihr Code.

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**Einen Server programmgesteuert starten:**

Starten Sie einen Dexto-Server programmgesteuert, um REST- und SSE-Streaming-APIs zur Interaktion mit Ihrem Agent-Backend und zu dessen Verwaltung bereitzustellen.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

Dadurch wird ein HTTP-Server mit vollständigen REST- und SSE-APIs gestartet, was die Integration mit Web-Frontends, Webhooks und anderen Diensten ermöglicht. Verfügbare Endpunkte finden Sie in der [REST-API-Dokumentation](https://cli.dexto.ai/api/rest/).

<details>
<summary><strong>Erweiterte SDK-Nutzung</strong></summary>

### Sitzungsverwaltung

Erstellen und verwalten Sie mehrere Konversationssitzungen mit persistentem Speicher.

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### LLM-Verwaltung

Wechseln Sie dynamisch zwischen Modellen und Anbietern.

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### MCP-Manager

Für eine erweiterte MCP-Serververwaltung verwenden Sie den MCPManager direkt.

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### Speicher & Persistenz

Konfigurieren Sie Speicher-Backends für die Produktion.

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**Unterstützte Backends:**
- **Cache**: Redis, In-Memory
- **Datenbank**: PostgreSQL, SQLite, In-Memory

Details finden Sie im [Leitfaden zur Speicherkonfiguration](https://cli.dexto.ai/docs/guides/configuring-dexto/storage).

</details>

---

## Agent Registry

Vorgefertigte Agenten für gängige Anwendungsfälle:

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**Verfügbar:** Coding, Podcast, Bildeditor, Video (Sora), Datenbank, GitHub, Triage (Multi-Agent) und mehr.

Siehe das vollständige [Agent Registry](https://cli.dexto.ai/docs/guides/agent-registry).

---

## Agenten-Konfiguration

Dexto behandelt jede Konfiguration als eigenen Agenten, sodass Sie Kombinationen aus LLMs, Servern, Speicheroptionen usw. je nach Bedarf definieren und für einfache Portabilität speichern können. Definieren Sie Agenten in versionskontrolliertem YAML. Ändern Sie die Datei, laden Sie neu und chatten Sie weiter – Zustand, Speicher und Tools werden automatisch aktualisiert.

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### LLM-Anbieter

Wechseln Sie sofort zwischen Anbietern – keine Codeänderungen erforderlich.

#### Integrierte Anbieter

| Anbieter | Modelle | Einrichtung |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | API-Schlüssel |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, Extended Thinking | API-Schlüssel |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | API-Schlüssel |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | API-Schlüssel |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | API-Schlüssel |
| **Cohere** | `command-r-plus`, `command-r` | API-Schlüssel |

#### Lokale Modelle (Datenschutz zuerst)

| Anbieter | Modelle | Einrichtung |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek usw. | Lokale Installation |
| **node-llama-cpp** | Jedes GGUF-Modell | Gebündelt (automatische GPU-Erkennung: Metal, CUDA, Vulkan) |

#### Cloud-Plattformen

| Anbieter | Modelle | Einrichtung |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | AWS-Zugangsdaten |
| **Google Vertex AI** | Gemini, Claude | GCP-Zugangsdaten |

#### Gateway-Anbieter

| Anbieter | Zugriff | Einrichtung |
|----------|--------|-------|
| **OpenRouter** | 100+ Modelle von mehreren Anbietern | API-Schlüssel |
| **LiteLLM** | Einheitliche API für jeden Anbieter | Selbst gehostet oder API-Schlüssel |
| **Glama** | Multi-Anbieter-Gateway | API-Schlüssel |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

Wechseln Sie innerhalb der interaktiven CLI (`/model`) ohne Konfigurationsänderungen.

Siehe den [Konfigurationsleitfaden](https://cli.dexto.ai/docs/category/agent-configuration-guide).

---

## Demos & Beispiele

| Bildeditor | MCP Store | Portierbare Agenten |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| Gesichtserkennung & Annotation mit OpenCV | MCPs durchsuchen und hinzufügen | Agenten in Cursor, Claude Code via MCP nutzen|

<details>
<summary><strong>Weitere Beispiele</strong></summary>

### Coding-Agent
Erstellen Sie Anwendungen aus natürlicher Sprache:
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### Podcast-Agent
Erzeugen Sie Audioinhalte mit mehreren Sprechern:
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### Speichersystem
Persistenter Kontext, der das Verhalten prägt:
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### Dynamische Formulare
Agenten erzeugen Formulare für strukturierte Eingaben:
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### Browser-Automatisierung
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP Playground
Tools vor der Bereitstellung testen:
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>CLI-Referenz</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

Vollständige Referenz: `dexto --help`

</details>

---

## Dokumentation

- **[Schnellstart](https://cli.dexto.ai/docs/getting-started/intro/)** – In wenigen Minuten startklar
- **[Konfigurationsleitfaden](https://cli.dexto.ai/docs/category/guides/)** – Agenten, LLMs, Tools
- **[SDK-Referenz](https://cli.dexto.ai/api/sdk/dexto-agent)** – Programmatische Nutzung
- **[REST-API](https://cli.dexto.ai/api/rest/)** – HTTP-Endpunkte

---

## Telemetrie

Wir erfassen anonyme Nutzungsdaten (keine persönlichen/sensiblen Informationen), um Dexto zu verbessern. Dazu gehören:

- Verwendete Befehle
- Ausführungszeit der Befehle
- Auftretende Fehler
- Systeminformationen (OS, Node-Version)
- Verwendete LLM-Modelle

Zum Deaktivieren:

Setzen Sie die Umgebungsvariable `DEXTO_ANALYTICS_DISABLED=1`

---

## Mitwirken

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Community

Entwickelt von [Truffle AI](https://www.trytruffle.ai). Treten Sie [Discord](https://discord.gg/GFzWFAAZcm) für Support bei.

Wenn Sie Dexto nützlich finden, geben Sie uns bitte einen ⭐ auf GitHub – das hilft sehr!

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## Mitwirkende

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## Lizenz

Elastic License 2.0. Siehe [LICENSE](LICENSE).
