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

  <p><strong>ローカルで無料実行 —— API キーは不要です。</strong><br />
  CPU を使用する無料の小さなモデルに依存しています。</p>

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
  <img src="assets/cognee-demo.gif" alt="Cognee デモ" width="80%" />
</p>
</div>

📄 研究論文を読む: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic ら、2025

## Cognee を使うタイミング

- **会社の脳（Company Brain）を構築する。** ドキュメント、会話、チケット、コード、エージェントの作業を共有メモリに取り込みます。チームとエージェントが、ある決定をその背後にある議論と実装に結び付けられるようにします。[Company Brain を探索](https://www.cognee.ai/company-brain)。
- **エージェントに実行をまたぐメモリを持たせる。** プロジェクトのコンテキスト、過去の決定、修正内容、学習したルールを保持します。役立ったセッションの教訓を、別のセッションが取得できる永続的な知識に蒸留します。[エージェントを接続する](#connect-your-agent)。
- **エージェントをあなたのドメインに根付かせる。** カスタムデータモデルとオントロジーを使い、アプリケーションに必要なエンティティとリレーションシップを中心にメモリを構造化します。[オントロジーを探索](https://docs.cognee.ai/guides/ontology-support)。

## 出発点を選ぶ

| やりたいこと | ここから始める |
| --- | --- |
| LLM なしでメモリを構築する | [ローカル Python クイックスタート](#run-locally-without-an-llm) |
| モデルをダウンロードせずにプリビルド済みグラフを探索する | [同梱デモ](#explore-the-bundled-demo) |
| ローカルまたはホスト型 LLM で回答を生成する | [任意の LLM 設定](#optional-configure-the-llm) |
| 既存のエージェントにメモリを付与する | [プラグインと MCP](#connect-your-agent) |
| 自分のインフラで Cognee を実行する | [デプロイオプション](#deploy-cognee) |
| マネージドサービスを利用する | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## クイックスタート

**Python 3.10–3.14** が必要です。

**1. Cognee をインストールする** —— **pip**、**uv**、またはお好みの Python パッケージマネージャーを使用します。`gliner` extra は、LLM キーが設定されていないときに使用されるローカル抽出モデルを追加します:

```bash
uv pip install "cognee[gliner]"
```

### LLM なしでローカル実行する

**2. メモリを構築してクエリする。** LLM キーが設定されていない場合、Cognee はローカル GLiNER モデルでグラフを抽出し、ローカル埋め込みモデルで埋め込みます。両方とも初回使用時にダウンロードされます。

これを `quickstart.py` として保存し、昔ながらの方法がよければ `python quickstart.py` を実行するか、LLM に実行させてください:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

同じワークフローは CLI からも利用できます:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

テキストの取り込み、検索、セッションストレージは LLM なしで動作します。LLM に依存する改善ステージは自動的にスキップされます。

ビジョンモデルまたは文字起こしモデルを必要とする生成回答やメディア処理には、追加の LLM 設定が必要です。

同梱の GLiNER 抽出器は、Cognee の小モデルパイプラインのデモです。精度が高くラベルカバレッジが広い本番対応バージョンについては、[お問い合わせください](mailto:social@cognee.ai)。

### 任意: LLM を設定する

**3. LLM を追加する**と、検索された段落ではなく生成された回答を取得できます:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
あるいは、私たちの[テンプレート](https://github.com/topoteretes/cognee/blob/main/.env.template)を使って `.env` ファイルを作成してください。

キーを設定すると、Cognee は言語モデルと埋め込みに OpenAI を使用し、処理と生成回答はプロバイダー呼び出しを行います。その他のセットアップについては、[インストール](https://docs.cognee.ai/getting-started/installation)、[その他のプロバイダー](https://docs.cognee.ai/setup-configuration/llm-providers)、または[ローカル Ollama モデル](https://docs.cognee.ai/guides/local-ollama)を参照してください。



### 同梱デモを探索する

抽出モデルや埋め込みモデルをダウンロードせずにプリビルド済みグラフを探索するには:

```bash
cognee-cli demo
```

このコマンドはベースの `pip install cognee` パッケージで動作します。同梱のサンプルデータを読み込み、API キーなしでキーワード検索を実行します。自分のテキストからグラフを構築するには、上記のローカルクイックスタートを使用してください。



## Cognee の仕組み

Cognee はさまざまなソースから接続されたメモリを構築します。テキストはエンティティ、リレーションシップ、検索可能なチャンクになり、コードはシンボルと依存関係のグラフになります。セッションの蒸留は、承認された教訓を永続メモリに整理します。

<p align="center">
  <img src="assets/remember.svg" alt="テキスト、コード、セッションガイダンスがそれぞれの取り込み経路を通って永続的な Cognee メモリへと流れる様子" width="100%">
</p>

クエリ時には、検索が関連するグラフ、ベクター、またはコードのコンテキストを選択します。アプリケーションは検索された証拠を検査し、それを使って質問に答えたりエージェントタスクを継続したりできます。

<p align="center">
  <img src="assets/recall.svg" alt="Recall がエージェントの次のタスクのためにドキュメントの事実、コードシンボル、学習済みリリースルールを取得する様子" width="100%">
</p>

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

UI でローカルインストールを検査するには:

```bash
cognee-cli -ui
```

UI ランチャーには Node.js/npm が必要で、その MCP サービスには Docker が必要です。[ローカル UI セットアップ](https://docs.cognee.ai/cognee-cli/overview)を参照してください。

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

`cognee/cognee` イメージには GLiNER ランタイムが組み込まれているため、Docker では LLM キーなしでテキストの取り込みと検索が動作します。ローカルの抽出モデルと埋め込みモデルは初回使用時にダウンロードされます。生成回答が必要な場合は、上記のように `LLM_API_KEY` を設定してください。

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

Cognee のグラフ/LLM インターフェースの背後にある研究については、[Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)（Markovic ら、2025）を参照してください。

## 最新ニュース

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Google 同期と可視化](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)**（2026 年 9 月 24 日）: Google Drive と Gmail の OAuth コネクタが SDK に同梱、大きなグラフ向けに `/visualize/json` をチャンクでストリーミング、GLiNER インストーラーをイベントループから移動し、初回使用時に CPU 版 torch をインストール。
- ドキュメントの `external_metadata` が各チャンクにスタンプされ、ハイブリッド検索で表示されます。**破壊的変更:** `dlt` がコア依存関係になりました。手動で依存関係を管理する場合はインストールされていることを確認してください。
- **[v1.6.0 — キー不要のワークフローとパイプラインの信頼性](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**（2026 年 9 月 18 日）: クラウド LLM キーなしでローカルモデルによるテキストメモリの構築と検索が可能に。LLM が設定されていない場合は LLM 依存の改善ステージがスキップされ、パイプライン復旧がクラッシュ後も完了済みドキュメントを保持します。


## コミュニティとサポート

### コントリビューション
コミュニティからの貢献を歓迎します！あなたの意見は Cognee をより良くする助けになります。始めるには [`CONTRIBUTING.md`](CONTRIBUTING.md) を参照してください。

### 行動規範

私たちは包括的で敬意あるコミュニティの育成に取り組んでいます。ガイドラインについては[行動規範](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)を読んでください。

## 研究と引用

LLM 推論のための知識グラフ最適化に関する研究論文を最近発表しました:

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
