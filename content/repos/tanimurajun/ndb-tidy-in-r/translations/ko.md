# NDB 레세프트 데이터의 일별 롱 포맷화

[![동작 확인 완료 R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#필요한-환경)
[![동작 확인 완료 Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#필요한-환경)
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

NDB는 일본의 의료보험 레세프트(진료비 명세서)와 특정건강검진·특정보건지도 정보를 수록한 국가 데이터베이스입니다. 진료행위나 처방 건수, 지역별 차이, 연도별 추이, 의료비를 전국 규모로 조사하는 데 적합하며, 환자별 경과도 추적할 수 있습니다.

이 저장소에서는 의과 외래·입원 및 DPC의 진료행위를 1행이 "특정 명세의 특정 산정일"을 나타내는 롱 포맷으로 정제합니다. 각 행에 환자 ID를 부여하면 동일한 환자가 언제 어떤 진료행위를 받았는지 추적할 수 있습니다. 구현에는 R + Quarto를 사용했습니다.

분석 예정자는 후생노동성 NDB의 특별 추출 데이터를 수령하기 전에 이 코드를 바탕으로 전처리 절차를 계획하고, 후속 분석과의 I/O를 미리 협의해 둘 수 있습니다. 공개 샘플 데이터를 사용하면 출력 파일도 생성할 수 있습니다.

## 목차

- [개요](#개요)
- [필요한 환경](#필요한-환경)
- [사용 방법](#사용-방법)
- [파일 구성](#파일-구성)
- [분석 내용](#분석-내용)
- [데이터 특유의 주의사항](#데이터-특유의-주의사항)
- [적용 범위](#적용-범위)
- [인용 및 감사의 말](#인용-및-감사의-말)
- [라이선스](#라이선스)

## 개요

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

01~06은 [Quarto 노트](notebooks/01_data_preparation.qmd)의 장 번호입니다. 01~04에서 진료행위를 일별로 정리하고, 05에서 세로로 연결하며, 06에서 환자 ID를 부여합니다.

같은 명세를 같은 날에 여러 번 산정한 경우에는 1행으로 통합되며, 해당 날짜의 횟수는 `daily_count` 열에 들어갑니다. 환자 추적에는 ID5를 사용합니다.

## 필요한 환경

R 4.6.2와 Quarto 1.10.19에서 동작을 확인했습니다.

- R
- Quarto
- R 패키지: `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## 사용 방법

### 1. 공개 샘플로 실행하기

```sh
# リポジトリのルートで実行
Rscript run.R
```

최초 실행 시 후생노동성의 ZIP 파일 4건을 `data/public/`에 자동으로 다운로드합니다. `run-config.rds`가 있는 경우에는 삭제하거나 저장소 밖으로 옮긴 뒤 실행해 주십시오.

또한 01~05의 공개 샘플에는 ID5가 없습니다. 따라서 06에서는 후생노동성의 별도 연계 더미 데이터(DS02)를 사용합니다. DS02에도 ID5 열은 없으므로, 수록된 가상 ID0을 이용하여 일련번호와 환자 ID의 대응표를 만드는 단계까지만 확인합니다. 일별 명세와는 원본 데이터가 다르므로 환자 ID는 부여하지 않습니다.

GitHub용 Markdown을 다시 생성하려면 `Rscript run.R --gfm`을 실행합니다.

<details>
<summary>ZIP을 수동으로 준비하는 경우</summary>

다음 4건을 다운로드하여 파일명을 변경하지 않고 ZIP 상태 그대로 `data/public/`에 둡니다.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip)(의과 외래)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip)(의과 입원)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip)(DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip)(NDB·개호DB 연계 더미. DS02의 의과·DPC RE를 사용합니다)

</details>

### 2. Quarto 노트에서 순서대로 실행하기

[Quarto 노트](notebooks/01_data_preparation.qmd)를 RStudio 등에서 열고 코드 청크를 위에서부터 순서대로 실행해도 동일한 결과를 얻을 수 있습니다. 알고리즘 처리는 가급적 각 청크 안에 담았습니다(뒤쪽 청크에서는 앞쪽 청크에서 정의한 함수를 사용할 수 있습니다).

### 3. 특별 추출 데이터로 실행하기

입력 폴더는 다음 구성을 가정하고 있습니다. CSV는 1행에 열 이름을 두고, 파일명은 진료년월(6자리)로 시작합니다.

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

저장소 루트에서 입력 및 출력 위치를 `run-config.rds`에 아래와 같이 저장한 후 실행합니다. 출력 위치는 저장소 밖의 폴더로 지정해 주십시오.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

지정한 출력 폴더의 `stages/`에 중간 데이터를, `reports/01_data_preparation.html`에 실행 결과를 저장합니다. HTML에는 실제 데이터의 집계가 포함되므로 공개하지 마십시오.

`run-config.rds`가 있는 동안에는 HTML 생성에 `Rscript run.R`을 사용합니다. 노트의 직접 렌더링과 `--gfm`을 통한 Markdown 생성은 중단됩니다. 공개 샘플 실행으로 되돌릴 때는 `run-config.rds`를 저장소 밖으로 옮깁니다.

### 4. 정제된 표 불러오기

실행 후 저장소 루트를 작업 디렉터리로 설정하고 R에서 다음과 같이 불러옵니다. 특별 추출 데이터로 실행한 경우에는 `data/work`를 지정한 출력 폴더로 바꿉니다.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

일별 명세(`claims$si`)의 주요 열은 다음과 같습니다.

| 열 | 내용 |
| --- | --- |
| `source_type` | 외래, 입원, DPC 구분(`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | 레세프트 일련번호 |
| `re_seq1_no` | 대응하는 RE의 행 순서. 공개 샘플의 DPC에서는 행 배열에서 구한 값으로, 특별 추출의 총괄구분번호와는 다릅니다. |
| `division` | DPC의 총괄구분(의과에서는 공란) |
| `seq1_no` | 원래 SI의 행 순서 |
| `admission_date` | 입원일(외래에서는 공란) |
| `service_date` | 산정일 |
| `prac_act_cd` | 진료행위 코드 |
| `daily_count` | 해당 날짜의 산정 횟수 |
| `req_ym` | 청구년월 |

출력 목록은 다음과 같습니다.

| 출력 | 1행이 나타내는 것 | 공개 샘플 | 동일한 추출 데이터로 결합한 경우 |
| --- | --- | :---: | :---: |
| `claims$si` | 진료행위 명세(SI)의 1일분 | ○ | ○ |
| `claims$cd` | DPC 코딩 정보(CD)의 1명세 | ○ | ○ |
| `followup$headers` | 일련번호 1건에 대응하는 환자 ID와 진료년월 | ○ | ○ |
| `followup$si` | 환자 ID 열을 추가한 SI의 1일분 | — | ○ |
| `followup$cd` | 환자 ID 열을 추가한 CD의 1명세 | — | ○ |

06에서는 일련번호의 중복이나 대응 누락이 없고, 의과·DPC 구분 및 진료월이 일치하는지 확인한 뒤에 05의 각 행에 `patient_id`를 부여합니다.

## 파일 구성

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

## 분석 내용

목적은 동일한 환자가 언제 어떤 진료행위를 받았는지 추적할 수 있는 일별 명세를 만드는 것입니다. 흐름은 다음 두 단계입니다. 장 번호를 통해 코드와 출력을 확인할 수 있습니다(R 실행은 불필요합니다).

### 1. 진료행위를 일별로 정제하기 (01~05)

레세프트는 정보 유형별로 CSV가 나뉘어 있습니다. IR은 의료기관 정보와 청구년월, RE는 레세프트별 공통 정보(진료년월, 입원일 등), SI는 진료행위 명세입니다. 일련번호는 이들을 동일한 레세프트로 연결하는 번호입니다.

외래·입원·DPC는 별도로 일별 표로 만든 뒤 05에서 세로로 연결합니다. 01과 02에서는 이후 장에서도 사용할 기본 처리를 구현합니다.

| 장 | 대상 | 수행 작업 |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | 의과 외래 | 일련번호로 IR·RE를 진료행위에 결합 |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | 의과 외래 | 일별로 전개하고 횟수 대조 |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | 의과 입원 | 동일한 처리를 적용하고 입원일과의 정합성 확인 |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | 총괄과 내역을 구분하고 일별로 전개 |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | 전체 | 외래·입원·DPC를 세로로 연결 |

참고로 IR, RE, SI는 아마도 IRyou kikan(의료기관), REceipt(레세프트), SInryou koui(진료행위)의 머리글자에서 유래한 것으로 보입니다.

### 2. 진료행위에 환자 ID 부여하기 (06)

| 장 | 대상 | 수행 작업 |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | 전체 | RE에서 일련번호와 환자 ID의 대응표를 만들고 일별 명세에 환자 ID 부여 |

공개 샘플에서는 대응표를 만드는 단계까지 확인합니다.

또한 환자 ID를 이용해 월이나 의과·DPC를 넘나들며 동일 환자를 추적하는 처리는 후속 분석에서 수행하는 영역이며, 이 저장소에서는 다루지 않습니다.

### 데이터 구조의 변화 (01~06)

위 과정을 거치며 데이터는 다음과 같이 변환됩니다(가상의 예시).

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

## 데이터 특유의 주의사항

### 코드에서 이미 대응한 특징

- **전달부터 입원 중인 경우의 산정일:** 산정일의 연월에는 입원일이 아니라 진료년월을 사용합니다. 예를 들어 3월 28일에 입원하고 4월분 레세프트의 '2일' 칸에 횟수가 있으면 산정일은 4월 2일입니다.
- **DPC 내역:** DPC에서는 하나의 레세프트가 여러 내역으로 나뉘고 내역마다 RE가 별도로 존재할 수 있습니다. 일련번호는 내역이 달라도 동일하므로, 일련번호만으로는 명세가 어느 내역에 속하는지 알 수 없습니다. 이 코드에서는 행 순서를 활용해 같은 일련번호 내에서 명세 바로 앞에 위치한 RE를 대응시킵니다.

### 출력 데이터 주의사항

- **입원 레세프트 건수는 입원 횟수가 아닙니다.** 3월과 4월에 걸친 1회의 입원은 2건의 레세프트가 됩니다.
- **산정이 있는 일수는 재원 일수가 아닙니다.** 입원 중이더라도 산정이 없는 날에는 행이 생성되지 않을 수 있습니다.
- **DPC에서는 동일한 진료행위가 SI와 CD 양쪽에 모두 기재될 수 있습니다.** 이 코드에서는 두 데이터를 별도의 표로 유지합니다. 횟수를 단순 합산하면 1회의 행위를 2회로 계산할 수 있습니다.

## 적용 범위

이 코드는 특별 추출 데이터를 대상으로 하며, 동작 확인은 공개 샘플에서 수행했습니다. 특별 추출 데이터에 적용할 때는 다음 사항을 확인해 주십시오.

- **파일 구성과 열 이름:** 실제 데이터 읽기는 가정한 형식에 맞춰 구현되어 있습니다. 제공받은 항목 목록과 대조하고 필요에 따라 [R/io.R](R/io.R)의 `read_delivery`를 수정해 주십시오.
- **ID5 수록 기간:** 레세프트의 ID5는 [2022년 2월 진료분부터](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6) 수록되어 있습니다.
- **ID5가 누락되었거나 유효하지 않은 명세:** 삭제하지 않고 유지하며, 다른 ID로 보완하지도 않습니다. 환자 추적 분석에서는 분석 대상에서 제외해 주십시오.

특별 추출 이외의 형식이라도 환자 ID가 포함된 명세 데이터라면, 읽기 부분을 해당 형식에 맞게 수정하여 응용할 수 있습니다.

## 인용 및 감사의 말

이 코드를 연구에 사용하는 경우 인용 또는 감사의 말에 기재해 주시면 감사하겠습니다(선택 사항). 인용에 필요한 정보는 [CITATION.cff](CITATION.cff)에 있습니다.

## 라이선스

이 저장소의 코드와 문서는 [BSD-3-Clause 라이선스](LICENSE)로 공개되어 있습니다. [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE)에는 계속해서 MIT 라이선스가 적용됩니다.

후생노동성의 공개 데이터와 자료는 이 라이선스의 적용 대상이 아닙니다. 표와 실행 결과는 [공개 샘플과 NDB·개호DB 연계 더미](#1-공개-샘플로-실행하기)를 저자가 정제·집계하여 작성했습니다. 이용 시에는 [후생노동성 이용약관](https://www.mhlw.go.jp/chosakuken/index.html)을 따라 주십시오.
