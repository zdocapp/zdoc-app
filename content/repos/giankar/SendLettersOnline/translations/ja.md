# Send Letters Online: API および MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**公式サイト：[SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

[Send Letters Online](https://sendlettersonline.co.uk) を通じて物理的な郵便書簡を送信するための開発者向けドキュメントとサンプル集です。

このリポジトリはホスト型サービスのドキュメントを提供するものであり、非公開アプリケーション、セルフホスト可能なサーバー、または公式 SDK は含まれていません。

## 連携方式の選択

| 連携方式 | エンドポイント | 用途 |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | 直接的な HTTP 連携 |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | 対応 AI アシスタント |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | 対応エージェントプラットフォーム |

これら 3 つはすべて同一の有効化された顧客アカウント、Account Credit、および注文履歴を共有します。クレジットを追加しただけでは API アクセスは有効になりません。

## 安全に始める

1. [Send Letters Online](https://sendlettersonline.co.uk) でアカウントを作成します。
2. [API アクセス](https://sendlettersonline.co.uk/app/api-access) を開き、アクセスの有効化を手配して API キーを安全に取得します。
3. シェルの安全な環境変数・シークレット管理機能を使い、キーを `SLO_API_KEY` として設定します。リポジトリ、スクリーンショット、チャット、Issue には絶対に記載しないでください。
4. 読み取り専用の残高照会リクエストを試します：

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

レスポンスには `balanceCents`（整数のペンス）と `currency: "GBP"` が含まれます。

あるいは Node.js 20 以降を使って以下を実行できます：

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

実行可能なサンプルはデータの読み取りのみを行います。注文を発行することは決してありません。

## ドキュメント

- [REST リクエスト、アップロード、エラー](docs/rest-api.md)
- [Claude および Cursor 向け MCP セットアップ](docs/mcp.md)
- [共通エージェントツール入力と確認フロー](docs/agent-tools.md)
- [A2A メッセージング](docs/a2a.md)
- [セキュリティと安全な連携](SECURITY.md)

## 課金・支出に関する重要な保護措置

- REST の `POST /orders` は即座に注文を作成し決済します。見積もり確認のハンドシェイクはありません。
- MCP と A2A では `preview_letter_price` を提供しています。`confirmed: true` を指定せずに `create_letter_order` を呼び出すと見積もりのみを返し、注文は作成されません。
- 確定済みのエージェント注文では、現在の見積もりと一致する `expectedTotalPence` も必須です。クライアントは対象の書簡、宛先、合計金額について人間の承認を取得する必要があります。
- API 操作は本番環境で即時実行されます。サンドボックスやテストモード用の認証情報があると仮定しないでください。
- 結果が不明な注文作成リクエストを自動的にリトライしないでください。重複発送や二重課金を防ぐため、まず注文履歴を確認してください。

英国向けの配送サービスには Second Class、First Class、Signed For、Tracked、Special Delivery の各オプションがあります。利用可否は宛先と現行のサービス規約に依存します。郵便の配達目安は無条件の配達保証ではありません。

## 関連リンク

- [開発者向けサイト](https://sendlettersonline.co.uk/developers)
- [MCP サイト](https://sendlettersonline.co.uk/mcp)
- [料金](https://sendlettersonline.co.uk/pricing)
- [利用規約](https://sendlettersonline.co.uk/terms)
- [サポート](mailto:hello@sendlettersonline.co.uk)

ドキュメントは 2026 年 11 月 24 日に実装と照合して確認済みです。料金については合計金額をハードコードせず、最新のエージェント見積もりを取得してください。
