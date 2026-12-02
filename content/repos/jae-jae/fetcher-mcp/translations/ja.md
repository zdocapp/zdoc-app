<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

Playwright ヘッドレスブラウザを使用して Web ページのコンテンツを取得する MCP サーバー。

> 🌟 **おすすめ**: [OllaMan](https://ollaman.com/) - 強力な Ollama AI モデルマネージャー。

## スポンサー

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) は、倫理的なレジデンシャル、モバイル、ISP、データセンタープロキシに加え、スクレイピングや AI 自動化ツールを提供しています。

コード `JAEJAE` を使用すると、レジデンシャルプロキシが 10% オフになります。[今すぐプロキシを入手 →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## 主な特長

- **JavaScript 対応**: 従来の Web スクレイパーとは異なり、Fetcher MCP は Playwright を使用して JavaScript を実行するため、動的な Web コンテンツや最新の Web アプリケーションにも対応できます。

- **インテリジェントなコンテンツ抽出**: 組み込みの Readability アルゴリズムにより、Web ページから広告やナビゲーションなどの不要な要素を取り除き、本文を自動抽出します。

- **柔軟な出力形式**: HTML と Markdown の両方の出力形式に対応しており、さまざまな後続アプリケーションと容易に連携できます。

- **並列処理**: `fetch_urls` ツールにより複数の URL を同時に取得でき、バッチ処理の効率を大幅に向上させます。

- **リソース最適化**: 不要なリソース（画像、スタイルシート、フォント、メディア）を自動的にブロックし、帯域幅の消費を抑えてパフォーマンスを向上させます。

- **堅牢なエラー処理**: 包括的なエラーハンドリングとログ記録により、問題のある Web ページを扱う場合でも安定した動作を実現します。

- **設定可能なパラメータ**: タイムアウト、コンテンツ抽出、出力形式を細かく制御でき、さまざまなユースケースに対応します。

## クイックスタート

npx で直接実行:

```bash
npx -y fetcher-mcp
```

初回セットアップ - ターミナルで以下のコマンドを実行し、必要なブラウザをインストールします:

```bash
npx playwright install chromium
```

### HTTP および SSE トランスポート

`--transport=http` パラメータを使用すると、Streamable HTTP エンドポイントと SSE エンドポイントの両サービスを同時に起動できます:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

起動後、サーバーは以下のエンドポイントを提供します:

- `/mcp` - Streamable HTTP エンドポイント（最新の MCP プロトコル）
- `/sse` - SSE エンドポイント（レガシーな MCP プロトコル）
- `/openapi.json` - REST ツール API 用の OpenAPI 3.1 仕様（HTTP モードのみ）
- `POST /tools/{name}` - 各ツールの REST エンドポイント（`fetch_url`、`fetch_urls`、`browser_install`）

クライアントは用途に応じて接続方法を選択できます。Stdio モードでは HTTP、SSE、REST ルートは提供されません。

> **認証なし。** `/openapi.json` および `POST /tools/{name}` は呼び出し元の認証を行いません。これにはホスト上にブラウザをインストールする `browser_install` も含まれます。これらのエンドポイントは localhost または信頼できる内部ネットワーク上でのみ使用してください。信頼できないネットワークに公開しないでください（例：ネットワーク外部からポートに到達可能な状態で `--host=0.0.0.0` にバインドするなど）。

### デバッグモード

デバッグ用にブラウザウィンドウを表示するには、`--debug` オプションを付けて実行します:

```bash
npx -y fetcher-mcp --debug
```

## MCP 設定

Claude Desktop でこの MCP サーバーを設定します:

macOS の場合: `~/Library/Application Support/Claude/claude_desktop_config.json`

Windows の場合: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Docker デプロイ

### Docker での実行

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Docker Compose でのデプロイ

`docker-compose.yml` ファイルを作成します:

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

その後、以下を実行します:

```bash
docker-compose up -d
```

## 機能

- `fetch_url` - 指定した URL から Web ページのコンテンツを取得

  - Playwright ヘッドレスブラウザを使用して JavaScript を解析
  - 本文のインテリジェント抽出と Markdown への変換をサポート
  - 以下のパラメータをサポート:
    - `url`: 取得する Web ページの URL（必須パラメータ）
    - `timeout`: ページ読み込みタイムアウト（ミリ秒）、デフォルトは 30000（30 秒）
    - `waitUntil`: ナビゲーション完了とみなすタイミングを指定、選択肢: 'load'、'domcontentloaded'、'networkidle'、'commit'、デフォルトは 'load'
    - `extractContent`: 本文をインテリジェントに抽出するかどうか、デフォルトは true
    - `maxLength`: 返却するコンテンツの最大長（文字数）、デフォルトは制限なし
    - `returnHtml`: Markdown の代わりに HTML コンテンツを返すかどうか、デフォルトは false
    - `returnText`: Markdown の代わりにプレーンテキスト（ページ body の `innerText`）を返すかどうか。Readability 抽出と Markdown 変換をスキップします。デフォルトは false。省略した場合は従来と同じ Markdown 出力が返されます
    - `waitForNavigation`: 初回ページ読み込み後に追加のナビゲーションを待機するかどうか（アンチボット認証のあるサイトに有用）、デフォルトは false
    - `navigationTimeout`: 追加のナビゲーションを待機する最大時間（ミリ秒）、デフォルトは 10000（10 秒）
    - `disableMedia`: メディアリソース（画像、スタイルシート、フォント、メディア）を無効化するかどうか、デフォルトは true
    - `debug`: デバッグモード（ブラウザウィンドウの表示）を有効にするかどうか、指定した場合はコマンドラインの --debug フラグを上書きします

- `fetch_urls` - 複数の URL から Web ページのコンテンツを並列で一括取得
  - マルチタブ並列取得によりパフォーマンスを向上
  - 各 Web ページを明確に区切った統合結果を返却
  - 以下のパラメータをサポート:
    - `urls`: 取得する URL の配列（必須パラメータ）
    - その他のパラメータは `fetch_url` と同じ

- `browser_install` - Playwright Chromium ブラウザバイナリを自動インストール

  - 利用できない場合に必要な Chromium ブラウザバイナリをインストール
  - ブラウザのインストールエラーが発生した際に自動的に提案
  - 以下のパラメータをサポート:
    - `withDeps`: Chromium ブラウザに必要なシステム依存関係をインストールするかどうか、デフォルトは false
    - `force`: Chromium が既にインストールされている場合でも強制的にインストールするかどうか、デフォルトは false

## ヒント

### 特殊な Web サイトへの対応

#### アンチクローラー対策への対処

- **完全な読み込みを待つ**: CAPTCHA、リダイレクト、その他の認証機構を使用する Web サイトの場合、プロンプトに以下を含めます:

  ```
  Please wait for the page to fully load
  ```

  これにより `waitForNavigation: true` パラメータが使用されます。

- **タイムアウト時間を延ばす**: 読み込みが遅い Web サイトの場合:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  これにより `timeout` と `navigationTimeout` の両パラメータが適切に調整されます。

#### コンテンツ取得の調整

- **元の HTML 構造を保持する**: コンテンツ抽出が失敗する可能性がある場合:

  ```
  Please preserve the original HTML content
  ```

  `extractContent: false` と `returnHtml: true` を設定します。

- **ページ全体のコンテンツを取得する**: 抽出されたコンテンツが少なすぎる場合:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  `extractContent: false` を設定します。

- **コンテンツを HTML で返す**: デフォルトの Markdown ではなく HTML 形式が必要な場合:
  ```
  Please return the content in HTML format
  ```
  `returnHtml: true` を設定します。

- **表示テキストのみを返す**: Markdown マークアップが不要な場合:
  ```
  Please return only the visible text
  ```
  `returnText: true` を設定します。

### リクエスト対象

`fetch_url` および `fetch_urls` は `http:` と `https:` の URL のみを受け付けます。ループバック、プライベート、リンクローカル、およびクラウドメタデータ宛先はデフォルトでブロックされており、数値形式の IP 表記（10 進数、16 進数、8 進数、短縮形式）や `localhost`、`metadata.google.internal` などの名前も含まれます。ブロックされたホスト名を含め、これらの宛先を許可するには `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` を設定してください。

ブロックリスト自体に含まれていないホスト名はブラウザが取得する前に名前解決されず、リダイレクトも再チェックされません。プライベートアドレスに解決される名前や内部アドレスへのリダイレクトは、そのアドレスに到達する可能性があります。

### デバッグと認証

#### デバッグモードの有効化

- **動的なデバッグ有効化**: 特定の取得操作中にブラウザウィンドウを表示するには:
  ```
  Please enable debug mode for this fetch operation
  ```
  サーバーが `--debug` フラグなしで起動されていても `debug: true` が設定されます。

#### 認証用カスタム Cookie の使用

- **手動ログイン**: ご自身の認証情報でログインするには:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  `debug: true` を設定するか `--debug` フラグを使用し、手動ログインのためにブラウザウィンドウを開いたままにします。

- **デバッグブラウザでの操作**: デバッグモードが有効な場合:

  1. ブラウザウィンドウが開いたままになります
  2. ご自身の認証情報を使って Web サイトに手動でログインできます
  3. ログイン完了後、認証済みセッションでコンテンツが取得されます

- **特定のリクエストでデバッグを有効化**: サーバーが既に稼働している場合でも、特定のリクエストに対してデバッグモードを有効にできます:
  ```
  Please enable debug mode for this authentication step
  ```
  この特定のリクエストに対してのみ `debug: true` を設定し、手動ログイン用にブラウザウィンドウを開きます。

## 開発

### 依存関係のインストール

```bash
npm install
```

### Playwright ブラウザのインストール

Playwright に必要なブラウザをインストールします:

```bash
npm run install-browser
```

### サーバーのビルド

```bash
npm run build
```

## デバッグ

デバッグには MCP Inspector を使用します:

```bash
npm run inspector
```

デバッグ用に可視ブラウザモードを有効にすることもできます:

```bash
node build/index.js --debug
```

## 関連プロジェクト

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): 複数のキーワードで同時に並列検索できる強力な Google 検索用 MCP サーバー。バッチ検索やデータ収集に最適です。

## ライセンス

[MIT License](https://choosealicense.com/licenses/mit/) の下でライセンスされています

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
