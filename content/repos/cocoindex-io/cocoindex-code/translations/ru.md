<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">Семантический поиск по коду на основе AST</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code обеспечивает семантический поиск по вашей кодовой базе на основе AST, построенный на движке преобразования данных на Rust [CocoIndex](https://github.com/cocoindex-io/cocoindex). Используйте его из CLI или подключайте Claude, Codex, Cursor и других ИИ-агентов программирования через [Skill](#skill-recommended) или [MCP](#mcp-server).

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


Поставьте звезду [CocoIndex](https://github.com/cocoindex-io/cocoindex), если проект оказался полезным.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## Начало работы

### Установка

С помощью [pipx](https://pipx.pypa.io/stable/installation/):
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

С помощью [uv](https://docs.astral.sh/uv/getting-started/installation/):
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

Два варианта установки — они соответствуют одноимённым вариантам Docker-образа:
- `cocoindex-code[full]` — всё включено. Устанавливает `sentence-transformers`, чтобы локальные эмбеддинги (без API-ключа) работали из коробки. Интерактивный мастер `ccc init` по умолчанию выбирает [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs).
- `cocoindex-code` (slim) — только LiteLLM; требуется облачный провайдер эмбеддингов и API-ключ. Используйте, если вам не нужны зависимости для локальных эмбеддингов (~1 ГБ для torch + transformers).

Далее настройте [интеграцию с агентом программирования](#coding-agent-integration) — или перейдите к разделу [Ручное использование CLI](#manual-cli-usage), если предпочитаете прямой контроль.

## Интеграция с агентами программирования

Этот репозиторий представляет собой **единый маркетплейс плагинов** (`.claude-plugin/marketplace.json`), используемый как **Claude Code**, так и **Grok** — один и тот же идентификатор плагина `cocoindex-code`, тот же skill `ccc`. Grok при желании активирует встроенные хуки и MCP-сервер с флагом `--trust`; пользователи Claude Code могут установить тот же маркетплейс и полагаться только на skill либо загружать хуки/MCP из плагина по мере необходимости.

### Skill (рекомендуется)

Установите skill `ccc`, чтобы ваш агент программирования автоматически использовал семантический поиск при необходимости:

```bash
npx skills add cocoindex-io/cocoindex-code
```

Skill обучает агента выполнять инициализацию, индексацию и поиск, поэтому вам не нужно запускать `ccc init` или `ccc index` вручную. Агент поддерживает индекс в актуальном состоянии по мере вашей работы.

Агент использует семантический поиск автоматически, когда это полезно. Вы также можете подсказать ему явно — просто попросите поискать по кодовой базе, например *"find how user sessions are managed"*, или введите `/ccc`, чтобы вызвать skill напрямую.

Работает с [Claude Code](https://docs.anthropic.com/en/docs/claude-code) и другими агентами, поддерживающими skills.

#### Маркетплейс плагинов Claude Code

Для пользователей Claude Code этот репозиторий также является [маркетплейсом плагинов](https://code.claude.com/docs/en/plugin-marketplaces). Установите skill изнутри Claude Code:

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

Этот вариант включает тот же навык `ccc`, с фиксацией версии и обновлением через `/plugin marketplace update`.

Копия плагина только с навыком, без хуков и MCP-сервера, находится в [`plugins/cocoindex-code/`](plugins/cocoindex-code/) для каталога плагинов Claude: тот же навык `ccc`, иконка и короткий README, больше ничего.

Репозиторий также содержит `hooks/hooks.json` и `.mcp.json` для Grok (и установок плагина в Claude Code, которые загружают эти файлы); пользователи Claude, которым нужен только поиск через навык, могут обойтись навыком и добавить MCP вручную в разделе [MCP-сервер](#mcp-server) ниже вместо встроенного `.mcp.json`.

#### Плагин Grok

Для пользователей [Grok](https://github.com/xai-org/grok) установка выполняется через систему плагинов Grok. Плагин включает три компонента:

| Компонент | Назначение |
|-----------|---------|
| **Skill** (`skills/ccc/`) | Агент запускает `ccc search` / `ccc index` через CLI (как в Claude Code выше) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → инкрементальный `ccc index` при наличии `.cocoindex_code/settings.yml` (никогда в каталоге, где хранятся пользовательские настройки ccc, по умолчанию `~`) |
| **MCP** (`.mcp.json`) | stdio-сервер `ccc mcp` — инструмент `search` с `refresh_index=true` по умолчанию |

Grok **не** импортирует `enabledPlugins` или кэш плагинов Claude; устанавливайте отдельно, даже если вы уже используете cocoindex в Claude Code.

**Полная установка** (skill + hook + MCP):

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

Для установки предпочтительнее использовать сокращение GitHub (`cocoindex-io/cocoindex-code`) — команда `grok plugin install cocoindex-code` может завершиться ошибкой, если в маркетплейсе нет плагина с таким голым именем.

Флаг `--trust` необходим, чтобы Grok активировал хуки и MCP-сервер плагина (skills загружаются при включении плагина).

**Только skill** (как в Claude Code — без хука автоиндексации и без MCP-инструмента):

Установите и включите, как показано выше, затем отключите необязательные компоненты:

1. **Hooks** — откройте `/hooks`, выберите хуки `SessionStart` / `PostToolUse` из `cocoindex-code`, нажмите `Space` для отключения.
2. **MCP** — откройте `/mcps`, выберите `cocoindex-code`, нажмите `Space` для отключения; либо сохраните в `~/.grok/config.toml`:

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

Агент по-прежнему управляет индексацией через skill `ccc` (`ccc index` / `ccc search --refresh` при устаревании), как в Claude Code.

Чтобы избежать импорта MCP-серверов из вашей пользовательской конфигурации Claude/Cursor (не связанной с этим плагином):

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Плагин Oh My Pi

[Oh My Pi](https://github.com/can1357/oh-my-pi) читает `.omp-plugin/marketplace.json` (приоритетно) и при отсутствии переходит к `.claude-plugin/marketplace.json`.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

Затем перезапустите сессию (`/reload-plugins` не перезагружает расширения). Требуется `ccc` в `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`).

| Компонент | Назначение |
|-----------|---------|
| **Skill** (`skills/ccc/`) | Агент запускает `ccc search` / `ccc index` через CLI |
| **Hook** (`extensions/ccc-index.ts` через `package.json#omp.extensions`) | `session_start` + `tool_result` после редактирования → инкрементальный `ccc index` при наличии `.cocoindex_code/settings.yml` (никогда в каталоге с пользовательскими настройками ccc, по умолчанию `~`) |
| **MCP** (`.mcp.json`) | stdio-сервер `ccc mcp` |

OMP **не** выполняет командные хуки `hooks/hooks.json` от Claude. TypeScript-расширение является эквивалентом пары SessionStart + PostToolUse из Claude/Grok в OMP.

Только skill (без MCP, без автоиндексации): установите skill через `npx skills add cocoindex-io/cocoindex-code` или запускайте `ccc search` / `ccc index` из оболочки.

#### Расширение Gemini CLI

[Gemini CLI](https://github.com/google-gemini/gemini-cli) устанавливает репозиторий как расширение (`gemini-extension.json`): сервер `ccc mcp` плюс `GEMINI.md` — инструкции навыка `ccc` в качестве контекстного файла расширения.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

Требуется `ccc` в `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`). Обновление: `gemini extensions update cocoindex-code`.

#### Манифесты Agent Plugins

В корне репозитория также есть `plugin.json` и `mcp.json` в формате [Agent Plugins](https://agent-plugins.org/) для Codex и других клиентов, читающих этот стандарт: навык `ccc` в `skills/` и тот же сервер `ccc mcp`, который строка Codex в разделе [MCP-сервер](#mcp-server) регистрирует вручную.

### MCP-сервер

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

Либо используйте `ccc mcp` для запуска в качестве MCP-сервера:

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
Введите имя MCP-сервера: `cocoindex-code`
Выберите тип MCP-сервера: `local`
Введите команду для запуска: `ccc mcp`

Или используйте opencode.json:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

Добавьте локальный MCP-сервер в `~/.config/kilo/kilo.jsonc`, `kilo.jsonc` или `.kilo/kilo.jsonc`:

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

Предпочтительна установка из маркетплейса выше. Ручной MCP проекта (`.omp/mcp.json`):

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

После настройки агент сможет использовать семантический поиск для нахождения кода по описанию, исследования незнакомых кодовых баз и поиска реализаций без точных имён.

> **Примечание:** Команда `cocoindex-code` (без подкоманды) по-прежнему работает как MCP-сервер для обратной совместимости. Она автоматически создаёт настройки из переменных окружения при первом запуске.

<details>
<summary>Справочник инструмента MCP</summary>

При работе в режиме MCP-сервера (`ccc mcp`) предоставляется следующий инструмент:

**`search`** — Поиск по кодовой базе с использованием семантического сходства.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

Возвращает подходящие фрагменты кода с путём к файлу, языком, содержимым кода, номерами строк и оценкой сходства.
</details>

## Ручное использование CLI

Вы также можете использовать CLI напрямую — это удобно для ручного управления, запуска индексации после изменения настроек, проверки статуса или поиска вне агента.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

Фоновый демон запускается автоматически при первом использовании.

> **Совет:** Вы можете пропустить `ccc init` и сразу выполнить `ccc index` — он автоматически инициализирует новые проекты с настройками по умолчанию. Если глобальные настройки также отсутствуют (первый запуск на машине), при интерактивном запуске он проведёт вас через ту же настройку модели, что и `ccc init`; неинтерактивные запуски (скрипты, хуки) по-прежнему требуют предварительного однократного `ccc init`.

> **Примечание:** `ccc index` никогда не инициализирует автоматически каталог, содержащий каталог пользовательских настроек ccc: ваш домашний каталог по умолчанию (`~/.cocoindex_code` хранит глобальные настройки и файлы демона) или родительский каталог `$COCOINDEX_CODE_DIR`, когда этот каталог называется `.cocoindex_code`. Проект там охватывал бы все репозитории под ним. Хуки редактора пропускают этот каталог, даже если он уже является проектом. Если более старая версия ccc сделала ваш домашний каталог проектом (существует `~/.cocoindex_code/settings.yml`), выполните `ccc reset --all` в домашнем каталоге: это удалит настройки и индексы того проекта, сохранив глобальные настройки. Чтобы проиндексировать весь домашний каталог намеренно, выполните там `ccc init`.

### Справочник CLI

| Команда | Описание |
|---------|-------------|
| `ccc init` | Инициализировать проект — создаёт файлы настроек, добавляет `.cocoindex_code/` в `.gitignore` |
| `ccc index` | Построить или обновить индекс (при необходимости авто-инициализирует). Показывает потоковый прогресс. |
| `ccc search <query>` | Семантический поиск по кодовой базе |
| `ccc grep <pattern> [path]` | Структурный поиск кода по образцу (индекс не требуется) |
| `ccc status` | Показать статистику индекса (число фрагментов, файлов, разбивку по языкам) |
| `ccc duplicates` | Сгруппировать похожие фрагменты из существующего индекса |
| `ccc mcp` | Запустить как MCP-сервер в режиме stdio |
| `ccc doctor` | Запустить диагностику — проверяет настройки, демон, модель, сопоставление файлов и состояние индекса |
| `ccc reset` | Удалить базы данных индекса. `--all` также удаляет настройки. `-f` пропускает подтверждение. |
| `ccc version` | Вывести версию CLI |
| `ccc daemon status` | Показать версию демона, время работы и загруженные проекты |
| `ccc daemon restart` | Перезапустить фоновый демон |
| `ccc daemon stop` | Остановить демон |

### Параметры поиска

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

По умолчанию `ccc search` ограничивает результаты текущим рабочим каталогом (относительно корня проекта). Используйте `--path` для переопределения.

### Поиск похожего кода в репозитории

Постройте индекс с помощью `ccc index` перед запуском `ccc duplicates`.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

Команда читает сохранённые эмбеддинги без запуска модели и обновления индекса. Каждая группа соединяется парами с оценкой не ниже `--threshold` (по умолчанию 0.95). Два фрагмента в одной группе могут быть связаны через третий фрагмент, даже если их собственная оценка ниже порога, поэтому более низкий порог может объединить множество слабо связанных фрагментов в одну большую группу. Фрагменты одного файла с пересекающимися диапазонами строк никогда не сопоставляются друг с другом, поскольку индексатор перекрывает соседние фрагменты. Относитесь к группам сходства как к кандидатам для ручной проверки. Точное сравнение занимает квадратичное время от числа выбранных фрагментов, поэтому на больших индексах используйте фильтры по файлам и языкам.

### Структурный поиск (`ccc grep`)

`ccc grep` ищет код по **структуре**, а не по тексту — вы пишете шаблон-пример, и он сопоставляется с синтаксическим деревом (через `code_match` из cocoindex), поэтому форматирование, пробелы и промежуточные токены не имеют значения. Он работает полностью локально: не требуются ни индекс, ни демон, ни эмбеддинги.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

Метапеременные используют сигил `\`: `\NAME` захватывает один узел, `\(NAME*\)` — последовательность соседних узлов, `\_`/`\*` сопоставляются анонимно. Шаблон сопоставляется по каждому языку, поэтому один вызов сканирует все поддерживаемые исходные файлы (остальные пропускаются). Внутри инициализированного проекта `ccc grep` учитывает шаблоны include/exclude проекта и `.gitignore`; в противном случае сканирует все поддерживаемые исходные файлы по указанному пути.

Результаты выводятся в терминал пофайлово по мере обнаружения каждого совпадения (в порядке завершения, так как файлы сопоставляются параллельно), а не все сразу в конце. Для каждого совпавшего файла показывается диапазон совпавших строк; в TTY путь выделяется цветом, номера строк приглушаются, а несовпадающий контекст вокруг совпадения приглушается, чтобы совпадение выделялось.

> **Примечание:** `ccc grep` опирается на функцию структурного поиска `code_match` из cocoindex. Пока она не вошла в выпущенную версию cocoindex, запускайте против локальной сборки cocoindex.

## Docker

Для команд, которым нужна воспроизводимая настройка без зависимостей, доступен Docker-образ — на хосте не требуются Python, `uv` или системные зависимости.

Рекомендуемый подход — **постоянный контейнер**: запустите его один раз и используйте `docker exec` для выполнения команд CLI или подключения MCP-сессий. Демон внутри остаётся прогретым между сессиями, поэтому модель эмбеддингов загружается только один раз.

### Выбор образа

С каждым релизом публикуются два варианта:

| Тег | Размер | Бэкенды эмбеддингов | Когда выбирать |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, по умолчанию) | ~450 МБ | LiteLLM (облако: OpenAI, Voyage, Gemini, Ollama, …) | Большинство пользователей. Облачные эмбеддинги, меньший образ, быстрая загрузка. |
| `cocoindex/cocoindex-code:full` | ~5 ГБ | sentence-transformers (локально) + LiteLLM | Когда нужны локальные эмбеддинги без API-ключа или контейнер для работы офлайн. Тяжелее из-за torch + transformers. |

В остальной части этого раздела используется `:latest` — замените на `:full` в командах `image:` / `docker run`, если нужен полный вариант.

> **Пользователям Mac с вариантом `:full`:** локальный инференс эмбеддингов внутри Docker работает только на CPU, так как Docker на macOS не имеет доступа к GPU Apple Metal (MPS). Если нужны локальные эмбеддинги и быстрый инференс, установите нативно: `pipx install 'cocoindex-code[full]'`. Вариант `:latest` (slim) не затронут — LiteLLM запускает модель на стороне провайдера, так что между Docker и нативной установкой разницы нет.

### Быстрый старт — `docker compose up -d`

Поднимите одной строкой — клонирование не требуется (bash / zsh):

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

Или скачайте [`docker/docker-compose.yml`](./docker/docker-compose.yml) и выполните `docker compose up -d` рядом с ним (работает в любой оболочке, включая Windows cmd / PowerShell).

По умолчанию ваш домашний каталог монтируется в контейнер (задайте `COCOINDEX_HOST_WORKSPACE`, чтобы сузить область до конкретной папки с кодом). Данные индекса и кэш модели эмбеддингов сохраняются в Docker-томе между перезапусками. Ваш глобальный файл настроек `$HOME/.cocoindex_code/global_settings.yml` виден и доступен для редактирования на хосте; изменения вступают в силу при следующей команде `ccc`.

> **Выбор другого образа:** задайте `COCOINDEX_CODE_IMAGE`, чтобы переопределить образ по умолчанию. Например, вариант `:full` или GHCR:
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### Или: `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (с <code>PUID</code>/<code>PGID</code>)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### Обёртка оболочки для команд `ccc`

Вставьте это в `~/.bashrc` / `~/.zshrc`, чтобы `ccc` ощущался нативно на хосте и автоматически выбирал нужный проект по текущему каталогу:

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

Теперь перейдите (`cd`) в проект внутри рабочего пространства и выполните `ccc init`, `ccc index`, `ccc search ...` или `ccc status`.

### Подключение агента программирования

<details>
<summary>Claude Code</summary>

Зарегистрируйте MCP из целевого проекта, чтобы `$PWD` указывал туда:

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

Или через `.mcp.json`:

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> Примечание: используйте `-i` (не `-it`). Флаг `-t` выделяет терминал, что мешает обмену JSON-сообщениями MCP через stdin/stdout — добавляйте его только для интерактивных команд `ccc`, таких как `ccc init`.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### Обновление со старого образа

Предыдущие образы использовали отдельные тома `cocoindex-db` и `cocoindex-model-cache`; текущий образ объединяет их в один том `cocoindex-data`. Перед загрузкой нового образа удалите старый контейнер и тома — индексы перестроятся при следующем `ccc index`, а модель эмбеддингов загрузится автоматически при первом запуске:

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### Настройка через переменные окружения

Передайте настройки в `docker run` / compose с помощью `-e`:

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **Примечание по безопасности:** монтирование `$HOME` даёт контейнеру доступ на чтение и запись ко всему, что в нём находится. Если это слишком широко, примонтируйте более узкий каталог (`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### Локальная сборка образа

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## Возможности
- **Семантический поиск по коду**: Находите релевантный код с помощью запросов на естественном языке, когда grep не справляется.
- **Инкрементальная индексация**: [Движок индексации на Rust](https://github.com/cocoindex-io/cocoindex) переиндексирует только изменённые файлы.
- **Поддержка множества языков**: Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell и другие.
- **Встроенное хранилище**: Настройка базы данных не требуется.
- **Провайдеры эмбеддингов**: Локальный SentenceTransformers через опцию `[full]` без API-ключа или более 100 облачных провайдеров через LiteLLM.

## Конфигурация

Подробное руководство по выбору и настройке моделей эмбеддингов см. в [EMBEDDINGS.md](EMBEDDINGS.md).

Конфигурация хранится в двух YAML-файлах, оба автоматически создаются командой `ccc init`.

### Пользовательские настройки (`~/.cocoindex_code/global_settings.yml`)

Общие для всех проектов. Управляют моделью эмбеддингов и переменными окружения для демона.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **Примечание:** Демон наследует окружение вашей оболочки. Если API-ключ (например, `OPENAI_API_KEY`) уже задан как переменная окружения, дублировать его в `envs` не нужно. Поле `envs` предназначено только для значений, которых нет в вашем окружении.

> **Безопасность памяти на Apple Silicon:** Вызовы MPS SentenceTransformer используют [изолированный GPU-подпроцесс CocoIndex](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py), удерживая модель загруженной и изолируя выделения Metal от демона. Нижняя и верхняя отметки — это доли от рекомендованного PyTorch максимального рабочего набора; по умолчанию здесь заданы `0.4` и `0.5`. CocoIndex повторяет сбои нехватки памяти MPS с постепенно уменьшаемыми батчами, а cocoindex-code [освобождает неиспользуемый кэш аллокатора](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html) после каждого запуска индексации. Явно заданные переменные окружения `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO` и `PYTORCH_MPS_HIGH_WATERMARK_RATIO` имеют приоритет над этими значениями по умолчанию.

> **Параллелизм индексации:** Несколько проектов могут готовить индексы одновременно, при этом CocoIndex сериализует их GPU-вызовы через единственный подпроцесс MPS. Поиск ждёт только тогда, когда его собственный проект ещё нуждается в первичной индексации.

> **Тайм-аут простоя:** фоновый демон держит модель эмбеддингов в ОЗУ, поэтому он завершается после `daemon.idle_timeout_minutes` без активности клиента и автоматически перезапускается при следующей команде `ccc` или MCP-поиске. По умолчанию активная MCP-сессия отправляет периодические heartbeat-сигналы, чтобы демон оставался прогретым, пока подключён агент программирования. Задайте `daemon.keep_alive_with_mcp: false`, чтобы разрешить демону завершаться по простою во время длительных MCP-сессий и освобождать модель между реальными запросами. Задайте `idle_timeout_minutes: 0`, чтобы демон работал постоянно.

> **Пользовательское расположение:** задайте `COCOINDEX_CODE_DIR`, чтобы разместить `global_settings.yml` не в `~/.cocoindex_code/` — полезно, если нужно хранить файл рядом с проектами (например, в синхронизируемой папке).

#### `indexing_params` / `query_params`

Некоторые модели эмбеддингов предоставляют разные режимы для документов и запросов (асимметричный поиск). Например, модели Cohere v3 ожидают `input_type: search_document` при эмбеддинге корпуса и `input_type: search_query` при эмбеддинге пользовательского запроса; ряд моделей SentenceTransformers используют `prompt_name: passage` / `prompt_name: query` для той же цели. Эти параметры задаются в `indexing_params` и `query_params`:

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` автоматически заполняет их для известных моделей — включая все Cohere v3, Voyage, Nvidia NIM, Gemini embedding (`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` — LiteLLM автоматически сопоставляет `input_type` с `task_type` Gemini), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1` и семейство `Snowflake/snowflake-arctic-embed-*` — и выводит выбранные значения по умолчанию. Для остальных моделей оставляется закомментированный шаблон под `embedding:`, чтобы вы могли заполнить его вручную.

Эмбеддинги OpenAI (`text-embedding-3-*`, `text-embedding-ada-002`) намеренно отсутствуют в списке: они симметричны и не имеют аналогичного параметра.

**Допустимые ключи:** `prompt_name` (sentence-transformers) и `input_type` (litellm). Другие ключи отклоняются при запуске демона с понятной ошибкой. Примечание: `dimensions` намеренно здесь не представлен — размерность вывода должна быть одинаковой для индексации и запроса, поэтому это настройка уровня всей модели, а не отдельной стороны.

**Doctor проверяет обе стороны.** `ccc doctor` проверяет модель один раз с `indexing_params` и один раз с `query_params`, выводя каждую проверку как отдельный пункт `Model Check (indexing)` / `Model Check (query)` — чтобы ошибку конфигурации на одной стороне можно было диагностировать, не скрывая её за другой.

**Предупреждение для устаревших конфигураций:** если вы обновляетесь с более ранней версии и ваш `global_settings.yml` использует `nomic-ai/CodeRankEmbed` или `nomic-ai/nomic-embed-code` без `indexing_params` / `query_params`, демон продолжает применять прежнее поведение (`prompt_name: query` во время запроса) и выводит однократное предупреждение с просьбой задать настройку явно. Вы можете отключить предупреждение, добавив пустой блок вроде `query_params: {}`.

### Настройки проекта (`<project>/.cocoindex_code/settings.yml`)

Для каждого проекта. Определяют, какие файлы индексировать.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` автоматически добавляется в `.gitignore` при инициализации.

`max_file_size` исключает собранные или сгенерированные файлы из индекса без необходимости перечислять их в `exclude_patterns`. Принимает простое число байт (`1048576`) или размер с суффиксом двоичной единицы: `B`, `KB`, `MB`, `GB` (регистронезависимо, поэтому `500KB` и `500 kb` эквивалентны). Ограничение является включительным, а пропуск ключа индексирует файлы любого размера. Оно применяется везде, где работает сопоставление файлов проекта, поэтому `ccc grep` пропускает те же файлы.

После редактирования `include_patterns`, `exclude_patterns`, `max_file_size` или `language_overrides`:

- Выполните `ccc doctor`, чтобы предварительно просмотреть подходящие файлы.
- Выполните `ccc index` или `ccc search --refresh ...`, чтобы обновить существующий индекс.
- Для этих изменений сопоставления файлов не нужно удалять индекс или перезапускать демон.
- После любого изменения `language_overrides` следующий запуск заново разбивает на фрагменты все файлы, включая файлы с неизменившимся содержимым; запуск отмечает их как переобработанные. Фрагменты, текст которых не изменился, сохраняют кэшированные эмбеддинги.

Если вы добавляете или изменяете пользовательские `chunkers`, либо редактируете модуль чанкера, перезапустите демон (`ccc daemon restart`), а затем выполните `ccc index`. Демон импортирует чанкеры один раз при запуске, поэтому до перезапуска продолжает выполнять старый код чанкера. Первый запуск после перезапуска заново разбивает на фрагменты все файлы, а не только те, к которым относится изменённая запись; фрагменты с неизменившимся текстом сохраняют кэшированные эмбеддинги. Чанкер считается изменённым, когда меняется его значение `module:` или файл указанного в нём модуля. Правки других модулей, которые этот файл импортирует, не отслеживаются: после такой правки измените также собственный файл модуля чанкера (например, обновите в нём комментарий с версией).

Используйте `chunkers`, когда хотите управлять тем, как тип файла разбивается на фрагменты перед индексацией.

`module: example_toml_chunker:toml_chunker` означает:
- `example_toml_chunker` — локальный модуль Python
- `toml_chunker` — функция внутри этого модуля

На практике это обычно означает:
- вы создаёте файл Python в своём проекте, например `example_toml_chunker.py`
- добавляете функцию в этот файл
- указываете на неё в `settings.yml` как `module.path:function_name`

Функция должна иметь следующую сигнатуру:

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` — индексируемый файл
- `content` — полный текст этого файла
- верните `language_override` в виде строки, например `"toml"`, если хотите переопределить определение языка
- верните `None` в качестве `language_override`, если хотите сохранить определённый язык
- верните `list[Chunk]` с фрагментами, которые нужно сохранить в индексе

Публичные типы см. в [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py), а полный пример — в [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py).

## Модели эмбеддингов

При установленном расширении `[full]` команда `ccc init` по умолчанию использует локальную модель SentenceTransformers ([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)) — API-ключ не требуется. Чтобы использовать другую модель, отредактируйте `~/.cocoindex_code/global_settings.yml`.

> Записи `envs` ниже нужны только в том случае, если ключа ещё нет в вашем окружении оболочки — демон наследует ваше окружение автоматически.

<details>
<summary>Ollama (локально)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Задайте `OLLAMA_API_BASE` в `envs:`, если ваш сервер Ollama находится не по адресу `http://localhost:11434`.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>OpenAI-совместимые (пользовательский эндпоинт)</summary>

Многие провайдеры (vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra, …) предоставляют OpenAI-совместимый API эмбеддингов. Используйте префикс `openai/` и укажите `OPENAI_BASE_URL` на ваш эндпоинт:

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

Не добавляйте `/embeddings` к базовому URL — LiteLLM сделает это сам.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (оптимизировано для кода)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

Работает любая [модель, поддерживаемая LiteLLM](https://docs.litellm.ai/docs/embedding/supported_embedding). При использовании модели LiteLLM задайте `provider: litellm` (или опустите `provider` — LiteLLM используется по умолчанию для моделей, отличных от `sentence-transformers`). Полный список переменных окружения, которые считывает каждый провайдер (API-ключи, базовые URL, регионы, …), см. в разделе [Setting API Keys](https://docs.litellm.ai/docs/set_keys) документации LiteLLM.

### Локальные модели SentenceTransformers

Задайте `provider: sentence-transformers` и используйте любую модель [SentenceTransformers](https://www.sbert.net/) (API-ключ не требуется).

**Пример — текстовая модель общего назначения:**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**Поиск кода с оптимизацией под GPU:**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) обеспечивает значительно более качественный поиск кода, чем модель по умолчанию. У неё 137M параметров, требуется ~1 ГБ видеопамяти (VRAM), а контекстное окно составляет 8192 токена.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**Примечание:** При смене модели необходимо переиндексировать кодовую базу (`ccc reset && ccc index`), так как размерности векторов различаются.

## Поддерживаемые языки

| Язык | Псевдонимы | Расширения файлов |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### Пользовательское расположение базы данных

По умолчанию базы данных индекса (`cocoindex.db` и `target_sqlite.db`) располагаются рядом с настройками в `<project>/.cocoindex_code/`. При запуске в Docker может быть желательно разместить базы данных в нативной файловой системе контейнера ради производительности (LMDB плохо работает на смонтированных томах), сохраняя исходный код и настройки на смонтированном томе.

Задайте `COCOINDEX_CODE_DB_PATH_MAPPING`, чтобы переназначить расположение баз данных по префиксу пути:

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

С таким сопоставлением проект в `/workspace/myrepo` хранит свои базы данных в `/db-files/myrepo/` вместо `/workspace/myrepo/.cocoindex_code/`. Файлы настроек остаются в исходном месте.

Несколько сопоставлений разделяются запятыми и применяются по порядку (побеждает первое совпадение):

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

И источник, и цель должны быть абсолютными путями. Если ни одно сопоставление не подходит, используется расположение по умолчанию.

## Устранение неполадок

Запустите `ccc doctor`, чтобы проверить настройки, состояние демона, модель эмбеддингов, сопоставление файлов и статус индекса.

### `sqlite3.Connection object has no attribute enable_load_extension`

Некоторые сборки Python (например, предустановленная в macOS) поставляются с библиотекой SQLite без поддержки расширений.

**Исправление для macOS:** Установите Python через [Homebrew](https://brew.sh/):

```bash
brew install python3
```

Затем переустановите cocoindex-code (варианты установки см. в разделе [Начало работы](#get-started)):

С помощью pipx:
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

С помощью uv (установка или обновление):
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

Индекс хранится в базе данных LMDB, максимальный размер которой фиксируется при запуске демона. Предел по умолчанию составляет **4 GiB**, что кодовые базы с десятками тысяч файлов могут исчерпать, особенно при использовании высокоразмерных моделей эмбеддингов, таких как `nomic-ai/CodeRankEmbed`.

Увеличьте предел с помощью переменной окружения `COCOINDEX_LMDB_MAP_SIZE` (значение в **байтах**). LMDB увеличивает файл только по мере записи данных, поэтому высокий лимит не резервирует место на диске заранее — его можно задать с запасом:

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

Или, если предпочитаете задать её в окружении оболочки (демон унаследует её):

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

Размер карты считывается при запуске демона, поэтому перезапустите его, чтобы изменения вступили в силу, и выполните переиндексацию:

```bash
ccc daemon restart
ccc index
```

> Этот ручной шаг является временным. После принятия [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) размер карты будет увеличиваться автоматически при необходимости, и `COCOINDEX_LMDB_MAP_SIZE` больше не понадобится.

## Устаревшее: переменные окружения

Если вы ранее настраивали `cocoindex-code` через переменные окружения, команда MCP `cocoindex-code` по-прежнему считывает их и при первом запуске автоматически переносит в настройки YAML. Для новых установок мы рекомендуем перейти на настройки YAML.

| Переменная окружения | Эквивалент YAML |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `embedding.model` в `global_settings.yml` |
| `COCOINDEX_CODE_DEVICE` | `embedding.device` в `global_settings.yml` |
| `COCOINDEX_CODE_ROOT_PATH` | Вместо этого выполните `ccc init` в корне вашего проекта |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | `exclude_patterns` в `settings.yml` проекта |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | `include_patterns` + `language_overrides` в `settings.yml` проекта |

## Телеметрия

`cocoindex-code` отправляет анонимную телеметрию использования через CocoIndex, чтобы мы могли видеть, как инструмент используется в целом, и расставлять приоритеты улучшений. События идентифицируются как `application: cocoindex-code`.

Мы **не** собираем ваш исходный код, пути к файлам, запросы, результаты поиска, эмбеддинги, настройки или любое другое содержимое вашей кодовой базы или окружения.

Чтобы отказаться, задайте:

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## Крупная кодовая база / Enterprise
Команды, индексирующие крупные или множественные репозитории, могут совместно использовать индексы [CocoIndex](https://github.com/cocoindex-io/cocoindex) между разработчиками. Функции Enterprise включают дедупликацию между ветками.

> Если индексация завершается с ошибкой `MDB_MAP_FULL`, увеличьте размер карты LMDB. См. [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) в разделе «Устранение неполадок».

По вопросам удалённой настройки пишите на linghua@cocoindex.io.

## Участие в разработке

Мы приветствуем вклад в проект. Для разработки используется [uv](https://docs.astral.sh/uv/getting-started/installation/). CI проверяет lint, форматирование, типы и тесты для каждого PR. Запускайте те же проверки локально перед открытием PR; ошибки pre-commit проверок — самая частая причина красного CI у входящих PR.

### 1. Установите зависимости для разработки

После установки [uv](https://docs.astral.sh/uv/getting-started/installation/) синхронизируйте проект. Это установит всё необходимое для проверок — включая [prek](https://github.com/j178/prek), быстрый pre-commit раннер, а также Ruff, mypy и pytest:

```bash
uv sync
```

### 2. Запускайте все проверки перед каждым PR

Запустите полный набор хуков на всех файлах — именно это выполняет CI:

```bash
uv run prek run --all-files
```

Команда выполняет исправление конечных пробелов и конца файла, lint (`--fix`) и форматирование Ruff, проверку `uv.lock`, проверку типов mypy и набор тестов pytest. Исправьте всё, о чём она сообщит (Ruff автоматически исправляет большинство проблем lint/форматирования), запустите снова до успешного прохождения и затем отправьте изменения.

### 3. (Необязательно) Запускать автоматически при каждом коммите

Чтобы те же проверки запускались при каждом `git commit`, один раз установите git-хук:

```bash
uv run prek install
```

Подробнее см. в нашем [руководстве по участию в разработке](https://cocoindex.io/docs/contributing/guide).

## Лицензия

Apache-2.0
