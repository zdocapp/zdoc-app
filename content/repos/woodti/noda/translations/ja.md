<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda アプリアイコン" />

# Noda

### ピュア Swift・依存ゼロ・Electron レス・ローカルファーストの軽量 macOS ネイティブ無限ホワイトボード（AI Agent 対応）

*Excalidraw の手描き感 × Draw.io の設計精度 · 約 5 MB の軽量設計 · `noda` CLI &amp; Claude Code / Codex Skill 内蔵*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="公式サイト" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="テンプレートセンター" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="最新リリース" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="ピュア Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 公証済み" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT ライセンス" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram グループ" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="WeChat グループ" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">デュアルスタイルエンジン</a> ·
  <a href="#丝滑创作思维导图表格与排版">マインドマップと表</a> ·
  <a href="#为什么选择诺达画板">比較</a> ·
  <a href="#安装与使用">インストール</a> ·
  <a href="#community">WeChat / TG コミュニティ</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">CLI ドキュメント</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 実機デモ：デュアルスタイル切替、ブループリント、マインドマップ、インタラクティブテーブル" width="100%" />

</div>

---

> **ピュア Swift・外部依存ゼロ・Electron レス・ローカルファーストの軽量 macOS ネイティブ無限ホワイトボード＆アーキテクチャ作図ツール（MIT ライセンス・永久無料オープンソース）。**
> **Excalidraw の手描き質感**と **Draw.io の精緻なアーキテクチャ表現**を融合し、マルチレイアウトのマインドマップ、編集可能なテーブル、ローカルフォルダギャラリー、ミリ秒単位のピンイン検索を搭載しています。さらに **AI Agent** をネイティブサポートしており、内蔵の `noda` CLI と Agent Skill により **Claude Code**、**Codex**、**Cursor**、**OpenCode** から直接作図・部分パッチ更新・リアルタイムホットリロードが可能です（アプリ内から DeepSeek / Ollama / Apple Intelligence への接続にも対応）。
>
> 🌐 **公式サイト**：[woodui.com/noda](https://woodui.com/noda/) · 🧩 **無料テンプレート**：[10 種のオープンソーステンプレート](https://woodui.com/noda/templates/) · 📖 **CLI ドキュメント**：[CLI &amp; Agent Skill ガイド](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Claude Code・Codex との連携

30 秒で AI コーディングアシスタントから Noda への作図・修正・書き出しを実行できます。

### 1. Noda と `noda` CLI をインストール

```bash
brew install --cask woodti/tap/noda
```

*（DMG から手動インストールした場合は、`ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` を実行して内蔵 CLI を PATH に追加してください。）*

### 2. 公式プラグインまたは Agent Skill をインストール

| ツール | インストールコマンド |
| :--- | :--- |
| **Claude Code**（公式プラグイン） | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. チャットから直接 AI に作図を依頼

- 「このリポジトリのサービス呼び出しフローを読み取り、ブループリントスタイルで Noda にシステムアーキテクチャ図を描いて開いて」
- 「Noda の『注文サービスアーキテクチャ』ボードを読み込み、既存レイアウトを崩さずに Redis キャッシュと Kafka デッドレターキューを追加して」
- 「`docs/rfc-auth.md` を 1 ページ目のマインドマップと 2 ページ目の SLA 比較表にまとめて」
- 「このアーキテクチャ図を 2× 高解像度 PNG として `./docs/architecture.png` に書き出して PR に載せて」

### リアルタイムホットリロード + 単一ステップ `⌘Z` 取り消し

**Noda.app** で開いているボードを Claude Code / Codex が `noda patch` で更新すると、表示位置を維持したままキャンバスが**自動でホットリロード**され、Undo スナップショットが 1 ステップ積まれます。気に入らなければ `⌘Z` ですぐ元に戻せ、問題なければそのまま手動で微調整できます。

<details>
<summary><b><code>noda</code> CLI のよく使うコマンドを展開表示</b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## デュアルスタイル＆テーマスタジオ

同じ図をブレインストーミングにも技術レビュー資料にもそのまま活用できます。画面下部から **Excalidraw 風の手描きスタイル**と **Draw.io 風の精緻なアーキテクチャスタイル**をワンクリックで切り替えられ、**7 種の厳選キャンバステーマ**（ウォームペーパー、ピュアホワイト、アイケアミント、スカイブルー、ブループリント、ディープスペースダーク、システムに合わせる）と **5 種の無限背景パターン**（ドット、方眼グリッド、30° アイソメトリックグリッド、罫線、無地）に対応します。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw 手描きスタイル + ウォームペーパードット" />
      <br />
      <sub><b>手描きスタイル · ウォームペーパー</b> — 温かみのあるタッチでアイデアを軽やかに表現</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io アーキテクチャスタイル + ブループリントテーマ" />
      <br />
      <sub><b>アーキテクチャ · ブループリント</b> — シャープなベクターと直交ルーティングでそのまま発表可能</sub>
    </td>
  </tr>
</table>

- **マルチページワークブック（`⌘T`）**：1 つのボード内で「システム構成」「マインドマップ」「リリース計画」など複数キャンバスを自由に整理できます。
- **スマートアンカー接続**：ノード端にカーソルを合わせて吸着矢印を引き出せ、ノード移動時も曲線・直線・90° 直交線を自動で再ルーティングします。

---

## 軽快な作図体験：マインドマップ・テーブル・タイポグラフィ

単なる図形と矢印にとどまらず、エンジニアやプロダクトマネージャーが最も頻繁に使う**アーキテクチャ図・マインドマップ・データテーブル**を 1 枚の無限キャンバスに統合し、キーボード主体で快適に操作できます。

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="フローティング文字書式バー、プロパティインスペクター、マインドマップ 3 種自動レイアウトのデモ" width="100%" />
</div>

<br />

- **ネイティブ対話型マインドマップ（`M`）**：`Tab` で子ノード、`⌘↩` で兄弟ノードを追加でき、**左右バランス / 右展開 / 下向き組織図**の 3 種自動レイアウトをワンクリック切替。ブランチ折りたたみ（`+N` バッジ）や Markdown アウトラインの入出力にも対応します。
- **編集可能な構造化テーブル（`G`）**：セルのダブルクリックで枠なし直接編集、`Tab` / `⇧Tab` で連続移動、縦線ドラッグで列幅調整が可能。**Markdown テーブル**を `⌘V` で貼り付けるだけで即座に対話型テーブルへ変換されます。
- **Liquid Glass フローティング書式バー**：ドラッグでテキストボックスを作成したり図形をダブルクリックして文字入力可能。選択時に macOS 26 Liquid Glass 書式バーが表示され、テキストボックスの四隅ドラッグでフォントサイズを直接拡大縮小できます。

---

## ローカルギャラリー・高速ピンイン検索・内蔵 AI スタジオ

すべてのボードは `schemaVersion` 付きのオープンな JSON として `~/Documents/Noda/` に保存され、Finder・Git・iCloud で自由に管理・バックアップできます。

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="ギャラリーフォルダ、ピンイン頭文字検索、AI &amp; Skills スタジオ、Mermaid 双方向編集、⌘K コマンドパレットのデモ" width="100%" />
</div>

<br />

- **ビジュアルギャラリー＆ローカルフォルダ（`⇧⌘O`）**：リアルタイムサムネイル付きギャラリーが実際のネストフォルダと 1:1 で連動し、ピン留め・フォルダ移動・複製に対応します。
- **ミリ秒級ピンイン検索（`⌘F`）＆システム Spotlight**：中国語フルピンイン・頭文字検索（`jg` で「架构」を即時ヒット）、`#タグ`・`@ロール` フィルタ、ボード横断全文検索に対応し、保存時に CoreSpotlight へ自動同期します。
- **アプリ内 AI &amp; Skills スタジオ（`⇧⌘A`）**：DeepSeek（手動 API キー設定または `~/.env` 読み込み）、オンデバイス Apple Intelligence、任意の OpenAI 互換エンドポイント、ローカル Ollama に対応し、8 種の内蔵およびカスタム `SKILL.md` を組み合わせられます。
- **ロックインなしのオープン形式**：双方向 **Mermaid スタジオ（`⇧⌘M`）**、ネイティブ `.excalidraw` 読み書き、ベクター **SVG**、**2× 高解像度 PNG**（`⇧⌘C` でワンクリックコピー）をサポートします。
- **8 言語ネイティブ UI**：簡体字中国語、繁体字中国語、英語、日本語、韓国語、ドイツ語、スペイン語、フランス語。

---

## Noda を選ぶ理由

| 機能 | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple フリーボード |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code &amp; Codex CLI + Agent Skill** | ✅ 内蔵 + ホットリロード | ❌ | ❌ | JSON 手動編集 | ❌ |
| **純ネイティブ macOS 性能（Electron レス）** | ✅ ピュア Swift ネイティブ | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ ネイティブ |
| **手描き ↔ アーキテクチャのワンクリック切替** | ✅ デュアルエンジン | 手描きのみ | アーキテクチャのみ | カード接続 | ❌ |
| **ネイティブマインドマップ＆対話型テーブル** | ✅ 完全ネイティブ | ❌ | 一部対応 | Markdown カード | ❌ |
| **実ローカルフォルダ + サムネイルギャラリー** | ✅ ローカルファースト | 手動管理 | 手動管理 | ✅ ローカル Vault | iCloud のみ |
| **中国語ピンイン全文検索 + Spotlight** | ✅ ボード横断ミリ秒検索 | ❌ | ❌ | Vault 内検索 | 基本検索 |
| **Mermaid &amp; Excalidraw 双方向互換** | ✅ 両方対応 | 片方向インポートのみ | 一部対応 | プラグイン必要 | ❌ |
| **オープンソース＆永久無料** | ✅ MIT オープンソース | ✅ MIT | ✅ Apache-2.0 | 無料クローズド | 無料クローズド |

> 詳細な比較ガイド：[2026 年 Mac ホワイトボード＆作図ツール比較（Miro / Canva 含む）](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## インストールと使い方

> **動作環境**：macOS 26.0+ · Apple Silicon（M シリーズチップ）· Apple Developer ID 署名・公証済み

### 方法 1：Homebrew でインストール（推奨：アプリと `noda` CLI を同時導入）

```bash
brew install --cask woodti/tap/noda
```

### 方法 2：公証済み DMG を直接ダウンロード

[公式ダウンロードページ](https://woodui.com/noda/download/)または [GitHub Releases](https://github.com/woodti/noda/releases/latest) から `Noda-x.y.z-arm64.dmg` を入手し、**Applications** へドラッグするだけで利用できます。Spotlight で `noda` または `诺达画板` と検索して起動できます。内蔵 CLI を PATH に追加するには以下を実行してください。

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

## よくある質問とショートカット

<details>
<summary><b>よくある質問（FAQ）</b></summary>

- **Claude Code / Codex から `noda` を呼び出すのに別途 AI API キーは必要ですか？**
  いいえ。`noda` CLI は完全にローカル・オフラインで動作し、コーディングエージェントから直接呼び出されるためアプリ内 API キーは不要です。アプリ内 AI スタジオ（`⇧⌘A`）は任意機能です。
- **作成した図を Windows / Linux ユーザーと共有するには？**
  アプリ内または `noda export` から標準 `.excalidraw`、ベクター SVG、2× PNG、または Mermaid コードとして書き出せます。
- **ブラウザでのリアルタイム複数人同時編集に対応していますか？**
  現在はローカルファーストおよび Git ベースのファイル共同編集に注力しています。リアルタイム同時編集が必要な場合は、`.excalidraw` を書き出して Web 版を利用するか Miro の利用をおすすめします。

</details>

<details>
<summary><b>キーボードショートカット一覧</b></summary>

| カテゴリ | ショートカット | 操作 |
| :--- | :--- | :--- |
| **キャンバス移動** | `Space + ドラッグ` / 2 本指スクロール | 無限キャンバスをパン移動 |
| | `⌘0` / `⌘1` | ズームをリセット / 全体を表示に合わせる |
| | `⌘T` | 新規キャンバスページを作成 |
| **基本ツール** | `V` / `H` | 選択ツール / 手のひら移動 |
| | `R` / `U` / `O` / `D` / `B` | 長方形 / 角丸カード / 楕円 / ひし形 / データベース |
| | `A` / `L` / `P` / `T` | 矢印コネクタ / 直線 / フリーハンド / テキストボックス |
| | `N` / `M` / `G` / `F` | 付箋 / マインドマップ / 編集可能テーブル / グループ枠 |
| **マインドマップ＆表** | `Tab` / `⌘↩` | 子ノード / 兄弟ノード追加（テーブル内ではセル移動） |
| **検索＆効率化** | `⌘F` | ミリ秒級フルスタック検索（ピンイン・`#タグ`・`@ロール` 対応） |
| | `⌘K` | Spotlight 風コマンドパレット |
| | `⇧⌘O` | ギャラリー＆フォルダ一覧を開く |
| | `⇧⌘A` / `⇧⌘M` | AI &amp; Skills スタジオ / Mermaid 双方向スタジオを開く |
| **共有＆書き出し** | `⇧⌘C` | 2× 高解像度 PNG をクリップボードにコピー |
| | `⌘,` | アプリ設定を開く |

</details>

---

## 謝辞とコミュニティ

本プロジェクトは、誠実・親切・団結・専門性を掲げる技術コミュニティ [LINUX DO](https://linux.do/) にて公開されています。

Noda は外部依存ゼロのピュア Swift でネイティブ構築されており、以下の優れたオープンソースプロジェクトから着想と支援を得ています。

- [Excalidraw](https://github.com/excalidraw/excalidraw) &amp; [Rough.js](https://github.com/rough-stuff/rough) — 手描きストローク質感と `.excalidraw` 双方向読み書き
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 精緻なアーキテクチャベクタースタイル、直交コネクタ、マルチページワークブック
- [tldraw](https://github.com/tldraw/tldraw) — 軽快な無限キャンバス操作とローカルファースト思想
- [Mermaid](https://github.com/mermaid-js/mermaid) — フローチャートとマインドマップのテキスト ↔ キャンバス双方向変換
- [Homebrew](https://github.com/Homebrew/brew) — スムーズな macOS ワンコマンド導入体験

**Noda WeChat コミュニティ**または [Telegram グループ](https://t.me/noda_mac)へぜひご参加ください。[Issue](https://github.com/woodti/noda/issues) や Pull Request も歓迎しています。本プロジェクトは [MIT License](LICENSE) のもとで公開されています。

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Noda WeChat コミュニティ参加用 QR コード" />
        <br />
        <sub><b>Noda WeChat コミュニティ</b><br />WeChat でスキャンして参加（期限切れ時は Issue でお知らせください）</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Noda Telegram グループ参加用 QR コード" />
        </a>
        <br />
        <sub><b>Telegram グループ</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Swift で macOS 向けにネイティブ開発 · AI コーディングツールと共に描く</sub>
</div>
