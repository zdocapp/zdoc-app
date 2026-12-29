# NDB 诊疗费用明细数据的按日长格式整理

[![已在 R 4.6.2 验证](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#环境要求)
[![已在 Quarto 1.10.19 验证](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#环境要求)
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

NDB 是收录了日本医疗保险诊疗费用明细（レセプト，Receipt）以及特定体检与特定保健指导信息的国家级数据库。它适合在全国范围内研究诊疗行为与处方数量、地区差异、年度趋势以及医疗费用，也可以追踪每位患者的就医历程。

本仓库将医科门诊、住院和 DPC 的诊疗行为整理为长格式（Long Format），其中每一行代表“某条明细在某个核算日期的记录”。为每行附上患者 ID 后，即可追踪同一位患者在何时接受了哪些诊疗行为。项目基于 R + Quarto 实现。

计划进行分析的研究人员可以在收到厚生劳动省的 NDB 特别提取数据之前，基于本代码规划预处理步骤，并事先约定好下游分析的 I/O 接口。使用公开示例数据也可以直接生成输出文件。

## 目录

- [概述](#概述)
- [环境要求](#环境要求)
- [使用方法](#使用方法)
- [文件结构](#文件结构)
- [分析内容](#分析内容)
- [数据特有的注意事项](#数据特有的注意事项)
- [适用范围](#适用范围)
- [引用与致谢](#引用与致谢)
- [许可证](#许可证)

## 概述

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

01〜06 是 [Quarto 笔记](notebooks/01_data_preparation.qmd)中的章节编号。01〜04 按日期整理诊疗行为，05 进行纵向合并，06 附上患者 ID。

如果同一条明细在同一天被多次核算，会合并为一行，当天的次数记录在 `daily_count` 列中。患者追踪使用 ID5。

## 环境要求

已在 R 4.6.2 和 Quarto 1.10.19 上验证可正常运行。

- R
- Quarto
- R 包：`data.table`、`knitr`、`rmarkdown`、`zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## 使用方法

### 1. 使用公开示例数据运行

```sh
# リポジトリのルートで実行
Rscript run.R
```

首次运行时，会自动将厚生劳动省的 4 个 ZIP 文件下载到 `data/public/`。如果存在 `run-config.rds`，请先将其删除或移出仓库后再运行。

需要注意的是，01〜05 使用的公开示例数据中没有 ID5。因此在 06 中，会使用厚生劳动省发布的另一份关联虚拟数据（DS02）。由于 DS02 中也没有 ID5 列，因此会利用其中收录的虚拟 ID0，验证生成流水号与患者 ID 对照表的步骤。因为与按日明细的原始数据不同，所以不会将其连接到明细表上附加患者 ID。

如需重新生成适用于 GitHub 的 Markdown 文件，请运行 `Rscript run.R --gfm`。

<details>
<summary>手动准备 ZIP 文件时</summary>

请下载以下 4 个文件，不要修改文件名，保持 ZIP 压缩格式直接放入 `data/public/`。

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip)（医科门诊）
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip)（医科住院）
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip)（DPC）
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip)（NDB 与看护 DB 关联虚拟数据，使用 DS02 中医科与 DPC 的 RE 表）

</details>

### 2. 在 Quarto 笔记中按顺序运行

在 RStudio 等工具中打开 [Quarto 笔记](notebooks/01_data_preparation.qmd)，从上到下依次运行代码块（Chunk），也可以得到相同的结果。算法处理逻辑已尽可能收纳在各自的代码块内（后续代码块有时会调用前面代码块中定义的函数）。

### 3. 使用特别提取数据运行

输入文件夹应具有如下结构。CSV 文件的第 1 行为列名，文件名以诊疗年月（6 位数字）开头。

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

在仓库根目录中，按如下方式将输入和输出路径保存到 `run-config.rds` 后再运行。请将输出路径指定为仓库外部的文件夹。

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

中间数据将保存在指定输出文件夹下的 `stages/` 中，运行结果将保存在 `reports/01_data_preparation.html` 中。由于 HTML 报告包含真实数据的汇总结果，请勿将其公开。

当 `run-config.rds` 存在时，请使用 `Rscript run.R` 生成 HTML。此时会禁用直接渲染笔记以及通过 `--gfm` 生成 Markdown 的操作。如果要切回使用公开示例数据运行，请将 `run-config.rds` 移出仓库。

### 4. 读取整理后的表格

运行完成后，以仓库根目录作为工作目录，在 R 中按如下方式读取数据。如果使用的是特别提取数据，请将 `data/work` 替换为您指定的输出文件夹。

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

按日明细（`claims$si`）的主要列如下：

| 列 | 说明 |
| --- | --- |
| `source_type` | 门诊、住院、DPC 的区分（`outpatient`、`inpatient`、`dpc`） |
| `seq2_no` | 明细流水号 |
| `re_seq1_no` | 对应的 RE 行序号。在公开示例数据的 DPC 中是根据行顺序推算出的值，与特别提取数据中的总括区分编号不同。 |
| `division` | DPC 的总括区分（医科为空） |
| `seq1_no` | 原始 SI 的行序号 |
| `admission_date` | 入院日期（门诊为空） |
| `service_date` | 核算日期 |
| `prac_act_cd` | 诊疗行为代码 |
| `daily_count` | 当天的核算次数 |
| `req_ym` | 申请（报销）年月 |

输出内容一览如下：

| 输出 | 每一行代表的内容 | 公开示例数据 | 在同一提取数据中合并时 |
| --- | --- | :---: | :---: |
| `claims$si` | 诊疗行为明细（SI）的单日记录 | ○ | ○ |
| `claims$cd` | DPC 编码信息（CD）的单条明细 | ○ | ○ |
| `followup$headers` | 每个流水号对应的患者 ID 和诊疗年月 | ○ | ○ |
| `followup$si` | 添加了患者 ID 列的 SI 单日记录 | — | ○ |
| `followup$cd` | 添加了患者 ID 列的 CD 单条明细 | — | ○ |

在 06 中，会先检查流水号是否存在重复或遗漏，以及医科/DPC 分类和诊疗月份是否一致，确认无误后再为 05 的每一行附上 `patient_id`。

## 文件结构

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

## 分析内容

目标是生成能够追踪同一位患者在何时接受了哪些诊疗行为的按日明细表。流程分为以下两个阶段。通过章节编号即可查看对应的代码与输出（无需实际运行 R）。

### 1. 将诊疗行为整理为按日格式（01〜05）

诊疗费用明细按信息类型拆分为不同的 CSV 文件。IR 是医疗机构信息与申请年月，RE 是每份明细单的公共信息（如诊疗年月、入院日期等），SI 是诊疗行为明细。流水号是将这些表关联为同一份明细单的编号。

门诊、住院和 DPC 分别整理成按日表格，再在 05 中纵向合并。01 和 02 会构建后续章节也会复用的基础处理逻辑。

| 章节 | 对象 | 处理内容 |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | 医科门诊 | 通过流水号将 IR 和 RE 合并到诊疗行为明细中 |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | 医科门诊 | 按日展开，并核对次数 |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | 医科住院 | 应用相同的处理逻辑，并检查与入院日期的一致性 |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | 区分总括与分项，并按日展开 |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | 全部 | 将门诊、住院和 DPC 纵向合并 |

此外，IR、RE、SI 推测分别是 IRyou kikan（医疗机构）、REceipt（诊疗费用明细单）、SInryou koui（诊疗行为）的缩写。

### 2. 为诊疗行为附上患者 ID（06）

| 章节 | 对象 | 处理内容 |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | 全部 | 从 RE 生成流水号与患者 ID 的对照表，并为按日明细附上患者 ID |

使用公开示例数据时，仅验证至生成对照表的步骤。

需要注意的是，利用患者 ID 跨月份或跨医科/DPC 追踪同一患者的处理属于下游分析范畴，本仓库不涉及该部分。

### 数据结构变化（01〜06）

数据在前述流程中的变化过程如下（虚构示例）。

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

## 数据特有的注意事项

### 代码中已处理的特征

- **跨月住院时的核算日期：** 核算日期的年月采用的是诊疗年月而非入院日期。例如，3 月 28 日入院，若 4 月份的明细单在“2 日”栏有次数记录，则核算日期为 4 月 2 日。
- **DPC 的分项明细：** 在 DPC 中，一份明细单可能拆分为多个分项，每个分项都有各自的 RE。由于同一明细单下不同分项的流水号相同，仅凭流水号无法判断某条明细属于哪个分项。本代码利用行顺序，将同一流水号内位于该明细紧前方的 RE 与之对应。

### 输出数据的注意事项

- **住院明细单的份数不等于住院次数。** 跨越 3 月和 4 月的同一次住院会生成 2 份明细单。
- **有核算记录的天数不等于住院天数。** 即使处于住院期间，若某天没有产生核算项目，也可能不会生成对应行。
- **在 DPC 中，同一诊疗行为可能同时出现在 SI 和 CD 中。** 本代码将两者分别保留在独立的表中；如果直接相加两表的次数，可能会导致同一次行为被重复计数。

## 适用范围

本代码面向特别提取数据编写，目前已在公开示例数据上完成验证。用于特别提取数据时，请确认以下事项：

- **文件结构与列名：** 真实数据的读取逻辑基于假定的格式编写。请对照实际获批提供的字段列表，如有需要请修改 [R/io.R](R/io.R) 中的 `read_delivery`。
- **ID5 的收录期间：** 诊疗费用明细中的 ID5 自 [2022 年 2 月诊疗记录起](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6)开始收录。
- **缺失或无效 ID5 的明细：** 不会将其删除，也不会用其他 ID 补全。在进行患者追踪分析时，请将其从分析对象中排除。

即便是特别提取以外的数据格式，只要是带有患者 ID 的明细数据，通过根据实际格式调整读取部分的代码，也有可能复用本流程。

## 引用与致谢

如果您在研究中使用了本代码，欢迎考虑引用或在致谢中提及（非强制）。引用所需信息见 [CITATION.cff](CITATION.cff)。

## 许可证

本仓库的代码和文档依据 [BSD-3-Clause 许可证](LICENSE)发布。[v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) 版本继续适用 MIT 许可证。

厚生劳动省的公开数据与资料不受本许可证约束。文中的表格与运行结果由作者基于[公开示例数据与 NDB/看护 DB 关联虚拟数据](#1-使用公开示例数据运行)整理汇总而成。使用时请遵守[厚生劳动省使用条款](https://www.mhlw.go.jp/chosakuken/index.html)。
