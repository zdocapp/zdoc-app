<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**個人の財務を理解するための最も安全な方法。**

Whisper Money は、支出の追跡、分類、理解を支援するプライバシーファーストの個人向け財務管理アプリです。データを販売せず、広告のためのプロファイリングも行いません。コードベース全体が公開されているため、データがどこへ送られるかを正確に確認できます。

> 💬 **コミュニティに参加しましょう：** ヘルプを求めるユーザーでも、貢献したい開発者でも、[Discord サーバー](https://discord.gg/m8hUhx6D9D)への参加を歓迎します！フィードバックの共有、質問、新機能の議論、あるいはプライバシー愛好家同士の交流だけでも大歓迎です。

## 機能

- 🔐 **プライバシーファースト** — データはあなたのものであり、当社は決して販売しません。自己ホストして AI を[ローカルモデル](#ai-provider)に向ければ、すべてを完全にあなた自身のインフラ上に保てます
- 🏦 **銀行口座管理** — 複数の口座を一か所で追跡。手動入力、インポート、または[オープンバンキング](#bank-connections-open-banking)による銀行からの直接同期に対応
- 📊 **取引の分類** — 自動および手動の分類
- 🤖 **自動化ルール** — 取引を自動分類するルールを設定
- 📈 **財務インサイト** — 消費パターンを理解

## 技術スタック

- **バックエンド：** Laravel 13、PHP 8.5
- **フロントエンド：** React 19、Inertia.js v3、TypeScript
- **スタイリング：** Tailwind CSS v4
- **データベース：** MySQL
- **キャッシュ/キュー：** Redis
- **テスト：** Pest v4

## デザインシステム

インターフェースは、shadcn/ui と Tailwind トークンの上に構築された小さなデザインシステムに従っています。

- [`docs/design-system.md`](docs/design-system.md)：ルール（トークン、コンポーネント、金額、チャート、ページパターン）と既知のギャップのカタログ。
- [whisper.money/design-system](https://whisper.money/design-system)：実際のコンポーネントのライブプレビュー。ライト/ダーク、プライバシーモード、チャートテーマの切り替えを備えています。

## ローカルでの実行

### クイックスタート（推奨）

最も簡単な始め方は、自動セットアップスクリプトを使用することです。

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

インストール後、ブラウザで **<https://whisper.money.localhost>** にアクセスするだけです。

### 手動セットアップ

手動で設定したい場合：

1. **リポジトリをクローン：**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **セットアップスクリプトを実行：**

```bash
whispermoney install
```

### 利用可能なコマンド

> **重要：** 他のコマンドを使用する前に、必ず `whispermoney install` を実行してください。インストール手順をスキップすると、`start` などのコマンドは動作しません。

インストール後、`whispermoney` コマンドで一般的なタスクを実行できます。

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### 開発サーバー

ホットリロードを伴うアクティブな開発用：

```bash
composer run dev
```

これにより以下が同時に起動されます：

- PHP 開発サーバー（[Portless](https://portless.sh) HTTPS プロキシ経由）
- キューワーカー
- ログビューア（Pail）
- Vite 開発サーバー

アプリケーションは **<https://dev.whisper.money.localhost>** で利用できます。git worktree では、ブランチ名が自動的に接頭辞として付加されます（例：`https://fix-ui.dev.whisper.money.localhost`）。

## Docker での実行（本番イメージ）

本番用 Docker イメージをローカルでテストする場合：

1. **本番環境ファイルをコピー：**

```bash
cp .env.production.example .env
```

1. **サービスを起動：**

```bash
docker compose -f docker-compose.production.yml up -d
```

アプリケーションは `http://localhost:8080` で利用できます。

別のポートを使用するには、`APP_PORT` を設定します：

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Coolify へのデプロイ

Whisper Money は、Docker Compose テンプレートを使用して [Coolify](https://coolify.io) に簡単にデプロイできます。

### クイックデプロイ

1. Coolify で新しいリソースを作成し、**Docker Compose** を選択
2. ソースとして **Empty Compose File** を選択
3. テンプレートの内容を貼り付け：
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. デプロイ！

テンプレートには以下が含まれます：

- Whisper Money アプリケーションコンテナ
- ヘルスチェック付き MySQL 8.0 データベース
- データとストレージ用の永続ボリューム
- 自動生成されるデータベース認証情報

### 必須環境変数

| 変数               | 説明                                                         |
| ------------------ | ------------------------------------------------------------ |
| `RESEND_API_KEY`   | メールサービスの API キー（パスワードリセット、通知用）      |

> **注意**: `APP_KEY` と `APP_URL` は自動的に設定されます。初回起動時に `APP_KEY` が提供されていない場合、コンテナが自動生成します。

### 任意環境変数

| 変数                    | デフォルト | 説明                                                                                                                              |
| ----------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`     | ドリップメールを有効化（ウェルカム、オンボーディング、フィードバック）                                                             |
| `REGISTRATION_ENABLED`  | `true`     | `false` にすると公開登録を閉鎖（`/register` ルートは 403 を返し、すべての登録 CTA が非表示）し、`/login` は開いたまま維持          |
| `SUBSCRIPTIONS_ENABLED` | `false`    | Stripe サブスクリプションを有効化                                                                                                 |
| `STRIPE_KEY`            | -          | Stripe 公開可能キー                                                                                                               |
| `STRIPE_SECRET`         | -          | Stripe シークレットキー                                                                                                           |
| `STRIPE_WEBHOOK_SECRET` | -          | Stripe Webhook 署名シークレット                                                                                                   |
| `AI_PROVIDER`           | `gemini`   | すべての AI 機能の AI プロバイダ（`gemini`、`ollama`、`openai`、...）                                                            |
| `ENABLEBANKING_APP_ID` | -          | [銀行接続](#bank-connections-open-banking)を有効化；空欄ではオフのまま                                                             |
| `RUN_SCHEDULER`         | `true`     | このコンテナでスケジューラを停止したままにするには `false` に設定します（キューワーカーは引き続き動作します）。`true` または `false` のみ指定可能 |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 署名鍵。空欄の場合、コンテナは生成した鍵ペアを `storage/keys/oauth-*.key` に保持し、デプロイのたびに再利用します。ローテーションするには `storage/keys/oauth-*.key` と `storage/oauth-*.key` を削除してから再起動してください |

## 銀行接続（オープンバンキング）

銀行を接続すること——1 年分の取引明細を取り込み、自動的に最新状態を保つフロー——は、ライセンスを持つオープンバンキングアグリゲーター [EnableBanking](https://enablebanking.com) を経由します。これは**任意**の有償サードパーティサービスであり、セルフホストインストールではオフの状態で出荷されます。

これがなくてもアプリは完全に動作します。口座は手動で作成するか CSV インポートから埋められ、ブローカーや取引所（Indexa Capital、Coinbase、
Binance、Bitpanda、Wise、Interactive Brokers）は独自の API キーで接続し、EnableBanking には一切触れません。銀行接続は UI のどこにも表示されません。

有効にするには、EnableBanking から 2 つのものが必要です。**アプリケーション ID** と、そのアプリケーションに公開鍵部分が登録された **RSA 鍵ペア**
——すべての API 呼び出しは秘密鍵部分で署名された JWT です（`RS256`、アプリケーション ID を `kid` として使用）。アプリケーションのリダイレクト URL は `<APP_URL>/open-banking/callback` でなければならず、銀行がユーザーを送り返す場所です。

| 変数                             | デフォルト | 説明                                                                                        |
| -------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -          | アプリケーション ID                                                                         |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -          | RSA 秘密鍵へのパス。プロジェクトルートからの相対パス（例：`storage/keys/enablebanking.pem`） |
| `ENABLEBANKING_REDIRECT_URL`     | -          | `${APP_URL}/open-banking/callback`                                                          |

3 つすべてが同時に必要です。いずれかが欠けている場合、オープンバンキングはオフのままで、他の機能には影響しません。

## AI プロバイダ

Whisper Money の AI 機能（取引分類と自動化ルールの提案）は [`laravel/ai`](https://github.com/laravel/ai) 上で動作し、デフォルトで Google
**Gemini** を使用します。プロバイダはモデルとは独立して設定可能なため、アプリを **`laravel/ai` がサポートする任意のテキストプロバイダ**に向けることができます
——`gemini`、`openai`、`anthropic`、`azure`、`groq`、`xai`、`deepseek`、`mistral`、セルフホストの
**[Ollama](https://ollama.com)** サーバー、または OpenAI API を話す任意のエンドポイント向けの `openai-compatible`。Ollama は AI 処理を完全にローカルかつプライベートに保つ代表的なケースです
——データはインフラから外に出ません——が、この切り替えは汎用的です。

各プロバイダには `laravel/ai` 用に独自の認証情報が必要です（例：
`GEMINI_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY`、`OLLAMA_URL`）。未知または非テキストのプロバイダは、AI 機能の実行時に速やかに失敗します。

| 変数                        | デフォルト               | 説明                                                                 |
| --------------------------- | ------------------------ | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`                 | すべての AI 機能のプロバイダ。一度設定すればすべて切り替わります。   |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`            | ルール提案のみプロバイダを上書き。                                   |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`            | 取引分類のみプロバイダを上書き。                                     |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`            | 統計レポート要約のみプロバイダを上書き。                             |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`    | ルール提案に使用するモデル。                                         |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`    | 取引分類に使用するモデル。                                           |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`    | 統計レポート要約に使用するモデル。                                   |
| `AI_REPORTS_TIMEOUT`        | `30`                     | AI 要約なしでレポートが投稿されるまでの秒数。                        |
| `GEMINI_API_KEY`            | -                        | プロバイダが `gemini` の場合に必須。                                 |
| `OLLAMA_URL`               | `http://localhost:11434`  | Ollama サーバー URL（プロバイダが `ollama` の場合に使用）。           |
| `OLLAMA_API_KEY`            | -                        | 任意。認証プロキシの背後でのみ必要。                                 |
| `OPENAI_COMPATIBLE_URL`     | -                        | OpenAI 互換エンドポイントのベース URL（プロバイダが `openai-compatible` の場合に必須）。 |
| `OPENAI_COMPATIBLE_API_KEY` | -                        | 任意。設定すると bearer トークンとして送信されます。                 |

### 例：Ollama による完全ローカル AI

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
```

先に Ollama サーバーでモデルをプルしておいてください（`ollama pull gemma3:12b`）。他のプロバイダも同じパターンです。`AI_PROVIDER`、そのプロバイダの認証情報、`*_MODEL` 変数をそのモデルのいずれかに設定します。Gemini がデフォルトのままなので、既存のデプロイには影響しません。

### 任意の OpenAI 互換エンドポイント

多くのサービスやローカルサーバーは、OpenAI でなくても OpenAI Chat Completions API を話します
：[OrcaRouter](https://www.orcarouter.ai/) のようなルーター/ゲートウェイサービス、LM Studio や
vLLM のようなローカルランタイム、Together や Fireworks のようなホステッド推論、LiteLLM インスタンス、あるいは自社の企業プロキシ。`AI_PROVIDER=openai-compatible` を設定し、アプリをそのいずれかに向けます。

- `OPENAI_COMPATIBLE_URL` は**必須**です——アプリが `chat/completions` を追加するベース URL なので、バージョン付きルート（例：`.../v1`）を指定してください。空のままだと AI 機能の実行時に失敗します。
- `OPENAI_COMPATIBLE_API_KEY` は**任意**です——設定すると `Authorization: Bearer <key>` として送信されます。認証しないローカルサーバーでは空のままにしてください。
- `*_MODEL` 変数には、そのエンドポイントが**提供する**モデル名を指定する必要があります。デフォルトはなく、Gemini のデフォルト値はそれには無意味です。
- `openai-compatible` スロットは**1 つだけ**なので、同時に設定できるエンドポイントは 1 つだけです。2 つに接続するには、手前にルーターを置いてください。

OrcaRouter の例：

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
```

`orcarouter/auto` は OrcaRouter にモデルを選択させます。直接名前を指定すること（`provider/model-name`）も可能です。他の OpenAI 互換エンドポイントも同じ形に従います——URL とモデル名だけが変わります。

## ライセンス

本作品は [Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] の下でライセンスされています。

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
