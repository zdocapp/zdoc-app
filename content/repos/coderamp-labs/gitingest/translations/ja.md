# Gitingest

[![Gitingest トップページのスクリーンショット](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

あらゆる Git リポジトリを LLM 向けのプロンプトに最適化されたテキストデータ（ingest）に変換します。

任意の GitHub URL で `hub` を `ingest` に置き換えるだけでも、対応するダイジェストにアクセスできます。

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Chrome 拡張機能](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Firefox アドオン](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 機能

- **簡単なコードコンテキスト取得**：Git リポジトリの URL またはディレクトリからテキストダイジェストを取得
- **スマートなフォーマット**：LLM プロンプト向けに最適化された出力形式
- **統計情報の出力**：
  - ファイルおよびディレクトリ構造
  - 抽出データのサイズ
  - トークン数
- **CLI ツール**：シェルコマンドとして実行可能
- **Python パッケージ**：コード内にインポートして利用可能

## 📚 動作要件

- Python 3.8+
- プライベートリポジトリの場合：GitHub Personal Access Token (PAT)。[**こちら**からトークンを生成できます！](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 インストール

Gitingest は [PyPI](https://pypi.org/project/gitingest/) で公開されています。
`pip` を使ってインストールできます：

```bash
pip install gitingest
```

または、セルフホスティング用のサーバー依存関係を含める場合は：

```bash
pip install gitingest[server]
```

ただし、インストールには `pipx` を使用することをおすすめします。
お好みのパッケージマネージャーを使って `pipx` をインストールできます。

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

pipx を初めて使用する場合は、次を実行してください：

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 ブラウザ拡張機能の使い方

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Chrome ウェブストアから Gitingest 拡張機能を入手"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Chrome ウェブストアで入手可能" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Firefox アドオンから Gitingest 拡張機能を入手"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Firefox 用アドオンを入手" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Microsoft Edge アドオンから Gitingest 拡張機能を入手"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Edge アドオンから入手" /></a>
<!-- markdownlint-enable MD033 -->

拡張機能は [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension) でオープンソース公開されています。

リポジトリへの Issue や機能リクエストを歓迎します。

## 💡 コマンドラインでの使い方

`gitingest` コマンドラインツールを使用すると、コードベースを解析して内容のテキストダンプを作成できます。

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

プライベートリポジトリの場合は、`--token/-t` オプションを使用します。

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

デフォルトでは、`.gitignore` に記載されたファイルはスキップされます。これらのファイルもダイジェストに含める必要がある場合は `--include-gitignored` を使用してください。

デフォルトでは、ダイジェストは現在の作業ディレクトリのテキストファイル（`digest.txt`）に書き出されます。出力は次の 2 つの方法でカスタマイズできます：

- `--output/-o <filename>` を使用して特定のファイルに書き出す。
- `--output/-o -` を使用して `STDOUT` に直接出力する（他のツールへのパイプ処理に便利です）。

その他のオプションや使い方の詳細は以下で確認できます：

```bash
gitingest --help
```

## 🐍 Python パッケージとしての使い方

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

プライベートリポジトリの場合は、トークンを渡すことができます：

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

デフォルトではファイルへの書き出しは行われませんが、`output` 引数で有効にできます。

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Jupyter Notebook での使い方

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

これは、Jupyter Notebook がデフォルトで非同期環境であるためです。

## 🐳 セルフホスト

### Docker を使用する

1. イメージをビルドします：

   ``` bash
   docker build -t gitingest .
   ```

2. コンテナを実行します：

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

アプリケーションは `http://localhost:8000` で利用可能になります。

ドメイン上でホストする場合は、環境変数 `ALLOWED_HOSTS` で許可するホスト名を指定できます。

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### 環境変数

アプリケーションは以下の環境変数で設定できます：

- **ALLOWED_HOSTS**：許可されたホスト名のカンマ区切りリスト（デフォルト："gitingest.com, *.gitingest.com, localhost, 127.0.0.1"）
- **GITINGEST_METRICS_ENABLED**：Prometheus メトリクスサーバーを有効化（任意の値を設定すると有効）
- **GITINGEST_METRICS_HOST**：メトリクスサーバーのホスト（デフォルト："127.0.0.1"）
- **GITINGEST_METRICS_PORT**：メトリクスサーバーのポート（デフォルト："9090"）
- **GITINGEST_SENTRY_ENABLED**：Sentry エラートラッキングを有効化（任意の値を設定すると有効）
- **GITINGEST_SENTRY_DSN**：Sentry DSN（Sentry が有効な場合は必須）
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**：パフォーマンスデータのサンプリングレート（デフォルト："1.0"、範囲：0.0-1.0）
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**：プロファイルセッションのサンプリングレート（デフォルト："1.0"、範囲：0.0-1.0）
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**：プロファイルライフサイクルモード（デフォルト："trace"）
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**：デフォルトの個人識別情報を送信（デフォルト："true"）
- **S3_ALIAS_HOST**：S3 リソースへアクセスするための公開 URL/CDN（デフォルト："127.0.0.1:9000/gitingest-bucket"）
- **S3_DIRECTORY_PREFIX**：S3 ファイルパスのオプションプレフィックス（設定した場合、すべての S3 パスの先頭にこの値が付与されます）

### Docker Compose を使用する

プロジェクトには `compose.yml` ファイルが含まれており、開発環境と本番環境の両方で簡単にアプリケーションを実行できます。

#### Compose ファイルの構造

`compose.yml` ファイルでは `&app-base` と `<<: *app-base` による YAML アンカーを使用して、サービス間で共有される共通設定を定義しています：

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### サービス

このファイルでは 3 つのサービスが定義されています：

1. **app**：本番サービス構成
   - `prod` プロファイルを使用
   - Sentry 環境を "production" に設定
   - `restart: unless-stopped` により安定稼働するよう構成

2. **app-dev**：開発サービス構成
   - `dev` プロファイルを使用
   - デバッグモードを有効化
   - ライブ開発用にソースコードをマウント
   - 高速な開発のためにホットリロードを使用

3. **minio**：開発用の S3 互換オブジェクトストレージ
   - `dev` プロファイルを使用（開発モードでのみ利用可能）
   - ローカル開発用の S3 互換ストレージを提供
   - アクセス方法：
     - API：ポート 9000 ([localhost:9000](http://localhost:9000))
     - Web コンソール：ポート 9001 ([localhost:9001](http://localhost:9001))
   - デフォルトの管理者認証情報：
     - ユーザー名：`minioadmin`
     - パスワード：`minioadmin`
   - 環境変数で設定可能：
     - `MINIO_ROOT_USER`：カスタム管理者ユーザー名（デフォルト：minioadmin）
     - `MINIO_ROOT_PASSWORD`：カスタム管理者パスワード（デフォルト：minioadmin）
   - Docker ボリュームによる永続ストレージを含む
   - バケットとアプリケーション固有の認証情報を自動作成：
     - バケット名：`gitingest-bucket`（`S3_BUCKET_NAME` で設定可能）
     - アクセスキー：`gitingest`（`S3_ACCESS_KEY` で設定可能）
     - シークレットキー：`gitingest123`（`S3_SECRET_KEY` で設定可能）
   - これらの認証情報は環境変数を通じて app-dev サービスに自動的に渡されます：
     - `S3_ENDPOINT`：MinIO サーバーの URL
     - `S3_ACCESS_KEY`：S3 バケットのアクセスキー
     - `S3_SECRET_KEY`：S3 バケットのシークレットキー
     - `S3_BUCKET_NAME`：S3 バケット名
     - `S3_REGION`：S3 バケットのリージョン（デフォルト：us-east-1）
     - `S3_ALIAS_HOST`：S3 リソースへアクセスするための公開 URL/CDN（デフォルト："127.0.0.1:9000/gitingest-bucket"）

#### 使用例

開発モードでアプリケーションを実行するには：

```bash
docker compose --profile dev up
```

本番モードでアプリケーションを実行するには：

```bash
docker compose --profile prod up -d
```

アプリケーションをビルドして実行するには：

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 コントリビューション

### 技術以外の貢献方法

- **Issue を作成する**：バグを見つけた場合や新機能のアイデアがある場合は、GitHub で [Issue を作成](https://github.com/coderamp-labs/gitingest/issues/new)してください。リクエストを追跡・優先順位付けするのに役立ちます。
- **広める**：Gitingest を気に入ったら、友人や同僚、SNS でぜひシェアしてください。コミュニティを成長させ、Gitingest をさらに良くする助けになります。
- **Gitingest を使う**：最高のフィードバックは実際の利用から生まれます！問題に遭遇したり改善のアイデアがあったりした場合は、GitHub で [Issue を作成](https://github.com/coderamp-labs/gitingest/issues/new)するか、[Discord](https://discord.com/invite/zerRaGK9EC) までお知らせください。

### 技術的な貢献方法

Gitingest はシンプルな Python と HTML のコードベースを採用しており、初めてのコントリビューターにも取り組みやすいプロジェクトを目指しています。コード作業でサポートが必要な場合は、[Discord](https://discord.com/invite/zerRaGK9EC) でご連絡ください。プルリクエストの作成手順の詳細は [CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。

## 🛠️ 技術スタック

- [Tailwind CSS](https://tailwindcss.com) - フロントエンド
- [FastAPI](https://github.com/fastapi/fastapi) - バックエンドフレームワーク
- [Jinja2](https://jinja.palletsprojects.com) - HTML テンプレート
- [tiktoken](https://github.com/openai/tiktoken) - トークン数推定
- [posthog](https://github.com/PostHog/posthog) - 高機能なアナリティクス
- [Sentry](https://sentry.io) - エラートラッキングとパフォーマンス監視

### JavaScript/FileSystemNode パッケージをお探しですか？

NPM の代替パッケージ 📦 Repomix もチェックしてみてください：<https://github.com/yamadashy/repomix>

## 🚀 プロジェクトの成長

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
