# Quality Control Pipeline for Spike Sorting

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

This repository provides MATLAB scripts to compute quality control (QC) metrics for spike-sorted single-cell recordings that were recorded with Open Ephys hardware and software. The scope of this pipeline is to assess the following three QC metrics, for data recorded with Open Ephys, sorted with KiloSort4, and manually curated in Phy2:

- **Isolation score (ISO score):** assessment of waveform isolation from noise signal (based on Joshua et al. 2007)
- **Waveform difference score (wave_diff):** assessment of waveform stability during the recording session (see Galvan et al. 2025)
- **Refractory period violation rate (ISI violation rate, ISIv):** assessment of physiological plausibility (avoidance of very short neuronal refractory periods)

For a detailed explanation of each metric with visual examples, see [INTRODUCTION.md](INTRODUCTION.md).

## Version

Initial version for GitHub release was generated on February 4, 2026.

### Version History

- v5.0.0 is the first tagged release of `qc_OE_v5.m`. It adds citation metadata and leaves the MATLAB code unchanged.

## What it does

This pipeline:

1. Loads raw recorded signal data and spike-sorted data.
2. Computes three QC metrics (ISO score, wave_diff, ISIv) for each cluster.
3. Produces per-cluster summaries and saves outputs for further visualization and analysis.

## Requirements

- **MATLAB R2020b or later**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** Required to read `.npy` files from Kilosort output
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** Required to read Open Ephys session data

## Inputs

### Function Signature

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Input Parameters

| Parameter | Description |
|-----------|-------------|
| `data_dir` | Name of the Open Ephys data directory (e.g., `'2024-11-20_11-33-48'`) |
| `seg_len` | Segment length in seconds for segmented analysis. Use `[]` to analyze the entire record. |
| `seg_start_interval` | Interval between segment start times in seconds. Use `[]` to analyze the entire record. |
| `gf` | Graphics flag: `1` to generate a bar graph of isolation scores, `0` to skip |

### Usage Example

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Interactive Selection

During execution, the script will prompt you to select:
1. Recording node number
2. Recording number

### Required Files

The pipeline expects the following directory structure:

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

**Note:**
- The script uses wildcard matching (`*.*`) to accommodate different Open Ephys acquisition board naming conventions.
- If ISI files (.bis) are not found, the script automatically generates them from the spike timing data.

## Outputs

### Return Values

| Variable | Description |
|----------|-------------|
| `I` | Structure array with detailed QC data for each cluster |
| `T` | Numeric matrix with summary QC metrics (9 columns) |

### T Matrix Columns

| Column | Label | Description |
|--------|-------|-------------|
| 1 | Cluster_ID | Kilosort cluster ID |
| 2 | Channel | Primary channel number (0-indexed) |
| 3 | Unit_depth | Estimated unit depth |
| 4 | Firing_rate | Firing rate (Hz) |
| 5 | Num_spikes | Total number of spikes |
| 6 | Iso_score | Mean isolation score |
| 7 | Wave_z_score | Z-index for waveform stability |
| 8 | Wave_c_score | C-index for waveform stability |
| 9 | ISIv | ISI violation rate (proportion of ISIs < 2 ms) |

### Output Files

All output files are saved in the `data_dir` directory:

| File | Description |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Excel file containing the T matrix with column headers |
| `qc_{data_dir}_rec{N}.fig` | MATLAB figure file with isolation score bar plot (if `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | MAT file containing the full I structure |

## Algorithm Parameters

The following parameters are listed at the top of the code in the 'Constitutional variables' section. These parameters may have to be adjusted:

| Parameter | Value | Description | Score |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Scaling factor for ISO score similarity calculation | ISO |
| `upsampling_frequency` | 100,000 Hz | Target frequency for waveform upsampling | ISO |
| `noise_detection_threshold` | 2 | Percentile threshold for noise detection | ISO |
| `max_spikes_used` | 1,000 | Maximum number of spikes/noise events for ISO score | ISO |
| `quality_threshold` | 2 ms | Refractory period threshold for ISIv calculation | ISIv |
| `isiv_threshold` | 0.02 | ISIv threshold for unit filtering (0.02 = 2%) | ISIv |
| `yes_isiv_filter` | 1 | Apply ISIv threshold filter (1 = ON, 0 = OFF) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Choose the method for reference range specification. Options: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Reference waveform range (first 100 spikes) | wave_diff |
| `wave_diff_z_target` | 2.5 | Z-score threshold for wave_diff z-index | wave_diff |
| `wave_diff_c_target` | 0.975 | Centile threshold for wave_diff c-index | wave_diff |
| `wave_diff pre_t` | 1 ms | Pre-spike window for waveform extraction (hardcoded) | wave_diff |
| `wave_diff post_t` | 2 ms | Post-spike window for waveform extraction (hardcoded) | wave_diff |

## References

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Waveform difference algorithm
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Authors

- **Jun Tanimura** – Code refinements and maintenance
- **Peter Gombkoto** – Code refinements
- **Adriana Galvan** – Data handling, testing
- **Thomas Wichmann** – Conceptual design, algorithm implementation for main three QC metrics, and data handling process

Developed in the Galvan & Wichmann Lab at Emory University.

## Citation

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

See [CITATION.cff](CITATION.cff) for citation details. Please acknowledge the lab and authors if you use or adapt this code.

## License

[MIT License](https://opensource.org/license/MIT). See [LICENSE](LICENSE) for details.
