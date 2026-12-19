Dexto 2.0 CLI: управляйте вашими облачными агентами Dexto, чатами, песочницами и Sites, а также запускайте ИИ-агентов в терминале.

Работает на Node.js 20 или новее; рекомендуется 22. Используйте npm. Разовая установка:

```sh
npm install -g dexto
```

Если npm завершается с ошибкой EACCES, не используйте sudo; используйте [скрипт установки](https://www.dexto.ai/docs/cli/#install-script)
(устанавливается в `~/.dexto`, без прав администратора).

`dexto login --device` выводит ссылку и код в stderr, а затем ожидает подтверждения. Запускайте команду так,
чтобы видеть её вывод во время ожидания, и передайте оба значения пользователю.
Не подтверждайте вход от его имени. Проверьте первый результат учётной записи:

```sh
dexto whoami --json
```

При успехе возвращается код выхода 0 и идентификатор вашей учётной записи. Команды учётной записи без входа завершаются с кодом 3 и
`needs_sign_in`; на headless-машине выполните `dexto login --device` и повторите попытку. Установка и
`dexto --version` не требуют входа. Запросы к учётной записи и рабочему пространству требуют входа; запуск моделей также требует
настроенной модели или кредитов. Эта проверка не запускает выполнение модели.

Порядок аутентификации: каждая команда использует сначала `--api-key`, затем `DEXTO_API_KEY`, а затем сохранённый в профиле вход `dexto login` или API-ключ, поэтому ключ, заданный для запуска (в том числе в файле `.env`), имеет приоритет над выполненным входом и оплачивается через его собственную организацию. Снимите `DEXTO_API_KEY`, чтобы использовать выполненный вход; `dexto whoami` показывает, какой способ используется.

Новые пользователи, зарегистрировавшиеся через Google или GitHub, получают разовый кредит на использование в размере $5 за каждый подтверждённый email.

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

<p align="center"><b>Открытый agent harness для ИИ-приложений — поставляется с мощным coding-агентом.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## Что такое Dexto?

Dexto — это **agent harness**, уровень оркестрации, который превращает LLM в надёжных stateful-агентов, способных выполнять действия, помнить контекст и восстанавливаться после ошибок.

Представьте его как операционную систему для ИИ-агентов:

| Компонент | Аналогия | Роль |
|-----------|---------|------|
| **LLM** | CPU | Сырая вычислительная мощность |
| **Контекстное окно** | RAM | Рабочая память |
| **Dexto** | Операционная система | Оркестрация, состояние, инструменты, восстановление |
| **Ваш агент** | Приложение | Предметная логика и клиенты |

### Почему Dexto?

- **На основе конфигурации**: Определяйте агентов в YAML. Меняйте модели и инструменты без изменения кода.
- **Всё включено**: Управление сессиями, оркестрация инструментов, память, мультимодальность и наблюдаемость из коробки.
- **Запуск где угодно**: Локально, в облаке или гибридно. CLI, Discord, Telegram или встраивание в ваше приложение.

### Что можно создать

- **Coding-агенты** – Автономно пишите, отлаживайте и рефакторите код
- **Автономные агенты** – Планируйте, выполняйте и адаптируйтесь к целям пользователя
- **Цифровые компаньоны** – Ассистенты, которые помнят контекст и предвосхищают потребности
- **MCP-клиенты и серверы** – Подключайте инструменты, файлы и API через Model Context Protocol
- **Мультиагентные системы** – Агенты, которые сотрудничают, делегируют и совместно решают сложные задачи

---

## Coding-агент

Dexto поставляется с **готовым к продакшену coding-агентом**, которым можно сразу пользоваться через CLI.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**Что он умеет:**
- Создавать новые приложения с нуля
- Читать, писать и рефакторить код по всей кодовой базе
- Выполнять shell-команды и запускать тесты
- Запускать специализированных субагентов для исследования и планирования
- Сохранять контекст между сессиями благодаря постоянной памяти
- Работать с любой из 50+ LLM (переключение моделей прямо в ходе диалога)

**Готовые интерфейсы:**
- **CLI** – Нативный терминальный интерфейс с `/commands`, потоковым выводом и управлением сессиями

Coding-агент — лишь один из примеров того, что вы можете создать. Создавайте собственных агентов, задавая YAML-конфигурацию: та же архитектура, ваша предметная область.

---

## Быстрый старт

### Установка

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

Инструкции по обновлению/удалению и устранению неполадок миграции находятся в документации:
- Руководство по установке: https://cli.dexto.ai/docs/getting-started/installation
- Справочник команд CLI: https://cli.dexto.ai/docs/guides/cli/overview

### Запуск

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**Дополнительные параметры:**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**Внутри интерактивного CLI** введите `/`, чтобы изучить команды — переключение моделей, управление сессиями, настройка инструментов и многое другое.

### Управление настройками

Переключайте модели с помощью `/model` в интерактивном CLI или передавайте `-m <model>`.

Логи сохраняются в `~/.dexto/logs/`. Для подробного вывода используйте `DEXTO_LOG_LEVEL=debug`.

---

## Основные возможности

### 50+ LLM, мгновенное переключение

Переключайте модели прямо посреди диалога — без изменения кода и перезапусков.

| Провайдер | Модели |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku (с расширенным мышлением) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **Локально** | Ollama, GGUF через node-llama-cpp (Llama, Qwen, Mistral и др.) |
| **+ Шлюзы** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**Локальный запуск ради приватности**: Локальные модели хранят данные на вашей машине с автоматическим определением GPU (Metal, CUDA, Vulkan).

### Интеграция MCP (30+ инструментов)

Подключайтесь к серверам Model Context Protocol — Puppeteer, Linear, ElevenLabs, Firecrawl, Sora и другим.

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

Просматривайте и добавляйте серверы с помощью команд `/mcp` в CLI.

### Контроль Human-in-the-Loop

Тонкий контроль над тем, что может делать ваш агент:

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

Агенты запоминают, какие инструменты вы одобрили в рамках сессии.

### Постоянные сессии и память

Диалоги сохраняются между перезапусками. Создавайте воспоминания, которые формируют поведение агента.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### Мультиагентные системы

Агенты могут запускать специализированных субагентов для выполнения сложных подзадач. Coding-агент использует это для делегирования исследования:

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**Встроенные субагенты:**
- **explore-agent** – Быстрое исследование кодовой базы в режиме только для чтения

Любой агент из [Реестра агентов](#agent-registry) может быть запущен как субагент — включая пользовательских агентов, которых вы создаёте и регистрируете.

Субагенты запускаются эфемерно, автоматически очищаются после завершения и перенаправляют запросы на одобрение инструментов родительскому агенту — пользователи видят единый процесс подтверждения.

---

## Режимы запуска

| Режим | Команда | Сценарий использования |
|------|---------|----------|
| **CLI** | `dexto` | Интерактивный чат в терминале |
| **Headless** | `dexto run "task"` | Одна задача; JSON при передаче по конвейеру |

Интеграции с платформами: [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

Создавайте ИИ-агентов программно. Всё, что умеет CLI, может и ваш код.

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

**Программный запуск сервера:**

Запустите сервер Dexto программно, чтобы предоставить REST и SSE-потоковые API для взаимодействия с бэкендом вашего агента и управления им.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

Это запускает HTTP-сервер с полными REST и SSE API, обеспечивая интеграцию с веб-фронтендами, вебхуками и другими сервисами. Доступные эндпоинты см. в [документации REST API](https://cli.dexto.ai/api/rest/).

<details>
<summary><strong>Продвинутое использование SDK</strong></summary>

### Управление сессиями

Создавайте и управляйте несколькими сессиями диалогов с постоянным хранилищем.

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

### Управление LLM

Динамически переключайтесь между моделями и провайдерами.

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

### Менеджер MCP

Для расширенного управления серверами MCP используйте MCPManager напрямую.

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

### Хранилище и персистентность

Настройте бэкенды хранения для продакшена.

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

**Поддерживаемые бэкенды:**
- **Кэш**: Redis, в памяти
- **База данных**: PostgreSQL, SQLite, в памяти

Подробности см. в [руководстве по настройке хранилища](https://cli.dexto.ai/docs/guides/configuring-dexto/storage).

</details>

---

## Реестр агентов

Готовые агенты для типовых сценариев использования:

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**Доступны:** Coding, Podcast, Image Editor, Video (Sora), Database, GitHub, Triage (мультиагент) и другие.

См. полный [Реестр агентов](https://cli.dexto.ai/docs/guides/agent-registry).

---

## Конфигурация агента

Dexto рассматривает каждую конфигурацию как отдельного агента, позволяя определять и сохранять комбинации LLM, серверов, параметров хранения и т. д. под ваши задачи для удобной переносимости. Определяйте агентов в YAML под контролем версий. Измените файл, перезагрузите и продолжайте диалог — состояние, память и инструменты обновляются автоматически.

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

### Провайдеры LLM

Мгновенно переключайтесь между провайдерами без изменения кода.

#### Встроенные провайдеры

| Провайдер | Модели | Настройка |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | API-ключ |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, расширенное мышление | API-ключ |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | API-ключ |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | API-ключ |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | API-ключ |
| **Cohere** | `command-r-plus`, `command-r` | API-ключ |

#### Локальные модели (приватность прежде всего)

| Провайдер | Модели | Настройка |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek и др. | Локальная установка |
| **node-llama-cpp** | Любая модель GGUF | В комплекте (автоопределение GPU: Metal, CUDA, Vulkan) |

#### Облачные платформы

| Провайдер | Модели | Настройка |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | Учётные данные AWS |
| **Google Vertex AI** | Gemini, Claude | Учётные данные GCP |

#### Шлюзовые провайдеры

| Провайдер | Доступ | Настройка |
|----------|--------|-------|
| **OpenRouter** | 100+ моделей от разных провайдеров | API-ключ |
| **LiteLLM** | Единый API для любого провайдера | Self-hosted или API-ключ |
| **Glama** | Мультипровайдерный шлюз | API-ключ |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

Переключайтесь в интерактивном CLI (`/model`) без изменения конфигурации.

См. [Руководство по конфигурации](https://cli.dexto.ai/docs/category/agent-configuration-guide).

---

## Демо и примеры

| Редактор изображений | Магазин MCP | Переносимые агенты |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| Распознавание и разметка лиц с помощью OpenCV | Просмотр и добавление MCP | Использование агентов в Cursor, Claude Code через MCP|

<details>
<summary><strong>Больше примеров</strong></summary>

### Coding-агент
Создавайте приложения на естественном языке:
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### Podcast-агент
Генерируйте аудиоконтент с несколькими дикторами:
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### Система памяти
Постоянный контекст, формирующий поведение:
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### Динамические формы
Агенты генерируют формы для структурированного ввода:
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### Автоматизация браузера
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP Playground
Тестируйте инструменты перед развёртыванием:
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>Справочник CLI</strong></summary>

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

Полный справочник: `dexto --help`

</details>

---

## Документация

- **[Быстрый старт](https://cli.dexto.ai/docs/getting-started/intro/)** – Запуск за считанные минуты
- **[Руководство по конфигурации](https://cli.dexto.ai/docs/category/guides/)** – Агенты, LLM, инструменты
- **[Справочник SDK](https://cli.dexto.ai/api/sdk/dexto-agent)** – Программное использование
- **[REST API](https://cli.dexto.ai/api/rest/)** – HTTP-эндпоинты

---

## Телеметрия

Мы собираем анонимные данные об использовании (без личной или конфиденциальной информации), чтобы улучшать Dexto. Они включают:

- Используемые команды
- Время выполнения команд
- Возникающие ошибки
- Информацию о системе (ОС, версия Node)
- Используемые модели LLM

Чтобы отказаться:

Установите переменную окружения `DEXTO_ANALYTICS_DISABLED=1`

---

## Участие в разработке

См. [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Сообщество

Создано [Truffle AI](https://www.trytruffle.ai). Присоединяйтесь к [Discord](https://discord.gg/GFzWFAAZcm) для получения поддержки.

Если Dexto оказался полезен, поставьте нам ⭐ на GitHub — это очень помогает!

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## Участники

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## Лицензия

Elastic License 2.0. См. [LICENSE](LICENSE).
