<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Noda アプリアイコン" />

# Noda

**Claude Code や Codex にアーキテクチャ図を描かせ、macOS 上でネイティブに仕上げる。**

*Excalidraw の手描き感 × Draw.io の精密な設計図 · `noda` CLI & Agent Skill 標準搭載 · 3.5 MB のピュア Swift 製*

<p>
  <a href="https://woodui.com/noda/en/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="公式サイト" />
  </a>
  <a href="https://woodui.com/noda/en/templates/">
    <img src="https://img.shields.io/badge/Templates-Template%20Center-0EA5E9?style=flat-square" alt="テンプレートセンター" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="最新リリース" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="ピュア Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 公証済み" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT ライセンス" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram グループ" />
  </a>
</p>

<p>
  <a href="#use-with-claude-code--codex"><b>Claude Code &amp; Codex</b></a> ·
  <a href="#two-visual-engines"><b>ビジュアルスタイル</b></a> ·
  <a href="#why-noda"><b>他ツールとの比較</b></a> ·
  <a href="#installation"><b>インストール</b></a> ·
  <a href="https://woodui.com/noda/en/templates/"><b>テンプレート</b></a> ·
  <a href="README.zh-CN.md"><b>简体中文</b></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[简体中文](README.zh-CN.md) |
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda デモ：手描きスタイルとブループリントスタイル、アーキテクチャ図、マインドマップ、インタラクティブテーブル" width="100%" />

</div>

---

> **チャット内の静的な ASCII 図や使い捨ての Mermaid ブロックで妥協するのは、もう終わりにしましょう。**
> Noda は **Claude Code** や **Codex** などのコーディングエージェントにネイティブ CLI（`noda`）と Agent Skill を提供し、本格的なダイアグラムの作成・検査・ピンポイント修正・エクスポートを可能にします。生成された図は、Electron 不使用・120Hz ズーム・ローカルファーストの `.noda` ファイルに対応した **3.5 MB のピュア Swift 製 macOS アプリ**上で、ドラッグ・配線変更・スタイル調整をして自在に仕上げられます。

---

## Claude Code & Codex との連携

30 秒で AI コーディングエージェントから Noda へ直接図を描画できるようにセットアップできます：

### 1. Noda と `noda` CLI をインストール

```bash
brew install --cask woodti/tap/noda
```

*（DMG で直接インストールしたい場合は、[GitHub Releases](https://github.com/woodti/noda/releases/latest) からダウンロードし、`/Applications/Noda.app/Contents/Helpers/noda` を `/opt/homebrew/bin/noda` にシンボリックリンクしてください。）*

### 2. Agent Skill を追加

**Claude Code**（公式プラグインマーケットプレイス）：
```bash
/plugin install noda --marketplace woodti/noda
```

**Codex / Cursor / OpenCode / Claude Code**（`skills` 経由）：
```bash
npx skills add woodti/noda
```

### 3. コーディングエージェントに作図を依頼

- *「このリポジトリをスキャンして、ブループリントスタイルでサービスアーキテクチャを Noda に描いて」*
- *「Noda の `Order Service` ボードを読み込んで、Redis キャッシュと Kafka DLQ を追加して開いて」*
- *「`docs/rfc-auth.md` をバランス型マインドマップに変換し、2 ページ目に SLA 比較表を作成して」*
- *「PR 用に `Order Service` を 2× PNG で `./docs/architecture.png` にエクスポートして」*

### ライブリロード + 1 ステップ `⌘Z` アンドゥ

**Noda.app** で開いているボードに対してエージェントが `noda patch` や `noda mermaid` を実行すると、キャンバスが**自動でホットリロード**され、アンドゥ用のスナップショットが記録されます。いつでも `⌘Z` でエージェントの編集を取り消すことも、そのまま手動でレイアウトを微調整することもできます。

<details>
<summary><b>エージェントが使用する <code>noda</code> CLI コマンドを見る</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## 2 つのビジュアルエンジン

同じダイアグラムを、ワンクリックで **Excalidraw 風の温かみある手描きスタイル**（ブレインストーミングや RFC に最適）と **Draw.io 風のシャープで精密なアーキテクチャスタイル**（設計書やレビューに最適）の間で切り替えられます。**厳選された 7 つのテーマ**（*Warm Paper、Pure White、Sage、Mist、Blueprint、Midnight、Adaptive*）と **5 種類の無限グリッド背景**を搭載しています。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Warm Paper 上の Sketchy スタイル" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — 検討や発想を促す親しみやすい手描きの明瞭さ</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Engineering Blueprint 上の Architectural スタイル" />
      <br />
      <sub><b>Architectural · Blueprint</b> — レビューにそのまま使えるシャープなベクターと直角ルーティング</sub>
    </td>
  </tr>
</table>

- **マルチページワークブック（`⌘T`）**：全体アーキテクチャ、リクエストフロー、マインドマップ、SLA テーブルを 1 つの `.noda` ドキュメントにまとめて管理できます。
- **スマートアンカーコネクタ**：各辺のポートからドラッグするだけでコネクタがスナップ。ノードを動かしても曲線・直線・90° 直角矢印が自動で再ルーティングされます。

---

## マインドマップ、インタラクティブテーブル、軽快な編集体験

単なる箱と矢印にとどまらず、Noda はエンジニアリングで最も使用頻度の高い 3 つのビジュアル（**アーキテクチャ図、マインドマップ、構造化テーブル**）を 1 つの無限ネイティブキャンバスに統合します。

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="フローティング Liquid Glass タイポグラフィバー、インスペクタ、マルチレイアウトマインドマップ" width="100%" />
</div>

<br />

- **ネイティブ・インタラクティブマインドマップ（`M`）**：`Tab` で子ノード、`⌘↩` で兄弟ノードを追加。**バランス型 / 右展開ツリー / トップダウン組織図**の自動レイアウト切り替え、ブランチの折りたたみ（`+N` バッジ表示）、Markdown アウトラインのインポート・エクスポートに対応しています。
- **編集可能な構造化テーブル（`G`）**：セルのダブルクリックによるインライン編集、`Tab` / `⇧Tab` でのセル移動、列区切り線のドラッグ調整に対応。任意の **Markdown テーブル**をそのままキャンバスへペースト（`⌘V`）し、再び Markdown へエクスポートすることもできます。
- **Liquid Glass タイポグラフィ**：テキストボックスを直接ドラッグするか任意の図形をダブルクリックすると、macOS 26 のフローティング Liquid Glass バーが表示され、フォントサイズ・ウェイト・ファミリー・配置・カラーを即座に調整できます。

---

## ローカルギャラリー、高速検索、アプリ内 AI スタジオ

すべてのデータは `~/Documents/Noda/` 配下にクリーンなローカル JSON ファイルとして保存されるため、整理や Git でのバージョン管理、iCloud 同期も簡単です。

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="ビジュアルギャラリー、フォルダ、インスタント検索、AI & Skills Studio、Mermaid Studio、コマンドパレット" width="100%" />
</div>

<br />

- **ビジュアルギャラリー＆実フォルダ連携（`⇧⌘O`）**：ディスク上の実際のネストされたフォルダと 1 対 1 で対応するライブサムネイルギャラリー。ピン留め、複製、フォルダによる即時フィルタリングが可能です。
- **サブミリ秒の全文検索（`⌘F`）＆ macOS Spotlight 対応**：すべてのボードとページを横断し、テキスト、`#tag`、`@role`、中国語ピンイン頭文字で高速検索。macOS Spotlight への自動インデックスにも対応しています。
- **内蔵 AI & Skills Studio（`⇧⌘A`）**：**DeepSeek**、**Apple Intelligence**、任意の **OpenAI 互換エンドポイント**、ローカルの **Ollama** を使い、重ね掛け可能な `SKILL.md` プロンプトに沿ってアプリ内で直接ダイアグラム・マインドマップ・テーブル・部分パッチを生成できます。
- **オープンフォーマットでロックインなし**：双方向の **Mermaid Studio（`⇧⌘M`）**、ネイティブな `.excalidraw` インポート・エクスポート、ベクター **SVG**、**2× Retina PNG**（`⇧⌘C` でクリップボードへ直接コピー）をサポートします。

---

## Noda が選ばれる理由

| 機能 | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ 標準搭載 + ライブリロード | ❌ | ❌ | ❌ |
| **ピュア Swift ネイティブ macOS（Electron 不使用）** | ✅ 約 3.5 MB | ❌ Web / PWA | ❌ Electron / Web | ✅ ネイティブ |
| **Sketchy ↔ Architectural ワンクリック切替** | ✅ デュアルエンジン | Sketchy のみ | Architectural のみ | ❌ |
| **ネイティブ・マルチレイアウトマインドマップ＆テーブル** | ✅ ファーストクラス対応 | ❌ | 一部対応 | ❌ |
| **実ローカルフォルダ + ビジュアルギャラリー** | ✅ ローカルファースト | 手動ファイル管理 | 手動ファイル管理 | iCloud のみ |
| **Mermaid & `.excalidraw` 双方向変換** | ✅ 双方向対応 | インポートのみ | 一部対応 | ❌ |
| **オープンソース＆永久無料** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | クローズド |

---

## インストール

> **動作要件**：macOS 26.0+ · Apple Silicon（M シリーズ）

### 方法 1：Homebrew（推奨 — `Noda.app` と `noda` CLI を同時インストール）

```bash
brew install --cask woodti/tap/noda
```

### 方法 2：署名・公証済み DMG

[GitHub Releases](https://github.com/woodti/noda/releases/latest) または [woodui.com/noda](https://woodui.com/noda/en/download/) から最新の `Noda-x.y.z-arm64.dmg` をダウンロードしてください。Apple Developer ID で署名され、Apple の公証を取得済みです。

同梱の CLI を `$PATH` から利用できるようにするには、以下を実行します：
```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### 方法 3：ソースからビルド

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

### オプション：アプリ内 AI 設定

キャンバス、CLI、マインドマップ、テーブル、ギャラリー、エクスポートの全機能は API キー不要で 100% オフライン動作します。内蔵の AI Studio（`⇧⌘A`）も使いたい場合は、設定（`⌘,`）を開いて DeepSeek キーを入力するか、**Apple Intelligence** への切り替え、ローカル **Ollama** の接続、または任意の OpenAI 互換エンドポイントを指定してください（`~/.env` に `DEEPSEEK_API="sk-..."` を記述する方法にも対応しています）。

---

## キーボードショートカット

<details>
<summary>キーボードショートカット一覧を展開</summary>

| カテゴリ | ショートカット | 操作 |
| :--- | :--- | :--- |
| **ナビゲーション** | `Space + Drag` / 2 本指スクロール | 無限キャンバスを移動 |
| | `⌘0` / `⌘1` | ズームをリセット / 全体に合わせる |
| | `⌘T` | ワークブックに新規ページを追加 |
| **ツール** | `V` / `H` | 選択 / 手のひらツール |
| | `R` / `U` / `O` / `D` / `B` | 矩形 / 角丸カード / 楕円 / ひし形 / データベース |
| | `A` / `L` / `P` / `T` | 矢印 / 直線 / フリーハンド / テキスト |
| | `N` / `M` / `G` / `F` | 付箋 / マインドマップ / テーブル / フレーム |
| **マインドマップ＆テーブル** | `Tab` / `⌘↩` | 子ノード / 兄弟ノードを追加（またはテーブルのセル移動） |
| **生産性** | `⌘F` | 全文検索（`#tag`、`@role`、ピンイン対応） |
| | `⌘K` | Spotlight 風コマンドパレット |
| | `⇧⌘O` | ビジュアルギャラリー＆フォルダ |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **エクスポート** | `⇧⌘C` | 2× Retina PNG をクリップボードにコピー |
| | `⌘,` | 設定 |

</details>

---

## 謝辞とライセンス

[LINUX DO](https://linux.do/) コミュニティにて公開されています。

Noda はサードパーティ依存ゼロのピュア Swift で構築されており、以下の素晴らしいオープンソースプロジェクトから着想を得て相互運用を実現しています：

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — 手描き表現と `.excalidraw` フォーマットの双方向サポート
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 精密なアーキテクチャ作図、直角コネクタ、マルチページワークブック
- [tldraw](https://github.com/tldraw/tldraw) — 滑らかな無限キャンバス操作とローカルファーストの思想
- [Mermaid](https://github.com/mermaid-js/mermaid) — テキストから図、図からテキストへの双方向ワークフロー
- [Homebrew](https://github.com/Homebrew/brew) — 手軽な macOS インストール体験

- [Telegram コミュニティ](https://t.me/noda_mac) に参加して、作成した図やカスタム `SKILL.md` プロンプト、フィードバックを共有しましょう。
- Issue や Pull Request を歓迎します。
- [MIT License](LICENSE) の下でライセンスされています。

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Noda Telegram グループに参加" />
  </a>
  <br />
  <sub>スキャンまたはクリックして <a href="https://t.me/noda_mac">Noda Telegram グループ（t.me/noda_mac）</a> に参加</sub>
  <br /><br />
  <sub>macOS 向けに Swift で制作 · 人間と AI コーディングエージェントのために構築</sub>
</div>
