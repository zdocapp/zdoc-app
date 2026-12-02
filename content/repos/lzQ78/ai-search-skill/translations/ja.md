<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill は、AI エージェント向けのローカルなマルチプロバイダー検索オーケストレーション CLI です。

単なるチャットボット型の回答エンジンを目指すものではありません。その役割はエビデンスを収集することにあります。複数のプロバイダーを検索し、可能な限り元ページを取得し、URL を重複排除し、ソースをスコアリングし、単純な矛盾をフラグ付けして、エージェントが根拠付きの回答を作成するために利用できる安定した JSON バンドルを返します。

このプロジェクトは自己完結型です。リポジトリのルートに `SKILL.md` が含まれているため、セットアップ後はリポジトリ自体がスキルディレクトリとなります。

スキルディレクトリのインストールは、Python パッケージのインストールとは別個に行われます。スキルディレクトリにはソースツリーが含まれていますが、Python は Codex スキルディレクトリを自動的にインポートしません。エージェント向けコマンドはスキルルートから `python aisearch.py ...` で実行する必要があります。`python -m aisearch ...` は `python -m pip install -e .` でパッケージがインストールされている環境向けです。

## なぜ存在するのか

AI エージェントは最新の外部情報を必要とすることが多いですが、生の Web 検索だけでは不十分です。検索スニペットは古かったり、重複していたり、ベンダー寄りに偏っていたり、モデルによって生成されたものだったりする場合があります。本プロジェクトは取得（リトリーバル）と統合（シンセシス）を分離します。

基本アイデアはシンプルです：

1. クエリを計画する。
2. 利用可能な最適なプロバイダーで検索する。
3. 可能な限り元のソースを取得する。
4. 関連性、鮮度、権威性、プロバイダーシグナルによってエビデンスをスコアリングする。
5. 散文ではなく JSON を返す。

最終的な回答の責任はエージェントが負います。`aisearch` はその下層にあるエビデンスレイヤーを提供します。

## 主な機能

- Tavily、Brave、Exa、Jina、Perplexity によるマルチプロバイダー検索。
- Firecrawl、Jina、Tavily、Exa、およびオプションの MinerU による元ページ取得。
- 事実確認、ステータス、比較、チュートリアル、探索的、ニュース、リソース、技術、学術、URL 入力に対するクエリ意図の検出。
- プロファイルベースの検索バジェット：`quick`、`balanced`、`deep`。
- URL の正規化と重複排除。
- キーワード、鮮度、権威性、ドメインブースト、プロバイダーシグナル、取得ボーナスを用いたソーススコアリング。
- ソース間の単純な年号不一致に対する矛盾検出。
- GitHub の Issue / PR スレッド参照の抽出。
- 下流エージェント向けの安定した JSON 出力。

Perplexity は `ai_synthesis` として扱われます。手がかりを提供することはできますが、それ単体では高信頼度の主張の根拠としては不十分です。

## プロバイダー

| プロバイダー | 検索 | 取得 | 備考 |
|---|---:|---:|---|
| Tavily | 対応 | 対応 | 一般的な Web 検索および鮮度が重要なクエリ。 |
| Brave | 対応 | 非対応 | 広範な Web 検索。 |
| Exa | 対応 | 対応 | 技術、セマンティック、学術、リソースの発見。 |
| Firecrawl | 非対応 | 対応 | ページスクレイピングのフォールバック。 |
| Jina | 対応 | 対応 | 検索には `JINA_API_KEY` が必要；取得はキーなしでも実行可能。 |
| Perplexity | 対応 | 非対応 | AI 統合のみ；手がかりとして扱われます。 |
| MinerU | 非対応 | 対応 | 取得が難しいページ向けのオプションフォールバック。 |

プロバイダーキーが不足していても動作します。認証情報のないプロバイダーは、未認証アクセスに対応していない限りスキップされます。

## プロジェクト構成

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

モジュールレベルの設計については [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) を参照してください。

## インストール

Python 3.11 以降が必要です。

スキルとして使用する場合：

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

開発およびテスト用：

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

macOS または Linux の場合：

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` は編集可能インストール（editable install）を意味します。ローカルのソースツリーを Python 環境にリンクするため、コードの変更が即座に反映されます。`[dev]` は `pytest` などの開発用依存関係のみを追加します。

エージェントスキルとして使用する場合は、シム経由でリポジトリルートから実行してください：

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

環境内に `pyproject.toml` の Python 依存関係が引き続き必要です。

使用したいキーのみを入力してください。テンプレートでは目的別に変数がグループ化されており、すべてのプロバイダーキーは任意としてマークされています：

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

ローカルのプロバイダー状態を確認：

```bash
python aisearch.py doctor
```

## スキルとしての使用

このリポジトリのルートには `SKILL.md` があります。リポジトリをクローンして Python 依存関係をインストールした後、エージェントはリポジトリ自体をスキルディレクトリとして使用できます。`aisearch.py` がローカルのソースツリーと `.env` を読み込めるよう、エージェントはそのスキルルートからコマンドを実行する必要があります。

最小限の動作フロー：

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

その後、このリポジトリをエージェントのスキルシステムに公開してください。

`SKILL.md` だけでなく、リポジトリディレクトリ全体をインストールしてください。スキルはローカル CLI を呼び出すため、すぐ横にソースツリーと `.env` が必要です。

Cursor、Claude Code、Codex でのインストールパスについては [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md) を参照してください。

## CLI の使い方

完全な調査を実行：

```bash
python aisearch.py research --query "latest Python release" --format json
```

明示的なスコアリングブースト付きで比較クエリを実行：

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

GitHub Issue を調査し、スレッド参照を抽出：

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

取得と検証を行わず、検索のみ実行：

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

単一 URL を取得：

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## 調査オプション

プロファイルによりコストと深度を制御します：

| プロファイル | 動作 |
|---|---|
| `quick` | プロバイダー数を抑え、上位 2 件を取得。 |
| `balanced` | デフォルト、最大 4 検索プロバイダー、上位 5 件を取得。 |
| `deep` | より広範なプロバイダーを使用し、上位 10 件を取得。 |

便利なオプション：

| オプション | 意味 |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | 自動意図検出を上書きします。 |
| `--domain-boost github.com,docs.example.com` | 選択したドメインの権威性スコアを引き上げます。 |
| `--thread-depth 0|1|2|3` | スレッド参照を辿ります。 |
| `--max-thread-fetches 3` | スレッド取得数を制限します。 |
| `--content-fallback auto|off|mineru` | フォールバック抽出を制御します。 |

意図はクエリ拡張、プロバイダールーティング、鮮度処理、ソーススコアリングに影響します。

## 出力コントラクト

`research` は次のトップレベル構造を持つ JSON を返します：

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

主なフィールド：

| フィールド | 意味 |
|---|---|
| `plan` | 検出された意図、生成されたクエリの観点、鮮度、バジェット。 |
| `sources` | 重複排除されたエビデンス候補。スニペットより取得済みソースを優先します。 |
| `claims` | エージェント向けの最小限のエビデンス要約。最終的な文章ではありません。 |
| `conflicts` | 検出された単純なソース間の矛盾。 |
| `thread_refs` | GitHub の Issue、PR、またはスレッド形式のページで見つかった参照。取得するまでは手がかりとして扱います。 |
| `content_artifacts` | MinerU などのフォールバック抽出器からの追跡可能な出力。 |
| `provider_runs` | プロバイダーごとのステータス、所要時間、エラー。 |

## 回答診断

エージェントがこのスキルを使用する場合、最終回答は `provider_runs` から構築された中国語の診断ブロックで始める必要があります。例：

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

利用可能なエビデンスを返したプロバイダーが 1 つもない場合、エージェントは回答する前にその旨を明示する必要があります：

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

これは意図的な仕様です。不足しているキー、期限切れのキー、プロバイダーの障害、空の検索結果をユーザーに可視化します。

## 設計原則

- エビデンス優先。CLI は最終回答を書くのではなく、構造化データを返します。
- プロバイダーの障害は分離されます。1 つのプロバイダーが失敗しても実行全体が失敗することはありません。
- AI 統合は証明ではありません。モデルが生成した検索出力は手がかりとして扱われます。
- ソース取得が重要です。スニペットも有用ですが、取得したページの方が重みが高くなります。
- コントラクトは安定性を保ちます。新しいフィールドは可能な限り追加型であるべきです。
- ルートの `SKILL.md` が唯一の公式スキルエントリーポイントです。

## テスト

```bash
python -m pytest
```

テストスイートはプランナーのルーティング、プロバイダーのペイロード、リーダーのフォールバック、検証、CLI の動作、スコアリング、スレッド参照の抽出をカバーしています。

ライブプロバイダーテストはデフォルトでは無効です。実際の API チェックを追加する場合のみ使用してください：

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell：

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## 現在の制限事項

- 矛盾検出は意図的にシンプルに保たれています。明白な年号の不一致は検出しますが、主張レベルの完全な矛盾までは検出しません。
- MinerU サポートはオプションであり、有効な `MINERU_API_TOKEN` に依存します。
- スレッド抽出はまず GitHub の Issue/PR 参照に焦点を当てています。HN、Reddit、V2EX、および一般的なページでは、より軽量な URL/参照抽出を使用します。
- 出力はエージェント向けに設計されており、デフォルトでは人間が読むレポート形式ではありません。
