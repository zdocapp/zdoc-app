<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot: десктопный ИИ-агент с открытым исходным кодом

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**ИИ со своим собственным компьютером для выполнения ваших задач**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 Сайт](https://bytebot.ai) • [📚 Документация](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## Что такое десктопный агент?

Десктопный агент — это ИИ, у которого есть собственный компьютер. В отличие от браузерных агентов или традиционных инструментов RPA, Bytebot поставляется с полноценным виртуальным рабочим столом, где он может:

- Использовать любые приложения (браузеры, почтовые клиенты, офисные пакеты, IDE)
- Скачивать и организовывать файлы в собственной файловой системе
- Входить на сайты и в приложения с помощью менеджеров паролей
- Читать и обрабатывать документы, PDF и таблицы
- Выполнять сложные многошаговые рабочие процессы в разных программах

Представьте его как виртуального сотрудника за собственным компьютером, который видит экран, двигает мышью, печатает на клавиатуре и выполняет задачи так же, как человек.

## Зачем давать ИИ собственный компьютер?

Когда у ИИ есть доступ к полноценной среде рабочего стола, открываются возможности, недоступные для браузерных агентов или API-интеграций:

### Полная автономность выполнения задач

Дайте Bytebot задачу вроде «Скачай все счета с наших порталов поставщиков и разложи их по папке», и он:

- Откроет браузер
- Перейдёт на каждый портал
- Пройдёт аутентификацию (включая 2FA через менеджеры паролей)
- Скачает файлы в локальную файловую систему
- Организует их в папке

### Обработка документов

Загружайте файлы прямо на рабочий стол Bytebot, и он сможет:

- Считывать целые PDF в свой контекст
- Извлекать данные из сложных документов
- Сопоставлять информацию между несколькими файлами
- Создавать новые документы на основе анализа
- Работать с форматами, недоступными для API

### Использование реальных приложений

Bytebot не ограничен веб-интерфейсами. Он может:

- Использовать десктопные приложения вроде текстовых редакторов, VS Code или почтовых клиентов
- Запускать скрипты и консольные утилиты
- Устанавливать новое ПО по мере необходимости
- Настраивать приложения под конкретные рабочие процессы

## Быстрый старт

### Развёртывание за 2 минуты

**Вариант 1: Railway (Самый простой)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

Просто нажмите и добавьте API-ключ вашего ИИ-провайдера.

**Вариант 2: Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[Полное руководство по развёртыванию →](https://docs.bytebot.ai/quickstart)

## Как это работает

Bytebot состоит из четырёх интегрированных компонентов:

1. **Виртуальный рабочий стол**: Полноценная среда Ubuntu Linux с предустановленными приложениями
2. **ИИ-агент**: Понимает ваши задачи и управляет рабочим столом для их выполнения
3. **Интерфейс задач**: Веб-UI, где вы создаёте задачи и наблюдаете за работой Bytebot
4. **API**: REST-эндпоинты для программного создания задач и управления рабочим столом

### Ключевые возможности

- **Задачи на естественном языке**: Просто опишите, что нужно сделать
- **Загрузка файлов**: Перетаскивайте файлы в задачи, чтобы Bytebot их обработал
- **Просмотр рабочего стола в реальном времени**: Наблюдайте за работой Bytebot вживую
- **Режим перехвата управления (Takeover)**: Берите управление на себя, когда нужно помочь или что-то настроить
- **Поддержка менеджеров паролей**: Устанавливайте 1Password, Bitwarden и т.д. для автоматического входа
- **Постоянная среда**: Устанавливайте программы, и они сохранятся для будущих задач

## Примеры задач

### Базовые примеры

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### Обработка документов

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### Межпрограммные рабочие процессы

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## Программное управление

### Создание задач через API

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### Прямое управление рабочим столом

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[Полная документация API →](https://docs.bytebot.ai/api-reference/introduction)

## Настройка десктопного агента

### 1. Разверните Bytebot

Используйте один из способов развёртывания выше, чтобы запустить Bytebot.

### 2. Настройте рабочий стол

Используйте вкладку Desktop в UI, чтобы:

- Установить дополнительные нужные программы
- Настроить менеджеры паролей для аутентификации
- Настроить приложения под свои предпочтения
- Войти на сайты, к которым у Bytebot должен быть доступ

### 3. Начните ставить задачи

Создавайте задачи на естественном языке и наблюдайте, как Bytebot выполняет их на настроенном рабочем столе.

## Сценарии использования

### Автоматизация бизнес-процессов

- Обработка счетов и извлечение данных
- Синхронизация данных между несколькими системами
- Генерация отчётов из нескольких источников
- Проверка соответствия требованиям на разных платформах

### Разработка и тестирование

- Автоматизированное UI-тестирование
- Кроссбраузерная проверка совместимости
- Создание документации со скриншотами
- Проверка деплоя кода

### Исследования и анализ

- Конкурентный анализ на сайтах
- Сбор данных из нескольких источников
- Анализ и суммаризация документов
- Подготовка маркетинговых исследований

## Архитектура

Bytebot построен на базе:

- **Рабочий стол**: Ubuntu 22.04 с XFCE, Firefox, VS Code и другими инструментами
- **Агент**: Сервис на NestJS, координирующий ИИ и действия на рабочем столе
- **UI**: Приложение на Next.js для управления задачами
- **Поддержка ИИ**: Работает с Anthropic Claude, OpenAI GPT, Google Gemini
- **Развёртывание**: Docker-контейнеры для простого самостоятельного хостинга

## Зачем разворачивать у себя?

- **Конфиденциальность данных**: Всё работает на вашей собственной инфраструктуре
- **Полный контроль**: Настраивайте среду рабочего стола под свои задачи
- **Без ограничений**: Используйте собственные API-ключи ИИ без ограничений платформ
- **Гибкость**: Устанавливайте любое ПО, подключайтесь к любым системам

## Расширенные возможности

### Различные провайдеры ИИ

Используйте любого провайдера ИИ через нашу [интеграцию с LiteLLM](https://docs.bytebot.ai/deployment/litellm):

- Azure OpenAI
- AWS Bedrock
- Локальные модели через Ollama
- Более 100 других провайдеров

### Корпоративное развёртывание

Развёртывание в Kubernetes с помощью Helm:

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[Руководство по корпоративному развёртыванию →](https://docs.bytebot.ai/deployment/helm)

## Сообщество и поддержка

- **Discord**: [Присоединяйтесь к нашему сообществу](https://discord.com/invite/d9ewZkWPTP) для помощи и обсуждений
- **Документация**: Подробные руководства на [docs.bytebot.ai](https://docs.bytebot.ai)
- **GitHub Issues**: Сообщайте об ошибках и предлагайте новые функции

## Участие в разработке

Мы приветствуем любой вклад! Будь то:

- 🐛 Исправление ошибок
- ✨ Новые функции
- 📚 Улучшение документации
- 🌐 Переводы

Пожалуйста:

1. Сначала проверьте существующие [issues](https://github.com/bytebot-ai/bytebot/issues)
2. Откройте issue для обсуждения крупных изменений
3. Отправляйте PR с понятным описанием
4. Присоединяйтесь к нашему [Discord](https://discord.com/invite/d9ewZkWPTP) для обсуждения идей

## Лицензия

Bytebot — проект с открытым исходным кодом под лицензией Apache 2.0.

---

<div align="center">

**Дайте вашему ИИ собственный компьютер. Посмотрите, на что он способен.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>Создано [Tantl Labs](https://tantl.com) и сообществом открытого ПО</sub>

</div>
