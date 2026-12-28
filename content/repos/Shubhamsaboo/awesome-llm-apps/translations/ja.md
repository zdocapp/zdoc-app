<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps。AI エージェント、スキル＆RAG アプリ。GitHub スター 15 万突破。"></a>
</h1>

<div align="center">

Gemini、OpenAI GPT、Claude、オープンソースモデルで構築された AI エージェント、スキル、RAG アプリ集。

**完全無料・オープンソース。** クローンして、公開して、商用利用も自由です。

[🚀 クイックスタート](#-quick-start) · [📂 すべてのテンプレート](#-browse-all-templates) · [📖 チュートリアル](https://www.theunwindai.com)

</div>

## 注目のプロジェクト

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live は音声を編集可能な図に変換します"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="査定担当者向けに保険金請求を収集します"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="プルリクエスト向けに UI の変更を録画します"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="スキルと改訂版を比較します"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="プルリクエストをテストし、レビューが必要なものを通知します"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="朝のダイジェスト向けに記事をランク付けします"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 クイックスタート

コーディングエージェントに Project Graveyard スキルをインストールします：

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

次にこう尋ねてみてください：*「どうして自分はいつも個人プロジェクトを完成させられないの？」*

あるいは [ExcaliFlow Live](voice_ai_agents/excaliflow_live/)（Node.js 22+）を実行できます。`http://127.0.0.1:4188` を開けばすぐ描画でき、音声機能を使うには `.env` に `GEMINI_API_KEY` を設定します（API 利用には料金が発生する場合があります）。

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 毎週新しいテンプレートを追加しています。[Unwind AI のメールで受け取る](https://www.theunwindai.com)。

## 📂 すべてのテンプレートを見る

### 🧩 Agent Skills

*1 コマンドでスキルをインストールし、自然な言葉で依頼するだけ。[すべてのスキルを見る →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 放置された個人プロジェクトを見つけ、止まった理由と再開すべき案件を特定
*   [👁️ First Reader](agent_skills/first-reader/) - 読者が下書きを読む流れをシミュレートし、読むのをやめる箇所を指摘
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff の中から本来の意図を超えた変更を検出
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - git 履歴から特定のコードが存在する理由を再構築
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - マニフェスト内の未固定・古い・競合するパッケージを検査
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - より強力なモデルをアドバイザーとして複数のワーカーを並列実行
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 音声の独り言をブリーフにまとめ、承認後にエージェントを実行
*   [🧾 Notary](agent_skills/notary/) - エージェントが報告するすべての数値に検証可能な出典を提示させる
*   [📨 Shift Brief](agent_skills/shift-brief/) - チームメイトのエージェントが単独で着手できるようタスクとファイルを梱包
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini と Google ADK でスキルを自動テスト・書き換え

### 🔌 コーディングエージェントプラグイン

*スキル、CLI、MCP サーバーをまとめた Antigravity、Claude Code、Codex、Cursor 向けプラグイン。*

*   [🎬 Open Capture](plugins/open-capture/) - UI の変更を録画し、プルリクエスト用のデモ動画に編集

### 🧰 スタンドアロンアプリ＆ツール

*そのまま使える Web アプリ、ブラウザー拡張機能、エージェントプレイブック。*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Gemini Live を使い、話しながら編集可能な図をリアルタイム描画
*   [🪡 Needle](advanced_llm_apps/needle/) - TypeSafe Jev を用いて Web ページを意味検索し最適な箇所をハイライト
*   [🌀 Ripple](advanced_llm_apps/ripple/) - TypeSafe Jev を用いて Google ドキュメント編集時に関連する修正箇所を検出
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - スマート TV の広告だらけのホーム画面を自分の写真に置き換え

### 🌱 入門向け AI エージェント

*CSV 分析や旅行計画から始めて、決算説明会や公開記録の調査へとステップアップ。*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - あらゆる CSV や Excel ファイルについて自然言語で質問・分析
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - OpenAI またはローカルモデルで日別の旅行プランを作成
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - サブスクリプション不要で自身のウォレットから呼び出しごとにデータ料金を支払い
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 複数の LLM に同じ質問をして回答を統合
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - 複数のエージェントでテーマを調査し出典付きレポートを作成
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - エージェントの各アクションに対して許可・ブロック・人間承認を判定
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - 部屋の写真から改装プランと Nano Banana Pro レンダリングを生成
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - GitHub、arXiv、Hacker News のシグナルを採点し 1 つのダイジェストに集約
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - スタートアップを調査して投資分析レポートを作成
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Web 上で市場を調査し戦略を提案
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1 と Claude でソフトウェアアーキテクチャをレビュー
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 予算・負債・貯蓄を分析して資産計画を立案
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - アイデアから脚本アウトラインとキャスティング案を作成
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance のデータと企業ニュースで銘柄を比較
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube の決算説明会を再生と同期しながら分析
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 目標に合わせた食事とトレーニング計画を作成
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - 競合他社の製品ローンチ手法を調査
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 公開記録に不整合がある保育施設を検出
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - あらゆるテーマについて調査・執筆・編集を実施
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - エージェントチームでメンタルヘルス支援計画を作成
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 会議の背景情報、業界インサイト、戦略を準備
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX で目標をコード化し、検証と修正を実行
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - リアルタイムの競合調査から営業バトルカードを作成

### ⏰ 常時稼働エージェント

*スケジュールに従ってバックグラウンドで動作し、注意が必要な事項を報告。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - ランク付けした日次ブリーフを Slack またはメールへ配信
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 破壊的変更、セキュリティ更新、主要な依存関係リリースを通知

### 🤝 マルチエージェントチーム

*複数のエージェントがそれぞれの役割を分担して 1 つの仕事を遂行。*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - 100 体のエージェントが 20 個のワーカーを共有しファイルを保持する構成を実証
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 競合サイトから詳細な分析レポートを生成
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 専門デザイナーチームでゲームコンセプトを構築
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - クラウドまたはローカルで契約書レビューと法務戦略を立案
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 履歴書選考、返信ドラフト作成、面接日程調整を実施
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - 物件探索、市場分析、候補提案を実行
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 写真からプログラミング課題を解きコードを実行
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - ランディングページを講評し改善版を作成
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 航空券、ホテル、アクティビティ、予算を一括計画
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 3 つのモデルが別々に diff をレビューし議論を実施
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - 毎週 OpenBot 上でリポジトリの新規 PR をクローンしてテスト

### 🔊 音声 AI エージェント

*聞いて話し、場合によってはカメラ越しに見ることもできるエージェント。*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 現在地と興味に合わせて音声ウォーキングツアーを生成
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 自社ドキュメントに基づきサポートの質問へ音声で回答
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 音声で請求を受け付けカメラで損傷を確認

### 🪟 生成 UI とエージェントフロントエンド

*作業しながらダッシュボード、グラフ、コンポーネント、MCP アプリなどの UI を構築するエージェント。*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - 説明文から MCP アプリを構築しサンドボックスで実行
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - ドキュメントやコードを探索可能なナレッジグラフへ変換
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - 2 体のエージェントが中古車価格をリアルタイムで交渉する様子を可視化
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 自然言語プロンプトから shadcn/ui コンポーネントを生成
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - チャットしながらダッシュボードにライブチャートと指標を追加
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - チャット内で模擬旅行予約とカンバンボードを操作
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - ワークスペース上で各調査ステップをライブカードとして表示
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 予算・貯蓄・返済プランを対話型カードで表示
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - ユーザーとエージェントが共同編集できるカンバンボードを提供

### 🎮 自律ゲームプレイエージェント

*2 体のエージェント、1 つの盤面、すべての手を検証するルール。*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 全手検証付きで 2 体のエージェントをチェス対戦
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 異なる 2 つの LLM を 1 手ずつ三目並べで対戦

### 🔗 MCP AI エージェント

*Model Context Protocol（MCP）を通じてツール、API、データへ接続するエージェント。*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - パッケージ更新前に破壊的変更を特定
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 各リクエストを専用 MCP ツールを持つ専門エージェントへ振り分け
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI 関数呼び出しをリモート MCP サーバーへ接続
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - 自然言語コマンドで実際のブラウザーを操作

### 📚 RAG（検索拡張生成）

*基本的なチェーンから出典検証を行うエージェントまで、独自ドキュメントに基づく質問応答。*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - テキスト、PDF、画像、音声、動画を出典付きで検索
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - 説明文やスクリーンショットから動画内の該当シーンを検索
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - ドキュメント間のリンクをたどり出典を引用
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - すべての引用を検証し、裏付けがない場合は回答を拒否
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - 財務報告書に関する AI 回答内の誤った数値を検出
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 検索された文書を評価し弱い結果を補正
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - グラフ、画像、PDF ページに関する質問へ回答
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 各質問を適切なデータベースへ振り分け
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - キーワード検索、ベクトル検索、リランキングをローカルで統合
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Ollama を用いて埋め込みと生成をローカル実行
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Qwen、Gemma、DeepSeek を用いてドキュメントと対話
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - 文書だけで不足する場合にクエリを書き換えて Web 検索
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - LangChain パイプラインで研究論文の質問に回答

### 🎓 AI エージェントフレームワーク集中講座

*最初のエージェントからマルチエージェントシステムまで学べるハンズオン Python レッスン。*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - 9 モジュールでツール、メモリ、コールバック、エージェントチームを網羅
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 11 モジュールでガードレール、ハンドオフ、音声機能を網羅

---

<div align="center">

⭐ **[リポジトリにスターを付ける](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** と他の人にも見つけやすくなります。

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=zh">中文</a>
</sub>

<sub><a href="LICENSE">Apache-2.0 ライセンス</a>の下で公開されています。</sub>

</div>
