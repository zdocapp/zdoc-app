<div align="center">

# Awesome LLM Apps

**100 以上のオープンソース AI エージェント、Agent Skills、RAG アプリ。手作りでエンドツーエンドにテスト済み、Apache-2.0。**

クローンして、公開して、販売まで可能 — 100% 無料かつオープンソース

Claude、Gemini、GPT、DeepSeek、Llama、Qwen などのオープンソースモデルに対応しています。

**[Unwind AI のステップバイステップチュートリアル](https://www.theunwindai.com)** · **[クイックスタート](#-run-one-now)** · **[すべてのテンプレートを見る](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Trendshift で本日の人気リポジトリ 1 位として紹介">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard：放置した個人プロジェクトを解剖するエージェント"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team：音声での保険金請求をリアルタイム処理"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent：公開記録を照合して徹底検証"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills：評価結果に基づいて自ら書き換えるスキル"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent：新しいプルリクエストを自らテスト"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent：寝ている間に Hacker News をチェック"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 今すぐ試す

コーディングエージェントに 10 秒で新しいスキルを追加：

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

追加後にこう尋ねてみてください：*「どうしていつも個人プロジェクトを最後まで完成させられないの？」*

または、30 秒で任意のエージェントをクローンして実行：

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 新しいテンプレートを毎週公開しています。[Unwind AI のメール配信で受け取る](https://www.theunwindai.com)。

## 📂 すべてのテンプレートを見る

### 🧩 Agent Skills

*コーディングエージェントに新しい能力を追加します。1 コマンドでインストールし、自然な言葉で利用可能。すべてのスキルに実装コードが含まれ、セキュリティと評価の CI ゲートを通過しています。Claude Code、Codex、Cursor などのコーディングエージェントに対応。[すべてのスキルを見る →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 放置した個人プロジェクトをすべて見つけ出し、それぞれが止まった理由を分析して、再開する価値のあるプロジェクトを完成へ導きます
*   [👁️ First Reader](agent_skills/first-reader/) - 実際の読者が下書きを読む様子をシミュレートし、1 語も書き換えることなく、興味を失う箇所、離脱する箇所、読後に記憶に残る内容を報告します
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff が本来の意図を超えて肥大化していないか検査し、残すべきもの、分割すべきもの、理由付けが必要なものを提案します
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 導入コミット、その後の編集、同時変更、意図の手がかりから、ファイルやコード領域が存在する理由を再構成します
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 依存関係マニフェストを検査し、標準ライブラリの固定、不要なバックポート、バージョン未固定、重複制約、取り下げ済みリリースを検出します
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Claude Fable 5.1 をアドバイザー、GPT-6 Astra をオーケストレーター、Gemini 3.8 Flash をワーカーとしたメタループ
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 音声の独り言を読みやすい要約に整理し、モデルの推測部分を切り分けつつ方針転換も明示します
*   [🧾 Notary](agent_skills/notary/) - Agent が報告する数値ごとに検証可能なレシートを提示し、古い数値や創作された数値がサマリーに混入しないようにします
*   [📨 Shift Brief](agent_skills/shift-brief/) - サブタスクを、相手の Agent が単独で着手できるバンドルとして研究室の仲間に引き渡します。送信前にファイルの欠落や秘密情報の漏洩をチェックします
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini と ADK を使って Agent Skills を自動最適化します
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - アラビア語テキストに潜むエンコーディング・句読点・数字の問題（PDF 表示形、ペルシア語の紛らわしい文字、タトウィール、双方向制御文字）を検出し、安全な機械的修正のみを適用します

### 🔌 コーディングエージェント向けプラグイン

*Antigravity、Claude Code、Codex、Cursor 向けに MCP サーバー、Agent Skills、CLI をまとめたフル機能プラグイン。*

*   [🎬 Open Capture](plugins/open-capture/) - コーディングエージェントに UI の変更を録画させ、プライバシー保護のマスキング付きで鮮明なデモ動画や Before/After 比較に編集し、PR 用に仕上げるプラグイン

### 🛠️ スタンドアロンアプリ＆ツール

*日常のワークフロー向けスタンドアロン Web アプリ、クリエイティブツール、ブラウザ拡張機能、エージェントプレイブック。*

*   [✏️ ExcaliFlow - ライブアニメーションフロー付き手描き図＆MCP App](advanced_llm_apps/excaliflow/) - システム構成図や AI エージェントワークフローをスタンドアロンスタジオまたは MCP Apps 対応クライアント向けの対話型 MCP App として作成
*   [🪡 Needle - 新しい検索体験](advanced_llm_apps/needle/) - TypeSafe Jev 搭載の Chrome 拡張機能で、意味に基づいて Web ページを検索し、最も根拠の強い一文をハイライト表示
*   [🌀 Ripple - 1 か所変えたら、他に必要な変更も発見](advanced_llm_apps/ripple/) - TypeSafe Jev と Gemini を使い、Google ドキュメント編集時に関連する不整合と修正案を検出
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - コーディングエージェントに 1 ファイルを渡すだけで、広告だらけのスマート TV ホーム画面を自分の写真に置き換えます

### 🌱 スターター AI エージェント

*API キーだけで動く単一ファイルのエージェント — 最初のステップに最適です。*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - あらゆるブログ URL をナレーション付きポッドキャストエピソードに変換
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 失恋後の落ち込みに寄り添って立ち直りを支援するエージェントチーム
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - CSV や Excel ファイルに自然な言葉で質問可能
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Gemini による X 線やスキャン画像の診断解析
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 画像 API ではなく実際のブラウザを操作してミームを生成
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - プロンプトを入力するだけで MP3 トラックを出力
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - 日ごとのパーソナライズされた旅行プランを作成
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - ウォレットを備え、必要なデータを呼び出しごとに支払うエージェント（API キー不要）
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 動画解析と Web 検索を 1 つのエージェントで実行
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 複数の LLM が回答し、1 つのエージェントが最良の回答を統合
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Grok によるリアルタイム株式分析
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - OpenAI Agents SDK を用いたマルチエージェント調査
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 抽出したい内容を記述するだけでエージェントがスクレイピング

### 🚀 高度な AI エージェント

*ツール、メモリ、マルチステップ推論を備えた本番志向のエージェント。*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 部屋の写真を入力すると、改装プランとフォトリアルなレンダリング画像を出力
*   [🧠 DevPulse AI - マルチエージェント・シグナルインテリジェンス](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 技術シグナルを収集・スコアリングし、日次インテリジェンスダイジェストを作成
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - OpenAI Agents SDK と Firecrawl による包括的な Web リサーチ
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Gemini 3 を用いたマルチエージェントのスタートアップ投資分析
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - ステートフルな対話と自動生成インフォグラフィックによる多段階リサーチ
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - ライブ Web 調査に基づく市場分析と戦略提案
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1 の推論と Claude を組み合わせたアーキテクチャレビュー
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 個別の予算・負債・貯蓄分析
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 1 行の映画コンセプトから脚本ドラフトとキャスティング案を作成
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance データに基づく銘柄比較レポート
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube の決算説明会を再生同期型のアナリストワークスペースに変換
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 目標に合わせた食事とトレーニング計画を作成
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 競合製品ローンチの Go-to-Market インテリジェンス
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 公開記録を照合し、不整合のある施設を検出
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - あらゆるテーマの記事を調査・執筆・編集
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - メンタルヘルス支援計画を作成する協調エージェントチーム
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 会議前に背景情報、業界動向、戦略ブリーフを準備
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX を用いて自身のワークフローを書き換えるエージェント
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 競合対策のセールスバトルカードをリアルタイム生成
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 信頼できる情報源をキュレーションして要約とポッドキャストを生成
*   [🌐 Openwork - オープンブラウザ自動化エージェント](https://github.com/accomplish-ai/coworker) <sub>↗ 外部</sub> - 実際のブラウザを操作するオープンソースエージェント
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 全エージェントを検証し、全アクションをハッシュ連鎖監査ログに記録

### 🛰️ 常駐型エージェント（Always-on）

*スケジュールやイベントでバックグラウンド実行され、変化する状況を監視して注目すべき事項を判断し、更新情報・成果物・アクションを能動的に届けます。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 定期実行で重要度順の日次ブリーフを Slack またはメールに配信するスカウト
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 依存パッケージのリリースを監視し、破壊的変更、非推奨化、セキュリティ、メジャーバージョン更新を通知

### 🤝 マルチエージェントチーム

*複数のエージェントが協調し、領域横断の複雑なタスクを遂行します。*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 競合の公式サイトから構造化された競合分析を作成
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - わずか 20 行の Python で構築する金融アナリストチーム
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - デザイン専門エージェント群による本格的なゲーム企画
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - AG2 上に構築されたルーティングとフォールバック付きエージェント連携
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 調査、契約分析、戦略立案を担う法務エージェントチーム
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 履歴書スクリーニングから面接日程調整までを一貫処理
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 物件検索、市場分析、おすすめ提案
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - ソフトウェアプロジェクトの要件定義と計画を行うデジタルエージェンシー
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 完全な学習ロードマップを構築する講師エージェントチーム
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - プログラミング問題の写真を撮るだけで、サンドボックス検証済みの解答を取得
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Gemini 搭載の専門家パネルによるデザイン批評
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - ランディングページのフィードバックと改善版の自動生成
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - チームで作り上げる完全な旅行日程
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 3 社のモデルが同じ diff をブラインドレビューし、匿名で議論
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Gemini 上の Google ADK チームが、OpenBot で毎週リポジトリの新しい PR をクローンしてテスト

### 🗣️ 音声 AI エージェント

*リアルタイム音声 API を使った音声入力・音声出力エージェント。*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 現在地、興味、ペースに合わせたセルフガイド音声ツアー
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 自社ドキュメントに基づく音声カスタマーサポート
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Gemini 3.8 Live による音声での請求受付。現場ノートを作成し、Web カメラで損傷を確認し、事故状況を図解
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - PDF に質問して音声で回答を取得
*   [🎙️ オープンソース音声ディクテーションエージェント（Wispr Flow クローン）](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 外部</sub> - 話した内容をそのまま入力するオープンソース音声入力

### 🖼️ Generative UI とエージェントフロントエンド

*テキストだけでなく、フォーム、カード、グラフ、編集可能な計画など対話型 UI コンポーネントを描画するエージェント。*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - チャット駆動でエージェントと共同操作できるカンバンボード
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 予算・貯蓄・負債プランを対話型カードとして描画
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - チャットでダッシュボードを指示すると、ライブキャンバス上にグラフを自動構築
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - MCP アプリを説明するだけで、サンドボックス内のライブインスタンスを生成
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - フライト検索を含む本格的な対話型 UI を描画する MCP アプリ集
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - チャットで本番品質の shadcn コンポーネントを生成
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - すべてのツール呼び出しがライブワークスペースカードとして表示されるリサーチ

### 🎮 自律ゲームプレイエージェント

*推論・戦略・アクションまでゲームをエンドツーエンドでプレイするエージェント。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 が PyGame コードを書き、ブラウザエージェントがライブ実行
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 検証済みの指し手で対戦する白エージェント対黒エージェント
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 異なる 2 つの LLM が 1 手ずつ対決

### ♾️ MCP AI エージェント

*Model Context Protocol を介して外部ツールやデータと連携するエージェント。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - MCP 経由で自然な言葉から実際のブラウザを操作
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - 任意のリポジトリを自然な言葉で探索・分析
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - ターミナルから Notion ページと対話
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Airbnb と Google Maps の最新データに基づく旅行プラン作成
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 各自専用の MCP サーバーに接続された専門エージェント群
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI Function Calling をリモート MCP サーバーへ直接接続
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - MCP 経由でライブラリドキュメントと GitHub リポジトリからアップグレードの影響を確認
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - MCP Apps 対応クライアント（Claude、ChatGPT、Antigravity、VS Code など）内で直接描画される手描きアニメーション構成図

### 📀 RAG（検索拡張生成）

*シンプルなチェーンからエージェント型・マルチソース型までの検索パイプライン。*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - EmbeddingGemma と Llama 3.2 による完全ローカルのエージェント型 RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 検索時のエージェントの段階的推論を可視化
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - LangGraph で構築したブログ記事向けエージェント検索
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o が PDF から回答し、必要に応じて Web 検索へフォールバック
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - マネージド RAG：データストアから根拠付きチャットまで数分で構築
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 検索結果を自己評価し、回答前に再検索を行う RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 正確な引用付きの検証済み回答、根拠が弱い場合は回答拒否
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - ローカル DeepSeek による手元ドキュメント推論
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Gemini Flash Thinking によるクエリ書き換えと Web フォールバック
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - キーワード検索とベクトル検索を組み合わせて Claude へ供給
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - 完全オフラインで任意の Web ページとチャット
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - すべてをローカルマシン上で実行するハイブリッド検索
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - テキスト、PDF、画像、音声、動画に対して引用付きで回答
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 と Qdrant を使用、API キー不要
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 50 行未満で構築する本番向け RAG サービス
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - Web 検索フォールバック付き Command R7B 検索
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 製薬研究に適用した最小構成の検索パイプライン
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 各質問を適切なデータベースへ自動ルーティング
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Embed-4 を使って画像や PDF ページに質問
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - PDF のセルから LLM の回答を再計算し、年号の誤った引用や根拠のない入力を検出
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - RAG パイプラインが誤る原因を体系的に診断
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 検証可能な出典付きのマルチホップ回答

### 💾 メモリ付き LLM アプリ

*セッションをまたいで会話やユーザー状態を記憶するエージェントとチャットボット。*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 研究関心分野を記憶する論文検索エージェント
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 好みを記憶する旅行アシスタント
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Llama 3 によるセッション永続チャット
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 会話をまたいで文脈を保持するチャットボット
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - ユーザーごとの個人メモリを備えた完全ローカル構成
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 異なるモデル間で 1 つの会話メモリを共有

### 💬 Chat with X

*あらゆるデータソースをチャットインターフェースに変換します。*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 30 行の RAG で任意のリポジトリに質問
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 受信トレイに質問可能
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - 30 行の Python で作る定番アプリ
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - GPT-4o と対話しながら arXiv 論文を探索
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - 任意のニュースレターのアーカイブとチャット
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 字幕・文字起こしを使って動画に質問

### 🎯 LLM 最適化ツール

*品質を落とさずにトークン使用量、コンテキストサイズ、API コストを削減します。*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 形式を使って LLM API コストを 30〜60% 削減
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API コストを 50〜90% 削減

### 🔧 LLM ファインチューニング

*オープンソースモデル向けのエンドツーエンドなファインチューニングレシピ。*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - Unsloth による 4-bit LoRA、コンパクトで読みやすい実装
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Colab で無料、30 行でファインチューニング

### 🧑‍🏫 AI エージェントフレームワーク集中講座

*主要エージェントフレームワークの詳細チュートリアル。*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - スターターエージェント、構造化出力、ツール（組み込み、関数、サードパーティ、MCP）、メモリ、コールバック、プラグイン、マルチエージェントパターン。モデル非依存。
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - スターターエージェント、Function Calling、構造化出力、ツール、メモリ、評価、ハンドオフ、スウォームオーケストレーション、ルーティングロジック。

---

<div align="center">

⭐ **[リポジトリにスターを付ける](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** と、新しいテンプレート追加時に通知を受け取れます。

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

<sub>Apache-2.0 · <a href="LICENSE">LICENSE</a> を参照 · フォークして、公開して、販売できます。</sub>

</div>
