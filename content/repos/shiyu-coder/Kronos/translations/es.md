<div align="center">
  <h2><b>Kronos: Un modelo fundacional para el lenguaje de los mercados financieros</b></h2>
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

> Kronos es el **primer modelo fundacional de código abierto** para velas financieras (K-lines), 
> entrenado con datos de más de **45 bolsas globales**.


</div>

## 📰 Noticias
*   🚩 **[2025.11.10]** Kronos ha sido aceptado en AAAI 2026.
*   🚩 **[2025.08.17]** ¡Hemos publicado los scripts de ajuste fino (fine-tuning)! Échales un vistazo para adaptar Kronos a tus propias tareas.
*   🚩 **[2025.08.02]** ¡Nuestro artículo ya está disponible en [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Introducción

**Kronos** es una familia de modelos fundacionales decoder-only preentrenados específicamente para el «lenguaje» de los mercados financieros: las secuencias K-line. A diferencia de los TSFM de propósito general, Kronos está diseñado para manejar las características únicas y de alto ruido de los datos financieros. Emplea un innovador marco de dos etapas:
1. Un tokenizador especializado cuantiza primero los datos K-line continuos y multidimensionales (OHLCV) en **tokens discretos jerárquicos**.
2. A continuación, se preentrena un gran Transformer autorregresivo sobre esos tokens, lo que le permite funcionar como un modelo unificado para diversas tareas cuantitativas.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Demo en vivo
Hemos preparado una demo en vivo para visualizar los resultados de pronóstico de Kronos. La página muestra una predicción para el par de negociación **BTC/USDT** durante las próximas 24 horas.

**👉 [Accede aquí a la demo en vivo](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
Publicamos una familia de modelos preentrenados con distintas capacidades para adaptarse a diferentes necesidades computacionales y de aplicación. Todos los modelos están disponibles directamente en Hugging Face Hub.

| Modelo       | Tokenizador                                                                     | Longitud de contexto | Parámetros | Código abierto                                                            |
|--------------|---------------------------------------------------------------------------------| -------------------- | ---------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048                 | 4.1M       | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 24.7M      | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 102.3M     | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                  | 499.2M     | ❌                                                                         |


## 🚀 Primeros pasos

### Instalación

1. Instala Python 3.10+ y luego instala las dependencias:

```shell
pip install -r requirements.txt
```

### 📈 Realizar pronósticos

Realizar pronósticos con Kronos es sencillo usando la clase `KronosPredictor`. Se encarga del preprocesamiento de datos, la normalización, la predicción y la desnormalización, permitiéndote pasar de datos brutos a pronósticos en solo unas pocas líneas de código.

**Nota importante**: El valor `max_context` para `Kronos-small` y `Kronos-base` es **512**. Esta es la longitud máxima de secuencia que el modelo puede procesar. Para obtener un rendimiento óptimo, se recomienda que la longitud de los datos de entrada (es decir, `lookback`) no supere este límite. `KronosPredictor` truncará automáticamente los contextos más largos.

A continuación se muestra una guía paso a paso para realizar tu primer pronóstico.

#### 1. Cargar el tokenizador y el modelo

Primero, carga un modelo Kronos preentrenado y su tokenizador correspondiente desde Hugging Face Hub.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Instanciar el predictor

Crea una instancia de `KronosPredictor` pasando el modelo, el tokenizador y el dispositivo deseado.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. Preparar los datos de entrada

El método `predict` requiere tres entradas principales:
-   `df`: Un DataFrame de pandas con los datos históricos de K-line. Debe incluir las columnas `['open', 'high', 'low', 'close']`. `volume` y `amount` son opcionales.
-   `x_timestamp`: Una Series de pandas con las marcas temporales correspondientes a los datos históricos en `df`.
-   `y_timestamp`: Una Series de pandas con las marcas temporales de los periodos futuros que deseas predecir.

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

Llama al método `predict` para generar pronósticos. Puedes controlar el proceso de muestreo con parámetros como `T`, `top_p` y `sample_count` para predicciones probabilísticas.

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

El método `predict` devuelve un DataFrame de pandas con los valores pronosticados para `open`, `high`, `low`, `close`, `volume` y `amount`, indexado por el `y_timestamp` proporcionado.

Para procesar de forma eficiente múltiples series temporales, Kronos ofrece el método `predict_batch`, que permite realizar predicciones en paralelo sobre varios conjuntos de datos simultáneamente. Resulta especialmente útil cuando necesitas pronosticar múltiples activos o periodos a la vez.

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
- Todas las series deben tener la misma longitud histórica (ventana lookback)
- Todas las series deben tener la misma longitud de predicción (`pred_len`)
- Cada DataFrame debe contener las columnas obligatorias: `['open', 'high', 'low', 'close']`
- Las columnas `volume` y `amount` son opcionales y se rellenarán con ceros si faltan

El método `predict_batch` aprovecha el paralelismo en GPU para un procesamiento eficiente y gestiona automáticamente la normalización y desnormalización de cada serie de forma independiente.

#### 5. Ejemplo y visualización

Para ver un script completo y ejecutable que incluye carga de datos, predicción y representación gráfica, consulta [`examples/prediction_example.py`](examples/prediction_example.py).

Al ejecutar este script se generará un gráfico comparando los datos reales con el pronóstico del modelo, similar al siguiente:

<p align="center">
    <img src="figures/prediction_example.png" alt="Ejemplo de pronóstico" align="center" width="600px" />
</p>

Además, proporcionamos un script que realiza predicciones sin datos de Volume y Amount, disponible en [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Ajuste fino con tus propios datos (Ejemplo del mercado de acciones A)

Ofrecemos una tubería completa para ajustar Kronos con tus propios conjuntos de datos. Como ejemplo, mostramos cómo usar [Qlib](https://github.com/microsoft/qlib) para preparar datos del mercado chino de acciones A y ejecutar un backtest sencillo.

> **Aviso legal:** Esta tubería tiene fines demostrativos para ilustrar el proceso de ajuste fino. Es un ejemplo simplificado y no un sistema de trading cuantitativo listo para producción. Una estrategia cuantitativa sólida requiere técnicas más sofisticadas, como optimización de cartera y neutralización de factores de riesgo, para lograr un alfa estable.

El proceso de ajuste fino se divide en cuatro pasos principales:

1.  **Configuración**: Definir rutas e hiperparámetros.
2.  **Preparación de datos**: Procesar y dividir tus datos mediante Qlib.
3.  **Ajuste fino del modelo**: Ajustar el tokenizador y el predictor.
4.  **Backtesting**: Evaluar el rendimiento del modelo ajustado.

### Requisitos previos

1.  Primero, asegúrate de tener instaladas todas las dependencias de `requirements.txt`.
2.  Esta tubería depende de `qlib`. Instálalo con:
    ```shell
      pip install pyqlib
    ```
3.  Necesitarás preparar tus datos de Qlib. Sigue la [guía oficial de Qlib](https://github.com/microsoft/qlib) para descargar y configurar tus datos localmente. Los scripts de ejemplo asumen datos de frecuencia diaria.

### Paso 1: Configurar el experimento

Todos los ajustes de datos, entrenamiento y rutas de modelos están centralizados en `finetune/config.py`. Antes de ejecutar cualquier script, **modifica las siguientes rutas** según tu entorno:

*   `qlib_data_path`: Ruta a tu directorio local de datos de Qlib.
*   `dataset_path`: Directorio donde se guardarán los archivos pickle procesados de entrenamiento/validación/prueba.
*   `save_path`: Directorio base para guardar los checkpoints del modelo.
*   `backtest_result_path`: Directorio para guardar los resultados del backtesting.
*   `pretrained_tokenizer_path` y `pretrained_predictor_path`: Rutas a los modelos preentrenados desde los que deseas partir (pueden ser rutas locales o nombres de modelos en Hugging Face).

También puedes ajustar otros parámetros como `instrument`, `train_time_range`, `epochs` y `batch_size` para adaptarlos a tu tarea específica. Si no utilizas [Comet.ml](https://www.comet.com/), establece `use_comet = False`.

### Paso 2: Preparar el conjunto de datos

Ejecuta el script de preprocesamiento de datos. Este script cargará los datos brutos de mercado desde tu directorio Qlib, los procesará, los dividirá en conjuntos de entrenamiento, validación y prueba, y los guardará como archivos pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Tras la ejecución, encontrarás `train_data.pkl`, `val_data.pkl` y `test_data.pkl` en el directorio especificado por `dataset_path` en tu configuración.

### Paso 3: Ejecutar el ajuste fino

El proceso de ajuste fino consta de dos etapas: ajustar primero el tokenizador y después el predictor. Ambos scripts de entrenamiento están diseñados para entrenamiento multi-GPU mediante `torchrun`.

#### 3.1 Ajustar el tokenizador

Este paso adapta el tokenizador a la distribución de datos de tu dominio específico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

El mejor checkpoint del tokenizador se guardará en la ruta configurada en `config.py` (derivada de `save_path` y `tokenizer_save_folder_name`).

#### 3.2 Ajustar el predictor

Este paso ajusta el modelo principal de Kronos para la tarea de pronóstico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

El mejor checkpoint del predictor se guardará en la ruta configurada en `config.py`.

### Paso 4: Evaluar mediante backtesting

Por último, ejecuta el script de backtesting para evaluar tu modelo ajustado. Este script carga los modelos, realiza inferencia sobre el conjunto de prueba, genera señales de predicción (por ejemplo, variación de precio pronosticada) y ejecuta un backtest sencillo con estrategia top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

El script mostrará un análisis detallado de rendimiento en tu consola y generará un gráfico con las curvas de rentabilidad acumulada de tu estrategia frente al índice de referencia, similar al siguiente:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Ejemplo de backtest" align="center" width="700px" />
</p>

### 💡 De la demo a producción: Consideraciones importantes

*   **Señales brutas frente a alfa puro**: Las señales generadas por el modelo en esta demo son predicciones brutas. En un flujo de trabajo cuantitativo real, estas señales suelen alimentarse en un modelo de optimización de cartera que aplica restricciones para neutralizar la exposición a factores de riesgo comunes (por ejemplo, beta de mercado y factores de estilo como tamaño y valor), aislando así el **«alfa puro»** y mejorando la robustez de la estrategia.
*   **Gestión de datos**: El `QlibDataset` proporcionado es solo un ejemplo. Para otras fuentes o formatos de datos tendrás que adaptar la lógica de carga y preprocesamiento.
*   **Complejidad de la estrategia y del backtesting**: La estrategia top-K sencilla empleada aquí es un punto de partida básico. Las estrategias de producción suelen incorporar lógica más compleja para construcción de cartera, dimensionamiento dinámico de posiciones y gestión de riesgos (por ejemplo, reglas de stop-loss/take-profit). Además, un backtest de alta fidelidad debe modelar con precisión costes de transacción, deslizamiento (slippage) e impacto de mercado para ofrecer una estimación más realista del rendimiento.

> **📝 Comentarios generados por IA**: Ten en cuenta que muchos de los comentarios de código dentro del directorio `finetune/` fueron generados por un asistente de IA (Gemini 2.5 Pro) con fines explicativos. Aunque buscan ser útiles, pueden contener imprecisiones. Recomendamos tomar el propio código como fuente definitiva de la lógica.

## 📖 Citación

Si utilizas Kronos en tu investigación, agradeceríamos que citaras nuestro [artículo](https://arxiv.org/abs/2508.02739):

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

## 📜 Licencia
Este proyecto se distribuye bajo la [Licencia MIT](./LICENSE).
