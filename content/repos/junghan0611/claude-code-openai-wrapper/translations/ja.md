# Claude Code OpenAI API Wrapper

あらゆる OpenAI クライアントライブラリで Claude Code を利用できるようにする OpenAI API 互換ラッパーです。**公式の Claude Agent SDK v0.1.36 を搭載**し、認証や機能が強化されています。

---

## ko ブランチ: Doom Emacs + gptel 連携

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **このセクションは `ko` ブランチフォーク固有の内容です。アップストリームの機能については以下を参照してください。**

このフォークは、OpenAI 互換 API 経由で Claude Code の定額サブスクリプションを利用したい **Doom Emacs + gptel** ユーザー向けに最適化されています。

### クイックスタート（gptel ユーザー向け）

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### gptel 設定（Emacs）

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### パフォーマンス最適化（ko ブランチ限定）

2 つの環境変数により、**約 57% 高速な応答**（10秒 → 4.3秒）を実現します：

| 変数 | デフォルト | 効果 |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | MCP/プラグインを無効化（-31%） |
| `CLAUDE_MINIMAL_TOOLS` | `true` | 8 つのコアツールのみを使用（-39%） |

**保持されるコアツール:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### ko ブランチの特徴

- **`flake.nix` による NixOS サポート**
- **パフォーマンス最適化**（Independent Mode、Minimal Tools）
- モード表示付きの**クリーンな起動バナー**
- 開発用の **bd (beads) Issue トラッキング**

### 関連ファイル

- gptel 設定: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Docker ランナー: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- アーキテクチャ: `docs/ARCHITECTURE_ANALYSIS.md`
- 変更履歴: `CHANGELOG.md`

---

## バージョン

**現在のバージョン:** 2.2.0
- **インタラクティブランディングページ:** ルート URL でライブエンドポイントテストが可能な API エクスプローラー
- **Anthropic Messages API:** OpenAI 形式と並ぶネイティブ `/v1/messages` エンドポイント
- **明示的な認証選択:** 認証制御用の新しい環境変数 `CLAUDE_AUTH_METHOD`
- **ツール実行の修正:** `enable_tools: true` が Claude Code ツールを正しく有効化するようになりました

**v1.x からのアップグレード**
1. 最新コードを取得: `git pull origin main`
2. 依存関係を更新: `poetry install`
3. サーバーを再起動 — 以上です！

**移行リソース:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - v2.0.0 の詳細な移行ステータス
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - 包括的な移行戦略と技術詳細

## ステータス

🎉 **本番環境対応** - すべてのコア機能が動作しテスト済みです：
- ✅ **公式 Claude Agent SDK v0.1.36** を使用したチャット補完エンドポイント
- ✅ ネイティブ互換性のための **Anthropic Messages API**（`/v1/messages`）
- ✅ ストリーミングおよび非ストリーミング応答
- ✅ OpenAI SDK との完全な互換性
- ✅ API エクスプローラー付きの**インタラクティブランディングページ**
- ✅ **マルチプロバイダー認証**（API キー、Bedrock、Vertex AI、CLI 認証）
- ✅ SDK オプションによる**システムプロンプトサポート**
- ✅ バリデーション付きのモデル選択サポート
- ✅ **デフォルトで高速** - OpenAI 互換性のためツールは無効（5〜10倍高速）
- ✅ 明示的に有効化した際のオプションのツール利用（Read、Write、Bash など）
- ✅ SDK からの**リアルタイムコスト・トークン追跡**
- ✅ リクエスト間で会話履歴を保持する**セッション継続性**
- ✅ 完全なセッション制御のための**セッション管理エンドポイント**
- ✅ ヘルスチェック、認証ステータス、モデルエンドポイント
- ✅ オートリロード付きの**開発モード**

## 機能

### 🔥 **コア API 互換性**
- OpenAI 互換の `/v1/chat/completions` エンドポイント
- Anthropic 互換の `/v1/messages` エンドポイント
- ストリーミングおよび非ストリーミング応答の両方をサポート
- OpenAI Python SDK およびすべての OpenAI クライアントライブラリと互換
- 自動的なモデル検証と選択

### 🛠 **Claude Agent SDK 連携**
- **公式 Claude Agent SDK** 連携（v0.1.18）🆕
- **リアルタイムコスト追跡** - SDK メタデータからの実コスト
- **正確なトークンカウント** - SDK からの入力/出力トークン数
- **セッション管理** - 適切なセッション ID と継続性
- **強化されたエラーハンドリング** - 詳細な認証診断付き
- **最新 SDK 機能** - 最新の機能と改善

### 🔐 **マルチプロバイダー認証**
- 認証方式の**自動検出**
- **Claude CLI 認証** - 既存の `claude auth` セットアップで動作
- **直接 API キー** - `ANTHROPIC_API_KEY` 環境変数
- **AWS Bedrock** - AWS 認証情報によるエンタープライズ認証
- **Google Vertex AI** - GCP 認証サポート

### ⚡ **高度な機能**
- SDK オプションによる**システムプロンプトサポート**
- **オプションのツール利用** - 必要に応じて Claude Code ツール（Read、Write、Bash など）を有効化
- **高速デフォルトモード** - OpenAI API 互換性のためデフォルトでツールを無効化
- オートリロード付き**開発モード**（`uvicorn --reload`）
- **対話型 API キー保護** - 自動生成トークンによるオプションのセキュリティ
- **包括的なロギング**およびデバッグ機能

### 🌐 **インタラクティブランディングページ**
- ルート URL（`http://localhost:8000/` ）の **API エクスプローラー**
- **ライブエンドポイントテスト** - 展開可能なアコーディオンでリアルタイムデータを取得
- **ライト/ダークテーマ切り替え** - localStorage に設定を保存
- **クリップボードへコピー** - クイックスタートコマンドをワンクリックでコピー
- **バージョンバッジ**および GitHub リンク

## クイックスタート

2 分以内に開始できます：

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **これだけです！** OpenAI 互換の Claude Code API が `http://localhost:8000` で稼働しています

## 前提条件

1. **Python 3.10+**: サーバーに必須（Python 3.10、3.11、3.12、3.13 をサポート）

2. **Poetry**: 依存関係管理用
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **認証**: 以下のいずれかの方法を選択してください：
   - **オプション A**: 環境変数を設定（推奨）
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **オプション B**: CLI 経由で認証
     ```bash
     claude auth login
     ```
   - **オプション C**: AWS Bedrock または Google Vertex AI を使用（設定セクションを参照）

> **注:** Claude Code CLI は SDK（v0.1.36+）に同梱されています。別途 Node.js や npm をインストールする必要はありません！

## インストール

1. リポジトリをクローンします：
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Poetry で依存関係をインストールします：
   ```bash
   poetry install
   ```

   これにより仮想環境が作成され、すべての依存関係がインストールされます。

3. 環境を設定します：
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## 設定

`.env` ファイルを編集します：

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **作業ディレクトリの設定**

デフォルトでは、Claude Code はラッパー自身のソースコードにアクセスしないよう**隔離された一時ディレクトリ**で実行されます。これにより、意図したワークスペースのみにアクセスを制限し、セキュリティを高めます。

**設定オプション：**

1. **デフォルト（推奨）**: 一時的な隔離ワークスペースを自動作成します
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **カスタムディレクトリ**: 特定のワークスペースディレクトリを指定します
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **.env ファイル経由**: `.env` ファイルに追加します
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**重要な注意点：**
- サーバー停止時に一時ディレクトリは自動的にクリーンアップされます
- これにより Claude Code が誤ってラッパー自身のコードを変更するのを防ぎます
- クロスプラットフォーム対応（Windows、macOS、Linux）

### 🔐 **API セキュリティ設定**

サーバーは安全なリモートアクセス向けに**対話型 API キー保護**をサポートしています：

1. **API キー未設定**: 起動時に「Enable API key protection? (y/N)」と表示されます
   - **No** を選択（デフォルト）: 認証なしでサーバーを起動します
   - **Yes** を選択: 安全な API キーを生成して表示します

2. **環境変数で API キーを設定済み**: プロンプトなしで設定済みの `API_KEY` を使用します

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**最適な用途：**
- 🏠 **ローカル開発** - 認証不要
- 🌐 **リモートアクセス** - 生成されたトークンで保護
- 🔒 **VPN/Tailscale** - リモートエンドポイントにセキュリティ層を追加

### 🛡️ **レート制限**

組み込みのレート制限により悪用を防ぎ、公正な利用を保証します：

- **Chat Completions**（`/v1/chat/completions`）: 10 リクエスト/分
- **デバッグリクエスト**（`/v1/debug/request`）: 2 リクエスト/分
- **認証ステータス**（`/v1/auth/status`）: 10 リクエスト/分
- **ヘルスチェック**（`/health`）: 30 リクエスト/分

レート制限は固定ウィンドウアルゴリズムを使用して IP アドレスごとに適用されます。上限を超えると、API は構造化されたエラーレスポンスとともに HTTP 429 を返します：

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

環境変数からレート制限を設定します：

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## サーバーの起動

1. Claude Code がインストールされ動作していることを確認します：
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. サーバーを起動します：

   **開発モード（推奨 - 変更時に自動リロード）：**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **本番モード：**
   ```bash
   poetry run python main.py
   ```

   **本番モードのポートオプション：**
   - デフォルト: ポート 8000（または `.env` の `PORT`）を使用
   - ポートが使用中の場合、利用可能な次のポートを自動的に検出
   - カスタムポートを指定: `poetry run python main.py 9000`
   - 環境変数で指定: `PORT=9000 poetry run python main.py`

## Docker

Docker コンテナ内でラッパーをビルドおよび実行します。

### ビルド

```bash
docker build -t claude-wrapper:latest .
```

### 実行

**本番環境：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**カスタムワークスペース付き：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**開発環境（ホットリロード）：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

実行: `docker-compose up -d` | 停止: `docker-compose down`

### 環境変数

| 変数 | 説明 | デフォルト |
|----------|-------------|---------|
| `PORT` | サーバーポート | `8000` |
| `MAX_TIMEOUT` | リクエストタイムアウト（秒） | `300` |
| `CLAUDE_CWD` | 作業ディレクトリ | temp dir |
| `CLAUDE_AUTH_METHOD` | 認証方式: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | 直接 API キー | - |
| `API_KEYS` | カンマ区切りのクライアント API キー | - |

### 管理

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### テスト

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## 使用例

### curl を使用する場合

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### OpenAI Python SDK を使用する場合

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## サポート対象モデル

2026 年 2 月時点までのすべての Claude モデルがサポートされています：

### Claude 4.6（最新 - 2026 年 2 月）
- **`claude-sonnet-4-6`** ⭐ ベストバリュー - 高速＋高知能、エージェンティック検索、1M トークンあたり $3/$15
- **`claude-opus-4-6`** 🎯 最高知能 - 200K/1M コンテキスト、128K 出力、適応型思考

### Claude 4.5 ファミリー（2025 年秋）
- **`claude-sonnet-4-5-20250929`** - コーディングに強い高速モデル
- **`claude-haiku-4-5-20251001`** ⚡ 最速 - 最小コストでフロンティア級の知能

### レガシーモデル
- `claude-opus-4-5-20251101` - Opus 4.5（2025 年 11 月）
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - 初期 4.0 ファミリー

**注:** `model` パラメータは SDK のモデル選択機能を通じて Claude Code に渡されます。

## セッション継続性 🆕

ラッパーは**セッション継続性**をサポートするようになり、複数のリクエスト間で会話コンテキストを維持できるようになりました。これは標準の OpenAI API を超える強力な機能です。

### 仕組み

- **ステートレスモード**（デフォルト）: 各リクエストは標準の OpenAI API と同様に独立しています
- **セッションモード**: `session_id` を含めることで、リクエスト間で会話履歴を維持します

### OpenAI SDK でセッションを使用する

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### curl でセッションを使用する

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### セッション管理

ラッパーはアクティブなセッションを管理するためのエンドポイントを提供します：

- `GET /v1/sessions` - アクティブな全セッションを一覧表示
- `GET /v1/sessions/{session_id}` - セッション詳細を取得
- `DELETE /v1/sessions/{session_id}` - セッションを削除
- `GET /v1/sessions/stats` - セッション統計を取得

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### セッション機能

- **自動有効期限**: セッションは 1 時間操作がないと期限切れになります
- **ストリーミングサポート**: ストリーミング・非ストリーミングの両方でセッション継続性が機能します
- **メモリ永続化**: セッション内で完全な会話履歴が保持されます
- **効率的な保存**: アクティブなセッションのみがメモリに保持されます

### サンプル

詳細な Python サンプルは `examples/session_continuity.py`、curl サンプルは `examples/session_curl_example.sh` を参照してください。

## API エンドポイント

### コアエンドポイント
- `GET /` - API エクスプローラー付きインタラクティブランディングページ
- `POST /v1/chat/completions` - OpenAI 互換チャット補完（`session_id` 対応）
- `POST /v1/messages` - Anthropic 互換メッセージエンドポイント
- `GET /v1/models` - 利用可能なモデル一覧
- `GET /v1/auth/status` - 認証ステータスと設定を確認
- `GET /version` - API バージョンを取得
- `GET /health` - ヘルスチェックエンドポイント

### セッション管理エンドポイント 🆕
- `GET /v1/sessions` - アクティブな全セッションを一覧表示
- `GET /v1/sessions/{session_id}` - セッションの詳細情報を取得
- `DELETE /v1/sessions/{session_id}` - 特定のセッションを削除
- `GET /v1/sessions/stats` - セッションマネージャーの統計を取得

## 制限事項とロードマップ

### 🚫 **現在の制限事項**
- **メッセージ内の画像**はテキストプレースホルダーに変換されます
- **Function calling** は未サポート（ツールはプロンプトに基づいて自動動作します）
- **OpenAI パラメータ**の未マッピング項目：`temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **複数応答**（`n > 1`）は未サポート

### 🛣 **予定されている拡張機能** 
- [ ] **ツール設定** - 許可/禁止ツール用エンドポイント  
- [ ] **OpenAI パラメータのマッピング** - `temperature`、`top_p`、`max_tokens` のサポート
- [ ] **ストリーミング強化** - チャンク処理の改善
- [ ] **MCP 連携** - Model Context Protocol サーバーのサポート

### ✅ **最近の改善（v2.2.0）**
- **インタラクティブランディングページ**: ライブエンドポイントテスト付き API エクスプローラー
- **Anthropic Messages API**: ネイティブ `/v1/messages` エンドポイント
- **明示的な認証選択**: `CLAUDE_AUTH_METHOD` 環境変数
- **ツール実行の修正**: `enable_tools: true` が正しく動作するようになりました

### ✅ **v2.0.0 - v2.1.0 の機能**
- 同梱 CLI 付き Claude Agent SDK v0.1.36
- マルチプロバイダー認証（CLI、API キー、Bedrock、Vertex AI）
- セッション継続性と管理
- リアルタイムコスト・トークン追跡
- システムプロンプトサポート

## トラブルシューティング

1. **Claude CLI が見つからない**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **認証エラー**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **タイムアウトエラー**:
   - `.env` で `MAX_TIMEOUT` を増やしてください
   - 注: 複雑なリクエストでは Claude Code の処理に時間がかかる場合があります

## テスト

### 🧪 **クイックテストスイート**
シンプルなスクリプトですべてのエンドポイントをテストします：
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **基本テストスイート**
包括的なテストスイートを実行します：
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

テストスイートは API キー保護が有効かどうかを自動検出し、必要な認証情報を指定するための案内を表示します。

### 🔍 **認証テスト**
認証ステータスを確認します：
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **開発ツール**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **期待される結果**
すべてのテストで以下が表示されるはずです：
- **4/4 エンドポイントテスト合格**
- **4/4 基本テスト合格** 
- **認証方式の検出**（claude_cli、anthropic、bedrock、または vertex）
- **実コストの追跡**（例：テスト呼び出し 1 回あたり $0.001〜0.005）
- **SDK メタデータからの正確なトークン数**

## 利用規約の遵守

このラッパーは [Anthropic の利用規約](https://www.anthropic.com/legal) に準拠するように設計されています。

### ユーザー要件

> **重要:** このラッパーを使用するには、ご自身の有効な Claude サブスクリプションまたは API アクセス権が必要です。

- **Claude Pro または Max サブスクリプション** - CLI 認証（`claude auth login`）用
- **Anthropic API キー** - [platform.claude.com](https://platform.claude.com) で取得可能
- **AWS Bedrock または Google Vertex AI** - エンタープライズクラウド認証用

このラッパーは Claude へのアクセス権を提供するものではなく、すでにアクセス権をお持ちの Claude サービスに対して OpenAI 互換インターフェースを提供するものです。

### このラッパーの動作

- **公式の Claude Agent SDK を使用** - Anthropic が開発者向けに提供している同一の SDK
- **各ユーザーが個別に認証** - 認証情報の共有やプールは行いません
- **形式変換のみ** - OpenAI 形式のリクエストを Claude SDK 呼び出しに変換します
- **再販なし** - ユーザーは自身のサブスクリプション/API キーを通じて Claude にアクセスします

### 個人利用と商用利用

| ユースケース | 推奨認証方式 | 備考 |
|----------|---------------------------|-------|
| 個人プロジェクト | CLI 認証（Pro/Max）または API キー | 適度な規模であれば許容されます |
| ビジネス/商用 | API キー、Bedrock、または Vertex AI | [platform.claude.com](https://platform.claude.com) をご利用ください |
| 大規模アプリケーション | Bedrock または Vertex AI | エンタープライズ認証を推奨 |

**コンシューマープランに関する注意:** Claude Pro および Max サブスクリプションは主に個人での対話的利用を目的としています。適度な規模の個人プロジェクトでラッパーや自動化された実装を通じて使用することは許容されますが、ビジネス利用や大きくスケールするアプリケーションには [platform.claude.com](https://platform.claude.com) の Anthropic 商用 API プランが適しています。

### 認証方式

| 方式 | 規約 | 準拠状況 |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | プログラムによるアクセスが明示的に許可されています |
| AWS Bedrock | Commercial Terms | プログラムによるアクセスが明示的に許可されています |
| Google Vertex AI | Commercial Terms | プログラムによるアクセスが明示的に許可されています |
| CLI Auth (Pro/Max) | Consumer Terms | 公式認証方式を備えた公式 SDK を使用 |

### CLI 認証に関する注記

このラッパーで CLI 認証（`claude auth login`）を使用することは、Claude Code を直接使用することと機能的に同等です。どちらも個人のサブスクリプションで Claude Agent SDK を使用します。Anthropic は CLI 認証サポート付きの SDK を提供しており、このラッパーは単に代替のインターフェース形式を提供しているにすぎません。

### このラッパーが行わないこと

- ユーザー間で認証情報を共有またはプールしない
- API キーや認証情報を含めたり公開したりしない
- API アクセスを再販しない
- 競合 AI モデルを学習させない
- データをスクレイピングまたは収集しない
- 認証やレート制限をバイパスしない

### ユーザーの責任

このラッパーを使用することで、以下に同意したことになります：
- [Anthropic の利用規約](https://www.anthropic.com/legal/consumer-terms)を遵守すること
- [Anthropic の利用ポリシー](https://www.anthropic.com/legal/aup)を遵守すること
- ご自身の有効な Claude サブスクリプションまたは API アクセスを使用すること
- 認証情報を他者と共有しないこと
- ビジネスアプリケーションには商用 API アクセスを使用すること

### 免責事項

これは独立したオープンソースプロジェクトであり、Anthropic との提携や承認はありません。ユーザーは自身の利用が Anthropic の規約に準拠していることを確認する責任を負います。Anthropic はいつでも利用規約を変更する権利を留保します。

迷った場合は、Commercial Terms の下でプログラムによるアクセスが明示的に許可されている `ANTHROPIC_API_KEY` 認証を使用してください。

Anthropic の公式規約については以下をご覧ください：
- [利用ポリシー（Usage Policy）](https://www.anthropic.com/legal/aup)
- [消費者向け規約（Consumer Terms）](https://www.anthropic.com/legal/consumer-terms)
- [商用規約（Commercial Terms）](https://www.anthropic.com/legal/commercial-terms)

## ライセンス

MIT ライセンス

## 貢献

貢献を歓迎します！Issue を作成するか、プルリクエストを送信してください。
