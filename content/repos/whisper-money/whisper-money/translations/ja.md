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

## Rust になりました

v1.0.0 以降、バックエンドは [Laravel Rust](https://laravel.com/rust/docs/0.x) 上で動作します。これは、当初の Laravel（PHP）アプリを 1:1 で置き換えたものです。同じサーバー、データベース、アカウントで本番環境にて計測したところ、主要ページの応答は 31 % 高速になり、読み込み完了は 32 % 早くなりました：[ページごとの数値](rust/README.md#performance-php-vs-rust)。

すでに 0.x バージョンをセルフホストしている場合は、新しいイメージを取得する前に [0.x からのアップグレード](#upgrading-from-0x)をご確認ください。

## 機能

- 🔐 **プライバシーファースト** — データはあなたのものであり、当社は決して販売しません。自己ホストし、AI を[ローカルモデル](#ai-provider)に向け、[テレメトリをオフ](#telemetry)にすれば、すべてを完全にあなた自身のインフラ上に保てます
- 🏦 **銀行口座管理** — 複数の口座を一か所で追跡。手動入力、インポート、または[オープンバンキング](#bank-connections-open-banking)による銀行からの直接同期に対応
- 📊 **取引の分類** — 自動および手動の分類
- 🤖 **自動化ルール** — 取引を自動分類するルールを設定
- 📈 **財務インサイト** — 消費パターンを理解

## 技術スタック

- **バックエンド：** [Laravel Rust](https://laravel.com/rust/docs/0.x)（Axum と Tokio）、[`rust/`](rust/README.md) 内
- **フロントエンド：** React 19、Inertia.js v3、TypeScript
- **スタイリング：** Tailwind CSS v4
- **データベース：** MySQL 8。キュー、キャッシュ、そしてデフォルトではセッションも保持します
- **Redis：** 任意。セッション用
- **テスト：** `cargo test` と Vitest

## デザインシステム

インターフェースは、shadcn/ui と Tailwind トークンの上に構築された小さなデザインシステムに従っています。

- [`docs/design-system.md`](docs/design-system.md)：ルール（トークン、コンポーネント、金額、チャート、ページパターン）と既知のギャップのカタログ。
- [whisper.money/design-system](https://whisper.money/design-system)：実際のコンポーネントのライブプレビュー。ライト/ダーク、プライバシーモード、チャートテーマの切り替えを備えています。

## ローカルでの実行

アプリを試すには、[Docker イメージを実行](#running-with-docker-production-image)してください。開発に取り組むには、[Rust](https://rustup.rs)（rustup が固定されたツールチェーンをインストールします）、[Bun](https://bun.sh)、npm 付きの Node.js（インストールスクリプトが呼び出します）、データベース用の Docker、そしてスキーマを読み込む `mysql` クライアントが必要です。

1. **リポジトリをクローンし、MySQL を起動：**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **バックエンドを起動：**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Vite を起動**（ホットリロード付きのフロントエンド用に、リポジトリのルートで別のターミナルから）：

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

アプリは **<http://localhost:8000>** で利用できます。新しいアカウントを検証するメールなどは、バックエンドの出力に書き出されます。テスト、ワーカーとスケジューラ、データベーススキーマなど残りの内容は [`rust/README.md`](rust/README.md) にあります。

## Docker での実行（本番イメージ）

`ghcr.io/whisper-money/whisper-money` は、Web サーバー、キューワーカー、スケジューラをすべて 1 つのコンテナに含んでいます。`latest` は最新のビルドです。特定のバージョンに留まるには、そのタグ（`1.0.0`、`1.0`、`1`）を使用してください。

1. **リポジトリを取得**（Compose ファイルのため）し、本番環境ファイルをコピー：

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **暗号化キーを生成**し、`.env` の `APP_KEY` に設定します。これは保管してください。これがないと銀行の認証情報や二要素認証のシークレットを読み取れません。

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. `.env` に **`DB_PASSWORD`** を設定し、`APP_URL` をアプリを開くアドレスに設定します。それ以外の値（`localhost` の代わりに `127.0.0.1` にしただけでも）では `400 Bad request` が表示されます。

4. **サービスを起動：**

```bash
docker compose -f docker-compose.production.yml up -d
```

アプリケーションは `http://localhost:8080` で利用できます。メールプロバイダを設定するまで、メールはコンテナのログに出力されます。新しいアカウントを検証するリンクも同様です：

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

別のポートを使用するには、`.env` で `APP_PORT`（`APP_PORT=3000`）と `APP_URL` を設定し、再度 `up -d` を実行します。

セッションを MySQL ではなく Redis に保持するには、`.env` で `SESSION_DRIVER=redis` と `REDIS_HOST=redis` を設定し、任意のサービスも起動します：

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Coolify へのデプロイ

Whisper Money は、Docker Compose テンプレートを使用して [Coolify](https://coolify.io) に簡単にデプロイできます。

### クイックデプロイ

1. Coolify で新しいリソースを作成し、**Docker Compose** を選択
2. ソースとして **Empty Compose File** を選択
3. テンプレートの内容を貼り付け：
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Docker が使える任意のマシンで `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` を実行し、出力された値を Coolify の **Environment Variables** に `APP_KEY` として保存して、デプロイします！
5. アプリを開いて登録します。`MAIL_MAILER` とその認証情報を設定するまでメールは送信されません。アカウントを検証するリンクは `whisper-money` コンテナのログにあります（`verify-email` を検索してください）

テンプレートには以下が含まれます：

- Whisper Money アプリケーションコンテナ
- ヘルスチェック付き MySQL 8.0 データベース
- データとストレージ用の永続ボリューム
- 自動生成されるデータベース認証情報

## 設定

### 必須環境変数

Coolify テンプレートと `.env.production.example` では、✓ の付いた項目がすでに設定されています。

| 変数           | 値 | |
| ------------------ | ----- | - |
| `APP_KEY`          | 上記の手順で実行した `whisper-money key:generate --show` が出力する値。空のままにすると起動のたびに新しいキーが作られ、前のキーで暗号化されたものは失われます | |
| `APP_URL`          | アプリが提供されるアドレス。サブドメインを除き、他のホストは `400` になります | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | MySQL データベース | ✓ |
| `CACHE_STORE`      | `database`：コンテナは他の値では起動しません | ✓ |
| `QUEUE_CONNECTION` | `database`：コンテナは他の値では起動しません | ✓ |
| `MAIL_MAILER`      | `resend`（`RESEND_API_KEY` と併用）、`smtp`（`MAIL_HOST`、`MAIL_PORT`、`MAIL_USERNAME`、`MAIL_PASSWORD` と併用）、`ses`（`AWS_ACCESS_KEY_ID`、`AWS_SECRET_ACCESS_KEY`、`AWS_DEFAULT_REGION` と併用）、またはコンテナのログに書き出すだけの `log` | ✓ |

### 任意環境変数

| 変数                    | デフォルト | 説明                                                                                                                              |
| ----------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`     | ドリップメールを有効化（ウェルカム、オンボーディング、フィードバック）                                                             |
| `REGISTRATION_ENABLED`  | `true`     | `false` にすると公開登録を閉鎖（`/register` ルートは 403 を返し、すべての登録 CTA が非表示）し、`/login` は開いたまま維持          |
| `SUBSCRIPTIONS_ENABLED` | `false`    | Stripe サブスクリプションを有効化                                                                                                 |
| `STRIPE_KEY`            | -          | Stripe 公開可能キー                                                                                                               |
| `STRIPE_SECRET`         | -          | Stripe シークレットキー                                                                                                           |
| `STRIPE_WEBHOOK_SECRET` | -          | Stripe Webhook 署名シークレット                                                                                                   |
| `AI_PROVIDER`           | `gemini`   | すべての AI 機能の AI プロバイダ（`gemini`、`ollama`、`openai-compatible`）                                                       |
| `ENABLEBANKING_APP_ID` | -          | [銀行接続](#bank-connections-open-banking)を有効化；空欄ではオフのまま                                                             |
| `TELEMETRY_ENABLED`     | `true`     | `false` にすると Whisper Money に利用イベントを送信しません（[テレメトリ](#telemetry)）                                            |
| `EMAIL_VERIFICATION_ENABLED` | `true` | `false` にすると、メールを検証せずに新規ユーザーを入れることができます                                                             |
| `SESSION_DRIVER`        | `database` | セッションの保存先：`database`、`redis`、`file`、`cookie`                                                                         |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | `SESSION_DRIVER=redis` 用の Redis。イメージには含まれません。`REDIS_URL` を設定するとこれらすべてを置き換えます |
| `LOG_CHANNEL`           | `stderr`   | `stderr`（`docker logs`）または `daily`（`storage/logs` 内のファイル）                                                            |
| `TRUSTED_PROXIES`       | すべて     | `X-Forwarded-*` ヘッダーを信頼するプロキシの IP または CIDR をカンマ区切りで指定。公開サーバーでは設定してください                 |
| `RUN_MIGRATIONS`        | `true`     | `false` にすると起動時にスキーマを確認するだけで、マイグレーションを実行しません                                                   |
| `RUN_WORKERS`           | `true`     | `false` にするとこのコンテナでキューワーカーを実行しません                                                                         |
| `RUN_SCHEDULER`         | `true`     | `false` にするとこのコンテナでスケジューラを実行しません。スケジューラを実行できるコンテナは 1 つだけです                           |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 署名鍵。空欄の場合、コンテナは `storage/keys/oauth-*.key` の鍵ペアを使用し、なければ `storage/oauth-*.key` に生成して、デプロイのたびに再利用します。ローテーションするには両方を削除してから再起動してください |

イメージの詳細は [`docker/rust/README.md`](docker/rust/README.md) で説明しています。

### テレメトリ

テレメトリはデフォルトで有効です。公開イメージは、利用イベント（ページビュー、クリックしたテキストを含まないクリック、アプリ内での操作）をあなたのドメインでタグ付けして Whisper Money の PostHog に送信し、サインインしているユーザーのメールアドレスと名前に関連付けます。オフにするには、以下を設定して再度 `up -d` を実行します（Coolify では再デプロイ）。その後 PostHog は起動されません。以前にアプリを使用したブラウザは、サーバーへの次のリクエストまで、テレメトリが有効な状態で保存済みのページをもう一度開くことがあります：

```dotenv
TELEMETRY_ENABLED=false
```

### 0.x からのアップグレード

この手順は Docker イメージと Coolify 向けです。`setup.sh` で行ったインストールはリポジトリの PHP コードを実行しますが、1.0.1 でスクリプトとともに削除されており、まだアップグレード経路はありません。そのようなインストールで `whispermoney upgrade` を実行しないでください。削除を取得して途中で止まってしまいます。代わりに最後の 0.x リリースに固定してください。これによりアップグレードを促す表示も止まります（すでに取得してしまった場合も、同じコマンドでコードが戻ります。データベースボリュームは影響を受けません）：

```bash
git checkout v0.2.16
```

データベース、ストレージボリューム、`APP_KEY` は引き継がれます。3 つとも保持してください。このイメージの新機能：[テレメトリ](#telemetry)。オフにしない限り有効です。0.x イメージは Redis を内蔵した PHP で動作しており、新しいイメージはその設定の一部では起動を拒否します：

1. `APP_KEY` を保存します。設定したことがない場合、0.x は起動時に使用中のキーをログに出力していました。コンテナを再作成する前にコピーし、設定してください。
2. データベースをバックアップします。
3. 最後の 0.x イメージ `ghcr.io/whisper-money/whisper-money:v0.2.16-production` を一度起動します（すでに 0.2.16 を実行していても）。Compose では `.env` の `WHISPER_IMAGE` にそれを設定して `up -d` を実行します。Coolify では `image:` 行を変更して再デプロイします。これにより最後の PHP マイグレーションが適用されます。新しいイメージはこれを実行できないため、適用されていないと起動を拒否します。
4. このカウントが減らなくなるまで実行したままにします。新しいイメージは 0.x がキューに入れたものを実行できないため、`failed_jobs` に移動します。

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. `.env` の以下の変数を変更します。Coolify ではテンプレートを再度貼り付けるか、compose ファイルのこれらの行を編集します：

| 変数                   | 0.x             | 現在                                          |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`、または削除                         |
| `LOG_LEVEL`                | `error`         | `MAIL_MAILER=log` の場合は `info`、そうでないとメールが表示されません |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`、または自前の Redis を使う場合は `redis` |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Redis を実行していない限り削除               |
| `APP_URL`                  | 任意の値で動作  | アプリを開くアドレス。他のホストは `400` になります |
| `APP_KEY`                  | 空でも可        | 保存したキー                                 |
| `AI_PROVIDER`              | 任意の `laravel/ai` プロバイダ | `gemini`、`ollama`、`openai-compatible`（[AI プロバイダ](#ai-provider)） |

6. イメージを `ghcr.io/whisper-money/whisper-money:latest` に戻し（Compose では `WHISPER_IMAGE` を削除）、取得して起動します。「ログイン状態を保持」にチェックを入れていなかったユーザーは一度だけ再ログインします。

PHP のままにするには、最後の 0.x イメージ `ghcr.io/whisper-money/whisper-money:v0.2.16-production` に固定してください。

## 銀行接続（オープンバンキング）

銀行を接続すること——1 年分の取引明細を取り込み、自動的に最新状態を保つフロー——は、ライセンスを持つオープンバンキングアグリゲーター [EnableBanking](https://enablebanking.com) を経由します。これは**任意**の有償サードパーティサービスであり、セルフホストインストールではオフの状態で出荷されます。

これがなくてもアプリは完全に動作します。口座は手動で作成するか CSV インポートから埋められ、ブローカーや取引所（Indexa Capital、Coinbase、Binance、Bitpanda、Wise、Interactive Brokers）は独自の API キーで接続し、EnableBanking には一切触れません。銀行接続は UI のどこにも表示されません。

有効にするには、EnableBanking から 2 つのものが必要です。**アプリケーション ID** と、そのアプリケーションに公開鍵部分が登録された **RSA 鍵ペア**——すべての API 呼び出しは秘密鍵部分で署名された JWT です（`RS256`、アプリケーション ID を `kid` として使用）。アプリケーションのリダイレクト URL は `<APP_URL>/open-banking/callback` でなければならず、銀行がユーザーを送り返す場所です。

| 変数                             | デフォルト | 説明                                                                                        |
| -------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -          | アプリケーション ID                                                                         |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -          | RSA 秘密鍵へのパス。コンテナ内の `/app` からの相対パス（例：`storage/keys/enablebanking.pem`） |
| `ENABLEBANKING_REDIRECT_URL`     | -          | `${APP_URL}/open-banking/callback`                                                          |

鍵は、アプリのユーザーが読み取れるようストレージボリュームに配置します：

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

3 つすべてが同時に必要です。いずれかが欠けている場合、オープンバンキングはオフのままで、他の機能には影響しません。

## AI プロバイダ

Whisper Money の AI 機能（取引分類、自動化ルールの提案、要約）は、デフォルトで Google **Gemini** を使用します。プロバイダはモデルとは独立して設定可能です：

- `gemini`（デフォルト）；
- `ollama`：セルフホストの **[Ollama](https://ollama.com)** サーバー。AI 処理を完全にローカルかつプライベートに保ちます。データはインフラから外に出ません；
- `openai-compatible`：[OpenAI API を話す任意のエンドポイント](#any-openai-compatible-endpoint)向け。

それ以外の名前は、AI 機能の実行時に失敗します。

| 変数                        | デフォルト               | 説明                                                                 |
| --------------------------- | ------------------------ | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`                 | すべての AI 機能のプロバイダ。一度設定すればすべて切り替わります。   |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`            | ルール提案のみプロバイダを上書き。                                   |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`            | 取引分類のみプロバイダを上書き。                                     |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`            | 統計レポート要約のみプロバイダを上書き。                             |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`           | 月次サマリーのみプロバイダを上書き。                                 |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`    | ルール提案に使用するモデル。                                         |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`    | 取引分類に使用するモデル。                                           |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`    | 統計レポート要約に使用するモデル。                                   |
| `AI_MONTHLY_SUMMARY_MODEL`  | `gemini-flash-latest`    | 月次サマリーに使用するモデル。                                       |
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
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

先に Ollama サーバーでモデルをプルしておいてください（`ollama pull gemma3:12b`）。すべての `*_MODEL` 変数に、そのサーバーが持つモデルを設定してください。

### 任意の OpenAI 互換エンドポイント

多くのサービスやローカルサーバーは、OpenAI でなくても OpenAI Chat Completions API を話します：[OrcaRouter](https://www.orcarouter.ai/) のようなルーター/ゲートウェイサービス、LM Studio や vLLM のようなローカルランタイム、Together や Fireworks のようなホステッド推論、LiteLLM インスタンス、あるいは自社の企業プロキシ。`AI_PROVIDER=openai-compatible` を設定し、アプリをそのいずれかに向けます。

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
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` は OrcaRouter にモデルを選択させます。直接名前を指定すること（`provider/model-name`）も可能です。他の OpenAI 互換エンドポイントも同じ形に従います——URL とモデル名だけが変わります。

## ライセンス

本作品は [Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] の下でライセンスされています。

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
