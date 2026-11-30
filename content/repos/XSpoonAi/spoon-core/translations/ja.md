# 🚀 SpoonOS Core Developer Framework(SCDF)

<div align="center">
  <img src="logo/spoon.gif" alt="SpoonAI Logo" width="200"/>
  <p><strong>SpoonOS コア開発者フレームワーク —— Sentient Economy のための Agentic OS。次世代 AI エージェントフレームワーク｜強力な対話型 CLI｜Web3 インフラ向けに最適化されたサポート</strong></p>
</div>

<div align="center">
<a href="https://deepwiki.com/XSpoonAi/spoon-core"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
<a href="https://zread.ai/XSpoonAi/spoon-core"><img src="https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff" alt="Ask Zread"></a>
</div>

<div align="center">
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/XSpoonAi/spoon-core">Deutsch</a> |
<a href="https://zdoc.app/en/XSpoonAi/spoon-core">English</a> |
<a href="https://zdoc.app/es/XSpoonAi/spoon-core">Español</a> |
<a href="https://zdoc.app/fr/XSpoonAi/spoon-core">français</a> |
<a href="https://zdoc.app/ja/XSpoonAi/spoon-core">日本語</a> |
<a href="https://zdoc.app/ko/XSpoonAi/spoon-core">한국어</a> |
<a href="https://zdoc.app/pt/XSpoonAi/spoon-core">Português</a> |
<a href="https://zdoc.app/ru/XSpoonAi/spoon-core">Русский</a> |
<a href="https://zdoc.app/zh/XSpoonAi/spoon-core">中文</a>
</div>

## 📘 この README の使い方

この README は、**SpoonOS Core Developer Framework（SCDF）** を使い始めるためのガイドです。コア機能の理解から独自のエージェントを実際に動かすまで、必要なすべてを順を追って説明します。

構成は以下のとおりです：

- [✨ 主な機能](#features)：まずここから SpoonOS で何ができるかを把握してください。エージェンティックでコンポーザブル、相互運用可能なアーキテクチャの概要を紹介します。

- [🔧 インストール](#installation)：**2025年6月**現在、SpoonOS は **Python のみ**に対応しています。使用する Python バージョンと仮想環境のセットアップ方法を説明します。

- [🔐 環境変数と API キー設定](#environment-variables-and-api-key-Configuration)：各種 LLM（OpenAI、Claude、deepseek など）の API キー設定方法を学びます。チェーン、RPC エンドポイント、データベース、ブロックチェーンエクスプローラーなどの Web3 インフラの設定方法も提供しています。

- [🚀 クイックスタート](#quick-start)：環境の準備が整ったら、幅広いツールをまとめた **MCP サーバー** の呼び出しを始めましょう。その他のサーバーも利用可能です。

- [🛠️ CLI ツール](#cli-tools)：CLI を使って LLM を活用したタスクを簡単に実行する方法を示します。

- [🧩 エージェントフレームワーク](#agent-framework)：独自のエージェントを作成し、カスタムツールを登録して最小限の設定で SpoonOS を拡張する方法を学びます。

- [📊 拡張グラフシステム](#enhanced-graph-system)：複雑な AI エージェントワークフロー向けの強力なグラフベースワークフローオーケストレーションシステムを紹介します。

- [🔌 API 連携](#api-integration)：外部 API を組み込んでエージェントワークフローを強化します。

- [🤝 コントリビューション](#contributing)：参加したい場合は、こちらでコントリビューションガイドラインをご確認ください。

- [📄 ライセンス](#license)：標準的なライセンス情報。

この README を読み終えるころには、SCDF とは何かを理解しているだけでなく、独自の AI エージェントを構築・実行する準備が整い、SCDF が実現できるシナリオのアイデアも得られているはずです。**お楽しみください！**

## 主な機能

SpoonOS は生き続け進化するエージェンティック OS です。その SCDF は Web3 開発者の高まる要望に応えるために専用設計されており、知覚的・コンポーザブル・相互運用可能な AI エージェントを構築するための完全なツールキットを提供します。

- **🧠 ReAct インテリジェントエージェント** - 推論（Reasoning）と行動（Action）を組み合わせた高度なエージェントアーキテクチャ
- **🔧 カスタムツールエコシステム** - エージェント機能を容易に拡張できるモジュラーツールシステム
- **💬 マルチモデル対応** - OpenAI、Anthropic、DeepSeek およびその他の Web3 向けにファインチューニングされた主要な大規模言語モデルに対応
- **🏗️ 統合 LLM アーキテクチャ** - 自動フォールバック、ロードバランシング、包括的なモニタリングを備えた拡張可能なプロバイダーシステム
- **📊 拡張グラフシステム** - 状態管理、マルチエージェント協調、Human-in-the-Loop パターンを備えたワークフローオーケストレーション
- **⚡ プロンプトキャッシュ** - Anthropic モデル向けのインテリジェントなキャッシュによりトークンコストを削減し応答時間を改善
- **🌐 Web3 ネイティブ相互運用性** - DID と ZKML を活用した相互運用プロトコルにより、AI エージェントがエコシステム間で通信・協調可能
- **🔌 MCP（Model Context Protocol）** – 動的でプロトコル駆動のツール呼び出しシステム。エージェントはハードコーディングや再起動なしで、`stdio`、`http`、`websocket` トランスポート経由で実行時にツールを発見・実行できます。
- **📡 スケーラブルなデータアクセス** – MCP との組み合わせにより、データベース、Web3 RPC、外部 API など構造化／非構造化データへシームレスにアクセス可能
- **💻 対話型 CLI** - 豊富な機能を備えたコマンドラインインターフェース
- **🔄 状態管理** - 包括的なセッション履歴と状態の永続化
- **🔗 コンポーザブルなエージェントロジック** - 知覚・推論・計画・実行をモジュラーに行えるエージェントを構築し、DeFi やクリエイターエコノミーなどのユースケースを実現
- **🚀 使いやすさ** - 迅速な開発と統合のために洗練された API
- **🪙 x402 決済レール** - ネイティブ x402 ファシリテータークライアント、エージェントツール、CLI ヘルパー、有料エージェントアクション向け FastAPI ゲートウェイ

## ⚙️ クイックインストール

### 前提条件

- Python 3.12+
- pip パッケージマネージャー（またはより高速な代替として uv）

```bash
# Clone the repo
$ git clone https://github.com/XSpoonAi/spoon-core.git
$ cd spoon-core

# Create a virtual environment
$ python -m venv spoon-env
$ source spoon-env/bin/activate  # For macOS/Linux

# Install dependencies
$ pip install -r requirements.txt
```

より高速で再現性の高いインストールのために `uv` を使いたい場合は：

```bash
# Install dependencies with uv (recommended)
$ uv pip install -r requirements.txt
# Editable install for local development
$ uv pip install -e .
```

## 🔐 設定セットアップ

> **注記（2025年11月）：** Python で `spoon_ai` を直接インポートする場合、設定は（`.env` を含む）環境変数から読み込まれます。対話型 CLI / `spoon-cli` ツールが `config.json` を読み込み、それらの値を環境変数へエクスポートします。

SpoonOS は複数のセットアップ方法に対応する統合設定システムを採用しています。ワークフローに最も適した方法を選択してください：

### 方法 1：環境変数（.env ファイル）- 推奨

ルートディレクトリに `.env` ファイルを作成します：

```bash
cp .env.example .env
```

API キーを記入します：

```bash
# LLM Provider Keys
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-your-claude-key
DEEPSEEK_API_KEY=your-deepseek-key
GEMINI_API_KEY=your-gemini-api-key

# Web3 Configuration
PRIVATE_KEY=your-wallet-private-key
RPC_URL=https://mainnet.rpc
CHAIN_ID=12345

# Turnkey SDK Configuration
TURNKEY_BASE_URL=https://api.turnkey.com
TURNKEY_API_PUBLIC_KEY=your-turnkey-public-key
TURNKEY_API_PRIVATE_KEY=your-turnkey-private-key-hex
TURNKEY_ORG_ID=your-turnkey-organization-id

# Tool-specific Keys
TAVILY_API_KEY=your-tavily-api-key
OKX_API_KEY=your-okx-api-key
OKX_SECRET_KEY=your-okx-secret-key
OKX_API_PASSPHRASE=your-okx-passphrase
```

次に Python のエントリファイルで読み込みます：

```python
from dotenv import load_dotenv
load_dotenv(override=True)
```

### オプションの OpenViking エージェントメモリ

OpenViking をミドルウェアとして接続すると、エージェント実行前に長期コンテキストを呼び出し、実行後にメッセージと一定範囲のツールアクティビティを記録できます。SpoonOS のグラフ状態、チェックポイント、割り込み、認可、Mem0 を置き換えるものではありません。

```bash
pip install -e '.[openviking]'

# Local server
export OPENVIKING_URL=http://localhost:1933

# Remote server (add the key supplied by the server operator)
export OPENVIKING_URL=https://memory.example.com
export OPENVIKING_API_KEY=your-api-key
```

```python
from spoon_ai.agents import SpoonReactAI
from spoon_ai.middleware import OpenVikingMemoryMiddleware

memory = OpenVikingMemoryMiddleware(
    session_id="stable-conversation-id",
    user="alice",
    actor_peer_id="research-agent",
    provider_timeout_seconds=5.0,
)

agent = SpoonReactAI(..., middleware=[memory])
```

アプリケーション終了時に `memory.close()` を呼び出して、キューに溜まったコミットをフラッシュしリソースを解放してください。`client=` で渡されたクライアントの所有権は呼び出し側に残り、ミドルウェアによって閉じられることはありません。

実行可能な完全な例は `examples/openviking_memory_middleware_demo.py` を参照してください。このミドルウェアを明示的に追加しない限り OpenViking は無効であり、サービス障害が発生してもエージェント実行はブロックされません。

## 🪙 x402 決済

SpoonOS にはファーストクラスの x402 統合が同梱されており、エージェントが外部サービスの料金を支払い、独自の有料エンドポイントを公開できるようになりました。

### 1. 認証情報の設定

`.env` に以下のエントリを追加（またはシェルでエクスポート）します：

```bash
X402_AGENT_PRIVATE_KEY=0xyour-agent-wallet-private-key
X402_RECEIVER_ADDRESS=0xwallet-that-receives-fees
X402_FACILITATOR_URL=https://x402.org/facilitator
X402_DEFAULT_ASSET=0xa063B8d5ada3bE64A24Df594F96aB75F0fb78160  # USDC on Base Sepolia
X402_DEFAULT_NETWORK=base-sepolia
X402_DEFAULT_AMOUNT_USDC=0.10
```

`config.json` の新しい `x402` セクションで追加の値（ブランディング、セッショントークン、リソースごとのメタデータなど）を上書きできます。

### 2. エージェントツールの使用

x402 が設定されている場合、`SpoonReactAI` は 2 つのツールを自動登録します：

- `x402_create_payment` – 任意のリソース向けに署名済み `X-PAYMENT` ヘッダーを生成します。
- `x402_paywalled_request` – 402 チャレンジをネゴシエートし、支払いに署名して HTTP 呼び出しを自動再試行します。

### 3. コマンドラインヘルパー

同梱の CLI を使用して要件の確認、ヘッダーへの署名、受信リクエストの検証を行えます：

```bash
uv run python -m spoon_ai.payments.cli requirements
uv run python -m spoon_ai.payments.cli sign --amount-usdc 0.05 --resource https://api.example.com/data
uv run python -m spoon_ai.payments.cli verify <base64-header>
```

### 4. 有料エージェントのホスティング

x402 でエージェント呼び出しを保護するため FastAPI ゲートウェイを起動します：

```bash
uv run python -m spoon_ai.payments.app
```

これにより以下が公開されます：
- `GET /x402/requirements` – サポートされている支払い要件を取得します。
- `POST /x402/invoke/{agent_name}` – ヘッダーを検証・決済してからプロンプトをエージェントへ転送する従量課金呼び出しエンドポイント。成功したレスポンスには決済レシートを含む `X-PAYMENT-RESPONSE` ヘッダーが付与されます。

エンドツーエンドの解説は `examples/x402_agent_demo.py` をご確認ください。

### 方法 2：CLI 設定

CLI を起動して対話形式で設定します：

```bash
python main.py

# Configure API keys
> config api_key openai sk-your-openai-key
> config api_key anthropic sk-your-claude-key

# View current configuration
> config
```

### 方法 3：CLI `config.json`（オプション）

CLI ワークフロー（`python main.py` および `spoon-cli` を含む）では、`config.json` ファイルを作成または編集でき、CLI レイヤーがそれを読み取って環境変数にエクスポートします。コアの Python コードは引き続き環境変数のみを使用します。

```json
{
  "api_keys": {
    "openai": "sk-your-openai-key",
    "anthropic": "sk-your-claude-key"
  },
  "default_agent": "trading_agent",
  "agents": {
    "trading_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "enabled": true,
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-tavily-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your-okx-key",
            "OKX_SECRET_KEY": "your-okx-secret",
            "OKX_API_PASSPHRASE": "your-okx-passphrase",
            "OKX_PROJECT_ID": "your-okx-project-id"
          }
        }
      ]
    }
  }
}
```

📖 **[完全な設定ガイド](doc/configuration.md)**

### 設定の優先順位

SpoonOS は分割設定モデルを採用しています：

- **Core SDK（`spoon_ai` の Python インポート）**：（`.env` を含む）環境変数のみを読み込みます。
- **CLI レイヤー（main.py / spoon-cli）**：`config.json` を読み込み、SDK を呼び出す前に値を環境変数へ実体化します。

### ツール設定

SpoonOS は主に 2 種類のツールタイプをサポートしています：

- **MCP ツール**：Model Context Protocol 経由の外部ツール（Web 検索、GitHub など）
- **組み込みツール**：ネイティブ SpoonOS ツール（暗号資産データ、ブロックチェーン分析など）

両方のツールタイプを備えたエージェントの例：

```json
{
  "agents": {
    "my_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your_okx_api_key",
            "OKX_SECRET_KEY": "your_okx_secret_key",
            "OKX_API_PASSPHRASE": "your_okx_api_passphrase",
            "OKX_PROJECT_ID": "your_okx_project_id"
          }
      ]
    }
  }
}
```

## 🏗️ 統合 LLM アーキテクチャ

SpoonOS は統合された LLM インフラストラクチャを備えており、複数プロバイダーとのシームレスな連携、自動フォールバック機構、包括的なモニタリングを提供します。

### 主なメリット

- **プロバイダー非依存**：コードを変更せずに OpenAI、Anthropic、Gemini、カスタムプロバイダー間を切り替え可能
- **自動フォールバック**：組み込みのフォールバックチェーンにより高可用性を確保
- **ロードバランシング**：複数のプロバイダーインスタンスへリクエストを分散
- **包括的なモニタリング**：リクエストログ、パフォーマンスメトリクス、エラー追跡
- **容易な拡張性**：最小限のコードで新しいプロバイダーを追加可能

### 基本的な使い方

```python
import asyncio
from spoon_ai.llm import LLMManager, ConfigurationManager


async def main():
    # Initialize the LLM manager
    config_manager = ConfigurationManager()
    llm_manager = LLMManager(config_manager)

    # Simple chat request (uses default provider)
    response = await llm_manager.chat(
        [{"role": "user", "content": "Hello, world!"}]
    )
    print(response.content)

    # Use specific provider
    response = await llm_manager.chat(
        messages=[{"role": "user", "content": "Hello!"}],
        provider="anthropic",
    )

    # Chat with tools
    tools = [{"name": "get_weather", "description": "Get weather info"}]
    response = await llm_manager.chat_with_tools(
        messages=[{"role": "user", "content": "What's the weather?"}],
        tools=tools,
        provider="openai",
    )
    print(response.content)


if __name__ == "__main__":
    asyncio.run(main())
```

### Turnkey SDK の使い方

ブロックチェーン鍵管理および安全なトランザクション署名向け：

```python
from spoon_ai.turnkey import Turnkey

# Initialize Turnkey client (requires TURNKEY_* env vars)
client = Turnkey()

# Sign an EVM transaction
result = client.sign_evm_transaction(
    sign_with="0x_your_wallet_address",
    unsigned_tx="0x_unsigned_transaction_hex"
)

# Sign a message
result = client.sign_message(
    sign_with="0x_your_wallet_address",
    message="Hello Turnkey!"
)
```

完全な使用例は `examples/turnkey/` を参照してください。

### プロバイダー設定

CLI ワークフローでは、CLI の `config.json` でプロバイダーを設定できます（CLI が SDK を呼び出す前にこれらの値を環境変数へエクスポートします）。純粋な SDK 利用では、`config.json` に頼らず対応する環境変数を設定してください：

```json
{
  "llm_providers": {
    "openai": {
      "api_key": "sk-your-openai-key",
      "model": "gpt-4.1",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "anthropic": {
      "api_key": "sk-ant-your-key",
      "model": "claude-sonnet-4-20250514",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "gemini": {
      "api_key": "your-gemini-key",
      "model": "gemini-2.5-pro",
      "max_tokens": 4096
    }
  },
  "llm_settings": {
    "default_provider": "openai",
    "fallback_chain": ["openai", "anthropic", "gemini"],
    "enable_monitoring": true,
    "enable_caching": true
  }
}
```

### フォールバックとロードバランシング

```python
# Set up fallback chain
llm_manager.set_fallback_chain(["openai", "anthropic", "gemini"])

# The manager will automatically try providers in order if one fails
response = await llm_manager.chat([
    {"role": "user", "content": "Hello!"}
])
# If OpenAI fails, it will try Anthropic, then Gemini
```

### カスタムプロバイダー統合

```python
from spoon_ai.llm import LLMProviderInterface, register_provider

@register_provider("custom", capabilities=["chat", "completion"])
class CustomProvider(LLMProviderInterface):
    async def initialize(self, config):
        self.api_key = config["api_key"]
        # Initialize your provider

    async def chat(self, messages, **kwargs):
        # Implement chat functionality
        return LLMResponse(
            content="Custom response",
            provider="custom",
            model="custom-model",
            finish_reason="stop"
        )

    # Implement other required methods...
```

### モニタリングとデバッグ

```python
from spoon_ai.llm import get_debug_logger, get_metrics_collector

# Get monitoring instances
debug_logger = get_debug_logger()
metrics = get_metrics_collector()

# View provider statistics
stats = metrics.get_provider_stats("openai")
print(f"Success rate: {stats['success_rate']:.1f}%")
print(f"Average response time: {stats['avg_response_time']:.2f}s")

# Get recent logs
logs = debug_logger.get_recent_logs(limit=10)
for log in logs:
    print(f"{log.timestamp}: {log.provider} - {log.method}")
```

## OpenRouter の利用（マルチ LLM ゲートウェイ）

```python
from spoon_ai.chat import ChatBot
from spoon_ai.agents import SpoonReactAI

# Using OpenAI's GPT-4
openai_agent = SpoonReactAI(
    llm=ChatBot(model_name="gpt-4.1", llm_provider="openai")
)

# Using Anthropic's Claude
claude_agent = SpoonReactAI(
    llm=ChatBot(model_name="claude-sonnet-4-20250514", llm_provider="anthropic")
)

# Using OpenRouter (OpenAI-compatible API)
# Uses OPENAI_API_KEY environment variable with your OpenRouter API key
openrouter_agent = SpoonReactAI(
    llm=ChatBot(
        model_name="anthropic/claude-sonnet-4",     # Model name from OpenRouter
        llm_provider="openai",                      # MUST be "openai"
        base_url="https://openrouter.ai/api/v1"     # OpenRouter API endpoint
)
)
```

## 📊 グラフシステム

SpoonOS には、状態管理、マルチエージェント協調、Human-in-the-Loop パターンを備えた複雑な AI エージェントワークフローを構築するための強力なグラフベースワークフローオーケストレーションシステムが含まれています。

### 主な特徴

- **StateGraph アーキテクチャ** – ノード、エッジ、条件付きルーティングでワークフローを構築
- **マルチエージェント協調** – スーパーバイザーパターンとエージェントルーティング機能
- **Human-in-the-Loop** – 人間の承認ワークフロー向けの中断／再開メカニズム
- **ストリーミング実行** – values、updates、debug モードによるリアルタイム監視
- **LLM 統合** – SpoonOS LLM Manager とのシームレスな連携
- **状態永続化** – チェックポイントおよびワークフロー再開機能

### クイック例

```python
from spoon_ai.graph import StateGraph
from typing import TypedDict

class WorkflowState(TypedDict):
    counter: int
    completed: bool

def increment(state: WorkflowState):
    return {"counter": state["counter"] + 1}

def complete(state: WorkflowState):
    return {"completed": True}

# Build and execute workflow
graph = StateGraph(WorkflowState)
graph.add_node("increment", increment)
graph.add_node("complete", complete)
graph.add_edge("increment", "complete")
graph.set_entry_point("increment")

compiled = graph.compile()
result = await compiled.invoke({"counter": 0, "completed": False})
# Result: {"counter": 1, "completed": True}
```

🎯 **[RAG グラフエージェントデモ](examples/rag_graph_agent_demo.py)**

🎯 **[インテントグラフデモ](examples/intent_graph_demo.py)**

## 🧩 独自のエージェントを構築する

### 1. 独自のツールを定義する

```python
from spoon_ai.tools.base import BaseTool

class MyCustomTool(BaseTool):
    name: str = "my_tool"
    description: str = "Description of what this tool does"
    parameters: dict = {
        "type": "object",
        "properties": {
            "param1": {"type": "string", "description": "Parameter description"}
        },
        "required": ["param1"]
    }

    async def execute(self, param1: str) -> str:
        # Tool implementation
        return f"Result: {param1}"

```

### 2. 独自のエージェントを定義する

```python
from spoon_ai.agents import ToolCallAgent
from spoon_ai.tools import ToolManager

class MyAgent(ToolCallAgent):
    name: str = "my_agent"
    description: str = "Agent description"
    system_prompt: str = "You are a helpful assistant..."
    max_steps: int = 5

    available_tools: ToolManager = Field(
        default_factory=lambda: ToolManager([MyCustomTool()])
    )
```

#### 3. エージェントを実行してプロンプトで対話する

```python
import asyncio

async def main():
    agent = MyCustomAgent(llm=ChatBot())
    result = await agent.run("Say hello to Scarlett")
    print("Result:", result)

if __name__ == "__main__":
    asyncio.run(main())
```

独自のツールを登録したり、`run()` をオーバーライドしたり、MCP 連携で拡張したりできます。`docs/agent.md` または `docs/mcp_mode_usage.md` を参照してください。

📖 [完全ガイド](/doc/agent.md)

📁 [サンプルエージェント](/examples/agent/my_agent_demo)

## 🔌 応用：MCP 経由で Web3 ツールを利用する

SpoonOS は MCP（Model Context Protocol）を用いた実行時プラガブルエージェントをサポートしており、エージェントは追加コードなしでライブツールサーバー（SSE/WebSocket/HTTP 経由）に接続し、`get_contract_events` や `get_wallet_activity` などのツールを呼び出せます。

MCP 駆動エージェントを構築する 2 つの方法：

組み込みエージェントモード：独自の MCP サーバー（例：`mcp_thirdweb_collection.py`）を構築・実行し、`MCPClientMixin` エージェントから接続します。

コミュニティエージェントモード：`mcp-proxy` を使用して GitHub 上でホストされているオープンソースエージェントに接続します。

📁 [完全ガイド](/doc/mcp_mode_usage.md)

📁 [サンプル MCP](/examples/mcp/)

## ⚡ プロンプトキャッシュ

SpoonOS はコスト削減とパフォーマンス向上のために Anthropic モデル向けのプロンプトキャッシュをサポートしています。グローバルで有効／無効を設定できます：

```python
from spoon_ai.chat import ChatBot

# Enable prompt caching (default: True)
chatbot = ChatBot(
    llm_provider="anthropic",
    enable_prompt_cache=True
)
```

## 🗂️ プロジェクト構成

```text
spoon-core/
├── 📄 README.md                    # This file
├── 🔧 main.py                      # CLI entry point
├── ⚙️ config.json                  # Runtime configuration
├── 🔐 .env.example                 # Environment template
├── 📦 requirements.txt             # Python dependencies
│
├── 📁 spoon_ai/                    # Core framework
│   ├── 🤖 agents/                  # Agent implementations
│   ├── 🛠️ tools/                   # Built-in tools
│   ├── 🧠 llm/                     # LLM providers & management
│   ├── 📊 graph.py                 # Graph workflow system
│   └── 💬 chat.py                  # Chat interface
│
├── 📁 examples/                    # Usage examples
│   ├── 🤖 agent/                   # Custom agent demos
│   ├── 🔌 mcp/                     # MCP tool examples
│   └── 📊 graph_demo.py            # Graph system demo
│
├── 📁 doc/                         # Documentation
│   ├── 📖 configuration.md         # Setup & config guide
│   ├── 🤖 agent.md                 # Agent development
│   ├── 📊 graph_agent.md           # Graph workflows
│   ├── 🔌 mcp_mode_usage.md        # MCP integration
│   └── 💻 cli.md                   # CLI reference
│
└── 📁 tests/                       # Test suite
    ├── 🧪 test_agents.py
    ├── 🧪 test_tools.py
    └── 🧪 test_graph.py
```

### 主なファイル

- **`main.py`** - ここから始めましょう！CLI エントリーポイント
- **`config.json`** - メイン設定ファイル（自動生成）
- **`doc/configuration.md`** - 完全なセットアップガイド
- **`examples/`** - すぐ実行できるサンプル集

## スター履歴

[![Star History Chart](https://api.star-history.com/svg?repos=XSpoonAi/spoon-core&type=Date)](https://www.star-history.com/#XSpoonAi/spoon-core&Date)
