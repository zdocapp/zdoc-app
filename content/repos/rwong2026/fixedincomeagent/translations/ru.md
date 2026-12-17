<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent: мультиагентный LLM-фреймворк

> Форкнут от `TradingAgents` через `rwong2026/TradingAgents`, переименован в `fixedincomeagent`.

## Новости
- [2026-08] **FixedIncomeAgent v0.0.1** — это форк TradingAgents, настроенный вместо этого на рынок облигаций и анализ ценных бумаг. Сейчас он умеет получать данные FRED и другие рыночные данные, чтобы определить, какую сделку совершать по конкретному сроку казначейских облигаций США (2Y, 5Y, 10Y и т. д.). Помимо «голубиного»/«ястребиного» взгляда на отдельный срок, он может предлагать и сделки по кривой доходности. README и изображения ниже в значительной степени воспроизведены из TradingAgents и пока служат заполнителями.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Установка и CLI](#installation-and-cli) | 🎬 [Демо](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Использование пакета](#fixedincomeagent-package) | 🤝 [Участие в разработке](#contributing) | 📄 [Цитирование](#citation)

</div>


## Фреймворк FixedIncomeAgent

FixedIncomeAgent основан на TradingAgent от Tauric Research — мультиагентном торговом фреймворке, воспроизводящем динамику реальных торговых компаний. Развёртывая специализированных агентов на базе LLM — от фундаментальных аналитиков, экспертов по настроениям и технических аналитиков до трейдера и команды риск-менеджмента — платформа совместно оценивает рыночные условия и обосновывает торговые решения. Кроме того, эти агенты ведут динамические дискуссии, чтобы определить оптимальную стратегию.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> Фреймворк предназначен для исследовательских целей. Он не является финансовой, инвестиционной или торговой рекомендацией.

Фреймворк разбивает сложные торговые задачи на специализированные роли.

### Команда аналитиков данных -
- Аналитик макрополитики: 11 инструментов данных, собирающих свидетельства на дату trade_date. Инструменты включают серии FRED (cpi, core_pce, unemployment, fed_funds_rate), винтажи ALFRED point-in-time (без опережающего просмотра ревизий), наукаст инфляции ФРБ Кливленда, арендные ставки жилья, индекс подержанных автомобилей, давление цепочек поставок, индекс оплаченных цен ISM и инфляционные безубыточные уровни (5Y/10Y/5Y5Y).
- Аналитик техники кривой: изучает форму и движение доходностей казначейских облигаций США по срокам погашения (короткие против длинных ставок), сообщая, становится ли кривая круче или площе, насколько текущие уровни экстремальны по сравнению с историей и какой срок ведёт движение.
- Аналитик риторики ФРС: читает, что говорят представители ФРС в выступлениях и показаниях, оценивает каждого спикера как «ястреба» или «голубя» (с повышенным весом для председателя), проверяет позиционирование трейдеров во фьючерсах на облигации и делает вывод, склоняется ли ФРС к сохранению, снижению или повышению ставки.
- Аналитик макрокалендаря: размечает предстоящие события, способные сдвинуть ставки в ближайшие недели — отчёты по инфляции и занятости, заседания ФРС, аукционы Казначейства — отмечая наиболее рискованные даты по тому, насколько ожидания далеки от последнего значения.
- Облигации: исследователь более высоких против более низких доходностей (судит Direction Research Manager) + исследователь «крутизны» против «плоскости» (судит Shape Research Manager).- Фундаментальный аналитик: оценивает финансы компании и показатели эффективности, выявляя внутреннюю стоимость и потенциальные тревожные сигналы.

Эти аналитики находятся в акционном контуре и будут адаптированы к облигациям позже:
- Аналитик настроений: сводит новостные заголовки, StockTwits и обсуждения на Reddit в единый показатель настроений для оценки краткосрочного настроения рынка.
- Новостной аналитик: отслеживает мировые новости и макроэкономические индикаторы, интерпретируя влияние событий на рыночные условия.
- Технический аналитик: использует технические индикаторы (например, MACD и RSI) для выявления торговых паттернов и прогнозирования движений цен.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Команда исследователей
- Состоит из «бычьих» и «медвежьих» исследователей, которые критически оценивают выводы команды аналитиков. В структурированных дебатах они взвешивают потенциальную прибыль против присущих рисков.
- Облигационный медведь: доказывает, что доходности вырастут. Читает все четыре отчёта аналитиков, историю дебатов и последний аргумент стороны низких доходностей, затем ведёт разговорные дебаты по пяти линиям: устойчивый рост/крепкий рынок труда/сильный спрос, липкая инфляция жилья-услуг-зарплат, «ястребиные» сигналы ФРС, обильное предложение Казначейства, восстанавливающее срочную премию — и прямое опровержение, вскрывающее слабости аргументации стороны низких доходностей.
- Облигационный бык: отстаивает снижение доходностей из-за замедления экономики, остывающей инфляции, «голубиного» разворота ФРС и покупок защитных активов, одновременно опровергая сторону высоких доходностей.
- Судья направления — взвешивает обе позиции по доходностям по существу и выносит вердикт вверх/вниз/нейтрально по каждому сроку, который последующие дебаты о форме обязаны соблюдать.
- Сторонник увеличения крутизны — доказывает, что короткие ставки упадут быстрее длинных (или длинные вырастут быстрее), опираясь на ставки на смягчение ФРС, давление предложения на длинном конце и позиционирование по кривой.
- Сторонник уплощения — доказывает, что короткие ставки останутся высокими или вырастут, а длинные снизятся из-за опасений замедления, опираясь на «ястребиное» удержание ставки ФРС и спрос на бегство в качество.
- Судья формы — превращает спор «крутизна против плоскости» в вердикт круче/площе/без изменений по каждому спреду, проверяемый на согласованность с уже вынесенным решением о направлении.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Агент-трейдер
- Сводит отчёты аналитиков и исследователей воедино, чтобы принимать обоснованные торговые решения, определяя момент и масштаб сделок.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Риск-менеджмент и портфельный управляющий
- Непрерывно оценивает риск портфеля, анализируя волатильность рынка, ликвидность и другие факторы риска. Команда риск-менеджмента оценивает и корректирует торговые стратегии, предоставляя отчёты об оценке портфельному управляющему для окончательного решения.
- Портфельный управляющий одобряет или отклоняет предложение о сделке. В случае одобрения ордер отправляется на симулированную биржу и исполняется.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Установка и CLI

### Установка

Клонируйте FixedIncomeAgent:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Создайте виртуальное окружение в любом удобном вам менеджере окружений:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Установите пакет и его зависимости:
```bash
pip install .
```

### Docker

Либо запустите через Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Для локальных моделей с Ollama:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### Необходимые API

FixedIncomeAgent поддерживает нескольких провайдеров LLM. Задайте API-ключ выбранного провайдера:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Для Azure OpenAI скопируйте `.env.enterprise.example` в `.env.enterprise` и заполните свои учётные данные.

Для AWS Bedrock установите дополнение командой `pip install ".[bedrock]"`, задайте `llm_provider: "bedrock"`, настройте учётные данные AWS (переменные окружения, `~/.aws/credentials` или роль IAM) и `AWS_DEFAULT_REGION`, и используйте идентификатор модели Bedrock, например `us.anthropic.claude-opus-4-8-v1:0`.

Для локальных моделей настройте Ollama через `llm_provider: "ollama"`. Конечная точка по умолчанию — `http://localhost:11434/v1`; задайте `OLLAMA_BASE_URL`, чтобы указать на удалённый `ollama-serve`. Загружайте модели командой `ollama pull <name>`, а для любой модели, не входящей в список по умолчанию, выбирайте в CLI «Custom model ID».

Для любого другого OpenAI-совместимого сервера (vLLM, LM Studio, llama.cpp или собственного реле) используйте `llm_provider: "openai_compatible"` и задайте конечную точку через `backend_url` (или `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), например `http://localhost:8000/v1` для vLLM или `http://localhost:1234/v1` для LM Studio. Модель — та, которую отдаёт ваш сервер. Для локальных серверов ключ не нужен; задайте `OPENAI_COMPATIBLE_API_KEY`, если конечная точка его требует.

Либо скопируйте `.env.example` в `.env` и заполните свои ключи:
```bash
cp .env.example .env
```

### Использование CLI

Запустите интерактивный CLI:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
Вы увидите экран, где можно выбрать нужные тикеры, дату анализа, провайдера LLM, глубину исследования и многое другое.

### Рынки и тикеры

FixedIncomeAgent работает с любым рынком, который покрывает Yahoo Finance, используя тикер с суффиксом биржи. Идентификация компании и альфа-бенчмарк определяются автоматически для каждого рынка.

- Облигации: 
- США: `AAPL`, `SPY`
- Гонконг: `0700.HK` · Токио: `7203.T` · Лондон: `AZN.L`
- Индия: `RELIANCE.NS`, `.BO` · Канада: `.TO` · Австралия: `.AX`
- Китайские акции класса A: Шанхай `.SS`, Шэньчжэнь `.SZ` (например, `600519.SS` для Kweichow Moutai)
- Криптовалюты: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Появится интерфейс, показывающий результаты по мере загрузки, позволяющий следить за ходом работы агента.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Пакет FixedIncomeAgent

### Детали реализации

Команда Tauric Research построила TradingAgent на LangGraph, чтобы обеспечить гибкость и модульность. Фреймворк поддерживает нескольких провайдеров LLM: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, международная и китайская конечные точки), GLM (Zhipu), MiniMax (глобальный + Китай), OpenRouter, Ollama для локальных моделей и Azure OpenAI для предприятий.

### Использование в Python

Чтобы использовать FixedIncomeAgent в своём коде, импортируйте модуль `fixedincomeagent` и инициализируйте объект `TradingAgentsGraph()`. Функция `.propagate()` вернёт решение. Можно запустить `main.py`; вот также быстрый пример:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Вы также можете изменить конфигурацию по умолчанию, задав собственный выбор LLM, число раундов дебатов и т. д.

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Все параметры конфигурации см. в `fixedincomeagent/default_config.py`.

## Сохранение состояния и восстановление

FixedIncomeAgent сохраняет между запусками два вида состояния.

### Журнал решений

Журнал решений включён всегда. Каждый завершённый запуск добавляет своё решение в `~/.fixedincomeagent/memory/trading_memory.md`. При следующем запуске по тому же тикеру FixedIncomeAgent получает реализованную доходность, генерирует рефлексию в один абзац и внедряет последние решения по тому же тикеру вместе со свежими межтикерными уроками в промпт портфельного управляющего, чтобы каждый анализ наследовал то, что сработало, и то, что нет.

Путь можно переопределить через `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Возобновление с контрольной точки

Возобновление с контрольной точки включается по желанию через `--checkpoint`. Когда оно включено, LangGraph сохраняет состояние после каждого узла, поэтому упавший или прерванный запуск продолжается с последнего успешного шага, а не начинается заново. При возобновлении в логах появится `Resuming from step N for <TICKER> on <date>`; при новом запуске — `Starting fresh`. Контрольные точки автоматически очищаются после успешного завершения.

Базы SQLite по тикерам лежат в `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (базовый каталог переопределяется через `FIXEDINCOMEAGENT_CACHE_DIR`). Используйте `--clear-checkpoints`, чтобы сбросить их все перед запуском.

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## Воспроизводимость

FixedIncomeAgent управляется LLM, поэтому два запуска с одним тикером и датой могут отличаться. Для исследовательского инструмента на языковых моделях это ожидаемое поведение, а не дефект. У вариативности есть несколько отдельных источников, и их полезно разделять.

Сэмплирование языковых моделей недетерминировано. Даже при фиксированной температуре провайдеры не гарантируют побайтово одинаковый вывод между вызовами, а модели с рассуждением (семейство GPT-5.x по умолчанию и любая модель в режиме размышления) варьируют сильнее всего, поскольку их внутреннее рассуждение само сэмплируется.

Живые данные меняются. Новости, StockTwits и Reddit со временем возвращают разный контент, поэтому сегодняшний запуск видит другие входные данные, чем запуск недельной давности, даже для одной и той же исторической даты сделки. Зафиксируйте дату анализа, чтобы удержать окно цен и индикаторов неизменным, но социальные и новостные источники всё равно отражают «сейчас».

Чтобы уменьшить вариативность, можно снизить температуру сэмплирования. Задайте `temperature` в конфигурации (или `FIXEDINCOMEAGENT_TEMPERATURE` в `.env`); более низкие значения делают модели, которые её учитывают, более повторяемыми. Текущие отобранные модели ориентированы на рассуждение и в основном игнорируют температуру, поэтому для более строгой воспроизводимости используйте модель без рассуждения — её можно явно задать через опцию Custom model ID.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

Что больше не варьирует: анализируемая компания детерминированно определяется по тикеру до запуска любого агента, а рыночный аналитик обосновывает точные утверждения о ценах и индикаторах проверенным снимком данных. Прежние сообщения о «разных компаниях» или выдуманных уровнях цен между запусками устранены этими двумя механизмами.

Результаты бэктестов не гарантированно совпадают с какими-либо опубликованными цифрами. Доходность зависит от модели, температуры, диапазона дат, качества данных и описанного выше сэмплирования. Относитесь к фреймворку как к исследовательскому каркасу для изучения мультиагентного анализа, а не как к стратегии с фиксированной, воспроизводимой доходностью.

## Участие в разработке

Вклад приветствуется: исправления ошибок, документация и идеи функций; прошлые вклады отмечаются в каждом релизе в [`CHANGELOG.md`](CHANGELOG.md).

## Цитирование

Пожалуйста, ссылайтесь на нашу работу, если *FixedIncomeAgent* оказался вам полезен :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```