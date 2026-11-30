<h1 align="center">汎用 AI エージェント</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent は 30 種類以上の組み込みツールとサブエージェントを活用し、さまざまなタスクを解決できます。**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

例えば、コードを介した大容量ファイルの処理（数万行を含む Excel ファイル）、[ミームの作成](docs/examples/memes/chat.pdf)、[スタートアップのビジネスモデルの記述](docs/examples/lean_canvas/lean_canvas.pdf)、または [ランディングページの作成](docs/examples/changelog_landing/changelog_landing.pdf) などが可能です。
そのために GigaAgent はサブエージェント、コード実行用の REPL 環境、および外部サービスを利用します。

GigaAgent は LLM アプリケーションやマルチエージェントシステム開発向けのオープンソースツールキットである [GigaChain](https://github.com/ai-forever/gigachain) プロジェクトの一環として開発されています。

GigaAgent でできること：

- [LangChain で利用可能な](https://python.langchain.com/docs/integrations/chat/#all-chat-models) 各種モデル（GigaChat、ChatGPT、Anthropic など）との連携
- [Jupyter ノートブック](https://jupyter.org/) に似た REPL 環境を用いたチャット内でのコード実行
- コネクターカタログを介した外部サービス接続（Yandex メール、カレンダー、ディスク、VK、GitHub、その他の MCP サーバー）
- データ分析、画像生成、プレゼンテーションやランディングページ作成用ツールの活用
- 各種プロバイダー（GigaChat、FusionBrain、OpenAI）を用いた画像生成
- チャット内での対話型ウィジェットによる結果表示（メール、カレンダー、ファイル）
- スケジュール実行タスクの遂行およびチャネル経由での Telegram への返信
- Docker を用いたローカルまたはクラウドでの稼働
- RAG を活用したドキュメント内の知識の適用

## デモ

<img src="docs/images/demo.gif" width=500>

PDF 形式での GigaAgent 活用例：

- [VK コメントのクラスタリング](docs/examples/cluster_comments/clusters_ru.pdf)
- [VK コメントの感情分析と主な不満点の抽出](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [直近のクローズ済み PR に基づく変更履歴サイトの作成](docs/examples/changelog_landing/changelog_landing.pdf)

サブエージェントの動作例および詳細情報は [サブエージェント](SUBAGENTS.md) セクションをご覧ください。
利用可能なツールの一覧と新しいツールの作成手順は [GigaAgent のツール](TOOLS.md) セクションに記載されています

## クイックスタート

1. パッケージをインストールします：
  ```bash
   uv add giga_agent
  ```
  Jupyter によるローカル隔離環境を利用する場合は追加オプションをインストールします：
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. 開発サーバーを起動します：
  ```bash
   uv run giga_agent dev
  ```
3. ブラウザで開きます：
  ```text
   http://localhost:9090
  ```

初回初期化時（DB にユーザーがいない場合）のデフォルトログイン情報：

- `admin@example.com`
- `giga_agent_admin`

エージェントから最初の応答を得るには、設定を開いてモデルプロバイダーへの接続（「Connections / 接続」タブ）を追加し、続いて言語モデルを追加してください。ドキュメントやメモリを扱うには Embeddings、コード実行には Sandbox が必要です。手順の詳細：[最初のチャット](https://agent.giga.chat/docs/next/quickstart/first-chat)。

## Docker での起動

Standalone イメージはポート `9090` 上の単一プロセスで UI と API を起動し、SQLite を使用して `/data/.giga_agent` にデータを保存します：

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose はセルフホスティング向けに個別サービス（nginx、PostgreSQL、Redis、Qdrant）を起動します：

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

詳細と環境変数：[Docker での起動](https://agent.giga.chat/docs/next/quickstart/docker) および [env リファレンス](docs/configuration/env.md)。

## ドキュメント

完全なドキュメントは専用サイト — <https://agent.giga.chat/docs/> — にて 2 つのバージョン（安定版 PyPI パッケージおよび現在の `main` ブランチ）および 2 言語で公開されています：

- [クイックスタート](https://agent.giga.chat/docs/next/quickstart/local) — インストール、最初のチャット、Docker
- [ユーザーガイド](https://agent.giga.chat/docs/next/user-guide/chat) — チャット、プロジェクト、コネクター、Yandex サービス、ウィジェット、スケジュールタスク、チャネル
- [機能と要件](https://agent.giga.chat/docs/next/user-guide/capabilities) — すぐに動く機能と設定が必要な項目
- [開発者向け](https://agent.giga.chat/docs/next/developer/architecture) — アーキテクチャ、モジュール、統合、GenUI
- [運用](https://agent.giga.chat/docs/next/operations/configuration) — 設定、隔離環境、共有サーバー、トラブルシューティング

## 技術スタック

### バックエンド

- **Python 3.11+** — async/await を備えたモダンな Python
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — LangChain 製の AI エージェント向けステートマシン
- **[FastAPI](https://fastapi.tiangolo.com/)** — 高パフォーマンスな Web フレームワーク
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — SQLite と PostgreSQL に対応した非同期 ORM
- **[Alembic](https://alembic.sqlalchemy.org/)** — マルチスコープ対応のマイグレーションシステム
- **Redis** — キャッシュおよび分散ロック（[cashews](https://github.com/Krukov/cashews) 経由）
- **[Qdrant](https://qdrant.tech/)** — RAG とメモリ向けのベクトルストア
- **[E2B](https://e2b.dev/)** — 安全なコード実行のためのクラウドサンドボックス
- **Docker SDK** — ローカルサンドボックスコンテナの管理
- **Jupyter Server** — エージェントごとに単一のシングルトンプロセスで動作する管理者専用 `local_jupyter` サンドボックス向けオプショナル extra `giga-agent[jupyter]`

### フロントエンド

- **[React 19](https://react.dev/)** — 最新バージョンの React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — 静的型付け
- **[Vite 8](https://vitejs.dev/)** — 高速ビルドと開発サーバー
- **[Tailwind CSS 4](https://tailwindcss.com/)** — ユーティリティファースト CSS フレームワーク
- **[Radix UI](https://www.radix-ui.com/)** — ヘッドレス UI コンポーネント
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — ストリーミング向けの LangGraph 統合
- **[Framer Motion](https://www.framer.com/motion/)** — アニメーション

### インフラストラクチャ

- **Docker & Docker Compose** — コンテナ化
- **Nginx** — 本番環境向けリバースプロキシ
- **PostgreSQL** — 本番用データベース（デュアルデータベース：LangGraph + app）
- **SQLite** — 開発用データベース

## 開発者向け

主要な CLI コマンド：

- マイグレーション状態の確認：
  ```bash
  giga_agent check
  ```
- マイグレーションの適用：
  ```bash
  giga_agent migrate
  ```
- マイグレーションの生成：
  ```bash
  giga_agent makemigrations
  ```
- Alembic コマンドのプロキシ実行：
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- LangGraph 設定のエクスポート：
  ```bash
  giga_agent export-langgraph-json
  ```

モジュール構成、ツール、拡張ポイントについては [開発者セクション](https://agent.giga.chat/docs/next/developer/architecture) を参照してください。

## 参考資料

- 📖 完全なドキュメント：<https://agent.giga.chat/docs/>
- サブエージェント：[SUBAGENTS.md](SUBAGENTS.md)
- ツール：[TOOLS.md](TOOLS.md)
- Env リファレンス：[docs/configuration/env.md](docs/configuration/env.md)
- ローカル実行時の可観測性：[docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## コントリビューション

PR と Issue を歓迎します。大きな変更については、期待される効果と検証計画を添えて事前に Issue で提案を記述することをおすすめします。

## ライセンス

本プロジェクトは MIT ライセンスの下で公開されています。[LICENSE](LICENSE) ファイルをご覧ください。
