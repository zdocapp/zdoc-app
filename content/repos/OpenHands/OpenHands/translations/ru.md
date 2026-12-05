<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>Самостоятельно размещаемый центр управления для разработчиков с coding-агентами и автоматизациями.</strong>
  </p>
  <p align="center">
    Запускайте OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode или любого ACP-совместимого агента на локальных, удалённых и облачных бэкендах.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">Быстрый старт</a> |
  <a href="./docs/README.md">Документация</a> |
  <a href="./docs/SELF_HOSTING.md">Самостоятельный хостинг</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">ACP-агенты</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">Автоматизации</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Предпросмотр автоматизаций Agent Canvas" width="100%">
</p>
<hr>

OpenHands Agent Canvas превращает ваших coding-агентов в самостоятельно размещаемую, постоянно работающую инженерную команду. Это центр управления для разработчиков, позволяющий запускать диалоги и автоматизировать повседневные задачи — например, формировать отчёты с публикацией в Slack или автоматически разбивать GitHub-issue на задачи.

По умолчанию система работает локально на вашей машине, но может подключаться к нескольким «агентным бэкендам», например к агентам в Docker-контейнерах, на виртуальных машинах или внутри инфраструктуры вашей компании. При желании агентов можно запускать в OpenHands Cloud или инфраструктуре OpenHands Enterprise.

Agent Canvas из коробки запускает open-source агент OpenHands, но также поддерживает сторонних агентов, таких как Claude Code, Codex, Gemini CLI, Pi и OpenCode.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**Развёртывайте как удобно**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)             | Запускайте агентов локально, в Docker, на ВМ или везде, где можно развернуть бэкенд Agent Server                                         |
| [**Переключайтесь между бэкендами**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)               | Переключайтесь между локальными, удалёнными и облачными агентами без потери контекста                                                    |
| [**Создавайте автоматизации**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)         | Создавайте автоматизации и рабочие процессы с интеграцией Slack, GitHub, Linear и др. — по расписанию или по вебхукам                    |
| [**Интегрируйтесь со своими инструментами**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations) | Подключайте автоматизации к сторонним сервисам вроде Slack, GitHub, Notion и другим для автоматизации процессов                    |
| [**Используйте свою модель**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)         | Работает с любой LLM                                                                                                                     |
| [**Работает с любым агентом**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                   | Поддерживает OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode и любого агента с Agent-Client Protocol (ACP).                          |

Если у вас есть вопросы или отзывы, откройте GitHub-issue или присоединяйтесь к [каналу #proj-agent-canvas в Slack](https://openhands.dev/joinslack).

## Быстрый старт

Вы можете установить OpenHands для запуска агентов на любой машине: на ноутбуке, на выделенном компьютере вроде Mac Mini или на облачном сервере.

Наиболее мощный способ запуска OpenHands — на сервере в облаке. Так агенты продолжат работать даже при закрытом ноутбуке, и их проще запускать через сторонние сервисы вроде Slack, GitHub и Datadog. Подробности, особенно по усилению безопасности, см. в [SELF_HOSTING.md](docs/SELF_HOSTING.md).

Примечательно, что бэкенд можно запускать в _нескольких разных окружениях_ и переключаться между ними из одного фронтенда Agent Canvas. Например, можно использовать общий с командой Agent Server для код-ревью и обновления зависимостей, а личных агентов запускать на своём ноутбуке.

### Вариант 1: Без песочницы

> [!WARNING]
> При этом agent-server запускается напрямую на вашей машине — агент получит полный доступ к файловой системе!

**Требования**: [Node.js](https://nodejs.org/) 24 или выше, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

Команда `agent-canvas` по умолчанию запускает весь локальный стек. При необходимости компоненты можно запускать по отдельности:

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

Когда в сводке запуска появится `Main UI: http://localhost:8000/`, откройте [http://localhost:8000](http://localhost:8000).

### Вариант 2: С песочницей Docker

Установите Docker Desktop на macOS/Windows или Docker Engine/Docker Desktop на Linux.
Пользователи Windows могут воспользоваться [быстрым стартом для PowerShell](./README.windows.md).

Приведённые ниже шаги предназначены для macOS и Linux. Именованный том Docker хранит настройки, секреты и диалоги; проекты монтируются в `/projects`.

**1. Подготовьте рабочую директорию**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

В **Linux Docker Engine** пользователь с uid 10001 внутри контейнера должен иметь права на чтение и запись рабочей директории и её файлов. Предоставьте доступ через владельца или ACL в соответствии с вашей системой. Для выделенной рабочей директории, которую допустимо открыть всем локальным пользователям, можно также выполнить:

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

Эти команды открывают доступ к рабочей директории всем пользователям хоста. Храните её отдельно от `~/.openhands` и других конфиденциальных данных. Docker Desktop на macOS/Windows сам управляет правами bind-mount, поэтому там эти команды обычно не требуются.

**2. Запустите Agent Canvas**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

Откройте [http://localhost:8000/canvas](http://localhost:8000/canvas). Повторно используйте `openhands-state`, чтобы сохранять состояние при удалении контейнера. Новый том не содержит существующих данных из `~/.openhands`; просмотреть или сделать резервную копию можно через `docker volume inspect openhands-state`.

<details>
<summary>Решение проблем с правами в Linux и существующим состоянием</summary>

Если при запуске возникает `Permission denied`, проверьте права доступа к пути, указанному в ошибке. На хостах с SELinux проверьте, требуется ли для bind-mount метка `:z` или `:Z`. Если вы монтируете существующий каталог `~/.openhands` вместо именованного тома, uid 10001 должен иметь доступ к его каталогам, файлам ключей и базе данных автоматизаций. Выдайте права через владельца или ACL, сохраняя приватность ключей. Открытие записи в каталоги состояния для всех пользователей позволит другому локальному пользователю подменить ключ сессии — не используйте там рекурсивные права на запись для всех.

Не переопределяйте пользователя контейнера по умолчанию: это может сделать каталог конфигурации браузера недоступным. Если пользователь всё же переопределён, задайте доступный для записи `XDG_CONFIG_HOME` и убедитесь, что точки монтирования состояния и рабочей директории доступны.

</details>

> [!NOTE]
> Entrypoint завершает контейнер с кодом выхода 1, если Agent Server не отвечает на проверку `/alive` около 30 секунд, поэтому сбой или зависание сразу становятся заметны, вместо того чтобы контейнер отдавал 502 на каждый запрос.
> Для автоматического восстановления требуется политика перезапуска: используйте `--restart unless-stopped` вместо `--rm` или `restart: unless-stopped` в Docker Compose.

Агент получит доступ ко всем проектам внутри `PROJECTS_PATH`.

Когда в логах контейнера появится `All services started`, OpenHands готов к работе. Откройте [http://localhost:8000/canvas](http://localhost:8000/canvas).

### Вариант 3: С несколькими песочницами Docker

Запускайте каждый новый диалог в отдельном Docker-контейнере со своим Agent Server и инструментами. Это удобно для параллельного запуска нескольких агентов. Canvas и внешний Agent Server работают на хосте и маршрутизируют запросы диалогов в контейнеры.

**Требования**: Node.js 24 или выше, `uv` и запущенный Docker Desktop (macOS) или Docker Engine/Desktop (Linux). Пользователь, запускающий Canvas, должен иметь право выполнять команды `docker`.

**macOS / Linux:**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Откройте [http://localhost:8000](http://localhost:8000) и начните новый диалог. Существующие локальные диалоги не конвертируются. Каждый контейнер монтирует рабочую директорию и сохранённое состояние своего диалога, поэтому файлы и история диалога сохраняются при пересоздании контейнера. Диалоги, использующие одну и ту же рабочую директорию хоста, продолжают делить эти файлы; выбирайте отдельные каталоги или worktree, чтобы избежать конфликтов правок.

Эта настройка изолирует выполнение диалогов, но не переносит весь Canvas или сервис автоматизаций в песочницу. Для Windows см. [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2).

### Вариант 4: Из исходного кода

> [!WARNING]
> При этом agent-server запускается напрямую на вашей машине — агент получит полный доступ к файловой системе!

**Требования**: [Node.js](https://nodejs.org/) 24 или выше, npm 11.12.1 (зафиксированная версия репозитория), `uv` (для запуска agent server через `uvx`)

Проверьте `npm --version` перед разрешением зависимостей. Семидневный фильтр возраста релизов (`npm install --min-release-age=7`) требует npm >=11.10; более старые версии его не применяют. Используйте `npm ci` для воспроизведения зафиксированного lockfile. Это требование к npm относится к разрешению зависимостей для контрибьюторов, а не к установке опубликованного пакета Canvas.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

Когда в сводке запуска появится `Main UI: http://localhost:8000/`, откройте [http://localhost:8000](http://localhost:8000).

---

### Дальнейшие шаги

1. Следуйте [руководству по первоначальной настройке](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup), чтобы выбрать агента, проверить бэкенд, настроить LLM и начать работу.
2. При необходимости [настройте дополнительные профили LLM](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles) или [добавьте другой бэкенд](https://docs.openhands.dev/openhands/usage/agent-canvas/backends), например удалённый Agent Server или OpenHands Cloud.

Локальные слушатели (`npx` / `npm run dev`) привязываются **только к loopback** (`127.0.0.1`), чтобы автоматически внедряемый ключ сессии не был доступен другим машинам в сети. Чтобы слушать на всех интерфейсах, передайте `--host 0.0.0.0` (или задайте `OH_BIND_HOST`); при этом ключ сессии **не** внедряется, и интерфейс использует тот же экран ввода API-ключа, что и `--public`. Loopback-слушатель отвечает только на loopback-имена `Host` и `Origin` (защита от DNS-rebinding); для доступа через ngrok или обратный прокси с публичным именем хоста укажите это имя в `OH_ALLOWED_HOSTS` (через запятую, например `OH_ALLOWED_HOSTS=abc.ngrok.app`).

Docker слушает на всех интерфейсах контейнера для работы проброса портов, но по умолчанию не внедряет ключ сессии в HTML. В быстром старте выше внедрение явно включено при публикации порта хоста только на `127.0.0.1`. Если вы публикуете Docker в локальной сети или на публичном интерфейсе, уберите `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` и введите API-ключ в интерфейсе. Задайте надёжное значение `LOCAL_BACKEND_API_KEY` или получите сгенерированное значение командой `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'`. Для установок, доступных из интернета, следуйте [руководству по самостоятельному хостингу](./docs/SELF_HOSTING.md).

# Архитектура

Agent Canvas работает на базе [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server) — REST API для запуска нескольких агентов на одной машине. Каждый Agent Server работает на одном хосте/порту; Agent Canvas может подключаться к нескольким Agent Server и легко переключаться между ними.

Agent Server можно запустить где угодно:

- Напрямую на ноутбуке (будьте осторожны!)
- На выделенной машине вроде Mac Mini
- На виртуальной машине в облаке
- Внутри OpenHands Cloud (наше коммерческое решение)

Agent Server часто используется вместе с [Automation Server](https://github.com/OpenHands/automation), который позволяет запускать агентов по расписанию или в ответ на события.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### Границы репозиториев

Agent Canvas входит в многорепозиторную систему OpenHands. Изменения следует вносить в репозиторий, отвечающий за соответствующую функциональность:

| Репозиторий                                                                       | Зона ответственности                                                                                      |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Фронтенд Agent Canvas, пользовательский центр управления, выбор бэкенда и оркестрация локального стека.   |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | Python SDK, Agent Server, агенты, инструменты, диалоги, рабочие директории, события и канонический API сервера. |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Совместимый с браузером TypeScript-клиент для API Agent Server.                                           |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | Определения автоматизаций, расписание, вебхуки, история запусков и диспетчеризация.                       |

API Agent Server реализуется в SDK и используется Agent Canvas через TypeScript-клиент. Сервис автоматизаций определяет, когда запускать работу, и отправляет диалоги в Agent Server/SDK, который определяет, что именно выполнять. См. [`AGENTS.md`](./AGENTS.md) для границ ответственности контрибьюторов и обязательного руководства по ревью кода.

## Дополнительная документация

- [Указатель документации](./docs/README.md)
- [Обзор архитектуры](./docs/architecture.md)
- [Руководство по разработке](./docs/DEVELOPMENT.md), включая [встраивание компонентов Canvas в хост-приложение](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) (подключите `@openhands/agent-canvas/styles.css` один раз рядом с импортами компонентов)
- [Руководство по самостоятельному хостингу](./docs/SELF_HOSTING.md)
