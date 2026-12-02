<div align="center">
  <!-- Language translations -->
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=zh">中文</a>
</div>

---

# TennisAgents: Мультиагентный LLM-фреймворк для ставок 

## Фреймворк TennisAgents

TennisAgents — это мультиагентный фреймворк для ставок, отражающий динамику профессиональных команд спортивной аналитики. Развёртывая специализированных агентов на базе LLM — от аналитиков статистики игроков, экспертов по погоде, специалистов по коэффициентам и новостных аналитиков до участников дебатов по управлению рисками — платформа совместно оценивает условия матча и формирует решения для ставок. Более того, эти агенты ведут динамические дискуссии для определения оптимальной стратегии ставок.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> Фреймворк TennisAgents создан в исследовательских целях. Результаты ставок могут варьироваться в зависимости от множества факторов, включая выбранные базовые языковые модели, температуру модели, периоды анализа, качество данных и другие недетерминированные факторы. [Не является финансовой, инвестиционной рекомендацией или советом по азартным играм.]

Наш фреймворк декомпозирует сложный анализ теннисных матчей на специализированные роли. Это обеспечивает системе надёжный и масштабируемый подход к анализу матчей и принятию решений по ставкам.

### Команда аналитиков
- **Аналитик игроков (Players Analyst)**: оценивает статистику игроков, историю личных встреч, текущую форму и сочетаемость стилей игры для определения конкурентных преимуществ.
- **Новостной аналитик (News Analyst)**: отслеживает теннисные новости, отчёты о травмах и заявления игроков, чтобы оценить возможное влияние на исход матча.
- **Аналитик коэффициентов (Odds Analyst)**: анализирует движения рынка ставок, выгодные возможности и настроения рынка для выявления прибыльных позиций.
- **Аналитик турниров (Tournament Analyst)**: оценивает специфические факторы турнира, такие как тип покрытия, высота над уровнем моря, призовой фонд и исторические закономерности выступлений.
- **Метеоаналитик (Weather Analyst)**: оценивает погодные условия, их взаимодействие с покрытием корта и влияние на различные стили игры.
- **Аналитик соцсетей (Social Media Analyst)**: анализирует настроения в социальных сетях, вовлечённость болельщиков и общественное восприятие для оценки факторов импульса и уверенности.

### Команда управления рисками
- **Консервативный участник дебатов (Conservative Debator)**: выступает за осторожный подход к ставкам, делая акцент на сохранении капитала и высоковероятных исходах.
- **Агрессивный участник дебатов (Aggressive Debator)**: продвигает возможности ставок с более высоким риском и более высокой доходностью, когда анализ подтверждает высокую уверенность.
- **Аналитик-дебатёр по коэффициентам (Odds Debator)**: фокусируется на математических расчётах ожидаемой доходности и долгосрочных показателях прибыльности.
- **Нейтральный участник дебатов (Neutral Debator)**: предлагает сбалансированный взгляд и выступает посредником между разными подходами к риску для поиска оптимальных стратегий.

### Агент-менеджер (Manager Agent)
- Синтезирует отчёты всех аналитиков и участников дебатов по управлению рисками для принятия итоговых решений по ставкам. Определяет размер, тип и момент ставки на основе комплексного анализа матча и оценки рисков.

## Установка и CLI

### Установка

Клонируйте TennisAgents:
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

Создайте виртуальное окружение:
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

Установите зависимости:
```bash
pip install -r requirements.txt
```

### Необходимые API

Для работы всех агентов потребуется OpenAI API:
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

Либо создайте файл:
```
.env
```

### Использование CLI

Вы можете сразу опробовать CLI, выполнив:
```bash
python -m cli.main
```

CLI проведёт вас через выбор:
- Игроков матча
- Названия турнира
- Даты матча

## Пакет TennisAgents

### Детали реализации

Мы построили TennisAgents на модульной архитектуре для обеспечения гибкости и масштабируемости. Фреймворк использует передовые LLM-модели для процессов анализа и принятия решений.

### Использование в Python

Чтобы использовать TennisAgents в вашем коде:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

ta = TennisAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# Analyze a tennis match
player1 = "Alexander Zverev"
player2 = "Alexei Popyrin"
match_date = "2025-08-05"

_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

Вы также можете настроить конфигурацию:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "o4-mini"
config["quick_think_llm"] = "gpt-4o-mini"
config["max_debate_rounds"] = 3

# Initialize with custom config
ta = TennisAgentsGraph(debug=True, config=config)

# Analyze match
_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

## Предпросмотр

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## Участие в разработке

Мы приветствуем вклад от сообщества любителей тенниса и ИИ! Будь то улучшение алгоритмов анализа, добавление новых источников данных или развитие системы управления рисками — ваш вклад помогает делать этот проект лучше.
