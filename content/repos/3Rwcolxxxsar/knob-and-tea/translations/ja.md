<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — 木製茶台上のドット絵の急須と茶碗" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>東洋の茶芸をデジタルインタラクションに融合。</strong><br>
  ノブを回して注湯・注ぎ分け・高い位置からの注湯を体験し、画面をスワイプしてさまざまな角度から茶器と水流を鑑賞できます。
</p>

</div>

## 概要
本プロジェクトのハードウェア構成は、OSPTEK の [`ESP32-S3 Demo ボード`](https://github.com/osptek/devboard-esp32s3_demo) に AMOLED 変換ボードと [`2.14 インチ 480×480 AMOLED`](https://github.com/osptek/display-tft-3.95inch-480x480) ディスプレイを組み合わせたもので、追加のはんだ付けは不要です。ソフトウェアは OSPTEK のオンラインプラットフォームから書き込めます。
操作には `ESP32-S3 Demo ボード` 上の [`EC11 ロータリーエンコーダー`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html)（押下・回転）を使用します。

<details>
<summary><b>EC11 のインタラクション能力と公式コンポーネント</b></summary>

以下では一般的な A/B 2 相インクリメンタル式 EC11 のハードウェア能力および拡張可能なインタラクションを説明します。本プロジェクトで実装済みの操作は [Basic Controls](#basic-controls) を参照してください。押下関連の操作には独立スイッチ付きで GPIO に接続されたモデルが必要です。1 回転あたりのパルス数、クリック数、スイッチ仕様は実機モデルにより異なります。参考として [Alps Alpine EC11E シリーズ仕様](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) をご覧ください。

#### 直接実現可能：基本的な入力取得

| インタラクション | 信号と制約 |
| --- | --- |
| 時計回り / 反時計回りの回転、相対ステップ増減 | A/B 2 相の変化から方向をデコードしカウントを積算します。チャタリング除去と正確なデコードが必要であり、機械的 1 クリックとソフトウェア 1 ステップの対応はモデルおよびデコード方式により決まります。 |
| 押下 / 解放 | 独立スイッチのオン / オフ状態を読み取ります。スイッチ付きかつ配線済みのモデルのみ対応し、同様にチャタリング除去が必要です。 |

#### ソフトウェア組み合わせによる認識が必要

| インタラクション | 認識方式 |
| --- | --- |
| シングルクリック、ダブルクリック、マルチクリック | 押下 / 解放シーケンスをカウントし、クリック間隔で判定します。`espressif/button` の対応イベントを利用できます。 |
| 短押し、長押し、押し続け | 押下時間としきい値に基づいて判定します。`espressif/button` の長押しイベントを利用できます。 |
| 押しながら回転、長押し後の回転 | アプリケーション層でスイッチ状態、押下時間、回転イベントを組み合わせます。クリック、長押し、回転のイベント優先度の調整が必要です。 |
| 速回し / ゆっくり回し、粗調整 / 微調整 | 単位時間あたりのカウント数または隣接イベント間隔から回転速度を推定し、ステップ幅にマッピングします。精度はサンプリング周期とパルス欠落の影響を受けます。 |
| 連続回転、逆回し、回転停止 | 方向、累積増分、および新規回転イベントがないタイムアウト時間で判定します。停止判定にはソフトウェア側での待機時間定義が必要です。 |
| 値の上限 / 下限、相対カウントのゼロリセット | ソフトウェアカウントと範囲判定で処理します。`knob` はカウント制限とゼロ復帰イベントを提供しますが、ここでのゼロ点はソフトウェア上の基準点です。 |

#### 一般的な EC11 単体では直接実現できないもの

| インタラクションまたは能力 | 必要な追加ハードウェアまたは条件 |
| --- | --- |
| ノブへのタッチのみ、スワイプ、マルチタッチ、ホバー | 静電容量タッチセンサー、タッチパネル、その他のセンサーが必要です。 |
| 押下圧力の検知、軽押し / 強押しの区別、連続的な押し込み深さの計測 | 一般的なスイッチはオン / オフ状態のみのため、圧力センサーまたは変位センサーが必要です。 |
| 横押し、ジョイスティック傾き、引き上げ検知 | 多方向スイッチ、専用機構、またはセンサーが必要です。 |
| 電源投入直後の絶対角度・物理ゼロ点の取得、電源オフ中の回転追跡 | インクリメンタルパルスは相対変化のみを示すため、アブソリュートエンコーダーまたは追加の基準検出機構が必要です。 |
| アクティブ振動、プログラマブル減衰、アクティブ戻し、可変メカニカルストッパー | モーターなどのアクチュエーターと駆動制御が必要です。EC11 の固定クリック感はソフトウェアで変更できず、ソフトウェア上の数値上限も物理的に回転を止めることはできません。 |

上記のソフトウェア組み合わせやハードウェア拡張は能力リファレンスであり、現行ファームウェアの実際の対応範囲は [Basic Controls](#basic-controls) に準じます。

#### Espressif 公式ソフトウェアコンポーネント

| コンポーネント | 用途 | 公式リンク |
| --- | --- | --- |
| `espressif/knob` | A/B 2 相ソフトウェアデコードにより、左右回転、カウント上限 / 下限、ゼロ復帰イベントを提供します。 | [コンポーネントレジストリ](https://components.espressif.com/components/espressif/knob) · [ソースコード](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [ドキュメント](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | 独立スイッチを処理し、押下、解放、シングル / ダブル / マルチクリック、長押しなどのイベントをサポートします。回転との組み合わせジェスチャーはアプリケーション層で実装します。 | [コンポーネントレジストリ](https://components.espressif.com/components/espressif/button) · [ソースコード](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [ドキュメント](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` は低速向けのソフトウェアデコード方式であり、公式ドキュメントでは毎秒 30 パルス未満が適用範囲とされ、パルス計数の 100% の正確さは保証されていません。より高速または高精度な計数が必要な場合は、ESP32-S3 の[ハードウェア PCNT](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) を使用し、実信号に合わせてフィルタリングとデコードを設定してください。上記コンポーネントは開発参考として記載しており、組み込み時は互換バージョンを選定のうえ検証してください。

</details>


## 新機能

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · 高い位置からの注湯**<br>
  ノブを連続して回すことで、急須が茶碗近くの低い位置から高い位置へと滑らかに移行して注ぎ、ノブを逆回しすると急須を戻します。

- **Water & Ripples · 水流と波紋**<br>
  お茶の流れ、滴下、水面の波紋をリアルタイムに描画し、操作に応じて液体の状態が変化します。

- **Interactive View · インタラクティブ視点**<br>
  画面をドラッグして視点を変更し、さまざまな角度から茶芸シーンを楽しめます。

- **Water State · 水量状態の保持**<br>
  注湯シーンと注ぎ分けシーンを切り替えても現在の水量を保持します。

## Basic Controls

| 操作                                  | アクション               |
| ------------------------------------- | ------------------------ |
| ノブを回す · Rotate                   | 注湯と注ぎ分けを操作     |
| 注ぎ分け中に回し続ける · Continue Rotating | 低位置注湯から高位置注湯へ移行 |
| ノブを逆回しする · Reverse            | 急須を戻す               |
| ノブを短押し · Short Press            | 注湯シーンと注ぎ分けシーンを切替 |
| 画面をタップ · Tap                    | 注湯シーンと注ぎ分けシーンを切替 |
| 画面をドラッグ · Drag                 | 観察視点を変更           |
| ノブを約 0.8 秒長押し · Long Press    | 現在のシーンをリセット   |
| 画面を静止長押し · Touch & Hold       | 現在のシーンをリセット   |

起動時のデフォルトはお茶が入った注ぎ分けシーンです。

## ハードウェア

### 部品表（BOM）

| コンポーネント | モデル                            |
| -------------- | --------------------------------- |
| 開発ボード     | OSPTEK ESP32-S3-Display Demo V2.0 |
| ディスプレイ   | AM214Q480480LK2                   |
| 変換ボード     | ADP-AMOLED-200-QSPI-24P-V2.0      |
| 入力デバイス   | スイッチ付きロータリーエンコーダー |
| 電源           | USB 5V                            |

以上が本プロジェクトで採用している構成です。

### ハードウェア仕様

| 仕様               | 詳細                         |
| ------------------ | ---------------------------- |
| MCU                | ESP32-S3                     |
| Flash              | 16 MiB                       |
| PSRAM              | 8 MiB Octal PSRAM            |
| ディスプレイ       | 2.14 インチ AMOLED           |
| 解像度             | 480 × 480                    |
| ディスプレイドライバ | ST7801N                     |
| 表示インターフェース | QSPI                        |
| タッチコントローラ | CST9220                      |
| 入力               | ロータリーエンコーダー & タッチスクリーン |

他の ESP32-S3 開発ボードやディスプレイを使用する場合は、ドライバやピン配置の再調整が必要になる場合があります。

ハードウェアのピン配置は [main/main.c](main/main.c) を参照してください。

ノブのボタンはデフォルトで GPIO45 を使用しますが、`menuconfig → Tea Ritual hardware` から GPIO46 に切り替え可能です。実際の配線に合わせて設定してください。

## ソフトウェア

| 依存関係          | バージョン |
| ----------------- | ---------- |
| ESP-IDF           | 5.5.5      |
| LVGL              | 9.4.0      |
| esp_lvgl_adapter  | 0.7.9      |
| CST9220 Component | 0.1.2      |

依存関係およびバージョンの詳細は [idf_component.yml](main/idf_component.yml) と [dependencies.lock](dependencies.lock) を参照してください。

### パフォーマンス

現行バージョンの実測フレームレートは約 **5.94–8.09 FPS** で、シーンや描画負荷によって変動します。

## はじめに

### 1. リポジトリのクローン

macOS ユーザーは事前に Git および Python 3.10–3.13 をインストールしてください。

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. ファームウェアのビルド

付属のビルドスクリプトを実行します：

```bash
bash build.command
```

初回実行時は ESP-IDF、ツールチェイン、関連コンポーネントをダウンロードするためインターネット接続が必要です。

ビルドが完了すると、プロジェクトルートに以下が生成されます：

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

このスクリプトはファームウェアの生成のみを行い、デバイスへの自動書き込みは行いません。

### 3. ファームウェアの書き込み

開発ボードを PC に接続し、ESP32-S3 対応の書き込みツールで生成された統合イメージを書き込みます。

| パラメータ         | 値                                |
| ------------------ | --------------------------------- |
| Target             | ESP32-S3                          |
| Firmware           | tea-ritual-v1.5.0-480x480-0x0.bin |
| 書き込みアドレス   | 0x0                               |

**重要：** この `.bin` ファイルは完全な統合イメージのため、書き込みアドレスは `0x10000` ではなく `0x0` です。

### 4. ESP-IDF でのビルド

ESP-IDF 5.5.5 をすでにインストール・有効化している場合は、ESP-IDF から直接ビルド・書き込みすることもできます：

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

`PORT` を実際のシリアルポートに置き換えて実行します：

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. お茶を楽しむ

書き込み完了後、シリアルツールを終了し、開発ボードの RST / RESET ボタンを押して起動します。

通常動作時は USB から 5V 電源を供給するだけで動作し、PC やネットワーク接続は不要です。

## プロジェクト構成

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) には 40 件のホスト側テストが含まれています。

[tools/](tools/) はデバイスの Canvas スクリーンショット取得、パフォーマンス計測、PC プレビュー用ツールを提供します。シリアル経由のスクリーンショットスクリプトは `pyserial` に依存しており、現在 macOS / Linux に対応しています。

# ロードマップ

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] 基本的な茶芸シーンと急須アニメーション
- [x] ESP32-S3 ハードウェア対応
- [x] AMOLED ディスプレイドライバ対応
- [x] ファームウェアビルドと実機動作

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] 物理ノブによるインタラクション
- [x] 画面タッチによるインタラクション
- [x] 水流・滴下・波紋エフェクト
- [x] 高い位置からの注湯アニメーション
- [x] 水量状態管理
- [x] 多角度観察とシーンリセット
- [ ] 注湯と注ぎ分けシーンのスムーズな切り替え

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] アニメーション描画パフォーマンスの最適化
- [ ] 液体の動きと物理表現の改善
- [ ] さらなる茶器や茶芸シーンの探索
- [ ] 独立したデバイス筐体の設計
- [ ] 環境音とインタラクティブフィードバックの探索
- [ ] DIY キットおよび完成品デバイスの検討
</details>

## フィードバック

使用感の共有、バグ報告、新しいインタラクションのアイデアなどは [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues) までお気軽にお寄せください。

非商用の DIY バージョンを制作された場合も、ぜひ作品をご紹介ください。

## 謝辞

- **Zongze Chen** — 原作 Knob and Tea のビジュアルおよびインタラクションのインスピレーション。[オリジナル動画](https://www.instagram.com/reel/DerUQ3QOd0v/) · [プロジェクトアーカイブ](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — AMOLED ディスプレイ関連ドライバの提供
- **Espressif & LVGL** — 組込み開発フレームワークおよびグラフィックスライブラリの提供。

本プロジェクトは原作の表現を参考に実装した非公式版であり、原作者との公式な提携や認可関係はありません。

</details>

<details open>
<summary><h2>ライセンス</h2></summary>
本プロジェクトは、個人学習、実験、および非商用 DIY を目的としたソース公開（source-available）プロジェクトです。

### オリジナルソフトウェア<br>
本プロジェクト作者がライセンス許諾権を有するオリジナルソフトウェアコードは、[PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) の下で提供されます。
ライセンス条項を遵守する範囲において、個人学習、非商用利用、改変、および共有を歓迎します。

### オリジナルアセット<br>
本プロジェクト作者がライセンス許諾権を有するオリジナル画像、展示素材、およびドキュメントは、別途記載がない限り [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) の下で提供されます。

### サードパーティ素材<br>
サードパーティのコードおよびコンポーネントは、引き続きそれぞれのライセンスに従います。

- OSPTEK 関連素材：[CC BY 4.0](LICENSE-OSPTEK.txt)
- サードパーティ製ディスプレイドライバ：該当ファイル内の Apache-2.0 ライセンス表記に準拠
- その他の依存関係：それぞれのライセンスに準拠

原作の動画、画像、その他のサードパーティ製アート素材は、本プロジェクトによる再ライセンスの対象外です。

### 商用利用<br>
作者によるオリジナル貢献の商用権は留保されています。適用ライセンスで許可されない商用利用には別途許諾が必要です。

別途許諾を得ることなく、非商用ライセンスが適用される本プロジェクトのオリジナルコンテンツを商用製品、量産、ファームウェア販売、その他ライセンスの許容範囲を超える商用活動に使用することはできません。
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
