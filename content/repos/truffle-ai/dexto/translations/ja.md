Dexto 2.0 CLI：Dexto クラウドエージェント、チャット、サンドボックス、Sites を管理し、ターミナル上で AI エージェントを実行します。

Node.js 20 以降で動作し、22 が推奨されます。npm を使用してください。初回インストール：

```sh
npm install -g dexto
```

npm が EACCES で失敗する場合は sudo を使わず、[インストールスクリプト](https://www.dexto.ai/docs/cli/#install-script)
（`~/.dexto` 配下にインストールされ、管理者権限不要）を使用してください。

`dexto login --device` は stderr にリンクとコードを表示し、承認を待機します。待機中に出力を読み取れるように実行し、両方を本人に伝えてください。本人の代わりにサインインを承認しないでください。最初のアカウント結果を確認します：

```sh
dexto whoami --json
```

成功時は終了コード 0 とともにアカウント ID が返ります。サインアウト状態のアカウントコマンドは終了コード 3 と `needs_sign_in` で終了します。ヘッドレス環境では `dexto login --device` を実行して再試行してください。インストールと `dexto --version` にはサインインは不要です。アカウントおよびワークスペースのリクエストにはサインインが必要であり、モデルの実行にはさらに設定済みのモデルまたはクレジットが必要です。この確認処理ではモデルの実行は開始されません。

認証の優先順位：すべてのコマンドは `--api-key`、`DEXTO_API_KEY`、プロファイルに保存された `dexto login` サインインまたは API キーの順に使用します。そのため、実行時に設定されたキー（`.env` ファイル内のものを含む）はサインインより優先され、そのキー自身の組織に課金されます。サインインを使用するには `DEXTO_API_KEY` を未設定にしてください。どの認証が使われているかは `dexto whoami` で確認できます。

Google または GitHub で新規登録したユーザーには、認証済みメールアドレスごとに 1 回限りの 5 ドル分の利用クレジットが付与されます。

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>AI アプリケーション向けのオープンなエージェントハーネス — 強力なコーディングエージェントを同梱。</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## Dexto とは？

Dexto は **エージェントハーネス** です。LLM を、アクションを実行し、コンテキストを記憶し、エラーから回復できる信頼性の高いステートフルなエージェントへと変えるオーケストレーション層です。

AI エージェント向けのオペレーティングシステムのように考えることができます：

| コンポーネント | 例え | 役割 |
|-----------|---------|------|
| **LLM** | CPU | 生の演算能力 |
| **コンテキストウィンドウ** | RAM | 作業メモリ |
| **Dexto** | オペレーティングシステム | オーケストレーション、状態管理、ツール、リカバリ |
| **あなたのエージェント** | アプリケーション | ドメイン固有のロジックとクライアント |

### Dexto を選ぶ理由

- **設定駆動**：YAML でエージェントを定義。コードに触れることなくモデルやツールを切り替えられます。
- **オールインワン**：セッション管理、ツールオーケストレーション、メモリ、マルチモーダル対応、可観測性を標準搭載。
- **どこでも実行可能**：ローカル、クラウド、ハイブリッド。CLI、Discord、Telegram、またはアプリへの組み込みに対応。

### 構築できるもの

- **コーディングエージェント** – コードの生成、デバッグ、リファクタリングを自律的に実行
- **自律型エージェント** – ユーザーの目標に合わせて計画、実行、適応
- **デジタルコンパニオン** – コンテキストを記憶し、ニーズを先読みするアシスタント
- **MCP クライアント＆サーバー** – Model Context Protocol 経由でツール、ファイル、API を接続
- **マルチエージェントシステム** – 協調し、委任し、複雑なタスクを共同で解決するエージェント群

---

## コーディングエージェント

Dexto には CLI からすぐに使える **本番対応のコーディングエージェント** が同梱されています。

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**できること：**
- ゼロから新しいアプリを構築
- コードベース全体にわたるコードの読み取り、書き込み、リファクタリング
- シェルコマンドの実行とテストの実行
- 探索と計画のための専門サブエージェントの起動
- 永続メモリによるセッションをまたいだコンテキストの保持
- 50 以上の LLM との連携（会話の途中でモデルを切り替え可能）

**すぐ使えるインターフェース：**
- **CLI** – `/commands`、ストリーミング出力、セッション管理を備えたターミナルネイティブ環境

コーディングエージェントは構築できるものの一例にすぎません。YAML 設定を定義することで独自のエージェントを作成できます。同じアーキテクチャで、あなたのドメインに対応します。

---

## クイックスタート

### インストール

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

アップグレード・アンインストールや移行時のトラブルシューティングはドキュメントに記載されています：
- インストールガイド： https://cli.dexto.ai/docs/getting-started/installation
- CLI コマンドリファレンス： https://cli.dexto.ai/docs/guides/cli/overview

### 実行

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**その他のオプション：**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**対話型 CLI 内**で `/` を入力すると、モデルの切り替え、セッション管理、ツール設定などのコマンドを確認できます。

### 設定の管理

対話型 CLI 内で `/model` を使ってモデルを切り替えるか、`-m <model>` を指定します。

ログは `~/.dexto/logs/` に保存されます。詳細な出力が必要な場合は `DEXTO_LOG_LEVEL=debug` を使用してください。

---

## 主な機能

### 50 以上の LLM を瞬時に切り替え

会話の途中でもコード変更や再起動なしでモデルを切り替えられます。

| プロバイダー | モデル |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku（拡張思考対応） |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **ローカル** | Ollama、node-llama-cpp 経由の GGUF（Llama、Qwen、Mistral など） |
| **+ ゲートウェイ** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**プライバシー重視のローカル実行**：ローカルモデルは GPU 自動検出（Metal、CUDA、Vulkan）により、データをマシン内に留めたまま動作します。

### MCP 連携（30 以上のツール）

Puppeteer、Linear、ElevenLabs、Firecrawl、Sora などの Model Context Protocol サーバーに接続できます。

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

CLI の `/mcp` コマンドからサーバーの閲覧と追加を行えます。

### Human-in-the-Loop 制御

エージェントに許可する操作をきめ細かく制御できます：

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

エージェントはセッションごとに承認されたツールを記憶します。

### 永続セッション＆メモリ

会話は再起動をまたいで保持されます。エージェントの振る舞いを形作るメモリを作成できます。

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### マルチエージェントシステム

エージェントは複雑なサブタスクを処理するために専門のサブエージェントを起動できます。コーディングエージェントはこれを使って探索を委任します：

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**組み込みサブエージェント：**
- **explore-agent** – 高速で読み取り専用のコードベース探索

[エージェントレジストリ](#agent-registry) 内の任意のエージェント（作成して登録したカスタムエージェントを含む）をサブエージェントとして起動できます。

サブエージェントは一時的に実行され、完了後に自動クリーンアップされ、ツールの承認を親へ転送するため、ユーザーには統一された 1 つの承認フローが表示されます。

---

## 実行モード

| モード | コマンド | ユースケース |
|------|---------|----------|
| **CLI** | `dexto` | ターミナルでの対話型チャット |
| **Headless** | `dexto run "task"` | 単発タスク；パイプ出力時は JSON |

プラットフォーム連携：[Discord](examples/discord-bot/)、[Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

プログラムから AI エージェントを構築します。CLI でできることはすべてコードからも実行できます。

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**プログラムからサーバーを起動する：**

プログラムから Dexto サーバーを起動し、エージェントバックエンドとの対話・管理用の REST および SSE ストリーミング API を公開できます。

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

これにより完全な REST および SSE API を備えた HTTP サーバーが起動し、Web フロントエンド、Webhook、その他のサービスとの統合が可能になります。利用可能なエンドポイントは [REST API ドキュメント](https://cli.dexto.ai/api/rest/) を参照してください。

<details>
<summary><strong>高度な SDK の使い方</strong></summary>

### セッション管理

永続ストレージを備えた複数の会話セッションを作成・管理します。

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### LLM 管理

モデルとプロバイダーを動的に切り替えます。

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### MCP マネージャー

高度な MCP サーバー管理には MCPManager を直接使用します。

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### ストレージと永続化

本番環境向けのストレージバックエンドを設定します。

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**対応バックエンド：**
- **キャッシュ**：Redis、インメモリ
- **データベース**：PostgreSQL、SQLite、インメモリ

詳細は [ストレージ設定ガイド](https://cli.dexto.ai/docs/guides/configuring-dexto/storage) を参照してください。

</details>

---

## エージェントレジストリ

一般的なユースケース向けの事前構築済みエージェント：

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**利用可能：** コーディング、ポッドキャスト、画像エディター、動画（Sora）、データベース、GitHub、トリアージ（マルチエージェント）など。

完全な [エージェントレジストリ](https://cli.dexto.ai/docs/guides/agent-registry) をご覧ください。

---

## エージェント設定

Dexto は各設定を独立したエージェントとして扱い、LLM、サーバー、ストレージオプションなどの組み合わせを必要に応じて定義・保存でき、高い移植性を実現します。バージョン管理された YAML でエージェントを定義します。ファイルを変更してリロードすれば、状態・メモリ・ツールが自動的に更新されてそのままチャットできます。

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### LLM プロバイダー

コードを変更することなく、プロバイダーを即座に切り替えられます。

#### 組み込みプロバイダー

| プロバイダー | モデル | セットアップ |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | API キー |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, 拡張思考 | API キー |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | API キー |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | API キー |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | API キー |
| **Cohere** | `command-r-plus`, `command-r` | API キー |

#### ローカルモデル（プライバシー優先）

| プロバイダー | モデル | セットアップ |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek など | ローカルインストール |
| **node-llama-cpp** | 任意の GGUF モデル | 同梱（GPU 自動検出：Metal、CUDA、Vulkan） |

#### クラウドプラットフォーム

| プロバイダー | モデル | セットアップ |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | AWS 認証情報 |
| **Google Vertex AI** | Gemini, Claude | GCP 認証情報 |

#### ゲートウェイプロバイダー

| プロバイダー | アクセス | セットアップ |
|----------|--------|-------|
| **OpenRouter** | 複数プロバイダーの 100 以上のモデル | API キー |
| **LiteLLM** | あらゆるプロバイダー向けの統合 API | セルフホストまたは API キー |
| **Glama** | マルチプロバイダーゲートウェイ | API キー |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

設定を変更せずに、対話型 CLI 内で切り替えられます（`/model`）。

[設定ガイド](https://cli.dexto.ai/docs/category/agent-configuration-guide) を参照してください。

---

## デモ＆サンプル

| 画像エディター | MCP ストア | ポータブルエージェント |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| OpenCV による顔検出とアノテーション | MCP の閲覧と追加 | Cursor や Claude Code で MCP 経由でエージェントを使用|

<details>
<summary><strong>その他のサンプル</strong></summary>

### コーディングエージェント
自然言語からアプリケーションを構築：
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### ポッドキャストエージェント
複数話者の音声コンテンツを生成：
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### メモリシステム
振る舞いを形作る永続コンテキスト：
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### 動的フォーム
エージェントが構造化入力用のフォームを生成：
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### ブラウザ自動化
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP プレイグラウンド
デプロイ前にツールをテスト：
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>CLI リファレンス</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

完全なリファレンス：`dexto --help`

</details>

---

## ドキュメント

- **[クイックスタート](https://cli.dexto.ai/docs/getting-started/intro/)** – 数分で開始
- **[設定ガイド](https://cli.dexto.ai/docs/category/guides/)** – エージェント、LLM、ツール
- **[SDK リファレンス](https://cli.dexto.ai/api/sdk/dexto-agent)** – プログラムからの利用
- **[REST API](https://cli.dexto.ai/api/rest/)** – HTTP エンドポイント

---

## テレメトリ

Dexto の改善のため、匿名化された利用データ（個人情報・機密情報は含みません）を収集しています。対象は以下の通りです：

- 使用されたコマンド
- コマンドの実行時間
- エラーの発生状況
- システム情報（OS、Node バージョン）
- 使用された LLM モデル

オプトアウトするには：

環境変数 `DEXTO_ANALYTICS_DISABLED=1` を設定してください

---

## コントリビューション

[CONTRIBUTING.md](./CONTRIBUTING.md) を参照してください。

---

## コミュニティ

[Truffle AI](https://www.trytruffle.ai) によって開発されました。サポートは [Discord](https://discord.gg/GFzWFAAZcm) にご参加ください。

Dexto が役に立ったら、ぜひ GitHub で ⭐ を付けてください——とても励みになります！

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## コントリビューター

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## ライセンス

Elastic License 2.0。[LICENSE](LICENSE) を参照してください。
