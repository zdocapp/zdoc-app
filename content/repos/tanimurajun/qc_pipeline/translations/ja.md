# スパイクソーティング向け品質管理（QC）パイプライン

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

本リポジトリは、Open Ephys のハードウェアおよびソフトウェアで記録された単一細胞記録（スパイクソーティング済み）に対して、品質管理（QC）指標を計算する MATLAB スクリプトを提供します。本パイプラインの対象は、Open Ephys で記録し、KiloSort4 でソーティング、Phy2 で手動キュレーションを行ったデータについて、以下の 3 つの QC 指標を評価することです：

- **アイソレーションスコア（ISO score）：** ノイズ信号からの波形分離度の評価（Joshua et al. 2007 に基づく）
- **波形差分スコア（wave_diff）：** 記録セッション中の波形安定性の評価（Galvan et al. 2025 を参照）
- **不応期違反率（ISI 違反率、ISIv）：** 生理学的妥当性の評価（極端に短い神経不応期の回避）

各指標の詳細な解説と視覚的な例については、[INTRODUCTION.md](INTRODUCTION.md) をご覧ください。

## バージョン

GitHub 公開用の初期バージョンは 2026 年 2 月 4 日に作成されました。

### バージョン履歴

- v5.0.0 は `qc_OE_v5.m` の最初のタグ付きリリースです。引用メタデータを追加し、MATLAB コードは変更していません。

## 処理内容

本パイプラインは以下の処理を行います：

1. 生の記録信号データとスパイクソーティング済みデータを読み込みます。
2. 各クラスターについて 3 つの QC 指標（ISO score、wave_diff、ISIv）を計算します。
3. クラスターごとのサマリーを作成し、さらなる可視化や解析のために出力を保存します。

## 動作要件

- **MATLAB R2020b 以降**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab)：** Kilosort 出力の `.npy` ファイルを読み込むために必要
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools)：** Open Ephys セッションデータを読み込むために必要

## 入力

### 関数シグネチャ

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### 入力パラメータ

| パラメータ | 説明 |
|-----------|-------------|
| `data_dir` | Open Ephys データディレクトリ名（例：`'2024-11-20_11-33-48'`） |
| `seg_len` | セグメント解析時のセグメント長（秒）。記録全体を解析する場合は `[]` を指定します。 |
| `seg_start_interval` | セグメント開始時刻の間隔（秒）。記録全体を解析する場合は `[]` を指定します。 |
| `gf` | グラフィックフラグ：`1` でアイソレーションスコアの棒グラフを生成、`0` でスキップ |

### 使用例

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### 対話的な選択

実行中、スクリプトは以下の選択を求めます：
1. レコーディングノード番号（Recording node number）
2. レコーディング番号（Recording number）

### 必要なファイル

本パイプラインは以下のディレクトリ構造を前提としています：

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

**注意：**
- スクリプトは Open Ephys 収集ボードごとの異なる命名規則に対応するため、ワイルドカード一致（`*.*`）を使用します。
- ISI ファイル（.bis）が見つからない場合、スクリプトはスパイク時刻データから自動的に生成します。

## 出力

### 戻り値

| 変数 | 説明 |
|----------|-------------|
| `I` | 各クラスターの詳細な QC データを格納した構造体配列 |
| `T` | 要約 QC 指標を格納した数値行列（9 列） |

### T 行列の列構成

| 列 | ラベル | 説明 |
|--------|-------|-------------|
| 1 | Cluster_ID | Kilosort クラスター ID |
| 2 | Channel | 主チャネル番号（0 始まり） |
| 3 | Unit_depth | 推定ユニット深度 |
| 4 | Firing_rate | 発火率（Hz） |
| 5 | Num_spikes | 総スパイク数 |
| 6 | Iso_score | 平均アイソレーションスコア |
| 7 | Wave_z_score | 波形安定性の Z インデックス |
| 8 | Wave_c_score | 波形安定性の C インデックス |
| 9 | ISIv | ISI 違反率（2 ms 未満の ISI の割合） |

### 出力ファイル

すべての出力ファイルは `data_dir` ディレクトリに保存されます：

| ファイル | 説明 |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | 列ヘッダー付きの T 行列を格納した Excel ファイル |
| `qc_{data_dir}_rec{N}.fig` | アイソレーションスコアの棒グラフを含む MATLAB 図ファイル（`gf = 1` の場合） |
| `qc_{data_dir}_rec{N}.mat` | 完全な I 構造体を格納した MAT ファイル |

## アルゴリズムパラメータ

以下のパラメータはコード冒頭の「Constitutional variables」セクションに記載されています。必要に応じて調整してください：

| パラメータ | 値 | 説明 | スコア |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | ISO score の類似度計算用スケーリング係数 | ISO |
| `upsampling_frequency` | 100,000 Hz | 波形アップサンプリングの目標周波数 | ISO |
| `noise_detection_threshold` | 2 | ノイズ検出のパーセンタイル閾値 | ISO |
| `max_spikes_used` | 1,000 | ISO score に使用するスパイク／ノイズイベントの最大数 | ISO |
| `quality_threshold` | 2 ms | ISIv 計算用の不応期閾値 | ISIv |
| `isiv_threshold` | 0.02 | ユニットフィルタリング用の ISIv 閾値（0.02 = 2%） | ISIv |
| `yes_isiv_filter` | 1 | ISIv 閾値フィルタの適用（1 = ON、0 = OFF） | ISIv |
| `wave_diff_range_mode` | 'spikes' | 基準範囲の指定方法を選択。選択肢：'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | 基準波形範囲（最初の 100 スパイク） | wave_diff |
| `wave_diff_z_target` | 2.5 | wave_diff Z インデックスの Z スコア閾値 | wave_diff |
| `wave_diff_c_target` | 0.975 | wave_diff C インデックスのセンタイル閾値 | wave_diff |
| `wave_diff pre_t` | 1 ms | 波形抽出用のスパイク前ウィンドウ（ハードコード） | wave_diff |
| `wave_diff post_t` | 2 ms | 波形抽出用のスパイク後ウィンドウ（ハードコード） | wave_diff |

## 参考文献

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### 波形差分アルゴリズム
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## 著者

- **Jun Tanimura** – コードの改善およびメンテナンス
- **Peter Gombkoto** – コードの改善
- **Adriana Galvan** – データ処理、テスト
- **Thomas Wichmann** – 概念設計、主要 3 つの QC 指標のアルゴリズム実装、およびデータ処理プロセス

Emory University の Galvan & Wichmann Lab にて開発されました。

## 引用

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

引用の詳細は [CITATION.cff](CITATION.cff) を参照してください。本コードを使用または改変する場合は、研究室および著者への謝辞を記載してください。

## ライセンス

[MIT License](https://opensource.org/license/MIT)。詳細は [LICENSE](LICENSE) を参照してください。
