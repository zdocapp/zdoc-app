![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## エンジニアリングのベストプラクティスを、自動化された予測可能なコードレビューへ

コード生成は高速になりましたが、コードレビューが新たなボトルネックになっています。LLM は数分でプルリクエストを生成できますが、それを徹底的にレビューするには依然として何時間もかかります。チームはレビューに追われるか YOLO モードに切り替えるかの二択を迫られ、既存のツールではこのギャップを埋められません。リンターは構文を検出し、ユニットテストは振る舞いを確認します。OpenShrike の目的は、変更がチームで定めたアーキテクチャ上の決定、セキュリティプラクティス、エンジニアリング標準に従っているかを体系的に検証することです。

OpenShrike は、そのギャップを埋めるセキュリティ重視のセルフホスト型コードレビューツールです。チームの標準は、[best_practices/](best_practices/) 内にバージョン管理された Markdown チェックおよびポリシーとしてリポジトリに配置されます。`shrike init` を実行すると、選択したポリシーが `.openshrike/checks/` 配下にリポジトリローカルの Markdown として配置されるため、実際に実行されるチェック内容をコードレビューで確認したり、メンテナーが編集・拡張したりできます。OpenShrike はそれらのプロジェクトローカルなチェックを [OpenCode](https://github.com/sst/opencode) で実行し、根拠・理由・修正方法を含む指摘事項を出力します。ローカルでも CI でも、お好みの LLM プロバイダーに対して実行可能です。

> **仕組み:** OpenShrike はモデルのランタイムではなく、ポリシー層です。[OpenCode](https://github.com/sst/opencode) をオーケストレーションしてリポジトリローカルのチェックを差分に対して実行し、結果を構造化されたレポートに正規化します。モデルは利用者が用意します（[セキュリティとプライバシー](#セキュリティとプライバシー) を参照）。

### VS Code 拡張機能 — [Marketplace からインストール](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### ターミナルアプリ — インストール手順は以下を参照
![scan screenshot](docs/scan-screenshot.png)

## OpenShrike を選ぶ理由

- **予測可能なチェック。** 自由形式の `/review` プロンプトがその時々で気まぐれに見る内容ではなく、すべての PR で何が検証されるかを正確に把握できます。
- **Markdown による要件定義。** 標準はリポジトリ内でバージョン管理され、レビュー可能な状態で維持されます。独自の DSL や外部ダッシュボードは不要です。
- **リンターやテストを超えた検証。** アーキテクチャ境界、テスト規律、境界バリデーション、シークレット管理、タイムアウトとキャンセル、可観測性、API の安全性を強制できます。
- **エージェントによる自動修正。** `shrike fix` はエージェントを起動し、PR が人間のレビュアーに届く前に失敗したチェックを修復します。
- **BYOK。** 独自の API キーとモデルを持ち込めます — OpenAI、Anthropic、Bedrock、Azure、Ollama、LMStudio など、OpenCode がサポートするあらゆるプロバイダーに対応しています。
- **セルフホスト。** `native` および `docker` ランタイムを使用してローカルまたは CI で実行できます。ローカルモデルを使えばマシン外に一切データが出ず、ホスト型プロバイダーを使う場合も、送信を選択した差分とチェック定義のみが自身のキーで送信されます。[セキュリティとプライバシー](#セキュリティとプライバシー) を参照してください。

## インストール

前提条件: [Node.js 22+](https://nodejs.org/en/download)。

npm から CLI をインストール:

```bash
npm install -g @networkperspective/openshrike
```

VS Code 拡張機能をインストール:

```bash
code --install-extension networkperspective.openshrike
```

または最新の GitHub リリースバンドルをインストール:

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

Windows PowerShell の場合:

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> インストールスクリプトをシェルにパイプするとリモートコードが実行されます。環境上それが許容されない場合は、上記の npm インストールを利用するか、ファイル構成を確認したうえで[ソースからビルド](#ソースからビルド)してください。

## シンプルなワークフロー

`shrike` が `PATH` に通っているものとします。このリポジトリから直接実行する場合は、代わりに `./shrike` を使用してください。

```bash
shrike init
shrike scan
```

- `shrike init` は対話形式で動作します。プロジェクトを検出し、AI プロバイダーへのアクセス設定を支援し、デフォルト設定を選択させて `.openshrike/project.json` と `.openshrike/opencode.json` を書き込み、`.openshrike/checks/` に初期チェックを配置します。
- `shrike scan` は保存されたデフォルト設定を自動的に使用し、`.openshrike/checks/` から Markdown チェックを読み込みます。デフォルトでは現在のリポジトリの未コミットの変更をスキャンします。未コミットの変更がない場合、オプションなしの `shrike scan` は代わりにリポジトリ全体のスキャンを実行するかどうかを確認します。
- 別のポリシーからチェックを導入したい場合や、保存済みのモデル、ランタイムモード、並列度のデフォルトを変更したい場合は、`shrike init` を再実行してください。

## テストされる内容

OpenShrike のポリシーは、次のような項目に対するチェックの集合です:

- アーキテクチャおよび依存関係の境界
- 振る舞いを網羅し決定論的なテスト
- 境界バリデーションとシークレットの衛生管理
- タイムバジェット、リトライ、およびキャンセル処理
- デプロイ可能性、ヘルスシグナル、および可観測性
- API およびデータ整形の安全性

同梱ライブラリの詳細は [best_practices/README.md](best_practices/README.md) に記載されています。目的はリンターを重複させることではなく、システムを安全で保守しやすく、可観測かつ信頼性の高い状態に保つプラクティスを徹底することです。

## ポリシー例: baseline shared foundation

ポリシーは単なるチェックのバンドルです。[baseline shared foundation](best_practices/policies/baseline-shared-foundation.md) は `shrike init` がデフォルトで配置する言語横断のスターターセットであり、ライブラリ全体を一度に導入することなく新しいリポジトリに有意義なカバレッジをもたらす、シグナル性の高い言語非依存の 19 個のチェックで構成されています:

**セキュリティ**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — 保護された操作は境界で認証、認可、およびプリンシパルのスコープ制限を強制する。
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — 外部入力は信頼境界でバリデーションされる。
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — 機密データはログやトレースに出力されない。
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — クライアント向けエラー、URL、公開レスポンスにシークレットや内部情報が漏洩しない。

**信頼性**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — 外部への依存呼び出しには明示的なタイムバジェットが設定されている。
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — リトライには上限があり、意図的かつ操作に対して安全である。
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — リトライまたは再配信される処理はべき等であるか重複排除されている。
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — 副作用および後続ジョブは永続コミット後にのみ実行される。
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — 過負荷を引き起こす処理とリソース消費に上限がある。

**アーキテクチャ**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — モジュールは明示的でレビュー可能な境界を通じて依存する。
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — 依存方向はアーキテクチャを迂回せず、それに沿っている。

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — リトライされる変更操作はエンドツーエンドでべき等である。
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — 公開された API コントラクトは同一バージョン内で後方互換性を維持する。
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — 外部 API は機械可読なエラーコントラクトを返す。

**データ**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — 永続状態の更新はアトミックで、ロールバック安全かつ並行性に関して正しい。

**運用**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — 設定は適用前に意味的なバリデーションが行われる。
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — サービスは意味のあるヘルスシグナルを公開する。
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — 単位ごとの本番テレメトリが構造化されており完全である。
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — 境界をまたぐ処理は相関情報と依存関係の帰属を保持する。

これは数あるポリシーのひとつにすぎません。言語別のベースラインを含むチェックとポリシーの全一覧は、**[ベストプラクティスライブラリ](https://openshrike.networkperspective.ai/library/)** をご覧ください。

### 指摘事項の出力例

実行された各チェックは構造化された結果を出力します。失敗したチェックは概ね次のように表示されます（例示）:

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

チェック結果は `pass`、`fail`、または `unknown` になります。`unknown` は、ルールが差分に該当しない場合や `fail` と断定するには根拠が弱い場合に使用されます。OpenShrike は誤検知よりも `unknown` を優先します。

## コマンドリファレンス

各コマンドには全オプション一覧を表示する `--help` フラグがあります。以下の例は一般的なケースを示しています。

### `shrike init`

ローカルの `.openshrike` ディレクトリに Shrike のデフォルト設定を対話形式で初期化します。

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

リポジトリに対してチェックまたはポリシーバンドルを実行します。`shrike init` の後、引数なしの `shrike scan` は `.openshrike/project.json` に保存されたデフォルト設定を使用し、`.openshrike/checks/` 内の Markdown チェックを実行します。

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

失敗したチェックを 1 つずつ修正し、再チェックします。人間のレビュー前に機械的な違反の長い裾野を片付けるのに便利です。

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## 出力と終了コード

- `--output markdown` がデフォルトで、人間が読みやすいレポートとエラーメッセージを出力します。
- `--output json` は機械可読なレポートとエラーエンベロープを出力します。

ヘッドレススキャン（`shrike scan --no-ui`）は、PR レビューを `.openshrike/review.md` と `.openshrike/review.json` にも保存します。Markdown 出力にはレビューが含まれますが、JSON の標準出力は元のスキャンレポートのままです。チェックが失敗したネイティブスキャンでは、保存されたスキャンの Markdown を使用して設定済みモデルへ追加のリクエストを行います。Docker スキャン、失敗のないスキャン、および合成に失敗した場合は、代わりにローカルサマリーを使用します。`--last-scan` はモデルを呼び出さずに保存済みの出力を再生します。
- 終了コード `0`: 失敗したチェックなし。
- 終了コード `1`: コマンドまたはランタイムエラー。
- 終了コード `2`: 1 つ以上のチェックが失敗。

## セキュリティとプライバシー

OpenShrike はセルフホスト型であり、設定とチェックをリポジトリの `.openshrike/` 配下に保存します。次の 2 点を明確にしておきます:

- **モデルプロバイダーには送信した内容が見えます。** OpenShrike は BYOK です。ホスト型プロバイダー（OpenAI、Anthropic、Bedrock、Azure など）を設定すると、レビュー対象の差分と関連するチェック定義が自身のキーでそのプロバイダーの API に送信され、そのプロバイダーのデータポリシーが適用されます。マシン外に何も送信しない完全ローカルレビューを行うには、Ollama や LMStudio などのローカルモデルを設定してください。
- **`docker` ランタイムは実行を分離しますが、ネットワーク送信は遮断しません。** 一時コンテナ内でチェックを実行しますが、それ自体がホスト型プロバイダーへのモデル呼び出しを防ぐわけではありません。

セキュリティ上の問題を報告する場合は、[SECURITY.md](SECURITY.md) を参照してください。 <!-- TODO: add SECURITY.md with a contact/process -->

## ソースからビルド

前提条件: [Node.js 22+](https://nodejs.org/en/download)。

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

`~/.local/bin` が `PATH` に含まれていない場合は、シェルプロファイルに追加してください。`shrike init` には対話型ターミナルが必要です。

### 開発

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

`./shrike` ランチャーは利用可能であれば `tsx src/cli.ts` を使用し、そうでなければ `dist/cli.js` にフォールバックします。

共有のスキャン、修正、設定ロジックは `src/lib` に置いてください。CLI は `src/commands` を `src/ui` の Ink インターフェースに接続し、ヘッドレスワーカーは UI をスキップします。`src/vscode` の VS Code 拡張機能は CLI ではなくライブラリを直接使用します。インポートと循環を確認するには `npx vitest run tests/architecture.test.ts` を実行してください。

### バンドルの公開

ローカルのフレームワークバンドルを作成:

```bash
scripts/publish.sh
```

公開されたフレームワークバンドルからインストール:

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## コントリビュート

Issue やプルリクエストを歓迎します。チェックの追加や変更を行う場合は、[best_practices/README.md](best_practices/README.md) の作成ルールを参照してください。

## ライセンス

[MIT ライセンス](LICENSE) の下で公開されています。
