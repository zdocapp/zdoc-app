<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun — это фреймворк с открытым исходным кодом для тестирования мобильных приложений, QA и запуска ИИ-агентов на реальных устройствах Android и iOS.</strong><br>
  Он предоставляет агентам нативные мобильные инструменты для анализа состояния UI, понимания скриншотов, нажатий, свайпов, ввода текста, планирования многошаговых рабочих процессов и возврата результатов через CLI или Python API.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 Документация</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun — Дайте ИИ нативное управление физическими и виртуальными телефонами | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun автоматизирует телефон с помощью естественного языка" width="320">
</p>

- 🤖 Управляйте устройствами Android и iOS с помощью команд на естественном языке
- 🔀 Используйте OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter и OpenAI-совместимые модели
- 🧠 Выполняйте прямые задачи или включайте режим рассуждений (reasoning mode) для сложной многошаговой автоматизации
- 💻 Автоматизируйте из CLI, терминального UI, Docker или кода на Python
- 🐍 Расширяйте агентов пользовательскими инструментами, структурированным выводом, карточками приложений и учётными данными
- 📸 Объединяйте деревья доступности (accessibility trees) со скриншотами для визуального понимания
- 🫆 Отслеживайте выполнение с помощью Arize Phoenix или Langfuse

Используйте фреймворк, если хотите запускать агента на своей машине. Используйте [Mobilerun Cloud](https://cloud.mobilerun.ai), если вам нужно готовое решение для локальных телефонов или облачных виртуальных/физических устройств, управляемой инфраструктуры и API-рабочих процессов без запуска агента на локальной машине. [Посмотрите результаты наших бенчмарков](https://mobilerun.ai/benchmark).

## 🎯 Поддержка платформ

| Платформа | Поддержка | Настройка |
| --- | :---: | --- |
| Реальное устройство Android | ✅ | `adb` или приложение [Portal](https://github.com/droidrun/mobilerun-portal) |
| Эмулятор Android | ✅ | Запущенный эмулятор (`adb`) |
| Реальное устройство iOS | ✅ | [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) по USB |
| Симулятор iOS | ✅ | Приложение [iOS Portal](https://github.com/droidrun/ios-portal) |
| Android в [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Облачные или ваши собственные телефоны |
| iOS в [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Облачные или ваши собственные iPhone |

## 📦 Установка

> **Примечание:** Python 3.14 в настоящее время не поддерживается. Пожалуйста, используйте Python `>=3.11,<3.14`.

Установите Mobilerun с помощью [`uv`](https://docs.astral.sh/uv/):

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

Большинство провайдеров LLM включены по умолчанию. Для поддержки Anthropic установите дополнительную зависимость:

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 Быстрый старт

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

Перед началом убедитесь, что у вас установлен [ADB](https://developer.android.com/studio/releases/platform-tools) и имеется устройство Android с включёнными параметрами разработчика и отладкой по USB. Для iOS настройте [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) для iPhone или приложение [iOS Portal](https://github.com/droidrun/ios-portal) для симулятора.

### 1. Установите Portal на устройство

```bash
mobilerun setup
```

Эта команда устанавливает приложение Mobilerun Portal, включает его службу специальных возможностей и подготавливает устройство к локальному управлению.

### 2. Проверьте подключение

```bash
mobilerun ping
```

Вы должны увидеть подтверждение, что Portal установлен и доступен.

### 3. Настройте провайдера LLM

```bash
mobilerun configure
```

Мастер поможет выбрать провайдера, способ аутентификации и модель. Вы также можете использовать переменные окружения провайдеров, такие как `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` или `MINIMAX_API_KEY`.

### 4. Запустите первую команду

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

Полезные параметры запуска:

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

Прочитайте полную [документацию фреймворка](https://docs.mobilerun.ai/framework/quickstart).

## ⚙️ Возможности

- **CLI:** Запускайте разовые задачи на естественном языке, инспектируйте устройства, воспроизводите макросы и отлаживайте работу из терминала.
- **Python API:** Создавайте собственные сценарии мобильной автоматизации на Python и используйте пользовательские инструменты.
- **Поддержка Android и iOS:** Управляйте Android через приложение Portal, iPhone через `mobilerun-ios` или симулятором iOS через приложение iOS Portal.
- **Управление через Portal:** Используйте UI-деревья, скриншоты, ввод текста, жесты, запуск приложений и состояние устройства из среды выполнения Portal.
- **Режим Vision:** Отправляйте скриншоты в LLM с флагом `--vision` или используйте управление только по скриншотам с `--vision-only` (полезно для приложений без информации дерева доступности).
- **Режим Reasoning:** Используйте `--reasoning` для планирования «менеджер–исполнитель» на более длинных или сложных задачах.
- **Трассировка и телеметрия:** Отлаживайте выполнение с помощью Arize Phoenix, Langfuse, сохранённых траекторий и подробных логов.
- **Структурированный вывод:** Возвращайте структурированные данные из мобильных рабочих процессов.
- **Карточки приложений и пользовательские инструменты:** Добавляйте подсказки для конкретных приложений, чтобы агент лучше справлялся с вашими задачами.
- **Docker:** Запускайте Mobilerun в контейнере для воспроизводимых локальных сред.

## ☁️ Framework против Cloud

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| Лучше всего подходит для | Локального запуска агентов на вашей собственной машине и устройствах | Готового управления локальными телефонами, облачных реальных или виртуальных устройств, API-процессов и управляемых операций |
| Среда выполнения | Ваша машина | Инфраструктура под управлением Mobilerun |
| Интерфейс | CLI, Docker и Python API | Панель управления, REST API, SDK и облачные устройства |

Используйте фреймворк, когда вам нужен полный локальный контроль над средой выполнения агента. Используйте [Mobilerun Cloud](https://cloud.mobilerun.ai), когда вам нужны управляемые устройства, сценарии для парка устройств или облачные API без локального запуска агента. Подробнее см. в [обзоре фреймворка](https://docs.mobilerun.ai/framework/overview) и [облачной документации](https://docs.mobilerun.ai).

### Что выбрать?

- Выбирайте **Mobilerun Framework** для локального запуска агентов и контроля на уровне кода.
- Выбирайте **Mobilerun Cloud** для управляемых телефонов, API и масштабирования без локального запуска агентов.

### Типы облачных устройств

| Тип устройства | Что это | Лучше всего подходит для |
| --- | --- | --- |
| Personal | Ваше собственное оборудование, подключённое к Mobilerun Cloud | Быстрой автоматизации на принадлежащих вам устройствах |
| Cloud Phone (Облачный) | Мгновенно доступный облачный телефон | Масштабируемой облачной автоматизации |
| Physical Phone (Физический в облаке) | Реальное железо, не эмулятор | QA и сценариев, требующих поведения реального устройства (датчики, камера, push, платежи) |

### Запуск агента на Cloud Phone

Попросите агента протестировать процесс онбординга в вашем приложении: открыть приложение, пройти приветственные экраны, войти под тестовой учётной записью и убедиться, что загрузился главный экран. Наблюдайте за каждым шагом в реальном времени и анализируйте результаты для диагностики сбоев.

### Генерация лидов с Google Maps на Cloud Phone

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun генерирует бизнес-лиды с помощью Google Maps на облачном устройстве" width="800">
</a>

## 🧩 Навык для агента

Дайте Claude Code, Codex или другому coding-агенту прямое управление устройствами Android и iOS с помощью навыка [mobile-harness](https://github.com/droidrun/mobile-harness). Скопируйте и вставьте это в вашего агента:

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

Навык обучает агента управлять локальными устройствами (ADB, Portal, iPhone, симулятор iOS) и телефонами Mobilerun Cloud.

## 🎬 Демо-видео

### Бронирование жилья по промпту

Показывает многошаговую навигацию, ввод текста и рассуждение о состоянии приложения, пока Mobilerun ищет жильё.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun бронирует жильё по промпту" width="800">
</a>

### Поиск трендового контента

Показывает просмотр, навигацию по приложению и извлечение результатов из задачи на естественном языке.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun находит трендовый контент по промпту" width="800">
</a>

## 💡 Примеры использования

- QA мобильных приложений и регрессионное тестирование
- Пошаговые сценарии для нетехнических пользователей
- Автоматизация повторяющихся задач на мобильных устройствах
- Событийная автоматизация по расписанию, уведомлениям или пользовательским триггерам
- Извлечение данных из нативных мобильных приложений
- Параллельное тестирование одного и того же сценария на множестве устройств и версий ОС

## 🌐 Часть экосистемы Mobilerun

Mobilerun — это часть набора инструментов для управления реальными телефонами с помощью ИИ-агентов:

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**: Android-приложение, позволяющее управлять телефоном и автоматизировать его.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**: подключает iPhone по USB к этому фреймворку (`--local`) или к Mobilerun Cloud.
- **[iOS Portal](https://github.com/droidrun/ios-portal)**: iOS-приложение, позволяющее фреймворку управлять симулятором iOS.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**: навык для агентов, позволяющий Claude Code, Codex и OpenClaw управлять Android, iOS и облачными телефонами. Карточки приложений объясняют агенту, как работает каждое приложение, а общая память сохраняет накопленный опыт между задачами. Показывает 100% на AndroidWorld и 98.34% на iOSWorld ([результаты бенчмарков](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)**: облачные телефоны для ИИ-агентов. Облачные Android-телефоны и выделенные iPhone для тестирования и запуска агентов на реальных устройствах, с телефонными номерами и почтовыми ящиками, чтобы сквозные сценарии вроде входа и верификации работали в ваших приложениях, устройствами в разных регионах для локализованного тестирования, а также триггерами по расписанию и событиям. Управляйте через REST API, SDK для [Python](https://github.com/droidrun/mobilerun-sdk-python) и [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript) или MCP и наблюдайте за каждым шагом в реальном времени.

## 📚 Документация

- [Быстрый старт фреймворка](https://docs.mobilerun.ai/framework/quickstart)
- [Быстрый старт Mobilerun Cloud](https://docs.mobilerun.ai/quickstart)
- [Настройка устройств](https://docs.mobilerun.ai/framework/guides/device-setup)
- [Руководство по CLI](https://docs.mobilerun.ai/framework/guides/cli)
- [Справочник SDK](https://docs.mobilerun.ai/framework/sdk/reference)
- [Пользовательские инструменты](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Архитектура агента](https://docs.mobilerun.ai/framework/concepts/architecture)
- [Структурированный вывод](https://docs.mobilerun.ai/framework/features/structured-output)
- [Трассировка](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 Участие в разработке

Мы приветствуем любой вклад. Не стесняйтесь отправлять pull request или открывать issue.

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. Подробности см. в [LICENSE](./LICENSE).

## Проверки безопасности

Чтобы выявлять проблемы безопасности перед отправкой изменений, выполните:

```bash
bandit -r mobilerun
safety scan
```
