<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness: Автономный фреймворк для глубоких финансовых исследований

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="Стек FinanceHarness: оркестрация, возможности, инструменты, среда выполнения и обслуживание моделей" width="100%">
  </a>
</p>

## Обзор

**FinanceHarness — это автономный фреймворк для глубоких финансовых исследований.** Задайте вопрос; FinanceHarness спланирует работу, соберёт доказательства, проведёт анализ и напишет отчёт со ссылками на источники.

- **Исследование и вычисления.** Веб-поиск и чтение, данные о компаниях и рынках, а также расчёт оценки стоимости и рисков на основе собранных данных, а не догадок.
- **Цепочки ссылок.** Вывод одного инструмента передаётся следующему по ссылке (`prev:<call_id>.<path>`), поэтому ценовой ряд превращается в корреляцию без повторного ввода.
- **Постепенное раскрытие.** Основной цикл остаётся в промпте; всё остальное ждёт в каталоге и загружается по запросу, поэтому широта возможностей ничего не стоит до момента использования.
- **Расширяемость без кода.** Файл `SKILL.md` объединяет существующие инструменты в переиспользуемый рабочий процесс. Достаточно добавить его, и он будет обнаружен.
- **Обоснованность.** Каждая цифра прослеживается до инструмента или источника, из которого она получена.

## Начало работы

### Предварительные требования

Для FinanceHarness требуется [`uv`](https://docs.astral.sh/uv/):

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Установка

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

При работе из клонированного репозитория `uv sync` настраивает окружение, а `uv run python main.py ...` (или `uv run fh ...`) запускает тот же CLI без установки.

### Настройка базовой модели (backbone)

Базовые модели называются по имени провайдера или среды выполнения, которые их обслуживают. По умолчанию используется `gemini` (облачная модель, требующая только API-ключ). Настройте подходящую для вашей машины:

| Модель | Обслуживает | Инфраструктура | Требуется |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | облако | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | облако | `OPENAI_API_KEY` |
| `qwen` | Qwen (открытые веса) | GPU-сервер | локальный стек vLLM |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

Выбирайте модель на каждый запуск с помощью `--profile NAME` либо задайте значение по умолчанию через `FH_PROFILE` или в `providers.json` (ниже).

### Файлы конфигурации

Значения по умолчанию встроены; наличие файлов не обязательно. Чтобы изменить их, поместите нужный файл в `~/.financeharness/` (или в каталог, указанный в `FH_CONFIG_DIR`). Это одинаково работает как для установленной копии, так и для клона исходного кода. Каждый параметр считывается в следующем порядке, приоритет у последнего: встроенное значение, файл, переменная окружения.

`providers.json` задаёт базовую модель по умолчанию и изменяет или добавляет профили:

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` задаёт лимиты выполнения и чтения страниц. Достаточно указать только те ключи, которые нужно изменить:

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`: количество символов страницы, отправляемых ридеру. `null` (по умолчанию) подстраивает его под контекстное окно ридера (`context_window` в профиле, иначе `recovery.context_window`).
- `fetch.sec_user_agent` (или `FH_SEC_USER_AGENT`): User-Agent, отправляемый на sec.gov. SEC запрашивает у автоматизированных клиентов имя и контактный email.

Непригодный `runtime.json` игнорируется целиком. Некорректный профиль пропускается; если он переопределяет встроенный профиль, сохраняется встроенный. В каждом случае в stderr выводится одно предупреждение. Разделы `runtime.json` и их значения по умолчанию описаны моделями в [`financeharness/runtime/config.py`](financeharness/runtime/config.py).

### Запуск

Разовое исследование. Отчёт со ссылками выводится в stdout, прогресс — в stderr, поэтому stdout можно передавать по конвейеру:

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

Параметры: `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. Код возврата `0`, если агент сформировал ответ, иначе `1`.

### Режимы

Режимы — это варианты промпта поверх неизменного реестра инструментов, поэтому переключение никогда не обрывает траекторию. Задаётся через `--mode`.

| Режим | Фокус |
|---|---|
| `auto` | Полный набор инструментов; агент решает сам |
| `research` | Глубокое исследование с приоритетом веба |
| `analytical` | Сначала цифры: инструменты данных и оценки, веб для контекста |

Разовый запуск с `-p` по умолчанию использует `research`.

## Инструменты

Семь инструментов видны всегда; остальные находятся в каталоге и загружаются по требованию с помощью `load_tool`.

| Группа | Инструменты |
|---|---|
| **Веб-исследование** | `search`, `visit`, `compose_citations` |
| **Ядро** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **Данные об акциях** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **Рыночные данные** | `data_market_rates`, `data_market_indices` |
| **Данные об опционах** | `data_options_chain` |
| **Оценка стоимости** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **Риск** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **Опционы** | `compute_options_black_scholes`, `compute_options_implied_vol` |

Данные о компаниях, рынках и опционных цепочках поступают через `yfinance`; котировки опционов приходят с задержкой и без «греков», которые вычисляют опционные инструменты. `data_equity_prices` возвращает `close` по факту торгов и `adj_close` с поправкой на дивиденды. Инструменты риска принимают `bars` целиком, сопоставляют ряды по дате и считывают `adj_close`.

## Расширение с помощью навыков (skills)

**Навык (skill)** — это файл `SKILL.md` (YAML-заголовок + тело Markdown), который оркестрирует существующие инструменты в переиспользуемый рабочий процесс без написания кода. Модель загружает его с помощью `load_skill`, когда он подходит для задачи. Включены в поставку:

| Навык | Что делает |
|---|---|
| `ticker-snapshot` | Быстрый структурированный обзор одной акции (идентификация, мультипликаторы, цена/тренд). |
| `dcf-valuation` | Внутренняя стоимость по DCF: фундаментальные показатели → CAPM/WACC → прогноз и дисконтирование. |
| `relative-valuation` | Медианные мультипликаторы аналогов, применённые к компании для получения подразумеваемого диапазона. |
| `consensus-check` | Взгляд sell-side (целевые цены, прогнозы, рейтинги), сверенный с веб-источниками. |
| `equity-deep-dive` | Полный рабочий процесс: качественная картина + фундаментальные показатели + DCF + аналоги + консенсус. |
| `options-pricing` | Опционная цепочка, безрисковая ставка и реализованная волатильность для расчёта цен Блэка — Шоулза, «греков» и подразумеваемой волатильности в сравнении с рынком. |

Поиск выполняется в порядке возрастания приоритета: встроенный `financeharness/skills/` → проектный `./skills/` → `FH_SKILLS_DIR`. Проектный навык переопределяет встроенный с тем же именем, а некорректный файл пропускается без фатальной ошибки.

## Сервис HTTP + SSE (опционально)

Пакет также включает сервис HTTP+SSE для удалённого клиента или программного использования; он полностью отделён от CLI:

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## Бенчмарк

Бенчмарк **FinanceGym** и таблица лидеров поддерживаются в [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness).

## Цитирование

Если *FinanceHarness* оказался вам полезен, пожалуйста, процитируйте нашу работу.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
