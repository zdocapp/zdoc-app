<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(Unterstützt durch <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a>)</h4>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/openhands/usage/cli/installation"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a> 
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=zh">中文</a>
</div>
</br>
<hr>

Führen Sie den OpenHands-Agenten in Ihrem Terminal, Ihrer bevorzugten IDE, in CI-Pipelines, im lokalen Browser oder in sicheren OpenHands Cloud-Sandboxes aus.

## Projektstatus

> ⚠️ **Dieses Projekt wird nicht mehr aktiv gepflegt.**

Wir empfehlen die Verwendung von [Agent Canvas](https://github.com/OpenHands/OpenHands) für ein vollständig quelloffenes, anpassbares und lokales KI-Coding-Agenten-Erlebnis. Siehe die [Agent Canvas-Installationsdokumentation](https://docs.openhands.dev/openhands/usage/agent-canvas/overview) für den Einstieg.


## Installation

### Mit uv (Empfohlen)

Erfordert Python 3.12+ und [uv](https://docs.astral.sh/uv/) 0.11.6 oder neuer.

```bash
uv tool install openhands --python 3.12
```

### Ausführbare Binärdatei

Installieren Sie die eigenständige Binärdatei mit dem Installationsskript:

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## Verwendung

### Schnellstart
Beim ersten Start der CLI führt sie Sie durch die Konfiguration Ihrer LLM-Einstellungen:

```bash
openhands
```


### Konfiguration

OpenHands CLI speichert die Konfiguration unter `~/.openhands/` (wird beim ersten Start erstellt):

- `agent_settings.json`: persistierte Agenten-Einstellungen (einschließlich Condenser-Konfiguration)
- `cli_config.json`: CLI-/TUI-Präferenzen (z. B. Critic aktiviert)
- `mcp.json`: MCP-Serverkonfiguration

Standardmäßig werden Umgebungsvariablen wie `LLM_API_KEY`, `LLM_MODEL` und `LLM_BASE_URL` ignoriert; übergeben Sie `--override-with-envs`, um sie anzuwenden (nicht persistiert).

### Ausführungsmodi

| Modus | Befehl | Am besten geeignet für |
| --- | --- | --- |
| [Terminal (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | Interaktive Entwicklung |
| [IDE-Integration](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDEs (Toad, Zed, VSCode, JetBrains usw.) |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI, Skripte und Automatisierung |
| [Web-Oberfläche](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | Browserbasierte TUI |
| [GUI-Server](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [Vollständige Web-GUI](https://github.com/OpenHands/OpenHands)|

## Funktionen

### [MCP-Server](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

Erweitern Sie die Fähigkeiten von OpenHands mit [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)-Servern:

```bash
# List configured servers
openhands mcp list

# Add a server
openhands mcp add tavily --transport stdio \
  npx -- -y mcp-remote "https://mcp.tavily.com/mcp/?tavilyApiKey=<your-api-key>"

# Enable/disable servers
openhands mcp enable <server-name>
openhands mcp disable <server-name>
```

### [Bestätigungsmodi](https://docs.openhands.dev/openhands/usage/cli/command-reference)

Steuern Sie, wie der Agent mit Aktionen umgeht:

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [Cloud-Konversationen](https://docs.openhands.dev/openhands/usage/cli/cloud)

Führen Sie Aufgaben in OpenHands Cloud aus. Authentifizieren Sie sich zunächst bei OpenHands Cloud, um Ihre Einstellungen abzurufen:

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Headless-Modus](https://docs.openhands.dev/openhands/usage/cli/headless)

Führen Sie OpenHands ohne interaktive Benutzeroberfläche für CI/CD-Pipelines und Automatisierung aus:

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### Konversationen fortsetzen

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## Dokumentation

Die vollständige Dokumentation finden Sie unter https://docs.openhands.dev/openhands/usage/cli.

## Lizenz

MIT-Lizenz – Details siehe [LICENSE](LICENSE).

<hr>

### Vielen Dank an unsere Mitwirkenden

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### Vertraut von Entwicklern bei

<div align="center">
  
  <br/><br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
    <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
    <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
    <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
    <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
    <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
    <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
    <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
    <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
    <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
    <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
  </picture>
</div>
