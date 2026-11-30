
<p align="center">
  <img src="docs/banner/banner.svg" alt="Awesome AI Agents Banner" width="800">
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/ishandutta2007/">
    <img src="https://img.shields.io/badge/Connect%20on%20LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="https://x.com/ishandutta2007">
    <img src="https://img.shields.io/badge/Follow%20on%20𝕏-000000?style=for-the-badge&logo=x&logoColor=white" alt="X / Twitter">
  </a>
  <a href="https://github.com/ishandutta2007">
    <img alt="GitHub followers" src="https://img.shields.io/github/followers/ishandutta2007?label=Follow&style=for-the-badge&logo=github&logoColor=white" alt="Github"/>
  </a>
</p>

<p align="center">
  <!-- Translations -->
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=fr">Français</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/ishandutta2007/Awesome-AI-Agents?lang=zh">中文</a>
</p>

<hr/>

<div align="center">

# 🤖 Awesome AI Agents & LLM Apps
### 自律型エージェント、RAG、マルチエージェントシステムのための究極のオープンソースクックブック

<p><strong>100 以上の本番対応テンプレート — 数分でクローン、カスタマイズ、デプロイ可能。</strong><br/>
<em>モダン AI スタックを習得：AI エージェント • マルチエージェントチーム • MCP • RAG • 音声 AI • ファインチューニング</em></p>

[![Stars](https://img.shields.io/github/stars/ishandutta2007/Awesome-AI-Agents?style=for-the-badge&logo=github&color=FFD700)](https://github.com/ishandutta2007/Awesome-AI-Agents/stargazers)
[![Forks](https://img.shields.io/github/forks/ishandutta2007/Awesome-AI-Agents?style=for-the-badge&logo=github&color=4FC3F7)](https://github.com/ishandutta2007/Awesome-AI-Agents/network/members)
[![Contributors](https://img.shields.io/github/contributors/ishandutta2007/Awesome-AI-Agents?style=for-the-badge&color=22C55E)](https://github.com/ishandutta2007/Awesome-AI-Agents/graphs/contributors)
[![License](https://img.shields.io/github/license/ishandutta2007/Awesome-AI-Agents?style=for-the-badge&color=8B5CF6)](LICENSE)
![Last Commit](https://img.shields.io/github/last-commit/ishandutta2007/Awesome-AI-Agents?style=for-the-badge&color=F97316)

<p>
<a href="#-quick-start"><kbd> &nbsp; 🚀 はじめる &nbsp; </kbd></a>
<a href="#-featured-ai-projects"><kbd> &nbsp; 📂 テンプレートを探す &nbsp; </kbd></a>
<a href="https://www.theunwindai.com"><kbd> &nbsp; 📚 ステップバイステップチュートリアル &nbsp; </kbd></a>
</p>

<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Featured on Trendshift">
</a>

</div>

---

## 🌟 概要：なぜ Awesome LLM Apps なのか？

モダンな AI アプリケーションの構築に、車輪の再発明は必要ありません。**Awesome LLM Apps** は、**すぐに実行できる AI エージェントおよび RAG テンプレート**を厳選したコレクションです。自律型リサーチャー、マルチエージェント営業チーム、リアルタイム音声アシスタントのいずれを構築する場合でも、このリポジトリはより迅速に出荷するための基盤コードを提供します。

### 🎯 開発者にとっての主なメリット：
- 🛠️ **100% オリジナルのコードベース**：すべてのテンプレートは外部リンクの寄せ集めではなく、手作業で構築・テストされています。
- ⚡ **迅速なデプロイ**：ほとんどのアプリがわずか 3 つのコマンドで動作します。複雑な環境構築は不要です。
- 🏗️ **モダン AI スタック**：**Claude 3.5**、**Gemini 1.5 Pro**、**GPT-4o**、**Llama 3.2**、**Qwen 2.5** をネイティブサポート。
- 🔌 **プラグアンドプレイ MCP**：外部ツールへアクセスするための **Model Context Protocol** をシームレスに統合。
- 🎓 **ガイド付き学習**：注目プロジェクトごとに [Unwind AI](https://www.theunwindai.com) で詳細な解説を提供。
- 🔓 **完全オープンソース**：MIT ライセンス。制限なく構築、フォーク、収益化できます。

> 🚀 **役に立ちましたか？他の人も見つけやすいよう、[スターを付けて](https://github.com/ishandutta2007/Awesome-AI-Agents/stargazers)応援してください！**

---

## 🚀 クイックスタート

1 分以内に最初の自律型エージェントを動かしてみましょう：

```bash
# Clone the repository
git clone https://github.com/ishandutta2007/Awesome-AI-Agents.git

# Navigate to a featured agent
cd Awesome-AI-Agents/starter_ai_agents/ai_travel_agent

# Install dependencies and launch
pip install -r requirements.txt
streamlit run travel_agent.py
```

---

## 🔥 注目プロジェクト（月間ハイライト）

| プロジェクトテンプレート | 機能 | コア技術スタック |
|:---|:---|:---|
| [📡 Earnings Analyst](advanced_ai_agents/single_ai_agents/earnings_call_analyst_agent/) | 引用同期付きの YouTube インサイトカード | Gemini 1.5 + ADK |
| [🛡️ Live Voice Claims](voice_ai_agents/insurance_claim_live_agent_team/) | 保険向けのリアルタイム音声受付 | Gemini Live + Voice |
| [🏠 Home AI Redesign](advanced_ai_agents/multi_ai_agent_systems/ai_home_renovation_agent) | 画像から建築デザインへの変換 | Vision + Multi-Agent |
| [♾️ Skill Optimizer](awesome_ai_agent_skills/self-improving-agent-skills/) | 自己進化するエージェント機能 | ADK + Gemini |

---

## 📑 目次

<details open>
<summary><strong>13 以上のカテゴリを探す（クリックして展開）</strong></summary>

- [🌱 スターター AI エージェント](#-starter-ai-agents) - 単一ファイルのエントリポイント
- [🚀 高度な AI エージェント](#-advanced-ai-agents) - 推論とマルチステップワークフロー
- [🎮 自律型ゲームプレイエージェント](#-autonomous-game-playing-agents) - 戦略とロジック
- [🤝 マルチエージェントチーム](#-multi-agent-teams) - 協調型 AI システム
- [🗣️ 音声 AI エージェント](#️-voice-ai-agents) - リアルタイム音声インタラクション
- [♾️ MCP AI エージェント](#-mcp-ai-agents) - Model Context Protocol 連携
- [📀 RAG (検索拡張生成)](#-rag-retrieval-augmented-generation) - スマートなデータ検索
- [🧩 Awesome Agent Skills](#-awesome-agent-skills) - モジュール式のエージェント機能
- [💾 メモリ付きアプリ](#-llm-apps-with-memory-tutorials) - 永続状態とステートフルチャット
- [💬 あらゆるものとチャット](#-chat-with-x-tutorials) - ドキュメント、Gmail、GitHub、YouTube
- [🎯 最適化ツール](#-llm-optimization-tools) - コスト削減とコンテキスト管理
- [🔧 ファインチューニングチュートリアル](#-llm-fine-tuning-tutorials) - オープンソースモデルのカスタマイズ
- [🧑‍🏫 フレームワーク集中講座](#-ai-agent-framework-crash-course) - ADK、OpenAI SDK などの習得

</details>

---

## 📂 注目 AI プロジェクト

### 🌱 スターター AI エージェント
*API キーだけで動作する単一ファイルのエージェント — 迅速なプロトタイピングに最適です。*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - 記事を音声ストーリーに変換。
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 共感的なサポートエージェント。
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - CSV/Excel のインサイト抽出を自動化。
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - ビジョンベースの健康分析。
*   [😂 AI Meme Generator Agent](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Browser-use によるクリエイティブな画像生成。
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - AI プロンプトで音楽を作曲。
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - 完全な旅程プランニング（ローカル＆クラウド）。
*   [✨ Gemini Multimodal Agent](starter_ai_agents/gemini_multimodal_agent_demo/) - ネイティブなマルチモーダル対話。
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 高性能な MoE 実装。
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Grok による金融インサイト。
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_ai_agent/) - 深い Web 検索と統合。
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - インテリジェントなデータ抽出。

### 🚀 高度な AI エージェント
*ツール、長期メモリ、複雑な推論を備えた本番対応エージェント。*

*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_ai_agent_systems/ai_home_renovation_agent) - Nano Banana Pro によるビジュアルリデザイン。
*   [🧠 DevPulse AI](advanced_ai_agents/multi_ai_agent_systems/devpulse_ai/) - 開発者向けマルチエージェントシグナルインテリジェンス。
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_ai_agents/ai_deep_research_agent/) - 体系的なディープリサーチャー。
*   [📊 AI VC Due Diligence Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/ai_vc_due_diligence_agent_team) - 自動投資分析。
*   [🏗️ AI System Architect](advanced_ai_agents/single_ai_agents/ai_system_architect_r1/) - 堅牢なソフトウェアアーキテクチャの設計。
*   [💰 AI Financial Coach](advanced_ai_agents/multi_ai_agent_systems/ai_financial_coach_agent/) - パーソナライズされた資産管理。
*   [📡 Earnings Analyst Agent](advanced_ai_agents/single_ai_agents/earnings_call_analyst_agent/) - ライブ市場ニュースに基づくグラウンディング。
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_ai_agent_systems/ai_self_evolving_agent/) - 自身のコードを改善するエージェント。
*   [🛡️ Trust-Gated Research Team](advanced_ai_agents/multi_ai_agent_systems/trust_gated_agent_team/) - Human-in-the-loop によるマルチエージェント安全性。

### 🎮 自律型ゲームプレイエージェント
*推論と戦略によってゲームメカニクスを習得するエージェント。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_ai_agents/ai_3dpygame_r1/) - リアルタイム 3D ナビゲーション。
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_ai_agents/ai_chess_agent/) - エンジンベースの戦略的ゲームプレイ。
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_ai_agents/ai_tic_tac_toe_agent/) - ロジック駆動の強化学習。

### 🤝 マルチエージェントチーム
*特化型エージェントが連携して動作する協調エコシステム。*

*   [🧲 Competitor Intelligence Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/ai_competitor_intelligence_agent_team/) - 市場動向の追跡。
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/ai_legal_agent_team/) - ドキュメントレビューとコンプライアンス。
*   [💻 Multimodal Coding Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/multimodal_coding_agent_team/) - 協調型ソフトウェアエンジニアリング。
*   [🏠 AI Real Estate Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/ai_real_estate_agent_team) - 市場分析と物件マッチング。
*   [✨ Multimodal Design Team](advanced_ai_agents/multi_ai_agent_systems/agent_teams/multimodal_design_agent_team/) - UI/UX およびビジュアルアセット作成。

### 🗣️ 音声 AI エージェント
*没入感のある体験を実現する低遅延の音声対音声エージェント。*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 位置情報対応の音声ガイド。
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_ai_agent/) - 自動音声ヘルプデスク。
*   [🛡️ Insurance Claim Live Team](voice_ai_agents/insurance_claim_live_agent_team/) - 高重要度業務の音声受付。
*   [🔊 Voice RAG Agent](voice_ai_agents/voice_rag_openaisdk/) - ドキュメントと音声で対話。

### ♾️ MCP AI エージェント (Model Context Protocol)
*次世代 AI アプリケーション向けの標準化されたツール利用。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_ai_agent/) - MCP 経由の Web 自動化。
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_ai_agent/) - リポジトリ管理と PR 自動化。
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - ナレッジベース管理。
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_ai_agent_router/) - 複数の MCP サーバーをオーケストレーション。

### 📀 RAG (Retrieval-Augmented Generation)
*プライベートデータに LLM をグラウンディングするための高度な検索技術。*

*   [🔥 Agentic RAG (Gemma)](rag_ai_agent_tutorials/agentic_rag_embedding_gemma) - 自己修正型リトリーバル。
*   [🧐 Reasoning RAG](rag_ai_agent_tutorials/agentic_rag_with_reasoning/) - Chain-of-Thought リトリーバル。
*   [🔄 Corrective RAG (CRAG)](rag_ai_agent_tutorials/corrective_rag/) - 精度向上のためのフォールバック機構。
*   [🐋 Deepseek Local RAG](rag_ai_agent_tutorials/deepseek_local_rag_agent/) - プライバシー重視のオフライン検索。
*   [🕸️ Knowledge Graph RAG](rag_ai_agent_tutorials/knowledge_graph_rag_citations/) - 構造化された関係性検索。
*   [🩺 RAG Diagnostics Clinic](rag_ai_agent_tutorials/rag_failure_diagnostics_clinic/) - 検索失敗のトラブルシューティング。

### 🧩 Awesome Agent Skills
*あらゆるエージェントフレームワークで使えるプラグアンドプレイのスキルファイル。*

*   [♾️ Self-Improving Skills](awesome_ai_agent_skills/self-improving-agent-skills/) - ADK による自動最適化。

<details>
<summary><strong>📋 19 個の特化スキルをすべて表示</strong></summary>

| スキル | カテゴリ |
|---|---|
| [🎓 Academic Researcher](awesome_ai_agent_skills/academic-researcher/) | 科学・研究 |
| [🔍 Code Reviewer](awesome_ai_agent_skills/code-reviewer/) | ソフトウェア開発 |
| [✍️ Content Creator](awesome_ai_agent_skills/content-creator/) | マーケティング |
| [📊 Data Analyst](awesome_ai_agent_skills/data-analyst/) | アナリティクス |
| [🐛 Debugger](awesome_ai_agent_skills/debugger/) | トラブルシューティング |
| [🔬 Deep Research](awesome_ai_agent_skills/deep-research/) | 戦略 |
| [💻 Fullstack Dev](awesome_ai_agent_skills/fullstack-developer/) | エンジニアリング |
| [🎨 UX Designer](awesome_ai_agent_skills/ux-designer/) | デザイン |

</details>

### 💾 メモリ付き LLM アプリ
*パーソナライズされた AI 体験のための長期状態管理。*

*   [💾 ArXiv Agent with Memory](advanced_llm_ai_agent_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/)
*   [📝 Personalized Memory App](advanced_llm_ai_agent_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/)
*   [🗄️ Local ChatGPT with Memory](advanced_llm_ai_agent_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/)

### 💬 あらゆるものとチャット
*静的データを動的な会話へと変換します。*

*   [💬 Chat with GitHub](advanced_llm_ai_agent_apps/chat_with_X_tutorials/chat_with_github/)
*   [📨 Chat with Gmail](advanced_llm_ai_agent_apps/chat_with_X_tutorials/chat_with_gmail/)
*   [📄 Chat with PDF](advanced_llm_ai_agent_apps/chat_with_X_tutorials/chat_with_pdf_ai_agent/)
*   [📽️ Chat with YouTube](advanced_llm_ai_agent_apps/chat_with_X_tutorials/chat_with_youtube_videos_ai_agent/)

### 🎯 LLM 最適化 & 🔧 ファインチューニング
*大規模デプロイ向けの効率化とカスタマイズ。*

*   [🎯 Toonify Token Optimization](advanced_llm_ai_agent_apps/llm_optimization_tools/toonify_token_optimization/) - コストを 30〜60% 削減。
*   [🧠 Headroom Context Optimization](advanced_llm_ai_agent_apps/llm_optimization_tools/headroom_context_optimization/) - コストを 50〜90% 削減。
*   [🔧 Gemma 3 Fine-tuning](advanced_llm_ai_agent_apps/llm_finetuning_tutorials/gemma3_finetuning/) - カスタムモデルレシピ。
*   [🔧 Llama 3.2 Fine-tuning](advanced_llm_ai_agent_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Low-Rank Adaptation (LoRA)。

---

## 🙏 コミュニティ & サポート

<p><a href="https://x.com/ishandutta2007"><strong>Ishan Dutta</strong></a> によって作成・管理されています。AI コミュニティの ❤️ を込めて構築されました。</p>

<a href="https://github.com/ishandutta2007/Awesome-AI-Agents/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=ishandutta2007/Awesome-AI-Agents&max=40&columns=10&anon=0" alt="Top contributors" />
</a>

## ⭐ プロジェクトの成長

[![Star History Chart](https://api.star-history.com/svg?repos=ishandutta2007/Awesome-AI-Agents&type=Date)](https://star-history.com/#ishandutta2007/Awesome-AI-Agents&Date)

---

## 📜 ライセンス & クレジット

[MIT License](LICENSE) の下で公開されています。 

**インスピレーションおよび関連コレクション：**
- [Kaushikb11/Awesome-AI-Agents](https://github.com/kaushikb11/awesome-llm-agents)
- [Kyrolabs/Awesome-Agents](https://github.com/kyrolabs/awesome-agents)
- [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps)
- [Jenqyang/Awesome-AI-Agents](https://github.com/Jenqyang/Awesome-AI-Agents)
