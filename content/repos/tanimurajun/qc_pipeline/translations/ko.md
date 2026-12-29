# 스파이크 소팅(Spike Sorting)용 품질 관리(QC) 파이프라인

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

이 저장소는 Open Ephys 하드웨어 및 소프트웨어로 기록된 스파이크 소팅(spike-sorted) 단일 세포 기록 데이터에 대해 품질 관리(QC) 지표를 계산하는 MATLAB 스크립트를 제공합니다. 이 파이프라인의 목적은 Open Ephys로 기록하고, KiloSort4로 정렬한 뒤, Phy2에서 수동으로 큐레이션한 데이터에 대해 다음 세 가지 QC 지표를 평가하는 것입니다.

- **분리 점수(Isolation score, ISO score):** 노이즈 신호로부터의 파형 분리도 평가(Joshua et al. 2007 기반)
- **파형 차이 점수(Waveform difference score, wave_diff):** 기록 세션 동안의 파형 안정성 평가(Galvan et al. 2025 참조)
- **불응기 위반율(ISI 위반율, ISIv):** 생리학적 타당성 평가(매우 짧은 신경 불응기 회피)

시각적 예시를 포함한 각 지표의 자세한 설명은 [INTRODUCTION.md](INTRODUCTION.md)를 참조하세요.

## 버전

GitHub 릴리스용 초기 버전은 2026년 2월 4일에 생성되었습니다.

### 버전 기록

- v5.0.0은 `qc_OE_v5.m`의 첫 번째 태그 릴리스입니다. 인용 메타데이터를 추가했으며 MATLAB 코드는 변경되지 않았습니다.

## 주요 기능

이 파이프라인은 다음 작업을 수행합니다.

1. 원시 기록 신호 데이터와 스파이크 소팅 데이터를 불러옵니다.
2. 각 클러스터에 대해 세 가지 QC 지표(ISO score, wave_diff, ISIv)를 계산합니다.
3. 클러스터별 요약 정보를 생성하고 추가 시각화 및 분석을 위해 결과를 저장합니다.

## 요구 사항

- **MATLAB R2020b 이상**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** Kilosort 출력의 `.npy` 파일을 읽기 위해 필요
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** Open Ephys 세션 데이터를 읽기 위해 필요

## 입력

### 함수 시그니처

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### 입력 파라미터

| 파라미터 | 설명 |
|-----------|-------------|
| `data_dir` | Open Ephys 데이터 디렉터리 이름(예: `'2024-11-20_11-33-48'`) |
| `seg_len` | 구간별 분석을 위한 세그먼트 길이(초). 전체 기록을 분석하려면 `[]`를 사용하세요. |
| `seg_start_interval` | 세그먼트 시작 시각 간격(초). 전체 기록을 분석하려면 `[]`를 사용하세요. |
| `gf` | 그래픽 플래그: 분리 점수 막대 그래프를 생성하려면 `1`, 건너뛰려면 `0` |

### 사용 예시

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### 대화형 선택

실행 중 스크립트는 다음 항목을 선택하도록 안내합니다.
1. 레코딩 노드 번호(Recording node number)
2. 레코딩 번호(Recording number)

### 필수 파일

파이프라인은 다음과 같은 디렉터리 구조를 기대합니다.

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

**참고:**
- 스크립트는 다양한 Open Ephys 수집 보드 명명 규칙을 지원하기 위해 와일드카드 매칭(`*.*`)을 사용합니다.
- ISI 파일(.bis)을 찾을 수 없는 경우, 스크립트가 스파이크 타이밍 데이터로부터 자동으로 생성합니다.

## 출력

### 반환 값

| 변수 | 설명 |
|----------|-------------|
| `I` | 각 클러스터의 상세 QC 데이터를 담은 구조체 배열 |
| `T` | 요약 QC 지표를 담은 수치 행렬(9개 열) |

### T 행렬 열 구성

| 열 | 레이블 | 설명 |
|--------|-------|-------------|
| 1 | Cluster_ID | Kilosort 클러스터 ID |
| 2 | Channel | 주 채널 번호(0-인덱스) |
| 3 | Unit_depth | 추정 유닛 깊이 |
| 4 | Firing_rate | 발화율(Hz) |
| 5 | Num_spikes | 총 스파이크 수 |
| 6 | Iso_score | 평균 분리 점수 |
| 7 | Wave_z_score | 파형 안정성 Z-인덱스 |
| 8 | Wave_c_score | 파형 안정성 C-인덱스 |
| 9 | ISIv | ISI 위반율(2 ms 미만 ISI 비율) |

### 출력 파일

모든 출력 파일은 `data_dir` 디렉터리에 저장됩니다.

| 파일 | 설명 |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | 열 헤더가 포함된 T 행렬을 담은 Excel 파일 |
| `qc_{data_dir}_rec{N}.fig` | 분리 점수 막대 그래프가 포함된 MATLAB 그림 파일(`gf = 1`인 경우) |
| `qc_{data_dir}_rec{N}.mat` | 전체 I 구조체를 담은 MAT 파일 |

## 알고리즘 파라미터

다음 파라미터들은 코드 상단의 'Constitutional variables' 섹션에 나열되어 있으며, 필요에 따라 조정할 수 있습니다.

| 파라미터 | 값 | 설명 | 점수 |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | ISO score 유사도 계산을 위한 스케일링 계수 | ISO |
| `upsampling_frequency` | 100,000 Hz | 파형 업샘플링 목표 주파수 | ISO |
| `noise_detection_threshold` | 2 | 노이즈 탐지용 백분위수 임계값 | ISO |
| `max_spikes_used` | 1,000 | ISO score 계산에 사용되는 최대 스파이크/노이즈 이벤트 수 | ISO |
| `quality_threshold` | 2 ms | ISIv 계산용 불응기 임계값 | ISIv |
| `isiv_threshold` | 0.02 | 유닛 필터링용 ISIv 임계값(0.02 = 2%) | ISIv |
| `yes_isiv_filter` | 1 | ISIv 임계값 필터 적용 여부(1 = ON, 0 = OFF) | ISIv |
| `wave_diff_range_mode` | 'spikes' | 기준 범위 지정 방식 선택. 옵션: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | 기준 파형 범위(처음 100개 스파이크) | wave_diff |
| `wave_diff_z_target` | 2.5 | wave_diff z-인덱스용 Z-score 임계값 | wave_diff |
| `wave_diff_c_target` | 0.975 | wave_diff c-인덱스용 백분위 임계값 | wave_diff |
| `wave_diff pre_t` | 1 ms | 파형 추출용 스파이크 이전 구간(하드코딩) | wave_diff |
| `wave_diff post_t` | 2 ms | 파형 추출용 스파이크 이후 구간(하드코딩) | wave_diff |

## 참고 문헌

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### 파형 차이 알고리즘
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## 저자

- **Jun Tanimura** – 코드 개선 및 유지보수
- **Peter Gombkoto** – 코드 개선
- **Adriana Galvan** – 데이터 처리, 테스트
- **Thomas Wichmann** – 개념 설계, 주요 세 가지 QC 지표 알고리즘 구현 및 데이터 처리 프로세스

Emory University의 Galvan & Wichmann Lab에서 개발되었습니다.

## 인용

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

인용 세부 정보는 [CITATION.cff](CITATION.cff)를 참조하세요. 이 코드를 사용하거나 수정하는 경우 연구실과 저자를 명시해 주세요.

## 라이선스

[MIT License](https://opensource.org/license/MIT). 자세한 내용은 [LICENSE](LICENSE)를 참조하세요.
