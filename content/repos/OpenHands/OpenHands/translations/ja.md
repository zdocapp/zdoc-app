<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>コーディングエージェントと自動化のためのセルフホスト型開発者コントロールセンター。</strong>
  </p>
  <p align="center">
    OpenHands、Claude Code、Codex、Gemini、Pi、OpenCode、または任意の ACP 互換エージェントをローカル、リモート、クラウドのバックエンドで実行できます。
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">クイックスタート</a> |
  <a href="./docs/README.md">ドキュメント</a> |
  <a href="./docs/SELF_HOSTING.md">セルフホスト</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">ACP エージェント</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">自動化</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Agent Canvas 自動化プレビュー" width="100%">
</p>
<hr>

OpenHands Agent Canvas は、コーディングエージェントをセルフホスト型の常時稼働エンジニアリングチームへと変えます。会話の開始や日常業務の自動化（Slack へのレポート公開や GitHub Issue の自動タスク分解など）を行う開発者向けコントロールセンターです。

デフォルトではローカルマシン上で動作しますが、Docker コンテナ内、VM 上、あるいは社内インフラ上のエージェントなど、複数の「エージェントバックエンド」に接続できます。必要に応じて OpenHands Cloud や OpenHands Enterprise のインフラでエージェントを実行することも可能です。

Agent Canvas はオープンソースの OpenHands エージェントを標準で実行でき、Claude Code、Codex、Gemini CLI、Pi、OpenCode といったサードパーティ製エージェントも利用できます。

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**思い通りにセルフホスト**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)               | ローカル、Docker、VM など、Agent Server バックエンドが動作するあらゆる環境でエージェントを実行                                           |
| [**バックエンドを自由に切り替え**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)                 | 集中を途切れさせることなく、ローカル・リモート・クラウドのエージェントを切り替え                                                         |
| [**自動化を作成**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)                     | Slack、GitHub、Linear などと連携する自動化・ワークフローを構築し、スケジュール実行や Webhook トリガーに対応                            |
| [**普段のツールと連携**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)               | Slack、GitHub、Notion などの外部サービスと自動化を接続してワークフローを効率化                                                           |
| [**任意のモデルを利用**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)              | あらゆる LLM に対応                                                                                                                      |
| [**任意のエージェントに対応**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                   | OpenHands、Claude Code、Codex、Gemini、Pi、OpenCode、その他 Agent-Client Protocol（ACP）対応エージェントで利用可能。                     |

ご質問やフィードバックがある場合は、GitHub Issue を作成するか、[Slack の #proj-agent-canvas チャンネル](https://openhands.dev/joinslack)にご参加ください。

## クイックスタート

OpenHands はノート PC、Mac Mini などの専用マシン、クラウドサーバーなど、あらゆる環境にインストールしてエージェントを実行できます。

OpenHands の力を最も発揮できるのはクラウドサーバー上での運用です。ノート PC を閉じていてもエージェントが稼働し続け、Slack、GitHub、Datadog などの外部サービスからトリガーしやすくなります。セキュリティ強化を含む詳細は [SELF_HOSTING.md](docs/SELF_HOSTING.md) を参照してください。

特に、_複数の異なる環境_でバックエンドを稼働させ、同じ Agent Canvas フロントエンドから切り替えて使える点が特長です。たとえば、コードレビューや依存関係更新用の Agent Server をチームで共有しつつ、個人用エージェントを自分のノート PC で実行できます。

### オプション 1：サンドボックスなし

> [!WARNING]
> この方法ではインストール先のマシン上で agent-server を直接実行するため、エージェントはファイルシステム全体へアクセスできます。

**前提条件**：[Node.js](https://nodejs.org/) 24 以上、`uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

`agent-canvas` コマンドはデフォルトでローカルスタック全体を起動します。コンポーネントを分けて起動したい場合は以下のように分割できます：

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

起動サマリーに `Main UI: http://localhost:8000/` と表示されたら、[http://localhost:8000](http://localhost:8000) を開きます。

### オプション 2：Docker サンドボックスを使用

macOS/Windows では Docker Desktop、Linux では Docker Engine または Docker Desktop をインストールします。
Windows ユーザーは [PowerShell クイックスタート](./README.windows.md)を参照してください。

以下の手順は macOS および Linux 向けです。名前付き Docker ボリュームに設定・シークレット・会話履歴を保存し、プロジェクトは `/projects` にマウントします。

**1. ワークスペースの準備**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

**Linux Docker Engine** では、コンテナ内の uid 10001 がワークスペースおよび既存ファイルを読み書きできる必要があります。環境に応じた所有権または ACL でアクセス権を付与してください。すべてのローカルユーザーと共有して問題ない専用ワークスペースであれば、以下の方法も利用できます：

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

これらのコマンドはホスト上のすべてのユーザーにワークスペースへのアクセス権を与えます。`~/.openhands` や機密データとは分けて管理してください。macOS/Windows の Docker Desktop はバインドマウント権限を自動処理するため、通常これらのコマンドは不要です。

**2. Agent Canvas の起動**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

[http://localhost:8000/canvas](http://localhost:8000/canvas) を開きます。コンテナ削除後も状態を保持するには `openhands-state` を再利用してください。新しいボリュームには既存の `~/.openhands` データは含まれません。確認やバックアップには `docker volume inspect openhands-state` を使用します。

<details>
<summary>Linux の権限トラブルシューティングと既存状態の利用</summary>

起動時に `Permission denied` が表示された場合は、エラーに記載されたパスへのアクセス権を確認してください。SELinux ホストでは、バインドマウントに `:z` または `:Z` ラベルが必要か確認してください。名前付きボリュームの代わりに既存の `~/.openhands` 状態をバインドマウントする場合、uid 10001 にそのディレクトリ、既存の鍵ファイル、自動化データベースへのアクセス権が必要です。鍵を非公開に保ったまま所有権または ACL で権限を付与してください。状態ディレクトリを全ユーザー書き込み可能にすると、他のローカルユーザーがセッションキーを置き換えられるため、再帰的な全ユーザー書き込み権限は設定しないでください。

コンテナのデフォルトユーザーは変更しないでください。上書きするとブラウザ設定ディレクトリにアクセスできなくなる場合があります。ユーザーを変更する場合は、書き込み可能な `XDG_CONFIG_HOME` を設定し、状態およびワークスペースのマウントにアクセスできることを確認してください。

</details>

> [!NOTE]
> エントリポイントは、Agent Server が `/alive` チェックに約 30 秒間応答しない場合に終了コード 1 でコンテナを停止します。これにより、すべてのリクエストに 502 を返し続ける状態を防ぎ、クラッシュやハングを明確に検知できます。
> 自動復旧には再起動ポリシーが必要です。`--rm` の代わりに `--restart unless-stopped` を使用するか、Docker Compose で `restart: unless-stopped` を指定してください。

エージェントは `PROJECTS_PATH` 配下のすべてのプロジェクトにアクセスできます。

コンテナログに `All services started` と表示されたら OpenHands の準備完了です。[http://localhost:8000/canvas](http://localhost:8000/canvas) を開いてください。

### オプション 3：複数の Docker サンドボックスを使用

新しい会話ごとに専用の Docker コンテナを立ち上げ、それぞれ独立した Agent Server とツールを実行します。複数のエージェントを並行稼働させる際に便利です。Canvas と外側の Agent Server はホスト上で動作し、会話リクエストを各コンテナへルーティングします。

**前提条件**：Node.js 24 以上、`uv`、および起動中の Docker Desktop（macOS）または Docker Engine/Desktop（Linux）。Canvas を起動するユーザーが `docker` コマンドを実行できる必要があります。

**macOS / Linux：**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

[http://localhost:8000](http://localhost:8000) を開いて新しい会話を開始します。既存のローカル会話は変換されません。各コンテナはその会話のワークスペースと永続状態をマウントするため、ワークスペースファイルと会話履歴はコンテナ入れ替え後も保持されます。同じホストワークスペースを使う会話同士はファイルが共有されるため、編集の競合を避けるには別ディレクトリまたは worktree を選択してください。

この設定は会話の実行を分離するものであり、Canvas 全体や自動化サービスをサンドボックス内へ移すものではありません。Windows の場合は [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2) を参照してください。

### オプション 4：ソースから実行

> [!WARNING]
> この方法ではインストール先のマシン上で agent-server を直接実行するため、エージェントはファイルシステム全体へアクセスできます。

**前提条件**：[Node.js](https://nodejs.org/) 24 以上、npm 11.12.1（リポジトリ固定バージョン）、`uv`（`uvx` 経由で agent server を起動するため）

依存関係を解決する前に `npm --version` を確認してください。7 日間のリリース経過フィルター（`npm install --min-release-age=7`）には npm >=11.10 が必要で、それ以前のバージョンでは適用されません。コミット済みのロックファイルを再現するには `npm ci` を使用してください。この npm 要件はコントリビューターの依存関係解決向けであり、公開済み Canvas パッケージのインストールには不要です。

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

起動サマリーに `Main UI: http://localhost:8000/` と表示されたら、[http://localhost:8000](http://localhost:8000) を開きます。

---

### 次のステップ

1. [初回セットアップガイド](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup)に従い、エージェントの選択、バックエンドの確認、LLM の設定を行って作業を始めましょう。
2. 必要に応じて、[追加の LLM プロファイルを設定](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)したり、リモートの Agent Server や OpenHands Cloud などの[別バックエンドを追加](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)できます。

ローカルリスナー（`npx` / `npm run dev`）は、自動注入されるセッションキーがネットワーク上の他マシンから参照されないよう、**ループバックのみ**（`127.0.0.1`）にバインドします。全インターフェースで待ち受けるには `--host 0.0.0.0` を渡す（または `OH_BIND_HOST` を設定する）必要がありますが、その場合セッションキーは自動注入**されず**、UI は `--public` と同じ API キー入力画面を表示します。ループバックリスナーはループバックの `Host` と `Origin` 名のみに応答します（DNS リバインディング対策）。ngrok や公開ホスト名を転送するリバースプロキシ経由でアクセスする場合は、`OH_ALLOWED_HOSTS` にホスト名をカンマ区切りで指定してください（例：`OH_ALLOWED_HOSTS=abc.ngrok.app`）。

Docker はポート公開のためにコンテナ内の全インターフェースで待ち受けますが、デフォルトでは HTML にセッションキーを注入しません。上記のクイックスタートでは、ホスト側ポートを `127.0.0.1` のみに公開したうえで明示的に注入を有効化しています。LAN や公開インターフェースに Docker を公開する場合は `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` を外し、UI から API キーを入力してください。`LOCAL_BACKEND_API_KEY` に強力な値を設定するか、`docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'` で生成された値を確認します。インターネットに公開する構成では [セルフホストガイド](./docs/SELF_HOSTING.md)に従ってください。

# アーキテクチャ

Agent Canvas は、1 台のマシン上で複数エージェントを実行するための REST API である [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server) を基盤としています。各 Agent Server は単一のホスト/ポートで動作し、Agent Canvas は複数の Agent Server に接続して簡単に切り替えられます。

Agent Server はどこでも実行できます：

- 自分のノート PC 上で直接実行（要注意！）
- Mac Mini などの専用マシン上
- クラウド上の仮想マシン上
- OpenHands Cloud 内（商用サービス）

Agent Server は多くの場合 [Automation Server](https://github.com/OpenHands/automation) と組み合わせて使われ、スケジュールやイベント駆動でエージェントを実行できます。

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### リポジトリの責務境界

Agent Canvas は複数リポジトリで構成される OpenHands システムの一部です。変更は該当する機能を担当するリポジトリに対して行ってください：

| リポジトリ                                                                        | 責務                                                                                                      |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Agent Canvas フロントエンド、ユーザー向けコントロールセンター、バックエンド選択、ローカルスタックのオーケストレーション。 |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | Python SDK、Agent Server、エージェント、ツール、会話、ワークスペース、イベント、および正規のサーバー API。  |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Agent Server API 向けのブラウザ対応 TypeScript クライアント。                                             |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | 自動化定義、スケジューリング、Webhook、実行履歴、およびディスパッチ。                                     |

Agent Server API は SDK によって実装され、Agent Canvas が TypeScript クライアント経由で利用します。自動化サービスは処理の実行タイミングを決定して会話を Agent Server/SDK へディスパッチし、実際の処理内容は Agent Server/SDK が決定します。コントリビューター向けの責務境界や必須のカスタムコードレビューガイドについては [`AGENTS.md`](./AGENTS.md) を参照してください。

## その他のドキュメント

- [ドキュメント目次](./docs/README.md)
- [アーキテクチャ概要](./docs/architecture.md)
- [開発ガイド](./docs/DEVELOPMENT.md)（[ホストアプリへの Canvas コンポーネント埋め込み](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization)を含む。コンポーネントのインポートと並べて `@openhands/agent-canvas/styles.css` を 1 回読み込んでください）
- [セルフホストガイド](./docs/SELF_HOSTING.md)
