<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents — репозиторий № 1 дня" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents: на пути к агентным финансовым исследованиям</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents исследует вопрос в терминале" width="100%">
</p>

## Быстрый старт

**1. Получите API-ключ**

- Зарегистрируйтесь в [Tauric Research](https://tauric.ai/signup).
- Создайте свой [Tauric API key](https://tauric.ai/settings/api-keys).

**2. Установите**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

Или через npm: `npm i -g @tauric/tradingagents`

**3. Запустите**

```bash
tradingagents
```

Начните агентные финансовые исследования вместе с Tauric!

## Модели

| Провайдер                                       | Что требуется                              |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | соответствующий API-ключ                   |
| Локальные модели (vLLM, Ollama)                 | адрес сервера и имя модели                 |
| ИИ-подписки (ChatGPT)                           | `tradingagents login chatgpt`              |

При использовании другого провайдера команда `/login` добавляет API-ключ Tauric для доступа к отчётности, финансовым документам и новостям. Подробнее см. в [docs/models.md](docs/models.md).

## Использование

Введите вопрос и нажмите Enter. Каждая цифра в ответе снабжена ссылкой на источник, а в конце приводится пронумерованный список источников.

| Команда   | Назначение                                                               |
| --------- | ------------------------------------------------------------------------ |
| `/`       | Открыть список команд                                                    |
| `/model`  | Выбрать модель и глубину рассуждений                                     |
| `/resume` | Продолжить предыдущую сессию                                             |
| `/export` | Сохранить последний ответ как PDF-отчёт или всю сессию в формате Markdown |
| `/copy`   | Скопировать последний ответ                                              |
| `/help`   | Показать все команды и горячие клавиши                                   |

Shift+Tab переключает в режим планирования, в котором агент сначала предлагает план исследования.

## Архитектура

<p align="center">
  <img src="assets/taxonomy.svg" alt="Что может вызывать TradingAgents: инструменты главного агента, инструменты данных и вычислений, специализированные агенты и навыки" width="100%">
</p>

## Агенты и навыки

Главный агент планирует исследование, собирает необходимые для ответа сведения с помощью инструментов данных и выполняет расчёты вычислительными инструментами. Для глубокого анализа он ставит задачи специализированным агентам, каждый из которых работает в собственном контексте:

| Агент                     | Область охвата                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| Анализ акций              | финансовая отчётность, официальные раскрытия, прогнозы, оценка, структура собственности и новости компании |
| Макростратегия            | рост, инфляция, ставки и кривая доходности, кредитный рынок, сектора, кросс-активная динамика |
| Количественный анализ     | доходность, волатильность, просадки, корреляция и бета, технические индикаторы           |
| Анализ рисков             | факторы возможных убытков по позиции и ранние сигналы их появления                       |

Для типовых видов исследований агент использует соответствующий навык:

| Область  | Навыки                                                                                   |
| -------- | ---------------------------------------------------------------------------------------- |
| Компании | краткий обзор компании, превью и разбор отчётности, анализ раскрытий, полный анализ      |
| Оценка   | DCF, сравнительная оценка, сценарный анализ                                              |
| Рынки    | макропрогноз, обзор рынка, сравнение динамики, обзор секторов, технический анализ        |
| Риски    | обзор портфеля, оценка рисков, проверка инвестиционного тезиса                           |

Вы можете добавлять собственные агенты и навыки в виде Markdown-файлов ([docs/usage.md](docs/usage.md)). TradingAgents проводит исследования и отвечает на вопросы, но не совершает торговых сделок.

## Документация

- [Установка](docs/install.md): установщик, npm, файлы релизов и обновления.
- [Использование](docs/usage.md): терминал, разовые вопросы, сессии, агенты и навыки, источники, синхронизация и ограничения.
- [Модели](docs/models.md): провайдеры, ключи, рассуждения и OpenAI-совместимые серверы.
- [Конфигурация](docs/configuration.md): файлы настроек и переменные окружения.

Чтобы сообщить об ошибке или открыть pull request, см. [CONTRIBUTING.md](CONTRIBUTING.md); чтобы сообщить об уязвимости безопасности — [SECURITY.md](SECURITY.md).

## Цитирование

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## Лицензия

Apache-2.0. См. [LICENSE](LICENSE).
