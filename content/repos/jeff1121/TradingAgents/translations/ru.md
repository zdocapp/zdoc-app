<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Мультиагентный LLM-фреймворк для финансовой торговли

## Последние новости
- [2026-03] Вышел **TradingAgents v0.2.2**: добавлена поддержка моделей GPT-5.4/Gemini 3.1/Claude 4.6, пятибалльная шкала оценки, OpenAI Responses API, Anthropic effort control и улучшения кроссплатформенной стабильности.
- [2026-02] Вышел **TradingAgents v0.2.0**: добавлена поддержка нескольких LLM-провайдеров (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) и улучшена архитектура системы.
- [2026-01] Опубликован [технический отчёт](https://arxiv.org/abs/2509.11420) по **Trading-R1**, скоро выйдет [Terminal](https://github.com/jeff1121/Trading-R1).

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents** официально вышел! Мы получили множество вопросов об этом проекте и искренне благодарим сообщество за горячую поддержку.
>
> Поэтому мы решили полностью открыть исходный код фреймворка. Будем рады создавать значимые проекты вместе с вами!

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [Установка и CLI](#安裝與-cli) | 🎬 [Демо](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Использование пакета](#tradingagents-套件) | 🤝 [Участие в проекте](#貢獻) | 📄 [Цитирование](#引用)

</div>

## Фреймворк TradingAgents

TradingAgents — это мультиагентный торговый фреймворк, моделирующий работу реальных торговых компаний. Развёртывая специализированных агентов на базе LLM — от фундаментальных аналитиков, экспертов по рыночным настроениям и технических аналитиков до трейдеров и команд риск-менеджмента — платформа совместно оценивает рыночную обстановку и помогает принимать торговые решения. Кроме того, агенты ведут динамические дискуссии для поиска оптимальной стратегии.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Фреймворк TradingAgents разработан исключительно для исследовательских целей. Результаты торговли могут различаться в зависимости от множества факторов, включая выбранные базовые языковые модели, параметр температуры модели, торговый период, качество данных и другие неопределённости. [Данный фреймворк не является финансовой, инвестиционной или торговой рекомендацией.](https://tauric.ai/disclaimer/)

Наш фреймворк декомпозирует сложные торговые задачи на специализированные роли, обеспечивая надёжный и масштабируемый анализ рынка и принятие решений.

### Команда аналитиков
- Фундаментальный аналитик: оценивает финансовое состояние компаний и показатели эффективности, выявляя внутреннюю стоимость и потенциальные риски.
- Аналитик настроений: использует алгоритмы оценки тональности для анализа соцсетей и общественных настроений, отслеживая краткосрочный рыночный настрой.
- Новостной аналитик: отслеживает мировые новости и макроэкономические индикаторы, интерпретируя влияние событий на рыночную ситуацию.
- Технический аналитик: применяет технические индикаторы (такие как MACD и RSI) для выявления торговых паттернов и прогнозирования движения цен.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Команда исследователей
- Состоит из «бычьих» (bullish) и «медвежьих» (bearish) исследователей, которые критически оценивают выводы команды аналитиков. В ходе структурированных дебатов они балансируют потенциальную доходность и сопутствующие риски.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Агент-трейдер
- Обобщает отчёты аналитиков и исследователей для принятия взвешенных торговых решений. Опираясь на комплексный анализ рынка, определяет время и объём сделок.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Риск-менеджмент и портфельный менеджер
- Непрерывно контролирует риски портфеля, оценивая волатильность рынка, ликвидность и другие факторы риска. Команда риск-менеджмента оценивает и корректирует торговые стратегии, передавая отчёт портфельному менеджеру для окончательного решения.
- Портфельный менеджер утверждает или отклоняет торговые предложения. После утверждения ордера отправляются на симулированную биржу и исполняются.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Установка и CLI

### Установка

Клонируйте репозиторий TradingAgents:
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

Создайте виртуальное окружение с помощью предпочитаемого менеджера окружений и установите пакет:

**Рекомендуется: использовать uv (быстрее всего)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**Или использовать conda**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### Необходимые API

TradingAgents поддерживает несколько LLM-провайдеров. Задайте API-ключи для выбранных вами провайдеров:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Чтобы использовать локальную модель, задайте в конфигурации `llm_provider` значение `"ollama"` для работы с Ollama.

Либо скопируйте `.env.example` в `.env` и заполните свои ключи:
```bash
cp .env.example .env
```

### Использование CLI

Запустите интерактивный CLI:
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
Вы увидите экран, на котором можно выбрать тикер акции, дату анализа, LLM-провайдера, глубину исследования и другие параметры.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Интерфейс отображает результаты загрузки в реальном времени, позволяя отслеживать ход выполнения агентов.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Пакет TradingAgents

### Детали реализации

Мы создали TradingAgents на базе LangGraph для обеспечения гибкости и модульности. Фреймворк поддерживает множество LLM-провайдеров: OpenAI, Google, Anthropic, xAI, OpenRouter и Ollama.

### Использование в Python

Чтобы использовать TradingAgents в своём коде, импортируйте модуль `tradingagents` и инициализируйте объект `TradingAgentsGraph()`. Функция `.propagate()` вернёт результат решения. Вы можете запустить `main.py`, ниже приведён простой пример:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Вы также можете изменить конфигурацию по умолчанию, чтобы настроить выбор LLM, количество раундов дебатов и другие параметры.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Все параметры конфигурации смотрите в `tradingagents/default_config.py`.

## Участие в проекте

Мы приветствуем вклад сообщества! Будь то исправление ошибок, улучшение документации или предложения новых функций — ваше участие делает проект лучше. Если вам интересно это направление исследований, присоединяйтесь к нашему открытому сообществу исследователей финансового ИИ [Tauric Research](https://tauric.ai/).

## Цитирование

Если *TradingAgents* оказался полезен для вас, пожалуйста, процитируйте нашу работу :)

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
