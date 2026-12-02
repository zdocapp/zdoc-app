<div align="center">
  <img src="https://raw.githubusercontent.com/tekgnosis-net/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ru)

# Fetcher MCP

Playwright ヘッドレスブラウザを使用して、Web ページコンテンツの取得および複数クエリの Google 検索を行う MCP サーバーです。

> 本プロジェクトは元の fetcher-mcp を拡張し、Google Search の自動化および Docker デプロイ向けの各種パフォーマンス・安定性向上機能を追加しています。

## 主なメリット

- **JavaScript サポート**: 従来の Web スクレイパーとは異なり、Fetcher MCP は Playwright を用いて JavaScript を実行するため、動的な Web コンテンツやモダンな Web アプリケーションに対応できます。

- **インテリジェントなコンテンツ抽出**: 内蔵の Readability アルゴリズムにより、広告やナビゲーションなどの不要な要素を除去し、Web ページのメインコンテンツを自動的に抽出します。

- **柔軟な出力形式**: HTML と Markdown の両方の出力形式に対応しており、さまざまな後続アプリケーションと容易に連携できます。

- **並列処理**: `fetch_urls` ツールは複数の URL を同時に取得（最大 5 ページ同時実行）し、スループットとメモリ使用量のバランスを最適化します。

- **Google Search 自動化**: `search` ツールはステルスブラウザセッションを再利用して複数キーワードの Google クエリを並列実行し、フィンガープリント状態を保持することで CAPTCHA の発生を抑えます。

- **リソース最適化**: 不要なリソース（画像、スタイルシート、フォント、メディア）を自動的にブロックし、帯域幅の消費を抑えてパフォーマンスを向上させます。

- **堅牢なエラー処理**: 包括的なエラー処理とログ記録により、問題のある Web ページを扱う場合でも安定した動作を保証します。ナビゲーションのタイムアウトが発生した場合でも、取得できた部分的なページコンテンツを抽出して返します。

- **設定可能なパラメータ**: タイムアウト、コンテンツ抽出、出力フォーマットを細かく制御でき、さまざまなユースケースに対応できます。

- **クラッシュ耐性の高い Docker デプロイ**: 強化された Chromium 起動フラグ（`--disable-gpu`、`--no-zygote`、`--disable-software-rasterizer`）を標準装備し、重い JavaScript ページでのレンダラークラッシュを防ぐために `shm_size: '2g'` を必要とします。

## クイックスタート

npx で直接実行します:

```bash
npx -y fetcher-mcp
```

初回セットアップ - ターミナルで次のコマンドを実行して必要なブラウザをインストールします:

```bash
npx playwright install chromium
```

### HTTP および SSE トランスポート

`--transport=http` パラメータを使用すると、Streamable HTTP エンドポイントと SSE エンドポイントの両方のサービスを同時に起動できます:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

起動後、サーバーは次のエンドポイントを提供します:

- `/mcp` - Streamable HTTP エンドポイント（モダンな MCP プロトコル）
- `/sse` - SSE エンドポイント（レガシー MCP プロトコル）

クライアントはニーズに応じて接続方法を選択できます。

### デバッグモード

`--debug` オプションを付けて実行すると、デバッグ用にブラウザウィンドウが表示されます:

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
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Docker Compose でのデプロイ

```yaml
services:
  fetcher-mcp:
    image: ghcr.io/tekgnosis-net/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "8098:3000"
    environment:
      - NODE_ENV=production
    # shm_size is REQUIRED — Docker's default 64 MB /dev/shm is too small for
    # Chromium's inter-process shared memory on heavy JS pages (SPAs, media-rich
    # sites). Without it, page.goto crashes with "Page crashed" immediately.
    shm_size: '2g'
    volumes:
      - ./playwright:/tmp
    # Using host network mode can improve browser access efficiency on Linux
    # network_mode: "host"
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

その後、次を実行します:

```bash
docker compose up -d
```

> **重要:** `shm_size: '2g'` キーは**必須**です。これを省略すると、JavaScript が重いページで Chromium のレンダラープロセスが即座にクラッシュし、ログに `page.goto: Page crashed` エラーが出力されます。複雑な SPA やメディアを多く含むページでは、`--disable-dev-shm-usage` フラグだけでは不十分です。

## 機能

- `fetch_url` - 指定された URL から Web ページコンテンツを取得します

  - Playwright ヘッドレスブラウザを使用して JavaScript を解析します
  - メインコンテンツのインテリジェントな抽出および Markdown への変換に対応しています
  - 次のパラメータをサポートしています:
    - `url`: 取得する Web ページの URL（必須パラメータ）
    - `timeout`: ページ読み込みタイムアウト（ミリ秒）、デフォルトは 30000（30 秒）
    - `waitUntil`: ナビゲーション完了とみなすタイミングを指定。選択肢: 'load'、'domcontentloaded'、'networkidle'、'commit'、デフォルトは 'load'
    - `extractContent`: メインコンテンツをインテリジェントに抽出するかどうか、デフォルトは true
    - `maxLength`: 返されるコンテンツの最大長（文字数）、デフォルトは無制限
    - `returnHtml`: Markdown の代わりに HTML コンテンツを返すかどうか、デフォルトは false
    - `waitForNavigation`: 初回ページ読み込み後に追加のナビゲーションを待機するかどうか（アンチボット検証があるサイトに有用）、デフォルトは false
    - `navigationTimeout`: 追加ナビゲーションの最大待機時間（ミリ秒）、デフォルトは 10000（10 秒）
    - `disableMedia`: メディアリソース（画像、スタイルシート、フォント、メディア）を無効にするかどうか、デフォルトは true
    - `debug`: デバッグモード（ブラウザウィンドウの表示）を有効にするかどうか。指定された場合、コマンドラインの --debug フラグを上書きします

- `fetch_urls` - 複数の URL から Web ページコンテンツを並列で一括取得します
  - マルチタブ並列取得によりパフォーマンスを向上させます
  - Web ページごとに明確に区切られた統合結果を返します
  - 次のパラメータをサポートしています:
    - `urls`: 取得する URL の配列（必須パラメータ）
    - その他のパラメータは `fetch_url` と同じです

- `search` - アンチボット対策付きで 1 つ以上のクエリに対して Google 検索を実行します
  - 複数クエリの実行時に単一の Chromium セッションを共有し、人間の操作を模倣します
  - クエリごとにフィンガープリントとストレージ状態を保存し、CAPTCHA やレート制限を軽減します
  - 次のパラメータをサポートしています:
    - `queries`: 実行する検索キーワードの配列（必須パラメータ）
    - `limit`: クエリあたりの最大結果数（デフォルト 10）
    - `timeout`: ページ読み込みタイムアウト（ミリ秒、デフォルト 60000）
    - `noSaveState`: true に設定するとフィンガープリント／状態ファイルの書き込みを無効にします
    - `locale`: 結果のパーソナライズ用のロケールヒント（デフォルト `en-US`）
    - `debug`: 手動で CAPTCHA に対応するためのヘッドフル Playwright モードを有効にします

- `browser_install` - Playwright Chromium ブラウザバイナリを自動的にインストールします

  - 必要な Chromium ブラウザバイナリが利用できない場合にインストールします
  - ブラウザのインストールエラーが発生した際に自動的に提案されます
  - 次のパラメータをサポートしています:
    - `withDeps`: Chromium ブラウザに必要なシステム依存関係をインストールするかどうか、デフォルトは false
    - `force`: Chromium がすでにインストールされている場合でも強制的にインストールするかどうか、デフォルトは false

## ヒント

### 特殊な Web サイトシナリオへの対応

#### アンチクローラー機構への対処

- **完全な読み込みを待機する**: CAPTCHA、リダイレクト、その他の検証機構を使用する Web サイトでは、プロンプトに次を含めます:

  ```
  Please wait for the page to fully load
  ```

  これにより `waitForNavigation: true` パラメータが使用されます。

- **タイムアウト時間を延長する**: 読み込みが遅い Web サイトの場合:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  これにより `timeout` と `navigationTimeout` の両方のパラメータが適切に調整されます。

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

- **コンテンツを HTML として返す**: デフォルトの Markdown ではなく HTML 形式が必要な場合:
  ```
  Please return the content in HTML format
  ```
  `returnHtml: true` を設定します。

### デバッグと認証

#### デバッグモードの有効化

- **動的なデバッグ有効化**: 特定の取得操作中にブラウザウィンドウを表示するには:
  ```
  Please enable debug mode for this fetch operation
  ```
  サーバーが `--debug` フラグなしで起動されていても `debug: true` が設定されます。

#### 認証にカスタム Cookie を使用する

- **手動ログイン**: ご自身の認証情報でログインするには:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  `debug: true` を設定するか `--debug` フラグを使用し、手動ログインのためにブラウザウィンドウを開いたままにします。

- **デバッグブラウザでの操作**: デバッグモードが有効な場合:

  1. ブラウザウィンドウが開いたままになります
  2. 認証情報を使用して Web サイトに手動でログインできます
  3. ログイン完了後、認証済みセッションを使用してコンテンツが取得されます

- **特定のリクエストのみデバッグを有効にする**: サーバーがすでに稼働している場合でも、特定のリクエストに対してのみデバッグモードを有効にできます:
  ```
  Please enable debug mode for this authentication step
  ```
  この特定のリクエストに対してのみ `debug: true` を設定し、手動ログイン用のブラウザウィンドウを開きます。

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

デバッグ用に表示可能なブラウザモードを有効にすることもできます:

```bash
node build/index.js --debug
```

## 関連プロジェクト

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp): 複数のキーワードで同時に並列検索を行える強力な Google 検索用 MCP サーバーです。バッチ検索操作やデータ収集に最適です。

## ライセンス

[MIT License](https://choosealicense.com/licenses/mit/) のもとでライセンスされています

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
