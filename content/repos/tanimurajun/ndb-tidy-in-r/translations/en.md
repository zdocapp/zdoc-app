# Converting NDB Claims Data to a Daily Long Format

[![Tested with R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#requirements)
[![Tested with Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#requirements)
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

NDB is Japan's national database containing health insurance claims and Specific Health Checkup/Specific Health Guidance records. It is well suited for examining counts of medical procedures and prescriptions, regional variations, annual trends, and healthcare expenditures at a national scale, as well as tracking individual patients longitudinally.

This repository reshapes medical outpatient, inpatient, and DPC procedure records into a long format where each row represents "one billing item on one service date." By attaching a patient ID to each row, you can track which procedures the same patient received and when. It is implemented in R + Quarto.

Researchers preparing an analysis can use this code to plan their preprocessing workflow and agree on I/O specifications with downstream analyses before receiving custom-extracted NDB data from the Ministry of Health, Labour and Welfare (MHLW). You can also generate output files using the publicly available sample data.

## Table of Contents

- [Overview](#overview)
- [Requirements](#requirements)
- [Usage](#usage)
- [File Structure](#file-structure)
- [Analysis Workflow](#analysis-workflow)
- [Data-Specific Caveats](#data-specific-caveats)
- [Scope](#scope)
- [Citation and Acknowledgments](#citation-and-acknowledgments)
- [License](#license)

## Overview

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

01–06 correspond to the chapter numbers in the [Quarto notebook](notebooks/01_data_preparation.qmd). Chapters 01–04 organize procedure records by day, 05 stacks them vertically, and 06 attaches patient IDs.

When the same billing item is billed multiple times on the same day, those occurrences are aggregated into a single row, with the daily count stored in the `daily_count` column. ID5 is used for longitudinal patient tracking.

## Requirements

Tested with R 4.6.2 and Quarto 1.10.19.

- R
- Quarto
- R packages: `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## Usage

### 1. Run with public sample data

```sh
# リポジトリのルートで実行
Rscript run.R
```

On the first run, four MHLW ZIP files are automatically downloaded into `data/public/`. If `run-config.rds` already exists, delete it or move it outside the repository before running.

Note that the public samples used in chapters 01–05 do not contain ID5. Therefore, chapter 06 uses another MHLW linked dummy dataset (DS02). Because DS02 also lacks an ID5 column, it uses the included synthetic ID0 to verify the step of building the mapping table between claim sequence numbers and patient IDs. Since the source data differs from the daily records, patient IDs are not attached in the public sample run.

To regenerate the GitHub-flavored Markdown output, run `Rscript run.R --gfm`.

<details>
<summary>If preparing the ZIP files manually</summary>

Download the following four files and place them in `data/public/` as-is, without renaming or unzipping them.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip) (Medical outpatient)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip) (Medical inpatient)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip) (DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip) (NDB / Long-Term Care Insurance Database linked dummy data; uses the medical and DPC RE tables from DS02)

</details>

### 2. Run step by step in the Quarto notebook

You can obtain the same results by opening the [Quarto notebook](notebooks/01_data_preparation.qmd) in RStudio or a similar environment and running the code chunks sequentially from top to bottom. Algorithmic logic is kept self-contained within each chunk as much as possible (later chunks may reuse helper functions defined in earlier chunks).

### 3. Run with custom-extracted data

The input folder is expected to follow the structure below. Each CSV should have column names in the first row, and its filename should begin with the 6-digit service year-month.

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

From the repository root, save the input and output paths to `run-config.rds` as shown below, then run the script. Set the output folder to a directory outside the repository.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

Intermediate files are saved under `stages/` in the specified output folder, and the rendered report is saved to `reports/01_data_preparation.html`. Because the HTML report contains aggregate summaries of actual data, do not publish it.

While `run-config.rds` is present, use `Rscript run.R` to generate the HTML report. Direct notebook rendering and Markdown generation via `--gfm` are disabled. To switch back to running with the public sample data, move `run-config.rds` outside the repository.

### 4. Load the tidied tables

After execution, set your working directory to the repository root and load the outputs in R as follows. When running on custom-extracted data, replace `data/work` with your specified output folder.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

The main columns of the daily procedure table (`claims$si`) are:

| Column | Description |
| --- | --- |
| `source_type` | Record source: outpatient, inpatient, or DPC (`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | Claim sequence number |
| `re_seq1_no` | Row order of the corresponding RE record. For the public DPC sample, this is derived from row order and differs from the summary division number in custom extracts. |
| `division` | DPC summary division (blank for medical claims) |
| `seq1_no` | Row order of the original SI record |
| `admission_date` | Admission date (blank for outpatient claims) |
| `service_date` | Service date |
| `prac_act_cd` | Medical procedure code |
| `daily_count` | Count billed on that day |
| `req_ym` | Billing year-month |

Summary of outputs:

| Output | Unit of one row | Public sample | When joined on the same extract |
| --- | --- | :---: | :---: |
| `claims$si` | One day of a procedure line item (SI) | ○ | ○ |
| `claims$cd` | One DPC coding record (CD) | ○ | ○ |
| `followup$headers` | Patient ID and service year-month for one claim sequence number | ○ | ○ |
| `followup$si` | One day of SI with a patient ID column added | — | ○ |
| `followup$cd` | One CD record with a patient ID column added | — | ○ |

Chapter 06 verifies that there are no duplicate or unmatched claim sequence numbers and that both the medical/DPC source type and service month match before attaching `patient_id` to each row of chapter 05.

## File Structure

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

## Analysis Workflow

The goal is to build daily procedure records that allow tracking which procedures the same patient received and when. The workflow consists of two stages. You can inspect the code and outputs by chapter number without running R.

### 1. Reshape procedures to daily records (01–05)

Claims data is split into separate CSV files by record type. IR contains facility information and billing year-month, RE contains claim-level header information (such as service year-month and admission date), and SI contains procedure line items. The claim sequence number links these tables together as belonging to the same claim.

Outpatient, inpatient, and DPC records are converted into daily tables separately and stacked vertically in chapter 05. Chapters 01 and 02 define core processing functions reused in later chapters.

| Chapter | Target | Task |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | Medical outpatient | Join IR and RE to procedure records by claim sequence number |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | Medical outpatient | Expand to daily rows and reconcile counts |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | Medical inpatient | Apply the same workflow and check consistency with admission dates |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | Distinguish summary and breakdown records and expand to daily rows |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | All | Stack outpatient, inpatient, and DPC tables vertically |

Note: IR, RE, and SI likely stand for *IRyou kikan* (medical facility), *REceipt* (claim), and *SInryou koui* (medical procedure).

### 2. Attach patient IDs to procedures (06)

| Chapter | Target | Task |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | All | Build a claim sequence number to patient ID mapping table from RE and attach patient IDs to daily procedure records |

With the public sample data, only building the mapping table is verified.

Tracking the same patient across months or across medical and DPC claims using patient IDs is left to downstream analyses and is outside the scope of this repository.

### Data Structure Transformations (01–06)

The data evolves through the pipeline as illustrated below (fictional example).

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

## Data-Specific Caveats

### Characteristics already handled in code

- **Service dates for hospitalizations continuing from the previous month:** The year and month of the service date come from the service year-month, not the admission date. For example, if a patient was admitted on March 28 and has a count in the "Day 2" column of the April claim, the service date is April 2.
- **DPC breakdown records:** In DPC claims, a single claim may be split into multiple breakdown sections, each with its own RE record. Because the claim sequence number is identical across breakdowns, the sequence number alone cannot identify which breakdown a line item belongs to. This code uses row order to match each line item to the immediately preceding RE record sharing the same claim sequence number.

### Caveats for output data

- **The number of inpatient claims does not equal the number of hospitalizations.** A single hospitalization spanning March and April produces two monthly claims.
- **The number of billed days does not equal the length of stay.** Even during an inpatient stay, days with no billed items may not produce rows.
- **In DPC, the same procedure may appear in both SI and CD.** This code keeps them in separate tables. Summing counts across both tables may double-count a single procedure.

## Scope

This code is designed for custom-extracted NDB data, and has been verified on the public sample data. When applying it to custom-extracted data, check the following:

- **File layout and column names:** The actual-data loader is written against an assumed schema. Compare it with your provided field specification and adjust `read_delivery` in [R/io.R](R/io.R) as needed.
- **ID5 availability period:** Claim ID5 has been included [starting with February 2022 service claims](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6).
- **Records with missing or invalid ID5:** These rows are retained rather than dropped, and are not imputed with another ID. Exclude them in longitudinal patient-tracking analyses.

For formats other than custom-extracted data, this workflow may still be adaptable to other line-item datasets with patient IDs by adjusting the data loading logic to match the input format.

## Citation and Acknowledgments

If you use this code in your research, please consider citing or acknowledging it (optional). Citation metadata is available in [CITATION.cff](CITATION.cff).

## License

The code and documentation in this repository are released under the [BSD-3-Clause License](LICENSE). [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) continues to be licensed under the MIT License.

Public data and materials from the Ministry of Health, Labour and Welfare are excluded from this license. The tables and execution results were formatted and aggregated by the author from the [public sample data and NDB / Long-Term Care DB linked dummy dataset](#1-run-with-public-sample-data). When using them, please comply with the [MHLW Terms of Use](https://www.mhlw.go.jp/chosakuken/index.html).
