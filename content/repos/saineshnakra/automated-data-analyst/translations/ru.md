# ADA: математический инструмент для LLM

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ Поставьте звезду ADA</b></a>, если он сэкономит вам полдня ·
  <a href="https://automated-data-analyst.streamlit.app/">Попробовать в браузере</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">Документация</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">Что нового в 0.8.0</a>
  <br>
  <sub>Читать на других языках: <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA (Automated Data Analyst) — это математический модуль для языковой модели.
Укажите ему на данные CSV или Excel и задайте вопрос обычными словами: он
вычислит ответ с помощью pandas, SciPy и statsmodels и вернёт число вместе с
расчётом и строками, на которых оно основано, либо откажет с указанием
причины. Он также проверяет утверждения о числах в данных: подтверждено
(`verified`) или не подтверждено (`unverified`) с объяснением причины и одним
уточняющим вопросом, который устранит неопределённость.

Модели больше никогда не придётся считать в уме. Это помогает Claude и Codex,
и особенно помогает открытым моделям: небольшой локальной модели под
управлением Ollama, llama.cpp, vLLM или LM Studio достаточно выбрать инструмент
и прочитать ответ. ADA — это Python-пакет, инструмент командной строки и набор
определений инструментов, которым может пользоваться любая модель с поддержкой
вызова функций (function calling).

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## Дайте языковой модели математический инструмент

**Чат с локальной моделью.** При запущенном [Ollama](https://ollama.com):

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

Модель объёмом 1,4 ГБ на четырёх ядрах процессора без GPU выбрала инструмент;
ADA вычислил каждое число и показал, как оно получено. Каждый вызов инструмента
и его результат выводятся над ответом.

**Добавьте ADA в приложение с поддержкой MCP-серверов**: LM Studio, Jan,
Claude Desktop, Cursor, VS Code, Cline и другие. Добавьте в его `mcp.json`:

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Для Open WebUI запустите `ada mcp --http` и добавьте `http://127.0.0.1:8000/mcp`
как MCP-сервер (Streamable HTTP) в разделе External Tools.

**В вашем собственном коде** `ada.chat.chat(question, "penguins.csv", model=...)`
выполняет весь цикл целиком, либо вы можете передать модели
`tools.definitions()` и выполнять её вызовы с помощью `tools.run`:

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

В разделе [ADA как математический инструмент языковой модели](docs/llm-tools.md)
описана настройка для каждого приложения, совместимые локальные модели, циклы
с Anthropic API, LangChain и LangGraph, а также формат возвращаемых данных.

## Проверка числа

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` означает: это число, из этих строк, по этому расчёту, при указанных
допущениях. `unverified` не означает «ложно»: только причина `failed_check`
говорит о том, что данные дают другое число. Флаг `--json` возвращает полную
запись, а в Python то же самое делает `ada.check_claim(...)`. Подробнее о
причинах, интервалах и единицах измерения см. в
[Проверке утверждений](docs/reference/claims.md).

## Точная арифметика

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()` и инструмент `ada_compute` вычисляют выражение
в точных дробях и целых числах, записывают каждый шаг с объединёнными
значениями и указывают каждое используемое соглашение (-2^2 равно -4).
Выражение, допускающее двоякое чтение, отклоняется с приведением обоих
значений, как и всё, что не является действительным числом. Модель записывает
выражение и читает ответ вместо того, чтобы самой переносить разряды. См.
[Точная арифметика](docs/reference/compute.md).

Если задано уравнение, та же команда и инструмент решают его: линейные
уравнения и системы с однобуквенными неизвестными, полиномиальные уравнения с
одной неизвестной и системы полиномиальных уравнений с конечным числом решений —
с сохранением точных дробей, исключением значений, дающих деление на ноль, и
проверкой каждого ответа на последнем шаге. `x^2 - 3x + 1 = 0` даёт
(3 - sqrt(5))/2 и (3 + sqrt(5))/2, а `x*y = 6; x + y = 5` даёт x = 2, y = 3
или x = 3, y = 2; значение без точной формы сопровождается интервалом, в
котором оно лежит. Формула решается относительно одной из своих букв:
`solve h = v*t - g*t^2/2 for t` даёт t = (v ± sqrt(-2g*h + v^2))/g с
необходимыми условиями (g ≠ 0 и неотрицательное подкоренное выражение). См.
[Алгебра](docs/reference/algebra.md).

`ada.check_arithmetic(text)` проверяет каждое уравнение в пошаговом решении,
позволяя модели рассуждать своими словами и получать указание на каждую
ошибку вместе с правильным значением. Функция понимает обычный текст и LaTeX,
используемый в ответах на олимпиадные задачи (`\frac{14}{3}`,
`\sqrt{27} = 3\sqrt{3}`, `\binom{6}{2}`). На тринадцати небольших локальных
моделях на GSM8K и GSM-Hard проверка превратила 167 неверных ответов в верные
и 5 верных в неверные. Когда числа большие, модель, записывающая задачу в виде
уравнений для решения в ADA, справляется ещё лучше: llama3.2:3b решает так 195
из 300 задач GSM-Hard против 86 в одиночку ([бенчмарки](benchmarks/README.md)).

## Вычисление ответа или разметка папки

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` спрашивает, что должен выяснить анализ, что представляет собой
строка и какие решения ADA принял бы по умолчанию, предлагая свой вариант
ответа; `ada ask` и `ada claim` принимают отредактированный файл. Когда ответ
опирается на выбор (например, исключение строк World и регионов из среднего),
он сообщает, на какой именно, а `--decide` выбирает альтернативу
([Решения](docs/reference/decisions.md)). Вопрос или утверждение о папке
получает ответ из подходящего файла или из двух файлов, соединённых по связи, в
которой ADA уверен. На вопрос, на который ADA не может ответить, приходит отказ
с указанием причины. См. [Вопросы к ADA](docs/reference/ask-ada.md) и
[Чтение папки с таблицами](docs/reference/folder.md).

Перед тем как ответить, ADA сообщает, какие строки были исключены и почему,
учитывает каждый объект один раз, если ему соответствует несколько строк,
предупреждает, когда группировка меняет направление суммарного показателя на
противоположное, суммирует столбец количеств в таблице частот и приводит
причину вместо числа, если данных недостаточно.

`ada analyze data.csv` даёт первый обзор любой таблицы: проблемы в данных,
какие группы различаются, что с чем связано и как меняется во времени — каждое
наблюдение с расчётом.

## Использование из Claude Code или Codex

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

Его также можно установить как плагин
([как это сделать](plugins/automated-data-analyst/README.md)).
[Навык](ada/skills/ada/SKILL.md) заставляет ассистента поручать арифметику ADA,
проверять каждое приводимое число через `ada claim` и задавать вам вопрос ADA
вместо того, чтобы произвольно выбирать толкование.

## Что пока не поддерживается

Числа, требующие объединения трёх файлов, многие формулировки («horsepower»
для `hp`, наклоны линий, несколько чисел в одном утверждении) и некоторые
столбцы с годами, считываемые как числа вместо дат. Такие запросы возвращаются
как неподтверждённые или отклонённые с указанием причины. См.
[Пока не поддерживается](docs/reference/claims.md#not-covered-yet).

## Прогресс

73 тестовых случая на 20 открытых наборах данных, где каждое ожидаемое значение
вычислено отдельно с помощью pandas, SciPy и statsmodels; пятая часть случаев
каждого набора — отложенная выборка (holdout), используемая только для оценки
([подробности](results/verification/README.md)).

| | ADA 0.5.0 | Сейчас |
|---|---|---|
| Случаи разработки | 9/58 | 50/58 |
| Отложенные случаи (holdout) | 0/15 | 14/15 |
| Ошибочные вердикты по утверждениям | | 0/35 |
| Подтверждённые верные утверждения | 0/25 | 23/25 |
| Выявленные ложные утверждения | 0/7 | 6/7 |

Каждое изменение также оценивается на сериях новых открытых данных — по шесть
наборов данных из статистических ведомств, городских порталов и
исследовательских проектов с утверждениями, сформулированными как в отчётах;
результаты приводятся в pull request.

Это личный проект. Все мнения принадлежат лично мне и не отражают позицию
моего работодателя.
## ADA Lab

Исследовательский рабочий процесс (таблицы, графики и черновик раздела методов
для статьи на основе `study.yml`), режим моделирования (`ada model`) и
браузерное приложение находятся в
[ADA Lab](https://github.com/saineshnakra/ada-lab): `pip install ada-lab`. После
установки команды `ada init`, `ada build`, `ada model` и `ada app` также
доступны через `ada`.

## Дополнительно

[Вся документация](docs/README.md) · [Участие в проекте](CONTRIBUTING.md) ·
[Благодарности](docs/credits.md) · [Цитирование](CITATION.cff) · [Лицензия](LICENSE) MIT
