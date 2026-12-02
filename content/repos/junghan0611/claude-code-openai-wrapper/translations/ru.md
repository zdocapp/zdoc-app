# Claude Code OpenAI API Wrapper

Совместимая с OpenAI API обёртка для Claude Code, позволяющая использовать Claude Code с любой клиентской библиотекой OpenAI. **Теперь работает на базе официального Claude Agent SDK v0.1.36** с расширенной аутентификацией и новыми возможностями.

---

## Ветка ko: интеграция Doom Emacs + gptel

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

> **Этот раздел относится исключительно к форку ветки `ko`. Информацию о возможностях основного проекта см. ниже.**

Этот форк оптимизирован для пользователей **Doom Emacs + gptel**, которые хотят использовать безлимитную подписку Claude Code через OpenAI-совместимый API.

### Быстрый старт (пользователи gptel)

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

### Конфигурация gptel (Emacs)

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

### Оптимизация производительности (эксклюзивно для ветки ko)

Две переменные окружения обеспечивают **ускорение отклика примерно на 57%** (10 с → 4,3 с):

| Переменная | По умолчанию | Эффект |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | Отключает MCP/плагины (-31%) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | Использует только 8 базовых инструментов (-39%) |

**Сохранённые базовые инструменты:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### Возможности ветки ko

- **Поддержка NixOS** через `flake.nix`
- **Оптимизации производительности** (Independent Mode, Minimal Tools)
- **Аккуратный стартовый баннер** с отображением режима
- **Отслеживание задач bd (beads)** для разработки

### Связанные файлы

- Конфигурация gptel: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Docker-раннер: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- Архитектура: `docs/ARCHITECTURE_ANALYSIS.md`
- Журнал изменений: `CHANGELOG.md`

---

## Версия

**Текущая версия:** 2.2.0
- **Интерактивная стартовая страница:** API Explorer по корневому URL с тестированием эндпоинтов в реальном времени
- **Anthropic Messages API:** Нативный эндпоинт `/v1/messages` наряду с форматом OpenAI
- **Явный выбор аутентификации:** Новая переменная окружения `CLAUDE_AUTH_METHOD` для управления аутентификацией
- **Исправление выполнения инструментов:** `enable_tools: true` теперь корректно включает инструменты Claude Code

**Обновление с v1.x?**
1. Получите последний код: `git pull origin main`
2. Обновите зависимости: `poetry install`
3. Перезапустите сервер — готово!

**Ресурсы для миграции:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) — подробный статус миграции на v2.0.0
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) — комплексная стратегия миграции и технические детали

## Статус

🎉 **Готово к продакшену** — все основные функции работают и протестированы:
- ✅ Эндпоинт chat completions с **официальным Claude Agent SDK v0.1.36**
- ✅ **Anthropic Messages API** (`/v1/messages`) для нативной совместимости
- ✅ Потоковые (streaming) и обычные ответы
- ✅ Полная совместимость с OpenAI SDK
- ✅ **Интерактивная стартовая страница** с API Explorer
- ✅ **Мультипровайдерная аутентификация** (API-ключ, Bedrock, Vertex AI, CLI auth)
- ✅ **Поддержка системного промпта** через опции SDK
- ✅ Поддержка выбора модели с валидацией
- ✅ **Быстрый режим по умолчанию** — инструменты отключены для совместимости с OpenAI (в 5–10 раз быстрее)
- ✅ Опциональное использование инструментов (Read, Write, Bash и др.) при явном включении
- ✅ **Отслеживание стоимости и токенов в реальном времени** из SDK
- ✅ **Непрерывность сессии** с историей диалога между запросами
- ✅ **Эндпоинты управления сессиями** для полного контроля над сессиями
- ✅ Эндпоинты проверки состояния, статуса аутентификации и моделей
- ✅ **Режим разработки** с автоматической перезагрузкой

## Возможности

### 🔥 **Совместимость с основными API**
- Совместимый с OpenAI эндпоинт `/v1/chat/completions`
- Совместимый с Anthropic эндпоинт `/v1/messages`
- Поддержка как потоковых, так и обычных ответов
- Совместимость с OpenAI Python SDK и всеми клиентскими библиотеками OpenAI
- Автоматическая валидация и выбор модели

### 🛠 **Интеграция Claude Agent SDK**
- **Официальная интеграция Claude Agent SDK** (v0.1.18) 🆕
- **Отслеживание стоимости в реальном времени** — фактические затраты из метаданных SDK
- **Точный подсчёт токенов** — входные/выходные токены из SDK
- **Управление сессиями** — корректные идентификаторы сессий и непрерывность контекста
- **Улучшенная обработка ошибок** с подробной диагностикой аутентификации
- **Современные возможности SDK** — новейшие функции и улучшения

### 🔐 **Мультипровайдерная аутентификация**
- **Автоматическое определение** метода аутентификации
- **Claude CLI auth** — работает с существующей настройкой `claude auth`
- **Прямой API-ключ** — переменная окружения `ANTHROPIC_API_KEY`
- **AWS Bedrock** — корпоративная аутентификация с учётными данными AWS
- **Google Vertex AI** — поддержка аутентификации GCP

### ⚡ **Расширенные возможности**
- **Поддержка системного промпта** через опции SDK
- **Опциональное использование инструментов** — включайте инструменты Claude Code (Read, Write, Bash и др.) при необходимости
- **Быстрый режим по умолчанию** — инструменты отключены по умолчанию для совместимости с OpenAI API
- **Режим разработки** с автоперезагрузкой (`uvicorn --reload`)
- **Интерактивная защита API-ключом** — опциональная безопасность с автоматически сгенерированными токенами
- **Подробное логирование** и возможности отладки

### 🌐 **Интерактивная стартовая страница**
- **API Explorer** по корневому URL (`http://localhost:8000/`)
- **Тестирование эндпоинтов в реальном времени** — раскрывающиеся секции получают актуальные данные
- **Переключатель светлой/тёмной темы** — сохраняет выбор в localStorage
- **Копирование в буфер обмена** — копирование команд быстрого старта в один клик
- **Бейдж версии** и ссылка на GitHub

## Быстрый старт

Начните работу менее чем за 2 минуты:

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

🎉 **Вот и всё!** Ваш OpenAI-совместимый API для Claude Code работает на `http://localhost:8000`

## Предварительные требования

1. **Python 3.10+**: требуется для сервера (поддерживаются Python 3.10, 3.11, 3.12, 3.13)

2. **Poetry**: для управления зависимостями
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **Аутентификация**: выберите один из способов:
   - **Вариант A**: задать переменную окружения (рекомендуется)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **Вариант B**: пройти аутентификацию через CLI
     ```bash
     claude auth login
     ```
   - **Вариант C**: использовать AWS Bedrock или Google Vertex AI (см. раздел «Конфигурация»)

> **Примечание:** Claude Code CLI поставляется в комплекте с SDK (v0.1.36+). Отдельная установка Node.js или npm не требуется!

## Установка

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Установите зависимости с помощью Poetry:
   ```bash
   poetry install
   ```

   Это создаст виртуальное окружение и установит все зависимости.

3. Настройте окружение:
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## Конфигурация

Отредактируйте файл `.env`:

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

### 📁 **Настройка рабочей директории**

По умолчанию Claude Code запускается в **изолированной временной директории**, чтобы предотвратить доступ к исходному коду самой обёртки. Это повышает безопасность, гарантируя, что Claude Code имеет доступ только к нужному вам рабочему пространству.

**Варианты настройки:**

1. **По умолчанию (рекомендуется)**: автоматически создаёт временное изолированное рабочее пространство
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **Пользовательская директория**: укажите конкретную рабочую директорию
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **Через файл .env**: добавьте в ваш файл `.env`
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**Важные примечания:**
- Временная директория автоматически очищается при остановке сервера
- Это предотвращает случайное изменение собственного кода обёртки со стороны Claude Code
- Кроссплатформенная совместимость (Windows, macOS, Linux)

### 🔐 **Настройка безопасности API**

Сервер поддерживает **интерактивную защиту API-ключом** для безопасного удалённого доступа:

1. **API-ключ не задан**: при запуске сервер спрашивает «Enable API key protection? (y/N)»
   - Выберите **No** (по умолчанию): сервер запускается без аутентификации
   - Выберите **Yes**: сервер генерирует и выводит надёжный API-ключ

2. **API-ключ задан в окружении**: использует настроенный `API_KEY` без запроса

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

**Отлично подходит для:**
- 🏠 **Локальной разработки** — аутентификация не требуется
- 🌐 **Удалённого доступа** — защита сгенерированными токенами
- 🔒 **VPN/Tailscale** — дополнительный уровень безопасности для удалённых эндпоинтов

### 🛡️ **Ограничение частоты запросов (Rate Limiting)**

Встроенное ограничение частоты запросов защищает от злоупотреблений и обеспечивает справедливое использование:

- **Chat Completions** (`/v1/chat/completions`): 10 запросов/минуту
- **Отладочные запросы** (`/v1/debug/request`): 2 запроса/минуту
- **Статус аутентификации** (`/v1/auth/status`): 10 запросов/минуту
- **Проверка состояния** (`/health`): 30 запросов/минуту

Ограничения применяются по IP-адресу с использованием алгоритма фиксированного окна. При превышении API возвращает HTTP 429 со структурированным ответом об ошибке:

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

Настройте ограничение частоты запросов через переменные окружения:

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## Запуск сервера

1. Убедитесь, что Claude Code установлен и работает:
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. Запустите сервер:

   **Режим разработки (рекомендуется — автоперезагрузка при изменениях):**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **Продакшен-режим:**
   ```bash
   poetry run python main.py
   ```

   **Параметры порта для продакшен-режима:**
   - По умолчанию: используется порт 8000 (или `PORT` из `.env`)
   - Если порт занят, автоматически подбирается следующий свободный порт
   - Указать свой порт: `poetry run python main.py 9000`
   - Задать в окружении: `PORT=9000 poetry run python main.py`

## Docker

Сборка и запуск обёртки в контейнере Docker.

### Сборка

```bash
docker build -t claude-wrapper:latest .
```

### Запуск

**Продакшен:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**С пользовательским рабочим пространством:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**Разработка (горячая перезагрузка):**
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

Запуск: `docker-compose up -d` | Остановка: `docker-compose down`

### Переменные окружения

| Переменная | Описание | По умолчанию |
|----------|-------------|---------|
| `PORT` | Порт сервера | `8000` |
| `MAX_TIMEOUT` | Таймаут запроса (секунды) | `300` |
| `CLAUDE_CWD` | Рабочая директория | temp dir |
| `CLAUDE_AUTH_METHOD` | Метод аутентификации: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | Прямой API-ключ | - |
| `API_KEYS` | Клиентские API-ключи через запятую | - |

### Управление

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### Проверка

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## Примеры использования

### Использование curl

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

### Использование OpenAI Python SDK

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

## Поддерживаемые модели

Поддерживаются все модели Claude по состоянию на февраль 2026 года:

### Claude 4.6 (Новейшие — февраль 2026)
- **`claude-sonnet-4-6`** ⭐ Лучшее соотношение цены и качества — быстрая и умная, агентный поиск, $3/$15 за 1 млн токенов
- **`claude-opus-4-6`** 🎯 Самая интеллектуальная — контекст 200K/1M, вывод 128K, адаптивное мышление

### Семейство Claude 4.5 (Осень 2025)
- **`claude-sonnet-4-5-20250929`** — мощная модель для программирования, быстрая
- **`claude-haiku-4-5-20251001`** ⚡ Самая быстрая — уровень, близкий к передовому, при минимальной стоимости

### Устаревшие модели
- `claude-opus-4-5-20251101` — Opus 4.5 (ноябрь 2025)
- `claude-opus-4-1-20250805` — Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` — исходное семейство 4.0

**Примечание:** параметр `model` передаётся в Claude Code через выбор модели SDK.

## Непрерывность сессии 🆕

Обёртка теперь поддерживает **непрерывность сессии**, позволяя сохранять контекст диалога между несколькими запросами. Это мощная функция, выходящая за рамки стандартного OpenAI API.

### Как это работает

- **Режим без сохранения состояния** (по умолчанию): каждый запрос независим, как в стандартном OpenAI API
- **Режим сессии**: передайте `session_id`, чтобы сохранять историю диалога между запросами

### Использование сессий с OpenAI SDK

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

### Использование сессий с curl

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

### Управление сессиями

Обёртка предоставляет эндпоинты для управления активными сессиями:

- `GET /v1/sessions` — список всех активных сессий
- `GET /v1/sessions/{session_id}` — получить данные сессии
- `DELETE /v1/sessions/{session_id}` — удалить сессию
- `GET /v1/sessions/stats` — получить статистику сессий

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### Возможности сессий

- **Автоматическое истечение срока**: сессии истекают через 1 час бездействия
- **Поддержка потоковой передачи**: непрерывность сессии работает как для потоковых, так и для обычных запросов
- **Хранение в памяти**: полная история диалога сохраняется в рамках сессии
- **Эффективное хранение**: в памяти хранятся только активные сессии

### Примеры

Подробные примеры на Python см. в `examples/session_continuity.py`, а примеры для curl — в `examples/session_curl_example.sh`.

## Эндпоинты API

### Основные эндпоинты
- `GET /` — интерактивная стартовая страница с API Explorer
- `POST /v1/chat/completions` — OpenAI-совместимый chat completions (поддерживает `session_id`)
- `POST /v1/messages` — Anthropic-совместимый эндпоинт сообщений
- `GET /v1/models` — список доступных моделей
- `GET /v1/auth/status` — проверка статуса аутентификации и конфигурации
- `GET /version` — получить версию API
- `GET /health` — эндпоинт проверки состояния

### Эндпоинты управления сессиями 🆕
- `GET /v1/sessions` — список всех активных сессий
- `GET /v1/sessions/{session_id}` — подробная информация о сессии
- `DELETE /v1/sessions/{session_id}` — удалить конкретную сессию
- `GET /v1/sessions/stats` — статистика менеджера сессий

## Ограничения и планы развития

### 🚫 **Текущие ограничения**
- **Изображения в сообщениях** преобразуются в текстовые заглушки
- **Function calling** не поддерживается (инструменты работают автоматически на основе промптов)
- **Параметры OpenAI** пока не сопоставлены: `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **Множественные ответы** (`n > 1`) не поддерживаются

### 🛣 **Планируемые улучшения** 
- [ ] **Настройка инструментов** — эндпоинты для разрешённых/запрещённых инструментов  
- [ ] **Сопоставление параметров OpenAI** — поддержка `temperature`, `top_p`, `max_tokens`
- [ ] **Улучшенный стриминг** — более качественная обработка чанков
- [ ] **Интеграция MCP** — поддержка серверов Model Context Protocol

### ✅ **Недавние улучшения (v2.2.0)**
- **Интерактивная стартовая страница**: API Explorer с тестированием эндпоинтов в реальном времени
- **Anthropic Messages API**: нативный эндпоинт `/v1/messages`
- **Явный выбор аутентификации**: переменная окружения `CLAUDE_AUTH_METHOD`
- **Исправление выполнения инструментов**: `enable_tools: true` теперь работает корректно

### ✅ **Возможности v2.0.0 - v2.1.0**
- Claude Agent SDK v0.1.36 со встроенной CLI
- Мультипровайдерная аутентификация (CLI, API-ключ, Bedrock, Vertex AI)
- Непрерывность и управление сессиями
- Отслеживание стоимости и токенов в реальном времени
- Поддержка системного промпта

## Устранение неполадок

1. **Claude CLI не найден**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **Ошибки аутентификации**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **Ошибки таймаута**:
   - Увеличьте `MAX_TIMEOUT` в `.env`
   - Примечание: обработка сложных запросов в Claude Code может занимать время

## Тестирование

### 🧪 **Быстрый набор тестов**
Проверьте все эндпоинты с помощью простого скрипта:
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **Базовый набор тестов**
Запустите комплексный набор тестов:
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

Набор тестов автоматически определяет, включена ли защита API-ключом, и даёт полезные подсказки по передаче необходимой аутентификации.

### 🔍 **Проверка аутентификации**
Проверьте статус аутентификации:
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **Инструменты разработки**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **Ожидаемые результаты**
Все тесты должны показать:
- **4/4 тестов эндпоинтов пройдено**
- **4/4 базовых тестов пройдено** 
- **Метод аутентификации определён** (claude_cli, anthropic, bedrock или vertex)
- **Реальное отслеживание стоимости** (например, $0.001–0.005 за тестовый вызов)
- **Точный подсчёт токенов** из метаданных SDK

## Соблюдение условий использования

Эта обёртка разработана с учётом соблюдения [Условий использования Anthropic](https://www.anthropic.com/legal).

### Требования к пользователям

> **Важно:** Для использования этой обёртки у вас должна быть собственная действующая подписка Claude или доступ к API.

- **Подписка Claude Pro или Max** — для аутентификации через CLI (`claude auth login`)
- **API-ключ Anthropic** — доступен на [platform.claude.com](https://platform.claude.com)
- **AWS Bedrock или Google Vertex AI** — для корпоративной облачной аутентификации

Эта обёртка не предоставляет доступ к Claude — она лишь предоставляет OpenAI-совместимый интерфейс к сервисам Claude, к которым у вас уже есть доступ.

### Как работает эта обёртка

- **Использует официальный Claude Agent SDK** — тот же SDK, который Anthropic предоставляет разработчикам
- **Каждый пользователь проходит аутентификацию индивидуально** — без совместного использования или объединения учётных данных
- **Только преобразование формата** — преобразует запросы формата OpenAI в вызовы Claude SDK
- **Без перепродажи** — пользователи получают доступ к Claude через свои собственные подписки/API-ключи

### Личное и коммерческое использование

| Сценарий использования | Рекомендуемая аутентификация | Примечания |
|----------|---------------------------|-------|
| Личные проекты | CLI Auth (Pro/Max) или API-ключ | Допустимо в умеренных объёмах |
| Бизнес/Коммерция | API-ключ, Bedrock или Vertex AI | Используйте [platform.claude.com](https://platform.claude.com) |
| Крупномасштабные приложения | Bedrock или Vertex AI | Рекомендуется корпоративная аутентификация |

**Примечание о потребительских тарифах:** Подписки Claude Pro и Max в первую очередь предназначены для индивидуального интерактивного использования. Их использование через обёртки или автоматизированные решения допустимо для личных проектов в умеренных объёмах. Для бизнес-использования или значительно масштабируемых приложений лучше подходят коммерческие предложения Anthropic API на [platform.claude.com](https://platform.claude.com).

### Методы аутентификации

| Метод | Условия | Соответствие |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | Явно разрешено для программного доступа |
| AWS Bedrock | Commercial Terms | Явно разрешено для программного доступа |
| Google Vertex AI | Commercial Terms | Явно разрешено для программного доступа |
| CLI Auth (Pro/Max) | Consumer Terms | Использует официальный SDK с официальными методами аутентификации |

### Примечание о CLI-аутентификации

Использование CLI-аутентификации (`claude auth login`) с этой обёрткой функционально эквивалентно прямому использованию Claude Code — в обоих случаях используется Claude Agent SDK с вашей личной подпиской. Anthropic предоставляет SDK с поддержкой CLI-аутентификации, а эта обёртка просто предлагает альтернативный формат интерфейса.

### Чего эта обёртка НЕ делает

- Не передаёт и не объединяет учётные данные между пользователями
- Не включает и не раскрывает API-ключи или учётные данные
- Не перепродаёт доступ к API
- Не обучает конкурирующие модели ИИ
- Не парсит и не собирает данные
- Не обходит аутентификацию или ограничения частоты запросов

### Обязанности пользователя

Используя эту обёртку, вы соглашаетесь:
- Соблюдать [Условия использования Anthropic](https://www.anthropic.com/legal/consumer-terms)
- Соблюдать [Политику использования Anthropic](https://www.anthropic.com/legal/aup)
- Использовать собственную действующую подписку Claude или доступ к API
- Не передавать свои учётные данные третьим лицам
- Использовать коммерческий доступ к API для бизнес-приложений

### Отказ от ответственности

Это независимый проект с открытым исходным кодом, не связанный с Anthropic и не одобренный ею. Пользователи сами несут ответственность за соблюдение условий Anthropic при использовании проекта. Anthropic оставляет за собой право изменять свои Условия использования в любое время.

При наличии сомнений используйте аутентификацию `ANTHROPIC_API_KEY`, которая явно разрешена для программного доступа в соответствии с Commercial Terms.

Официальные условия Anthropic доступны здесь:
- [Политика использования (Usage Policy)](https://www.anthropic.com/legal/aup)
- [Потребительские условия (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [Коммерческие условия (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## Лицензия

Лицензия MIT

## Участие в разработке

Мы рады вашему вкладу! Пожалуйста, создайте issue или отправьте pull request.
