[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Посмотреть данные о производительности на Skylight](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="Панель управления Sure в две колонки (денежный поток, чистая стоимость активов, расходы и оттоки) рядом с ИИ-ассистентом, отвечающим на вопрос о сбережениях" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure: приложение для личных финансов для каждого

<b>Присоединяйтесь: [Discord](https://discord.gg/36ZGBsxYEK) • [Сайт](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> Этот репозиторий является форком сообщества ныне заброшенного проекта Maybe Finance. <br />
> Подробнее читайте в документе их [финального релиза](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0).

## Предыстория

Команда [Maybe Finance](https://github.com/maybe-finance/maybe) (архивный/заброшенный репозиторий) провела большую часть 2021–2022 годов, создавая полнофункциональное приложение для личных финансов и управления капиталом. Оно даже включало функцию «Ask an Advisor», которая связывала пользователей с настоящим сертифицированным финансовым консультантом (CFP/CFA) — и всё это входило в подписку.

Бизнес-модель не сработала, поэтому в середине 2023 года разработку приложения остановили.

Потратив почти 1 миллион долларов на разработку (сотрудники, подрядчики, поставщики данных, инфраструктура и т.д.), команда открыла исходный код приложения. Их целью было дать пользователям возможность бесплатно размещать его у себя — и со временем запустить облачную версию за небольшую плату.

Они действительно запустили эту облачную версию … ненадолго.

Это тоже не сработало — по крайней мере, как устойчивый B2C-бизнес — и вот мы здесь: поддерживаем форк силами сообщества, чтобы сохранить кодовую базу живой и посмотреть, куда она сможет развиться дальше.

Присоединяйтесь к нам!

## Хостинг Sure

Sure — это полностью рабочее приложение для личных финансов, которое можно [развернуть самостоятельно с помощью Docker](docs/hosting/docker.md).
К Sure можно обращаться через браузер, настольное приложение для macOS, мобильное приложение, API-клиенты и LLM-агентов. См. обзор [клиентов Sure](docs/clients.md).

## Форки и указание авторства

Этот репозиторий — форк сообщества архивного репозитория Maybe Finance.
Вы можете свободно делать форки под лицензией AGPLv3 — но мы будем рады, если вы останетесь и будете вносить вклад здесь.

Чтобы соблюдать правила и избежать проблем с товарными знаками:

- Обязательно включите оригинальную [лицензию AGPLv3](https://github.com/maybe-finance/maybe/blob/main/LICENSE) и чётко укажите в своём README, что ваш форк основан на Maybe Finance, но **не связан с Maybe Finance Inc. и не одобрен ею**.
- «Maybe» является товарным знаком Maybe Finance Inc., поэтому его использование в форках (как и логотипа) ЗАПРЕЩЕНО.

## Проблемы с производительностью

В приложениях с большим объёмом данных неизбежно возникают проблемы с производительностью. Мы настроили публичную панель мониторинга, показывающую проблемные запросы на демо-сайте вместе со стектрейсами, чтобы помочь в их отладке.

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

Мы очень приветствуем любой вклад, помогающий повысить производительность.

## Настройка локальной среды разработки

**Если вы хотите _самостоятельно разместить_ приложение, [прочитайте это руководство для начала](docs/hosting/docker.md).**
Скачайте compose-файлы из [последнего релиза](https://github.com/we-promise/sure/releases/latest), как указано в руководстве. Файлы `compose.example*.yml` в ветке `main` следуют за разработкой и могут требовать более новый образ, чем `stable`.

Приведённые ниже инструкции предназначены для разработчиков, которые хотят начать вносить вклад в приложение.

### Требования

- Требуемую версию Ruby смотрите в файле `.ruby-version`
- PostgreSQL 12 или новее (рекомендуется последняя стабильная версия)
- Redis > 5.4 (рекомендуется последняя стабильная версия)

### Начало работы
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

Откройте http://localhost:3000, чтобы увидеть приложение.

Если вы загрузили необязательные демо-данные, войдите со следующими учётными данными:

- Email: `user@example.com`
- Пароль: `Password1!`

Дальнейшие инструкции смотрите в руководствах ниже.

### Руководства по настройке

- [Настройка среды разработки на Mac](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Настройка среды разработки на Linux](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Настройка среды разработки на Windows](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers — посетите [это руководство](https://code.visualstudio.com/docs/devcontainers/containers)

### Установка в один клик

Render ожидает, что в каждой целевой ветке кнопки будет файл `render.yaml` в корне репозитория. Готовые для веток файлы Blueprint находятся в `branches/<branch-name>/render.yaml` в отдельном репозитории и могут быть скопированы в корень соответствующей ветки.

[![Sure на CoreHost: от US$2.30/мес.](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| Вариант | Что развёртывается | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Веб-приложение Sure, воркер Sidekiq, Render Postgres и Render Key Value. Токены ИИ намеренно оставлены пустыми. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | Sure с настройками ИИ на базе OpenAI, Postgres с поддержкой pgvector, Sidekiq и Render Key Value. Render запросит токен OpenAI. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | Sure с настройками внешнего ассистента плюс AlphaClaw, который управляет шлюзом OpenClaw на Render. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Развернуть Sure на Weeny Cloud](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## Лицензия и товарные знаки

И Maybe, и Sure распространяются по [лицензии AGPLv3](https://github.com/we-promise/sure/blob/main/LICENSE).
- «Maybe» — товарный знак Maybe Finance, Inc.
- «Sure» им не является и относится к этому форку сообщества.
