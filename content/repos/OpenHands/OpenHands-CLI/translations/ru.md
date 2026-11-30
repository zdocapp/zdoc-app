<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(На базе <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a>)</h4>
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

Запускайте агента OpenHands в терминале, любимой IDE, CI-конвейерах, локальном браузере или защищённых песочницах OpenHands Cloud.

## Статус проекта

> ⚠️ **Этот проект больше не поддерживается активно.**

Мы рекомендуем использовать [Agent Canvas](https://github.com/OpenHands/OpenHands) для полностью открытого, настраиваемого и локального опыта работы с ИИ-агентом для программирования. См. [документацию по установке Agent Canvas](https://docs.openhands.dev/openhands/usage/agent-canvas/overview), чтобы начать работу.


## Установка

### С помощью uv (рекомендуется)

Требуется Python 3.12+ и [uv](https://docs.astral.sh/uv/) 0.11.6 или новее.

```bash
uv tool install openhands --python 3.12
```

### Исполняемый бинарный файл

Установите автономный бинарный файл с помощью установочного скрипта:

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## Использование

### Быстрый старт
При первом запуске CLI проведёт вас через настройку параметров LLM:

```bash
openhands
```


### Конфигурация

OpenHands CLI хранит конфигурацию в `~/.openhands/` (создаётся при первом запуске):

- `agent_settings.json`: сохранённые настройки агента (включая конфигурацию конденсатора)
- `cli_config.json`: предпочтения CLI/TUI (например, включение critic)
- `mcp.json`: конфигурация серверов MCP

По умолчанию переменные окружения вроде `LLM_API_KEY`, `LLM_MODEL` и `LLM_BASE_URL` игнорируются; передайте `--override-with-envs`, чтобы применить их (не сохраняются).

### Режимы запуска

| Режим | Команда | Лучше всего подходит для |
| --- | --- | --- |
| [Терминал (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | Интерактивной разработки |
| [Интеграция с IDE](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDE (Toad, Zed, VSCode, JetBrains и др.) |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI, скриптов и автоматизации |
| [Веб-интерфейс](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | TUI в браузере |
| [GUI-сервер](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [Полноценного веб-GUI](https://github.com/OpenHands/OpenHands)|

## Возможности

### [Серверы MCP](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

Расширяйте возможности OpenHands с помощью серверов [Model Context Protocol (MCP)](https://modelcontextprotocol.io/):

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

### [Режимы подтверждения](https://docs.openhands.dev/openhands/usage/cli/command-reference)

Управляйте тем, как агент обрабатывает действия:

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [Облачные диалоги](https://docs.openhands.dev/openhands/usage/cli/cloud)

Запускайте задачи в OpenHands Cloud. Сначала авторизуйтесь в OpenHands Cloud, чтобы получить ваши настройки:

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Режим Headless](https://docs.openhands.dev/openhands/usage/cli/headless)

Запускайте OpenHands без интерактивного интерфейса для конвейеров CI/CD и автоматизации:

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### Возобновление диалогов

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## Документация

Полную документацию см. по адресу https://docs.openhands.dev/openhands/usage/cli.

## Лицензия

Лицензия MIT – подробности см. в [LICENSE](LICENSE).

<hr>

### Спасибо нашим контрибьюторам

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### Нам доверяют инженеры из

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
