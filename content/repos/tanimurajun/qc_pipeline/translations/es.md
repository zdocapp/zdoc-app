# Pipeline de control de calidad para Spike Sorting

[![MATLAB R2020b or later](https://img.shields.io/badge/MATLAB-R2020b%2B-orange)](#requirements)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1141264637.svg)](https://doi.org/10.5281/zenodo.25731398)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/qc_pipeline) | 
[Español](https://zdoc.app/es/tanimurajun/qc_pipeline) | 
[Français](https://zdoc.app/fr/tanimurajun/qc_pipeline) | 
[日本語](https://zdoc.app/ja/tanimurajun/qc_pipeline) | 
[한국어](https://zdoc.app/ko/tanimurajun/qc_pipeline) | 
[Português](https://zdoc.app/pt/tanimurajun/qc_pipeline) | 
[Русский](https://zdoc.app/ru/tanimurajun/qc_pipeline) | 
[中文](https://zdoc.app/zh/tanimurajun/qc_pipeline)

Este repositorio proporciona scripts de MATLAB para calcular métricas de control de calidad (QC) en registros unicelulares con clasificación de espigas (spike sorting) capturados con hardware y software de Open Ephys. El objetivo de este pipeline es evaluar las siguientes tres métricas de QC para datos registrados con Open Ephys, clasificados con KiloSort4 y curados manualmente en Phy2:

- **Puntuación de aislamiento (ISO score):** evaluación del aislamiento de la forma de onda frente a la señal de ruido (basada en Joshua et al. 2007)
- **Puntuación de diferencia de forma de onda (wave_diff):** evaluación de la estabilidad de la forma de onda durante la sesión de registro (véase Galvan et al. 2025)
- **Tasa de violación del período refractario (tasa de violación de ISI, ISIv):** evaluación de la plausibilidad fisiológica (evitación de períodos refractarios neuronales muy cortos)

Para obtener una explicación detallada de cada métrica con ejemplos visuales, consulte [INTRODUCTION.md](INTRODUCTION.md).

## Versión

La versión inicial para la publicación en GitHub se generó el 4 de febrero de 2026.

### Historial de versiones

- v5.0.0 es la primera versión etiquetada de `qc_OE_v5.m`. Añade metadatos de citación y deja el código de MATLAB sin cambios.

## Qué hace

Este pipeline:

1. Carga los datos de señal registrados en bruto y los datos clasificados por espigas.
2. Calcula tres métricas de QC (ISO score, wave_diff, ISIv) para cada clúster.
3. Genera resúmenes por clúster y guarda los resultados para su posterior visualización y análisis.

## Requisitos

- **MATLAB R2020b o posterior**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** Necesario para leer archivos `.npy` de la salida de Kilosort
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** Necesario para leer los datos de sesión de Open Ephys

## Entradas

### Firma de la función

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Parámetros de entrada

| Parámetro | Descripción |
|-----------|-------------|
| `data_dir` | Nombre del directorio de datos de Open Ephys (p. ej., `'2024-11-20_11-33-48'`) |
| `seg_len` | Longitud del segmento en segundos para el análisis segmentado. Use `[]` para analizar el registro completo. |
| `seg_start_interval` | Intervalo entre los tiempos de inicio de los segmentos en segundos. Use `[]` para analizar el registro completo. |
| `gf` | Indicador gráfico: `1` para generar un gráfico de barras de las puntuaciones de aislamiento, `0` para omitirlo |

### Ejemplo de uso

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Selección interactiva

Durante la ejecución, el script le pedirá que seleccione:
1. Número de nodo de registro (Recording node)
2. Número de registro (Recording)

### Archivos requeridos

El pipeline espera la siguiente estructura de directorios:

```
data_dir/
└── Record Node {X}/
    └── experiment{Y}/
        └── recording{Z}/
            └── continuous/
                └── {Name_of}.{Acquisition_Board}/
                    ├── continuous.dat
                    ├── timestamps.npy
                    └── kilosort4/
                        ├── params.py
                        ├── spike_times.npy
                        ├── spike_templates.npy
                        ├── spike_clusters.npy
                        ├── templates.npy
                        ├── amplitudes.npy
                        ├── channel_positions.npy
                        ├── channel_map.npy
                        ├── cluster_info.tsv
                        └── ISI/
                            └── cluster{ID}.bis  (binary ISI files)
```

**Nota:**
- El script utiliza coincidencia con comodines (`*.*`) para adaptarse a diferentes convenciones de nomenclatura de las tarjetas de adquisición de Open Ephys.
- Si no se encuentran los archivos ISI (.bis), el script los genera automáticamente a partir de los datos de tiempos de espiga.

## Salidas

### Valores de retorno

| Variable | Descripción |
|----------|-------------|
| `I` | Arreglo de estructuras con datos detallados de QC para cada clúster |
| `T` | Matriz numérica con métricas resumidas de QC (9 columnas) |

### Columnas de la matriz T

| Columna | Etiqueta | Descripción |
|--------|-------|-------------|
| 1 | Cluster_ID | ID de clúster de Kilosort |
| 2 | Channel | Número de canal principal (indexado desde 0) |
| 3 | Unit_depth | Profundidad estimada de la unidad |
| 4 | Firing_rate | Tasa de disparo (Hz) |
| 5 | Num_spikes | Número total de espigas |
| 6 | Iso_score | Puntuación de aislamiento media |
| 7 | Wave_z_score | Índice Z de estabilidad de forma de onda |
| 8 | Wave_c_score | Índice C de estabilidad de forma de onda |
| 9 | ISIv | Tasa de violación de ISI (proporción de ISI < 2 ms) |

### Archivos de salida

Todos los archivos de salida se guardan en el directorio `data_dir`:

| Archivo | Descripción |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Archivo Excel que contiene la matriz T con encabezados de columna |
| `qc_{data_dir}_rec{N}.fig` | Archivo de figura de MATLAB con gráfico de barras de puntuación de aislamiento (si `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | Archivo MAT que contiene la estructura I completa |

## Parámetros del algoritmo

Los siguientes parámetros se enumeran al principio del código en la sección «Constitutional variables». Puede ser necesario ajustar estos parámetros:

| Parámetro | Valor | Descripción | Puntuación |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Factor de escala para el cálculo de similitud del ISO score | ISO |
| `upsampling_frequency` | 100,000 Hz | Frecuencia objetivo para el sobremuestreo de la forma de onda | ISO |
| `noise_detection_threshold` | 2 | Umbral de percentil para la detección de ruido | ISO |
| `max_spikes_used` | 1,000 | Número máximo de espigas/eventos de ruido para el ISO score | ISO |
| `quality_threshold` | 2 ms | Umbral de período refractario para el cálculo de ISIv | ISIv |
| `isiv_threshold` | 0.02 | Umbral de ISIv para el filtrado de unidades (0.02 = 2 %) | ISIv |
| `yes_isiv_filter` | 1 | Aplicar filtro de umbral ISIv (1 = ACTIVADO, 0 = DESACTIVADO) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Elegir el método para especificar el rango de referencia. Opciones: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Rango de formas de onda de referencia (primeras 100 espigas) | wave_diff |
| `wave_diff_z_target` | 2.5 | Umbral de puntuación Z para el índice z de wave_diff | wave_diff |
| `wave_diff_c_target` | 0.975 | Umbral de centil para el índice c de wave_diff | wave_diff |
| `wave_diff pre_t` | 1 ms | Ventana previa a la espiga para extracción de forma de onda (codificada de forma fija) | wave_diff |
| `wave_diff post_t` | 2 ms | Ventana posterior a la espiga para extracción de forma de onda (codificada de forma fija) | wave_diff |

## Referencias

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Algoritmo de diferencia de forma de onda
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Autores

- **Jun Tanimura** – Mejoras de código y mantenimiento
- **Peter Gombkoto** – Mejoras de código
- **Adriana Galvan** – Manejo de datos y pruebas
- **Thomas Wichmann** – Diseño conceptual, implementación algorítmica de las tres métricas principales de QC y proceso de manejo de datos

Desarrollado en el Galvan & Wichmann Lab de la Universidad de Emory.

## Citación

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

Consulte [CITATION.cff](CITATION.cff) para obtener detalles de citación. Por favor, reconozca al laboratorio y a los autores si utiliza o adapta este código.

## Licencia

[MIT License](https://opensource.org/license/MIT). Consulte [LICENSE](LICENSE) para más detalles.
