<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

OpenHands Software Agent SDK は、**コードを扱うエージェントを構築する**ための Python、TypeScript、および REST API を提供します。

OpenHands Software Agent SDK は以下の用途に使用できます：
* リポジトリの README 作成などの単発タスク
* 依存関係の更新などの定常的なメンテナンスタスク
* リファクタリングや書き換えなど、複数のエージェントが関わる大規模なタスク

重要な点として、エージェントはローカルマシンをワークスペースとして使用することも、Agent Server を用いて（Docker や Kubernetes などの）一時的なワークスペース内で実行することもできます。

さらに、この SDK を使って新しい開発者体験を構築することも可能です。これは [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) および [OpenHands Cloud](https://github.com/OpenHands/OpenHands) の基盤エンジンでもあります。

まずはいくつかの [サンプル](https://docs.openhands.dev/sdk/guides/hello-world) から始めるか、[ドキュメント](https://docs.openhands.dev/sdk) をご覧ください。

## クイックスタート

SDK を使った構築は次のように行います：

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

インストール手順と詳細なセットアップについては、[スタートガイド](https://docs.openhands.dev/sdk/getting-started) を参照してください。
このリポジトリからローカル開発を行う場合は、`make build` を実行してワークスペースの依存関係と pre-commit フックをインストールしてください。

## リポジトリの境界

このリポジトリは、正規の Python SDK と Agent Server の実装、およびブラウザ互換の [TypeScript クライアント](clients/typescript/) を所有しています。エージェント、ツール、会話、ワークスペース、イベント、REST/WebSocket API、およびその API への型付きクライアントアクセスを管理します。[`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) はこの TypeScript クライアントを Agent Canvas として利用し、[`OpenHands/automation`](https://github.com/OpenHands/automation) はスケジューリング、Webhook、実行履歴、ディスパッチを管理します。SDK/Agent Server は automation によってディスパッチされた会話を実行します。

通常のフローは SDK/Agent Server → OpenAPI コントラクト → `clients/typescript` → Agent Canvas です。バックエンドの動作とエンドポイントは Python SDK または Agent Server パッケージに属し、ブラウザ互換クライアントアクセスは `clients/typescript` に、UI は Agent Canvas に、自動化のライフサイクル動作は `automation` に属します。

## ドキュメント

詳細なドキュメント、チュートリアル、API リファレンスについては以下をご覧ください：

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

ドキュメントの内容：
- [スタートガイド](https://docs.openhands.dev/sdk/getting-started) - インストールとセットアップ
- [アーキテクチャとコアコンセプト](https://docs.openhands.dev/sdk/arch/overview) - エージェント、ツール、ワークスペースなど
- [ガイド](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World、カスタムツール、MCP、スキルなど
- [Agent Server API リファレンス](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - リモートエージェントサーバーの REST API リファレンス

## サンプル

`examples/` ディレクトリには包括的な使用例が含まれています：

- **スタンドアロン SDK** (`examples/01_standalone_sdk/`) - 基本的なエージェントの使用方法、カスタムツール、コアワークフロー
- **リモート Agent Server** (`examples/02_remote_agent_server/`) - クライアント・サーバーアーキテクチャと WebSocket 接続
- **GitHub ワークフロー** (`examples/03_github_workflows/`) - CI/CD 統合と自動化ワークフロー
- **スキルとプラグイン** (`examples/05_skills_and_plugins/`) - AgentSkills、プラグイン、マーケットプレイスのサンプル

## モダンなパッケージツール向けスキル

`AgentContext(load_public_skills=True)` でパブリックスキルを有効にすると、デフォルトの `OpenHands/extensions` マーケットプレイスには、例えば `uv` や `deno` のスキルが含まれます。
エージェントは、`uv.lock`、`deno.json`、`deno.jsonc`、`deno.lock` などのマーカーを使用するリポジトリに対して、最新のパッケージ管理ガイダンスを自動的に取得できます。

パブリックスキルの読み込みを有効にする最小限の例については、`examples/01_standalone_sdk/03_activate_skill.py` を参照してください。

## コントリビューション

開発環境のセットアップ、テスト、コントリビューションのガイドラインについては、[DEVELOPMENT.md](DEVELOPMENT.md) を参照してください。

## コミュニティ

- [Slack に参加](https://openhands.dev/joinslack) - OpenHands コミュニティとつながる
- [GitHub リポジトリ](https://github.com/OpenHands/software-agent-sdk) - ソースコードと Issue
- [ドキュメント](https://docs.openhands.dev/sdk) - 完全なドキュメント

## 引用

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### コントリビューターの皆様に感謝します

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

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
