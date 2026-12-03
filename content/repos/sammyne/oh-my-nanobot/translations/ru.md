# Персонализированная версия nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

Этот проект представляет собой персонализированную версию на базе [HKUDS/nanobot](https://github.com/HKUDS/nanobot), расширенную преимущественно за счёт встроенного навыка на основе [поиска Tavily](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search).

## 1. Окружение
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Быстрый старт

### 2.1. Сборка образа

```bash
bash dockerize.sh
```

### 2.2. Генерация шаблона конфигурации

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Настройка конфигурации

#### 2.3.1. .nanobot/config.json

Обновите параметры конфигурации по мере необходимости, обратив особое внимание на:
- `agents.default.model`
- [Необязательно] `channel` для включения канала
- `providers` конфигурации, от которых зависит сервис LLM

#### 2.3.2. .env
Добавьте следующий параметр конфигурации:

Параметр конфигурации | Описание
------|-----------
`TAVILY_API_KEY` | API-ключ, необходимый для сервиса поиска Tavily, который можно получить на https://app.tavily.com/home

### 2.4. Запуск шлюза

```bash
docker compose up -d nanobot-gateway
```

После этого вы сможете взаимодействовать с nanobot через настроенный канал.

## 3. Описание файлов
- Dockerfile и docker-compose.yml модифицированы на основе копии HKUDS/nanobot@v0.1.4.post2
- litellm-gateway — версия, использующая шлюз LiteLLM для балансировки нагрузки сервисов LLM

## 4. Ссылки
- https://github.com/HKUDS/nanobot
