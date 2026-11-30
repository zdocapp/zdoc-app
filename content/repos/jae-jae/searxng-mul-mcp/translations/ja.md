[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

SearXNG メタ検索エンジン連携用の Model Context Protocol (MCP) サーバーです。stdio および HTTP トランスポートプロトコルの両方による複数クエリの並列検索をサポートしています。

> 🌟 **おすすめ**: [OllaMan](https://ollaman.com/) - 強力な Ollama AI モデルマネージャー。

## 特徴

- ✅ **複数クエリの並列検索**: 複数の検索クエリを同時に実行し、効率を向上
- ✅ **デュアルトランスポート対応**: stdio および HTTP の両方の MCP トランスポートプロトコルに対応
- ✅ **SearXNG API 連携**: ブラウザ自動化なしで SearXNG REST API と直接連携
- ✅ **Basic 認証**: Basic 認証で保護された SearXNG サーバーをサポート
- ✅ **Docker デプロイ**: Docker および Docker Compose による完全なコンテナ化
- ✅ **環境変数設定**: 環境変数による柔軟な設定管理

## クイックスタート

### NPM での使用

#### Stdio モード（デフォルト）

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### HTTP モード

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### 環境変数

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## 設定

### Claude Desktop の設定

Claude Desktop の `claude_desktop_config.json` ファイルに以下の設定を追加します：

stdio モード：

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### SearXNG サーバーのセットアップ

この MCP サーバーは SearXNG インスタンスへのアクセスが必要です。以下のいずれかを利用できます：

1. 公開 SearXNG インスタンスを使用する（`https://your.searxng.com` など）
2. 独自の SearXNG サーバーをデプロイする
3. Basic 認証付きのプライベート SearXNG インスタンスを使用する

### Basic 認証

SearXNG サーバーで Basic 認証が必要な場合：

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### トランスポートプロトコル

#### Stdio トランスポート

- MCP クライアント統合のデフォルトモード
- 通信に標準入出力を使用
- 直接的な MCP クライアント接続に最適

#### HTTP トランスポート

- StreamableHTTP JSON-RPC インターフェースを提供（プロトコルバージョン 2025-03-26）
- `/health` にヘルスチェックエンドポイントを搭載
- クライアント通信用の `/mcp` MCP エンドポイント
- 自動クリーンアップ付きのセッション管理をサポート
- クロスオリジンリクエスト向けの完全な CORS サポート
- Web ベースの統合や最新の MCP クライアントに最適

## インストール

### ソースから

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Docker デプロイ

`docker-compose.yml` ファイルを作成します：

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

実行コマンド：

```bash
docker-compose up -d
```

## MCP ツールの使用方法

このサーバーは、以下のパラメータを受け取る単一の `search` ツールを提供します：

#### パラメータ

- **queries**（必須）: 並列実行する検索クエリ文字列の配列
- **engines**（任意）: 使用する特定の検索エンジン（例: "google", "bing", "duckduckgo"）
- **categories**（任意）: 結果をフィルタリングする検索カテゴリ（例: "general", "images", "news"）
- **safesearch**（任意）: セーフサーチレベル（0=オフ, 1=中程度, 2=厳格）
- **language**（任意）: 検索言語コード（例: "en", "zh", "es"）

## 開発

### 前提条件

- Node.js 18 以上
- npm または yarn
- TypeScript

### ビルドコマンド

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### プロジェクト構成

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## API リファレンス

### SearXNG API 連携

このサーバーは SearXNG 検索 API と連携します。SearXNG API の機能の詳細については、次を参照してください: https://docs.searxng.org/dev/search_api.html

### エラー処理

サーバーは包括的なエラー処理を実装しています：

- **ネットワークエラー**: 自動リトライ機構（最大 3 回）
- **認証エラー**: 認証失敗時の明確なエラーメッセージ
- **API レート制限**: グレースフルデグラデーションおよびエラー報告
- **タイムアウト処理**: 設定可能なリクエストタイムアウト（デフォルト: 30 秒）

## モニタリング

### ヘルスチェック

HTTP モードではヘルスチェックエンドポイントを提供します：

```bash
curl http://localhost:3000/health
```

レスポンス：

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### ロギング

サーバーは設定可能なレベルで構造化ロギングを提供します：

- **ERROR**: 重大なエラーと障害
- **WARN**: 警告メッセージと機能低下
- **INFO**: 一般的な運用情報
- **DEBUG**: 詳細なデバッグ情報（`DEBUG=true` で有効化）

## トラブルシューティング

### よくある問題

1. **接続失敗**: `SEARXNG_URL` とネットワーク接続を確認してください
2. **認証エラー**: Basic 認証の `USERNAME` と `PASSWORD` を確認してください
3. **ポートがすでに使用中**: HTTP モードの環境変数 `PORT` を変更してください
4. **検索タイムアウト**: タイムアウトを増やすか、SearXNG サーバーのパフォーマンスを確認してください

### デバッグモード

詳細なトラブルシューティングのためにデバッグロギングを有効にします：

```bash
DEBUG=true npx searxng-mul-mcp
```

## ライセンス

MIT ライセンス - 詳細は LICENSE ファイルを参照してください。

## コントリビューション

1. リポジトリをフォークする
2. フィーチャーブランチを作成する
3. 変更を加える
4. 必要に応じてテストを追加する
5. プルリクエストを送信する

## サポート

問題や質問がある場合：

1. トラブルシューティングセクションを確認する
2. SearXNG ドキュメントを確認する
3. GitHub で Issue を作成する
