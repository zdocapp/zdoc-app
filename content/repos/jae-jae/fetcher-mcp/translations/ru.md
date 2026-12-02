<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

MCP-сервер для получения содержимого веб-страниц с помощью headless-браузера Playwright.

> 🌟 **Рекомендуем**: [OllaMan](https://ollaman.com/) — мощный менеджер ИИ-моделей Ollama.

## Спонсоры

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) предоставляет этичные резидентские, мобильные, ISP и серверные прокси, а также инструменты для веб-скрейпинга и автоматизации с помощью ИИ.

Используйте промокод `JAEJAE`: скидка 10% на резидентские прокси. [Получите свои прокси прямо сейчас →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## Преимущества

- **Поддержка JavaScript**: В отличие от традиционных веб-скраперов, Fetcher MCP использует Playwright для выполнения JavaScript, что позволяет обрабатывать динамический веб-контент и современные веб-приложения.

- **Интеллектуальное извлечение контента**: Встроенный алгоритм Readability автоматически извлекает основное содержимое веб-страниц, удаляя рекламу, навигацию и другие второстепенные элементы.

- **Гибкий формат вывода**: Поддерживает форматы вывода HTML и Markdown, что упрощает интеграцию с различными последующими приложениями.

- **Параллельная обработка**: Инструмент `fetch_urls` позволяет одновременно получать несколько URL, значительно повышая эффективность пакетных операций.

- **Оптимизация ресурсов**: Автоматически блокирует ненужные ресурсы (изображения, таблицы стилей, шрифты, медиафайлы) для снижения потребления трафика и повышения производительности.

- **Надёжная обработка ошибок**: Комплексная обработка ошибок и логирование обеспечивают стабильную работу даже при обработке проблемных веб-страниц.

- **Настраиваемые параметры**: Тонкое управление таймаутами, извлечением контента и форматом вывода для различных сценариев использования.

## Быстрый старт

Запуск напрямую через npx:

```bash
npx -y fetcher-mcp
```

Первоначальная настройка — установите необходимый браузер, выполнив следующую команду в терминале:

```bash
npx playwright install chromium
```

### Транспорт HTTP и SSE

Используйте параметр `--transport=http` для одновременного запуска сервисов Streamable HTTP и SSE:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

После запуска сервер предоставляет следующие эндпоинты:

- `/mcp` — Streamable HTTP-эндпоинт (современный протокол MCP)
- `/sse` — SSE-эндпоинт (устаревший протокол MCP)
- `/openapi.json` — спецификация OpenAPI 3.1 для REST API инструментов (только в режиме HTTP)
- `POST /tools/{name}` — REST-эндпоинт для каждого инструмента (`fetch_url`, `fetch_urls`, `browser_install`)

Клиенты могут выбрать подходящий способ подключения в зависимости от своих задач. Режим stdio не обслуживает маршруты HTTP, SSE и REST.

> **Без аутентификации.** `/openapi.json` и `POST /tools/{name}` не выполняют аутентификацию вызывающих клиентов. Это касается и `browser_install`, который устанавливает браузер на хост. Используйте эти эндпоинты только на localhost или в доверенной внутренней сети. Не открывайте их в недоверенной сети (например, привязывая `--host=0.0.0.0`, когда порт доступен извне этой сети).

### Режим отладки

Запустите с параметром `--debug`, чтобы отобразить окно браузера для отладки:

```bash
npx -y fetcher-mcp --debug
```

## Настройка MCP

Настройте этот MCP-сервер в Claude Desktop:

В macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

В Windows: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Развёртывание в Docker

### Запуск в Docker

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Развёртывание с Docker Compose

Создайте файл `docker-compose.yml`:

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Затем выполните:

```bash
docker-compose up -d
```

## Возможности

- `fetch_url` — получение содержимого веб-страницы по указанному URL

  - Использует headless-браузер Playwright для обработки JavaScript
  - Поддерживает интеллектуальное извлечение основного контента и преобразование в Markdown
  - Поддерживает следующие параметры:
    - `url`: URL веб-страницы для загрузки (обязательный параметр)
    - `timeout`: таймаут загрузки страницы в миллисекундах, по умолчанию 30000 (30 секунд)
    - `waitUntil`: определяет момент завершения навигации; варианты: 'load', 'domcontentloaded', 'networkidle', 'commit', по умолчанию 'load'
    - `extractContent`: нужно ли интеллектуально извлекать основной контент, по умолчанию true
    - `maxLength`: максимальная длина возвращаемого контента (в символах), по умолчанию без ограничений
    - `returnHtml`: возвращать ли HTML-контент вместо Markdown, по умолчанию false
    - `returnText`: возвращать ли обычный текст (`innerText` тела страницы) вместо Markdown. Пропускает извлечение Readability и преобразование в Markdown. По умолчанию false. Если параметр не указан, ответ остаётся в том же формате Markdown, что и раньше
    - `waitForNavigation`: ожидать ли дополнительную навигацию после первоначальной загрузки страницы (полезно для сайтов с антибот-проверкой), по умолчанию false
    - `navigationTimeout`: максимальное время ожидания дополнительной навигации в миллисекундах, по умолчанию 10000 (10 секунд)
    - `disableMedia`: отключать ли медиаресурсы (изображения, таблицы стилей, шрифты, медиафайлы), по умолчанию true
    - `debug`: включать ли режим отладки (показ окна браузера); при указании переопределяет флаг командной строки --debug

- `fetch_urls` — пакетное параллельное получение содержимого веб-страниц по нескольким URL
  - Использует параллельную загрузку в нескольких вкладках для повышения производительности
  - Возвращает объединённые результаты с чётким разделением между веб-страницами
  - Поддерживает следующие параметры:
    - `urls`: массив URL для загрузки (обязательный параметр)
    - Остальные параметры аналогичны `fetch_url`

- `browser_install` — автоматическая установка бинарного файла браузера Chromium для Playwright

  - Устанавливает необходимый бинарный файл браузера Chromium, если он отсутствует
  - Автоматически предлагается при возникновении ошибок установки браузера
  - Поддерживает следующие параметры:
    - `withDeps`: установить системные зависимости, необходимые для браузера Chromium, по умолчанию false
    - `force`: принудительная установка, даже если Chromium уже установлен, по умолчанию false

## Советы

### Работа со специальными сценариями сайтов

#### Обход механизмов защиты от краулеров

- **Ожидание полной загрузки**: для сайтов, использующих CAPTCHA, редиректы или другие механизмы проверки, добавьте в ваш промпт:

  ```
  Please wait for the page to fully load
  ```

  Это активирует параметр `waitForNavigation: true`.

- **Увеличение времени ожидания**: для медленно загружающихся сайтов:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Это соответствующим образом изменяет параметры `timeout` и `navigationTimeout`.

#### Настройка получения контента

- **Сохранение исходной HTML-структуры**: когда извлечение контента может завершиться неудачно:

  ```
  Please preserve the original HTML content
  ```

  Устанавливает `extractContent: false` и `returnHtml: true`.

- **Получение полного содержимого страницы**: когда извлечённый контент слишком ограничен:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  Устанавливает `extractContent: false`.

- **Возврат контента в формате HTML**: когда вместо Markdown по умолчанию нужен HTML:
  ```
  Please return the content in HTML format
  ```
  Устанавливает `returnHtml: true`.

- **Возврат только видимого текста**: когда разметка Markdown не нужна:
  ```
  Please return only the visible text
  ```
  Устанавливает `returnText: true`.

### Целевые адреса запросов

`fetch_url` и `fetch_urls` принимают только URL со схемами `http:` и `https:`. Адреса loopback, частные, link-local и адреса облачных метаданных по умолчанию заблокированы, включая числовые записи IP (десятичную, шестнадцатеричную, восьмеричную и сокращённые формы) и такие имена, как `localhost` и `metadata.google.internal`. Установите `FETCHER_MCP_ALLOW_PRIVATE_IPS=true`, чтобы разрешить эти цели, включая заблокированные имена хостов.

Имя хоста, которого нет в списке блокировки, не разрешается до загрузки браузером, а редиректы повторно не проверяются. Имя, которое разрешается в частный адрес, или редирект на внутренний адрес всё равно могут достичь этого адреса.

### Отладка и аутентификация

#### Включение режима отладки

- **Динамическое включение отладки**: чтобы отобразить окно браузера во время конкретной операции получения:
  ```
  Please enable debug mode for this fetch operation
  ```
  Это устанавливает `debug: true`, даже если сервер был запущен без флага `--debug`.

#### Использование пользовательских cookies для аутентификации

- **Ручной вход**: чтобы войти, используя собственные учётные данные:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Устанавливает `debug: true` или использует флаг `--debug`, оставляя окно браузера открытым для ручного входа.

- **Взаимодействие с отладочным браузером**: когда включён режим отладки:

  1. Окно браузера остаётся открытым
  2. Вы можете вручную войти на сайт со своими учётными данными
  3. После завершения входа контент будет загружен с использованием вашей аутентифицированной сессии

- **Включение отладки для отдельных запросов**: даже если сервер уже запущен, вы можете включить режим отладки для конкретного запроса:
  ```
  Please enable debug mode for this authentication step
  ```
  Устанавливает `debug: true` только для этого конкретного запроса, открывая окно браузера для ручного входа.

## Разработка

### Установка зависимостей

```bash
npm install
```

### Установка браузера Playwright

Установите браузеры, необходимые для Playwright:

```bash
npm run install-browser
```

### Сборка сервера

```bash
npm run build
```

## Отладка

Используйте MCP Inspector для отладки:

```bash
npm run inspector
```

Также вы можете включить режим видимого браузера для отладки:

```bash
node build/index.js --debug
```

## Связанные проекты

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): мощный MCP-сервер для поиска Google, позволяющий выполнять параллельный поиск сразу по нескольким ключевым словам. Отлично подходит для пакетного поиска и сбора данных.

## Лицензия

Лицензировано по [MIT License](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
