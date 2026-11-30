<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">LLM 評価フレームワーク</h1>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/5917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/5917" alt="confident-ai%2Fdeepeval | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://www.reddit.com/r/deepeval/">
        <img alt="reddit-community" src="https://img.shields.io/badge/Reddit-r%2Fdeepeval-FF4500?logo=reddit&logoColor=white">
    </a>
</p>

<h4 align="center">
    <p>
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">ドキュメント</a> |
        <a href="#-metrics-and-features">メトリクスと機能</a> |
        <a href="#-quickstart">はじめに</a> |
        <a href="#-integrations">連携機能</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Colab でクイックスタートを試す" src="https://colab.research.google.com/assets/colab-badge.svg">
    </a>
    <a href="https://github.com/confident-ai/deepeval/blob/master/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepeval.svg?color=yellow">
    </a>
    <a href="https://x.com/deepeval">
        <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/deepeval?style=social&logo=x">
    </a>
</p>

<p align="center">
    <!-- Keep these links. Translations will automatically update with the README. -->
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=zh">中文</a>
</p>

**DeepEval** は、大規模言語モデル（LLM）システムを評価するための、使いやすくオープンソースの LLM 評価フレームワークです。Pytest に似ていますが、LLM アプリの単体テストに特化しています。DeepEval は最新の研究を取り入れ、G-Eval、Task Completion、Answer Relevancy、Hallucination などのメトリクスを用いて評価を実行します。これらは LLM-as-a-judge や**お使いのマシン上でローカル実行される**その他の NLP モデルを活用します。

AI エージェント、音声エージェント、マルチターンチャットボット、RAG パイプラインなど、LangChain や OpenAI で実装されたあらゆるアプリケーションを DeepEval はカバーします。以下を簡単に評価できます：

- ブラックボックスとしての **LLM アプリのエンドツーエンド評価**
- あらゆる判断とアクションにわたる **AI エージェントの完全なトラジェクトリ**
- LLM 呼び出し、ツール使用、リトリーバル、サブエージェントへの引き継ぎなどの **AI エージェントの個別ステップ**

これらの評価を活用して最適なモデル、プロンプト、アーキテクチャを見極め、AI の品質を向上させたり、プロンプトのドリフトを防いだり、さらには OpenAI から Claude へ安心して移行したりすることができます。

> Jev が DeepEval で利用可能になりました。既存のメトリクスと最新の [JevEval.](https://deepeval.com/docs/metrics-jev-eval) の両方で使えます。

> [!IMPORTANT]
> すでに本番環境で運用中の場合、[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) は誰も評価を書く前に失敗したトレースを検出し、失敗モードごとにクラスタリングして、次の評価へと変換します。
>
> ![デモ GIF](assets/demo.gif)

<br />

# 🔥 メトリクスと機能

- 📐 すぐ使える豊富な LLM 評価メトリクス（すべて解説付き）。お好みの**あらゆる** LLM、統計的手法、または**お使いのマシン上でローカル実行される** NLP モデルで動作し、あらゆるユースケースをカバーします：

  - **カスタム・汎用メトリクス：**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — 生成テキストではなく較正された確率で質問に答える System One モデル「Jev」によってスコアリングされるカスタムメトリクス
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — 人間に近い精度で任意のカスタム基準を評価する、研究に基づいた LLM-as-a-judge メトリクス
    - [DAG](https://deepeval.com/docs/metrics-dag) — DeepEval のグラフベース・決定論的 LLM-as-a-judge メトリクスビルダー

  - <details>
    <summary><b>AI エージェントメトリクス</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — AI エージェントが目標を達成したかを評価
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — 正しいツールが正しい引数で呼び出されたかを確認
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — エージェントが意図した目標をどの程度正確に達成したかを測定
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — エージェントが不要なステップを踏んでいないかを評価
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — エージェントが期待された計画に従ったかを確認
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — エージェントの計画の品質を評価
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — ツール使用の品質を測定
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — ツール呼び出しの引数を検証

    </details>

  - <details>
    <summary><b>音声エージェントメトリクス</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — 話しかけられたときに音声エージェントが応答したかを確認
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — 通話全体の応答レイテンシと割り込みを測定
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — 音声エージェントの話し方がどれほど自然かを評価
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — 音声エージェントの音声認識が発信者の発話を正しく聞き取れたかを確認
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — 音声エージェントの発話に含まれる音声ノイズ・異常を検出

    </details>

  - <details>
    <summary><b>マルチターンメトリクス</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — チャットボットが会話全体を通して事実情報を保持しているかを評価
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — チャットボットが会話全体を通してユーザーのニーズを満たしているかを測定
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — チャットボットが会話全体を通して一貫して関連性の高い応答を生成しているかを評価
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — ターンをまたいでチャットボットの応答が検索コンテキストに事実として基づいているかを確認
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — チャットボットが会話全体を通して割り当てられた役割を守っているかを評価

    </details>

  - <details>
    <summary><b>RAG メトリクス</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — 出力が入力に対してどれほど関連しているかを測定
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — RAG パイプラインの出力が検索コンテキストと事実上一致しているかを評価
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — RAG パイプラインの検索コンテキストが期待される出力とどの程度一致しているかを測定
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — RAG パイプラインの検索コンテキスト内の関連ノードが上位にランクされているかを評価
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — 入力に対する RAG パイプラインの検索コンテキスト全体の関連性を測定
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — Answer Relevancy、Faithfulness、Contextual Precision、Contextual Recall の平均

    </details>

  - <details>
    <summary><b>MCP メトリクス</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — MCP ベースのエージェントがタスクをどの程度効果的に達成するかを評価
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — エージェントが利用可能な MCP サーバーをどの程度効果的に使用しているかを測定
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — 会話ターンをまたいだ MCP サーバーの使用状況を評価

    </details>

  - <details>
    <summary><b>マルチモーダルメトリクス</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — 意味的一貫性と知覚品質に基づいて画像生成品質を評価
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — 意味的一貫性と知覚品質に基づいて画像編集品質を評価
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — 画像が付随するテキストとどの程度一致しているかを測定
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — 画像がユーザーのテキスト理解にどの程度効果的に貢献しているかを評価
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — 付随するテキストによって画像がどの程度正確に参照または説明されているかを評価

    </details>

  - <details>
    <summary><b>その他のメトリクス</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — 提供されたコンテキストに対して LLM が事実上正しい情報を生成しているかを確認
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — 要約が事実上正確で必要な詳細を含んでいるかを評価
    - [Bias](https://deepeval.com/docs/metrics-bias) — LLM 出力における性別、人種、政治的バイアスを検出
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — LLM 出力の有害性（Toxicity）を評価
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — 出力が期待される JSON スキーマに一致しているかを確認
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — 出力がプロンプトテンプレートの指示に沿っているかを測定

    </details>

- 🎯 エンドツーエンド評価とコンポーネントレベル評価の両方をサポート。
- 🧩 DeepEval のエコシステムに自動的に統合される独自のカスタムメトリクスを構築可能。
- 🔮 シングルターンおよびマルチターンの合成データセットを生成し、音声エージェントに対するライブ音声通話をシミュレート。
- 🔗 **あらゆる** CI/CD 環境とシームレスに連携。
- 🧬 評価結果に基づいてプロンプトを自動的に最適化。
- 🏆 MMLU、HellaSwag、DROP、BIG-Bench Hard、TruthfulQA、HumanEval、GSM8K などの人気 LLM ベンチマークで、**あらゆる** LLM を[10 行未満のコード](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub)で簡単にベンチマーク。

<br />

# 🔌 連携機能

DeepEval は OpenAI Agents、LangChain、CrewAI などのあらゆる LLM フレームワークや、Vapi、ElevenLabs、LiveKit、Pipecat などの音声スタックに接続できます。本番運用開始後は同じトレースを **Confident AI** に送信し、すべての本番トレースに対して評価を実行できます。

## フレームワーク

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — コールバックハンドラを使用して LangChain アプリケーションを評価
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — コールバックハンドラを使用して LangGraph エージェントを評価
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — 型安全なバリデーションで Pydantic AI エージェントを評価
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — CrewAI マルチエージェントシステムを評価
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — クライアントラッパー経由で Claude アプリケーションを評価・トレース
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — Amazon AgentCore にデプロイされたエージェントを評価
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — Google ADK エージェントおよびマルチエージェントワークフローを評価
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — AI SDK の生成結果とツールループのトラジェクトリを評価
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — ネイティブトレースを使用して Mastra エージェントとワークフローを評価
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — クライアントラッパー経由で OpenAI アプリケーションを評価・トレース
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — OpenAI Agents を 1 分未満でエンドツーエンド評価
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — LlamaIndex で構築された AI エージェントや RAG アプリケーションを評価

## 音声エージェントコネクタ

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — WebSocket トランスポート経由で Vapi アシスタントへの通話をシミュレート
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — ElevenLabs 会話型エージェントへの通話をシミュレート
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — エージェントの LiveKit ルームに参加し WebRTC 経由で音声をやり取り
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — WebSocket トランスポート経由で Pipecat パイプラインに接続

## ☁️ プラットフォーム + エコシステム

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) は本番アプリケーション向けの AI モニタリングです。DeepEval はリリース前に「テストすべきと分かっている項目」をテストし、Confident AI は「想定していなかった問題」を発見します。モデルやフレームワークを問いません。

- 誰も評価を書く前に失敗トレースを検出し、トレース全体のユーザー感情や行動とともに失敗モードへとクラスタリングします。
- 失敗トレースを適切なアノテーターへルーティングしてゴールデンデータ化し、本番の問題を次の評価へと変えます。
- エンタープライズチーム向けに、評価、モニタリング、ヒューマンアノテーション、音声ネイティブな可観測性、そしてリリースゲートとしてのガバナンスまでを 1 つの AI 品質システムで提供します。
- エディタから離れたくない場合は、Confident AI の [MCP サーバー](https://github.com/confident-ai/confident-mcp-server)を通じて、Claude Code や Cursor 上で失敗トレースの調査やそこから構築されたデータセットの取得が可能です。

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP アーキテクチャ" width="500">
</p>

<br />

# 🤖 Vibe-Coder クイックスタート

コーディングエージェントに評価の追加や失敗の修正を任せたいですか？DeepEval スキルをインストールし、AI エージェント、音声エージェント、マルチターンチャットボット、RAG パイプラインなどの LLM アプリに向けて、データセットの生成、評価スイートの作成、`deepeval test run` の実行、失敗メトリクスの改善を依頼しましょう。

[5 分で始められる vibe-coder ガイドを見る](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub)。

<br />

# 🚀 Human クイックスタート

あなたの LLM アプリケーションがカスタマーサポート用 AI エージェントだと仮定して、DeepEval が構築したアプリのテストにどのように役立つか見てみましょう。

## インストール

DeepEval は **Python>=3.10+** で動作します。

```
pip install -U deepeval
```

## アカウントの作成（強く推奨）

`deepeval` プラットフォームを使用すると、クラウド上で共有可能なテストレポートを生成できます。無料で追加コードも不要なため、ぜひお試しいただくことを強くおすすめします。

ログインするには以下を実行します：

```
deepeval login
```

CLI の指示に従ってアカウントを作成し、API キーをコピーして CLI に貼り付けます。すべてのテストケースが自動的に記録されます（データプライバシーの詳細は[こちら](https://deepeval.com/docs/data-privacy?utm_source=GitHub)）。

## 最初のテストケースを書く

テストファイルを作成します：

```bash
touch test_ai_agent.py
```

`test_ai_agent.py` を開き、LLM アプリをブラックボックスとして扱う DeepEval の**エンドツーエンド**評価を実行する最初のテストケースを書きます：

```python
import pytest
from deepeval import assert_test
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCase, SingleTurnParams

def test_case():
    correctness_metric = GEval(
        name="Correctness",
        criteria="Determine if the 'actual output' is correct based on the 'expected output'.",
        evaluation_params=[SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.EXPECTED_OUTPUT],
        threshold=0.5
    )
    test_case = LLMTestCase(
        input="What if these shoes don't fit?",
        # Replace this with the actual output from your LLM application
        actual_output="You have 30 days to get a full refund at no extra cost.",
        expected_output="We offer a 30-day full refund at no extra costs.",
    )
    assert_test(test_case, [correctness_metric])
```

`OPENAI_API_KEY` を環境変数として設定します（独自のカスタムモデルを使って評価することもできます。詳細は[ドキュメントの該当セクション](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)をご覧ください）：

```
export OPENAI_API_KEY="..."
```

最後に、CLI で `test_ai_agent.py` を実行します：

```
deepeval test run test_ai_agent.py
```

**おめでとうございます！テストケースが合格したはずです ✅** 何が起きたのか見てみましょう。

- 変数 `input` はユーザー入力を模倣しており、`actual_output` はその入力に対してアプリケーションが出力するはずの結果のプレースホルダーです。
- 変数 `expected_output` は指定された `input` に対する理想的な回答を表し、[`GEval`](https://deepeval.com/docs/metrics-llm-evals) は人間に近い精度で任意のカスタム基準に基づいて LLM 出力を評価するために `deepeval` が提供する研究ベースのメトリクスです。
- この例では、メトリクス `criteria` は提供された `expected_output` に基づく `actual_output` の正確性です。
- すべてのメトリクススコアは 0〜1 の範囲を取り、最終的に `threshold=0.5` によってテストが合格したかどうかが決まります。

詳細は[ドキュメント](https://deepeval.com/docs/getting-started?utm_source=GitHub)をご覧ください！

<br />

## 完全なトレーサビリティを備えた評価

`evals_iterator()` を使用すると、手動計装でも DeepEval のフレームワーク連携経由でも、同じデータセットをアプリに通して実行できます。トレースはモデルの判断、ツール呼び出し、中間ステップの順序付きシーケンスを記録するため、AI エージェントがたどった完全なパスに対して[トラジェクトリベースの評価](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub)を実行できます。

手動計装の例を以下に示します：

```python
from deepeval.tracing import observe, update_current_span
from deepeval.test_case import LLMTestCase
from deepeval.metrics import TaskCompletionMetric

@observe()
def inner_component(input: str):
    output = "result"
    update_current_span(test_case=LLMTestCase(input=input, actual_output=output))
    return output

@observe()
def app(input: str):
    return inner_component(input)

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    app(golden.input)
```

<details>
<summary><b>OpenAI</b></summary>

```python
from deepeval.openai import OpenAI
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = OpenAI()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>OpenAI Agents</b></summary>

```python
from agents import Runner
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    Runner.run_sync(agent, golden.input)
```

</details>

<details>
<summary><b>AI SDK (TypeScript)</b></summary>

```typescript
import { generateText } from "ai";
import { configureAiSdkTracing } from "deepeval/integrations/ai-sdk";
import { TaskCompletionMetric } from "deepeval/metrics";

const tracer = configureAiSdkTracing({ name: "my-agent" });

const ask = (input: string) =>
  generateText({
    model,
    prompt: input,
    experimental_telemetry: { isEnabled: true, tracer },
  });

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await ask(golden.input);
}
```

</details>

<details>
<summary><b>Mastra (TypeScript)</b></summary>

```typescript
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { DeepEvalExporter } from "deepeval/integrations/mastra";
import { TaskCompletionMetric } from "deepeval/metrics";

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      deepeval: { exporters: [new DeepEvalExporter()] },
    },
  }),
});

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await mastra.getAgent("agent").generate(golden.input);
}
```

</details>

<details>
<summary><b>Anthropic</b></summary>

```python
from deepeval.anthropic import Anthropic
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = Anthropic()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=1024,
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>LangChain</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    llm.invoke(
        golden.input,
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>LangGraph</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    agent.invoke(
        {"messages": [{"role": "user", "content": golden.input}]},
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>Pydantic AI</b></summary>

```python
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent.run_sync(golden.input)
```

</details>

<details>
<summary><b>CrewAI</b></summary>

```python
from deepeval.integrations.crewai import instrument_crewai
from deepeval.metrics import TaskCompletionMetric

instrument_crewai()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    crew.kickoff({"input": golden.input})
```

</details>

<details>
<summary><b>AWS AgentCore</b></summary>

```python
from deepeval.integrations.agentcore import instrument_agentcore
from deepeval.metrics import TaskCompletionMetric

instrument_agentcore()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    invoke({"prompt": golden.input})
```

</details>

<details>
<summary><b>LlamaIndex</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(agent.run(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Google ADK</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.integrations.google_adk import instrument_google_adk
from deepeval.metrics import TaskCompletionMetric

instrument_google_adk()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(run_agent(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Strands</b></summary>

```python
from deepeval.integrations.strands import instrument_strands
from deepeval.metrics import TaskCompletionMetric

instrument_strands()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent(golden.input)
```

</details>

コンポーネントレベルの評価について詳しくは[こちら](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)をご覧ください。

<br />

## Pytest 連携なしで評価する

あるいは、ノートブック環境により適した Pytest なしでの評価も可能です。

```python
from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)
evaluate([test_case], [answer_relevancy_metric])
```

## スタンドアロンメトリクスの使用

DeepEval は非常にモジュール性が高く、誰でも任意のメトリクスを簡単に利用できます。前の例に続けて：

```python
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)

answer_relevancy_metric.measure(test_case)
print(answer_relevancy_metric.score)
# All metrics also offer an explanation
print(answer_relevancy_metric.reason)
```

一部のメトリクスは AI エージェント、音声エージェント、マルチターンチャットボット、RAG など特定のユースケース向けに設計されている点にご注意ください。ドキュメントを参照して、ユースケースに適したメトリクスを選択してください。

## 環境変数（.env / .env.local）に関する注意

DeepEval は**インポート時**に現在の作業ディレクトリから `.env.local`、次に `.env` を自動的に読み込みます。
**優先順位：** プロセス環境変数 -> `.env.local` -> `.env`。
無効にするには `DEEPEVAL_DISABLE_DOTENV=1` を設定してください。

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# Confident AI と連携した DeepEval

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) は本番環境の AI アプリケーションを監視します。すべての本番トレースに対して評価が実行され、失敗したトレースは失敗モードごとにクラスタリングされ、それぞれをエンジニア、QA、ドメインエキスパート、PM などの適切なアノテーターに割り当てて次の評価用のゴールデンデータに変換できます。DeepEval ですでにアプリが出力しているトレースは、コード変更なしでそのままストリーミングされます。

CLI からログインして接続します：

```bash
deepeval login
```

ログインすると、テスト実行結果もプラットフォーム上に表示されます。

![デモ GIF](assets/demo.gif)

IDE から離れたくない場合は、エディタを離れることなく [Confident AI の MCP サーバー](https://github.com/confident-ai/confident-mcp-server)経由で失敗トレースの調査やそこから構築されたデータセットの取得ができます。

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP アーキテクチャ" width="500">
</p>

詳しくは [Confident AI ドキュメント](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme)をご覧ください。

<br />

# コントリビューション

行動規範およびプルリクエストの提出手順については [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md) をご覧ください。

<br />

# ロードマップ

機能：

- [x] Confident AI との連携
- [x] G-Eval の実装
- [x] RAG メトリクスの実装
- [x] 会話メトリクスの実装
- [x] 評価データセットの作成
- [x] Red-Teaming
- [ ] DAG カスタムメトリクス
- [ ] Guardrails

<br />

# 著者

Confident AI の創設者によって開発されました。お問い合わせは jeffreyip@confident-ai.com までご連絡ください。

<br />

# ライセンス

DeepEval は Apache 2.0 ライセンスの下で公開されています。詳細は [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) ファイルをご覧ください。
