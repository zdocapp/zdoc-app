<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda アプリアイコン" />

# Noda

### Claude Code や Codex にアーキテクチャ図を描かせ、macOS 上でネイティブに仕上げる。

*Excalidraw の手描きの温かみ × Draw.io の精密な設計図 · `noda` CLI & Agent Skill 標準搭載 · ピュア Swift、Electron 不使用*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="公式サイト" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="テンプレートセンター" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="最新リリース" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="ピュア Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 公証済み" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT ライセンス" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram グループ" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#use-with-claude-code--codex">Claude Code &amp; Codex</a> ·
  <a href="#two-visual-engines">デュアルスタイル</a> ·
  <a href="#mind-maps-tables--fluid-editing">マインドマップ＆テーブル</a> ·
  <a href="#why-noda">他ツールとの比較</a> ·
  <a href="#installation">インストール</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">CLI ドキュメント</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda ネイティブ macOS ホワイトボードのデモ：手描きスタイルとエンジニアリングブループリントスタイル、アーキテクチャ図、マインドマップ、インタラクティブテーブル" width="100%" />

</div>

---

> **ターミナルチャット内の静的な ASCII アートや使い捨ての Mermaid ブロックで妥協するのは、もう終わりにしましょう。**
> **Noda** はローカルファーストの**ピュア Swift 製 macOS ホワイトボード＆作図アプリ**（Electron 不使用、サードパーティ依存ゼロ、MIT オープンソース）で、**`noda` CLI** と **Agent Skill** を同梱しています。**Claude Code**、**Codex**、**Cursor**、**OpenCode** にコードベースをスキャンさせ、本物の `.noda` ダイアグラムを作成・ピンポイント修正させましょう。その間もあなたはレイアウトをドラッグし、Sketchy ↔ エンジニアリングブループリントのスタイルを切り替え、120Hz で 2× Retina PNG/SVG をエクスポートできます。
>
> 🌐 **公式サイト**：[woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **無料テンプレート**：[テンプレートセンター](https://woodui.com/noda/en/templates/) · 📖 **CLI ガイド**：[CLI & Agent Skill ドキュメント](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Claude Code & Codex との連携

30 秒で AI コーディングエージェントがあなたのネイティブ macOS キャンバスへ直接描画できるようにセットアップできます：

### 1. Noda と `noda` CLI をインストール

```bash
brew install --cask woodti/tap/noda
```

*（DMG からインストールした場合は、`ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` で同梱 CLI を利用可能にしてください。）*

### 2. 公式プラグインまたは Agent Skill を追加

| ツール | インストールコマンド |
| :--- | :--- |
| **Claude Code**（公式プラグイン） | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. コーディングエージェントに作図を依頼

- *「このリポジトリをスキャンして、ブループリントスタイルでサービスアーキテクチャを Noda に描いて」*
- *「Noda の `Order Service` ボードを読み込んで、既存ノードを動かさずに Redis キャッシュと Kafka DLQ を追加して開いて」*
- *「`docs/rfc-auth.md` をバランス型マインドマップに変換し、2 ページ目に SLA 比較表を作成して」*
- *「PR 用に `Order Service` を 2× PNG で `./docs/architecture.png` にエクスポートして」*

### キャンバスのライブリロード + 1 ステップ `⌘Z` アンドゥ

**Noda.app** で開いているボードに対してエージェントが `noda patch` や `noda mermaid` を実行すると、キャンバスは表示位置を保ったまま**その場でホットリロード**され、アンドゥ用のスナップショットが記録されます。いつでも `⌘Z` でエージェントの編集を取り消すことも、そのまま手動でレイアウトを微調整することもできます。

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
noda schema   # Print full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## 2 つのビジュアルエンジン

同じダイアグラムを、ワンクリックで **Excalidraw 風の温かみある手描きスタイル**（ブレインストーミングや RFC に最適）と **Draw.io 風のシャープで精密なアーキテクチャスタイル**（設計書やレビューに最適）の間で切り替えられます。**厳選された 7 つのテーマ**（*Warm Paper、Pure White、Sage、Mist、Blueprint、Midnight、Adaptive*）と **5 種類の無限グリッド背景**を搭載しています。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Warm Paper 上の Noda Sketchy スタイル" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — 検討や発想を促す親しみやすい手描きの明瞭さ</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Engineering Blueprint 上の Noda Architectural スタイル" />
      <br />
      <sub><b>Architectural · Blueprint</b> — レビューにそのまま使えるシャープなベクターと直角ルーティング</sub>
    </td>
  </tr>
</table>

- **マルチページワークブック（`⌘T`）**：全体アーキテクチャ、リクエストフロー、マインドマップ、SLA テーブルを 1 つの `.noda` ドキュメントにまとめて管理できます。
- **スマートアンカーコネクタ**：各辺のポートからドラッグするだけでコネクタがスナップ。ノードを動かしても曲線・直線・90° 直角矢印が自動で再ルーティングされます。

---

## マインドマップ、テーブル、軽快な編集体験

単なる箱と矢印にとどまらず、Noda はエンジニアリングで最も使用頻度の高い 3 つのビジュアル（**アーキテクチャ図、マインドマップ、構造化テーブル**）を 1 つの無限ネイティブキャンバスに統合します。

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Noda のフローティング Liquid Glass タイポグラフィバー、インスペクタ、マルチレイアウトマインドマップ" width="100%" />
</div>

<br />

- **ネイティブ・インタラクティブマインドマップ（`M`）**：`Tab` で子ノード、`⌘↩` で兄弟ノードを追加。**バランス型 / 右展開ツリー / トップダウン組織図**の自動レイアウト切り替え、ブランチの折りたたみ（`+N` バッジ表示）、Markdown アウトラインのインポート・エクスポートに対応しています。
- **編集可能な構造化テーブル（`G`）**：セルのダブルクリックによるインライン編集、`Tab` / `⇧Tab` でのセル移動、列区切り線のドラッグ調整に対応。任意の **Markdown テーブル**をそのままキャンバスへペースト（`⌘V`）し、再び Markdown へエクスポートすることもできます。
- **Liquid Glass タイポグラフィ**：テキストボックスを直接ドラッグするか任意の図形をダブルクリックすると、macOS 26 のフローティング Liquid Glass バーが表示され、フォントサイズ・ウェイト・ファミリー・配置・カラーを即座に調整できます。

---

## ローカルギャラリー、高速検索、アプリ内 AI スタジオ

すべてのデータは `~/Documents/Noda/` 配下にポータブルでバージョン管理可能なローカル JSON ファイルとして保存され、Finder・Git・iCloud でそのまま扱えます。クラウドへのロックインはありません。

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Noda のビジュアルギャラリー、実フォルダ、インスタント検索、AI & Skills Studio、Mermaid Studio、コマンドパレット" width="100%" />
</div>

<br />

- **ビジュアルギャラリー＆実フォルダ連携（`⇧⌘O`）**：ディスク上の実際のネストされたフォルダと 1 対 1 で対応するライブサムネイルギャラリー。ピン留め、複製、フォルダによる即時フィルタリングが可能です。
- **サブミリ秒の全文検索（`⌘F`）＆ macOS Spotlight 対応**：すべてのボードとページを横断し、テキスト、`#tag`、`@role`、中国語ピンイン頭文字で高速検索。macOS CoreSpotlight への自動インデックスにも対応しています。
- **内蔵 AI & Skills Studio（`⇧⌘A`）**：**DeepSeek**、**Apple Intelligence**、任意の **OpenAI 互換エンドポイント**、ローカルの **Ollama** を使い、重ね掛け可能な `SKILL.md` プロンプトに沿ってアプリ内でダイアグラム・マインドマップ・テーブル・部分パッチを生成できます。
- **オープンフォーマットでロックインなし**：双方向の **Mermaid Studio（`⇧⌘M`）**、ネイティブな `.excalidraw` インポート・エクスポート、ベクター **SVG**、**2× Retina PNG**（`⇧⌘C` でクリップボードへ直接コピー）をサポートします。
- **8 つのネイティブ UI 言語**：English、简体中文、繁體中文、日本語、한국어、Deutsch、Español、Français。

---

## Noda が選ばれる理由

| 機能 | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ 標準搭載 + ライブリロード | ❌ | ❌ | 手動 JSON | ❌ |
| **ピュア Swift ネイティブ macOS（Electron 不使用）** | ✅ ピュア Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ ネイティブ |
| **Sketchy ↔ Architectural ワンクリック切替** | ✅ デュアルエンジン | Sketchy のみ | Architectural のみ | ノートカード | ❌ |
| **ネイティブ・マルチレイアウトマインドマップ＆テーブル** | ✅ ファーストクラス対応 | ❌ | 一部対応 | Markdown カード | ❌ |
| **実ローカルフォルダ + ビジュアルギャラリー** | ✅ ローカルファースト | 手動ファイル管理 | 手動ファイル管理 | ✅ ローカル Vault | iCloud のみ |
| **Mermaid & `.excalidraw` 双方向変換** | ✅ 双方向対応 | インポートのみ | 一部対応 | プラグイン経由 | ❌ |
| **オープンソース＆永久無料** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | クローズドソース | クローズドソース |

> 完全な比較ガイドを読む：[2026 年 macOS ホワイトボード比較（Miro & Canva を含む）](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## インストール

> **動作要件**：macOS 26.0+ · Apple Silicon（M シリーズ）· Apple Developer ID で署名・公証済み

### 方法 1：Homebrew（推奨 — `Noda.app` と `noda` CLI を同時インストール）

```bash
brew install --cask woodti/tap/noda
```

### 方法 2：署名・公証済み DMG

[GitHub Releases](https://github.com/woodti/noda/releases/latest) または [woodui.com/noda/en/download](https://woodui.com/noda/en/download/) から `Noda-x.y.z-arm64.dmg` をダウンロードしてください。**Noda.app** を **アプリケーション** にドラッグします。CLI を `$PATH` に追加するには：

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

---

## FAQ とキーボードショートカット

<details>
<summary><b>よくある質問</b></summary>

- **Noda や `noda` CLI を Claude Code / Codex で使うのに API キーは必要ですか？**
  いいえ。すべてのキャンバス機能とすべての `noda` CLI コマンドは 100% ローカル・オフラインで動作します。コーディングエージェントは追加の API キーなしで `noda` を直接呼び出します。アプリ内 AI（`⇧⌘A`）はオプションで、DeepSeek、Apple Intelligence、OpenAI 互換エンドポイント、ローカル Ollama に対応しています。
- **Windows や Linux を使うチームメンバーとボードを共有するには？**
  アプリから、または `noda export` で標準の `.excalidraw`、SVG、2× PNG、Mermaid にエクスポートしてください。
- **Noda はリアルタイムのマルチプレイヤーに対応していますか？**
  現在は未対応です。Noda はローカルファーストの個人作業と Git ベースのワークフロー向けに構築されています。ブラウザでのライブ共同編集が最優先なら、Noda を Excalidraw web（`.excalidraw` エクスポート経由）や Miro と組み合わせてください。

</details>

<details>
<summary><b>キーボードショートカット一覧</b></summary>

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

Issue や Pull Request を歓迎します。[MIT License](LICENSE) の下でライセンスされています。

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Noda Telegram グループに参加" />
  </a>
  <br />
  <sub>スキャンまたはクリックして <a href="https://t.me/noda_mac">Noda Telegram グループ（t.me/noda_mac）</a> に参加</sub>
  <br /><br />
  <sub>macOS 向けに Swift で制作 · 人間と AI コーディングエージェントのために構築</sub>
</div>