<div align="center">

# Rivulet LLM Studio

**Docker 化された LLM エージェントギャラリーと、あらゆるプロジェクトをワンクリックで開けるダッシュボード。**

Azure OpenAI、Claude、Gemini、GPT、ローカルモデルに対応しています。

**[クイックスタート](#-run-one-now)** · **[すべてのテンプレートを見る](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard：放置された個人プロジェクトを検死するエージェント"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team：音声での保険金請求をリアルタイム処理"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent：公開記録を徹底的に照合・検証"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills：評価に基づいて自らを書き換えるスキル"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent：写真を入れるだけでフォトリアルな改装案を出力"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent：就寝中に Hacker News を収集"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 今すぐ実行する

Studio ダッシュボード（全プロジェクト、Docker）：

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

http://localhost:8080 を開きます。プロジェクトを選択して **Open app** をクリックしてください。Rivulet Claims は http://localhost:4177 で常時稼働しています。

または、Docker なしで単体の Streamlit エージェントを実行します：

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 すべてのテンプレートを見る

### 🧩 Agent Skills

*コーディングエージェントに新しい能力を追加します。コマンド 1 つでインストールし、自然言語で利用可能。すべてのスキルは実装コードを含み、セキュリティおよび評価の CI ゲートを通過しています。Claude Code、Codex、Cursor その他のコーディングエージェントで動作します。[すべてのスキルを見る →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 放置した個人プロジェクトをすべて見つけ出し、それぞれが止まった理由を分析して、再開する価値のある 1 つを完成へ導きます
*   [👁️ First Reader](agent_skills/first-reader/) - 実際の読者が下書きを読む過程をシミュレートし、一語も書き換えることなく、興味を失う箇所・離脱箇所・読後に記憶に残る内容を報告します
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff が当初の意図を超えて肥大化していないかを確認し、残すべきもの・分割すべきもの・説明すべきものを提案します
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 導入コミット、その後の編集、同時変更、意図の手がかりから、ファイルやコード領域が存在する理由を再構成します
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 依存関係マニフェストをチェックし、標準ライブラリのピン留め、不要なバックポート、バージョン未固定、重複制約、撤回済みリリースを検出します
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - アドバイザーに Claude Fable 5.1、オーケストレーターに GPT-6 Astra、ワーカーに Gemini 3.8 Flash を用いるメタ・ループ
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini と ADK を使ってエージェントスキルを自動最適化します

### 🌱 スターター AI エージェント

*API キー 1 つで動く単一ファイルのエージェント。入門に最適です。*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - あらゆるブログ URL をナレーション付きポッドキャストエピソードに変換します
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 失恋後の落ち込みに寄り添って対話するエージェントチーム
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - CSV や Excel ファイルについて自然言語で質問できます
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Gemini による X 線画像やスキャン画像の診断支援分析
*   [😂 AI Meme Generator Agent (ブラウザ)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 画像 API ではなく実際のブラウザを操作してミームを作成します
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - プロンプトを入力するだけで MP3 トラックを出力します
*   [🛫 AI Travel Agent (ローカル & クラウド)](starter_ai_agents/ai_travel_agent/) - パーソナライズされた日別の旅行プランを作成します
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - API キー不要で、必要なデータに対してウォレットから呼び出しごとに支払うエージェント
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 動画解析と Web 検索を 1 つのエージェントに統合
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 複数の LLM が回答し、1 つが最適な応答を集約します
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Grok によるリアルタイム株式分析
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - OpenAI Agents SDK を使ったマルチエージェント・トピック調査
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 抽出したい内容を説明するだけでエージェントがスクレイピングします

### 🚀 アドバンスド AI エージェント

*ツール、メモリ、マルチステップ推論を備えた本番志向のエージェント。*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 部屋の写真を入力すると、リノベーション計画とフォトリアルな完成イメージを出力します
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 技術シグナルを集約・スコアリングし、日々のインテリジェンスダイジェストを作成します
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - OpenAI Agents SDK と Firecrawl による包括的な Web リサーチ
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Gemini 3 によるマルチエージェント・スタートアップ投資分析
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - ステートフルな会話と自動生成インフォグラフィックを備えた多段階リサーチ
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - ライブ Web 調査に基づく市場分析と戦略提案
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1 の推論と Claude を組み合わせたアーキテクチャレビュー
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 予算・債務・貯蓄のパーソナライズ分析
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 1 行の映画コンセプトから脚本ドラフトとキャスティング案を作成します
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance データに基づく株式比較レポート
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube の決算説明会を再生同期型のアナリストワークスペースに変換します
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 目標に合わせた食事・ワークアウトプランを作成します
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 競合製品ローンチに関する Go-to-Market インテリジェンス
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 公開記録を相互照合し、不自然な点のある施設を抽出します
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - あらゆるテーマの記事を調査・執筆・編集します
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - メンタルヘルス支援計画を作成する協調型エージェントチーム
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 会議前に背景情報、業界インサイト、戦略ブリーフを用意します
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX で自身のワークフローを書き換えるエージェント
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 競合比較のセールスバトルカードをリアルタイム生成します
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 信頼できる情報源をキュレーションし、ブリーフと生成ポッドキャストにまとめます
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ 外部</sub> - 実際のブラウザを操作するオープンソースエージェント
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 全エージェントを検証し、全アクションをハッシュ連鎖監査証跡に記録します

### 🛰️ 常時稼働エージェント

*スケジュールやイベントでバックグラウンド実行され、変化するコンテキストを監視して対応が必要な事項を判断し、更新情報・成果物・アクションを能動的に届けます。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - ランキング付きの日次ブリーフを Slack またはメールへ定期配信するスカウト
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 依存関係のリリースを監視し、破壊的変更、非推奨、セキュリティ、メジャーバージョン更新を通知します

### 🤝 マルチエージェントチーム

*複数のエージェントが協調して、領域横断的で複雑なタスクを遂行します。*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 競合他社の Web サイトから構造化された競合分析を作成します
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Python 20 行で構築する金融アナリストチーム
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - デザイン専門エージェント群による完全なゲームコンセプト策定
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - AG2 上に構築されたルーティング・フォールバック付きエージェント連携
*   [👨‍⚖️ AI Legal Agent Team (クラウド & ローカル)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 法務専門チームによる調査、契約書分析、戦略立案
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 履歴書スクリーニングから面接調整までを一気通貫で自動化
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 物件検索、市場分析、おすすめ提案
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - ソフトウェアプロジェクトの要件定義と計画を行うデジタルエージェンシー
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 完全な学習ロードマップを構築するエージェント講師陣
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - コーディング問題の写真を撮るだけで、サンドボックス検証済みの解答を取得
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Gemini 搭載の専門家パネルによるデザイン講評
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - ランディングページのフィードバックと改善版の自動生成
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - チームで作り上げる完全な旅行日程表

### 🗣️ 音声 AI エージェント

*リアルタイム音声 API を活用した音声入力・音声出力エージェント。*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 現在地・興味・ペースに合わせたセルフガイド音声ツアー
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 自社ドキュメントに基づいた音声応答
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 音声で請求を受け付け、Rivulet 請求ファイルの作成、Web カメラでの損傷確認、状況スケッチを実施します
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - PDF に質問して音声で回答を受け取ります
*   [🎙️ OpenSource Voice Dictation Agent (Wispr Flow クローン)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 外部</sub> - 話した内容をそのまま入力するオープンソース音声ディクテーション

### 🖼️ ジェネレーティブ UI とエージェンティックフロントエンド

*テキストだけでなく、フォーム、カード、チャート、編集可能なプランなどのインタラクティブな UI コンポーネントを描画するエージェント。*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - エージェントと共同編集できるチャット駆動カンバンボード
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 予算・貯蓄・返済プランをインタラクティブなカードで表示
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - チャットでダッシュボードを指示すると、ライブキャンバス上にチャートが組み上がります
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - MCP アプリを説明するだけで、サンドボックス上のライブインスタンスを生成します
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - フライト検索を含む本格的なインタラクティブ UI を描画する MCP アプリ集
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - チャットを通じて本番対応の shadcn コンポーネントを生成します
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 各ツール呼び出しがライブワークスペースカードとして描画されるリサーチ体験

### 🎮 自律ゲームプレイエージェント

*推論・戦略・行動までエンドツーエンドでゲームをプレイするエージェント。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 が PyGame コードを書き、ブラウザエージェントがライブ実行します
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 合法手検証付きの白エージェント対黒エージェント対局
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 異なる 2 つの LLM が 1 手ずつ対戦します

### ♾️ MCP AI エージェント

*Model Context Protocol を介して外部ツールやデータに接続するエージェント。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - MCP 経由で自然言語により実際のブラウザを操作します
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - あらゆるリポジトリを自然言語で探索・分析します
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - ターミナルから Notion ページと対話します
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Airbnb と Google Maps のライブデータに基づく旅行プラン作成
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - それぞれ専用の MCP サーバーに接続された専門エージェント群
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI Function Calling をリモート MCP サーバーに直接接続します

### 📀 RAG（検索拡張生成）

*シンプルなチェーンからエージェンティック・マルチソースまで幅広い検索パイプライン。*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - EmbeddingGemma と Llama 3.2 による完全ローカルのエージェンティック RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 検索時のエージェントの段階的推論を可視化します
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - LangGraph で構築したブログ記事向けのエージェンティック検索
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o が PDF から回答し、必要に応じて Web 検索へフォールバックします
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - マネージド RAG：データストアから根拠付きチャットまで数分で構築
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 回答前に検索結果を自己評価し、再検索する RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 正確な引用付きの検証済み回答、または根拠が不十分な場合の回答拒否
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - 独自ドキュメントに対するローカル DeepSeek 推論
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Gemini Flash Thinking によるクエリ書き換えと Web フォールバック
*   [👀 Hybrid Search RAG (クラウド)](rag_tutorials/hybrid_search_rag/) - キーワード検索とベクトル検索を組み合わせて Claude に供給
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - あらゆる Web ページと完全オフラインで対話します
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - すべてをローカルマシン上で動かすハイブリッド検索
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - テキスト、PDF、画像、音声、動画に対して引用付きで回答します
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - API キー不要の Llama 3.2 と Qdrant 構成
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 50 行未満で構築する本番対応 RAG サービス
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - Web 検索フォールバック付き Command R7B リトリーバル
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 製薬研究に適用した最小構成の検索パイプライン
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 各質問を適切なデータベースへ自動ルーティングします
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Embed-4 を使って画像や PDF ページについて質問します
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - RAG パイプラインが誤答する原因を体系的に診断します
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 検証可能な出典表示を備えたマルチホップ回答

### 💾 メモリ付き LLM アプリ

*セッションをまたいで会話やユーザー状態を記憶するエージェントとチャットボット。*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 研究関心を記憶する論文検索エージェント
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 好みを記憶する旅行アシスタント
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Llama 3 によるセッション永続化チャット
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 会話をまたいで文脈を保持するチャットボット
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - ユーザーごとの個人メモリを備えた完全ローカル構成
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 異なるモデル間で 1 つの会話メモリを共有します

### 💬 Chat with X

*あらゆるデータソースをチャットインターフェースに変換します。*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 30 行の RAG で任意のリポジトリに質問可能
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 受信トレイに対して直接質問できます
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Python 30 行で実装する定番サンプル
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - GPT-4o で arXiv を対話的に探索します
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - あらゆるニュースレターのアーカイブと対話します
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 文字起こしを通じて動画に質問します

### 🎯 LLM 最適化ツール

*品質を損なわずにトークン消費量、コンテキストサイズ、API コストを削減します。*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 形式により LLM API コストを 30〜60% 削減します
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API コストを 50〜90% 削減します

### 🔧 LLM ファインチューニング

*オープンソースモデル向けのエンドツーエンド・ファインチューニングレシピ。*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - Unsloth による 4-bit LoRA、コンパクトで読みやすい構成
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Colab で無料、30 行でファインチューニング

### 🧑‍🏫 AI エージェントフレームワーク集中講座

*主要エージェントフレームワークの深掘りチュートリアル。*

*   [Google ADK 集中講座](ai_agent_framework_crash_course/google_adk_crash_course/) - スターターエージェント、構造化出力、ツール（組み込み・関数・サードパーティ・MCP）、メモリ、コールバック、プラグイン、マルチエージェントパターン。モデル非依存。
*   [OpenAI Agents SDK 集中講座](ai_agent_framework_crash_course/openai_sdk_crash_course/) - スターターエージェント、Function Calling、構造化出力、ツール、メモリ、評価、ハンドオフ、スウォームオーケストレーション、ルーティングロジック。

---

<div align="center">

⭐ **[リポジトリにスターを付ける](https://github.com/parag2884/rivulet-llm-studio/stargazers)** と、新しいテンプレートが追加された際に通知を受け取れます。

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=zh">中文</a>
</sub>

<sub>Apache-2.0 · <a href="LICENSE">LICENSE</a> を参照 · フォーク、公開、商用利用も自由です。</sub>

</div>
