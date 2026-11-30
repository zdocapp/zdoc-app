<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**AI エージェントの構築は魔法ではなくエンジニアリングです。エージェントについて読むのをやめて、作り始めましょう。**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="エージェンティックループ：プロンプトがシステムプロンプトとツールスキーマとともにコンテキストに加わり、LLM が推論してツールを実行し、結果がコンテキストに追加され、回答できるようになるまでループが繰り返されます" />

これは、**Claude Code**、**Claude Cowork**、**Codex**、**GitHub Copilot** のような人気エージェントの裏側を理解し、自分自身で構築する方法を学びたいエンジニアのためのリポジトリです。

- 🔁 **全体の道のり** — 最初の LLM 呼び出しから本番用の評価ハーネスまで
- 🧱 **派手なフレームワークなし** — LLM API といくつかのツール、そしてループだけ
- 🌱 **AI/ML の事前経験は不要** — Python の基礎と**好奇心**があれば十分

💡 **今週末に 1 つ作ってみましょう。** ブログ記事を 100 本読むよりもエージェントを深く理解できます。

役に立ったと感じたら、⭐️ スターを付けていただけると私たちが正しい方向に進んでいる励みになります。[💬 ディスカッション](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) に参加するか、[🐛 Issue](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) を報告してください — あなたのフィードバックが次に作るものを直接形作ります。

<br clear="both" />

## 🎯 なぜこのリポジトリなのか？

- 📦 **第一原理（First principles）、ブラックボックスなし。** フレームワークを 1 つも導入する_前_に、エージェントループ、ツール実行器、メモリ層、評価ハーネスをゼロから自分で構築します。抽象化に隠してもらう前に、各抽象化が何を隠しているのかを学びましょう。
- ⚡ **1 コマンドで実行可能。** `uv run --directory <tutorial> python <script>.py`。Conda に悩まされることも、Jupyter カーネルを探し回ることもありません。
- 🔬 **本番エージェントを分解します。** Substack シリーズ「[_Disassembling AI Agents_](https://agenticloopsai.substack.com)」では、Claude Code、GitHub Copilot、OpenCode をリバースエンジニアリングしています。本物のエージェントがどう動いているかを読み、ここでそのパーツを再構築します。

## ❓ なぜこれを学ぶ必要があるのか？
エージェントの習熟度は新しいデータ構造面接です。私たちはそれを**第一原理から**教えます — フレームワークを導入する前に、ループ、ツール呼び出し、メモリ、評価をすべて自分で構築します。魔法もブラックボックスもありません。発明された順番どおりに、プリミティブだけを学びます。

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub><a href="https://ghuntley.com/ralph/">Ralph Wiggum</a> の作者</sub>
</td>
<td width="78%" valign="middle">
<em>ホワイトボードを取り出してエージェントを作って見せられる人が、いったい何人いるでしょうか？推論ループ（inferencing loop）を示せますか？</em>
<br/>
<b><em>これを知らなければ、あなたのキャリアは危機に瀕しています。</em></b>
<br/>
<em>ツール呼び出し（tool call）とは何か？知らなければ、それが何であるか、そしてこれらすべての基本原理を学ぶ必要があります。私は、ツール呼び出しが何か、推論ループがどう動くかを知っていてホワイトボードで説明できる候補者を優先します — かつて私たちが「連結リストを見せて、このデータ構造を反転してみて」と言っていたのと同じように。</em>
<br/>
<em><b>これは今や基礎知識です。</b>こうした質問に答えられる候補者が実際に来ているからです。</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ 2026 年に SWE が身につけておくべき必須の基本スキルと知識</a>
</td>
</tr>
</table>

**すべての答えはこのリポジトリにあります。** ツール呼び出しとは何か、推論ループはどう動くか、コンテキストに何が入っているか — 答えを読むだけでなく、[01 - 基礎](01-foundations/README.md) から自分の手で作っていきます。次の面接では、あなたがホワイトボードの前でループを描く番です。

## ⚡ 60 秒クイックスタート

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

これだけです。各チュートリアルは自己完結しており冪等なので、どこからでも始められます。セットアップの詳細は [SETUP.md](SETUP.md) をご覧ください。あるいは [Codespaces で開く](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) ことでローカル環境構築を完全にスキップできます。

---

### 🎓 [01 - 基礎](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

最初のステップ — 単一の API 呼び出しから完全自律型のエージェントループまで。内部で実際に何が起きているかを理解するため、すべてをゼロから構築します。

1. **[シンプルな LLM 呼び出し](01-foundations/01-simple-llm-call/)** — トークン追跡付きの最初の API 呼び出し
2. **[プロンプトエンジニアリング](01-foundations/02-prompt-engineering/)** — モデルの振る舞いを導く
3. **[チャット](01-foundations/03-chat/)** — メッセージ履歴付きの対話型チャット
4. **[ツール使用](01-foundations/04-tool-use/)** — Function Calling を有効化
5. **[エージェントループ](01-foundations/05-agent-loop/)** — ツールを使用する自律型エージェント
6. **[コードベースナビゲーター](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — RAG、ツール、メモリを備えた拡張 LLM

### 🧩 [02 - 効果的なエージェントパターン](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

おもちゃのデモと本物のエージェントを分けるアーキテクチャパターン。Anthropic の「[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)」に基づき、いつ連鎖（chain）、ルーティング、並列化、委任を行うべきかを学びます。

1. **[プロンプトチェイニング](02-effective-agents/01-prompt-chaining/)** — 順次型のマルチステップパイプライン
2. **[ルーティング](02-effective-agents/02-routing/)** — 入力を分類し、専門ハンドラーへ振り分け
3. **[並列化](02-effective-agents/03-parallelization/)** — Fan-out/Fan-in、並列ツール呼び出し
4. **[オーケストレーター・ワーカー](02-effective-agents/04-orchestrator-workers/)** — 動的なタスク分解
5. **[評価者・最適化者](02-effective-agents/05-evaluator-optimizer/)** — 自己批評と反復的改善
6. **[Human in the Loop](02-effective-agents/06-human-in-the-loop/)** — 承認ゲート、エスカレーション、フィードバック
7. **[コンテンツライター](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — すべてのエージェンティックワークフローパターンを組み合わせた完全なエージェント

### 🧬 [03 - 高度なテクニック](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

エージェントがプロトタイプ段階を出た瞬間に直面する実践的なエンジニアリング課題。コンテキスト、コスト、メモリ、マルチモーダル、安全性を 1 つずつチュートリアルで解決します。

1. **[構造化出力](03-advanced-techniques/01-structured-output/)** — JSON モード、スキーマ、制約付き生成
2. **[ストリーミング](03-advanced-techniques/02-streaming/)** — SSE、トークン単位の出力、ストリーミングツール呼び出し
3. **[コンテキストエンジニアリング](03-advanced-techniques/03-context-engineering/)** — ウィンドウ戦略、要約、ツールコンテキスト
4. **[コスト最適化](03-advanced-techniques/04-cost-optimization/)** — プロンプトキャッシュ、モデルルーティング
5. **[メモリ](03-advanced-techniques/05-memory/)** — 短期、長期、メモリ検査
6. **[RAG テクニック](03-advanced-techniques/06-rag-techniques/)** — ハイブリッド検索、エージェンティック検索
7. **[マルチモーダル](03-advanced-techniques/07-multimodal/)** — ビジョン、画像生成、音声
8. **[ガードレール](03-advanced-techniques/08-guardrails/)** — 入出力フィルタリング、安全パターン

### 🧪 [04 - テストと評価](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

エージェントは非決定的です — テストには異なる考え方が必要です。リリース前に品質を測定し、リグレッションを捕捉し、信頼性を構築します。

1. **[エージェントの単体テスト](04-testing-evaluation/01-unit-testing-agents/)** — LLM のモック化、決定的なテスト
2. **[評価（Evals）](04-testing-evaluation/02-evals/)** — 精度、品質、リグレッションベンチマーク
3. **[トレースとデバッグ](04-testing-evaluation/03-tracing-debugging/)** — 開発中の可観測性
4. **[レッドチーミングと安全性](04-testing-evaluation/04-red-teaming-safety/)** — 敵対的テスト、ガードレール
5. **[ベンチマーキング](04-testing-evaluation/05-benchmarking/)** — モデル、プロンプト、アーキテクチャの直接比較
6. **[評価フレームワーク](04-testing-evaluation/06-eval-frameworks/)** — Promptfoo、Braintrust、Langfuse の統合
7. **[評価ハーネス](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — すべての技術を組み合わせた完全な評価パイプライン

### 🔁 [05 - ループエンジニアリング](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

素のエージェントループを手に取り、実用的に制御します。スキル、フック、サンドボックス、MCP、サブエージェント、コンパクション — 制御面を 1 つずつ追加し、単純なループを拡張可能な本物のエージェントへと変えます。

1. **[スキル](05-loop-engineering/01-skills/)** — ファイルシステム上の Agent Skills、段階的開示
2. **[フックとライフサイクル](05-loop-engineering/02-hooks-lifecycle/)** — ツール実行前後や停止イベントのインターセプト
3. **[サンドボックス](05-loop-engineering/03-sandboxing/)** — リソース制限付きでエージェント実行コードを隔離
4. **[MCP 統合](05-loop-engineering/04-mcp/)** — MCP サーバーからツールを発見し、独自ツールを公開
5. **[サブエージェントと委任](05-loop-engineering/05-subagents/)** — 隔離されたコンテキストで子ループを起動
6. **[コンテキストコンパクション](05-loop-engineering/06-context-compaction/)** — 長時間実行ループでの履歴圧縮
7. **[拡張可能なエージェント](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — フック + サンドボックス + MCP + サブエージェント + コンパクションの統合

### 🏗️ [06 - フレームワーク](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

1 つのエージェント、10 通りの実装。各フレームワークで同じシステムを構築し、トレードオフを自分の手で比較します。

1. **[フレームワークなし](06-frameworks/01-no-framework/)** — 生の SDK ベースライン
2. **[Pi](06-frameworks/02-pi/)** - 最小限のエージェントハーネス
3. **[LangGraph](06-frameworks/03-langgraph/)** — グラフベースのオーケストレーション
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — 型安全なエージェント
5. **[Google ADK](06-frameworks/05-google-adk/)** — Google の Agent Development Kit
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — AWS エージェント SDK
7. **[CrewAI](06-frameworks/07-crewai/)** — ロールベースのマルチエージェント協調
8. **[AutoGen](06-frameworks/08-autogen/)** — マルチエージェント対話
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — データ中心のエージェント
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Microsoft AI オーケストレーション

### 🏭 [07 - 本番運用](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

「自分のノート PC で動く」と「大規模環境で安定稼働する」のギャップを埋めます。原則、デプロイ、監視、コスト管理、セキュリティを学びます。

1. **[12-Factor Agents](07-production/01-twelve-factor-agents/)** — 本番品質エージェントのための原則
2. **[デプロイ戦略](07-production/02-deployment-strategies/)** — コンテナ、サーバーレス、スケーリング
3. **[監視と可観測性](07-production/03-monitoring-observability/)** — 本番環境でのメトリクス、ロギング、トレーシング
4. **[コスト最適化](07-production/04-cost-optimization/)** — トークン予算、キャッシュ、モデルルーティング
5. **[セキュリティとガードレール](07-production/05-security-guardrails/)** — 認証、サンドボックス、インジェクション防御
6. **[エラー処理とレジリエンス](07-production/06-error-handling-resilience/)** — リトライ、フォールバック、グレースフルデグラデーション


## 🗂️ チュートリアルの構成

チュートリアルは、基礎から応用へと進む**モジュール**（`01-foundations`、`02-effective-agents`）に整理されています。各モジュールには、前のレッスンを踏まえた番号付き**チュートリアル**が含まれています。各チュートリアルフォルダ内には以下があります：

- **Python スクリプト** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - 主要概念を示す自己完結型で実行可能なサンプル
- **README.md** - 詳細な解説、コードウォークスルー、学習目標

個々のスクリプトを単独で試すことも、最初から最後まで完全な学習パスをたどることもできます。各モジュールの最後には、モジュールのすべての概念を 1 つの本番スタイルエージェントに統合する ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) プロジェクトがあります。

## 📚 副読本

チュートリアルでは構築方法を学びます。私たちの [Substack](https://agenticloopsai.substack.com) では、まずメンタルモデルを身につけます — エージェントが実際にどう機能するかの基礎入門に続き、日常的に使われている本物の本番エージェントの分解解説を行います。**記事を読む。チュートリアルを開く。パターンを再構築する。**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - 第一原理から学ぶコアなエージェンティックループ。4 つのパターンレベル（ワンショット → 単一ツール → ReAct → プランニング）、振る舞い設計としてのシステムプロンプトの役割、そして外側のループとしての Ralph Mode。リポジトリを開く前に 1 つだけ読むなら、これを読んでください。対応モジュール → `01-foundations`。

## 💜 サポートのお願い

このプロジェクトが役に立ったと感じたら、支援をご検討ください：

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 FAQ

**モジュールが見つからない？** レッスンディレクトリで `uv sync` を実行してください。

**API エラーや認証失敗？** 実行するサンプルに応じて、[Anthropic](https://console.anthropic.com/)、[OpenAI](https://platform.openai.com/)、または両方の API キーが必要です。詳細は [SETUP.md](SETUP.md) を参照してください。


## ⚖️ ライセンス

このプロジェクトは MIT ライセンスの下で公開されています — 詳細は [LICENSE](LICENSE) ファイルをご覧ください。
