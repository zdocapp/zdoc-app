<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

**AgentScope Java 2.0.5** と **Spring Boot 3.1.12** をベースにした基盤 Agent スキャフォールドです。コアコンポーネントと Harness 機能を網羅しています。Agent の組み立ては AgentScope 2.0.5 公式ドキュメントの Builder API を中心に行い、Spring が設定バインディングと Bean のライフサイクル管理を担います。ビルド不要のチャット画面と管理画面（システムのライト / ダークテーマに自動追従）を内蔵しており、ストリーミング対話、思考プロセス、ツール呼び出し、HITL 確認、ファイル添付、6 段階の権限モードに対応します。バックエンドは非同期 Run API + SSE、Kafka キュー、モデル設定のホットスワップ、マルチノード拡張機能を備えています。

プロジェクトは責務ごとに 2 層へ分離しており、**スキャフォールド機能とデモ初期化コンテンツを混在させません**：

- `org.example.scaffold.*`：スキャフォールド層。Agent の組み立て（設定バインディング、モデル、ツール、ミドルウェア、権限、状態ストレージ、`HarnessAgent`）、データベース永続化、AgentState のトリミング、ワークスペース準備フックをここに配置します。含まれるツールやミドルウェアはスキャフォールド付属のサンプル実装であり、業務要件に応じて差し替える前提のもので、デモ初期化ではありません。
- `org.example.demo.*`：デモ初期化およびデモ実行コンテンツ。「サンプルを動かすために用意した初期化データ・フロー」とデモドライバーのみを配置します。サンプルワークスペースのテンプレート複製（`DemoWorkspaceInitializer`）、サンプルデフォルト権限テンプレート（`DemoPermissionConfiguration` / `DemoPermissionPolicy`）、デモランナー（`AgentDemoRunner`）、Channel デモ（`ChannelDemo`）が含まれます。本番環境ではワークスペースや権限設定を事前に用意する（またはデプロイフロー／設定センターから配布する）ため、本パッケージはそのまま削除できます。

## 目次

- [画面プレビュー](#界面预览)
- [ドキュメント](#文档)
- [実行](#运行)
  - [0. 外部依存関係とデータベース初期化（初回起動前に必須）](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. モデル設定](#1-配置模型)
  - [2. 起動](#2-启动)
  - [3. 非同期 Run API と SSE](#3-异步-run-api-与-sse)
  - [4. チャット画面](#4-聊天页面)
  - [5. 管理画面](#5-管理后台)
  - [6. 拡張機能と本番向け設定](#6-扩展能力与生产化配置)
- [ディレクトリ構造](#目录结构)
- [コンポーネントとコードの対応](#组件与代码映射)
- [Spring による管理方式](#spring-管理方式)
- [データベース永続化（デフォルト SQLite、複数 DB 対応）](#数据库持久化默认-sqlite支持多数据库)
- [補足](#说明)

## 画面プレビュー

チャット画面と管理画面は共通のデザイン言語を採用し、システムのライト / ダークモードに自動追従します。ビルド工程不要でアプリケーションに同梱されます。

| チャット画面（ライト・デスクトップ） | チャット画面（ダーク・デスクトップ） |
| - | - |
| ![チャット画面（ライト・デスクトップ）](docs/images/chat-light-desktop.jpg) | ![チャット画面（ダーク・デスクトップ）](docs/images/chat-dark-desktop.jpg) |

| 管理画面ログイン（ライト） | 管理画面モデル設定（ダーク） |
| - | - |
| ![管理画面ログイン（ライト）](docs/images/admin-login-light.jpg) | ![管理画面モデル設定（ダーク）](docs/images/admin-model-dark.jpg) |

モバイル向けチャット画面：

<img src="docs/images/chat-light-mobile.jpg" alt="チャット画面（モバイル）" width="320" />

## ドキュメント

| ドキュメント | 内容 |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | レイヤー・モジュール別の完全なアーキテクチャ解説：各コンポーネントの役割、呼び出しチェーン、解決する課題、ソースコード解説とアーキテクチャ図・シーケンス図・状態遷移図、データモデル、安定性・セキュリティ設計チェックリスト、拡張ポイント一覧、本番運用ガイド |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | ローカル環境構築、DB 初期化、4 通りの起動方法、API・画面検証、自動テストとトラブルシューティング；二次開発手順（ツール・ミドルウェア・サブ Agent・モデルプロバイダー・API・テーブル追加、カスタム認証、キューとイベントログの差し替え、権限・ワークスペースのカスタマイズ）とコミット前チェックリスト |

## 実行

要件：**JDK 17+**（AgentScope Java 2.0.5 の最低要件）。

> 注意：**Maven 自体も JDK 17+ で実行する必要があります**（コンパイル対象だけではありません）。ターミナルの `JAVA_HOME` が JDK 8 を指している場合、`spring-boot-maven-plugin:3.1.12`（class file version 61）の読み込み時に `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0` で即座に失敗します。複数 JDK 環境では `scripts/dev-up.sh`（内部で JDK 17 に固定）を使用するか、`JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run` のように明示指定してください。

### 0. 外部依存関係とデータベース初期化（初回起動前に必須）

ローカル起動の順序は固定です：**SQLite データベースの初期化・確認 → Kafka の起動とヘルスチェック通過待機 → アプリケーション起動**。アプリケーションは起動時に**自動でテーブルを作成せず**、存在確認のみを行います。テーブルが不足している場合は即座に失敗し、初期化スクリプトの実行を促します。Kafka はコマンドキューおよびイベントログのデフォルト実装（`demo.run.queue=kafka`、`demo.run.event-log=kafka`）です。Kafka 未起動でもアプリ自体は起動しますが、run 作成時は `503 RUNTIME_UNAVAILABLE` を返します。

#### 0.1 データベース初期化とバックアップ

DDL スクリプトは `starter/src/main/resources/db/` 配下に分離して管理されています。データベース種別に応じたファイルを選択してください（再実行可能）：

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| スクリプト | 対応データベース |
| - | - |
| `db/schema-sqlite.sql` | SQLite（デフォルト） |
| `db/schema-mysql.sql` | MySQL / MariaDB |

初期化スクリプトは 9 つのテーブルを作成します：セッション状態 `agentscope_sessions`、権限 `agentscope_permission_state`、モデル設定 `agentscope_model_config`、run `agent_run`、メッセージ `conversation_message`、管理画面用の `agentscope_admin_config`（ランタイム上書き項目）、`agentscope_custom_tool`（カスタム HTTP ツール）、`agentscope_custom_skill`（カスタムスキル）、およびチャット添付メタデータ `agentscope_attachment`（バイナリ本体は DB に保存しません）。

> 既存 DB のアップグレード：スクリプトを再実行するだけで管理画面用の 3 テーブルが追加されます（すべて `CREATE TABLE IF NOT EXISTS` のため再実行可能）。権限レベル列 `agentscope_permission_state.chat_level` は**新規追加列**であり、スクリプトは既存テーブルへの列追加を行わないため、既存 DB では手動で 1 回実行してください：`ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);`（未追加でもアプリは起動し権限ルールも機能しますが、選択したレベルは記憶されません）。

SQLite のデフォルトファイルは `.agentscope/agentscope.db`（Git 無視対象、未コミット）です。書き込み中のファイルを直接コピーするのを避けるため、SQLite のオンラインバックアップコマンドを使用してください：

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> 複数インスタンスでデータベースを共有する場合、ローカル SQLite ファイルは単一マシン検証にのみ適しています。複数ホスト構成では「データベース永続化 → 他データベースへの切り替え」に従って MySQL / PostgreSQL などの共有 DB へ切り替えてください。

#### 0.2 Docker Compose による Kafka 起動（ローカル開発専用）

リポジトリ直下に `docker-compose.yml` を用意しており、Docker Compose で単一ノードの Kafka（KRaft モード、ZooKeeper 不要）をヘルスチェックと名前付きボリューム永続化付きで起動できます。データベースはローカル SQLite のままで Compose からは起動しません。

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` にはローカルの非機密デフォルト値（ポート、コンテナ名、Topic 設定など）のみを記載します。Kafka の SASL/SSL 認証情報などは必ず環境変数や未コミットの `.env`／シークレット管理から注入し、リポジトリにコミットしないでください。
- `application-docker.yml` は `spring.kafka.bootstrap-servers`（デフォルト `localhost:9092`）と `demo.run.role=all` のみを上書きし、SQLite データソースは変更しません。
- Compose はローカル開発・検証専用です。単一ブローカー／レプリカ数 1 の構成は本番利用不可です。本番 Kafka 要件は後述の「Kafka 本番デプロイ時の注意点」を参照してください。

### 1. モデル設定

モデル設定は **データベース優先 + Spring 設定フォールバック** の階層方式を採用しています：

- データベース `agentscope_model_config` に有効なデフォルト設定（`id=1, enabled=1`）が存在する場合はそれを優先し、`provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` が空の項目はフィールド単位で `demo.model.*` を継承します；
- DB にレコードがないか無効化されている場合は、全体が `demo.model.*` へフォールバックします；
- 起動時に `ModelConfigService` が設定を読み込んでモデルを初期化します。テーブル欠損、設定不正、暗号文の復号失敗時は即座に失敗（Fail-Fast）します；
- どちらにも有効な API Key がない場合でもアプリは起動し、Runner がオフラインコンポーネント一覧を出力します。

#### 1.1 Spring 設定フォールバック（`demo.model.*`）

Spring Properties（プレフィックス `demo.model`）です。API Key 未設定でも起動しオフラインコンポーネント説明を出力します：

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 データベース設定と API Key 暗号化

データベース `agentscope_model_config` にはデフォルト設定を 1 件のみ保存します。API Key は AES-256-GCM で暗号化した `ENC1:` 暗号文として `api_key_encrypted` に書き込み、平文は保存しません。マスターパスワードとソルトは環境変数から注入してください（リポジトリへコミット禁止）：

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- 書き込み・更新：`ModelConfigService` をインジェクトして `saveConfig(ModelConfigInput)` を呼び出すと、入力 API Key を暗号化してから保存します。新しい Key を渡さない場合は既存暗号文を保持し、`clearApiKey=true` で暗号文を削除して `demo.model.api-key` の継承へ戻します；
- ランタイムリフレッシュ：外部から DB を直接変更した後に `ModelConfigService#refresh()` を呼び出します。新設定の検証とモデル構築が成功した場合のみ現行モデルをアトミックに差し替え、失敗時は旧モデルを保持してエラーログを出力します；
- フォールバック復元：`ModelConfigService#clearConfig()` で DB 設定を削除し、`demo.model.*` に戻します；
- モデルサービスの一時的な揺らぎでアプリ起動が阻害されないよう、起動時のリモートモデル疎通確認は強制しません。

#### 1.3 HTTP 管理 API

起動後、デフォルトで `8081` 番ポート（`SERVER_PORT` または `server.port` で上書き可能）をリッスンし、モデル設定管理 API を提供します：

| メソッド | パス | 説明 |
| - | - | - |
| `GET` | `/api/model/config` | 現在有効な設定を取得（API Key はマスク済みサマリーのみ返却） |
| `PUT` | `/api/model/config` | DB のデフォルト設定を保存・更新し即座にホットスワップ |
| `DELETE` | `/api/model/config` | DB 設定を削除し `demo.model.*` へフォールバック |
| `POST` | `/api/model/config/refresh` | DB を再読み込みしてモデルをアトミックに更新 |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- API Key を空にし `clearApiKey` を指定しない場合は既存暗号文を保持します。`"clearApiKey": true` を指定すると暗号文を削除し `demo.model.api-key` の継承に戻ります。
- パラメータ不正時は `400`、サーバー状態異常（暗号鍵未設定、永続化失敗など）は `500` を返し、統一エラー形式は `{"code":"...","message":"...","traceId":"..."}` です。
- 認証無効時、本 API はデフォルトで保護されないため内部管理・ローカルテスト専用です。本番環境では認証を有効化し、ゲートウェイまたはセキュリティ層で認証・認可を実施してください。

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 マルチノード `/refresh` と MQ アダプター補足

現行実装は HTTP リクエストを受信したノードのみを更新します。共有データベースが設定の真実源（Source of Truth）を保持しますが、他ノードへの自動通知は行いません。`Model` は各ノードのローカルキャッシュ内にのみ存在し、シリアライズして Redis や MQ で転送すべきではありません。

本番環境では「**DB コミット + 設定変更メッセージ + 各ノードのローカル更新**」構成を推奨します：

1. 更新ノードは DB 書き込み完了後、`agentscope-model-config-changed` のような軽量イベントを発行します。イベントには `eventId`・`configId`・`occurredAt` のみを含め、API Key や暗号文、`Model` は含めないでください。
2. 各アプリノードはイベントを受信したら自身の `ModelConfigService#refresh()` を呼び出して最新 DB 設定を再読み込みし、`ModelProvider` が自ノードの `Model` を再利用または生成します。
3. 重複メッセージは冪等です：コンシューマーはメッセージ内容で上書きせず常に DB の最新値を再読み込みします。処理失敗時は旧モデルを保持し、リトライ・アラート・DLQ は MQ アダプター層が担います。
4. 更新ノードは自ノードのホットスワップを即座に完了してから他ノードへ通知できます。送信失敗時のログと補償機構を用意し、低頻度の定期リフレッシュをフォールバックとして併用すると古い設定の滞留を防げます。

組み込み時はアプリ層が「設定変更パブリッシャー」と「設定変更イベントハンドラー」のみに依存するよう設計し、具体的な MQ をアダプターへ閉じ込めてください。これによりローカル実装と本番の RocketMQ / Kafka / RabbitMQ などをモデル生成・キャッシュロジック無変更で差し替えられます。

ローカル検証は目的に応じて選択できます：

- **発行・購読フローのみ検証（単一 JVM）**：Spring の `ApplicationEventPublisher` + `@EventListener` を直接使用でき、追加ミドルウェア不要です。ただしプロセス間 MQ ではないためマルチノード通知は検証できません。
- **2 ノード間の検証（プロセス間）**：手軽なのはローカルの Redis Pub/Sub（例：`docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`）を使い、異なる `SERVER_PORT` で 2 インスタンスを起動する方法です。Redis Pub/Sub はメッセージを永続化しませんがキャッシュ更新通知の検証に適しており、ノード起動時はどのみち最新 DB 設定を読み込みます。メッセージ欠損を許容できない場合は永続化・リトライ対応の MQ へ切り替え、定期リフレッシュを併用してください。

### 2. 起動

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

複数 JDK 環境では `scripts/dev-up.sh` を利用できます。内部で JDK 17（`/usr/libexec/java_home -v 17`）へ切り替え、`docker compose up -d --wait` で Kafka を起動・ヘルスチェックしたうえで `local` プロファイルでアプリを起動します。

```bash
scripts/dev-up.sh
```

CLI デモランナー `AgentDemoRunner`（およびデモ用常駐 `HarnessAgent`）は `demo.runner.enabled` で制御され、**デフォルト無効**（`DEMO_RUNNER_ENABLED=false`）です。無効時は両 Bean ともコンテナに登録されず、起動時に自動でモデルを呼び出しません。有効にするには `--demo.runner.enabled=true` または環境変数 `DEMO_RUNNER_ENABLED=true` を指定してください。

`demo.agent.*` 配下の任意の設定は環境変数またはコマンドライン引数で上書きできます。設定定義は `starter/src/main/resources/application.yml` と `AgentProperties` を参照してください。デフォルトで `local` プロファイルが有効になっており、`--spring.profiles.active=xxx` または `SPRING_PROFILES_ACTIVE` で切り替え可能です。ローカル機密設定は `starter/src/main/resources/application-local.yml`（Git 無視対象）に配置します。

起動後、<http://localhost:8081/chat>（ルート `/` は自動リダイレクト）を開くと内蔵チャット画面を利用できます。詳細は後述の「4. チャット画面」を参照してください。

### 3. 非同期 Run API と SSE

WebFlux による長時間実行 Run API を提供します。`POST` で run を作成すると即座に `runId + streamUrl` を返し、Worker が Kafka コマンドキューから消費して DB リース／CAS で `AgentRuntime` の実行を制御します。SSE は Kafka イベントログを `{partition}:{offset}` で再生・tail し、最終メッセージと run 状態を SQLite へ保存します。デフォルトは `demo.run.role=all`（API + Worker）ですが、マルチインスタンス構成では `api` / `worker` に分離できます。

#### 3.1 REST API

| メソッド | パス | 説明 | 成功ステータス |
| - | - | - | - |
| `POST` | `/api/chat/runs` | run 作成（冪等キー再送時は既存 run を返却） | 新規 `202`；冪等ヒット `200` |
| `GET` | `/api/chat/runs/{runId}` | run 状態、エラーコード／安全メッセージ、使用量、出力メッセージ参照を取得 | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | SSE 購読／切断後の再開 | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | run の明示キャンセル（冪等） | キュー待機中の即時取消・終了済み `200`；実行中受理 `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | 履歴メッセージのカーソルページング（`before={createdAt}:{messageId}`、`limit=1..100`、デフォルト 20） | `200` |
| `GET` | `/api/chat/sessions` | セッション一覧ページング（`limit=1..100` デフォルト 50、`offset` 非負デフォルト 0）、最終アクティブ日時降順 | `200` |
| `POST` | `/api/chat/sessions` | 新規セッション ID を払い出し（初回 run 作成時に永続化） | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | セッションとメッセージを削除；不在または他ユーザー所有は `404`、アクティブ run 残存時は `409` | `204` |
| `POST` | `/api/chat/attachments` | 添付ファイルアップロード（multipart、フィールド名 `file`、任意 `?sessionId=`）、添付参照を返却 | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | 添付バイト列を取得（画像はサムネイル・履歴表示用に inline） | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | 未送信の添付ファイルを削除 | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | セッション内で人間の確認待ち（ASK 権限）となっているツール呼び出しを取得 | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | セッションの現在権限レベルと選択可能な全レベルを取得 | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | セッション権限レベルを切替（`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`、セッション単位で永続化、次回 run から適用） | `200` |
| `GET` | `/api/me` | 現在のユーザー ID・ロール・認証状態 | `200` |
| `GET` | `/chat` | チャット画面エントリ（`/` は `/chat` へリダイレクト） | `200 text/html` |

run 作成のリクエストとレスポンス例：

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

規約とエラーコード：

- 冪等キーは `(userId, idempotencyKey)` ごとに一意です。同一キーかつ同一 `sessionId/input` なら既存 run（`200`）を返し、内容が異なる場合は `409 IDEMPOTENCY_CONFLICT` を返します。
- 同一セッションで同時に実行できるアクティブ run（`QUEUED/RUNNING`）は 1 件のみで、競合時は `409 RUN_ALREADY_ACTIVE` と `details.activeRunId` を返します。ユーザーあたりのアクティブ上限超過は `429 ACTIVE_RUN_LIMIT_EXCEEDED`、作成頻度超過は `429 RATE_LIMITED` を返します。
- 入力が空・上限超過（`demo.run.max-input-chars`）またはパラメータ不正は `400 INVALID_ARGUMENT` を返します。不在または他ユーザー所有のリソースは存在有無を漏らさないよう一律 `404 RUN_NOT_FOUND` を返します。
- キャンセル仕様：`QUEUED` は即座に CAS で `CANCELLED` へ遷移し終了イベントを書き込みます。`RUNNING` は `cancel_requested=1` を立て、Worker が 1 秒以内に検知して実行を中断、生成済みの非空部分出力を保存して `CANCELLED` に確定します。すでに終了状態の run への再キャンセルは冪等です。
- DB トランザクション確定後に Kafka コマンドを同期送信します。投入失敗時は run を `FAILED / ENQUEUE_FAILED` に収束させて `503 RUNTIME_UNAVAILABLE` を返し、宙ぶらりんの `QUEUED` を残しません。
- 統一エラー JSON は `{"code":"...","message":"...","traceId":"...","details":{...}}`（`details` は任意）です。照会系 API はユーザー入力、モデル出力本文、暗号文を返しません。

履歴ページングのレスポンス形式：`{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"復号済み本文","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}`（作成日時降順、`nextBefore=null` はそれ以上古いメッセージなし）。

#### 3.2 SSE イベント仕様

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` にはイベントレコードの `{partition}:{offset}` をそのまま使用します（partition は `runId` のハッシュで決定し、別途 `seq` は持ちません）。`event` はイベント型のワイヤ名（`run_started`、`thinking`、`content`、`tool_start`、`tool_end`、`run_completed`、`run_failed`、`run_cancelled`）、`data` は `RunEvent` JSON です。
- 連続する `content` / `thinking` 差分は、`demo.run.event-coalesce-window` と `demo.run.event-coalesce-max-chars` に従ってパブリッシャーが結合してからイベントログへ書き込みます。その他のイベント型は即座に書き込みます。
- 再開時は `Last-Event-ID` ヘッダーを優先し、`?lastEventId=` クエリパラメータにも対応します（ネイティブ `EventSource` はカスタムヘッダー不可のため）。カーソル形式不正・パーティション不一致・ウォーターマーク超過は `400 INVALID_EVENT_CURSOR`、パーティション最古の有効 offset より古い（保持期間切れ）カーソルは run が終了済みであっても `410 EVENT_CURSOR_EXPIRED` を返します。クライアントはイベント欠落を防ぐため `GET /api/chat/runs/{runId}` や履歴 API へ切り替えてください。
- カーソルなし・run アクティブ時：パーティションの最古有効 offset から `runId` でフィルタリングして再生しつつ tail します。カーソルなし・run 終了済み時：過去の差分は再生せず、現在ウォーターマークで合成終了イベントを 1 件だけ返します。
- ハートビートは SSE コメント行 `: heartbeat`（`id` なし、イベントログへ未記録、クライアントの `Last-Event-ID` を更新しない）で、間隔は `demo.run.sse-heartbeat`（デフォルト 15 秒、`0` で無効）です。
- アイドル時は `demo.run.sse-idle-db-check`（デフォルト 5 秒）ごとに DB の run 状態を確認します。DB は終了済みなのにストリームに終了イベントが来ていない場合（DB コミット直後・イベント書き込み前のクラッシュを救済）、合成終了イベントを 1 件送出してストリームを閉じます。
- ストリーム開始前のエラー（`400/401/404/410/503`）は通常の HTTP JSON で返し、開始後の読み取り例外はスタックトレースを露出せず `run_failed` イベントへ変換して終了します。クライアント切断は購読を解除するだけで **run 状態は変更しません**。生成停止には専用の cancel API を呼ぶ必要があります。

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 EventSource と fetch ストリーミングの認証差異

認証を有効化した場合（`demo.auth.enabled=true`）、`/api/chat/**` は保護対象となり `Authorization: Bearer <key>` または `X-API-Key: <key>` を受け付けます。ネイティブ `EventSource` は**カスタムリクエストヘッダーを付与できない**ため、接続方法は 2 通りあります：

1. **推奨：`fetch` + `ReadableStream`（または `@microsoft/fetch-event-source`）**。認証ヘッダーと `Last-Event-ID` を同時に送信でき、URL に秘密鍵を含めずに済みます：

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **ネイティブ `EventSource`** は、ゲートウェイやセッション Cookie で認証を完結させる構成にのみ適しています。再開には URL の `?lastEventId=0:12` を使用できます。長期的な API Key をクエリパラメータに連結しないでください（プロキシログ・アクセスログ・ブラウザ履歴に残ります）。また、`EventSource` でカスタム `Authorization` ヘッダーに依存しないでください。

#### 3.4 リバースプロキシ・ゲートウェイの注意点

SSE は長時間接続を維持してフレーム単位で即時配信する必要があるため、デプロイ時はレスポンスバッファリングと圧縮を無効化し、読み取りタイムアウトをハートビート周期より長く設定してください：

- レスポンスにはあらかじめ `Cache-Control: no-cache` と `X-Accel-Buffering: no` を付与していますが、Nginx では `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` の明示設定を推奨します（`proxy_read_timeout` は `demo.run.sse-heartbeat` および有効な場合のアイドル DB チェック周期より長く設定）。
- クラウドゲートウェイ・CDN・ロードバランサーで `text/event-stream` に対するバッファリング・圧縮・キャッシュを無効化し、SSE へ `Content-Encoding: gzip` を適用しないでください。
- プロキシやゲートウェイが接続を切る前に、クライアントは `Last-Event-ID` で自動再開できます。ストリーム完了後も `lastEventId` を保持すべきですが、終了済み run のイベントは期限切れになる可能性があり、`410` を受けたら状態／履歴 API へフォールバックしてください。
- プロキシに単一接続の最大時間制限がある場合は、`demo.run.run-timeout` を超える値にするか、ハートビートによるアイドル回収と切断再開を組み合わせてください。

#### 3.5 設定項目一覧

`spring.kafka.*` を除き、非同期 run 関連の設定は `RunProperties`（プレフィックス `demo.run`）と `RetentionProperties`（プレフィックス `demo.retention`）で宣言され、デフォルト値は `application.yml` に定義されています：

| 設定項目 | デフォルト値 | 説明 |
| - | - | - |
| `demo.run.role` | `all` | 実行ロール：`all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | コマンドキュー実装：`kafka` / `memory`（`memory` はローカル・テスト専用） |
| `demo.run.event-log` | `kafka` | イベントログ実装：`kafka` / `memory`（`memory` はローカル・テスト専用） |
| `demo.run.default-user-id` | `local-user` | 認証無効時のデフォルトユーザー |
| `demo.run.max-active-per-user` | `2` | ユーザーあたりのアクティブ run 上限 |
| `demo.run.create-rate-limit-per-minute` | `30` | ユーザーあたりの 1 分間 run 作成上限 |
| `demo.run.max-input-chars` | `8000` | 1 回の入力文字数上限 |
| `demo.run.max-attempts` | `3` | run 最大試行回数（初回含む） |
| `demo.run.run-timeout` | `30m` | 単一 run の最大実行時間；超過時は `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Worker リース期間 |
| `demo.run.lease-renew-interval` | `15s` | リース更新間隔 |
| `demo.run.reaper-interval` | `15s` | Reaper 照合スキャン周期 |
| `demo.run.queued-stale-threshold` | `30s` | 滞留 `QUEUED` コマンド再送のしきい値 |
| `demo.run.shutdown-grace` | `20s` | Worker グレースフルシャットダウン待機時間；超過時は終了状態を書かずリースを解放して `QUEUED` に戻す |
| `demo.run.sse-heartbeat` | `15s` | SSE ハートビート間隔；`0` で無効 |
| `demo.run.sse-idle-db-check` | `5s` | SSE アイドル時の DB 終了状態フォールバック確認間隔；`0` で無効 |
| `demo.run.event-coalesce-window` | `80ms` | `content` / `thinking` 結合ウィンドウ時間 |
| `demo.run.event-coalesce-max-chars` | `512` | 差分結合の文字数しきい値（到達時に即書き込み） |
| `demo.run.memory-queue-capacity` | `1000` | メモリキュー容量（`queue=memory`） |
| `demo.run.memory-event-max-events` | `10000` | メモリイベントログ最大件数（`event-log=memory`） |
| `demo.run.memory-event-retention` | `2h` | メモリイベントログ保持期間（`event-log=memory`） |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | タスクコマンド Topic |
| `demo.run.kafka.events-topic` | `agent.runs.events` | イベントログ Topic |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | 不正コマンド用デッドレター Topic |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | コマンドコンシューマーグループ |
| `demo.run.kafka.topic-partitions` | `6` | 新規作成 Topic のパーティション数 |
| `demo.run.kafka.topic-replicas` | `1` | 新規作成 Topic のレプリカ数（ローカル 1；本番は 3 以上必須） |
| `demo.run.kafka.commands-retention` | `7d` | コマンド Topic 保持期間 |
| `demo.run.kafka.events-retention` | `2h` | イベント Topic 保持期間（切断再開ウィンドウをカバーすること） |
| `demo.run.kafka.dlt-retention` | `14d` | デッドレター Topic 保持期間 |
| `demo.run.kafka.produce-timeout` | `10s` | プロデュース時のメタデータ／ACK 待機タイムアウト |
| `demo.run.kafka.consumer-concurrency` | `2` | 単一 Worker のコンシューマー並列数 |
| `demo.run.kafka.max-poll-records` | `1` | 1 回の poll で取得する最大コマンド数 |
| `demo.run.kafka.auto-create-topics` | `true` | アプリによる Topic 自動作成可否（本番では無効化し運用側で事前作成を推奨） |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | `compact,delete` クリーンアップポリシーを使用するか |
| `demo.retention.enabled` | `false` | セッションデータ保持期間クリーンアップの有効化 |
| `demo.retention.cron` | `0 30 3 * * *` | クリーンアップ実行 cron |
| `demo.retention.message-days` | `90` | メッセージ保持日数 |
| `demo.retention.run-days` | `30` | 終了済み run 保持日数 |
| `demo.retention.batch-size` | `500` | 1 バッチあたりの削除件数 |

`spring.kafka.producer.*` のデフォルトは `acks=all`、`retries=5`、`enable.idempotence=true`、`compression.type=lz4` です。`spring.kafka.consumer.enable-auto-commit=false`、`auto-offset-reset=earliest` となっており、Kafka キューコンシューマーは独立したコンシューマーで手動オフセットコミットを行います。`demo.retention.enabled=true` の場合、クリーンアップ処理は保持期限を過ぎたメッセージと終了済み run のみを削除し、`QUEUED` / `RUNNING` は決して削除しません。`db/schema-mysql.sql` も同期メンテナンスされています。

#### 3.6 Kafka 本番デプロイ時の注意点

- ローカルの Docker Compose は単一ノード KRaft（レプリカ数 1）の開発・検証専用です。本番環境では 3 ブローカー以上、Topic レプリカ数 3 以上、`min.insync.replicas=2`、`unclean.leader.election.enable=false` とし、プロデューサー側の `acks=all` と冪等プロデューサーを維持してください。
- 本番環境ではブローカーの自動 Topic 作成（`auto.create.topics.enable=false`）および `demo.run.kafka.auto-create-topics=false` を設定し、運用チームがパーティション数・レプリカ数・保持期間・クリーンアップポリシーを指定してコマンド／イベント／DLT の各 Topic を事前作成してください。
- Topic 設計：コマンド Topic は key=`sessionId`（永続タスク配信。重複コマンドは DB CAS で冪等に重複排除、不正／デシリアライズ不可コマンドは DLT へ退避）、イベント Topic は key=`runId`（`{partition}:{offset}` で再生・再開）。イベント保持期間は標準的な run 実行時間とクライアント再接続ウィンドウを十分にカバーするよう設定し、期限切れ時は SSE が `410` を返し DB から結果を取得します。
- コンシューマーラグ、プロデュース失敗、リトライ回数、DLT 件数、SSE アクティブ接続数を監視対象に組み込んでください。Kafka の SASL/SSL 認証・ACL・鍵は環境変数またはシークレット管理からのみ注入し、リポジトリや `.env.example` へ記載しないでください。
- マルチインスタンス：`api` ロールが HTTP/SSE とエンキューを、`worker` ロールがコマンド消費・リース実行・Reaper を担当し、Kafka と共有データベースを共有します（複数ホスト環境では MySQL / PostgreSQL へ切り替え。ローカル SQLite は単一ホスト検証専用）。リースは DB CAS + `attempt` フェンシングで保証され、Reaper が DB を真実源として期限切れリースを回収し滞留 `QUEUED` コマンドを再送します。

### 4. チャット画面

ビルド不要の内蔵チャット画面を備えています。ソースは `starter/src/main/resources/static/`（`chat.html` / `chat.css` / `chat.js`）にあり、アプリと一緒にパッケージングされるため **Node もフロントエンドの個別デプロイも不要**です。`ChatPageController` が `/chat` を `static/chat.html` にマッピングし、ルートパス `/` は `/chat` へリダイレクトします。

| チャット画面（ライト・デスクトップ） | チャット画面（ダーク・デスクトップ） |
| - | - |
| ![チャット画面（ライト・デスクトップ）](docs/images/chat-light-desktop.jpg) | ![チャット画面（ダーク・デスクトップ）](docs/images/chat-dark-desktop.jpg) |

モバイル版のスクリーンショットは冒頭の「画面プレビュー」を参照してください。

画面機能：

- **ビジュアルとモーション**：オーロラ発光＋微細グリッド＋ノイズ背景、グラスモーフィズムのサイドバーと入力エリア、統一されたラインアイコンとブランドシンボル。Chrome Modern Web Guidance（コントラスト、`prefers-reduced-motion`、`:has()`、CSS ネスト、`@starting-style`、ネイティブ `<dialog>`、フォーカス可視化、スキップリンク）に準拠し、外部依存ゼロでオフライン動作します；
- 左側セッション一覧：ページング読み込み（タイトルは初回ユーザーメッセージから自動取得）、検索フィルタ、新規チャット作成、セッション削除（アクティブ run がある場合は先にキャンセルするよう案内）；
- 右側メッセージストリーム：ユーザー吹き出し、アシスタント回答（Markdown レンダリング）、折りたたみ式の思考プロセスパネル、ツール呼び出しステップ一覧（実行中／成功／失敗ステータスと所要時間）、回答コピー（コピー後に一時的に「コピー済み」表示）；
- **ウェルカムエリア**：空セッションでブランドシンボル、ガイド文、クイックプロンプト（クリックで入力欄へ挿入）を表示；
- **思考プロセス（デフォルト折りたたみ）**：展開すると 1 回の ReAct ループにおける全注入内容——プロンプト注入（システムプロンプト／ランタイムヒント）、各モデル呼び出し時の履歴メッセージ注入と利用可能ツール一覧、ツール呼び出しの引数と結果差分——を確認できます；
- **割り込み送信**：ストリーミング出力中でも送信可能です。通常送信はキューに入り現行 run 終了後に自動送信され、「中断して送信」をクリックすると現行 run をキャンセルし終了状態を確認してから即座に新メッセージを送信します；
- **トークンフッターバー**：画面下部に内訳別トークン消費量（入力／出力／キャッシュヒット／キャッシュ書き込み／推論／ツールプロンプト／合計）とモデル呼び出し回数をリアルタイム表示し、バックエンドでも `[token] 模型调用用量` と `[token] run 汇总` ログを出力します；
- **添付ファイル**：**画像・ファイルの貼り付け**、**ダイアログへのドラッグ＆ドロップ**、「添付」ボタンからのファイル選択に対応。アップロード後は入力欄上部にサムネイル（画像）またはファイルカードとして表示され個別削除が可能です。送信後の画像はユーザー吹き出し内に直接表示され履歴にも残ります。画像はマルチモーダル `ImageBlock` としてモデル入力へ渡され、テキスト系添付は切り詰めてインライン展開、その他形式は名前・種類・サイズ情報のみを渡します；
- **ツール確認（HITL）**：権限判定が ASK のツール（デモテンプレートでは `execute` シェルと `delete_note`）は即時実行されず、Agent が一時停止して `confirm_required` イベントを送出し、画面に確認カード（ツール名＋引数＋許可／拒否）を表示します。判断結果は `POST /api/chat/runs` の `confirmations` で送信して実行を再開します。リロードやセッション切替時は `GET /api/chat/sessions/{sessionId}/pending-confirmations` でカードを復元し、確認待ちの間に通常メッセージを送ってもクラッシュせず明確な `CONFIRMATION_REQUIRED` 案内を返します。一時停止状態は `agentscope_sessions` に永続化されるため再起動後も有効です；
- **権限レベル**：入力ツールバーの「権限」ドロップダウンで 6 段階（**デフォルト確認 / 自動編集 / 確認なし / 読み取り専用探索 / 無人実行 / フルアクセス**）を切り替えられ、セッション単位で永続化され次回 run から有効になります。「自動編集」はワークスペース内のファイル変更を自動許可、「読み取り専用探索」は読み取りのみ許可し書き込み・コマンドを拒否、「無人実行」は確認が必要な操作を即拒否します。「確認なし」は禁止ルールとツール内蔵安全チェックを維持し、「フルアクセス」は禁止ルールも許可します（ツール内蔵安全チェックは迂回不可）。レベル切替で既存の確認待ち呼び出しが暗黙処理されることはありません；
- ストリーミング経路：`POST /api/chat/runs` で run 作成後、`fetch` + `ReadableStream` で `GET /api/chat/runs/{runId}/stream` を購読し、`run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` / `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled` イベントを消費します。「生成停止」（`POST /api/chat/runs/{runId}/cancel`）と切断再開（`Last-Event-ID` ヘッダー＋`?lastEventId=` フォールバック）に対応；
- 履歴再生：セッション切替時に `GET /api/chat/sessions/{sessionId}/messages` のカーソルページングで過去メッセージを読み込み；
- **テーマとレスポンシブ**：`color-scheme: light dark` と CSS `light-dark()` でシステムのライト / ダークに自動追従（手動切替ボタンなし）。狭幅画面ではサイドバーを自動収納し、背景クリック・`Esc` 閉じ・フォーカス管理に対応；
- **静的リソースのバージョニングとキャッシュ**：ページは `?v=` バージョン付きで `chat.css` / `chat.js` を参照し、サーバーは静的リソースへ一律 `Cache-Control: no-cache`（`spring.web.resources.cache.cachecontrol.no-cache=true`）を返すことで毎回オリジン検証させ、更新済み HTML と古い CSS/JS キャッシュの不整合を防ぎます。

認証について：画面と静的リソースは `demo.auth.public-paths` に含まれており（ブラウザのページ読み込み時に API Key を付与できないため）、画面からの `/api/**` リクエストには必要に応じて `X-API-Key` を付与します。認証無効時は `demo.run.default-user-id` をローカルデフォルトユーザーとして使用します。認証有効時（`demo.auth.enabled=true`）に API が `401` を返すと「認証情報が必要です」ダイアログが表示され、API Key（`demo.auth.api-key` に対応）を入力するとブラウザの `localStorage` にのみ保存され自動リトライします。

#### 添付ファイルのアップロードと保存戦略

添付ファイルは先にアップロードしてから run で参照し、バイナリ本体は **DB に保存しません**：

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

設定（`demo.attachment.*`）：

| 設定項目 | デフォルト値 | 説明 |
| - | - | - |
| `enabled` | `true` | 添付アップロードの有効化 |
| `storage` | `local` | ストレージ戦略名；該当戦略がない場合は起動時に即失敗 |
| `local-dir` | `.agentscope/uploads` | ローカル戦略のルートディレクトリ；`{yyyy-MM-dd}/{attachmentId}{ext}` 形式で保存 |
| `max-file-size` | `10MB` | 単一ファイルの上限サイズ；超過時は 400 |
| `max-files-per-message` | `6` | 1 メッセージあたりの最大添付数；超過時は 400 |
| `inline-text-max-chars` | `20000` | テキスト系添付をモデル入力へインライン展開する際の切り詰め文字数 |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | 空 / 空 / `attachments` | `storage=oss` 時の OSS エンドポイント・Bucket・オブジェクトプレフィックス |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | 空 | OSS 認証情報；環境変数または `application-local.yml` からのみ注入 |

モデル入力マッピング：画像 → `ImageBlock(Base64)`、テキスト系（`text/*`、JSON/XML/YAML/CSV…）→ 切り詰めてインライン展開、その他（PDF、Office、アーカイブ…）→ 名前・種類・サイズ情報のみ。

**保存戦略の拡張**：`org.example.scaffold.attachment.AttachmentStorage` を実装して Spring Bean 登録し、`demo.attachment.storage` にその戦略名を指定するだけです（オブジェクトストレージ、NAS、暗号化ディスクなど）。アップロード・プレビュー・run 解決・削除の呼び出し側コードを変更する必要はありません。

> 認証有効時（`demo.auth.enabled=true`）、履歴メッセージ内の画像はフロントエンドが `X-API-Key` 付き `fetch` で取得して `blob:` URL として表示します（`<img src>` はカスタムヘッダーを送れないため）。入力欄のサムネイルはローカル `objectURL` を用いるため影響を受けません。添付ストレージは Alibaba Cloud OSS（`demo.attachment.storage=oss`）へ切り替え可能ですが、メタデータは引き続きローカル DB テーブルに保存されます。

### 5. 管理画面

URL は <http://localhost:8081/admin>（チャット画面右上からも遷移可能）です。ソースは `starter/src/main/resources/static/admin.*` にあり、こちらもビルド不要でアプリに同梱されます。**事前にパスワード設定が必須**であり、未設定時はすべての `/api/admin/**` が `403` を返します：

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

ログインするとメモリ内トークン（8 時間有効、アプリ再起動後は再ログイン必須）が発行され、以降のリクエストは `X-Admin-Token` ヘッダーで送信します。

| 管理画面ログイン（ライト） | 管理画面モデル設定（ダーク） |
| - | - |
| ![管理画面ログイン（ライト）](docs/images/admin-login-light.jpg) | ![管理画面モデル設定（ダーク）](docs/images/admin-model-dark.jpg) |

画面はチャット画面と同一のデザイン言語・デザイントークン（オーロラ＋微細グリッド＋ノイズ背景、グラスモーフィズム、ラインアイコン、統一ブランドシンボル）を採用し、`color-scheme: light dark` と `light-dark()` でシステムのライト / ダークに自動追従します（手動切替なし）。狭幅画面ではナビゲーションが横スクロールし現在モジュールを自動中央揃えします。`admin.css` / `admin.js` も `?v=` 付きで参照され、静的リソースは `Cache-Control: no-cache` で配信されます。

| モジュール | 機能 |
| - | - |
| モデル設定 | provider、モデル、base-url、API Key（マスク値のみ表示）の確認・切替と即時ホットスワップ |
| システムプロンプト | DB によるシステムプロンプト上書き；「デフォルトに戻す」で上書きを削除し `demo.agent.system-prompt` へ復帰 |
| セッション管理 | 全ユーザー横断のセッション一覧、セッション削除（メッセージおよび run レコードも同時削除） |
| 会話履歴 | 任意セッションのメッセージ閲覧（本文復号失敗時はプレースホルダー表示にフォールバック） |
| ユーザー権限 | 権限モード・ルールの閲覧と更新 |
| 圧縮ポリシー | コンテキスト圧縮の有効化およびトリガー／保持メッセージ数の設定 |
| スキルマウント | 内蔵スキルの名前単位での有効／無効切替；**カスタムスキル**（名前＋説明＋Markdown 本文）の CRUD |
| ツール設定 | 内蔵ツールの名前単位での有効／無効切替；**カスタム HTTP ツール**（メソッド／URL テンプレート／ヘッダー／入力 Schema／タイムアウト）の CRUD |
| 監査ログ | `logs/agent.log` 末尾 N 行の読み取り専用閲覧とキーワードフィルタ |
| メトリクス監視 | JVM メトリクス＋run 統計＋Micrometer meters |

**反映タイミング**：すべての上書き設定とカスタムツール／スキルは Agent 生成のたびに DB から読み込まれるため、**保存後の次回 run から再起動不要で即座に反映**されます。実行中の run には影響しません。

**カスタムツールの安全境界**：「URL テンプレート展開＋1 回の HTTP 呼び出し」に限定され、動的コードは一切実行しません。URL は http/https のみ許可、内蔵ツールとの名称重複禁止、入力 Schema は `type=object` 必須、10,000 文字超のレスポンスは切り詰められ、非 2xx・タイムアウト・ネットワーク例外は run を中断せずエラー結果としてモデルへ返却します。

主な API：

| メソッド | パス | 説明 |
| - | - | - |
| `POST` | `/api/admin/login` | パスワード認証してトークン取得（公開） |
| `GET` | `/api/admin/session` | パスワード設定済みか／ログイン済みかを確認（公開） |
| `POST` | `/api/admin/logout` | トークン失効 |
| `GET/PUT/DELETE` | `/api/admin/model/config` | モデル設定の参照・更新・削除 |
| `POST` | `/api/admin/model/config/refresh` | 外部 DB 更新後の自ノード再読み込み |
| `GET/PUT` | `/api/admin/agent/config` | システムプロンプト、圧縮ポリシー、内蔵ツール・スキルの有効／無効 |
| `GET/POST` | `/api/admin/custom-tools`、`/api/admin/custom-skills` | カスタムツール／スキルの一覧取得と新規作成 |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`、`/api/admin/custom-skills/{name}` | 更新と削除 |
| `GET/DELETE` | `/api/admin/sessions`、`/api/admin/sessions/{id}`、`/api/admin/sessions/{id}/messages` | セッションと会話履歴 |
| `GET/PUT` | `/api/admin/permissions` | 権限 |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | 監査ログ |
| `GET` | `/api/admin/metrics` | メトリクス |

### 6. 拡張機能と本番向け設定

スキャフォールドはデフォルト挙動を維持したまま、AgentScope Java 2.0.5 の公式拡張と本番運用機能を補完しています。すべての機能はデフォルト無効または後方互換デフォルトとなっており、必要に応じて `application.yml` や環境変数で有効化できます。

#### 6.1 公式拡張

| 機能 | 設定プレフィックス | 説明 |
| - | - | - |
| MCP ツール | `demo.agent.mcp.*` | `stdio` / `sse` / `streamable-http` に対応し Harness が接続ライフサイクルを管理；allow/deny/strict-allow、ツールフィルタ、登録リスナー対応 |
| RAG ナレッジベース | `demo.agent.rag.*` | `provider=simple`（インメモリベクトルストア＋DashScope/OpenAI Embedding）または `bailian`；`mode=tool` で検索ツールを公開、`mode=auto` で毎回呼び出し前に自動検索しコンテキスト注入；起動時ディレクトリ取り込み対応 |
| Mem0 長期記憶 | `demo.agent.long-term-memory.*` | アプリ層で `Mem0Client` を統合し userId ごとに上限付きキャッシュでストアインスタンスを保持；`mode=record/retrieve/both` で呼び出し前に検索注入、終了後に会話記録 |
| サンドボックスとファイルシステム | `demo.agent.filesystem.*` | `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote` に対応；統一 `isolation-scope`（デフォルト `USER` マルチテナント分離）；旧 `demo.agent.sandbox-enabled` 互換 |
| スキルマーケット | `demo.agent.skills.market.*` | 公式 Git / MySQL / PostgreSQL スキルリポジトリに対応；DB リポジトリは自動テーブル作成しないため先に `db/schema-skill-mysql.sql` または `db/schema-skill-postgresql.sql` を実行 |
| スキル自己学習と整理 | `demo.agent.skills.learning.*` | スキル管理ツール、昇格ゲート（`reject-all` / `local`）、環境／カナリア／ホワイトリストフィルタ；バックグラウンド整理は常駐メンテナンス Agent が実行 |
| 外部チャネル | `demo.channel.*` | 飛書（Feishu）／釘釘（DingTalk）／GitHub／GitLab／企業微信（WeCom）に対応；コールバックパス `/api/channels/**` はデフォルト公開（各チャネル側で署名検証）、有効時は `GatewayBootstrap` がゲートウェイを起動 |

#### 6.2 SDK コア機能

| 機能 | エントリ / 設定 | 説明 |
| - | - | - |
| 構造化出力 | `POST /api/chat/structured` | リクエスト `{sessionId, input, schema}` に対し JSON Schema に従った `{runId, replyId, data}` を同期返却；非同期 run キューや履歴テーブルは経由しない |
| モデルフォールバック | `demo.model.fallback.*` | 主モデルのリトライ失敗時に公式 `fallbackModel` へ自動切替；予備モデルは起動時に検証し不正時は即失敗 |
| マルチモーダルメッセージ | 添付アップロード + `attachmentIds` | 画像 → `ImageBlock(Base64)`、音声／動画 → `DataBlock(Base64)`、テキスト系は切り詰めてインライン展開 |
| ツールグループ | `demo.agent.tool-groups.*` | グループ単位でツールを有効化（`META` / `SKILL` グループ対応）；有効時はメタツール `reset_equipped_tools` を自動登録 |
| リクエスト単位ツール | `POST /api/chat/runs` の `requestTools` | 単一リクエストでツール Schema を渡し、`RequestToolProvider` と `RuntimeContext` 経由で当該 run 限定で注入 |
| 外部実行ツール | `demo.agent.external-tools.enabled=true` | サンプルツール `external_sync` 呼び出し時に一時停止して `external_execution_required` を送出；次回リクエストの `externalExecutions` で結果を返して再開 |
| 内蔵ミドルウェア | `demo.agent.middleware.final-answer-filter-enabled` | 設定に応じて公式の最終回答フィルタミドルウェアを有効化 |
| 6 段階権限モード | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Redis セッション・分散ストア | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | `JedisPooled` を共有；Redis セッション状態保存と `RedisDistributedStore` に対応；`demo.run.rate-limit-backend=redis` でマルチノード対応スライディングウィンドウレート制限を有効化 |
| マルチテナント分離 | `demo.agent.filesystem.isolation-scope=USER` | ユーザー単位でワークスペースを分離；`remote` モードは分散ストレージ必須、`kubernetes` モードは `warm-pool-name` 必須 |

#### 6.3 エンジニアリング機能

- **Redis レート制限**：`docker-compose.yml` にヘルスチェック付き Redis サービスを内蔵し、`scripts/dev-up.sh` は Kafka と Redis の両方が準備完了するまで待機します。`demo.run.rate-limit-backend=redis` は Lua ZSET スライディングウィンドウを用いて複数ノード間でクォータを共有します（ノード間の時刻同期が必要）。
- **モデル設定のマルチノードブロードキャスト**：`demo.model.broadcast.enabled=true` の場合、専用の Kafka Topic で `SAVE/CLEAR/REFRESH` の軽量イベント（鍵は含まない）をブロードキャストし、各ノードが一意のコンシューマーグループで受信して DB を再読み込みしローカルモデルを更新します。
- **可観測性（Observability）**：`demo.observability.otel.enabled=true` で OTLP HTTP エクスポートを有効化（`service-name` / `timeout` 設定可能）；`demo.observability.metrics.prometheus-enabled=true` で `PrometheusMeterRegistry` を登録し Actuator 経由で `/actuator/prometheus` を公開します。
- **OSS 添付ストレージ**：`demo.attachment.storage=oss` で Alibaba Cloud OSS SDK による保存・取得・削除を行い、オブジェクトキーは `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}` となります。認証情報は環境変数または Git 無視対象ファイルからのみ注入します。
- **追加 API**：`POST /api/chat/structured`、`GET /api/chat/sessions/{sessionId}/pending-external-executions`。`POST /api/chat/runs` に任意フィールド `requestTools` と `externalExecutions` を追加。

## ディレクトリ構造

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

非同期 Run / SSE / Kafka / 可観測性関連の追加構造（`scaffold` 層配下）：

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

リソースディレクトリ：

- `starter/src/main/resources/application.yml`：すべての外部化設定（`demo.run.*` / `demo.retention.*` デフォルト値を含む）
- `starter/src/main/resources/application-docker.yml`：docker プロファイル例（Kafka アドレスと実行ロールのみ上書き）
- `starter/src/main/resources/db/`：データベース初期化スクリプト（`schema-*.sql`）
- `starter/src/main/resources/workspace-template/`：ワークスペーステンプレート（AGENTS.md、MEMORY.md、knowledge/、skills/、subagents/、tools.json）
- `starter/src/main/resources/skills/`：classpath スキルリポジトリのサンプル
- `starter/src/main/resources/static/`：内蔵チャット画面（`chat.html` / `chat.css` / `chat.js`）と管理画面（`admin.html` / `admin.css` / `admin.js`）、ビルド不要で JAR に同梱
- `docs/images/`：README 画面スクリーンショット（チャット画面と管理画面）
- リポジトリ直下 `docker-compose.yml`（Kafka KRaft のみ）、`.env.example`、`scripts/dev-up.sh`：ローカル依存構成と起動スクリプト

## コンポーネントとコードの対応

| 機能 | 実装箇所 | 説明 |
| - | - | - |
| Agent | `AgentConfiguration#harnessAgent` | `HarnessAgent.builder()` で組み立て、`destroyMethod = "close"` |
| メッセージとイベント | `EventPrinter`、`AgentDemoRunner#printMessageDemo`、`streamWithHitl` | `Msg` / `ContentBlock` および `AgentEvent` ストリーミングイベント |
| Middleware | `AuditLogMiddleware`、`StopOnAllDeniedMiddleware` | 5 つのフック：onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration`（`ModelConfigService` + `ModelProvider` + `ReloadableModel`） | DB `agentscope_model_config` 優先、`demo.model.*` フォールバック；AES-GCM 暗号化 Key；起動時読み込み＋ホットリフレッシュ；Key 不在時はオフライン説明モード |
| Permission System | `DemoPermissionPolicy`（デモ初期化）、`DeleteNoteTool#checkPermissions`、`JdbcPermissionStateStore` | ルール（ALLOW/ASK/DENY）＋モード＋ツール内蔵チェック＋HITL 確認；デフォルト権限テンプレートはデモ初期化に属し、権限コンテキストはセッション単位で永続化 |
| Tool | `WorkspaceTools`（アノテーション）、`DeleteNoteTool`（ToolBase） | `Toolkit` に登録、アノテーション方式では `RuntimeContext` を自動注入 |
| コンテキストと AgentState | `RuntimeContext`、`JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | `(userId, sessionId)` ごとに分離し、AgentState をトリミング後 `agentscope_sessions` へ永続化 |
| Harness アーキテクチャ | `AgentConfiguration#harnessAgent` | ReAct ループの上にワークスペース／メモリ／圧縮／ファイルシステム等の機能を重ねる |
| コンテキスト圧縮 | `CompactionConfig` + `ToolResultEvictionConfig` | メッセージ数がしきい値を超えると要約圧縮；巨大なツール結果はディスクへ退避しプレビューを返却 |
| ワークスペース Workspace | `WorkspaceInitializer` フック + `DemoWorkspaceInitializer` + `workspace-template/` | スキャフォールドは「Agent 構築前に準備完了させる」タイミングのみ定義；サンプルファイルはデモ初期化が複製 |
| メモリ Memory | `MemoryConfig` | 日次ログ `memory/YYYY-MM-DD.md` ＋長期記憶 `MEMORY.md` |
| ファイルシステム Filesystem | `LocalFilesystemSpec`（デフォルト） | Overlay セマンティクス＋`ROOTED` パス制限＋設定可能なシェルタイムアウト／出力上限 |
| サンドボックス Sandbox | `DockerFilesystemSpec`（`sandbox-enabled=true`） | コンテナ内でファイル操作とシェルを隔離実行、`IsolationScope.USER` |
| サブ Agent Subagent | `workspace-template/subagents/researcher.md`、`SubagentDeclaration` | ワークスペース宣言＋コード宣言の `reviewer`＋内蔵 `general-purpose` |
| スキル Skill | `workspace-template/skills/weekly-report`、`resources/skills/code-explainer` | ワークスペース自動検出＋`ClasspathSkillRepository` |
| プランモード Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` および `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`、`SendOptions` |

## Spring による管理方式

すべてのコンポーネントを Spring Bean として管理しており、将来の差し替えや拡張モジュール追加が容易です：

- モデル：`ModelConfiguration` により一括組み立て：
  - `ModelConfigService` が起動時に DB `agentscope_model_config` を読み込み（有効レコードがあれば優先し空フィールドは `demo.model.*` を継承、なければ全体が `demo.model.*` へフォールバック）、検証・API Key 復号・モデル初期化を実施；
  - `ModelProvider` が `ModelStrategy` レジストリ経由でベンダー実装を選択してモデルクライアントをキャッシュ：`provider=dashscope` は `DashScopeChatModel`、`provider=openai` は `OpenAIChatModel`（`base-url` 必須）。具体的な戦略は `@Component` で自動スキャン登録され、`ModelConfiguration` は戦略リストのみを注入するため、新ベンダー追加時に `ModelConfiguration` や `ModelProvider` の変更は不要；
  - `ReloadableModel` が `Model` を実装し唯一の `Model` Bean として `HarnessAgent` に注入；`ModelConfigService#refresh()` 呼び出し時に内部モデルをアトミック置換し、失敗時は旧モデルを保持；
  - `SensitiveTextCipher`（`scaffold.common.crypto` 汎用ユーティリティ）が DB の API Key を AES-256-GCM（`ENC1:` プレフィックス）で暗号化し、ログや `toString` にはマスク済みサマリーのみ出力；
  - `ModelConfigController`（`scaffold.controller.model`）が `/api/model/config` の参照・更新・削除・リフレッシュ API を提供し、レスポンスではマスク済み Key のみ返却。
- マルチノードデプロイ：`Model` は各ノードのプロセス内でのみキャッシュされ、DB 設定が共有真実源です。現在の保存・`/refresh` API はリクエストを受信したノードのみをホット更新します。ノード間通知とローカル検証手順は「1.4 マルチノード `/refresh` と MQ アダプター補足」を参照してください。
- ツール：`WorkspaceTools` と `DeleteNoteTool` を Bean として `harnessAgent` メソッドへ注入し、同一 `Toolkit` へ登録。
- ミドルウェア：`AuditLogMiddleware` と `StopOnAllDeniedMiddleware` を Bean 管理し、必要に応じて増減可能。
- 権限：デフォルトの `PermissionContextState` テンプレートは任意の Bean として提供され、デモ層は `DemoPermissionConfiguration` + `DemoPermissionPolicy` により `demo.agent.permission-mode` に基づいて構築します。スキャフォールド層自体はデモ用ルールを内蔵せず、Bean 未提供時は「空ルール＋DEFAULT モード」の中立テンプレートを使用します。
- 状態と権限：`AgentStateStore` の Bean チェーンは `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore` となっており、`JdbcPermissionStateStore` と同一の `DataSource`（デフォルト SQLite）を共有します。
- ワークスペース：`AgentConfiguration` は任意の `WorkspaceInitializer` フックを通じて `HarnessAgent` 構築前にワークスペースを準備します。デモ層の `DemoWorkspaceInitializer` はコンテナ起動時にサンプルテンプレートを複製（既存ファイルは上書きしない）するため、オフラインモードでも完全なワークスペースを確認できます。フック未提供時、スキャフォールドはディレクトリ作成のみ行います（本番では事前準備が一般的）。
- Harness 機能スイッチ：`compaction-enabled`、`memory-enabled`、`plan-mode-enabled`、`skills-enabled`、`subagents-enabled`、`sandbox-enabled`。

## データベース永続化（デフォルト SQLite、複数 DB 対応）

### 初期化とテーブル構造

**DDL 文は Java コード内で組み立てず**、`starter/src/main/resources/db/schema-*.sql` に一元管理してデプロイ担当者が初回起動前に実行します（前述「0.1 データベース初期化とバックアップ」参照）。アプリはテーブル存在確認のみを行い、欠損時は即失敗します。

| テーブル | 管理者 | 内容 |
| - | - | - |
| `agentscope_sessions` | 公式 `JdbcAgentStateStore`（`agentscope-extensions-jdbc`） | AgentState 等の状態 JSON を `(session_id, state_key, item_index)` で保存、`version` 列による CAS 楽観ロック対応 |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | `(user_id, session_id)` を主キーに権限モード `mode` と完全な `PermissionContextState` JSON（ルール＋作業ディレクトリ）を保存、`updated_at` は更新タイムスタンプ（epoch ミリ秒） |
| `agentscope_model_config` | `JdbcModelConfigStore` | 単一のデフォルトモデル設定（`id=1` 固定）；空フィールドは `demo.model.*` を継承、`api_key_encrypted` は `ENC1:` プレフィックス付き AES-256-GCM 暗号文のみ保存、`updated_at` は更新タイムスタンプ（epoch ミリ秒） |
| `agent_run` | `JdbcAgentRunStore` | 長時間 run の状態（`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`）、リース `lease_owner/lease_until`、`attempt` フェンシング、`cancel_requested`、冪等キー、使用量サマリー；`(user_id, idempotency_key)` と `(session_id, active_key)` の一意制約で冪等性と 1 セッション 1 アクティブを保証 |
| `conversation_message` | `JdbcConversationMessageStore` | セッションの入力／アシスタントメッセージ、`content_encrypted` は `ENC1:` 暗号文のみ保存；`(session_id, created_at)` インデックスによりカーソルページング・保持クリーンアップ・履歴 API をサポート |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | 管理画面のランタイム上書き項目（システムプロンプト、圧縮スイッチとしきい値、無効化ツール／スキル）、すべて文字列 K-V で保存し Agent 生成のたびに読み込み |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | 管理画面で追加したカスタム HTTP ツール：説明、入力 JSON Schema、HTTP メソッド、URL テンプレート、静的ヘッダー、タイムアウト、有効フラグ |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | 管理画面で追加したカスタムスキル：説明＋Markdown 本文＋有効フラグ；内蔵スキルと同名の場合は実行時に内蔵を上書き |
| `agentscope_attachment` | `JdbcAttachmentStore` | チャット添付メタデータ：元ファイル名、MIME、サイズ、ストレージ戦略、ロケーションキー；バイト本体は `AttachmentStorage` 戦略（現状はローカル固定ディレクトリ）が管理 |

`agentscope_sessions` のテーブル構造は使用中の `agentscope-extensions-jdbc` バージョンのダイアレクトと一致している必要があります（SQL ファイル冒頭に記載）。拡張バージョン更新時は併せて確認してください。SQLite のデフォルトファイルは `.agentscope/agentscope.db` で、バックアップと復元手順は「0.1 データベース初期化とバックアップ」を参照してください。

### 設定

データソース設定は `application.yml` に記述します：

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- 起動時に SQLite データベースファイルの親ディレクトリを自動作成します（ディレクトリのみ、テーブル作成は行いません）。
- SQLite コネクションプールは単一接続（`maximumPoolSize=1`）に固定し、複数接続の同時書き込みによる `SQLITE_BUSY` を防止します。

### SQL 管理規約

- **DDL**：`resources/db/schema-*.sql` にのみ存在させ、Java コード内には `CREATE / ALTER / DROP` などの DDL 文を記述しません。
- **DML**：`PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` の定数に完全な SQL として集約定義（メソッド内文字列連結禁止）し、すべて `?` プレースホルダー＋`PreparedStatement` でバインドします。
- **公式ストレージ**：`agentscope_sessions` の DML は `agentscope-extensions-jdbc` のダイアレクト実装が管理（内部もすべてプリペアドステートメント使用）しており、本プロジェクトでは再実装しません。
- **クロス DB 書き込み**：権限テーブルとモデル設定テーブルの書き込みは「トランザクション内で先に `UPDATE`、0 件なら `INSERT`」という汎用方式を採用し、DB 固有の upsert 構文に依存しません。

### AgentState 永続化設定とトリミング

Harness は実行時にコンテキスト圧縮（`triggerMessages=30`、`keepMessages=10`）を行いますが、圧縮無効・圧縮失敗・コンテキスト異常増大時の状態 JSON 肥大化を防ぐため、永続化層にも保護策を追加しています：

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **トリミング実行条件**：`context` が `context-keep-messages` を超えた場合のみ動作し、`save` と `saveIfVersion` の双方に適用され読み取り時には行いません。上限以内の状態はそのまま保存され、`0` でトリミングを無効化できます。
- **トリミング規則**（`TrimmingAgentStateStore`）：メッセージ内容を変更せず選択のみ行います。最新の compaction 要約メッセージ＋直近 N 件のメッセージを保持し、予算内で直近の user メッセージを極力残します。また孤立したツール結果を残さないよう、トリミング後の末尾区間が TOOL メッセージから始まらないようにします。thinking ブロックと要約本文はそのまま保持します。
- **保持されるフィールド**：`permissionContext`、`toolContext`、`tasksContext`、`planModeContext`、`summary`、`replyId`、`curIter`、`shutdownInterrupted` 等はすべてそのまま保持されます。本プロジェクトはプランモード・タスクリスト・サブ Agent を有効化しているため、トリミングは `context` のみを差し替え、これらを消去して実行状態復元を壊すことはありません。
- **バージョン機能**：`TrimmingAgentStateStore` は `supportsVersioning` / `getVersioned` / `saveIfVersion` を完全に委譲し、ラップによって CAS 楽観ロックが失われないようにします。

### 読み書きフロー

1. **新規セッション**：`getVersioned` で `agent_state` が見つからない場合、まず権限テーブルを検索します。それでも不在ならデモ層提供の `PermissionContextState` Bean（`DemoPermissionConfiguration` / `DemoPermissionPolicy` が `demo.agent.permission-mode` に基づき構築）をデフォルト権限として用い、version=0 の初期 AgentState を返します。
2. **権限変更の永続化**：`/perm` でのモード切替や HITL 確認による ALLOW ルール追加後にフレームワークが `agent_state` を保存すると、`PermissionAwareAgentStateStore` が保存成功（CAS 成功含む）後に `permissionContext` を権限テーブルへ同期書き込みします。`saveIfVersion` の競合失敗時は同期しません。
3. **既存セッション**：`agent_state` 読み込み後、再起動で静的なデフォルトテンプレートに上書きされないよう権限テーブルを正として権限コンテキストを書き戻します。`agent_state` のみで権限テーブルにレコードがない過去データは権限テーブルへ補完書き込みし、権限コンテキストが空の過去データはデフォルトテンプレートで補完します。
4. **セッション削除**：`delete(userId, sessionId)` は `agent_state` と権限テーブルレコードの双方を削除します。
5. **`builder.permissionContext` を設定しない理由**：AgentScope 2.0.5 の `ReActAgent` は初回セッション読み込み時に builder へ初期権限が渡されていると DB の権限を上書きしてしまいます。デコレーターで新規セッションにのみ初期権限を注入することで、`BYPASS` などの実行時変更が再起動後も維持されます。

### 他データベースへの切り替え

1. `spring.datasource.*` を対象データベースの URL／ドライバ／ユーザー名／パスワードへ差し替え、`starter/pom.xml` に対応する JDBC ドライバ依存関係を追加します；
2. 対応する初期化スクリプトでテーブルを作成します：本リポジトリには `db/schema-mysql.sql` を同梱しています。PostgreSQL / H2 等を使う場合は同スクリプトを参考に対象ダイアレクトへ列型を調整して実行してください（`agentscope_sessions` のテーブル構造は公式拡張ダイアレクトと一致させる必要があります）。

- AgentState：公式 `AbstractJdbcDialect` が SPI で SQLite / MySQL / PostgreSQL / H2 を自動判別し、対応ダイアレクトで `agentscope_sessions` を読み書きします。
- 権限テーブル：`JdbcPermissionStateStore` の SQL はクロス DB 汎用構文であり、列型は各 `schema-*.sql` で DB ごとに選択します（MySQL `LONGTEXT`、H2 `CLOB`、SQLite/PostgreSQL `TEXT`）。
- モデル設定テーブル：`JdbcModelConfigStore` も同様にクロス DB 汎用 SQL です。`stream` / `enabled` は SQLite/MySQL では `INTEGER` / `TINYINT` のブール表現を使用しており、他 DB ではダイアレクトに応じて `BOOLEAN` へ調整できます。

### テスト

```bash
mvn -pl starter test
```

テスト DB はデプロイ時のテーブル作成手順を再現するため、先に `db/schema-sqlite.sql` で初期化します（アプリは自動建表しません）：

- `SqlitePersistenceTest`：公式ダイアレクト自動判別、AgentState CRUD＋CAS バージョン管理、権限テーブル CRUD、再起動復元とデフォルト権限分離。
- `TrimmingAgentStateStoreTest`：上限超過トリミング、上限内そのまま保存、要約保持、直近 user 保持、TOOL 末尾クリーンアップ、トリミング無効化、バージョン委譲と CAS 透過。
- `HarnessAgentPersistenceIntegrationTest`：実際の `HarnessAgent` で権限モード切替・AgentState 変更後、Agent を再構築して SQLite から復元。
- `PersistenceConfigurationTest`：Spring 組み立て（SQLite データソース、初期化スクリプトによるテーブル作成、Store Bean 読み書きと CAS、`agentscope.state.*` 設定によるトリミング制御、テーブル欠損時の即失敗メッセージ）。
- `SensitiveTextCipherTest`：汎用 AES-GCM 暗号化・復号の往復、ランダム IV、誤った鍵／改ざん暗号文、鍵未設定、平文と不正引数の拒否。
- `JdbcModelConfigStoreTest`：モデル設定テーブル CRUD、nullable フィールド、テーブル欠損時の即失敗メッセージ。
- `ModelConfigServiceTest`：DB 優先とフィールド継承、無効／レコード不在時の `demo.model.*` フォールバック、オフラインモード、ホットリフレッシュ成功と失敗時の旧モデル保持、保存時の暗号化／保持／クリア、不正設定拒否。
- `ModelConfigurationTest`：Spring 組み立て起動時の DB 設定読み込み、オフライン起動、テーブル欠損時の即失敗。
- `ModelProviderTest`：戦略選択、カスタム戦略登録、ベンダー固有バリデーション、同一設定でのノード内キャッシュ再利用、異なる Provider インスタンス間の分離。
- `ModelConfigControllerTest`：HTTP API の参照・更新・リフレッシュ・削除、マスク応答、不正パラメータ 400、オフライン状態応答。
- 拡張機能テスト：`McpToolsConfigFactoryTest`、`RagComponentsTest`、`LongTermMemoryTest`、`SkillComponentsTest`、`ChannelGatewayLifecycleTest`、`ToolAdvancedTest`、`AgentFactoryToolGroupTest`、`StructuredOutputServiceTest`、`ChatStructuredControllerTest`、`RunInputMetadataCodecExtendedTest`、`ChatRunServiceExtendedTest`、`PermissionLevelSixModesTest`、`RateLimiterTest`、`SandboxFilesystemSpecFactoryTest`、`ModelFallbackAndBroadcastTest`、`OssAttachmentStorageTest`。
- 非同期 run / SSE テスト（デフォルトですべてメモリキュー・メモリイベントログを使用し、外部 Kafka やネットワークに依存しません）：
  - `RunStateMachineTest`、`JdbcAgentRunStoreTest`、`JdbcConversationMessageStoreTest`：run 状態遷移、CAS／リース／冪等一意制約、メッセージ暗号化・復号、カーソルページング；
  - `ChatRunServiceTest`：作成／冪等再送／冪等競合／1 セッション 1 アクティブ 409／アクティブ上限 429／レート制限 429、エンキュー失敗収束、キャンセル冪等、履歴ページング、所有者チェック；
  - `RunWorkerTest`、`RunWorkerCancelTest`、`RunLeaseManagerTest`、`RunReaperTest`：イベントマッピング、終了順序、タイムアウト、キャンセル、部分出力保存、リース更新／フェンシング、Reaper による期限切れリース回収と滞留コマンド再送；
  - `RunEventPublisherTest`：差分結合ウィンドウ／文字数しきい値、イベント順序、終了クローズ、書き込み失敗リトライとスキップ；
  - `RunSseServiceTest`：offset 再生＋tail、`Last-Event-ID` 優先順位、カーソル 400/410、id なしハートビート、切断時に run をキャンセルしない挙動、終了イベント合成と DB フォールバック、ストリーム中例外の `run_failed` 変換；
  - `ChatRunControllerTest`：WebTestClient による作成 202/200、参照、キャンセル 202/200、履歴ページング、認証 401／所有者 404、SSE レスポンスヘッダー、ストリーム開始前 JSON エラーの網羅；
  - `WorkerLifecycleTest`：起動・停止の冪等性、グレース期間待機、タイムアウト時に終了状態を書かずリースを解放して `QUEUED` に戻す挙動、Reaper／キューの起動停止；
  - `SessionRetentionServiceTest`、`RunPropertiesTest`：保持クリーンアップのバッチ削除とアクティブ run 保護、設定デフォルト値／kebab-case バインディング／不正値バリデーション。

実 Kafka クラスタ結合テスト（`RunSseKafkaIT`）はデフォルトでスキップされます。ローカル Compose Kafka を起動したうえで明示的に有効化できます：

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## 補足

- DB `agentscope_model_config` に有効設定がなく Spring プロパティ `demo.model.api-key` も空（デフォルトのプレースホルダーは `DASHSCOPE_API_KEY` を参照）の場合、`ModelConfigService` はモデル未アクティブとマークし、`ReloadableModel` はそのまま `Model` Bean として `HarnessAgent` に注入されます。アプリ自体は起動してワークスペースを初期化し、コード構造を把握しやすいようオフラインコンポーネントマップを出力します。この状態で実際にモデルを呼び出すと設定案内付きの例外をスローし、設定を補完して `ModelConfigService#refresh()` を呼べばアトミックに利用可能なモデルへ切り替わります。
- ワークスペース・状態・メモリはデフォルトで起動ディレクトリ配下の `.agentscope/` に生成されます（`.gitignore` 登録済み）。
- デモワークスペーステンプレート（`resources/workspace-template/`）とサンプルワークスペース初期化（`DemoWorkspaceInitializer`）はデモ用コンテンツです。本番環境では事前にワークスペースファイルを用意するか、`org.example.demo` パッケージを削除してください。
- API の使用法は AgentScope Java 2.0.5 に厳密に準拠しています（公式ドキュメント：<https://java.agentscope.io/v2.0.5/zh/docs/quickstart>）。
