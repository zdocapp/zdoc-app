<div align="center">
  <h2><b>MarketOracle: Базовая модель для языка финансовых рынков (Улучшенная редакция)</b></h2>
  <p><b>Опубликовано: @klok123</b> | Включает улучшения настройки Docker и PyPI</p>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/KlokTech"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://klok123.github.io/MarketOracle-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/klok123/MarketOracle/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/klok123/MarketOracle?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/stargazers"> 
<img src="https://img.shields.io/github/stars/klok123/MarketOracle?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/network/members"> 
<img src="https://img.shields.io/github/forks/klok123/MarketOracle?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/klok123/MarketOracle?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/klok123/MarketOracle">Deutsch</a> | 
  <a href="https://zdoc.app/es/klok123/MarketOracle">Español</a> | 
  <a href="https://zdoc.app/fr/klok123/MarketOracle">Français</a> | 
  <a href="https://zdoc.app/ja/klok123/MarketOracle">日本語</a> | 
  <a href="https://zdoc.app/ko/klok123/MarketOracle">한국어</a> | 
  <a href="https://zdoc.app/pt/klok123/MarketOracle">Português</a> | 
  <a href="https://zdoc.app/ru/klok123/MarketOracle">Русский</a> | 
  <a href="https://zdoc.app/zh/klok123/MarketOracle">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> MarketOracle — это **первая базовая модель с открытым исходным кодом** для финансовых свечей (K-линий),
> обученная на данных более чем с **45 мировых бирж**.


</div>

## 📰 Новости
*   🚩 **[2025.11.10]** Статья о MarketOracle принята на AAAI 2026.
*   🚩 **[2025.08.17]** Мы опубликовали скрипты для дообучения! Используйте их, чтобы адаптировать MarketOracle под собственные задачи.
*   🚩 **[2025.08.02]** Наша статья теперь доступна на [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Введение

**MarketOracle** — это семейство базовых моделей архитектуры decoder-only, предобученных специально для «языка» финансовых рынков — последовательностей K-линий. В отличие от универсальных TSFM, MarketOracle спроектирован с учётом уникальных высокошумных характеристик финансовых данных и использует двухэтапный фреймворк:
1. Специализированный токенизатор сначала квантизует непрерывные многомерные данные K-линий (OHLCV) в **иерархические дискретные токены**.
2. Затем крупный авторегрессионный Transformer предобучается на этих токенах, выступая единой моделью для различных количественных задач.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Живая демонстрация
Мы подготовили интерактивную демонстрацию результатов прогнозирования MarketOracle. На странице представлен прогноз для торговой пары **BTC/USDT** на ближайшие 24 часа.

**👉 [Открыть живую демонстрацию](https://klok123.github.io/MarketOracle-demo/)**

## 📦 Зоопарк моделей
Мы публикуем семейство предобученных моделей разного масштаба для различных вычислительных и прикладных задач. Все модели доступны на Hugging Face Hub.

| Модель | Токенизатор | Длина контекста | Параметры | Открытый исходный код |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 Быстрый старт

### Установка

1. Установите Python 3.10+, а затем установите зависимости:

```shell
pip install -r requirements.txt
```

### 📈 Построение прогнозов

Прогнозирование с помощью MarketOracle выполняется просто через класс `MarketOraclePredictor`. Он берёт на себя предобработку данных, нормализацию, прогнозирование и обратную нормализацию, позволяя перейти от исходных данных к прогнозам всего за несколько строк кода.

**Важное примечание**: Значение `max_context` для `MarketOracle-small` и `MarketOracle-base` равно **512**. Это максимальная длина последовательности, которую способна обработать модель. Для оптимальной точности рекомендуется, чтобы длина входных данных (то есть `lookback`) не превышала этот предел. Более длинные контексты `MarketOraclePredictor` обрежет автоматически.

Ниже приведено пошаговое руководство по созданию первого прогноза.

#### 1. Загрузка токенизатора и модели

Сначала загрузите предобученную модель MarketOracle и соответствующий токенизатор из Hugging Face Hub.

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Инициализация предиктора

Создайте экземпляр `MarketOraclePredictor`, передав модель, токенизатор и нужное устройство.

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. Подготовка входных данных

Метод `predict` требует три основных аргумента:
-   `df`: pandas DataFrame с историческими данными K-линий. Должен содержать столбцы `['open', 'high', 'low', 'close']`. `volume` и `amount` необязательны.
-   `x_timestamp`: pandas Series с временными метками, соответствующими историческим данным в `df`.
-   `y_timestamp`: pandas Series с временными метками будущих периодов, которые требуется спрогнозировать.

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

#### 4. Генерация прогнозов

Вызовите метод `predict` для получения прогнозов. Процесс сэмплирования для вероятностного прогнозирования можно настраивать параметрами `T`, `top_p` и `sample_count`.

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

Метод `predict` возвращает pandas DataFrame с прогнозными значениями `open`, `high`, `low`, `close`, `volume` и `amount`, проиндексированный переданным `y_timestamp`.

Для эффективной обработки нескольких временных рядов в MarketOracle предусмотрен метод `predict_batch`, обеспечивающий параллельное прогнозирование по нескольким наборам данных одновременно. Это особенно удобно при прогнозировании сразу нескольких активов или периодов.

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

Метод `predict_batch` использует параллелизм GPU для эффективной обработки и автоматически выполняет нормализацию и денормализацию независимо для каждого ряда.

#### 5. Пример и визуализация

Полный запускаемый скрипт с загрузкой данных, прогнозированием и построением графика см. в [`examples/prediction_example.py`](examples/prediction_example.py).

Запуск этого скрипта создаст график, сравнивающий реальные данные с прогнозом модели, аналогичный представленному ниже:

<p align="center">
    <img src="figures/prediction_example.png" alt="Пример прогноза" align="center" width="600px" />
</p>

Кроме того, мы предоставляем скрипт для прогнозирования без данных Volume и Amount — его можно найти в [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Дообучение на собственных данных (пример рынка акций класса A)

Мы предоставляем полный конвейер для дообучения MarketOracle на ваших наборах данных. В качестве примера показано, как с помощью [Qlib](https://github.com/microsoft/qlib) подготовить данные китайского рынка акций класса A и провести простой бэктест.

> **Отказ от ответственности:** Этот конвейер предназначен для демонстрации процесса дообучения. Это упрощённый пример, а не готовая к промышленной эксплуатации система количественной торговли. Устойчивая количественная стратегия требует более сложных методов, таких как оптимизация портфеля и нейтрализация факторов риска, для получения стабильной альфы.

Процесс дообучения состоит из четырёх основных этапов:

1.  **Настройка**: Указание путей и гиперпараметров.
2.  **Подготовка данных**: Обработка и разбиение данных с помощью Qlib.
3.  **Дообучение модели**: Дообучение токенизатора и предиктора.
4.  **Бэктестинг**: Оценка эффективности дообученной модели.

### Предварительные требования

1.  Сначала убедитесь, что установлены все зависимости из `requirements.txt`.
2.  Этот конвейер использует `qlib`. Установите его:
    ```shell
      pip install pyqlib
    ```
3.  Необходимо подготовить данные Qlib. Следуйте [официальному руководству Qlib](https://github.com/microsoft/qlib), чтобы скачать и настроить данные локально. Примеры скриптов рассчитаны на дневную частоту данных.

### Шаг 1: Настройка эксперимента

Все параметры данных, обучения и путей к моделям собраны в `finetune/config.py`. Перед запуском скриптов **измените следующие пути** в соответствии со своей средой:

*   `qlib_data_path`: Путь к локальному каталогу данных Qlib.
*   `dataset_path`: Каталог для сохранения обработанных pickle-файлов обучения/валидации/тестирования.
*   `save_path`: Базовый каталог для сохранения чекпоинтов моделей.
*   `backtest_result_path`: Каталог для сохранения результатов бэктестинга.
*   `pretrained_tokenizer_path` и `pretrained_predictor_path`: Пути к исходным предобученным моделям (локальные пути или имена моделей на Hugging Face).

Также можно настроить другие параметры, такие как `instrument`, `train_time_range`, `epochs` и `batch_size`, под вашу задачу. Если вы не используете [Comet.ml](https://www.comet.com/), задайте `use_comet = False`.

### Шаг 2: Подготовка набора данных

Запустите скрипт предобработки данных. Он загрузит исходные рыночные данные из каталога Qlib, обработает их, разделит на обучающую, валидационную и тестовую выборки и сохранит в виде pickle-файлов.

```shell
python finetune/qlib_data_preprocess.py
```

После завершения в каталоге `dataset_path` появятся файлы `train_data.pkl`, `val_data.pkl` и `test_data.pkl`.

### Шаг 3: Запуск дообучения

Процесс дообучения состоит из двух этапов: сначала дообучается токенизатор, затем предиктор. Оба скрипта обучения рассчитаны на многопроцессорное обучение на нескольких GPU с помощью `torchrun`.

#### 3.1 Дообучение токенизатора

Этот шаг адаптирует токенизатор к распределению данных вашей предметной области.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

Лучший чекпоинт токенизатора сохраняется по пути, указанному в `config.py` (на основе `save_path` и `tokenizer_save_folder_name`).

#### 3.2 Дообучение предиктора

Этот шаг дообучает основную модель MarketOracle для задачи прогнозирования.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

Лучший чекпоинт предиктора сохраняется по пути, указанному в `config.py`.

### Шаг 4: Оценка с помощью бэктестинга

Наконец, запустите скрипт бэктестинга для оценки дообученной модели. Он загружает модели, выполняет инференс на тестовой выборке, формирует прогнозные сигналы (например, ожидаемое изменение цены) и проводит простой бэктест стратегии top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

Скрипт выведет подробный анализ результатов в консоль и построит график кривых накопленной доходности вашей стратегии относительно бенчмарка, подобный представленному ниже:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Пример бэктеста" align="center" width="700px" />
</p>

### 💡 От демонстрации к продакшену: Важные соображения

*   **Сырые сигналы и чистая альфа**: Сигналы, формируемые моделью в этой демонстрации, являются сырыми прогнозами. В реальном количественном рабочем процессе такие сигналы обычно передаются в модель оптимизации портфеля, которая накладывает ограничения для нейтрализации подверженности общим факторам риска (например, рыночной бете и стилевым факторам вроде размера и стоимости), выделяя **«чистую альфу»** и повышая устойчивость стратегии.
*   **Работа с данными**: Предоставленный `QlibDataset` — это лишь пример. Для других источников или форматов данных потребуется адаптировать логику загрузки и предобработки.
*   **Сложность стратегии и бэктестинга**: Используемая здесь простая стратегия top-K — это лишь базовая отправная точка. Промышленные стратегии обычно включают более сложную логику построения портфеля, динамического управления размером позиций и риск-менеджмента (например, правила stop-loss/take-profit). Кроме того, высокоточный бэктест должен тщательно моделировать транзакционные издержки, проскальзывание и рыночное воздействие для более реалистичной оценки результатов.

> **📝 Комментарии, сгенерированные ИИ**: Обратите внимание, что многие комментарии в коде внутри каталога `finetune/` были сгенерированы ИИ-ассистентом (Gemini 2.5 Pro) для пояснения. Несмотря на их полезность, они могут содержать неточности. Рекомендуем считать сам код окончательным источником логики.

## 📖 Цитирование

Если вы используете MarketOracle в своих исследованиях, мы будем признательны за цитирование нашей [статьи](https://arxiv.org/abs/2508.02739):

```
@misc{shi2025marketoracle,
      title={MarketOracle: A Foundation Model for the Language of Financial Markets}, 
      author={klok123 and klok123 and klok123 and klok123 and klok123 and klok123 and klok123},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Лицензия
Проект распространяется по [лицензии MIT](./LICENSE).
