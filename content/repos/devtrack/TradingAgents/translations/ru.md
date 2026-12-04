<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: мультиагентный LLM-фреймворк для финансового трейдинга

> 🎉 **TradingAgents** официально выпущен! Мы получили множество запросов о нашей работе и хотим выразить благодарность за энтузиазм нашего сообщества.
>
> Поэтому мы решили полностью открыть исходный код фреймворка. Будем рады создавать значимые проекты вместе с вами!

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#фреймворк-tradingagents) | ⚡ [Установка и CLI](#установка-и-cli) | 🎬 [Демо](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Использование пакета](#пакет-tradingagents) | 🤝 [Участие в проекте](#участие-в-проекте) | 📄 [Цитирование](#цитирование)

</div>

## Фреймворк TradingAgents

TradingAgents — это мультиагентный торговый фреймворк, отражающий динамику реальных торговых компаний. За счет развертывания специализированных агентов на базе LLM — от фундаментальных аналитиков, экспертов по настроениям рынка и технических аналитиков до трейдера и команды управления рисками — платформа совместно оценивает рыночные условия и принимает торговые решения. Более того, эти агенты ведут динамические дискуссии для определения оптимальной стратегии.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Фреймворк TradingAgents предназначен для исследовательских целей. Торговые результаты могут зависеть от множества факторов, включая выбранные базовые языковые модели, температуру модели, торговые периоды, качество данных и другие недетерминированные факторы. [Он не является финансовой, инвестиционной или торговой рекомендацией.](https://tauric.ai/disclaimer/)

Наш фреймворк декомпозирует сложные торговые задачи на специализированные роли. Это обеспечивает надежный и масштабируемый подход к анализу рынка и принятию решений.

### Команда аналитиков
- Фундаментальный аналитик: оценивает финансовые показатели и метрики эффективности компаний, выявляя внутреннюю стоимость и потенциальные тревожные сигналы.
- Аналитик настроений: анализирует социальные сети и общественные настроения с помощью алгоритмов оценки тональности для определения краткосрочного рыночного настроя.
- Новостной аналитик: отслеживает мировые новости и макроэкономические индикаторы, интерпретируя влияние событий на рыночную ситуацию.
- Технический аналитик: использует технические индикаторы (такие как MACD и RSI) для выявления торговых паттернов и прогнозирования движения цен.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Команда исследователей
- Включает как «бычьих», так и «медвежьих» исследователей, которые критически оценивают выводы команды аналитиков. В ходе структурированных дебатов они сопоставляют потенциальную прибыль с сопутствующими рисками.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Агент-трейдер
- Объединяет отчеты аналитиков и исследователей для принятия обоснованных торговых решений. Он определяет время и объем сделок на основе комплексного анализа рынка.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Управление рисками и портфельный менеджер
- Непрерывно оценивает риски портфеля, анализируя рыночную волатильность, ликвидность и другие факторы риска. Команда управления рисками оценивает и корректирует торговые стратегии, передавая отчеты портфельному менеджеру для окончательного решения.
- Портфельный менеджер утверждает или отклоняет торговую заявку. При утверждении ордер отправляется на симулированную биржу и исполняется.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Установка и CLI

### Установка

Клонируйте TradingAgents:
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

Создайте виртуальное окружение в любом удобном менеджере окружений:
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

Установите зависимости:
```bash
pip install -r requirements.txt
```

### Необходимые API
Вам также понадобится FMP API для получения финансовых данных. Весь наш код реализован с использованием бесплатного тарифа.
Для доступа к LLM подключите **вашу учетную запись OpenAI через процесс входа** (см. ниже), а не указывайте ключ `OPENAI_API_KEY`.
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

По умолчанию фреймворк использует FMP для всех финансовых данных. Если вы предпочитаете использовать Finnhub, задайте `financial_data_provider` равным `finnhub` в конфигурации среды выполнения.


### Аутентификация и обнаружение моделей

Для использования CLI выполните вход в бэкенд аутентификации (device-code OAuth).

- **Предварительные требования**: наличие авторизованной учетной записи для целевого API. URL-адреса и учетные данные по умолчанию можно настроить через переменные окружения `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID` и `TRADINGAGENTS_SCOPE`.
- **Вход**: запустите `python -m cli.main login` (или `tradingagents login`, если установлено как пакет). Команда выведет URL подтверждения и откроет браузер (отключается параметром `--open-browser False`).
- **Хранение токенов**: клиент сначала сохраняет токены в **системный keyring**. Если keyring недоступен, они сохраняются в `~/.tradingagents/auth_tokens.json` с ограниченными правами доступа (`0600`).
- **Просмотр и выбор моделей**: после входа выполните `python -m cli.main models list`, чтобы получить каталог (`models list`). В таблице отображаются провайдеры, доступные модели и их возможности, что поможет выбрать модели для вашей конфигурации.

#### Чек-лист быстрого тестирования

1. **Инициализация окружения**
   - Создайте и активируйте виртуальное окружение (`conda` или `venv`), затем установите зависимости: `pip install -r requirements.txt`.
   - Экспортируйте ключ `FMP_API_KEY` (или настройте `financial_data_provider=finnhub`). Доступ к LLM осуществляется через **вашу подключенную учетную запись OpenAI** с помощью `python -m cli.main login`, без ключа `OPENAI_API_KEY`.

2. **Тестирование аутентификации device-code**
   - Запустите `python -m cli.main login --open-browser False`, чтобы отобразить URL и код подтверждения.
   - Введите код в браузере для авторизации приложения, затем убедитесь, что токен сохранен (в keyring или `~/.tradingagents/auth_tokens.json`).

3. **Проверка обнаружения моделей**
   - Выполните `python -m cli.main models list`, чтобы отобразить провайдеров, модели и возможности, доступные в вашей сессии.
   - Опционально: используйте `python -m cli.main models list --provider openai` для фильтрации, если настроено несколько бэкендов.

4. **Сквозное тестирование через CLI**
   - Запустите `python -m cli.main` и следуйте интерактивному интерфейсу (выбор тикера, даты, моделей, полученных на предыдущем шаге, глубины исследования и т. д.).
   - Убедитесь, что вызовы LLM используют сессию аутентификации (при действительном входе явный запрос API-ключа не появляется).

5. **Автоматические тесты (опционально)**
   - Выполните `pytest -q` для запуска набора модульных и интеграционных тестов. При необходимости вы можете мокировать сетевые вызовы с помощью предусмотренных в тестах переменных окружения.


### Использование CLI

Вы также можете сразу опробовать CLI, выполнив:
```bash
python -m cli.main
```
Появится экран, на котором можно выбрать нужные тикеры, дату, LLM, глубину исследования и другие параметры.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Откроется интерфейс, отображающий результаты по мере их загрузки и позволяющий отслеживать прогресс работы агента.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Пакет TradingAgents

### Детали реализации

Мы создали TradingAgents на базе LangGraph для обеспечения гибкости и модульности. В наших экспериментах мы используем `o1-preview` и `gpt-4o` в качестве LLM для глубокого и быстрого мышления соответственно. Однако в тестовых целях мы рекомендуем использовать `o4-mini` и `gpt-4.1-mini` для экономии средств, поскольку наш фреймворк выполняет **очень много** API-вызовов.

### Использование в Python

Чтобы использовать TradingAgents в своем коде, вы можете импортировать модуль `tradingagents` и инициализировать объект `TradingAgentsGraph()`. Метод `.propagate()` вернет итоговое решение. Вы можете запустить `main.py`, а ниже приведен краткий пример:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

Вы также можете изменить конфигурацию по умолчанию, чтобы задать собственный выбор LLM, количество раундов дебатов и т. д.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> Для `online_tools` мы рекомендуем включать их при экспериментах, так как они обеспечивают доступ к данным в реальном времени. Офлайн-инструменты агентов используют кэшированные данные из нашей **Tauric TradingDB** — курируемого набора данных, который мы применяем для бэктестинга. В настоящее время мы дорабатываем этот датасет и планируем вскоре выпустить его вместе с нашими следующими проектами. Следите за новостями!

Полный список параметров конфигурации доступен в `tradingagents/default_config.py`.

## Участие в проекте

Мы приветствуем вклад сообщества! Будь то исправление ошибок, улучшение документации или предложение новой функции — ваша помощь делает проект лучше. Если вам интересна эта область исследований, присоединяйтесь к нашему открытому исследовательскому сообществу в сфере финансового ИИ [Tauric Research](https://tauric.ai/).

### Запуск тестов

После установки зависимостей пакета вы можете запустить модульные тесты:

```bash
pip install pytest
pytest
```

## Цитирование

Пожалуйста, сошлитесь на нашу работу, если *TradingAgents* оказался для вас полезным :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
