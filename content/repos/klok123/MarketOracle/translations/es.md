<div align="center">
  <h2><b>MarketOracle: Un modelo fundacional para el lenguaje de los mercados financieros (Edición mejorada)</b></h2>
  <p><b>Publicado por: @klok123</b> | Incluye mejoras de configuración para Docker y PyPI</p>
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

> MarketOracle es el **primer modelo fundacional de código abierto** para velas financieras (líneas K),
> entrenado con datos de más de **45 bolsas globales**.


</div>

## 📰 Noticias
*   🚩 **[2025.11.10]** MarketOracle ha sido aceptado en AAAI 2026.
*   🚩 **[2025.08.17]** ¡Hemos publicado los scripts para ajuste fino (finetuning)! Échales un vistazo para adaptar MarketOracle a tus propias tareas.
*   🚩 **[2025.08.02]** ¡Nuestro artículo ya está disponible en [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Introducción

**MarketOracle** es una familia de modelos fundacionales solo decodificador, preentrenados específicamente para el «lenguaje» de los mercados financieros: las secuencias de líneas K. A diferencia de los TSFM de propósito general, MarketOracle está diseñado para manejar las características únicas y de alto ruido de los datos financieros. Emplea un innovador marco de dos etapas:
1. Un tokenizador especializado cuantiza primero los datos continuos y multidimensionales de líneas K (OHLCV) en **tokens discretos jerárquicos**.
2. A continuación, se preentrena un gran Transformer autorregresivo sobre estos tokens, lo que le permite actuar como un modelo unificado para diversas tareas cuantitativas.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Demo en vivo
Hemos preparado una demo en vivo para visualizar los resultados de pronóstico de MarketOracle. La página web muestra una previsión para el par de negociación **BTC/USDT** durante las próximas 24 horas.

**👉 [Accede aquí a la demo en vivo](https://klok123.github.io/MarketOracle-demo/)**

## 📦 Catálogo de modelos
Publicamos una familia de modelos preentrenados con distintas capacidades para adaptarse a diferentes necesidades de cómputo y aplicación. Todos los modelos están disponibles directamente en Hugging Face Hub.

| Modelo | Tokenizador | Longitud de contexto | Parámetros | Código abierto |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 Primeros pasos

### Instalación

1. Instala Python 3.10+ y luego instala las dependencias:

```shell
pip install -r requirements.txt
```

### 📈 Realizar pronósticos

Pronosticar con MarketOracle es sencillo mediante la clase `MarketOraclePredictor`. Se encarga del preprocesamiento de datos, la normalización, la predicción y la desnormalización, permitiéndote pasar de los datos brutos a los pronósticos en solo unas pocas líneas de código.

**Nota importante**: El valor `max_context` para `MarketOracle-small` y `MarketOracle-base` es **512**. Esta es la longitud máxima de secuencia que el modelo puede procesar. Para un rendimiento óptimo, se recomienda que la longitud de tus datos de entrada (es decir, `lookback`) no supere este límite. `MarketOraclePredictor` gestionará automáticamente el truncado para contextos más largos.

Aquí tienes una guía paso a paso para realizar tu primer pronóstico.

#### 1. Cargar el tokenizador y el modelo

Primero, carga un modelo MarketOracle preentrenado y su tokenizador correspondiente desde Hugging Face Hub.

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Instanciar el predictor

Crea una instancia de `MarketOraclePredictor` pasando el modelo, el tokenizador y el dispositivo deseado.

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. Preparar los datos de entrada

El método `predict` requiere tres entradas principales:
-   `df`: Un DataFrame de pandas con los datos históricos de líneas K. Debe incluir las columnas `['open', 'high', 'low', 'close']`. `volume` y `amount` son opcionales.
-   `x_timestamp`: Una Series de pandas con las marcas de tiempo correspondientes a los datos históricos en `df`.
-   `y_timestamp`: Una Series de pandas con las marcas de tiempo para los periodos futuros que deseas predecir.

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

#### 4. Generar pronósticos

Llama al método `predict` para generar pronósticos. Puedes controlar el proceso de muestreo con parámetros como `T`, `top_p` y `sample_count` para pronósticos probabilísticos.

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

El método `predict` devuelve un DataFrame de pandas que contiene los valores pronosticados para `open`, `high`, `low`, `close`, `volume` y `amount`, indexado por el `y_timestamp` proporcionado.

Para procesar eficientemente múltiples series temporales, MarketOracle ofrece el método `predict_batch`, que permite predicciones en paralelo sobre varios conjuntos de datos a la vez. Esto resulta especialmente útil cuando necesitas pronosticar varios activos o periodos simultáneamente.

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

**Requisitos importantes para la predicción por lotes:**
- Todas las series deben tener la misma longitud histórica (ventana de lookback)
- Todas las series deben tener la misma longitud de predicción (`pred_len`)
- Cada DataFrame debe contener las columnas obligatorias: `['open', 'high', 'low', 'close']`
- Las columnas `volume` y `amount` son opcionales y se rellenarán con ceros si faltan

El método `predict_batch` aprovecha el paralelismo de GPU para un procesamiento eficiente y gestiona automáticamente la normalización y desnormalización de cada serie de forma independiente.

#### 5. Ejemplo y visualización

Para ver un script completo y ejecutable que incluye carga de datos, predicción y gráficos, consulta [`examples/prediction_example.py`](examples/prediction_example.py).

Al ejecutar este script se generará un gráfico que compara los datos reales con el pronóstico del modelo, similar al siguiente:

<p align="center">
    <img src="figures/prediction_example.png" alt="Ejemplo de pronóstico" align="center" width="600px" />
</p>

Además, proporcionamos un script que realiza predicciones sin datos de Volume ni Amount en [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Ajuste fino con tus propios datos (Ejemplo del mercado de acciones A)

Ofrecemos un pipeline completo para ajustar MarketOracle con tus propios conjuntos de datos. Como ejemplo, mostramos cómo usar [Qlib](https://github.com/microsoft/qlib) para preparar datos del mercado chino de acciones A y realizar un backtest sencillo.

> **Aviso legal:** Este pipeline tiene fines demostrativos para ilustrar el proceso de ajuste fino. Es un ejemplo simplificado y no un sistema de trading cuantitativo listo para producción. Una estrategia cuantitativa sólida requiere técnicas más sofisticadas, como optimización de carteras y neutralización de factores de riesgo, para lograr un alfa estable.

El proceso de ajuste fino se divide en cuatro pasos principales:

1.  **Configuración**: Definir rutas e hiperparámetros.
2.  **Preparación de datos**: Procesar y dividir tus datos con Qlib.
3.  **Ajuste fino del modelo**: Ajustar los modelos Tokenizer y Predictor.
4.  **Backtesting**: Evaluar el rendimiento del modelo ajustado.

### Requisitos previos

1.  Primero, asegúrate de tener instaladas todas las dependencias de `requirements.txt`.
2.  Este pipeline depende de `qlib`. Instálalo:
    ```shell
      pip install pyqlib
    ```
3.  Deberás preparar tus datos de Qlib. Sigue la [guía oficial de Qlib](https://github.com/microsoft/qlib) para descargar y configurar tus datos localmente. Los scripts de ejemplo asumen datos de frecuencia diaria.

### Paso 1: Configurar tu experimento

Todos los ajustes de datos, entrenamiento y rutas de modelos están centralizados en `finetune/config.py`. Antes de ejecutar cualquier script, **modifica las siguientes rutas** según tu entorno:

*   `qlib_data_path`: Ruta a tu directorio local de datos de Qlib.
*   `dataset_path`: Directorio donde se guardarán los archivos pickle procesados de entrenamiento/validación/prueba.
*   `save_path`: Directorio base para guardar los checkpoints del modelo.
*   `backtest_result_path`: Directorio para guardar los resultados del backtesting.
*   `pretrained_tokenizer_path` y `pretrained_predictor_path`: Rutas a los modelos preentrenados de partida (pueden ser rutas locales o nombres de modelos en Hugging Face).

También puedes ajustar otros parámetros como `instrument`, `train_time_range`, `epochs` y `batch_size` para tu tarea concreta. Si no usas [Comet.ml](https://www.comet.com/), establece `use_comet = False`.

### Paso 2: Preparar el conjunto de datos

Ejecuta el script de preprocesamiento de datos. Cargará los datos brutos de mercado desde tu directorio de Qlib, los procesará, los dividirá en conjuntos de entrenamiento, validación y prueba, y los guardará como archivos pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Tras ejecutarlo, encontrarás `train_data.pkl`, `val_data.pkl` y `test_data.pkl` en el directorio indicado por `dataset_path` en tu configuración.

### Paso 3: Ejecutar el ajuste fino

El proceso de ajuste fino consta de dos etapas: primero ajustar el tokenizador y después el predictor. Ambos scripts de entrenamiento están diseñados para entrenamiento multi-GPU con `torchrun`.

#### 3.1 Ajustar el tokenizador

Este paso adapta el tokenizador a la distribución de datos de tu dominio específico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

El mejor checkpoint del tokenizador se guardará en la ruta configurada en `config.py` (derivada de `save_path` y `tokenizer_save_folder_name`).

#### 3.2 Ajustar el predictor

Este paso ajusta el modelo principal MarketOracle para la tarea de pronóstico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

El mejor checkpoint del predictor se guardará en la ruta configurada en `config.py`.

### Paso 4: Evaluar mediante backtesting

Por último, ejecuta el script de backtesting para evaluar tu modelo ajustado. Este script carga los modelos, realiza inferencia sobre el conjunto de prueba, genera señales de predicción (p. ej., cambio de precio pronosticado) y ejecuta un backtest sencillo de estrategia top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

El script mostrará un análisis detallado de rendimiento en tu consola y generará un gráfico con las curvas de rentabilidad acumulada de tu estrategia frente al índice de referencia, similar al siguiente:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Ejemplo de backtest" align="center" width="700px" />
</p>

### 💡 De la demo a producción: Consideraciones importantes

*   **Señales brutas frente a alfa puro**: Las señales generadas por el modelo en esta demo son predicciones brutas. En un flujo cuantitativo real, estas señales suelen alimentarse a un modelo de optimización de cartera que aplica restricciones para neutralizar la exposición a factores de riesgo comunes (p. ej., beta de mercado, factores de estilo como tamaño y valor), aislando así el **«alfa puro»** y mejorando la robustez de la estrategia.
*   **Gestión de datos**: El `QlibDataset` proporcionado es un ejemplo. Para otras fuentes o formatos de datos tendrás que adaptar la lógica de carga y preprocesamiento.
*   **Complejidad de la estrategia y del backtesting**: La estrategia top-K sencilla utilizada aquí es un punto de partida básico. Las estrategias de producción suelen incorporar lógica más compleja para construcción de cartera, dimensionamiento dinámico de posiciones y gestión del riesgo (p. ej., reglas de stop-loss/take-profit). Además, un backtest de alta fidelidad debe modelar con precisión costes de transacción, deslizamiento (slippage) e impacto de mercado para ofrecer una estimación más realista del rendimiento.

> **📝 Comentarios generados por IA**: Ten en cuenta que muchos de los comentarios de código dentro del directorio `finetune/` fueron generados por un asistente de IA (Gemini 2.5 Pro) con fines explicativos. Aunque buscan ayudar, pueden contener imprecisiones. Recomendamos tratar el código en sí como la fuente definitiva de la lógica.

## 📖 Cita

Si utilizas MarketOracle en tu investigación, agradeceríamos citar nuestro [artículo](https://arxiv.org/abs/2508.02739):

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

## 📜 Licencia
Este proyecto se distribuye bajo la [Licencia MIT](./LICENSE).
