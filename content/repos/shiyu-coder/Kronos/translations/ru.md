<div align="center">
  <h2><b>Kronos: базовая модель для языка финансовых рынков</b></h2>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/NeoQuasar"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://shiyu-coder.github.io/Kronos-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/shiyu-coder/Kronos/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/shiyu-coder/Kronos?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/stargazers"> 
<img src="https://img.shields.io/github/stars/shiyu-coder/Kronos?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/network/members"> 
<img src="https://img.shields.io/github/forks/shiyu-coder/Kronos?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/shiyu-coder/Kronos?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/shiyu-coder/Kronos">Deutsch</a> | 
  <a href="https://zdoc.app/es/shiyu-coder/Kronos">Español</a> | 
  <a href="https://zdoc.app/fr/shiyu-coder/Kronos">Français</a> | 
  <a href="https://zdoc.app/ja/shiyu-coder/Kronos">日本語</a> | 
  <a href="https://zdoc.app/ko/shiyu-coder/Kronos">한국어</a> | 
  <a href="https://zdoc.app/pt/shiyu-coder/Kronos">Português</a> | 
  <a href="https://zdoc.app/ru/shiyu-coder/Kronos">Русский</a> | 
  <a href="https://zdoc.app/zh/shiyu-coder/Kronos">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> Kronos — это **первая открытая базовая модель** для финансовых свечей (K-lines), 
> обученная на данных более чем с **45 мировых бирж**.


</div>

## 📰 Новости
*   🚩 **[2025.11.10]** Статья о Kronos принята на AAAI 2026.
*   🚩 **[2025.08.17]** Мы опубликовали скрипты для дообучения (fine-tuning)! Попробуйте их, чтобы адаптировать Kronos под свои задачи.
*   🚩 **[2025.08.02]** Наша статья теперь доступна на [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Введение

**Kronos** — это семейство базовых моделей архитектуры decoder-only, предварительно обученных специально для «языка» финансовых рынков — последовательностей K-line. В отличие от универсальных TSFM, Kronos спроектирована с учетом уникальных, сильно зашумленных свойств финансовых данных. Модель использует оригинальный двухэтапный фреймворк:
1. Специализированный токенизатор сначала квантует непрерывные многомерные данные K-line (OHLCV) в **иерархические дискретные токены**.
2. Затем крупный авторегрессионный Transformer предварительно обучается на этих токенах, выступая единой моделью для широкого круга количественных задач.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Интерактивное демо
Мы подготовили онлайн-демо для визуализации прогнозов Kronos. На странице показан прогноз для торговой пары **BTC/USDT** на ближайшие 24 часа.

**👉 [Открыть онлайн-демо](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
Мы публикуем семейство предварительно обученных моделей разного размера под различные вычислительные и прикладные задачи. Все модели доступны на Hugging Face Hub.

| Модель       | Токенизатор                                                                     | Длина контекста | Параметры | Открытый исходный код                                                     |
|--------------|---------------------------------------------------------------------------------| --------------- | --------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048            | 4.1M      | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512             | 24.7M     | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512             | 102.3M    | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512             | 499.2M    | ❌                                                                         |


## 🚀 Быстрый старт

### Установка

1. Установите Python 3.10+, а затем установите зависимости:

```shell
pip install -r requirements.txt
```

### 📈 Построение прогнозов

Прогнозирование с помощью Kronos максимально упрощено благодаря классу `KronosPredictor`. Он берет на себя предобработку данных, нормализацию, прогнозирование и обратную нормализацию, позволяя получить прогноз из сырых данных всего за несколько строк кода.

**Важное примечание**: значение `max_context` для `Kronos-small` и `Kronos-base` равно **512**. Это максимальная длина последовательности, которую может обработать модель. Для оптимального качества рекомендуется, чтобы длина входных данных (`lookback`) не превышала этот предел. Более длинный контекст `KronosPredictor` обрежет автоматически.

Ниже приведено пошаговое руководство по созданию первого прогноза.

#### 1. Загрузите токенизатор и модель

Сначала загрузите предварительно обученную модель Kronos и соответствующий токенизатор из Hugging Face Hub.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Создайте экземпляр предиктора

Создайте экземпляр `KronosPredictor`, передав модель, токенизатор и нужное устройство.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. Подготовьте входные данные

Методу `predict` требуются три основных аргумента:
-   `df`: pandas DataFrame с историческими данными K-line. Обязательно должен содержать столбцы `['open', 'high', 'low', 'close']`. Столбцы `volume` и `amount` необязательны.
-   `x_timestamp`: pandas Series с временными метками, соответствующими историческим данным в `df`.
-   `y_timestamp`: pandas Series с временными метками будущих периодов, которые нужно спрогнозировать.

```python
import pandas as pd

# Load your data
df = pd.read_csv("./data/XSHG_5min_600977.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

# Define context window and prediction length
lookback = 400
pred_len = 120

# Prepare inputs for the predictor
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']
```

#### 4. Сгенерируйте прогнозы

Вызовите метод `predict`, чтобы получить прогнозы. Процессом сэмплирования для вероятностного прогнозирования можно управлять с помощью параметров `T`, `top_p` и `sample_count`.

```python
# Generate predictions
pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,          # Temperature for sampling
    top_p=0.9,      # Nucleus sampling probability
    sample_count=1  # Number of forecast paths to generate and average
)

print("Forecasted Data Head:")
print(pred_df.head())
```

Метод `predict` возвращает pandas DataFrame с прогнозными значениями `open`, `high`, `low`, `close`, `volume` и `amount`, проиндексированный по переданному `y_timestamp`.

Для эффективной обработки нескольких временных рядов в Kronos предусмотрен метод `predict_batch`, обеспечивающий параллельное прогнозирование сразу по нескольким наборам данных. Это особенно полезно при одновременном прогнозировании множества активов или временных интервалов.

```python
# Prepare multiple datasets for batch prediction
df_list = [df1, df2, df3]  # List of DataFrames
x_timestamp_list = [x_ts1, x_ts2, x_ts3]  # List of historical timestamps
y_timestamp_list = [y_ts1, y_ts2, y_ts3]  # List of future timestamps

# Generate batch predictions
pred_df_list = predictor.predict_batch(
    df_list=df_list,
    x_timestamp_list=x_timestamp_list,
    y_timestamp_list=y_timestamp_list,
    pred_len=pred_len,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)

# pred_df_list contains prediction results in the same order as input
for i, pred_df in enumerate(pred_df_list):
    print(f"Predictions for series {i}:")
    print(pred_df.head())
```

**Важные требования для пакетного прогнозирования:**
- Все ряды должны иметь одинаковую историческую длину (окно lookback)
- Все ряды должны иметь одинаковую длину прогноза (`pred_len`)
- Каждый DataFrame должен содержать обязательные столбцы: `['open', 'high', 'low', 'close']`
- Столбцы `volume` и `amount` необязательны и при отсутствии заполняются нулями

Метод `predict_batch` использует параллелизм GPU для высокой производительности и автоматически выполняет нормализацию и денормализацию независимо для каждого ряда.

#### 5. Пример и визуализация

Полный готовый к запуску скрипт с загрузкой данных, прогнозированием и построением графика доступен в [`examples/prediction_example.py`](examples/prediction_example.py).

При запуске скрипт построит график сравнения фактических данных с прогнозом модели, аналогичный приведенному ниже:

<p align="center">
    <img src="figures/prediction_example.png" alt="Пример прогноза" align="center" width="600px" />
</p>

Кроме того, мы предоставляем скрипт для прогнозирования без данных Volume и Amount: [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Дообучение на собственных данных (пример на рынке акций A)

Мы предоставляем полный конвейер для дообучения Kronos на ваших собственных наборах данных. В качестве примера показано, как использовать [Qlib](https://github.com/microsoft/qlib) для подготовки данных китайского рынка акций класса A и проведения простого бэктеста.

> **Отказ от ответственности:** Этот конвейер предназначен исключительно для демонстрации процесса дообучения. Это упрощенный пример, а не готовая к промышленной эксплуатации система алгоритмической торговли. Для получения устойчивой альфы надежная количественная стратегия требует более сложных методов, таких как оптимизация портфеля и нейтрализация факторов риска.

Процесс дообучения состоит из четырех основных шагов:

1.  **Конфигурация**: задание путей и гиперпараметров.
2.  **Подготовка данных**: обработка и разбиение данных с помощью Qlib.
3.  **Дообучение моделей**: дообучение токенизатора и прогнозной модели.
4.  **Бэктестинг**: оценка качества дообученной модели.

### Требования

1.  Сначала убедитесь, что установлены все зависимости из `requirements.txt`.
2.  Конвейер зависит от `qlib`. Установите его:
    ```shell
      pip install pyqlib
    ```
3.  Необходимо подготовить данные Qlib. Следуйте [официальному руководству Qlib](https://github.com/microsoft/qlib), чтобы скачать и настроить данные локально. Примеры скриптов рассчитаны на дневные данные.

### Шаг 1: Настройте эксперимент

Все параметры данных, обучения и путей к моделям собраны в `finetune/config.py`. Перед запуском скриптов **измените следующие пути** в соответствии с вашей средой:

*   `qlib_data_path`: путь к локальному каталогу данных Qlib.
*   `dataset_path`: каталог для сохранения обработанных pickle-файлов обучения, валидации и теста.
*   `save_path`: базовый каталог для сохранения чекпоинтов моделей.
*   `backtest_result_path`: каталог для сохранения результатов бэктестинга.
*   `pretrained_tokenizer_path` и `pretrained_predictor_path`: пути к исходным предварительно обученным моделям (локальные пути или имена моделей на Hugging Face).

При необходимости вы также можете скорректировать другие параметры, такие как `instrument`, `train_time_range`, `epochs` и `batch_size`. Если вы не используете [Comet.ml](https://www.comet.com/), задайте `use_comet = False`.

### Шаг 2: Подготовьте датасет

Запустите скрипт предобработки данных. Он загрузит исходные рыночные данные из каталога Qlib, обработает их, разделит на обучающую, валидационную и тестовую выборки и сохранит в виде pickle-файлов.

```shell
python finetune/qlib_data_preprocess.py
```

После завершения в каталоге `dataset_path` появятся файлы `train_data.pkl`, `val_data.pkl` и `test_data.pkl`.

### Шаг 3: Запустите дообучение

Дообучение проходит в два этапа: сначала дообучается токенизатор, затем предиктор. Оба скрипта поддерживают обучение на нескольких GPU с помощью `torchrun`.

#### 3.1 Дообучение токенизатора

Этот этап адаптирует токенизатор к распределению данных вашей предметной области.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Лучший чекпоинт токенизатора будет сохранен по пути, заданному в `config.py` (на основе `save_path` и `tokenizer_save_folder_name`).

#### 3.2 Дообучение предиктора

Этот этап дообучает основную модель Kronos для задачи прогнозирования.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Лучший чекпоинт предиктора будет сохранен по пути, указанному в `config.py`.

### Шаг 4: Оценка с помощью бэктестинга

Наконец, запустите скрипт бэктестинга для оценки дообученной модели. Он загружает модели, выполняет инференс на тестовой выборке, формирует прогнозные сигналы (например, ожидаемое изменение цены) и проводит простой бэктест стратегии top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Скрипт выведет подробный анализ результатов в консоль и построит график накопленной доходности вашей стратегии относительно бенчмарка, аналогичный приведенному ниже:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Пример бэктеста" align="center" width="700px" />
</p>

### 💡 От демо к продакшену: важные соображения

*   **Сырые сигналы и чистая альфа**: сигналы модели в данном демо являются сырыми прогнозами. В реальном количественном процессе их обычно передают в модель оптимизации портфеля, которая накладывает ограничения для нейтрализации общих факторов риска (например, рыночной беты и стилевых факторов размера и стоимости), выделяя **«чистую альфу»** и повышая устойчивость стратегии.
*   **Работа с данными**: предоставленный класс `QlibDataset` является лишь примером. Для других источников или форматов данных потребуется адаптировать логику загрузки и предобработки.
*   **Сложность стратегии и бэктестинга**: используемая здесь простая стратегия top-K — лишь базовая отправная точка. Промышленные стратегии обычно включают более сложную логику формирования портфеля, динамического управления размером позиций и риск-менеджмента (например, правила stop-loss/take-profit). Кроме того, реалистичный бэктест должен тщательно учитывать комиссии, проскальзывание и рыночное воздействие для более точной оценки реальной доходности.

> **📝 Комментарии, сгенерированные ИИ**: обратите внимание, что многие комментарии к коду в каталоге `finetune/` были созданы ИИ-ассистентом (Gemini 2.5 Pro) в пояснительных целях. Хотя они призваны облегчить понимание, в них могут встречаться неточности. Рекомендуем рассматривать сам код как первоисточник логики.

## 📖 Цитирование

Если вы используете Kronos в своих исследованиях, мы будем признательны за ссылку на нашу [статью](https://arxiv.org/abs/2508.02739):

```
@misc{shi2025kronos,
      title={Kronos: A Foundation Model for the Language of Financial Markets}, 
      author={Yu Shi and Zongliang Fu and Shuo Chen and Bohan Zhao and Wei Xu and Changshui Zhang and Jian Li},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Лицензия
Проект распространяется под [лицензией MIT](./LICENSE).
