<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">AST ベースのセマンティックコード検索</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code は、Rust 製データ変換エンジン [CocoIndex](https://github.com/cocoindex-io/cocoindex) を基盤とした、コードベース向けの AST ベースセマンティック検索を提供します。CLI から直接使用したり、[Skill](#skill-recommended) や [MCP](#mcp-server) を通じて Claude、Codex、Cursor などのコーディングエージェントと連携したりできます。

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


役に立ったら [CocoIndex](https://github.com/cocoindex-io/cocoindex) にスターを付けてください。

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## はじめに

### インストール

[pipx](https://pipx.pypa.io/stable/installation/) を使用する場合：
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

[uv](https://docs.astral.sh/uv/getting-started/installation/) を使用する場合：
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

2 つのインストール形態があり、同名の Docker イメージバリアントに対応しています：
- `cocoindex-code[full]` — すべて同梱。`sentence-transformers` を導入するため、API キー不要でローカル埋め込みがそのまま動作します。`ccc init` の対話プロンプトではデフォルトで [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs) が選択されます。
- `cocoindex-code` (slim) — LiteLLM のみ。クラウド埋め込みプロバイダーと API キーが必要です。ローカル埋め込み用の依存関係（torch + transformers で約 1 GB）を入れたくない場合に使用します。

次に [コーディングエージェント連携](#coding-agent-integration) を設定してください。直接操作したい場合は [CLI の手動利用](#manual-cli-usage) へ進んでください。

## コーディングエージェント連携

このリポジトリは **Claude Code** と **Grok** の両方から利用される **単一のプラグインマーケットプレイス**（`.claude-plugin/marketplace.json`）です。プラグイン ID は同じ `cocoindex-code`、スキルも同じ `ccc` です。Grok は `--trust` を付けることで同梱のフックと MCP サーバーを任意で有効化できます。Claude Code ユーザーは同じマーケットプレイスをインストールし、スキルのみを使うか、必要に応じてプラグインからフックや MCP を読み込むかを選べます。

### Skill（推奨）

`ccc` スキルをインストールすると、コーディングエージェントが必要に応じて自動的にセマンティック検索を使用します：

```bash
npx skills add cocoindex-io/cocoindex-code
```

このスキルは初期化・インデックス作成・検索の手順をエージェントに教えるため、ユーザー自身が `ccc init` や `ccc index` を実行する必要はありません。エージェントは作業に合わせてインデックスを最新の状態に保ちます。

エージェントは役立つと判断したタイミングで自動的にセマンティック検索を使います。また、たとえば *「find how user sessions are managed」* のようにコードベースの検索を直接依頼したり、`/ccc` と入力してスキルを直接呼び出したりすることもできます。

[Claude Code](https://docs.anthropic.com/en/docs/claude-code) やその他のスキル対応エージェントで動作します。

#### Claude Code プラグインマーケットプレイス

Claude Code ユーザー向けに、このリポジトリは[プラグインマーケットプレイス](https://code.claude.com/docs/en/plugin-marketplaces)としても機能します。Claude Code 内から次のようにスキルをインストールできます：

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

これは同じ `ccc` スキルをバンドルしたもので、バージョン固定と `/plugin marketplace update` による更新に対応します。

フックも MCP サーバーも持たないスキルのみのプラグイン複製が、Claude のプラグインディレクトリ向けに [`plugins/cocoindex-code/`](plugins/cocoindex-code/) にあります：同じ `ccc` スキル、アイコン、短い README のみです。

本リポジトリはさらに、Grok（およびこれらのファイルを読み込む Claude Code のプラグインインストール）向けに `hooks/hooks.json` と `.mcp.json` を提供します。スキルのみの検索を使いたい Claude ユーザーは、スキルだけに頼り、同梱の `.mcp.json` を使わずに下の [MCP サーバー](#mcp-server) セクションで手動で MCP を追加できます。

#### Grok プラグイン

[Grok](https://github.com/xai-org/grok) ユーザーは Grok のプラグインシステムからインストールします。プラグインには 3 つのコンポーネントが含まれます：

| コンポーネント | 目的 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | エージェントが CLI 経由で `ccc search` / `ccc index` を実行（上記の Claude Code と同様） |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → `.cocoindex_code/settings.yml` が存在する場合に差分 `ccc index` を実行（ccc のユーザー設定を保持するディレクトリ、デフォルトでは `~` では実行されません） |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio サーバー — デフォルトで `refresh_index=true` の `search` ツール |

Grok は Claude の `enabledPlugins` やプラグインキャッシュをインポート**しません**。すでに Claude Code で cocoindex を使っている場合でも別途インストールしてください。

**フルインストール**（Skill + Hook + MCP）：

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

インストールには GitHub 短縮形（`cocoindex-io/cocoindex-code`）の使用を推奨します — 名前単体の `grok plugin install cocoindex-code` は、マーケットプレイス内に一致するプラグインがない場合失敗することがあります。

Grok がプラグインのフックと MCP サーバーを有効にするには `--trust` が必要です（スキルはプラグインを有効にすると読み込まれます）。

**Skill のみ**（Claude Code 相当 — 自動インデックスフックなし、MCP ツールなし）：

上記と同様にインストールして有効化したあと、不要なオプションコンポーネントを無効化します：

1. **Hooks** — `/hooks` を開き、`cocoindex-code` の `SessionStart` / `PostToolUse` フックを選択して `Space` で無効化します。
2. **MCP** — `/mcps` を開き、`cocoindex-code` を選択して `Space` で無効化するか、`~/.grok/config.toml` に永続設定します：

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

この場合も、エージェントは Claude Code と同じく `ccc` スキル（`ccc index` / 古い場合は `ccc search --refresh`）経由でインデックス管理を行います。

（このプラグインとは無関係な）Claude/Cursor のユーザー設定から MCP サーバーをインポートしないようにするには：

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Oh My Pi プラグイン

[Oh My Pi](https://github.com/can1357/oh-my-pi) は `.omp-plugin/marketplace.json` を優先して読み込み、なければ `.claude-plugin/marketplace.json` にフォールバックします。

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

その後、セッションを再起動してください（`/reload-plugins` では拡張機能は再読み込みされません）。`PATH` 上に `ccc` が必要です（`uv tool install --upgrade 'cocoindex-code[full]'`）。

| コンポーネント | 目的 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | エージェントが CLI 経由で `ccc search` / `ccc index` を実行 |
| **Hook** (`package.json#omp.extensions` 経由の `extensions/ccc-index.ts`) | `session_start` + 編集後の `tool_result` → `.cocoindex_code/settings.yml` が存在する場合に差分 `ccc index` を実行（ccc のユーザー設定を保持するディレクトリ、デフォルトでは `~` では実行されません） |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio サーバー |

OMP は Claude の `hooks/hooks.json` コマンドフックを実行**しません**。TypeScript 拡張機能が、Claude/Grok の SessionStart + PostToolUse ペアに相当する OMP 側の仕組みです。

Skill のみ（MCP なし・自動インデックスなし）：`npx skills add cocoindex-io/cocoindex-code` でスキルをインストールするか、シェルから `ccc search` / `ccc index` を実行してください。

#### Gemini CLI 拡張

[Gemini CLI](https://github.com/google-gemini/gemini-cli) は本リポジトリを拡張機能としてインストールします（`gemini-extension.json`）：`ccc mcp` サーバーに加え、`ccc` スキルの手順を拡張のコンテキストファイルとしてまとめた `GEMINI.md` を含みます。

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

`PATH` に `ccc` が必要です（`uv tool install --upgrade 'cocoindex-code[full]'`）。`gemini extensions update cocoindex-code` で更新できます。

#### Agent Plugins マニフェスト

リポジトリのルートには、[Agent Plugins](https://agent-plugins.org/) 形式の `plugin.json` と `mcp.json` も用意されており、Codex などこの標準を読むクライアントで利用できます：`skills/` 配下の `ccc` スキルと、[MCP サーバー](#mcp-server) セクションの Codex の行が手動で登録するものと同じ `ccc mcp` サーバーです。

### MCP サーバー

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

あるいは、`ccc mcp` を使用して MCP サーバーとして実行することもできます：

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
MCP サーバー名を入力：`cocoindex-code`
MCP サーバー種別を選択：`local`
実行コマンドを入力：`ccc mcp`

または opencode.json を使用：
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

`~/.config/kilo/kilo.jsonc`、`kilo.jsonc`、または `.kilo/kilo.jsonc` にローカル MCP サーバーを追加します：

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

上記のマーケットプレイスからのインストールを推奨します。手動のプロジェクト MCP（`.omp/mcp.json`）：

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

設定が完了すると、エージェントはセマンティック検索を使って説明からコードを探したり、不慣れなコードベースを探索したり、正確な名前が分からなくても実装箇所を特定したりできます。

> **注記：** サブコマンドなしの `cocoindex-code` コマンドも、後方互換性のため引き続き MCP サーバーとして動作します。初回実行時には環境変数から設定を自動生成します。

<details>
<summary>MCP ツールリファレンス</summary>

MCP サーバー（`ccc mcp`）として実行すると、次のツールが公開されます：

**`search`** — セマンティック類似度を用いてコードベースを検索します。

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

一致したコードチャンクを、ファイルパス、言語、コード内容、行番号、類似度スコアとともに返します。
</details>

## CLI の手動利用

CLI を直接使うこともできます — 手動制御、設定変更後のインデックス実行、ステータス確認、エージェント外での検索に便利です。

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

バックグラウンドデーモンは初回利用時に自動起動します。

> **ヒント：** `ccc init` を省略して直接 `ccc index` を実行することもできます — 新規プロジェクトをデフォルト設定で自動初期化します。グローバル設定も存在しない場合（そのマシンでの初回利用）は、対話実行時には `ccc init` と同じモデル設定ウィザードが案内されます。非対話実行（スクリプトやフック）では、引き続き最初に 1 回 `ccc init` が必要です。

> **注記：** `ccc index` は、ccc のユーザー設定ディレクトリを保持するディレクトリを自動初期化することは決してありません。デフォルトではホームディレクトリ（`~/.cocoindex_code` にグローバル設定とデーモンファイルが入ります）、または `$COCOINDEX_CODE_DIR` が `.cocoindex_code` という名前の場合はその親ディレクトリです。そこにプロジェクトを作ると配下のすべてのリポジトリを対象にしてしまうためです。エディタフックも、そのディレクトリがすでにプロジェクトであってもスキップします。古いバージョンの ccc によってホームディレクトリがプロジェクトになってしまっている場合（`~/.cocoindex_code/settings.yml` が存在する場合）は、ホームディレクトリで `ccc reset --all` を実行してください。そのプロジェクトの設定とインデックスだけが削除され、グローバル設定は保持されます。ホームディレクトリ全体を意図的にインデックス化したい場合は、そこで `ccc init` を実行してください。

### CLI リファレンス

| コマンド | 説明 |
|---------|-------------|
| `ccc init` | プロジェクトを初期化 — 設定ファイルを作成し、`.cocoindex_code/` を `.gitignore` に追加 |
| `ccc index` | インデックスを構築または更新（必要なら自動初期化）。ストリーミングで進捗を表示 |
| `ccc search <query>` | コードベース全体のセマンティック検索 |
| `ccc grep <pattern> [path]` | 例による構造的コード検索（インデックス不要） |
| `ccc status` | インデックス統計を表示（チャンク数、ファイル数、言語別内訳） |
| `ccc duplicates` | 既存インデックスから類似チャンクをグループ化 |
| `ccc mcp` | stdio モードの MCP サーバーとして実行 |
| `ccc doctor` | 診断を実行 — 設定、デーモン、モデル、ファイル一致、インデックス健全性をチェック |
| `ccc reset` | インデックスデータベースを削除。`--all` で設定も削除。`-f` で確認をスキップ |
| `ccc version` | CLI バージョンを表示 |
| `ccc daemon status` | デーモンバージョン、稼働時間、読み込み済みプロジェクトを表示 |
| `ccc daemon restart` | バックグラウンドデーモンを再起動 |
| `ccc daemon stop` | デーモンを停止 |

### 検索オプション

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

デフォルトでは、`ccc search` は現在の作業ディレクトリ（プロジェクトルートからの相対位置）に結果を絞り込みます。上書きするには `--path` を使用してください。

### リポジトリ内の類似コードを検索する

`ccc duplicates` を実行する前に `ccc index` でインデックスを構築してください。

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

このコマンドはモデルを実行したりインデックスを更新したりせず、保存済みの埋め込みを読み取ります。各グループは `--threshold`（デフォルト `0.95`）以上のスコアを持つペアで連結されます。同じグループ内の 2 つのチャンクは、互いのスコアがしきい値未満であっても第 3 のチャンクを介して連結されることがあるため、しきい値を下げると緩く関連した多数のチャンクが 1 つの大きなグループに統合される場合があります。インデクサーが隣接チャンクを重ねるため、同じファイル内で行範囲が重複するチャンク同士は一致しません。類似グループは手動レビューの候補として扱ってください。厳密比較は選択されたチャンク数に対して二乗時間を要するため、大規模なインデックスではファイルや言語のフィルターを併用してください。

### 構造検索（`ccc grep`）

`ccc grep` はテキストではなく**構造**でコードを検索します — 例示パターンを書くと（cocoindex の `code_match` 経由で）構文木にマッチするため、フォーマット・空白・中間のトークンは関係ありません。完全にローカルで動作し、インデックス・デーモン・埋め込みは不要です。

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

メタ変数には `\` シジルを使います：`\NAME` は 1 ノード、 `\(NAME*\)` は兄弟ノードの並びをキャプチャし、`\_`/`\*` は匿名でマッチします。パターンは言語ごとに照合されるため、1 回の実行でサポート対象のすべてのソースファイルをスキャンします（それ以外はスキップ）。初期化済みプロジェクト内では `ccc grep` はプロジェクトの include/exclude パターンと `.gitignore` に従います。それ以外の場合は指定パス配下のサポート対象ソースファイルをすべてスキャンします。

結果は最後にまとめてではなく、一致が見つかるたびにファイル単位でターミナルへストリーミング出力されます（ファイルは並列照合されるため完了順）。一致した各ファイルには一致行範囲が表示され、TTY 上ではパスに色が付き、行番号と一致箇所周囲の非一致コンテキストは薄く表示されて一致箇所が際立ちます。

> **注記：** `ccc grep` は cocoindex の構造的 `code_match` 機能に依存しています。リリース版 cocoindex に含まれるまでは、ローカルの cocoindex ビルドに対して実行してください。

## Docker

ホスト側に Python、`uv`、システム依存関係を一切入れずに、再現可能で依存関係のない環境を求めるチーム向けに Docker イメージを提供しています。

推奨アプローチは**永続コンテナ**です：1 度起動しておき、`docker exec` で CLI コマンドを実行したり MCP セッションを接続したりします。内部のデーモンがセッション間でウォーム状態を維持するため、埋め込みモデルの読み込みは 1 回だけで済みます。

### イメージの選択

各リリースから 2 種類のバリアントが公開されます：

| タグ | サイズ | 埋め込みバックエンド | 選び方 |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim・デフォルト) | 約 450 MB | LiteLLM（クラウド：OpenAI、Voyage、Gemini、Ollama など） | ほとんどのユーザー向け。クラウド埋め込み、軽量イメージ、高速プル。 |
| `cocoindex/cocoindex-code:full` | 約 5 GB | sentence-transformers（ローカル）+ LiteLLM | API キーなしのローカル埋め込みやオフライン対応コンテナが必要な場合。torch + transformers を含むためサイズ大。 |

このセクションの残りは `:latest` を例にしています — full バリアントを使う場合は `image:` / `docker run` コマンドで `:full` に置き換えてください。

> **`:full` バリアントを実行する Mac ユーザーへ：** macOS 上の Docker は Apple の Metal（MPS）GPU にアクセスできないため、Docker 内のローカル埋め込み推論は CPU のみとなります。高速なローカル埋め込み推論を求める場合は、代わりにネイティブインストールを使用してください：`pipx install 'cocoindex-code[full]'`。`:latest`（slim）バリアントは影響を受けません — LiteLLM はプロバイダー側でモデルを実行するため、Docker でもネイティブでも違いはありません。

### クイックスタート — `docker compose up -d`

1 行で起動 — クローン不要（bash / zsh）：

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

あるいは [`docker/docker-compose.yml`](./docker/docker-compose.yml) を取得し、その横で `docker compose up -d` を実行してください（Windows cmd / PowerShell を含むあらゆるシェルで動作します）。

デフォルトではホームディレクトリがコンテナにマウントされます（特定のコードフォルダに絞るには `COCOINDEX_HOST_WORKSPACE` を設定してください）。インデックスデータと埋め込みモデルキャッシュは Docker ボリュームに永続化され、再起動しても保持されます。`$HOME/.cocoindex_code/global_settings.yml` のグローバル設定ファイルはホスト側から閲覧・編集可能で、変更は次の `ccc` コマンドで反映されます。

> **別のイメージを選ぶ：** `COCOINDEX_CODE_IMAGE` を設定してデフォルトを上書きできます。たとえば `:full` バリアントや GHCR：
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### または：`docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (<code>PUID</code>/<code>PGID</code> 指定)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### `ccc` コマンド用シェルラッパー

以下を `~/.bashrc` / `~/.zshrc` に貼り付けると、ホスト上で `ccc` がネイティブのように動作し、現在のディレクトリから適切なプロジェクトを自動判別します：

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

あとはワークスペース配下のプロジェクトへ `cd` し、`ccc init`、`ccc index`、`ccc search ...`、`ccc status` などを実行してください。

### コーディングエージェントの接続

<details>
<summary>Claude Code</summary>

`$PWD` が対象プロジェクトを指すよう、対象プロジェクト内から MCP を登録します：

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

または `.mcp.json` 経由：

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> 注記：`-it` ではなく `-i` を使ってください。`-t` フラグは端末を割り当てるため、stdin/stdout を使った MCP の JSON メッセージ通信に干渉します。`-t` は `ccc init` のような対話的 `ccc` コマンドにのみ付けてください。
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### 古いイメージからのアップグレード

以前のイメージでは `cocoindex-db` と `cocoindex-model-cache` の 2 つのボリュームを使用していましたが、現在のイメージは単一の `cocoindex-data` ボリュームに統合しています。新しいイメージをプルする前に古いコンテナとボリュームを削除してください — インデックスは次の `ccc index` で再構築され、埋め込みモデルは初回起動時に自動再取得されます：

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### 環境変数による設定

`docker run` / compose へ `-e` で設定を渡します：

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **セキュリティ上の注意：** `$HOME` をマウントすると、コンテナにその配下すべてへの読み書きアクセス権限を与えることになります。範囲が広すぎる場合は、より狭いディレクトリをバインドマウントしてください（`COCOINDEX_HOST_WORKSPACE=/path/to/code`）。

### ローカルでのイメージビルド

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## 機能
- **セマンティックコード検索**：grep がうまく効かないときに自然言語クエリで関連コードを発見。
- **インクリメンタルインデックス**：[Rust インデックスエンジン](https://github.com/cocoindex-io/cocoindex)により変更されたファイルのみを再インデックス。
- **マルチ言語サポート**：Python、JavaScript/TypeScript、Rust、Go、Java、C/C++、C#、SQL、Shell など。
- **組み込みストレージ**：データベースのセットアップ不要。
- **埋め込みプロバイダー**：`[full]` extra による API キー不要のローカル SentenceTransformers、または LiteLLM 経由で 100 以上のクラウドプロバイダーに対応。

## 設定

埋め込みモデルの選択と設定に関する詳しいガイドは [EMBEDDINGS.md](EMBEDDINGS.md) をご覧ください。

設定は 2 つの YAML ファイルに分かれており、どちらも `ccc init` によって自動作成されます。

### ユーザー設定（`~/.cocoindex_code/global_settings.yml`）

全プロジェクトで共有されます。埋め込みモデルとデーモン用の環境変数を制御します。

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **注記：** デーモンはシェル環境を継承します。API キー（例：`OPENAI_API_KEY`）がすでに環境変数として設定されている場合、`envs` に重複記載する必要はありません。`envs` フィールドは環境に存在しない値のためだけのものです。

> **Apple Silicon メモリ安全性：** MPS SentenceTransformer 呼び出しは [CocoIndex の分離された GPU サブプロセス](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py) を使用し、モデルをロードしたまま Metal のメモリ割り当てをデーモンから分離します。下限・上限ウォーターマークは PyTorch 推奨最大ワーキングセットに対する比率で、ここではデフォルト `0.4` と `0.5` です。CocoIndex は MPS のメモリ不足エラー時にバッチサイズを段階的に小さくして再試行し、cocoindex-code は各インデックス実行後に[未使用のアロケータキャッシュを解放](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html)します。明示的な環境変数 `COCOINDEX_RUN_GPU_IN_SUBPROCESS`、`PYTORCH_MPS_LOW_WATERMARK_RATIO`、`PYTORCH_MPS_HIGH_WATERMARK_RATIO` が設定されている場合はそちらが優先されます。

> **インデックスの並行性：** 複数プロジェクトが同時にインデックス準備を行えますが、CocoIndex は単一の MPS サブプロセス経由で GPU 呼び出しを直列化します。検索が待機するのは、自身のプロジェクトで初回インデックスがまだ必要な場合だけです。

> **アイドルタイムアウト：** バックグラウンドデーモンは埋め込みモデルを RAM に保持するため、クライアント操作がない状態が `daemon.idle_timeout_minutes` 続くと終了し、次の `ccc` コマンドまたは MCP 検索時に自動再起動します。デフォルトでは、アクティブな MCP セッションが定期的なハートビートを送信し、コーディングエージェント接続中はデーモンをウォーム状態に保ちます。長時間の MCP セッション中にアイドル終了させて実際のリクエスト間でモデルを解放したい場合は、`daemon.keep_alive_with_mcp: false` を設定してください。デーモンを常時稼働させたい場合は `idle_timeout_minutes: 0` を設定します。

> **カスタム保存場所：** `COCOINDEX_CODE_DIR` を設定すると、`global_settings.yml` を `~/.cocoindex_code/` 以外の場所に配置できます — プロジェクトと同じ場所（例：同期フォルダ）にファイルを置きたい場合に便利です。

#### `indexing_params` / `query_params`

一部の埋め込みモデルでは、ドキュメント側とクエリ側で異なるモード（非対称検索）を公開しています。たとえば Cohere の v3 モデルはコーパス埋め込み時に `input_type: search_document`、ユーザークエリ埋め込み時に `input_type: search_query` を求め、いくつかの SentenceTransformers モデルは同じ目的で `prompt_name: passage` / `prompt_name: query` を使用します。これらの設定項目は `indexing_params` と `query_params` 配下に配置します：

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` は認識可能なモデル — すべての Cohere v3、Voyage、Nvidia NIM、Gemini 埋め込み（`gemini/gemini-embedding-*`、`gemini/text-embedding-*`、`gemini/embedding-*` — LiteLLM が `input_type` を Gemini の `task_type` に自動マッピング）、`nomic-ai/CodeRankEmbed`、`nomic-ai/nomic-embed-code`、`nomic-ai/nomic-embed-text-v1`/`v1.5`、`mixedbread-ai/mxbai-embed-large-v1`、および `Snowflake/snowflake-arctic-embed-*` ファミリー — についてこれらを自動設定し、選択されたデフォルト値を表示します。その他のモデルでは、`embedding:` 配下にコメントアウトされたテンプレートを残すので手動で記入できます。

OpenAI 埋め込み（`text-embedding-3-*`、`text-embedding-ada-002`）は意図的に対象外です：対称モデルであり同等のノブを持たないためです。

**受け入れられるキー：** `prompt_name`（sentence-transformers）および `input_type`（litellm）。その他のキーはデーモン起動時に明確なエラーで拒否されます。注：`dimensions` は意図的にここへ公開していません — 出力次元はインデックス時とクエリ時で同一でなければならないため、片側ごとの設定ではなくモデル全体の設定です。

**Doctor は両側をチェックします。** `ccc doctor` はモデルを `indexing_params` で 1 回、`query_params` で 1 回実行し、それぞれを独立した `Model Check (indexing)` / `Model Check (query)` 項目として報告します — そのため、片側の設定ミスがもう片側の陰に隠れることなく診断できます。

**レガシー互換警告：** 以前のバージョンからアップグレードし、`global_settings.yml` で `indexing_params` / `query_params` なしに `nomic-ai/CodeRankEmbed` または `nomic-ai/nomic-embed-code` を使用している場合、デーモンは従来の挙動（クエリ時に `prompt_name: query`）を継続適用しつつ、設定を明示するよう求める 1 回限りの警告を表示します。`query_params: {}` のような空ブロックを追加すると警告を消せます。

### プロジェクト設定（`<project>/.cocoindex_code/settings.yml`）

プロジェクト単位の設定です。インデックス対象ファイルを制御します。

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` は初期化時に `.gitignore` へ自動追加されます。

`max_file_size` を使うと、`exclude_patterns` に列挙しなくてもバンドル済みファイルや生成ファイルをインデックスから除外できます。単純なバイト数（`1048576`）またはバイナリ単位接尾辞付きのサイズ（`B`、`KB`、`MB`、`GB`、大文字小文字を区別しないため `500KB` と `500 kb` は同じ）を受け付けます。上限は境界値を含み、キーを省略するとあらゆるサイズのファイルをインデックス化します。プロジェクトのファイル一致判定を行うすべての箇所に適用されるため、`ccc grep` も同じファイルをスキップします。

`include_patterns`、`exclude_patterns`、`max_file_size`、`language_overrides` を編集したあと：

- `ccc doctor` を実行して一致するファイルをプレビューします。
- `ccc index` または `ccc search --refresh ...` を実行して既存インデックスを更新します。
- これらのファイル一致ルールの変更では、インデックス削除やデーモン再起動は不要です。
- `language_overrides` を変更した後の次の実行では、内容が変わっていないファイルも含めてすべてのファイルが再チャンク化され、再処理済みとして報告されます。テキストが変わっていないチャンクはキャッシュ済み埋め込みを保持します。

カスタム `chunkers` を追加・変更したり、チャンカーモジュールを編集したりした場合は、デーモンを再起動（`ccc daemon restart`）してから `ccc index` を実行してください。デーモンは起動時に 1 回だけチャンカーをインポートするため、再起動するまで古いチャンカーコードを実行し続けます。再起動後の最初の実行では、変更されたエントリが適用されるファイルだけでなくすべてのファイルを再チャンク化します。テキストが変わっていないチャンクはキャッシュ済み埋め込みを保持します。チャンカーは `module:` の値が変更されたか、指定しているモジュールのファイルが変更されたときに「変更あり」とみなされます。そのファイルがインポートしている別モジュールの編集は検出されません：そのような編集を行った場合は、チャンカー自身のモジュールファイルも変更してください（たとえばバージョンコメントを更新するなど）。

インデックス作成前に特定ファイル種別のチャンク分割方法を制御したい場合は `chunkers` を使用します。

`module: example_toml_chunker:toml_chunker` の意味：
- `example_toml_chunker` はローカルの Python モジュール
- `toml_chunker` はそのモジュール内の関数

実際には通常次のようになります：
- プロジェクト内に Python ファイル（例：`example_toml_chunker.py`）を作成する
- そのファイルに関数を追加する
- `settings.yml` から `module.path:function_name` で参照する

関数は次のシグネチャを使用してください：

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` はインデックス対象ファイル
- `content` はそのファイルの全文テキスト
- 言語検出を上書きしたい場合は `language_override` として `"toml"` のような文字列を返す
- 検出された言語をそのまま使いたい場合は `language_override` として `None` を返す
- インデックスに保存したいチャンクを含む `list[Chunk]` を返す

公開型については [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py) を、完全な例については [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py) を参照してください。

## 埋め込みモデル

`[full]` extra がインストールされている場合、`ccc init` はデフォルトでローカルの SentenceTransformers モデル（[Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)）を使用します — API キーは不要です。別のモデルを使うには `~/.cocoindex_code/global_settings.yml` を編集してください。

> 以下の `envs` 項目は、キーがまだシェル環境に設定されていない場合にのみ必要です — デーモンは環境を自動継承します。

<details>
<summary>Ollama（ローカル）</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Ollama サーバーが `http://localhost:11434` にない場合は `envs:` に `OLLAMA_API_BASE` を設定してください。

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>OpenAI 互換（カスタムエンドポイント）</summary>

多くのプロバイダー（vLLM、LM Studio、LocalAI、Together、Fireworks、DeepInfra など）が OpenAI 互換の埋め込み API を公開しています。`openai/` プレフィックスを使用し、`OPENAI_BASE_URL` にエンドポイントを指定してください：

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

ベース URL の末尾に `/embeddings` を付けないでください — LiteLLM が処理します。

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage（コード最適化）</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

[LiteLLM がサポートするすべてのモデル](https://docs.litellm.ai/docs/embedding/supported_embedding)が動作します。LiteLLM モデルを使う場合は `provider: litellm` を設定してください（または `provider` を省略 — `sentence-transformers` 以外のモデルでは LiteLLM がデフォルトです）。各プロバイダーが参照する環境変数（API キー、ベース URL、リージョンなど）の全一覧は LiteLLM の [Setting API Keys](https://docs.litellm.ai/docs/set_keys) を参照してください。

### ローカル SentenceTransformers モデル

`provider: sentence-transformers` を設定し、任意の [SentenceTransformers](https://www.sbert.net/) モデルを使用できます（API キー不要）。

**例 — 汎用テキストモデル：**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**GPU 最適化コード検索：**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) はデフォルトモデルよりも大幅に優れたコード検索性能を発揮します。137M パラメータで約 1 GB の VRAM を必要とし、コンテキストウィンドウは 8192 トークンです。

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**注記：** モデルを切り替える際はベクトル次元数が異なるため、コードベースの再インデックス（`ccc reset && ccc index`）が必要です。

## サポート言語

| 言語 | エイリアス | ファイル拡張子 |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### カスタムデータベース配置場所

デフォルトでは、インデックスデータベース（`cocoindex.db` と `target_sqlite.db`）は設定と同じ `<project>/.cocoindex_code/` に保存されます。Docker で実行する際、ソースコードと設定はマウントボリュームに置きつつ、パフォーマンス向上のためにデータベースはコンテナのネイティブファイルシステム上に置きたい場合があります（LMDB はマウントボリューム上ではうまく動作しません）。

パスプレフィックスでデータベース配置先をリマップするには `COCOINDEX_CODE_DB_PATH_MAPPING` を設定します：

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

このマッピングにより、`/workspace/myrepo` のプロジェクトは `/workspace/myrepo/.cocoindex_code/` ではなく `/db-files/myrepo/` にデータベースを保存します。設定ファイルは元の場所に残ります。

複数のマッピングはカンマ区切りで指定し、順番に解決されます（最初の一致が優先）：

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

ソースとターゲットはどちらも絶対パスである必要があります。一致するマッピングがない場合はデフォルトの場所が使われます。

## トラブルシューティング

`ccc doctor` を実行して、設定、デーモン健全性、埋め込みモデル、ファイル一致、インデックス状態を確認してください。

### `sqlite3.Connection object has no attribute enable_load_extension`

一部の Python インストール（macOS にプリインストールされているものなど）には、拡張機能が有効になっていない SQLite ライブラリが同梱されています。

**macOS での修正方法：** [Homebrew](https://brew.sh/) 経由で Python をインストールします：

```bash
brew install python3
```

その後、cocoindex-code を再インストールします（インストール手順は [はじめに](#get-started) を参照）：

pipx を使用：
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

uv を使用（インストールまたはアップグレード）：
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

インデックスは、デーモン起動時に最大サイズが固定される LMDB データベースに保存されます。デフォルト上限は **4 GiB** であり、数万ファイル規模のコードベースでは、特に `nomic-ai/CodeRankEmbed` のような高次元埋め込みモデルを使う場合に使い切ってしまうことがあります。

`COCOINDEX_LMDB_MAP_SIZE` 環境変数（**バイト**単位の値）で上限を引き上げてください。LMDB はデータが書き込まれるにつれてのみファイルを拡張するため、高い上限を設定してもディスクを事前確保しません — 余裕を持って大きめに設定して問題ありません：

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

あるいは、シェル環境に設定することもできます（デーモンが継承します）：

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

マップサイズはデーモン起動時に読み込まれるため、再起動して変更を反映させてから再インデックスしてください：

```bash
ccc daemon restart
ccc index
```

> この手動手順は一時的なものです。[cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) がマージされれば、必要時にマップサイズが自動拡張されるようになり、`COCOINDEX_LMDB_MAP_SIZE` は不要になります。

## レガシー：環境変数

以前 `cocoindex-code` を環境変数で設定していた場合でも、`cocoindex-code` MCP コマンドは引き続きそれらを読み取り、初回実行時に YAML 設定へ自動移行します。新規セットアップでは YAML 設定への切り替えを推奨します。

| 環境変数 | YAML 相当項目 |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `global_settings.yml` の `embedding.model` |
| `COCOINDEX_CODE_DEVICE` | `global_settings.yml` の `embedding.device` |
| `COCOINDEX_CODE_ROOT_PATH` | 代わりにプロジェクトルートで `ccc init` を実行してください |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | プロジェクト `settings.yml` の `exclude_patterns` |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | プロジェクト `settings.yml` の `include_patterns` + `language_overrides` |

## テレメトリ

`cocoindex-code` は、全体としてツールがどのように利用されているかを把握し、改善の優先順位付けを行うために、CocoIndex 経由で匿名の利用状況テレメトリを送信します。イベントは `application: cocoindex-code` として識別されます。

ソースコード、ファイルパス、クエリ、検索結果、埋め込み、設定、その他コードベースや環境の内容は**一切収集しません**。

オプトアウトするには次を設定します：

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## 大規模コードベース / エンタープライズ
大規模または複数のリポジトリをインデックスするチームは、開発者間で [CocoIndex](https://github.com/cocoindex-io/cocoindex) のインデックスを共有できます。Enterprise 機能にはブランチ間の重複排除が含まれます。

> インデックス作成が `MDB_MAP_FULL` で失敗する場合は、LMDB マップサイズを引き上げてください。トラブルシューティングの [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) を参照してください。

リモートセットアップに関するサポートは linghua@cocoindex.io までメールでお問い合わせください。

## コントリビューション

コントリビューションを歓迎します。このプロジェクトは開発に [uv](https://docs.astral.sh/uv/getting-started/installation/) を使用しています。CI はすべての PR に対して lint、フォーマット、型、テストをチェックします。PR を開く前にローカルで同じチェックを実行してください；pre-commit チェックの失敗は、新規 PR で CI が赤くなる最も一般的な原因です。

### 1. 開発用依存関係のインストール

[uv](https://docs.astral.sh/uv/getting-started/installation/) をインストールした後、プロジェクトを同期します。これにより、高速な pre-commit ランナーである [prek](https://github.com/j178/prek)、さらに Ruff、mypy、pytest などチェックに必要なすべてがインストールされます：

```bash
uv sync
```

### 2. PR 前にすべてのチェックを実行

全ファイルに対して完全なフックスイートを実行します — これがまさに CI で実行される内容です：

```bash
uv run prek run --all-files
```

末尾空白・ファイル末尾の修正、Ruff の lint（`--fix`）とフォーマット、`uv.lock` の検証、mypy 型チェック、pytest スイートを実行します。報告された問題はすべて修正し（Ruff がほとんどの lint/フォーマット問題を自動修正します）、パスするまで再実行してからプッシュしてください。

### 3. （任意）コミットごとに自動実行する

`git commit` のたびに同じチェックが走るようにするには、git フックを 1 回だけインストールします：

```bash
uv run prek install
```

詳細は[コントリビューションガイド](https://cocoindex.io/docs/contributing/guide)をご覧ください。

## ライセンス

Apache-2.0
