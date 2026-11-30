<div align="center">

<h1>Dish AI Commit Gen</h1>

Мощное расширение для VSCode, использующее технологии ИИ для генерации стандартизированных сообщений коммитов Git/SVN. Поддерживает множество ИИ-провайдеров с интеллектуальным анализом кода и семантическим индексированием.

[Сообщить об ошибке][github-issues-link] · [Предложить функцию][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **Почему выбирают нас?** По сравнению с другими инструментами для ИИ-коммитов, мы обеспечиваем самую полную поддержку ИИ-провайдеров, передовой семантический анализ кода и многомерную интеллектуальную генерацию, что делает нас лучшим выбором для разработчиков.

## 🚀 Обзор ключевых возможностей

- **Генерация коммитов на базе ИИ**: Интеллектуальное создание сообщений коммитов на основе изменений кода с учетом контекста
- **Поддержка нескольких СКВ**: Работает с системами контроля версий Git и SVN
- **Более 20 ИИ-провайдеров**: OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI и другие (включая бесплатные варианты, локальное развертывание с Ollama и корпоративные решения, такие как Azure OpenAI, Vertex AI, Cloudflare Workers AI)
- **Семантический анализ кода**: Tree-sitter + векторная база данных Qdrant для предоставления точного контекста при генерации сообщений коммитов
- **Многоязычная поддержка**: 19 языков, включая английский и китайский
- **Стандартизированный формат коммитов**: Следует спецификации Conventional Commits с интеллектуальным подбором эмодзи
- **Генерация описаний PR**: Автоматическая генерация заголовков и описаний PR на основе истории коммитов
- **Генерация имен веток**: Умное именование веток на основе требований или изменений кода
- **Генерация еженедельных отчетов**: Сводки о проделанной работе и отслеживание прогресса с помощью ИИ
- **Код-ревью**: Проверка кода с помощью ИИ и подробной обратной связью
- **Интерактивный чат-интерфейс**: Генерация коммитов в реальном времени на естественном языке
- **Динамический интерфейс настроек**: Автоматически генерируемый интерфейс конфигурации на основе схемы
- **Поддержка нескольких репозиториев**: Работа с несколькими репозиториями в одном рабочем пространстве

## 🎯 Уникальные преимущества перед конкурентами

### 1. **Самая полная поддержка ИИ-провайдеров**
- Поддержка более 10 основных ИИ-сервисов, включая бесплатные варианты
- Переключение между различными моделями ИИ в один клик для решения разных задач

### 2. **Интеллектуальный семантический анализ**
- Передовое семантическое индексирование кода на базе tree-sitter
- Более точное понимание изменений кода и контекстный анализ

### 3. **Многомерная интеллектуальная генерация**
- Генерирует не только сообщения коммитов, но и поддерживает описания PR, имена веток и еженедельные отчеты
- Комплексное решение для задач документирования разработчиков

### 4. **Корпоративные возможности**
- Поддержка систем контроля версий SVN и Git
- Динамический интерфейс конфигурации, подходящий для командной работы
- Комплексная обработка ошибок и механизмы обратной связи с пользователем

## ✨ Что нового

- **Генерация описаний PR**: Автоматическая генерация заголовков и описаний PR на основе истории коммитов Git.
- **Семантическое индексирование и поиск по коду**: Использует `tree-sitter` и векторную базу данных (Qdrant) для семантического индексирования кодовой базы, обеспечивая более богатый контекст для генерации сообщений коммитов и код-ревью.
- **Режим Function Calling**: Экспериментальная функция, генерирующая структурированные сообщения коммитов с помощью возможностей вызова функций (function-calling) ИИ.
- **Динамический интерфейс настроек**: Интерфейс настроек плагина теперь генерируется динамически на основе определений конфигурации, предлагая более гибкие и подробные параметры.

## Возможности

### 🤖 Всесторонняя поддержка ИИ-провайдеров

Наше расширение поддерживает более 20 ИИ-провайдеров, что делает его самым полным генератором сообщений коммитов на базе ИИ:

| Категория | Провайдеры | Ключевые особенности | Лучше всего подходит для |
|----------|-----------|--------------|----------|
| **Премиум ИИ** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | Высочайшее качество, новейшие модели | Продакшн, высокие требования к качеству |
| **Локальное развертывание** | Ollama, LM Studio | Более 100 моделей с открытым исходным кодом, полная конфиденциальность | Среды с чувствительными данными, автономная работа |
| **Интеграция с VSCode** | GitHub Copilot | Встроенный ИИ-сервис VSCode | Подписчики Copilot |
| **Китайские ИИ-сервисы** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | Отличная обработка китайского языка, корпоративная поддержка | Пользователи из Китая, корпоративные приложения |
| **Международные сервисы** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | Глобальный охват, разнообразный выбор моделей | Международные команды, гибкость выбора моделей |
| **Корпоративные решения** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | Безопасность и соответствие требованиям корпоративного уровня | Крупные организации, требования комплаенса |
| **Открытый исходный код** | Together AI, X.AI (Grok), Groq, Prem AI | Экономичность, поддержка сообщества | Экономные пользователи, проекты с открытым исходным кодом |

#### 🆓 Бесплатные модели ИИ

- **Zhipu AI (GLM-4-Flash)**: Фиксированная ежемесячная бесплатная квота ([Получить API-ключ](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI**: 1500 бесплатных запросов в день ([Получить API-ключ](https://makersuite.google.com/app/apikey))
- **Ollama**: Полностью бесплатное локальное развертывание с более чем 100 моделями
- **LM Studio**: Бесплатный хостинг и управление локальными моделями

### 📝 Поддержка систем контроля версий

- **Git**: Полная поддержка репозиториев Git с расширенными возможностями
- **SVN**: Полная интеграция с SVN и генерацией сообщений коммитов
- **Несколько репозиториев**: Работа с несколькими репозиториями в одном рабочем пространстве
- **Смешанные среды**: Бесшовная работа как с Git-, так и с SVN-проектами

### 📊 Генерация еженедельных отчетов

- **Сводки на базе ИИ**: Автоматическая генерация подробных еженедельных отчетов о работе
- **Отслеживание прогресса**: Анализ истории коммитов и изменений кода для подведения итогов
- **Настраиваемые шаблоны**: Создание персонализированных форматов и структур отчетов
- **Поддержка нескольких провайдеров**: Использование любого поддерживаемого ИИ-провайдера для генерации отчетов
- **Параметры экспорта**: Генерация отчетов в различных форматах для удобного обмена

### 🌿 Генерация имен веток

- **Умное именование веток**: Автоматическая генерация стандартизированных имен веток на основе требований
- **Несколько режимов ввода**: Генерация на основе описаний функций или изменений кода
- **Соглашения об именовании**: Поддержка различных шаблонов и форматов именования веток
- **Интеграция с ИИ**: Бесшовная интеграция со всеми поддерживаемыми ИИ-провайдерами
- **Единообразие в команде**: Обеспечение единого стиля именования веток в командах разработки

### 🧠 Расширенный анализ кода и семантическое индексирование

- **Интеграция с Tree-sitter**: Глубокий парсинг и анализ кода для более чем 30 языков программирования
- **Векторная база данных**: Семантическое индексирование кода на базе Qdrant для интеллектуального понимания контекста
- **Извлечение семантических блоков**: Определение и извлечение функций, классов, интерфейсов и методов
- **Интеллектуальный сбор контекста**: Автоматический анализ изменений кода и формирование контекста
- **Поддержка нескольких эмбеддингов**: OpenAI, Ollama и OpenAI-совместимые сервисы эмбеддингов
- **Инкрементальное индексирование**: Умное обновление только измененных файлов для повышения производительности

### 🎨 Современный интерфейс WebView

- **Интерактивный чат-интерфейс**: Генерация сообщений коммитов в реальном времени в диалоге на естественном языке
- **Динамический интерфейс настроек**: Автоматически генерируемый интерфейс конфигурации на основе определений схемы
- **Поддержка тем**: Переключение светлой и темной тем с интеграцией в VS Code
- **Адаптивный дизайн**: Современный интерфейс на базе React со стилизацией Tailwind CSS
- **Предпросмотр в реальном времени**: Возможность просмотра и редактирования сообщений коммитов в реальном времени
- **Интеграция с палитрой команд**: Быстрый доступ ко всем функциям через палитру команд VSCode

### ⚙️ Конфигурация корпоративного уровня

- **Динамическая конфигурация**: Настройки на основе схем с автоматической проверкой
- **Выбор модели**: Быстрое переключение ИИ-провайдера и модели с обновлением в реальном времени
- **Статистика токенов**: Полное отслеживание использования и контроль затрат
- **Пользовательские промпты**: Персонализированные системные промпты для разных сценариев и задач
- **Интеграция с рабочим пространством**: Управление и наследование конфигураций для конкретных проектов
- **Проверка конфигурации**: Автоматическая проверка настроек и API-ключей

### 🌍 Многоязычная генерация сообщений коммитов

Поддерживает следующие 19 языков:

- Упрощенный китайский (简体中文)
- Традиционный китайский (繁體中文)
- Японский (日本語)
- Корейский (한국어)
- Чешский (Čeština)
- Немецкий (Deutsch)
- Французский (Français)
- Итальянский (Italiano)
- Нидерландский (Nederlands)
- Португальский (Português)
- Вьетнамский (Tiếng Việt)
- Английский (English)
- Испанский (Español)
- Шведский (Svenska)
- Русский (Русский)
- Индонезийский (Bahasa Indonesia)
- Польский (Polski)
- Турецкий (Türkçe)
- Тайский (ไทย)

### 🎨 Соответствие Conventional Commits

Генерирует сообщения коммитов в соответствии со спецификацией [Conventional Commits](https://www.conventionalcommits.org/):

- Формат сообщения коммита:

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- Поддерживаемые типы коммитов:

  - `feat`: Новая функция
  - `fix`: Исправление ошибки
  - `docs`: Изменения в документации
  - `style`: Правки стиля кода
  - `refactor`: Рефакторинг кода
  - `perf`: Улучшение производительности
  - `test`: Изменения, связанные с тестами
  - `build`: Изменения, связанные со сборкой
  - `ci`: Изменения, связанные с CI/CD
  - `chore`: Прочие изменения
  - `revert`: Откат коммитов

- Автоматическое определение области (Scope):

  - Автоматически определяется на основе путей измененных файлов
  - Умная категоризация при изменении нескольких файлов
  - Настраиваемые правила области через конфигурацию

- Поддержка критических изменений (Breaking Changes):

  - Отметка критических изменений с помощью `!`
  - Подробное описание влияния в теле коммита
  - Пример: `feat!: Restructure authentication system`

- Интеллектуальная генерация описаний:
  - Автоматический анализ изменений кода
  - Выделение ключевых точек модификации
  - Формирование четких и лаконичных описаний

### 😄 Автоматическое добавление эмодзи

- Автоматически добавляет эмодзи в сообщения коммитов
- Можно включить или отключить через конфигурацию:

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- Эмодзи автоматически сопоставляются с типами коммитов:
  - ✨ feat: Новые функции
  - 🐛 fix: Исправления ошибок
  - 📝 docs: Документация
  - 💄 style: Стилизация
  - ♻️ refactor: Рефакторинг
  - ⚡️ perf: Производительность
  - ✅ test: Тестирование
  - 🔧 chore: Прочие изменения

### 📊 Возможности анализа кода

- Интеллектуальный анализ различий (diff) в коде
- Автоматическое упрощение сложных изменений кода
- Сохранение ключевой контекстной информации

### 🔄 Поддержка коммитов слияния (Merge Commit)

Включив параметр enableMergeCommit, вы можете:

- Объединять изменения из нескольких связанных файлов в одно сообщение коммита
- Автоматически анализировать связи между файлами
- Генерировать более лаконичные записи коммитов

### 📋 Сообщения коммитов только с заголовком

Отключив параметр enableBody, вы можете:

- Генерировать сообщения коммитов только со строкой заголовка (без тела сообщения)
- Делать историю коммитов более компактной
- Сосредоточиться на основной информации

Включение/отключение через конфигурацию:

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 Шаблоны еженедельных отчетов

Генерация еженедельных отчетов поддерживает пользовательские шаблоны:

- Настройка промптов через параметр systemPrompt
- Группировка по проектам/задачам
- Настройка формата отчета и ключевого содержания

### 🚀 Генерация описаний PR

- **Автоматическая генерация описаний PR**: Автоматически генерирует заголовки и описания PR на основе истории коммитов Git.
- **Поддержка нескольких ИИ-провайдеров**: Поддерживает множество ИИ-провайдеров для генерации сводок.
- **Настраиваемость**: Настраиваемые шаблоны сводок.

### 🧠 Семантическое индексирование и поиск по коду

- **Семантическое индексирование**: Использует `tree-sitter` и векторную базу данных (Qdrant) для семантического индексирования кодовой базы.
- **Улучшение контекста**: Предоставляет более богатый контекст для генерации сообщений коммитов и код-ревью.
- **Поддержка нескольких сервисов эмбеддингов**: Поддерживает различные сервисы эмбеддингов, такие как Ollama и Qdrant.

### 📞 Режим Function Calling

- **Структурированные коммиты**: Экспериментальная функция, генерирующая структурированные сообщения коммитов с помощью возможностей вызова функций (function-calling) ИИ.
- **Интеграция инструментов**: Позволяет модели ИИ возвращать структурированные данные сообщения коммита через указанные инструменты.

### ⚙️ Динамический интерфейс настроек

- **Динамическая генерация**: Интерфейс настроек плагина теперь генерируется динамически на основе определений конфигурации.
- **Гибкая настройка**: Предоставляет более гибкие и подробные параметры конфигурации.

### 📢 Системные уведомления

- **Мгновенная обратная связь**: Получайте системные уведомления при успешной генерации сообщений коммитов или еженедельных отчетов.
- **Кроссплатформенность**: Использует `node-notifier` для поддержки нативных уведомлений в macOS, Windows и Linux.
- **Зависимости**: Эта функция зависит от нативных системных библиотек. Убедитесь, что в вашей системе установлены необходимые компоненты для корректной работы уведомлений (например, `SnoreToast` в Windows, `terminal-notifier` в macOS).

## Конфигурация

| Параметр | Тип | По умолчанию | Описание |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | Язык сообщений коммитов |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | Пользовательский системный промпт |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | ИИ-провайдер |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | Модель ИИ |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | API-ключ OpenAI |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | Базовый URL API OpenAI |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | API-ключ Zhipu AI |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | API-ключ DashScope |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | API-ключ Doubao |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | Базовый URL API Ollama |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | API-ключ Gemini AI |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | API-ключ Deepseek AI |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | API-ключ SiliconFlow |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | API-ключ OpenRouter |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | Включить упрощение содержимого diff |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | Разрешить объединение изменений нескольких файлов в один коммит |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | Использовать эмодзи в сообщениях коммитов |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | Включать тело сообщения в коммиты |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | Пользовательский системный промпт для еженедельных отчетов |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | Пользовательский системный промпт для описаний PR |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | Включить семантическое индексирование кода |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | Провайдер эмбеддингов для индексирования кода |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | Модель эмбеддингов для индексирования кода |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | URL векторной базы данных Qdrant |

### Команды

| ID команды | Категория | Заголовок | Описание |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | Выбрать модель ИИ для генерации сообщений коммитов |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | Сгенерировать еженедельный отчет о работе с помощью ИИ |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | Сгенерировать стандартизированное имя ветки на основе описания требований |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | Сгенерировать сообщение коммита, соответствующее спецификации |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | Код-ревью с помощью ИИ |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Сгенерировать описание PR на основе истории коммитов Git |

## Инструкции по настройке

1. Конфигурация OpenAI

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Конфигурация Ollama

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. Конфигурация VSCode

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Конфигурация Deepseek AI

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. Конфигурация SiliconFlow

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. Конфигурация OpenRouter

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 Как использовать

- Выберите файл для отправки в диспетчере исходного кода
- Нажмите на значок «Dish AI Commit» в строке заголовка диспетчера исходного кода
- Или выполните команду «Dish AI Commit» в палитре команд
- ИИ автоматически сгенерирует сообщение коммита, соответствующее спецификациям

## 📥 Установка

1. Найдите «Dish AI Commit» в магазине расширений VS Code
2. Нажмите, чтобы установить
3. Перезапустите VS Code
4. Настройте параметры ИИ-сервиса в соответствии с реальными потребностями

## 📝 Список изменений

Подробную историю версий см. в файле [CHANGELOG.md](CHANGELOG.md).

## 📋 Требования к зависимостям

- VS Code 1.80.0+
- [Инструмент командной строки SVN](http://subversion.apache.org/packages.html)
- SVN SCM (необязательно) — установите [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai), если вам нужно вводить сообщения коммитов в поле ввода SCM в VSCode
  - Загрузите последнюю версию расширения SVN SCM со [страницы релизов](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)
- Git SCM (необязательно) — установите [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git), если вам нужно вводить сообщения коммитов в поле ввода SCM в VSCode
- Действующая конфигурация ИИ-сервиса (API-ключ OpenAI или сервис Ollama)

## 💡 Часто задаваемые вопросы

- Убедитесь, что инструмент командной строки SVN правильно установлен и доступен
- Убедитесь, что расширение SVN SCM правильно установлено и включено
- Настройте правильные параметры ИИ-сервиса
- Убедитесь, что сеть имеет доступ к выбранному ИИ-сервису

## 🛠️ Руководство для разработчиков

Вы можете использовать Github Codespaces для онлайн-разработки:

[![github-codespace][github-codespace-shield]][github-codespace-link]

Кроме того, вы можете клонировать репозиторий и выполнить следующую команду для локальной разработки:

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

Откройте папку проекта в VSCode. Нажмите F5, чтобы запустить проект. Откроется новое окно Extension Development Host и запустится расширение.

## 🤝 Руководство по внесению вклада

Мы приветствуем любые формы вклада, включая, помимо прочего:

- Отправка [Issues][github-issues-link] для сообщений об ошибках
- Предложение новых функций
- Отправка Pull Request для улучшения кода
- Улучшение документации

Перед отправкой PR убедитесь, что:

1. Код протестирован

2. Соответствующие документы обновлены

3. Соблюдены спецификации кода проекта

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 Спасибо нашим участникам

[![][github-contrib-shield]][github-contrib-link]

## 🙏 Благодарности

Этот проект вдохновлен и ссылается на следующие замечательные проекты с открытым исходным кодом:

- [svn-scm](https://github.com/JohnstonCode/svn-scm) — управление исходным кодом SVN для VSCode
- [vscode](https://github.com/microsoft/vscode) — редактор Visual Studio Code
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) — расширенные возможности Git для VSCode
- [ai-commit](https://github.com/Sitoi/ai-commit) — генерация сообщений коммитов Git с помощью ИИ
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) — функции ИИ-чата на базе Copilot

## 📄 Лицензия

Этот проект распространяется под лицензией [MIT](./LICENSE).

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
