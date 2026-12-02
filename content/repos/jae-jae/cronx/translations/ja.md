[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

高度な機能を備えたクロスプラットフォームの軽量タスクスケジューラー。

> 🌟 **おすすめ**: [OllaMan](https://ollaman.com/) - 強力な Ollama AI モデルマネージャー。

## 概要

Cronx は、スケジュールされたタスクの管理を簡素化するために設計されたクロスプラットフォームの軽量タスクスケジューラーです。Go で構築されており、エンタープライズグレードの機能を備えたモダンで効率的なタスク自動化ソリューションを提供します。

### 主な機能

- **🚀 クロスプラットフォーム対応**: Linux、macOS、Windows、Docker 環境でシームレスに動作
- **📝 シンプルな設定**: タスクの定義と管理が容易な YAML ベースの設定ファイル
- **⏰ 柔軟なスケジューリング**: 標準的な cron 式、事前定義スケジュール（`@daily`、`@hourly`）、間隔ベース（`@every 30s`）に対応
- **🔄 スマートな同時実行制御**: 3 つの同時実行ポリシー（複数インスタンス許可、実行中ならスキップ、実行をキューイング）
- **⚡ リトライ機構**: 失敗したタスクに対する試行回数と待機時間を設定可能な自動リトライ
- **⏱️ タイムアウト管理**: タスクの最大実行時間を設定して暴走プロセスを防止
- **📊 リアルタイム監視**: ライブのステータス監視とヘルスチェックのための組み込み HTTP API サーバー
- **📁 出力管理**: タスクの出力を特定のログファイルにリダイレクトして整理
- **🌍 タイムゾーン対応**: 指定したタイムゾーンでタスクを実行する設定が可能
- **🔧 環境変数**: グローバルおよびタスク固有の環境変数をサポート
- **🏃 ワンタイム実行**: スケジュールせずにテスト目的でタスクを即時実行
- **📋 タスク検証**: デプロイ前にエラーを検出する組み込み設定バリデーション
- **🐳 Docker 対応**: 容易なデプロイのための公式 Docker イメージと Docker Compose サポート
- **🔍 バージョン管理**: 開発ビルドサポート付きの Git タグからの自動バージョン検出

## インストール

次のいずれかの方法で Cronx をインストールできます:

### `go install` を使用

Go がインストールされていることを確認し、次のコマンドを実行します:

```shell
go install github.com/jae-jae/cronx@latest
```

### GitHub Releases からダウンロード

または、GitHub の [リリースページ](https://github.com/jae-jae/cronx/releases) からビルド済みバイナリをダウンロードできます。お使いの OS に合ったバージョンを選択してバイナリをダウンロードし、システムの `PATH` に追加してください。

### Docker を使用

GitHub Container Registry の公式イメージを使用して Docker で Cronx を実行できます:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Docker Compose を使用

より簡単にデプロイするには Docker Compose を使用できます。`docker-compose.yml` ファイルを作成します:

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

次に実行します:

```shell
docker-compose up -d
```

コンテナを起動した後、ステータス監視用の HTTP API にアクセスできます:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## 使い方

cron タスクを実行する:

```shell
cronx
```

設定ファイルのパスを指定する:

```shell
cronx -c cronx.yaml
```

主にテスト目的でタスクを 1 回だけ実行する:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

設定されたすべてのタスクとそのスケジュールを一覧表示する:

```shell
cronx list
```

実行中およびキュー待ちのタスクのステータスを確認する（`cronx` デーモンが起動している必要があります）:

```shell
cronx status
```

設定ファイルを検証する:

```shell
cronx validate
```

バージョン情報を表示する:

```shell
cronx version
```

### PM2 によるバックグラウンド実行

本番環境では、PM2 を使用して Cronx をバックグラウンドサービスとして実行できます:

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## 設定

設定ファイル `cronx.yaml` は、タスクとそのスケジュールを定義するために使用します。デフォルトでは、Cronx は現在のディレクトリからこのファイルを探します。

### 基本設定

基本設定の例を以下に示します:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### 完全な設定

より完全な設定の例を以下に示します:

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### 設定項目の説明

次の表は、`cronx.yaml` 設定ファイルで使用されるフィールドを説明しています:

| フィールド                            | デフォルト                 | 説明                                          |
| ------------------------------------- | -------------------------- | --------------------------------------------- |
| settings                              |                            | グローバル設定                                |
| settings.timezone                     | (現在のサーバータイムゾーン) | cron ジョブのタイムゾーンを設定               |
| settings.log_path                     |                            | cronx 出力用の任意ログファイルパス            |
| settings.api_port                     | 8665                       | ステータス監視用 HTTP API サーバーのポート    |
| env                                   |                            | グローバル環境変数                            |
| tasks                                 |                            | スケジュールされたタスク一覧                  |
| tasks.[taskID]                        |                            | 一意のタスク ID                               |
| tasks.[taskID].schedule               |                            | cron 式                                       |
| tasks.[taskID].dir                    | (現在の作業ディレクトリ)   | コマンド実行用ディレクトリ                    |
| tasks.[taskID].commands               |                            | コマンドのリスト                              |
| tasks.[taskID].env                    |                            | 現在のコマンド用の環境変数                    |
| tasks.[taskID].output                 |                            | タスク出力をファイルへリダイレクト            |
| tasks.[taskID].timeout                |                            | タスクのタイムアウト時間（例: `"1h"`, `"30m"`） |
| tasks.[taskID].concurrency            | `"allow"`                  | 同時実行ポリシー: `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                            | 失敗時ハンドリング設定                        |
| tasks.[taskID].on_failure.retries     | 0                          | 失敗時のリトライ回数                          |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                     | リトライ試行間の待機時間                      |

### 同時実行ポリシー

- **allow**: 同じタスクの複数インスタンスを同時に実行することを許可（デフォルト）
- **skip**: タスクが既に実行中の場合は実行をスキップ
- **queue**: 現在の実行が終了するまで新しい実行をキューに入れる

### 高度なタスク制御

- **タイムアウトサポート**: タスクの最大実行時間を設定
- **リトライ機構**: 失敗したタスクを設定可能な待機時間で自動リトライ
- **出力リダイレクト**: タスクの出力を特定のログファイルにリダイレクト
- **同時実行管理**: 同時実行の処理方法を制御

## ステータス監視

cronx は、デーモンと自動的に起動する HTTP API サーバーを通じてリアルタイムのステータス監視を提供します。

### 設定

設定ファイルに API ポートを追加します:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### 使い方

1. **`cronx` デーモンを起動**（これにより API サーバーも起動します）:
   ```shell
   cronx -c cronx.yaml
   ```

2. **別のターミナルからステータスを確認**:
   ```shell
   cronx status -c cronx.yaml
   ```

### API エンドポイント

HTTP API は次のエンドポイントを提供します:

- `GET /status` - 詳細なタスクステータス情報を取得
- `GET /health` - ヘルスチェックエンドポイント

API の使用例:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### ステータス情報

`status` コマンドは以下を表示します:
- **実行中のタスク**: インスタンス ID、開始時刻、経過時間を含む現在実行中のタスク
- **キュー待ちのタスク**: 待機時間を含むキュー内で待機中のタスク（`concurrency: "queue"` 使用時）
- **リアルタイム更新**: 実行中の `cronx` デーモンからのライブデータ

## Cron 式

詳細なドキュメントは [robfig/cron ドキュメント](https://pkg.go.dev/github.com/robfig/cron) を参照してください。

cron 式はスペースで区切られた 6 つのフィールドで構成されます:

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### 事前定義スケジュール

cron 式の代わりに事前定義スケジュールを使用できます:

| 指定                   | 説明                                       | 同等の式        |
| ---------------------- | ------------------------------------------ | --------------- |
| @yearly (または @annually) | 年 1 回実行、1 月 1 日 0 時 0 分       | 0 0 0 1 1 \*    |
| @monthly               | 月 1 回実行、毎月 1 日 0 時 0 分           | 0 0 0 1 \* \*   |
| @weekly                | 週 1 回実行、土曜/日曜の深夜 0 時          | 0 0 0 \* \* 0   |
| @daily (または @midnight) | 日 1 回実行、深夜 0 時                  | 0 0 0 \* \* \*  |
| @hourly                | 毎時 1 回実行、毎時 0 分                   | 0 0 \* \* \* \* |

### 間隔指定

固定間隔でジョブを実行するようスケジュールすることもできます:

```shell
@every <duration>
```

ここで "duration" は `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration) が受け付ける文字列です。

例えば、`@every 1h30m10s` は 1 時間 30 分 10 秒ごとに実行されるようジョブをスケジュールします。

注: この間隔にはジョブの実行時間は含まれません。ジョブの実行に 3 分かかり、5 分ごとに実行するようスケジュールされている場合、実行間の待機時間は 2 分になります。

## ソースからのビルド

### 前提条件

- Go 1.24 以降
- Make（任意）

### ビルドコマンド

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## 関連プロジェクト

- [robfig/cron](https://github.com/robfig/cron)
