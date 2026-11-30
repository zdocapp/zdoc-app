<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

OpenHands Software Agent SDK предоставляет Python, TypeScript и REST API для **создания агентов, работающих с кодом**.

Вы можете использовать OpenHands Software Agent SDK для:
* Разовых задач, таких как создание README для вашего репозитория
* Рутинных задач обслуживания, таких как обновление зависимостей
* Крупных задач с участием нескольких агентов, таких как рефакторинг и переписывание кода

Важно, что агенты могут использовать локальную машину в качестве рабочей области либо запускаться внутри эфемерных рабочих областей (например, в Docker или Kubernetes) с помощью Agent Server.

Вы даже можете использовать SDK для создания новых инструментов разработки: это движок, лежащий в основе [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) и [OpenHands Cloud](https://github.com/OpenHands/OpenHands).

Начните с [примеров](https://docs.openhands.dev/sdk/guides/hello-world) или [изучите документацию](https://docs.openhands.dev/sdk), чтобы узнать больше.

## Быстрый старт

Вот как выглядит разработка с использованием SDK:

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

Инструкции по установке и подробную настройку см. в [Руководстве по началу работы](https://docs.openhands.dev/sdk/getting-started).
Для локальной разработки из этого репозитория выполните `make build`, чтобы установить зависимости рабочей области и pre-commit хуки.

## Границы репозитория

Этот репозиторий содержит канонический Python SDK и реализацию Agent Server, а также совместимый с браузером [TypeScript-клиент](clients/typescript/). Он отвечает за агентов, инструменты, диалоги, рабочие области, события, REST/WebSocket API и типизированный клиентский доступ к этому API. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) использует TypeScript-клиент как Agent Canvas, в то время как [`OpenHands/automation`](https://github.com/OpenHands/automation) отвечает за планирование, вебхуки, историю запусков и диспетчеризацию. SDK/Agent Server выполняет диалоги, переданные из automation.

Обычный поток: SDK/Agent Server → OpenAPI-контракт → `clients/typescript` → Agent Canvas. Бэкенд-логика и эндпоинты относятся к пакетам Python SDK или Agent Server; браузерный клиентский доступ — к `clients/typescript`, UI — к Agent Canvas, а жизненный цикл автоматизации — к `automation`.

## Документация

Подробную документацию, руководства и справочник API см. по адресу:

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

Документация включает:
- [Руководство по началу работы](https://docs.openhands.dev/sdk/getting-started) — установка и настройка
- [Архитектура и основные концепции](https://docs.openhands.dev/sdk/arch/overview) — агенты, инструменты, рабочие области и многое другое
- [Руководства](https://docs.openhands.dev/sdk/guides/hello-world) — Hello World, пользовательские инструменты, MCP, навыки и многое другое
- [Справочник API Agent Server](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) — справочник REST API для удалённого сервера агентов

## Примеры

Каталог `examples/` содержит подробные примеры использования:

- **Автономный SDK** (`examples/01_standalone_sdk/`) — базовое использование агентов, пользовательские инструменты и основные рабочие процессы
- **Удалённый Agent Server** (`examples/02_remote_agent_server/`) — клиент-серверная архитектура и WebSocket-соединения
- **Рабочие процессы GitHub** (`examples/03_github_workflows/`) — интеграция CI/CD и автоматизированные рабочие процессы
- **Навыки и плагины** (`examples/05_skills_and_plugins/`) — примеры AgentSkills, плагинов и маркетплейса

## Навыки для современных пакетных инструментов

Если вы включите публичные навыки с помощью `AgentContext(load_public_skills=True)`, маркетплейс по умолчанию `OpenHands/extensions` включает, например, навыки для `uv` и `deno`.
Агенты могут автоматически получать актуальные рекомендации по управлению пакетами для репозиториев, использующих маркеры вроде `uv.lock`, `deno.json`, `deno.jsonc` или `deno.lock`.

Минимальный пример включения загрузки публичных навыков см. в `examples/01_standalone_sdk/03_activate_skill.py`.

## Участие в разработке

Настройку окружения разработки, тестирование и правила участия см. в [DEVELOPMENT.md](DEVELOPMENT.md).

## Сообщество

- [Присоединиться к Slack](https://openhands.dev/joinslack) — общение с сообществом OpenHands
- [Репозиторий GitHub](https://github.com/OpenHands/software-agent-sdk) — исходный код и задачи
- [Документация](https://docs.openhands.dev/sdk) — полная документация

## Цитирование

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### Спасибо нашим контрибьюторам

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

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
