<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Noda アプリアイコン" />

# Noda

**macOS 向けに設計された純粋 Swift ネイティブの無限ホワイトボード＆アーキテクチャ作図ツール**

*Excalidraw の手描き感 × Draw.io の正確なアーキテクチャ精度 × ローカルファースト × AI ネイティブ*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="公式サイト" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="ユーザーガイド" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram グループ" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>公式サイト</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>ユーザーガイド</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>直接ダウンロード</b></a> ·
  <a href="https://t.me/noda_mac"><b>Telegram グループ</b></a> ·
  <a href="#双风格与主题工作室">ビジュアル</a> ·
  <a href="#为什么选择诺达画板">比較</a> ·
  <a href="#安装与使用">インストール</a> ·
  <a href="#常用快捷键">ショートカット</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[English](https://zdoc.app/en/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 実機デモ：デュアルスタイル切替、設計ブループリント、マインドマップ、インタラクティブ表" width="100%" />

</div>

---

> **Excalidraw の手描きホワイトボード + Draw.io のアーキテクチャ精度に、ネイティブのマインドマップ、Markdown テーブル、AI Skills を加えたもの。**
> Noda は **Swift + SwiftUI + AppKit** によるサードパーティ依存ゼロの完全ネイティブ実装で、macOS 26 Liquid Glass のデザイン言語に準拠しています。インストーラは約 **3.5 MB** のみ、Electron なし、即起動、120Hz の滑らかなズームを実現。すべてのボードはご自身の Mac にオープンなファイルとして保存され、永久に無料・オープンソースです。
>
> 🌐 **公式サイト**：[woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **完全ユーザーガイド**：[woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **ダウンロード**：[woodui.com/noda/download](https://woodui.com/noda/download/)

---

## デュアルスタイル＆テーマスタジオ

同じ図をブレインストーミングにも、技術レビュー資料にもそのまま活用できます。下部のボタンひとつで **Excalidraw 風の手描きテイスト** と **Draw.io 風の精密アーキテクチャスタイル** を切り替えられ、**7 種類の厳選キャンバステーマ**（Warm Paper、Pure White、Eye-Care Cyan、Clear Sky、Engineering Blueprint、Deep Space Dark、システム連動）と **5 種類の無限背景パターン**（ドット、方眼、30° 等角グリッド、罫線、無地）に対応しています。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw 手描きスタイル + Warm Paper ドット" />
      <br />
      <sub><b>手描きスタイル · Warm Paper</b> — 温かみのあるタッチでアイデアを軽やかに表現</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io 精密アーキテクチャ + Engineering Blueprint テーマ" />
      <br />
      <sub><b>精密アーキテクチャ · ブループリント</b> — シャープなベクターと直交ルーティングでそのまま資料化</sub>
    </td>
  </tr>
</table>

- **マルチページワークブック（`⌘T`）**: 1 つのボードファイル内で「システム構成」「マインドマップ」「リリース計画」などの複数キャンバスを自在に整理できます。
- **スマートアンカー接続**: ノードの端にカーソルを合わせるだけでスナップ矢印を引き出せ、ノードを移動しても自動再ルーティング。曲線・直線・90° 直交線に対応しています。

---

## 滑らかな制作体験：マインドマップ、表、タイポグラフィ

単なる枠と矢印にとどまらず、エンジニアや PM が最も頻繁に使う **アーキテクチャ図・マインドマップ・データ表** を 1 枚の無限キャンバスに統合し、フルキーボードで快適に操作できます。

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="フローティング文字書式バー、プロパティインスペクタ、3種類の自動マインドマップレイアウト" width="100%" />
</div>

<br />

- **ネイティブ・インタラクティブマインドマップ（`M`）**
  - `Tab` で子ノード追加、`⌘↩` で同階層ノード追加。思考の流れを止めません。
  - **左右バランス / 右展開 / 下向き組織図** の 3 種類の自動レイアウトをワンクリックで切り替え可能。ブランチの折りたたみ（`+N` バッジ）や Markdown アウトライン出力にも対応します。
- **編集可能な構造化テーブル（`G`）**
  - セルをダブルクリックして枠線なしの直接編集ができ、`Tab` / `⇧Tab` で連続移動（最終セルでは自動で行追加）、縦線をドラッグして列幅を自由に調整できます。
  - 任意の **Markdown テーブル** をコピーしてキャンバス上で `⌘V` すると即座に編集可能な表へ変換され、ワンクリックで Markdown へ再エクスポートすることも可能です。
- **直感的なテキスト＆フローティング書式バー**
  - ドラッグでテキストボックスを作成したり、図形をダブルクリックして文字を編集したりできます。選択時には上部に **Liquid Glass 書式バー**（文字サイズ `A- / A+`、太字、フォント、配置、色）が浮かび上がり、テキストボックスの四隅をドラッグして文字サイズを直接拡大・縮小できます。

---

## AI ネイティブ、ギャラリー＆ミリ秒単位のピンイン検索

ひらめきから作図まで、数枚の下書きから数百件の設計ドキュメントまで、すべてがローカルでミリ秒単位で応答します。

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="ギャラリーフォルダ、ピンイン頭文字検索、AI & Skills スタジオ、Mermaid 双方向編集、⌘K コマンドパレット" width="100%" />
</div>

<br />

- **AI & Skills アーキテクチャスタジオ（`⇧⌘A`）**
  - **4 つのモード**: 一文から **アーキテクチャ図**・**マインドマップ**・**データ表** を生成できるほか、既存キャンバスに対する部分的な追加・変更・削除を行う **精密部分編集** に対応（すべての変更は `⌘Z` で 1 ステップ取り消し可能）。
  - **重ね合わせ可能な `SKILL.md` スキル体系**: クラウドネイティブ設計、AI Agent & RAG ブループリント、プロダクトフロー図、DB ER 図、Apple ネイティブ構成、障害切り分けなど 8 種類の専門スキルを内蔵。チーム独自の Markdown Skill も随時作成・インポートできます。
  - **柔軟なモデル連携**: DeepSeek、Apple Intelligence オンデバイスモデル、任意の OpenAI 互換 API（`/v1` を自動補完）、キー不要のローカル **Ollama** に対応し、設定画面でワンクリックの「接続テスト」が可能です。
- **ビジュアルギャラリー＆ローカルフォルダ（`⇧⌘O`）**
  - `~/Documents/Noda/` 配下の実際のネストフォルダをそのまま反映する WYSIWYG リアルタイムサムネイルギャラリー。ピン留め、カテゴリ移動、複製に対応し、Finder・Git・iCloud で自由にバックアップ管理できます。
- **ミリ秒フルスタック・ピンイン検索（`⌘F`）＆ Spotlight**
  - **中国語フルピンイン・ピンイン頭文字**（`jg` で「架构」、`swdt` で「思维导图」を即座にヒット）、複数語検索、`#标签`・`@角色` フィルタ、ギャラリー横断の全文検索に対応。
  - 保存と同時に macOS **Spotlight** へ自動同期され、`⌘Space` から直接ボードを開けます。
- **オープンフォーマットでロックインなし**
  - **Mermaid 双方向スタジオ（`⇧⌘M`）** を内蔵し、コードとキャンバスを自在に相互変換できます。
  - **Excalidraw（`.excalidraw`）**、ベクター **SVG**、**2× 高精細 PNG** のネイティブ入出力に対応（`⇧⌘C` で高解像度画像をクリップボードへ即コピー）。

---

## Noda が選ばれる理由

| 機能 | Noda | Excalidraw | Draw.io | Apple フリーボード |
| :--- | :---: | :---: | :---: | :---: |
| **純粋ネイティブ macOS 性能（Electron ゼロ）** | ✅ Swift ネイティブ | ❌ Web / PWA | ❌ Electron / Web | ✅ ネイティブ |
| **手描き ↔ 精密アーキテクチャ ワンクリック切替** | ✅ デュアルエンジン | 手描きのみ | アーキテクチャのみ | ❌ |
| **ネイティブマインドマップ（多レイアウト）＆表** | ✅ 高度にネイティブ | ❌ | 一部対応 | ❌ |
| **実ローカルフォルダ + サムネイルギャラリー** | ✅ ローカルファースト | 手動管理 | 手動管理 | iCloud のみ |
| **中国語ピンイン全文高速検索 + Spotlight** | ✅ ミリ秒・全ボード横断 | ❌ | ❌ | 基本検索 |
| **AI Skills 生成 + 精密部分編集** | ✅ ネイティブ内蔵 | 基本的なテキスト生成 | ❌ | ❌ |
| **Mermaid & Excalidraw 双方向対応** | ✅ 両方対応 | インポートのみ | 一部対応 | ❌ |
| **オープンソース＆永久無料** | ✅ MIT ライセンス | ✅ MIT | ✅ Apache-2.0 | 無料・クローズド |

---

## インストールと使い方

> **動作環境**: macOS 26.0+ · Apple Silicon（M シリーズチップ）

### 方法 1：Homebrew でインストール（推奨）

```bash
brew install --cask woodti/tap/noda
```

### 方法 2：インストーラーを直接ダウンロード

[公式ダウンロードページ](https://woodui.com/noda/download/) または [GitHub Releases](https://github.com/woodti/noda/releases/latest) から最新の `Noda-x.y.z-arm64.dmg`（Apple Developer ID で署名・公証済み、警告なし）をダウンロードして開き、**Noda.app**（中国語環境では **诺达画板** と表示）を **Applications** にドラッグしてください。Spotlight では `noda` または `诺达画板` で起動でき、Finder から `.noda` / `.excalidraw` ファイルを直接開くこともできます。

### 方法 3：ソースコードからビルドして実行

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

配布用の `.app` または `.dmg` をビルドする場合：

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### AI 設定（任意）

API キーを設定しなくても、キャンバス・マインドマップ・表・ギャラリー・検索のすべての機能をオフラインで利用できます。クラウド AI によるアーキテクチャ生成を有効にする場合：

1. `~/.env` にキーを追加します（ローカル実行時のみ読み込まれ、不要なデータは送信されません）：
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. または `⌘,` で設定を開き、**Apple Intelligence オンデバイスモデル**、任意の **OpenAI 互換エンドポイント**、キー不要のローカル **Ollama** に切り替え、「接続テスト」で確認できます。

> 図解付きのチュートリアルはオンラインユーザーガイドをご覧ください：[https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## よく使うショートカット

<details>
<summary>クリックしてキーボード操作チートシートを展開</summary>

| 分類 | ショートカット | 機能 |
| :--- | :--- | :--- |
| **キャンバス移動** | `Space + 拖拽` / 2 本指スワイプ | 無限キャンバスのパン移動 |
| | `⌘0` / `⌘1` | ズームリセット / 全体にフィット |
| | `⌘T` | 新規キャンバスページ作成 |
| **主要ツール** | `V` / `H` | 選択ツール / 手のひらツール |
| | `R` / `U` / `O` / `D` / `B` | 四角形 / 角丸カード / 楕円 / ひし形 / データベース |
| | `A` / `L` / `P` / `T` | 矢印コネクタ / 直線 / フリーハンド / テキストボックス |
| | `N` / `M` / `G` / `F` | 付箋 / マインドマップ / 編集可能な表 / グループ枠 |
| **マップ＆表** | `Tab` / `⌘↩` | 子ノード追加 / 同階層ノード追加（表内ではセル移動） |
| **検索＆効率化** | `⌘F` | ミリ秒フルスタック検索（ピンイン、`#标签`、`@角色`） |
| | `⌘K` | コマンドパレット |
| | `⇧⌘O` | ギャラリー＆フォルダ一覧を開く |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills スタジオ / Mermaid 双方向スタジオを開く |
| **共有＆出力** | `⇧⌘C` | 2× 高精細 PNG をクリップボードへコピー |
| | `⌘,` | アプリ設定を開く |

</details>

---

## 謝辞

本プロジェクトは [LINUX DO](https://linux.do/)（誠実・友好・団結・専門性を大切にする技術コミュニティ）で共有されています。

Noda はサードパーティ依存ゼロの純粋 Swift でネイティブ構築されており、インタラクション設計・描画スタイル・オープンフォーマット連携において以下の素晴らしいオープンソースプロジェクトから多くの着想と支援を得ています：

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — 手描きストロークの質感表現および `.excalidraw` 双方向読み書き互換の着想
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 精密ベクターアーキテクチャスタイル、直交ルーティング、マルチページワークブック体験の着想
- [tldraw](https://github.com/tldraw/tldraw) — 軽快で滑らかな無限キャンバス操作とローカルファースト思想の着想
- [Mermaid](https://github.com/mermaid-js/mermaid) — フローチャートとマインドマップのテキスト ↔ キャンバス双方向変換の着想
- [Homebrew](https://github.com/Homebrew/brew) — macOS でのシンプルで快適なワンクリック導入・配布体験の提供

## コントリビュート＆ライセンス

- [Telegram グループ](https://t.me/noda_mac) に参加して、利用のヒントの交換、フィードバック、自作の `SKILL.md` テンプレートを共有しましょう。
- [Issue](https://github.com/woodti/noda/issues) を作成するか Pull Request を送信して、Noda を一緒に改善してください。
- 内部モジュールやデータ形式の設計については [アーキテクチャドキュメント](docs/ARCHITECTURE.md) をご覧ください。
- 本プロジェクトは [MIT License](LICENSE) のもとで公開されています。

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="スキャンして Noda の Telegram グループに参加" />
  </a>
  <br />
  <sub>スキャンまたはクリックで <a href="https://t.me/noda_mac">Telegram グループ (t.me/noda_mac)</a> に参加</sub>
  <br /><br />
  <sub>Noda が納得のいくアーキテクチャ図やマインドマップ作成に役立ったら、純粋ネイティブ macOS オープンソースソフトウェアへの応援としてぜひ <b>⭐ Star</b> をお願いします！</sub>
</div>
