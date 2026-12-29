# Конвейер контроля качества (QC) для сортировки спайков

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

Этот репозиторий содержит скрипты MATLAB для вычисления метрик контроля качества (QC) отсортированных одноклеточных записей спайков, полученных с помощью оборудования и программного обеспечения Open Ephys. Конвейер предназначен для оценки следующих трёх метрик QC для данных, записанных в Open Ephys, отсортированных в KiloSort4 и прошедших ручную курацию в Phy2:

- **Оценка изоляции (ISO score):** оценка степени изоляции формы волны от шумового сигнала (на основе Joshua et al. 2007)
- **Оценка различия формы волны (wave_diff):** оценка стабильности формы волны в течение сеанса записи (см. Galvan et al. 2025)
- **Доля нарушений рефрактерного периода (доля нарушений ISI, ISIv):** оценка физиологической правдоподобности (исключение слишком коротких рефрактерных периодов нейрона)

Подробное описание каждой метрики с наглядными примерами приведено в [INTRODUCTION.md](INTRODUCTION.md).

## Версия

Начальная версия для публикации на GitHub была создана 4 февраля 2026 года.

### История версий

- v5.0.0 — первый помеченный тегом релиз `qc_OE_v5.m`. Добавляет метаданные для цитирования и не изменяет код MATLAB.

## Что делает конвейер

Этот конвейер:

1. Загружает исходные данные записанного сигнала и результаты сортировки спайков.
2. Вычисляет три метрики QC (ISO score, wave_diff, ISIv) для каждого кластера.
3. Формирует сводки по кластерам и сохраняет результаты для дальнейшей визуализации и анализа.

## Требования

- **MATLAB R2020b или новее**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** необходим для чтения файлов `.npy` из выходных данных Kilosort
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** необходим для чтения данных сессий Open Ephys

## Входные данные

### Сигнатура функции

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Входные параметры

| Параметр | Описание |
|-----------|-------------|
| `data_dir` | Имя каталога данных Open Ephys (например, `'2024-11-20_11-33-48'`) |
| `seg_len` | Длительность сегмента в секундах для сегментного анализа. Используйте `[]` для анализа всей записи. |
| `seg_start_interval` | Интервал между временами начала сегментов в секундах. Используйте `[]` для анализа всей записи. |
| `gf` | Флаг графики: `1` — построить столбчатую диаграмму оценок изоляции, `0` — пропустить |

### Пример использования

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Интерактивный выбор

Во время выполнения скрипт предложит выбрать:
1. Номер узла записи (Recording node number)
2. Номер записи (Recording number)

### Необходимые файлы

Конвейер ожидает следующую структуру каталогов:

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

**Примечание:**
- Скрипт использует подстановочный шаблон (`*.*`) для поддержки различных соглашений об именовании плат сбора данных Open Ephys.
- Если файлы ISI (.bis) не найдены, скрипт автоматически создаст их из данных о времени спайков.

## Выходные данные

### Возвращаемые значения

| Переменная | Описание |
|----------|-------------|
| `I` | Массив структур с подробными данными QC для каждого кластера |
| `T` | Числовая матрица со сводными метриками QC (9 столбцов) |

### Столбцы матрицы T

| Столбец | Метка | Описание |
|--------|-------|-------------|
| 1 | Cluster_ID | Идентификатор кластера Kilosort |
| 2 | Channel | Номер основного канала (нумерация с 0) |
| 3 | Unit_depth | Оценочная глубина нейрона (юнита) |
| 4 | Firing_rate | Частота разрядов (Гц) |
| 5 | Num_spikes | Общее число спайков |
| 6 | Iso_score | Средняя оценка изоляции |
| 7 | Wave_z_score | Z-индекс стабильности формы волны |
| 8 | Wave_c_score | C-индекс стабильности формы волны |
| 9 | ISIv | Доля нарушений ISI (доля ISI < 2 мс) |

### Выходные файлы

Все выходные файлы сохраняются в каталоге `data_dir`:

| Файл | Описание |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Файл Excel с матрицей T и заголовками столбцов |
| `qc_{data_dir}_rec{N}.fig` | Файл графика MATLAB со столбчатой диаграммой оценки изоляции (при `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | Файл MAT с полной структурой I |

## Параметры алгоритма

Следующие параметры указаны в начале кода в разделе «Constitutional variables». При необходимости их можно скорректировать:

| Параметр | Значение | Описание | Метрика |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Масштабирующий коэффициент для расчёта сходства ISO score | ISO |
| `upsampling_frequency` | 100,000 Hz | Целевая частота передискретизации формы волны | ISO |
| `noise_detection_threshold` | 2 | Процентильный порог для обнаружения шума | ISO |
| `max_spikes_used` | 1,000 | Максимальное число спайков/шумовых событий для ISO score | ISO |
| `quality_threshold` | 2 ms | Порог рефрактерного периода для расчёта ISIv | ISIv |
| `isiv_threshold` | 0.02 | Порог ISIv для фильтрации юнитов (0.02 = 2%) | ISIv |
| `yes_isiv_filter` | 1 | Применять пороговый фильтр ISIv (1 = ВКЛ, 0 = ВЫКЛ) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Выбор способа задания эталонного диапазона. Варианты: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Эталонный диапазон форм волны (первые 100 спайков) | wave_diff |
| `wave_diff_z_target` | 2.5 | Порог Z-оценки для z-индекса wave_diff | wave_diff |
| `wave_diff_c_target` | 0.975 | Центильный порог для c-индекса wave_diff | wave_diff |
| `wave_diff pre_t` | 1 ms | Окно до спайка для извлечения формы волны (жёстко задано) | wave_diff |
| `wave_diff post_t` | 2 ms | Окно после спайка для извлечения формы волны (жёстко задано) | wave_diff |

## Ссылки

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Алгоритм различия формы волны
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Авторы

- **Jun Tanimura** – доработка и сопровождение кода
- **Peter Gombkoto** – доработка кода
- **Adriana Galvan** – обработка данных, тестирование
- **Thomas Wichmann** – концептуальная проработка, реализация алгоритмов для трёх основных метрик QC и процесс обработки данных

Разработано в лаборатории Galvan & Wichmann Lab в Университете Эмори.

## Цитирование

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

Подробности цитирования см. в [CITATION.cff](CITATION.cff). Пожалуйста, укажите лабораторию и авторов при использовании или адаптации этого кода.

## Лицензия

[MIT License](https://opensource.org/license/MIT). Подробности см. в [LICENSE](LICENSE).
