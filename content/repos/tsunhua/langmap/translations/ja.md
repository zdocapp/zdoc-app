# LangMap

LangMap は、世界中の言語のフレーズや表現を収集し、言語間の違いを可視化して、語学愛好家に価値ある学習リソースを提供することに注力した、オープンソースでコミュニティ主導の言語マッププラットフォームです。

**[→ langmap.io を使ってみる](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## 主な機能

- **言語マップ** — トップページのヒートマップにより、各言語の世界分布とコーパス充実度を可視化（Leaflet + OpenStreetMap）
- **表現検索** — キーワード、言語、地域など多次元での検索・絞り込みに対応し、表現グループ（Expression Group）内の異なる言語の翻訳を比較可能
- **表現の投稿** — ユーザーが新しい表現や同じ意味の多言語表現を一括投稿でき、システムが自動的に表現グループへ分類
- **学習ハンドブック（Handbook）** — Markdown ベースの構造化学習ノート。表現グループを埋め込むとターゲット言語を動的に切り替え、翻訳をリアルタイムレンダリング可能
- **コレクション** — 公開または非公開の表現コレクションを作成し、整理や共有が簡単
- **言語一覧** — 言語ごとにすべてのエントリを閲覧し、各言語のコーパス統計を確認可能
- **多言語 UI** — UI 言語の動的切り替えに対応し、コミュニティがオンラインで翻訳に貢献可能

> 詳細な機能計画は [PRD](./docs/specs/PRD.md)、技術アーキテクチャは [システムアーキテクチャ設計](./docs/design/system/architecture.md) をご参照ください。

## 技術スタック

| レイヤー | 技術 |
|------|------|
| フロントエンド | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| バックエンド | Hono + TypeScript + Cloudflare Workers |
| データベース | PostgreSQL + R2（オブジェクトストレージ） |
| デプロイ | Cloudflare Workers + Assets |

## 開発への参加

### 環境準備

- Node.js >= 22
- npm

### フロントエンド開発

```bash
cd web
npm install
npm run dev
```

### バックエンド開発

```bash
cd backend
npm install
npm run dev
```

バックエンドはローカルの Wrangler で実行し、`DATABASE_URL` を通じてローカルまたはテスト用 PostgreSQL に接続します。R2 はローカルエミュレーションを使用します。翻訳は Worker サーバー側の公式 `openai` SDK を通じて Cloudflare Workers AI の OpenAI 互換 API を呼び出します。

### ローカルフルスタック開発

```bash
./dev.sh
```

`./dev.sh` はフロントエンドと Worker を起動し、`backend/.dev.vars` または環境変数内の `DATABASE_URL` を確認します。データベースのスキーマとマイグレーションは `scripts/postgres/manage.py` によって管理され、dev スクリプト内でデータの再構築や削除は行いません。

- `./dev.sh`：ローカルのフルスタックサービスを起動します。
- `./dev.sh --port=8790`：ローカル API を指定ポートにバインドし、フロントエンドもそのポートへプロキシします。
- macOS では Homebrew で PostgreSQL をインストールできます。アプリとインポーターは Homebrew や `psql` に依存しません。

翻訳機能を使用するには `backend/.dev.vars` に Cloudflare 認証情報を設定する必要があります（このファイルはコミットされません）：

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

ローカルの Wrangler は `.dev.vars` を自動的に Worker へ読み込みます。`VITE_` プレフィックスのないトークンは Vite の `import.meta.env` を通じてブラウザに公開されることはありません。Cloudflare へのデプロイ時、アカウント ID はすでに `backend/wrangler.jsonc` に設定されているため、API トークンを Worker シークレットとして設定してください：

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### 完全ビルド

```bash
./build.sh
```

このスクリプトはフロントエンドの依存関係をインストールし、フロントエンドアプリをビルドして、成果物を `backend/public` ディレクトリにコピーします。

### データベース設定

空の PostgreSQL データベースを作成した後、`DATABASE_URL` を指定してベースラインを初期化します：

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

macOS では Homebrew を使用してローカルの PostgreSQL をインストール・起動できます：

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

ローカルの `.dev.vars` には最低限以下が必要です：

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

辞書の正規 CSV はまず `--check` で検証し、次に同じ `DATABASE_URL` を用いて `--apply` を実行します。エントリーポイントとフィールド契約は [scripts inventory](./docs/runbooks/scripts-inventory.md) に記載されています。

### コントリビューションガイド

1. このリポジトリをフォークする
2. フィーチャーブランチを作成する（`git checkout -b feat/your-feature`）
3. 変更をコミットする（`git commit -m 'feat: add your feature'`）
4. ブランチをプッシュする（`git push origin feat/your-feature`）
5. Pull Request を作成する

## デプロイ

`main` ブランチにコードをプッシュすると、Cloudflare が手動操作なしで自動的にビルド・デプロイします。

手動でデプロイする場合：

```bash
./deploy.sh
```

このコマンドはまずフロントエンドをビルドし、その後 Wrangler を使用してフロントエンドの静的アセット（Cloudflare Assets 経由）とバックエンド API（Cloudflare Workers 経由）をまとめて Cloudflare エッジネットワークへデプロイします。

実際に公開せず、デプロイ内容のみを検証する場合：

```bash
./deploy.sh --dry-run
```

バックエンドに変更がない場合はフロントエンドのビルドをスキップできます：

```bash
./deploy.sh --skip-build
```

## ドキュメント

- [ビジネス要件定義書 (BRD)](./docs/specs/BRD.md)
- [プロダクト要件定義書 (PRD)](./docs/specs/PRD.md)
- [システムアーキテクチャ設計](./docs/design/system/architecture.md)
- [API ドキュメント](./docs/api/)
- [機能モジュール設計](./docs/design/features/)

## ライセンス

[Apache-2.0](./LICENSE)
