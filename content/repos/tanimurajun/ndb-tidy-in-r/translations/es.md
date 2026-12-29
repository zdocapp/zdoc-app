# Conversión de datos de facturas médicas NDB a formato largo diario

[![Verificado en R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#requisitos)
[![Verificado en Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#requisitos)
[![License BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-green.svg)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1515682551.svg)](https://doi.org/10.5281/zenodo.25730737)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/ndb-tidy-in-r) | 
[English](https://zdoc.app/en/tanimurajun/ndb-tidy-in-r) | 
[Español](https://zdoc.app/es/tanimurajun/ndb-tidy-in-r) | 
[Français](https://zdoc.app/fr/tanimurajun/ndb-tidy-in-r) | 
[한국어](https://zdoc.app/ko/tanimurajun/ndb-tidy-in-r) | 
[Português](https://zdoc.app/pt/tanimurajun/ndb-tidy-in-r) | 
[Русский](https://zdoc.app/ru/tanimurajun/ndb-tidy-in-r) | 
[中文](https://zdoc.app/zh/tanimurajun/ndb-tidy-in-r)

NDB es la base de datos nacional de Japón que recopila las facturas médicas (*receipts*) del seguro de salud, así como la información de los chequeos médicos específicos y la orientación sanitaria específica. Resulta adecuada para analizar a escala nacional el número de actos médicos y prescripciones, las diferencias regionales, la evolución anual y los costes médicos, además de permitir el seguimiento de la evolución de cada paciente.

Este repositorio transforma los actos médicos ambulatorios, de hospitalización y de DPC en un formato largo (*long format*), donde cada fila representa «una fecha de facturación específica de una partida concreta». Al añadir el identificador del paciente (ID) a cada fila, es posible rastrear cuándo y qué actos médicos recibió un mismo paciente. La implementación está hecha en R + Quarto.

Quienes planean realizar análisis pueden utilizar este código para planificar el procedimiento de preprocesamiento y acordar la entrada/salida (I/O) con el análisis posterior antes de recibir los datos de extracción especial de la NDB del Ministerio de Salud, Trabajo y Bienestar de Japón (MHLW). Con los datos de muestra públicos también es posible generar los archivos de salida.

## Índice

- [Resumen](#resumen)
- [Requisitos](#requisitos)
- [Uso](#uso)
- [Estructura de archivos](#estructura-de-archivos)
- [Contenido del análisis](#contenido-del-análisis)
- [Particularidades y precauciones de los datos](#particularidades-y-precauciones-de-los-datos)
- [Alcance](#alcance)
- [Citación y agradecimientos](#citación-y-agradecimientos)
- [Licencia](#licencia)

## Resumen

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

Los números 01 a 06 corresponden a los capítulos del [cuaderno de Quarto](notebooks/01_data_preparation.qmd). En 01–04 se organizan los actos médicos por día, en 05 se concatenan verticalmente y en 06 se asigna el ID del paciente.

Si una misma partida se factura varias veces el mismo día, se agrupa en una sola fila y el recuento correspondiente a ese día se almacena en la columna `daily_count`. Para el seguimiento de pacientes se utiliza ID5.

## Requisitos

Se ha verificado el funcionamiento con R 4.6.2 y Quarto 1.10.19.

- R
- Quarto
- Paquetes de R: `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## Uso

### 1. Ejecutar con los datos de muestra públicos

```sh
# リポジトリのルートで実行
Rscript run.R
```

La primera vez, se descargan automáticamente 4 archivos ZIP del Ministerio de Salud, Trabajo y Bienestar en `data/public/`. Si existe `run-config.rds`, elimínalo o muévelo fuera del repositorio antes de ejecutar.

Ten en cuenta que los datos de muestra públicos de 01–05 no contienen ID5. Por ello, en 06 se utilizan otros datos ficticios de vinculación (DS02) proporcionados por el ministerio. Como DS02 tampoco incluye la columna ID5, se emplea el ID0 ficticio contenido en ellos para verificar hasta la creación de la tabla de correspondencia entre el número secuencial de la factura y el ID del paciente. Dado que los datos de origen difieren de los del detalle diario, no se adjunta el ID del paciente.

Para regenerar el archivo Markdown para GitHub, ejecuta `Rscript run.R --gfm`.

<details>
<summary>Si preparas los archivos ZIP manualmente</summary>

Descarga los siguientes 4 archivos y colócalos tal cual en formato ZIP en `data/public/`, sin cambiar sus nombres.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip) (atención médica ambulatoria)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip) (hospitalización médica)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip) (DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip) (datos ficticios de vinculación NDB–base de datos de cuidados a largo plazo; se utilizan los registros RE médicos y de DPC de DS02)

</details>

### 2. Ejecutar secuencialmente en el cuaderno de Quarto

También se obtienen los mismos resultados si abres el [cuaderno de Quarto](notebooks/01_data_preparation.qmd) en RStudio o un entorno similar y ejecutas los bloques de código en orden de arriba hacia abajo. El procesamiento algorítmico se ha mantenido dentro de cada bloque en la medida de lo posible (los bloques posteriores pueden usar funciones definidas en bloques anteriores).

### 3. Ejecutar con datos de extracción especial

Se espera que la carpeta de entrada tenga la siguiente estructura. Los archivos CSV deben tener los nombres de columna en la primera fila y el nombre de archivo debe comenzar con el año y mes de atención médica (6 dígitos).

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

En la raíz del repositorio, guarda las ubicaciones de entrada y salida en `run-config.rds` como se muestra a continuación y luego ejecuta el script. La carpeta de salida debe estar fuera del repositorio.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

Los datos intermedios se guardan en `stages/` dentro de la carpeta de salida especificada, y el informe de ejecución en `reports/01_data_preparation.html`. Dado que el HTML contiene agregaciones de datos reales, no lo publiques.

Mientras exista `run-config.rds`, utiliza `Rscript run.R` para generar el HTML. El renderizado directo del cuaderno y la generación de Markdown mediante `--gfm` se detienen. Cuando vuelvas a ejecutar con los datos de muestra públicos, mueve `run-config.rds` fuera del repositorio.

### 4. Carga de las tablas transformadas

Tras la ejecución, establece la raíz del repositorio como directorio de trabajo y carga los resultados en R de la siguiente manera. Si ejecutaste con datos de extracción especial, sustituye `data/work` por la carpeta de salida especificada.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

Las columnas principales de los detalles diarios (`claims$si`) son las siguientes:

| Columna | Descripción |
| --- | --- |
| `source_type` | Distinción entre ambulatorio, hospitalización y DPC (`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | Número secuencial de la factura |
| `re_seq1_no` | Orden de fila del registro RE correspondiente. En el DPC de la muestra pública, este valor se calcula a partir del orden de las filas y difiere del número de clasificación de resumen de la extracción especial. |
| `division` | Clasificación de resumen de DPC (en blanco para registros médicos generales) |
| `seq1_no` | Orden de fila original del registro SI |
| `admission_date` | Fecha de ingreso (en blanco para ambulatorio) |
| `service_date` | Fecha de facturación del acto |
| `prac_act_cd` | Código de acto médico |
| `daily_count` | Número de veces facturado ese día |
| `req_ym` | Año y mes de reclamación |

A continuación se presenta la lista de salidas:

| Salida | Qué representa cada fila | Muestra pública | Combinado con los mismos datos de extracción |
| --- | --- | :---: | :---: |
| `claims$si` | Un día de un detalle de acto médico (SI) | ○ | ○ |
| `claims$cd` | Un detalle de información de codificación de DPC (CD) | ○ | ○ |
| `followup$headers` | ID del paciente y año/mes de atención correspondientes a un número secuencial | ○ | ○ |
| `followup$si` | Un día de SI con la columna de ID del paciente añadida | — | ○ |
| `followup$cd` | Un detalle de CD con la columna de ID del paciente añadida | — | ○ |

En 06, antes de añadir `patient_id` a cada fila de 05, se comprueba que no haya números secuenciales duplicados ni faltantes, y que coincidan tanto la distinción médico/DPC como el mes de atención.

## Estructura de archivos

```text
.
├── run.R                  # 一括実行
├── R/
│   ├── io.R               # 読み込み（列位置、ZIP内のファイル名）
│   └── render.R           # ノートの実行
├── notebooks/
│   ├── 01_data_preparation.qmd         # 01〜06の全章を含むノート
│   └── 01_data_preparation_results.md  # その実行結果
├── data/                  # 公開ZIPと中間データ
├── CITATION.cff
└── LICENSE
```

## Contenido del análisis

El objetivo es crear detalles diarios que permitan rastrear cuándo y qué actos médicos recibió un mismo paciente. El flujo consta de dos etapas. Puedes consultar el código y los resultados por número de capítulo (sin necesidad de ejecutar R).

### 1. Organizar los actos médicos por día (01–05)

Las facturas médicas están divididas en archivos CSV según el tipo de información. IR contiene la información de la institución médica y el año/mes de reclamación; RE contiene la información común de cada factura (año/mes de atención, fecha de ingreso, etc.); y SI contiene el detalle de los actos médicos. El número secuencial vincula estos registros como pertenecientes a una misma factura.

Los registros ambulatorios, de hospitalización y de DPC se convierten en tablas diarias por separado y se concatenan verticalmente en 05. En 01 y 02 se construye el procesamiento básico que también se reutiliza en capítulos posteriores.

| Capítulo | Objetivo | Tarea |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | Ambulatorio médico | Unir IR y RE a los actos médicos por número secuencial |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | Ambulatorio médico | Expandir por día y verificar los recuentos |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | Hospitalización médica | Aplicar el mismo procesamiento y verificar la coherencia con la fecha de ingreso |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | Distinguir resumen y desglose, y expandir por día |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | Todos | Concatenar verticalmente ambulatorio, hospitalización y DPC |

Nota: IR, RE y SI probablemente corresponden a las iniciales de *IRyou kikan* (institución médica), *REceipt* (factura médica) y *SInryou koui* (acto médico).

### 2. Asignar el ID del paciente a los actos médicos (06)

| Capítulo | Objetivo | Tarea |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | Todos | Crear una tabla de correspondencia número secuencial–ID del paciente a partir de RE y añadir el ID del paciente al detalle diario |

Con los datos de muestra públicos, solo se verifica hasta la creación de la tabla de correspondencia.

El seguimiento de un mismo paciente a lo largo de varios meses o entre registros médicos y de DPC mediante el ID del paciente corresponde al análisis posterior y no se aborda en este repositorio.

### Evolución de la estructura de datos (01–06)

Los datos se transforman a lo largo del proceso de la siguiente manera (ejemplo ficticio).

```text
元のSI（1行 = 1明細の1か月分）
    通番  行為  月の回数  5日  12日
    001   A     3         1    2

      ↓

01　IR・REを結合：診療年月と請求年月が付く
    通番  行為  月の回数  5日  12日  診療年月  請求年月
    001   A     3         1    2     2024-04   2024-05

      ↓

02　日ごとの行に分ける：外来の日別明細（1行 = 1明細の1日分）
（診療年月と日の欄は「診療日」になる）
    通番  行為  診療日      回数   請求年月
    001   A     2024-04-05  1     2024-05
    001   A     2024-04-12  2     2024-05

      ↓

03・04　入院とDPCも、同じ形の日別明細をそれぞれ準備する
    入院の日別明細
    通番  行為  診療日      回数   請求年月
    002   B     2024-04-08  1     2024-05

    DPCの日別明細
    通番  行為  診療日      回数   請求年月
    003   C     2024-04-20  1     2024-05

      ↓

05　外来・入院・DPCを縦に連結する：日別明細
    区分  通番  行為  診療日      回数   請求年月
    外来  001   A     2024-04-05  1     2024-05
    外来  001   A     2024-04-12  2     2024-05
    入院  002   B     2024-04-08  1     2024-05
    DPC   003   C     2024-04-20  1     2024-05

      ↓

06　REから通番と患者IDの対応表を作る（REには通番と患者ID（ID5）の両方がある）
    通番  患者ID
    001   P1
    002   P2
    003   P1

      ↓ 05の日別明細と、通番で照合する

06　患者IDを付ける：患者ID付きの日別明細
    患者ID  区分  通番  行為  診療日      回数   請求年月
    P1      外来  001   A     2024-04-05  1     2024-05
    P1      外来  001   A     2024-04-12  2     2024-05
    P2      入院  002   B     2024-04-08  1     2024-05
    P1      DPC   003   C     2024-04-20  1     2024-05
```

## Particularidades y precauciones de los datos

### Características ya contempladas en el código

- **Fecha de facturación en hospitalizaciones iniciadas el mes anterior:** Para el año y mes de la fecha de facturación se utiliza el año/mes de atención y no la fecha de ingreso. Por ejemplo, si el ingreso fue el 28 de marzo y la factura de abril tiene un recuento en la columna «día 2», la fecha de facturación es el 2 de abril.
- **Desgloses de DPC:** En DPC, una misma factura puede dividirse en varios desgloses, cada uno con su propio registro RE. Como el número secuencial es el mismo en todos los desgloses, el número secuencial por sí solo no indica a qué desglose pertenece una partida. Este código utiliza el orden de las filas y asocia cada partida con el registro RE inmediatamente anterior dentro del mismo número secuencial.

### Precauciones sobre los datos de salida

- **El número de facturas de hospitalización no equivale al número de ingresos.** Una sola hospitalización que abarque marzo y abril genera 2 facturas.
- **El número de días con facturación no equivale a la duración de la estancia.** Incluso durante una hospitalización, los días sin actos facturados pueden no generar filas.
- **En DPC, un mismo acto médico puede aparecer tanto en SI como en CD.** Este código mantiene ambos en tablas separadas. Si sumas los recuentos de ambas tablas, podrías contar un mismo acto dos veces.

## Alcance

Este código está diseñado para datos de extracción especial y su funcionamiento ha sido verificado con los datos de muestra públicos. Si lo utilizas con datos de extracción especial, comprueba los siguientes puntos:

- **Estructura de archivos y nombres de columnas:** La lectura de datos reales se implementó según un formato supuesto. Compáralo con la lista de campos proporcionada y modifica `read_delivery` en [R/io.R](R/io.R) si es necesario.
- **Período de cobertura de ID5:** El ID5 de las facturas se incluye [a partir de las atenciones de febrero de 2022](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6).
- **Partidas con ID5 faltante o no válido:** No se eliminan ni se rellenan con otro ID. Exclúyelas en análisis de seguimiento de pacientes.

Incluso para formatos distintos de la extracción especial, si se trata de datos detallados con ID de paciente, es posible adaptar este flujo modificando la sección de lectura al formato correspondiente.

## Citación y agradecimientos

Si utilizas este código en tu investigación, considera citarlo o mencionarlo en los agradecimientos (opcional). La información necesaria para la citación se encuentra en [CITATION.cff](CITATION.cff).

## Licencia

El código y la documentación de este repositorio se publican bajo la [licencia BSD-3-Clause](LICENSE). La versión [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) sigue rigiéndose por la licencia MIT.

Los datos públicos y materiales del Ministerio de Salud, Trabajo y Bienestar (MHLW) quedan excluidos de esta licencia. Las tablas y resultados de ejecución fueron formateados y agregados por el autor a partir de los [datos de muestra públicos y el conjunto ficticio vinculado NDB–base de datos de cuidados a largo plazo](#1-ejecutar-con-los-datos-de-muestra-públicos). Al utilizarlos, cumple con los [términos de uso del MHLW](https://www.mhlw.go.jp/chosakuken/index.html).
