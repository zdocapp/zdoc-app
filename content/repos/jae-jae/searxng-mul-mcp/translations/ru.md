[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

Сервер Model Context Protocol (MCP) для интеграции с метапоисковой системой SearXNG, поддерживающий параллельный поиск по нескольким запросам с использованием транспортных протоколов stdio и HTTP.

> 🌟 **Рекомендуется**: [OllaMan](https://ollaman.com/) — мощный менеджер ИИ-моделей Ollama.

## Возможности

- ✅ **Параллельный поиск по нескольким запросам**: Одновременное выполнение нескольких поисковых запросов для повышения эффективности
- ✅ **Поддержка двух транспортов**: Совместимость с транспортными протоколами MCP stdio и HTTP
- ✅ **Интеграция с API SearXNG**: Прямая интеграция с REST API SearXNG без автоматизации браузера
- ✅ **Базовая аутентификация**: Поддержка серверов SearXNG с защитой Basic Auth
- ✅ **Развертывание в Docker**: Полная контейнеризация с помощью Docker и Docker Compose
- ✅ **Конфигурация через окружение**: Гибкое управление настройками с помощью переменных окружения

## Быстрый старт

### Использование с NPM

#### Режим Stdio (по умолчанию)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### Режим HTTP

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### Переменные окружения

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## Конфигурация

### Конфигурация Claude Desktop

Добавьте следующую конфигурацию в файл `claude_desktop_config.json` вашего Claude Desktop:

режим stdio:

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### Настройка сервера SearXNG

Этому MCP-серверу требуется доступ к экземпляру SearXNG. Вы можете:

1. Использовать публичный экземпляр SearXNG (например, `https://your.searxng.com`)
2. Развернуть собственный сервер SearXNG
3. Использовать приватный экземпляр SearXNG с Basic Auth

### Базовая аутентификация

Если ваш сервер SearXNG требует Basic Auth:

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### Транспортные протоколы

#### Транспорт Stdio

- Режим по умолчанию для интеграции с MCP-клиентами
- Использует стандартный ввод/вывод для обмена данными
- Подходит для прямых подключений MCP-клиентов

#### Транспорт HTTP

- Предоставляет интерфейс JSON-RPC StreamableHTTP (версия протокола 2025-03-26)
- Включает конечную точку проверки работоспособности `/health`
- Конечная точка MCP `/mcp` для взаимодействия с клиентом
- Поддерживает управление сессиями с автоматической очисткой
- Полная поддержка CORS для кросс-доменных запросов
- Подходит для веб-интеграций и современных MCP-клиентов

## Установка

### Из исходного кода

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Развертывание в Docker

Создайте файл `docker-compose.yml`:

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

Запустите с помощью:

```bash
docker-compose up -d
```

## Использование MCP-инструмента

Сервер предоставляет один инструмент `search`, который принимает следующие параметры:

#### Параметры

- **queries** (обязательный): Массив строк поисковых запросов для параллельного выполнения
- **engines** (необязательный): Конкретные поисковые системы (например, "google", "bing", "duckduckgo")
- **categories** (необязательный): Категории поиска для фильтрации результатов (например, "general", "images", "news")
- **safesearch** (необязательный): Уровень безопасного поиска (0=выкл, 1=умеренный, 2=строгий)
- **language** (необязательный): Код языка поиска (например, "en", "zh", "es")

## Разработка

### Предварительные требования

- Node.js 18 или выше
- npm или yarn
- TypeScript

### Команды сборки

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### Структура проекта

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## Справочник API

### Интеграция с API SearXNG

Этот сервер интегрируется с поисковым API SearXNG. Дополнительные сведения о возможностях API SearXNG см. по адресу: https://docs.searxng.org/dev/search_api.html

### Обработка ошибок

Сервер реализует комплексную обработку ошибок:

- **Сетевые ошибки**: Механизм автоматических повторных попыток (до 3 попыток)
- **Ошибки аутентификации**: Понятные сообщения об ошибках при сбоях авторизации
- **Ограничение частоты запросов API**: Плавная деградация и отчеты об ошибках
- **Обработка тайм-аутов**: Настраиваемый тайм-аут запроса (по умолчанию: 30 секунд)

## Мониторинг

### Проверки работоспособности

Режим HTTP предоставляет конечную точку проверки работоспособности:

```bash
curl http://localhost:3000/health
```

Ответ:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### Логирование

Сервер обеспечивает структурированное логирование с настраиваемыми уровнями:

- **ERROR**: Критические ошибки и сбои
- **WARN**: Предупреждающие сообщения и снижение функциональности
- **INFO**: Общая операционная информация
- **DEBUG**: Подробная отладочная информация (включается через `DEBUG=true`)

## Устранение неполадок

### Частые проблемы

1. **Ошибка подключения**: Проверьте ваш `SEARXNG_URL` и сетевое подключение
2. **Ошибка аутентификации**: Проверьте `USERNAME` и `PASSWORD` для Basic Auth
3. **Порт уже используется**: Измените переменную окружения `PORT` для режима HTTP
4. **Тайм-аут поиска**: Увеличьте тайм-аут или проверьте производительность сервера SearXNG

### Режим отладки

Включите отладочное логирование для подробной диагностики проблем:

```bash
DEBUG=true npx searxng-mul-mcp
```

## Лицензия

Лицензия MIT — подробности см. в файле LICENSE.

## Участие в разработке

1. Сделайте форк репозитория
2. Создайте ветку для новой функции
3. Внесите изменения
4. При необходимости добавьте тесты
5. Отправьте pull request

## Поддержка

При возникновении проблем и вопросов:

1. Ознакомьтесь с разделом устранения неполадок
2. Изучите документацию SearXNG
3. Откройте issue на GitHub
