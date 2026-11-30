<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(Propulsé par <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a>)</h4>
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

Exécutez l'agent OpenHands dans votre terminal, votre IDE favori, vos pipelines CI, votre navigateur local ou dans des sandboxes OpenHands Cloud sécurisées.

## Statut du projet

> ⚠️ **Ce projet n'est plus activement maintenu.**

Nous recommandons d'utiliser [Agent Canvas](https://github.com/OpenHands/OpenHands) pour une expérience d'agent de programmation par IA entièrement open source, personnalisable et locale. Consultez la [documentation d'installation d'Agent Canvas](https://docs.openhands.dev/openhands/usage/agent-canvas/overview) pour commencer.


## Installation

### Avec uv (Recommandé)

Nécessite Python 3.12+ et [uv](https://docs.astral.sh/uv/) 0.11.6 ou plus récent.

```bash
uv tool install openhands --python 3.12
```

### Binaire exécutable

Installez le binaire autonome avec le script d'installation :

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## Utilisation

### Démarrage rapide
La première fois que vous exécutez la CLI, elle vous guidera pour configurer vos paramètres LLM :

```bash
openhands
```


### Configuration

OpenHands CLI stocke sa configuration sous `~/.openhands/` (créé lors de la première exécution) :

- `agent_settings.json` : paramètres persistants de l'agent (y compris la configuration du condenseur)
- `cli_config.json` : préférences CLI/TUI (par ex., critic activé)
- `mcp.json` : configuration des serveurs MCP

Par défaut, les variables d'environnement telles que `LLM_API_KEY`, `LLM_MODEL` et `LLM_BASE_URL` sont ignorées ; passez `--override-with-envs` pour les appliquer (non persisté).

### Modes d'exécution

| Mode | Commande | Idéal pour |
| --- | --- | --- |
| [Terminal (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | Développement interactif |
| [Intégration IDE](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDE (Toad, Zed, VSCode, JetBrains, etc.) |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI, scripts et automatisation |
| [Interface Web](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | TUI basée sur navigateur |
| [Serveur GUI](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [Interface Web complète](https://github.com/OpenHands/OpenHands)|

## Fonctionnalités

### [Serveurs MCP](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

Étendez les capacités d'OpenHands avec des serveurs [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) :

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

### [Modes de confirmation](https://docs.openhands.dev/openhands/usage/cli/command-reference)

Contrôlez la manière dont l'agent gère les actions :

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [Conversations dans le cloud](https://docs.openhands.dev/openhands/usage/cli/cloud)

Exécutez des tâches sur OpenHands Cloud. Authentifiez-vous d'abord auprès d'OpenHands Cloud pour récupérer vos paramètres :

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Mode Headless](https://docs.openhands.dev/openhands/usage/cli/headless)

Exécutez OpenHands sans interface interactive pour les pipelines CI/CD et l'automatisation :

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### Reprendre des conversations

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## Documentation

Pour une documentation complète, visitez https://docs.openhands.dev/openhands/usage/cli.

## Licence

Licence MIT – voir [LICENSE](LICENSE) pour plus de détails.

<hr>

### Merci à nos contributeurs

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### Approuvé par les ingénieurs de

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
