<p align="center">
  <a href="http://tunahancosgun.dev">
    <img src="docs/banner/unwind_black.png" width="900px" alt="Awesome LLM Apps">
  </a>
</p>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=zh">中文</a>
</p>

<hr/>

<div align="center">

# 🌟 Awesome LLM Apps

<p><strong>そのまま動かせる 100 以上の AI Agent & RAG アプリ — クローンして、カスタマイズして、すぐ公開。</strong><br/>
AI Agents · マルチエージェントチーム · MCP Agents · RAG · 音声 Agent · Agent Skills · ファインチューニング</p>

<p>
<strong>無料のステップバイステップチュートリアルは <a href="https://tunahancosgun.dev">Tunasoft Yazılım</a> で公開中</strong><br/>
<strong>Claude · Gemini · OpenAI · xAI · Qwen · Llama に対応</strong>
</p>

<p>
<a href="https://github.com/tunacosgun/awesome-llm-apps/stargazers"><img src="https://img.shields.io/github/stars/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=FFD700" alt="Stars"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/network/members"><img src="https://img.shields.io/github/forks/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=4FC3F7" alt="Forks"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors"><img src="https://img.shields.io/github/contributors/tunacosgun/awesome-llm-apps?style=for-the-badge&color=22C55E" alt="Contributors"></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/tunacosgun/awesome-llm-apps?style=for-the-badge&color=8B5CF6" alt="License"></a>
<img src="https://img.shields.io/github/last-commit/tunacosgun/awesome-llm-apps?style=for-the-badge&color=F97316" alt="Last Commit">
</p>

<p>
<a href="#-quick-start"><kbd> &nbsp; 🚀 クイックスタート &nbsp; </kbd></a>
<a href="#-featured-ai-projects"><kbd> &nbsp; 📂 テンプレートを見る &nbsp; </kbd></a>
<a href="https://tunahancosgun.dev"><kbd> &nbsp; 📚 ステップバイステップチュートリアル &nbsp; </kbd></a>
</p>

<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Featured on Trendshift">
</a>

</div>

---

## 💡 このリポジトリについて

新しい LLM プロジェクトを始めるたびに、同じ RAG パイプラインやエージェントループ、MCP 連携をゼロから作り直す必要はありません。

**Awesome LLM Apps は、すぐに動かせるテンプレート集です**。フォークしてカスタマイズし、そのまま本番の LLM アプリとしてリリースできるスターターコードを揃えています。ここにあるテンプレートはすべて他所から集めたものではなく、完全なソースコードを含む自己完結型の実装です。

- 🛠️ **キュレーションではなく手作業で構築** - すべてのテンプレートがオリジナル実装で、公開前にエンドツーエンドで動作確認済みです。
- 🧪 **3 コマンドで起動** - 壊れた `requirements.txt` も、「あとは自分で考えて」式の不完全なスキャフォールドもありません。
- 🧠 **最新の AI スタックを網羅** - AI Agents、マルチエージェントチーム、MCP Agents、音声 AI Agent、RAG、Agent Skills、ファインチューニング。
- 🌐 **プロバイダー非依存** - 設定を変更するだけで Claude、Gemini、GPT、Llama、Qwen、xAI などを切り替えられます。
- 📚 **ステップバイステップの解説** - 注目のテンプレートには [Tunasoft Yazılım](https://tunahancosgun.dev) 上で無料ガイドを用意しています。
- 💸 **Apache-2.0** - フォークも公開も商用利用も自由。ペイウォール、登録、テレメトリは一切ありません。

> ⭐ **時間の節約になったら、[リポジトリにスターを付けてください](https://github.com/tunacosgun/awesome-llm-apps/stargazers) — 次の開発者がこのプロジェクトを見つけるきっかけになります。**

## 🚀 クイックスタート

**30 秒**で最初のエージェントを動かしてみましょう：

```bash
git clone https://github.com/tunacosgun/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```


## 🔥 今月の注目テンプレート

| テンプレート | 概要 | スタック |
|---|---|---|
| [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) | 開発チーム向けのマルチエージェント・シグナルインテリジェンス | Multi-agent |
| [🏠 住宅リノベーション Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) | 写真 → Nano Banana Pro による AI リデザイン | Vision + Multi-agent |
| [♾️ 自己改善型 Agent Skills](awesome_agent_skills/self-improving-agent-skills/) | Gemini と ADK を使って Agent Skills を自動最適化 | Agent Skills + ADK |

> 📬 [Tunasoft Yazılım で購読](https://tunahancosgun.dev)すると、新作テンプレートとチュートリアルがメールで届きます。

## 📑 目次

<details open>
<summary><strong>13 カテゴリー · クリックして展開</strong></summary>

- [🌱 スターター AI Agent](#-starter-ai-agents)
- [🚀 アドバンスト AI Agent](#-advanced-ai-agents)
- [🎮 自律ゲームプレイ Agent](#-autonomous-game-playing-agents)
- [🤝 マルチエージェントチーム](#-multi-agent-teams)
- [🗣️ 音声 AI Agent](#️-voice-ai-agents)
- [♾️ MCP AI Agent](#-mcp-ai-agents)
- [📀 RAG チュートリアル](#-rag-retrieval-augmented-generation)
- [🧩 Awesome Agent Skills](#-awesome-agent-skills)
- [💾 メモリ付き LLM アプリチュートリアル](#-llm-apps-with-memory-tutorials)
- [💬 Chat with X チュートリアル](#-chat-with-x-tutorials)
- [🎯 LLM 最適化ツール](#-llm-optimization-tools)
- [🔧 LLM ファインチューニングチュートリアル](#-llm-fine-tuning-tutorials)
- [🧑‍🏫 AI Agent フレームワーク集中講座](#-ai-agent-framework-crash-course)

</details>

## 📂 注目の AI プロジェクト

### 🌱 スターター AI Agent
*API キーだけで動く単一ファイルのエージェント — 最初のステップに最適です。*

*   [🎙️ AI ブログ・トゥ・ポッドキャスト Agent](starter_ai_agents/ai_blog_to_podcast_agent/)
*   [❤️‍🩹 AI 失恋リカバリー Agent](starter_ai_agents/ai_breakup_recovery_agent/)
*   [📊 AI データ分析 Agent](starter_ai_agents/ai_data_analysis_agent/)
*   [🩻 AI 医療画像分析 Agent](starter_ai_agents/ai_medical_imaging_agent/)
*   [😂 AI ミーム生成 Agent（ブラウザ）](starter_ai_agents/ai_meme_generator_agent_browseruse/)
*   [🎵 AI 音楽生成 Agent](starter_ai_agents/ai_music_generator_agent/)
*   [🛫 AI 旅行プランナー Agent（ローカル & クラウド）](starter_ai_agents/ai_travel_agent/)
*   [✨ Gemini マルチモーダル Agent](starter_ai_agents/gemini_multimodal_agent_demo/)
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/)
*   [📊 xAI ファイナンス Agent](starter_ai_agents/xai_finance_agent/)
*   [🔍 OpenAI リサーチ Agent](starter_ai_agents/openai_research_agent/)
*   [🕸️ Web スクレイピング AI Agent（ローカル & クラウド SDK）](starter_ai_agents/web_scraping_ai_agent/)

### 🚀 アドバンスト AI Agent
*ツール、メモリ、多段階推論を備えた本番向けエージェント。*

*   [🏚️ 🍌 Nano Banana Pro 対応 AI 住宅リノベーション Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent)
*   [🧠 DevPulse AI - マルチエージェント・シグナルインテリジェンス](advanced_ai_agents/multi_agent_apps/devpulse_ai/)
*   [🔍 AI ディープリサーチ Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/)
*   [📊 AI VC デューデリジェンス Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team)
*   [🔬 AI リサーチプランナー & エグゼキューター（Google Interactions API）](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api)
*   [🤝 AI コンサルタント Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent)
*   [🏗️ AI システムアーキテクト Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/)
*   [💰 AI ファイナンシャルコーチ Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/)
*   [🎬 AI 映画制作 Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/)
*   [📈 AI 投資 Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/)
*   [🏋️‍♂️ AI ヘルス & フィットネス Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/)
*   [🚀 AI プロダクトローンチ・インテリジェンス Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent)
*   [🔍 AI 不正調査 Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/)
*   [🗞️ AI ジャーナリスト Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/)
*   [🧠 AI メンタルウェルビーイング Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/)
*   [📑 AI ミーティング Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/)
*   [🧬 AI 自己進化型 Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/)
*   [👨🏻‍💼 AI セールスインテリジェンス Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team)
*   [🎧 AI SNS ニュース & ポッドキャスト Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/)
*   [🌐 Openwork - オープンブラウザ自動化 Agent](https://github.com/accomplish-ai/openwork) <sub>↗ 外部</sub>
*   [🛡️ 信頼ゲート付きマルチエージェント・リサーチチーム](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/)

### 🎮 自律ゲームプレイ Agent
*推論・戦略・アクションまでゲームをエンドツーエンドでプレイするエージェント。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/)
*   [♜ AI チェス Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/)
*   [🎲 AI 三目並べ Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/)

### 🤝 マルチエージェントチーム
*複数のエージェントが協調して複雑な領域横断タスクを遂行します。*

*   [🧲 AI 競合インテリジェンス Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/)
*   [💲 AI ファイナンス Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/)
*   [🎨 AI ゲームデザイン Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/)
*   [🧭 AG2 アダプティブリサーチチーム](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/)
*   [👨‍⚖️ AI リーガル Agent チーム（クラウド & ローカル）](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/)
*   [💼 AI 採用 Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/)
*   [🏠 AI 不動産 Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team)
*   [👨‍💼 AI サービスエージェンシー（CrewAI）](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/)
*   [👨‍🏫 AI ティーチング Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/)
*   [💻 マルチモーダル・コーディング Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/)
*   [✨ マルチモーダル・デザイン Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/)
*   [🎨 🍌 Nano Banana 搭載マルチモーダル UI/UX フィードバック Agent チーム](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/)
*   [🌏 AI 旅行プランナー Agent チーム](/advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/)

### 🗣️ 音声 AI Agent
*リアルタイム音声 API を用いた音声入力・音声出力エージェント。*

*   [🗣️ AI 音声ガイド Agent](voice_ai_agents/ai_audio_tour_agent/)
*   [📞 カスタマーサポート音声 Agent](voice_ai_agents/customer_support_voice_agent/)
*   [🔊 音声 RAG Agent（OpenAI SDK）](voice_ai_agents/voice_rag_openaisdk/)
*   [🎙️ オープンソース音声ディクテーション Agent（Wispr Flow クローン）](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 外部</sub>

### ♾️ MCP AI Agent
*Model Context Protocol 経由で外部ツールやデータと連携するエージェント。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/)
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/)
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent)
*   [🌍 AI 旅行プランナー MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team)
*   [🔀 マルチ MCP Agent ルーター](mcp_ai_agents/multi_mcp_agent_router/)

### 📀 RAG（検索拡張生成）
*シンプルなチェーンからエージェント型・マルチソース型までの検索パイプライン。*

*   [🔥 Embedding Gemma を用いた Agentic RAG](rag_tutorials/agentic_rag_embedding_gemma)
*   [🧐 推論付き Agentic RAG](rag_tutorials/agentic_rag_with_reasoning/)
*   [📰 AI ブログ検索（RAG）](rag_tutorials/ai_blog_search/)
*   [🔍 自律型 RAG（Autonomous RAG）](rag_tutorials/autonomous_rag/)
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/)
*   [🔄 補正型 RAG（CRAG）](rag_tutorials/corrective_rag/)
*   [🐋 Deepseek ローカル RAG Agent](rag_tutorials/deepseek_local_rag_agent/)
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/)
*   [👀 ハイブリッド検索 RAG（クラウド）](rag_tutorials/hybrid_search_rag/)
*   [🔄 Llama 3.1 ローカル RAG](rag_tutorials/llama3.1_local_rag/)
*   [🖥️ ローカルハイブリッド検索 RAG](rag_tutorials/local_hybrid_search_rag/)
*   [🦙 ローカル RAG Agent](rag_tutorials/local_rag_agent/)
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/)
*   [✨ Cohere を使った RAG Agent](rag_tutorials/rag_agent_cohere/)
*   [⛓️ 基本的な RAG チェーン](rag_tutorials/rag_chain/)
*   [📠 データベースルーティング付き RAG](rag_tutorials/rag_database_routing/)
*   [🖼️ ビジョン RAG（Vision RAG）](rag_tutorials/vision_rag/)
*   [🩺 RAG 障害診断クリニック](rag_tutorials/rag_failure_diagnostics_clinic/)
*   [🕸️ 引用付きナレッジグラフ RAG](rag_tutorials/knowledge_graph_rag_citations/)

### 🧩 Awesome Agent Skills
*任意の AI Agent や LLM ワークフローに組み込める即戦力スキルファイル集。*

*   [♾️ 自己改善型 Agent Skills](awesome_agent_skills/self-improving-agent-skills/) - Gemini と ADK を使って Agent Skills を自動最適化

<details>
<summary><strong>📋 全 19 スキル一覧を見る</strong></summary>

| スキル | 説明 |
|---|---|
| [🎓 アカデミックリサーチャー](awesome_agent_skills/academic-researcher/) | 文献レビュー、論文分析、引用管理 |
| [🔍 コードレビュアー](awesome_agent_skills/code-reviewer/) | ベストプラクティスに沿った自動コードレビュー |
| [✍️ コンテンツクリエイター](awesome_agent_skills/content-creator/) | ブログ記事、SNS 投稿、マーケティングコピー |
| [📊 データアナリスト](awesome_agent_skills/data-analyst/) | データ探索、統計分析、インサイト抽出 |
| [🐛 デバッガー](awesome_agent_skills/debugger/) | 体系的なバグ調査と根本原因分析 |
| [🤔 意思決定ヘルパー](awesome_agent_skills/decision-helper/) | 構造化された意思決定フレームワークとトレードオフ分析 |
| [🔬 ディープリサーチ](awesome_agent_skills/deep-research/) | マルチソース調査と統合レポート作成 |
| [📝 エディター](awesome_agent_skills/editor/) | 校正、文体統一、明瞭さの改善 |
| [📧 メールドラフター](awesome_agent_skills/email-drafter/) | プロフェッショナルなメール作成 |
| [✅ ファクトチェッカー](awesome_agent_skills/fact-checker/) | 主張の検証と出典確認 |
| [💻 フルスタック開発者](awesome_agent_skills/fullstack-developer/) | エンドツーエンドの Web アプリ開発 |
| [📋 ミーティングノート](awesome_agent_skills/meeting-notes/) | 議事録要約、アクションアイテム、フォローアップ |
| [📅 プロジェクトプランナー](awesome_agent_skills/project-planner/) | ロードマップ、マイルストーン、リソース計画 |
| [🐍 Python エキスパート](awesome_agent_skills/python-expert/) | Pythonic な実装、パッケージング、パフォーマンス改善 |
| [🏃 スプリントプランナー](awesome_agent_skills/sprint-planner/) | アジャイルスプリント計画とバックログ整理 |
| [🧭 戦略アドバイザー](awesome_agent_skills/strategy-advisor/) | ビジネス戦略と競合分析 |
| [📖 テクニカルライター](awesome_agent_skills/technical-writer/) | ドキュメント、API リファレンス、ガイド作成 |
| [🎨 UX デザイナー](awesome_agent_skills/ux-designer/) | UI/UX デザインフィードバックとワイヤーフレーム |
| [📈 可視化エキスパート](awesome_agent_skills/visualization-expert/) | チャート、ダッシュボード、データストーリーテリング |

</details>

### 💾 メモリ付き LLM アプリチュートリアル
*セッションをまたいで会話やユーザー状態を記憶するエージェントとチャットボット。*

*   [💾 メモリ付き AI ArXiv Agent](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/)
*   [🛩️ メモリ付き AI 旅行プランナー Agent](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/)
*   [💬 Llama3 ステートフルチャット](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/)
*   [📝 パーソナライズドメモリ付き LLM アプリ](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/)
*   [🗄️ メモリ付きローカル ChatGPT クローン](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/)
*   [🧠 共有メモリを備えたマルチ LLM アプリケーション](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/)

### 💬 Chat with X チュートリアル
*あらゆるデータソースをチャットインターフェースに変換します。*

*   [💬 GitHub とチャット（GPT & Llama3）](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/)
*   [📨 Gmail とチャット](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/)
*   [📄 PDF とチャット（GPT & Llama3）](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/)
*   [📚 研究論文（ArXiv）とチャット（GPT & Llama3）](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/)
*   [📝 Substack とチャット](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/)
*   [📽️ YouTube 動画とチャット](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/)

### 🎯 LLM 最適化ツール
*品質を落とさずにトークン使用量、コンテキストサイズ、API コストを削減します。*

*   [🎯 Toonify トークン最適化](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 形式で LLM API コストを 30〜60% 削減
*   [🧠 Headroom コンテキスト最適化](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API コストを 50〜90% 削減

### 🔧 LLM ファインチューニングチュートリアル
*オープンソースモデル向けのエンドツーエンドのファインチューニングレシピ。*

* [Gemma 3 ファインチューニング](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/)
* [Llama 3.2 ファインチューニング](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/)

### 🧑‍🏫 AI Agent フレームワーク集中講座
*主要エージェントフレームワークの実践的チュートリアル。*

[Google ADK 集中講座](ai_agent_framework_crash_course/google_adk_crash_course/)
  - スターターエージェント；モデル非依存（OpenAI、Claude）
  - 構造化出力（Pydantic）
  - ツール：組み込みツール、関数ツール、サードパーティツール、MCP ツール
  - メモリ、コールバック、プラグイン
  - シンプルなマルチエージェント；マルチエージェントパターン

[OpenAI Agents SDK 集中講座](ai_agent_framework_crash_course/openai_sdk_crash_course/)
  - スターターエージェント；関数呼び出し；構造化出力
  - ツール：組み込みツール、関数ツール、サードパーティ連携
  - メモリ、コールバック、評価
  - マルチエージェントパターン；エージェントハンドオフ
  - Swarm オーケストレーション；ルーティングロジック


## 🙏 開発・運営

<p><strong>Tunahan Coşgun</strong> と <strong>Duygu Durmuş</strong> が作成・メンテナンス — Tunasoft Yazılım</p>

<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tunacosgun/awesome-llm-apps&max=40&columns=10&anon=0" alt="主なコントリビューター" />
</a>

## ⭐ Star 履歴

[![Star History Chart](https://api.star-history.com/svg?repos=tunacosgun/awesome-llm-apps&type=Date)](https://star-history.com/#tunacosgun/awesome-llm-apps&Date)

> 🌟 **最新リリースを見逃さないために — [リポジトリにスターを付けて](https://github.com/tunacosgun/awesome-llm-apps)新テンプレートの公開通知を受け取りましょう。**

## 📜 ライセンス

Apache-2.0。詳細は [LICENSE](LICENSE) をご覧ください。フォーク・公開・商用利用が可能です。


## コントリビューター

- Tunahan Coşgun — <info@tunahancosgun.dev>
- Duygu Durmuş — <duygudurmus12@gmail.com>
