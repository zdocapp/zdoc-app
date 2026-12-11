<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Cognee ロゴ" width="260">
  </a>

  <br />

  <p>Cognee —— エージェント向けの無料オープンソース AI メモリプラットフォーム</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">デモ</a>
  .
  <a href="https://docs.cognee.ai/">ドキュメント</a>
  .
  <a href="https://cognee.ai">詳細を見る</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Discord に参加</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">r/AIMemory に参加</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">コミュニティプラグインとアドオン</a>
  </p>

  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="GitHub フォーク数"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="GitHub スター数"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="GitHub コミット数"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="GitHub タグ"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="ダウンロード数"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="ライセンス"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="コントリビューター"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="スポンサー"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee は無料のオープンソース AI メモリプラットフォームで、AI エージェントにセッションをまたぐ永続的な長期メモリを提供します。ドキュメント、コード、会話を自己ホスト型の知識グラフに変換し、エージェントが検索して再利用できるようにします。</p>

  <p><strong>フル機能を使うには LLM API キーを用意してください。</strong><br />
  キーがなくても、CPU 上の小さなローカルモデルで無料で動作します。</p>

  <p align="center">
  🌐 この README は以下の言語でも利用できます:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-memory-demo.gif" alt="Claude Code のセッション。Cognee プラグインが同僚による競合する変更とオントロジーの Queue ルールを提示し、続いてオントロジーエディターがプラグインの提案した変更を適用します" width="100%" />
</p>
</div>

**Cognee の研究基盤**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Cognee を使うタイミング

- **会社の脳（Company Brain）を構築する。** ドキュメント、会話、チケット、コード、エージェントの作業を共有メモリに取り込みます。チームとエージェントが、ある決定をその背後にある議論と実装に結び付けられるようにします。[Company Brain を探索](https://www.cognee.ai/company-brain)。
- **エージェントに実行をまたぐメモリを持たせる。** プロジェクトのコンテキスト、過去の決定、修正内容、学習したルールを保持します。役立ったセッションの教訓を、別のセッションが取得できる永続的な知識に蒸留します。[エージェントを接続する](#connect-your-agent)。
- **エージェントをあなたのドメインに根付かせる。** カスタムデータモデルとオントロジーを使い、アプリケーションに必要なエンティティとリレーションシップを中心にメモリを構造化します。[オントロジーを探索](https://docs.cognee.ai/guides/ontology-support)。

## クイックスタート

数行のコードで Cognee を試せます。**Python 3.10–3.14** が必要です。

### ステップ 1：Cognee をインストール

**pip**、**uv**、またはお好みの Python パッケージマネージャーを使用します：

```bash
uv pip install cognee
```

### ステップ 2：LLM API キーを追加

実行するディレクトリに `.env` ファイルを作成し、キーを記入します。既定は OpenAI です：

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee はインポート時に `.env` を読み込みます（作業ディレクトリまたは任意の親ディレクトリ）。シェルで `LLM_API_KEY` をエクスポートする方法でも構いません。

任意のプロバイダーが使えます：Anthropic、Gemini、Azure OpenAI、AWS Bedrock、Ollama、OpenRouter、その他の OpenAI 互換エンドポイント。[LLM プロバイダー](https://docs.cognee.ai/setup-configuration/llm-providers) と [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template) をご覧ください。

### ステップ 3：パイプラインを実行

Cognee の API は 4 つの操作を提供します —— `remember`、`recall`、`forget`、`improve`：

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

同じワークフローは CLI からも利用できます：

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

ローカル UI を開くには `cognee-cli -ui` を実行します。UI ランチャーには Node.js/npm が必要で、その MCP サービスには Docker が必要です。[ローカル UI の設定](https://docs.cognee.ai/cognee-cli/overview) をご覧ください。

### 無料の代替手段：API キーなしで実行

LLM キーがなくても、CPU 上で動く小さなモデルを使って記憶の構築と検索ができます。`gliner` extra をインストールします：

```bash
uv pip install "cognee[gliner]"
```

その後ステップ 2 を飛ばし、ステップ 3 のコードをそのまま実行します。`LLM_API_KEY` が未設定の場合、同じ `remember` と `recall` 呼び出しがローカルの GLiNER モデルでグラフを抽出し、ローカルの埋め込みモデルで埋め込みます（どちらも初回利用時にダウンロード）。唯一の違いは、`recall` が生成された回答ではなく一致する抜粋を返すことです。

キーなしで得られるもの：テキスト取り込み、グラフ抽出、一致する抜粋の検索、セッション保存。LLM に依存する改善段階は自動的にスキップされます。キーが必要なもの：生成された回答、および視覚・文字起こしモデルを要するメディア。いつでも `LLM_API_KEY` を追加すれば完全なパイプラインに切り替わります。

同梱の GLiNER 抽出器は Cognee の小型モデルパイプラインのデモです。より高い精度と広いラベル coverage を備えた本番向け版については、[お問い合わせください](mailto:social@cognee.ai)。

### 同梱デモを試す

モデルをダウンロードせず、キーも設定せずに構築済みのグラフを見るには：

```bash
cognee-cli demo
```

これは基本の `pip install cognee` パッケージで動作します。同梱のサンプルデータを読み込み、キーワード検索を実行します。自分のテキストからグラフを構築するには、上記のクイックスタートをお使いください。

## Cognee の仕組み

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="データソースは恒久メモリに取り込まれ、エージェントはそこから検索し、各セッションの記憶はセッション終了時に恒久メモリへと蒸留されます" width="100%">
</p>

エージェントは学んだことを Cognee に保存し、Cognee が処理・蒸留して、次に必要なものを返します。

1. **保存。** `remember` はドキュメント、会話、コード、データベースのレコード、そしてエージェントが作業中に得たあらゆる情報を受け取ります。`session_id` を指定すると、まず高速なセッションメモリに書き込まれます。
2. **処理。** 取り込みによって、テキストはエンティティ・関係・検索可能なチャンクに、コードはシンボルと依存関係のグラフになり、データセットごとに 1 つの恒久メモリに格納されます。
3. **蒸留。** セッション終了時に `improve` がその中で起きたこと（質問・回答・修正）を読み、教訓を恒久メモリに書き込むため、次のセッションは前回学んだことから始まります。
4. **理解。** `recall` は質問に応じた検索戦略を選び、関連するグラフ・ベクトル・コードのコンテキストを取り出して、そのまま、または生成した回答としてエージェントに返します。

Claude Code と Codex のプラグインはこのループを代行します。各ターンはセッションメモリに入り、そこから教訓が蒸留され、次のセッション開始時と一致するプロンプトで呼び戻されます。

| 操作 | 役割 | 詳細 |
| --- | --- | --- |
| `remember` | コンテンツやコードを永続メモリに保存します。セッション ID が指定された場合はセッションに保存します。 | [メモリを保存](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | 自動ルーティングまたは選択した検索戦略を使ってコンテキストと回答を取得します。 | [メモリをクエリ](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | メモリを豊かにし、フィードバックを適用し、セッション知識をグラフに橋渡しします。 | [メモリを改善](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | 特定のアイテムまたはデータセットを削除します。 | [メモリを削除](https://docs.cognee.ai/core-concepts/main-operations/forget) |

[アーキテクチャ](https://docs.cognee.ai/core-concepts/architecture)と[セッションライフサイクル](https://docs.cognee.ai/core-concepts/sessions-and-caching)を探索してください。

## エージェントを接続する

Claude Code プラグインをインストールします:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

または Codex プラグインをインストールします。まず hooks を有効にします。CLI で:

```bash
codex features enable hooks
```

または `~/.codex/config.toml` で:

```toml
[features]
hooks = true
```

次に marketplace とプラグインを追加します:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

ローカルまたはリモートメモリを設定するには、[Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) または [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) のセットアップガイドに従ってください。

| インターフェース | ここから始める |
| --- | --- |
| Claude Code メモリプラグイン | [プラグインをインストールして設定](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Codex メモリプラグイン | [プラグインをインストールして設定](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| OpenClaw メモリプラグイン | [`@cognee/cognee-openclaw` をインストール](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor、Cline、その他の MCP クライアント | [Cognee MCP ガイド](https://docs.cognee.ai/cognee-mcp/mcp-overview)と[サーバー README](cognee-mcp/README.md) |
| Python アプリケーション | [Python API リファレンス](https://docs.cognee.ai/python-api) |
| TypeScript アプリケーション | [TypeScript SDK](https://docs.cognee.ai/typescript/getting-started) |
| Rust アプリケーション | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| HTTP を使用するアプリケーション | [REST API リファレンス](https://docs.cognee.ai/api-reference/introduction) |

エージェントフレームワーク、プラグイン、ソースコネクタについては[統合リポジトリ](https://github.com/topoteretes/cognee-integrations)を閲覧してください。各ガイドにセットアップとメモリキャプチャの動作が記載されています。

## 例を探索する

- テキスト、コード、セッションの教訓から小さな Company Brain を構築する: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py)。
- データベース、チケットのエクスポート、ドキュメントから Company Brain を構築し（またはサンプル会社を使用）、UI で閲覧して Claude Code または Codex からクエリする: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/)。
- COGX 交換形式を使って Mem0、Letta、Zep、Graphiti から[メモリをインポート](https://docs.cognee.ai/examples/migrate-memory-systems)する。
- [ローカル Ollama モデル](https://docs.cognee.ai/guides/local-ollama)（ローカル埋め込みモデルを含む）で実行する。
- [知識グラフを可視化](https://docs.cognee.ai/guides/graph-visualization)して接続を検査する。
- 取り込み、セッション、フィードバック、カスタムパイプラインの実行可能な例: [examples/README.md](examples/README.md)。
- Docker Compose でプリビルド API を実行する: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md)、または[デプロイテンプレート](distributed/deploy/README.md)を使用する。
- [コミュニティアダプターとアドオンを探索](https://github.com/topoteretes/cognee-community)する。

<a id="run-with-docker"></a>

## Cognee をデプロイする

プリビルドイメージを使ったローカル API デモについては、[最小 Docker Compose ガイド](docs/minimal-docker-compose.md)に従ってください。永続ボリューム設定が含まれ、シングルユーザーデモの設定について説明しています。またはイメージを直接実行します:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` はシングルユーザー/ローカルの姿勢です。これがないと API はデフォルトでマルチテナントモードになり、すべての `/api/v1` 呼び出しに認証済みユーザーが必要です。認証を有効にしたままにするには、`DEFAULT_USER_PASSWORD` を設定してデフォルトアカウントがログインできるようにしてください（[compose ガイド](docs/minimal-docker-compose.md)を参照）。`--rm` は終了時にコンテナローカルのデータを破棄することに注意してください。名前付きボリューム `-v cognee_storage:/cognee-storage` は実行をまたいでメモリを保持します。

ソースチェックアウトから API、UI、MCP サーバーを実行するには、このリポジトリをクローンし、ディレクトリに入り、[`.env.template`](.env.template) を `.env` にコピーしてプロバイダーを設定します。その後次を実行します:

```bash
docker compose --profile ui --profile mcp up
```

デフォルトポートは API **8000**、UI **3000**、MCP **8001** です。ローカルデモを超えるデプロイでは、[権限ガイド](https://docs.cognee.ai/setup-configuration/permissions)と[デプロイテンプレート](distributed/deploy/README.md)を使って認証、永続ストレージ、互換バックエンドを設定してください。[Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) はマネージドオプションを提供します。

`cognee/cognee` イメージには GLiNER ランタイムが同梱されているため、[無料のローカル代替手段](#free-alternative-run-without-an-api-key) は Docker でも利用できます。`LLM_API_KEY` を未設定のままにすると、ローカルの抽出・埋め込みモデルが初回利用時にダウンロードされます。

## メモリレイヤー全体を Postgres 上で実行する

グラフメモリは伝統的にスタックの運用を意味します。リレーション用のグラフデータベース、埋め込み用のベクターデータベース、セッション用の Redis、メタデータ用のリレーショナルデータベースを、エージェントが何かを記憶する前にすべてデプロイし、保護し、支払う必要があります。cognee 1.0 以降、メモリレイヤー全体を単一の Postgres インスタンスで実行できます。

> **⚠️ 警告:** Postgres をグラフストアとして使用することは、現在デモ機能としてリリースされています。本番対応バージョンはライセンス製品として提供されます。デモを使用して、リレーショナルメタデータ、PGVector、グラフ状態を 1 つの Postgres サービスで連携させてください。

<a id="benchmarks"></a>

## ベンチマークと研究

[BEAM 評価](cognee/eval_framework/beam/REPORT.md)は、合成された長コンテキスト会話と LLM ジャッジを使って会話メモリを測定します。報告された実行では、ベンチマーク固有のデータフォーマット、プロンプト、検索設定で Cognee のメモリコンポーネントを使用しています。

| BEAM コンテキスト | 報告スコア（0–1） | 範囲 |
| --- | --- | --- |
| 100K トークン | **0.79** | 固定ハイブリッド検索。保持された 1 つの会話の 20 問に対して 4 ラウンドの評価。 |
| 10M トークン | **0.67** | 探索的結果。質問タイプルーティングを同じ質問セットで選択・採点し、5 ラウンドの平均を取ったもの。 |

2 つの設定は異なる会話、取り込みモデル、検索選択手順を使用します。これらのスコアを他のシステムと比較する前に、[手法、モデル、制限、再現手順](cognee/eval_framework/beam/REPORT.md)を読んでください。レポートでは、分散 10M 取り込みに残る再現ギャップについても記録しています。

Cognee の検索を支える研究については、[Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410)（Santi ら、2026）を参照してください。グラフ構造をオフラインで埋め込みに織り込むことで、クエリ時にグラフに触れずとも中間エンティティを介した証拠をベクトル検索で取り戻せます。グラフ／LLM インターフェースについては [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)（Markovic ら、2025）をご覧ください。

## 最新ニュース

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — ストレージバックエンドと統合の信頼性](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)**（2026 年 12 月 4 日）：Azure Blob Storage バックエンド、より安全な Postgres グラフ移行、Slack と Asana コネクターの信頼性向上。**破壊的変更：** オブジェクトストレージ上のデータベースは LanceDB とサーバー型データベースに限定されます。
- **[v1.6.11 — 検索とコネクターの改善](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)**（2026 年 11 月 26 日）：Granola コネクター、BROAD 検索をイベントループから分離、ローカル埋め込みの既定を `pplx-embed-v1-0.6b` に変更、テキストエンコーディング処理の堅牢化、ワーカープロセス間でのパイプライン分割。
- **[v1.6.10 — 信頼性と可観測性](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)**（2026 年 11 月 18 日）：Postgres のデータセット単位の接続プール上限、呼び出し元メタデータ付きのネストした LLM 呼び出しの記録、より厳格なチャンク検証。
- **[v1.6.0 — キー不要のワークフロー](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**（2026 年 9 月 18 日）：クラウド LLM キーなしでローカルモデルによるテキスト記憶の構築と検索が可能に。LLM 未設定時は LLM 依存の改善段階が自動的にスキップされます。

## コミュニティとサポート

### コントリビューション
コミュニティからの貢献を歓迎します！あなたの意見は Cognee をより良くする助けになります。始めるには [`CONTRIBUTING.md`](CONTRIBUTING.md) を参照してください。

### 行動規範

私たちは包括的で敬意あるコミュニティの育成に取り組んでいます。ガイドラインについては[行動規範](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)を読んでください。

## 研究と引用

Cognee の研究を支える 2 本の論文があります。1 本目はグラフ構造を埋め込みに織り込み、通常のベクトル検索で中間エンティティを介した証拠を見つけられるようにします：

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

2 本目は LLM 推論のための知識グラフ最適化についてです：

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
