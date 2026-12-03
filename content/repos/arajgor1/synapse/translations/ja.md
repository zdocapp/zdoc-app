<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**監査 · オブザーバビリティ · 競合 · 意図 · 推論 — ベンダーを横断するエージェントチームのために。**
1つの Synapse セッション、10種類のフレームワーク SDK、1つの統一されたエンベロープログ。

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **何をしたかを監査し、リアルタイムに観測し、競合を検知し、すべての意図を永続化し、推論を記録する。あらゆるベンダー SDK を横断して。** Synapse は AutoGen、CrewAI、LangGraph、smolagents、Agno、LlamaIndex、Pydantic AI、OpenAI Agents SDK、Google ADK、Hermes の上位に位置し、エージェントがどのフレームワーク上で動作していても単一の統一エンベロープログを出力します。

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## 課題

今日の AI エージェントチームは複数のベンダー SDK にまたがっています。それらすべてを横断する監査レイヤーは存在しません。

- ❌ **ベンダー固有のトレース** — LangSmith は LangChain を記録し、Phoenix は OpenInference を記録し、Helicone は OpenAI を記録します。1つのセッションで10個の SDK を横断できるツールはありません。
- ❌ **統一された `who did what` がない** — AutoGen エージェントと CrewAI エージェントが同じタスクで協働するとき、両方を1つのログにまとめて示すツールはありません。
- ❌ **サイレントな衝突** — 2つのエージェントが同じスコープに書き込み、最後の書き込みが勝ち、本番環境が壊れるまで誰も気づきません。
- ❌ **コンプライアンス証跡がない** — 規制当局が「エージェントチームは何をしたのか？」と尋ねても、単一の信頼できる情報源を提示できません。
- ❌ **推論の記録がない** — モデルが思考ブロック（Anthropic の拡張思考、o シリーズの推論）を出力しても、ほとんどのパイプラインはそれらを破棄してしまいます。

## 解決策

Synapse は、既存のフレームワーク SDK の**上位**に追加する軽量な協調 + 監査プロトコルです。

- ✅ **ベンダー横断の単一エンベロープログ** — 各アダプターからの INTENTION、THOUGHT、RESOLUTION、CONFLICT、PIVOT、BELIEF、COST_REPORT エンベロープが1つの Postgres + Redis ペアに集約されます。
- ✅ **10種類のベンダー SDK の協調動作を実証** — 10個のフレームワークエージェントが協調して実際に動作する Flask アプリを構築した [v32 協調ビルドバンドル](bench/results/v32_app_bundle/) をご覧ください。
- ✅ **LLM の推論をネイティブに記録** — Anthropic 拡張思考 + o シリーズ推論 + プレーンテキストモデル向けの PSEUDO_THOUGHT フォールバック。セルフホスト向けには HuggingFace の logits / attention / hidden-states に対応。
- ✅ **競合検知 + 自動マージ** — L2 ルーターが出力を破損する前に衝突を捕捉します。`MergePolicy.auto_merge` がお使いの LLM を用いて調停します。
- ✅ **既存トレースの監査にも対応** — `synapse audit ./traces.json` は OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL を読み込みます。

> すでに利用しているオブザーバビリティツールと対立するのではなく、その隣に位置します。それらは呼び出しレベルのトレースレイヤーであり、私たちはベンダー横断のエンベロープレイヤー（監査 · オブザーバビリティ · 競合 · 意図 · 推論）です。両者は補完関係にあります。

---

## 最新リリース（v0.2.8）

**10種類の異なるフレームワーク SDK から成る10個のエージェントが1つの Synapse セッションで協調し、
Flask の Todo アプリを構築しました — そしてそのアプリは実際に動作します。**

生成された [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py) は
`GET /todos → 200` を返します。[`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl) には
`autogen_default`、`backend_engineer`（crewai）、`tools`（langgraph）、`agent`（pydantic_ai）などの
INTENTION エンベロープが含まれており、ベンダー横断の統一監査ログを構成しています。エンドツーエンドのタイムラインは
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12) にあります。

| | 結果 |
|---|---|
| 協調したベンダー SDK | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| 生成されたファイル | **10/10**（直接生成 8 + フォールバック経由 2） |
| 永続化された Synapse INTENTION | Postgres に **8 件**、すべてベンダーラベル付き |
| アプリ動作（Flask test_client） | ✅ `GET /todos → 200` |
| 収束ベンチマーク（v26 ↔ v27） | **10/10 V1_PASS 決定論的、バイト単位で再現可能** |

ローカルで約10秒で再現できます：

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## 60秒で試す — インフラ不要、環境変数不要

```bash
pip install synapse-protocol-py

# Terminal 1: live coordination dashboard, browser auto-opens
synapse watch --session demo

# Terminal 2: run any agent code in the same project tree
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

これだけです。**Redis も Postgres も環境変数も不要です。** ゼロインフラモード（インメモリバス + `~/.synapse/state.db` の自動 SQLite + 自動起動するインプロセス L2 ルーター）により、新規ユーザーでも2つのターミナルコマンドだけで本格的な協調の価値を実感できます。

ダッシュボードはリアルタイムに更新され、すべての `synapse.intend()` 呼び出しが表示され、インプロセスルーターが検知したエージェント間の衝突は完全な帰属情報およびスコープ情報とともに表示されます。

マルチプロセス協調を行う場合は `SYNAPSE_REDIS_URL` と `SYNAPSE_POSTGRES_DSN` を設定するとライブモードになります。コードは同じです。

### または：既存のトレースエクスポートを監査する

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · プレーン JSONL に対応 — 自動検出されます。

トレースが手元にない場合は、[ホスト型監査ツール](launch/hosted-audit/)（ブラウザにトレース JSON をドラッグ＆ドロップするだけ、インストール不要）をお試しください。

### 自身のコードで実際の衝突を捕捉する（60秒デモ）

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: silently loses one writer's text
python crew.py               # with synapse: BOTH writers' work survives
```

`crew.py` は共有ディレクトリ `drafts/` 上で3つのエージェント（Researcher → Writer → Editor）を実行します。Synapse がない場合、Editor は Writer の内容をサイレントに上書きします。Synapse を導入すると、インプロセスルーターがファイルの衝突を検知し、2番目のライターの `IntentionHandle.has_conflicts` が True になり、デモは `MergePolicy.work_on_different_scope` を介してエージェントごとのバリアントへと切り替えます。

---

## 先行研究と Synapse の違い

**Synapse は、Vivek Acharya によって近年定式化された *semantic-consensus* カテゴリーにおけるオープンソースの本番グレード実装です**（["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, 2026年3月）。

競合タクソノミーおよび SCF 準拠メトリクスを共有しています：
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ BELIEF 分岐パス
- さらに各監査における SCF 解決ティアヒント（policy / capability / temporal）および SAS ドリフトスコアも備えています。

次の3点で異なります：
1. **既存のトレースエクスポートに対する監査**であり、ミドルウェアのデプロイ、エージェントランタイムのパッチ適用、手書きのプロセスモデルを必要としません。SCF はインラインブロッキングを必要としますが、Synapse はエージェントがすでに出力したデータに対して事後実行されます。
2. **IDE/CLI エージェント向けの FS ウォッチャーパス**（Claude Code、Cursor、Codex CLI、Aider など、ライブ協調フックを公開しないツール向け）。
3. **実際に公開された SDK 上での実世界エビデンス。** 全11個のフレームワークアダプター（Python 10 + Node 1）は、Modal サンドボックス内で実際の LLM 駆動ディスパッチとエンドツーエンドの INTENTION 永続化を通じて検証されています — autogen、crewai、langgraph、smolagents、agno、llama_index、pydantic_ai、openai_agents、google_adk、hermes（Python）+ openclaw（TypeScript）。[`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) のベンダー横断協調ビルド証明では、10個すべての Python アダプターが1つの Synapse セッションで協調して実行可能な Flask アプリを生成し、実行間でのバイト単位の再現性（v26 ↔ v27）を示しています。全履歴は [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md) にあります。対照的に、SCF の評価ではシミュレートされたエージェントが使用されています。

### フレームワーク対応状況（Python 10 + Node 1）

| フレームワーク | Synapse v0.2.8 | フックポイント |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ 提供済み | `FunctionTool.run` |
| **CrewAI** | ✅ 提供済み | `Task.execute` |
| **LangGraph** (LangChain) | ✅ 提供済み | `register_configure_hook` + `Runnable.ainvoke` パッチ |
| **smolagents** (HuggingFace) | ✅ 提供済み | `Tool.__call__` |
| **Agno** | ✅ 提供済み | `FunctionCall.execute` |
| **LlamaIndex** | ✅ 提供済み | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ 提供済み | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ 提供済み | `function_tool`（`tool_choice="required"` 指定） |
| **Google ADK** | ✅ 提供済み | `BaseTool.run_async` |
| **Hermes Agent** | ✅ 提供済み | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ 提供済み | Node SDK フック |

10個すべての Python アダプターが **10/10 V1_PASS 決定論的**を達成し、実行間のバイト単位の再現性
（v26 ↔ v27 確認済み）を備えています。アダプターごとの意図数も完全に一致しています：
`autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — 合計23件、Anthropic ルートで9件の THOUGHT
エンベロープを捕捉。完全なベンチマーク履歴：
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。

また、**AgenticFlict** データセット（Allamanis et al., arXiv 2604.03551 — 142,652件の実際の AI コーディングエージェント PR、うち29,609件が競合）でもベンチマークを実施しています。5,408件のペア PR において、Synapse は構造的スコープ重複サブタスクで **F1 = 0.865、recall = 1.000、precision = 0.763** を達成しました。エージェント別では Claude Code F1 = 1.000、Cursor 0.970、Copilot 0.940、Devin 0.944、OpenAI Codex 0.786 です。全結果：[`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json)。

---

## 実証ケース（マルチオーケストレーター）

2人のエンジニアがそれぞれ同じリポジトリ上で独自の AI エージェントを実行すると、互いにサイレントに上書きし合い、気づかないうちにスキーマが食い違います。**他のどの代替手段もこれを検知できませんが、Synapse は検知します。**

エージェントの振る舞いを一定に保ち（実際の LangGraph マルチオーケストレーター実行、2026年5月8日）、協調戦略のみを変化させました。

| 戦略 | サイレントなファイル消失 | 明示的な競合 | 検知された Belief 分岐 |
|---|---|---|---|
| 協調なし | **8ファイル中4件** | 0 | 3件中0件 |
| Git ブランチ + 単純マージ | 0 | 4（明示的） | **3件中0件** |
| PR + ループ内 pytest による CI | 3 | 1 | **3件中1件**（スキーマ形状のみ） |
| 共有 coordination.md | 2 | 0 | 3件中0件 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4件自動マージ** | **3件中3件** |

ソースデータ + スコアリングオラクル：[`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md)。各主張に対する率直な実環境信頼性チェック：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。

---

## Synapse の用途

AI エージェントが同じリポジトリ、同じデータベース、同じ顧客といった状態を共有すると、衝突が発生します。2つのエージェントが異なるアイデアで同じファイルを書き換え、3つのエージェントが独立して3つの異なる収益計算式を決定します。最後の書き込みが勝ち、他の貢献はサイレントに消え、本番環境が壊れるまで誰も気づきません。

Synapse は、出力が破損する前に**それらの衝突を検知・監査・解決する**オープンソースのプロトコルおよびライブラリです。

すでに使用しているオブザーバビリティツールと対立するのではなく、その隣で動作します。LangSmith / Arize Phoenix / Langfuse が記録する衝突を、Synapse が捕捉して解決します。

## Synapse ではないもの

- もう1つの LLM 呼び出しオブザーバビリティツールではありません。トレースや評価には [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) をお使いください。私たちはその上位に位置します。
- ナレッジグラフ / GraphRAG / オントロジーフレームワークではありません。それには [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) をお使いください — Synapse が協調させるのはそれらのグラフにクエリを実行する*エージェント*であり、グラフそのものではありません。両者は補完的なレイヤーです。
- ベンダー横断のエージェント相互運用標準ではありません。それは [A2A](https://github.com/a2aproject/A2A) がカバーします。
- ツールアクセス標準ではありません。それは [MCP](https://modelcontextprotocol.io) がカバーします。
- 新しいエージェントフレームワークではありません。すでに使われているフレームワーク（[LangGraph](https://github.com/langchain-ai/langgraph)、[CrewAI](https://github.com/crewAIInc/crewAI)、[AutoGen](https://github.com/microsoft/autogen)、[Vercel AI SDK](https://sdk.vercel.ai) ほか7種類）をラップします。

## 3つのレイヤー、1つの製品

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## 60秒 Hello World

### 1. 既存のログを監査する（インフラ不要）

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

監査 CLI は OpenInference OTel JSON、LangSmith エクスポート JSON、または汎用 JSONL を読み込みます。**Redis 不要。Postgres 不要。ライブ統合不要。** 手元にあるトレースデータを指定するだけです。

### 2. ライブスタックに組み込む（3行）

問題を把握したら、ライブランタイムをインストールして既存のエージェントコードに3行追加します：

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. 重要なケース向けに自動マージを有効にする

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

インターフェースはこれだけです。**Bring your own LLM（LLM 持ち込み）**、設計上セルフホストであり、アカウントに自動課金されることは決してありません。

## Synapse が役立つ場面（および役立たない場面）

5つの機能、1つのフレームワーク非依存基盤。v0.2.8 ベンチマークに基づく率直な適用範囲です：

### Synapse が提供するもの

| 機能 | 得られる価値 | リポジトリ内の実証 |
|---|---|---|
| 🔎 **監査** | 既存の OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL トレースを読み込み、サイレントな衝突を可視化します。インフラ不要。 | `synapse audit ./traces.json` — [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) を参照（5,408件のペア PR で F1 = 0.865） |
| 📡 **オブザーバビリティ** | あらゆるベンダー SDK を横断する単一の統一エンベロープログ。ライブダッシュボード + REST + WebSocket + MCP。 | [`/builds/v32`](ui/src/app/builds/v32/) ページが静的エンベロープログから10ベンダー協調ビルドを描画 |
| ⚠️ **競合検知** | L1（ルール）+ L2（ルーター）+ L3（セマンティック）が、出力を破損する前にスコープ重複、古いベース上書き、BELIEF 分岐を捕捉します。 | 10個のフレームワークアダプター全体で決定論的 10/10 V1_PASS（v26 ↔ v27 バイト単位で再現可能 — 23インテント、9 THOUGHT） |
| 🎯 **意図の記録** | 各エージェントの INTENTION エンベロープがスコープ、アクション、期待結果とともにベンダーラベル付きで永続化されます。 | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 1セッションで4つの異なるベンダー SDK から8件の INTENTION |
| 🧠 **NLA / 推論の記録** | Anthropic 拡張思考 + o シリーズ推論 + 通常モデル向け PSEUDO_THOUGHT フォールバック + セルフホスト向け HuggingFace logits/attention/hidden-states。 | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### スタック内での位置づけ

| パターン | Synapse の価値 |
|---|---|
| **ベンダー横断のエージェントチーム**（1セッションで10種類の異なる SDK） | ✅ **最も代表的なユースケース。** [v32 バンドル](bench/results/v32_app_bundle/) が存在証明です。 |
| **マルチチーム / マルチオーケストレーター**によるコードベース共有 | ✅ **確かな安全性。** SDLC ベンチマーク：`auto_merge` により一貫性が 0.33 → 0.93 に向上。 |
| **サブエージェント生成**（Hermes スタイル、スウォームパターン） | ✅ **確かな安全性 + 監査。** 子エージェント同士は互いを知りませんが、Synapse は親と各子に単一のログを提供します。 |
| **既存トレースデータの監査**による過去の衝突調査 | ✅ **確かな監査。** 誤検知なし、インフラなしで動作。 |
| **階層型オーケストレーター + ワーカー**（LangGraph supervisor、CrewAI 階層） | ✅ **オブザーバビリティ + 意図 + NLA。** 有能なオーケストレーターが競合解消の大部分を担い、Synapse はワーカーが利用するあらゆるベンダー SDK を横断して統一エンベロープログ、意図永続化、推論記録を追加します。 |
| **単一エージェント** | ❌ **インストールしないでください。** Synapse は単一エージェントフローでは正しく何もしません。2つ以上のエージェントが状態を共有する場合に使用してください。 |

うまくいかなかったすべての反復とそれを機能させた修正を含む完全なベンチマーク履歴は [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md) にあります。

## インストール

| インストール | 含まれるもの | 重量級の依存関係 |
|---|---|---|
| `pip install synapse-protocol-py` | `synapse audit` CLI + 読み取り専用監査パイプライン | なし（pydantic + jsonschema のみ） |
| `pip install 'synapse-protocol-py[live]'` | 上記 + Bus + StateGraph + フレームワークアダプター + ダッシュボード | Redis クライアント、asyncpg、python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | 上記 + Anthropic / OpenAI / Gemini ブリッジ | + プロバイダー SDK |
| `pip install 'synapse-protocol-py[all]'` | すべて | 上記すべて |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## 対応フレームワーク（Python + TypeScript で11アダプター）

| フレームワーク | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

お使いのフレームワークがありませんか？ `synapse.intend()`（Python）および `synapse.intendWith()`（TypeScript）は、*あらゆる*コードベースで動作する汎用コンテキストマネージャー API です。

## ステータス

**v0.2.9 — PyPI + npm で現在公開中のバージョン。**

v0.2.8 リリースではベンダー横断の協調ビルド証明（[v32 バンドル](bench/results/v32_app_bundle/) 参照）を出荷しました。
v0.2.9 は最初のパッチリリースであり、`python-ulid` を `[live]` extra から基本依存関係へ移動することで、
`[live]` extra なしの素の `pip install synapse-protocol-py` のみでもゼロインフラモード
（インメモリバス + 自動 SQLite）が確実に動作するようにしています。

- プロトコル仕様：[`spec/protocol-v1.0/`](spec/protocol-v1.0/)（v1.0 で凍結）
- Python SDK：374 テスト合格
- 11個のフレームワークアダプターをエンドツーエンドで検証済み（Python 10 + Node 1）
- ベンダー横断協調ビルド証明：[`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10個のベンダーエージェント → 1つの動作する Flask アプリ
- 公開ベンチマーク履歴：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- アーキテクチャ決定記録：[`spec/adr/`](spec/adr/)
- ロードマップ：[`docs/roadmap/`](docs/roadmap/)

## テスト

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

`cd sdk-python && python -m pytest -q` で実行できます。

## ライブベンチマーク（実際の LLM 呼び出し、実際の Modal サンドボックス）

| # | デモ | 見出し |
|---|---|---|
| 1 | **ベンダー横断協調アプリビルド（v32）** | **10ベンダー SDK → 1 Flask アプリ、`GET /todos → 200`** |
| 2 | **10アダプター横断収束ベンチマーク（v26 ↔ v27）** | **10/10 V1_PASS 決定論的、バイト単位で再現可能** |
| 3 | Instagram クローンバックエンド（エンジニア4名） | 3件の古いベース上書きを捕捉 |
| 4 | データ分析パイプライン（エージェント3体、非重複ファイル） | 2件の BELIEF 分岐を捕捉（スコープ重複では見えないセマンティック競合） |
| 5 | 自動マージデモ（エンジニア3名 + 同一ファイル） | 3/3 フィールド保持（ベースライン 2/3 に対して） |
| 6 | フレームワーク横断テスト（1セッションで LangGraph + CrewAI） | フレームワーク横断2件を含む3件の競合 |
| 7 | **SDLC ベンチマーク — マルチテナント SaaS 課金プラットフォーム（6エージェント、4ステージ）** | **一貫性 0.33 → 0.93**（2.8倍の改善） |
| 8 | AgenticFlict ベンチマーク（5,408件の実際の AI コーディングエージェント PR） | 構造的スコープ重複で **F1 = 0.865、recall = 1.000** |

詳細な数値とキャプチャ成果物：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)、[`bench/benchmarks.md`](bench/benchmarks.md)、および [`bench/results/`](bench/results/)。

## 設計段階からのセルフホスト対応

Synapse は、明示的な `set_llm()` 設定なしに有料の LLM 呼び出しを行うことはありません。Synapse SaaS は存在しません。`synapse up` を使ってご自身のインフラ上で実行してください。

## ライセンス

Apache 2.0 — [`LICENSE`](LICENSE) をご覧ください。

## コントリビュート

Issue と PR を歓迎します。[`CONTRIBUTING.md`](CONTRIBUTING.md) および [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) をご覧ください。プロトコル仕様の変更は [`spec/adr/`](spec/adr/) を通じて行われます — 破壊的変更を提案する前に ADR を作成してください。

セキュリティ上の問題については [`SECURITY.md`](SECURITY.md) を、サポートについては [`SUPPORT.md`](SUPPORT.md) をご覧ください。

---

Built by Aadit Rajgor · v0.2.9 · 2026
