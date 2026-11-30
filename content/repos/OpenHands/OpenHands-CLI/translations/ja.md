<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(Powered by <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a>)</h4>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/openhands/usage/cli/installation"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a> 
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=zh">中文</a>
</div>
</br>
<hr>

ターミナル、お気に入りの IDE、CI パイプライン、ローカルブラウザ、または安全な OpenHands Cloud サンドボックス内で OpenHands エージェントを実行できます。

## プロジェクトステータス

> ⚠️ **このプロジェクトは現在アクティブにメンテナンスされていません。**

完全にオープンソースでカスタマイズ可能なローカル AI コーディングエージェント体験には、[Agent Canvas](https://github.com/OpenHands/OpenHands) の利用を推奨します。始めるには [Agent Canvas インストールガイド](https://docs.openhands.dev/openhands/usage/agent-canvas/overview) をご覧ください。


## インストール

### uv を使用（推奨）

Python 3.12+ および [uv](https://docs.astral.sh/uv/) 0.11.6 以降が必要です。

```bash
uv tool install openhands --python 3.12
```

### 実行可能バイナリ

インストールスクリプトでスタンドアロンバイナリをインストールします：

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## 使い方

### クイックスタート
CLI を初めて実行すると、LLM 設定の構成を案内します：

```bash
openhands
```


### 設定

OpenHands CLI は `~/.openhands/` 配下に設定を保存します（初回実行時に作成されます）：

- `agent_settings.json`: 永続化されたエージェント設定（コンデンサー設定を含む）
- `cli_config.json`: CLI/TUI の環境設定（例：critic の有効化）
- `mcp.json`: MCP サーバー設定

デフォルトでは `LLM_API_KEY`、`LLM_MODEL`、`LLM_BASE_URL` などの環境変数は無視されます。適用するには `--override-with-envs` を渡してください（永続化されません）。

### 実行モード

| モード | コマンド | 最適な用途 |
| --- | --- | --- |
| [Terminal (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | 対話型開発 |
| [IDE 連携](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDE（Toad、Zed、VSCode、JetBrains など） |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI、スクリプト、自動化 |
| [Web インターフェース](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | ブラウザベースの TUI |
| [GUI サーバー](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [フル Web GUI](https://github.com/OpenHands/OpenHands)|

## 主な機能

### [MCP サーバー](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) サーバーで OpenHands の機能を拡張します：

```bash
# List configured servers
openhands mcp list

# Add a server
openhands mcp add tavily --transport stdio \
  npx -- -y mcp-remote "https://mcp.tavily.com/mcp/?tavilyApiKey=<your-api-key>"

# Enable/disable servers
openhands mcp enable <server-name>
openhands mcp disable <server-name>
```

### [確認モード](https://docs.openhands.dev/openhands/usage/cli/command-reference)

エージェントがアクションを処理する方法を制御します：

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [クラウド会話](https://docs.openhands.dev/openhands/usage/cli/cloud)

OpenHands Cloud 上でタスクを実行します。まず OpenHands Cloud で認証して設定を取得してください：

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Headless モード](https://docs.openhands.dev/openhands/usage/cli/headless)

CI/CD パイプラインや自動化のために、対話型 UI なしで OpenHands を実行します：

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### 会話の再開

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## ドキュメント

完全なドキュメントは https://docs.openhands.dev/openhands/usage/cli をご覧ください。

## ライセンス

MIT License - 詳細は [LICENSE](LICENSE) を参照してください。

<hr>

### コントリビューターの皆様に感謝します

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### 以下の企業のエンジニアに信頼されています

<div align="center">
  
  <br/><br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
    <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
    <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
    <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
    <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
    <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
    <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
    <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
    <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
    <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
    <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
  </picture>
</div>
