<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: мультиагентный LLM-фреймворк для финансового трейдинга


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## Новости
- [2026-03] Выпущен **Bullseye v0.2.3** с поддержкой нескольких языков, моделей семейства GPT-5.4, единым каталогом моделей, точностью дат при бэктестинге и поддержкой прокси.
- [2026-03] Выпущен **Bullseye v0.2.2** с поддержкой моделей GPT-5.4 / Gemini 3.1 / Claude 4.6, пятиуровневой шкалой оценок, OpenAI Responses API, управлением усилием Anthropic и кроссплатформенной стабильностью.
- [2026-02] Выпущен **Bullseye v0.2.0** с поддержкой нескольких провайдеров LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) и улучшенной архитектурой системы.
- [2026-01] Терминал **Trading-R1** ожидается в ближайшее время.


> 🎉 **Bullseye** официально выпущен! Мы получили множество запросов об этой работе и хотели бы выразить благодарность за энтузиазм нашего сообщества.
>
> Поэтому мы решили полностью открыть исходный код фреймворка. Будем рады создавать значимые проекты вместе с вами!

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [Установка и CLI](#installation-and-cli) | 📦 [Использование пакета](#bullseye-package) | 🤝 [Участие в разработке](#contributing) | 📄 [Цитирование](#citation)

</div>

## Фреймворк Bullseye

Bullseye — это мультиагентный торговый фреймворк, отражающий динамику реальных торговых компаний. Развертывая специализированных агентов на базе LLM — от фундаментальных аналитиков, экспертов по настроениям и технических аналитиков до трейдера и команды управления рисками — платформа совместно оценивает рыночные условия и обосновывает торговые решения. Кроме того, эти агенты ведут динамические дискуссии для определения оптимальной стратегии.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## Возможности

- **Мультиагентная архитектура**: Специализированные LLM-агенты (фундаментальные, сентимент-, новостные и технические аналитики) взаимодействуют как реальная торговая фирма
- **Дебаты «быков» и «медведей»**: Бычьи и медвежьи исследователи проводят структурированные состязательные раунды перед принятием любого торгового решения
- **Поддержка множества LLM-провайдеров**: Подключайте OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter или локальные модели Ollama — переключение одной строкой конфигурации
- **Двухскоростная маршрутизация LLM**: Назначайте мощную `deep_think_llm` для сложных рассуждений и более легкую `quick_think_llm` для быстрых задач — баланс качества и стоимости
- **Гибкие поставщики данных**: Переключайтесь между `yfinance` и Alpha Vantage по категориям данных (фундаментальные показатели, новости, теханализ) без изменения кода
- **Движок бэктестинга**: Воспроизведение решений на исторических рыночных данных с точным соблюдением дат через интеграцию с Backtrader
- **Интерактивные CLI и TUI**: Удобный терминальный интерфейс позволяет интерактивно выбирать тикеры, даты, провайдера LLM и глубину анализа
- **Уровень управления рисками**: Выделенная команда риск-менеджмента оценивает волатильность и ликвидность до финального одобрения сделки портфельным менеджером
- **Поддержка Docker и Ollama**: Полностью контейнеризированный запуск со специальным профилем Ollama для полностью локальной автономной работы
- **Поддержка корпоративных провайдеров**: Azure OpenAI и AWS Bedrock через конфигурацию `.env.enterprise`
- **Исследовательский уровень и цитируемость**: Основано на рецензируемой статье arXiv (2412.20138) с полностью открытым исходным кодом

> Фреймворк Bullseye предназначен для исследовательских целей. Результаты торговли могут зависеть от многих факторов, включая выбранные базовые языковые модели, температуру модели, торговые периоды, качество данных и другие недетерминированные факторы. [Он не является финансовой, инвестиционной или торговой рекомендацией.](https://cookie-may.ai/disclaimer/)

Наш фреймворк декомпозирует сложные торговые задачи на специализированные роли. Это обеспечивает надежный и масштабируемый подход к анализу рынка и принятию решений.

### Команда аналитиков
- Фундаментальный аналитик: Оценивает финансовые показатели и метрики эффективности компаний, выявляя внутреннюю стоимость и потенциальные тревожные сигналы.
- Аналитик настроений: Анализирует социальные сети и общественные настроения с помощью алгоритмов оценки тональности для определения краткосрочного рыночного настроя.
- Новостной аналитик: Отслеживает мировые новости и макроэкономические индикаторы, интерпретируя влияние событий на рыночную конъюнктуру.
- Технический аналитик: Использует технические индикаторы (такие как MACD и RSI) для выявления торговых паттернов и прогнозирования движения цен.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Команда исследователей
- Включает как бычьих, так и медвежьих исследователей, которые критически оценивают выводы Команды аналитиков. Через структурированные дебаты они сопоставляют потенциальную прибыль с присущими рисками.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Агент-трейдер
- Объединяет отчеты аналитиков и исследователей для принятия обоснованных торговых решений. Он определяет время и объем сделок на основе комплексного понимания рынка.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Управление рисками и портфельный менеджер
- Непрерывно оценивает риск портфеля, анализируя волатильность рынка, ликвидность и другие факторы риска. Команда управления рисками оценивает и корректирует торговые стратегии, передавая оценочные отчеты портфельному менеджеру для финального решения.
- Портфельный менеджер утверждает или отклоняет предложение по сделке. В случае утверждения заявка отправляется на симулированную биржу и исполняется.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Установка и CLI

### Установка

Клонируйте Bullseye:
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

Создайте виртуальное окружение в любом удобном менеджере окружений:
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

Установите пакет и его зависимости:
```bash
pip install .
```

### Docker

Либо запустите с помощью Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Для локальных моделей с Ollama:
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### Необходимые API

Bullseye поддерживает несколько провайдеров LLM. Укажите API-ключ для выбранного провайдера:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Для корпоративных провайдеров (например, Azure OpenAI, AWS Bedrock) скопируйте `.env.enterprise.example` в `.env.enterprise` и заполните учетные данные.

Для локальных моделей настройте Ollama с параметром `llm_provider: "ollama"` в конфигурации.

Также можно скопировать `.env.example` в `.env` и заполнить ключи:
```bash
cp .env.example .env
```

### Использование CLI

Запустите интерактивный CLI:
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
Появится экран, где можно выбрать нужные тикеры, дату анализа, провайдера LLM, глубину исследования и другие параметры.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Откроется интерфейс, отображающий результаты по мере их загрузки и позволяющий отслеживать ход работы агентов.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Пакет Bullseye

### Детали реализации

Мы построили Bullseye на базе LangGraph для обеспечения гибкости и модульности. Фреймворк поддерживает несколько провайдеров LLM: OpenAI, Google, Anthropic, xAI, OpenRouter и Ollama.

### Использование в Python

Чтобы использовать Bullseye в своем коде, вы можете импортировать модуль `bullseye` и инициализировать объект `BullseyeGraph()`. Метод `.propagate()` вернет решение. Вы можете запустить `main.py`; ниже также приведен краткий пример:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Вы также можете изменить конфигурацию по умолчанию, чтобы задать собственный выбор LLM, количество раундов дебатов и т. д.:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Все параметры конфигурации смотрите в `bullseye/default_config.py`.

## Участие в разработке

Мы приветствуем вклад сообщества! Будь то исправление ошибки, улучшение документации или предложение новой функции — ваша помощь делает этот проект лучше. Если вам интересно это направление исследований, присоединяйтесь к нашему открытому сообществу исследований в области финансового ИИ [cookie-may](https://cookie-may.ai/).

## Цитирование

Пожалуйста, сошлитесь на нашу работу, если *Bullseye* оказался вам полезен :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
