<div align="center">

# Awesome LLM Apps

**100+ 开源 AI Agent、Agent Skills 与 RAG 应用。手工打造、端到端实测、采用 Apache-2.0 协议。**

克隆、发布、商用均可 — 100% 免费开源

支持 Claude、Gemini、GPT、DeepSeek、Llama、Qwen 及其他开源模型。

**[Unwind AI 分步教程](https://www.theunwindai.com)** · **[快速开始](#-run-one-now)** · **[浏览全部模板](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="入选 Trendshift 每日榜首仓库">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard：帮你复盘烂尾副业项目的 Agent"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team：实时处理语音保险理赔"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent：交叉核验公开记录"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills：根据评测结果自我改写的 Skills"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent：自动测试每一个新拉取请求"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent：在你睡觉时帮你浏览 Hacker News"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 立即运行一个项目

10 秒为你的编程 Agent 安装一项新技能：

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

然后问它：*“为什么我总是做不完自己的副业项目？”*

或者 30 秒克隆并运行任意 Agent：

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 每周发布全新模板。[在 Unwind AI 订阅邮件推送](https://www.theunwindai.com)。

## 📂 浏览全部模板

### 🧩 Agent Skills

*为你的编程 Agent 赋予全新能力。一条命令即可安装，用自然语言直接使用。每个 Skill 都包含真实代码，并通过安全与评测 CI 门禁。支持 Claude Code、Codex、Cursor 及其他编程 Agent。[浏览全部 Skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 找出你放弃的每一个副业项目，告诉你各自夭折的原因，并帮你把值得捡起的项目做完
*   [👁️ First Reader](agent_skills/first-reader/) - 在不改写任何一个字的前提下，模拟真实读者阅读你的草稿，报告他们在哪里失去兴趣、在哪里停止阅读以及读完后记住了什么
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - 检查 diff 是否超出了原本声明的改动意图，并建议哪些内容应保留、拆分或补充说明
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 结合首次引入的 commit、后续编辑、共同变更与意图线索，还原某个文件或代码区域存在的缘由
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 检查依赖清单中的标准库锁定、过时 backport、未固定版本项、重复约束及已撤回版本
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - 以 Claude Fable 5.1 为顾问、GPT-6 Astra 为编排器、Gemini 3.8 Flash 为执行器的 Meta Loop
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 将语音碎碎念整理为易于浏览的简报，隔离模型猜测并标记你的观点反转
*   [🧾 Notary](agent_skills/notary/) - 让 Agent 为它报告的每个数字出示可核验的凭据，避免过时或编造的数据进入你的总结
*   [📨 Shift Brief](agent_skills/shift-brief/) - 把子任务打包成对方 Agent 可独立上手的任务包交给实验室同伴，发送前会检查缺失文件与泄露的机密信息
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - 使用 Gemini 与 ADK 自动优化 Agent Skills
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - 检查阿拉伯语文本中隐藏的编码、标点与数字问题（PDF 呈现形式、波斯语形近字母、tatweel 拉长符、bidi 双向控制符），并只应用安全的机械性修复

### 🔌 编程 Agent 插件

*面向 Antigravity、Claude Code、Codex 和 Cursor 的全功能插件，集成 MCP 服务器、Agent Skills 与 CLI。*

*   [🎬 Open Capture](plugins/open-capture/) - 让你的编程 Agent 自动录制 UI 变更，剪辑为清晰的演示视频或带隐私脱敏的 Before/After 对比，并直接准备就绪用于 PR

### 🛠️ 独立应用与工具

*面向日常工作流的独立 Web 应用、创意工具、浏览器扩展与 Agent 操作手册。*

*   [✏️ ExcaliFlow - 支持实时动画流的手绘图表与 MCP App](advanced_llm_apps/excaliflow/) - 作为独立工作室或交互式 MCP App，在支持 MCP Apps 的客户端中绘制系统架构与 AI Agent 工作流
*   [🪡 Needle - 全新的查找方式](advanced_llm_apps/needle/) - 由 TypeSafe Jev 驱动的 Chrome 扩展，按语义搜索网页并高亮最具说服力的原文句子
*   [🌀 Ripple - 改动一处，找出其余需要同步修改之处](advanced_llm_apps/ripple/) - 使用 TypeSafe Jev 与 Gemini，在编辑 Google 文档时发现关联的不一致之处与修改建议
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - 只需给编程 Agent 提供一个文件，即可把智能电视满是广告的主屏幕替换成你自己的照片

### 🌱 入门级 AI Agent

*仅需一个 API Key 即可运行的单文件 Agent —— 极佳的入门起点。*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - 将任意博客 URL 转换为带旁白的播客单集
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 陪伴你走出分手低谷的 Agent 团队
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - 用自然语言向任意 CSV 或 Excel 文件提问
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - 使用 Gemini 对 X 光片和扫描影像进行诊断分析
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 通过操控真实浏览器而非调用生图 API 来制作表情包
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - 输入提示词，直接输出 MP3 音轨
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - 个性化逐日旅行行程规划
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - 自带钱包、按次付费获取所需数据的 Agent — 无需 API Key
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 集视频分析与网页搜索于一体的 Agent
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 多个 LLM 分别作答，由一个 Agent 聚合出最佳回答
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - 由 Grok 驱动的实时股票分析
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - 基于 OpenAI Agents SDK 的多 Agent 主题研究
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 描述需要提取的信息，Agent 自动完成抓取

### 🚀 进阶 AI Agent

*具备工具调用、记忆能力与多步推理的生产级风格 Agent。*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 输入空间照片，输出翻新方案与照片级效果图
*   [🧠 DevPulse AI - 多 Agent 技术信号情报](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 聚合技术信号并评分，生成每日情报简报
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - 基于 OpenAI Agents SDK 与 Firecrawl 的深度网页研究
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - 基于 Gemini 3 的多 Agent 创业投资尽调分析
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - 支持有状态对话与自动生成信息图的多阶段研究
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - 结合实时网页研究的市场分析与战略建议
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - 结合 DeepSeek R1 推理与 Claude 的系统架构评审
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 个性化预算、债务与储蓄分析
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 根据一句话电影构想生成剧本草稿与选角建议
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - 基于 Yahoo Finance 数据的股票对比报告
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - 将 YouTube 财报电话会转化为与播放进度同步的分析师工作台
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 根据个人目标定制饮食与训练计划
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 面向竞品发布的 Go-to-Market 市场情报
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 交叉核对公开记录，标记存在异常的机构
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 针对任意主题进行调研、撰写与编辑文章
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 协同制定心理健康支持计划的 Agent 团队
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 会前为你准备背景资料、行业洞察与策略简报
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - 借助 EvoAgentX 自我改写工作流的 Agent
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 实时生成竞品销售作战卡
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 从可信来源精选内容，生成简报与播客
*   [🌐 Openwork - 开源浏览器自动化 Agent](https://github.com/accomplish-ai/coworker) <sub>↗ 外部链接</sub> - 操作真实浏览器的开源 Agent
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 每个 Agent 均经验证，每项操作写入哈希链审计日志

### 🛰️ 常驻型 Agent（Always-on）

*按计划或事件在后台持续运行的 Agent，监测上下文变化、判断值得关注的事项，并主动推送更新、产出物或执行操作。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 定时巡检并向 Slack 或邮件推送按热度排序的每日简报
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 监测依赖项版本发布，及时通报破坏性变更、废弃项、安全修复与主版本升级

### 🤝 多 Agent 团队

*多个 Agent 协同合作，完成复杂的跨领域任务。*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 基于竞品官网构建结构化竞品拆解报告
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - 仅用 20 行 Python 打造的金融分析师团队
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 由设计专家 Agent 集群产出完整游戏概念
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - 基于 AG2 构建、具备路由与回退机制的 Agent 协作团队
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 覆盖法律研究、合同审查与策略制定的完整法务团队
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 从简历筛选到面试安排的端到端招聘流程
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 房源检索、市场分析与购房推荐
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - 为你的软件项目界定范围并制定计划的数字代理团队
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 为你量身定制完整学习路径的教师 Agent 团队
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 拍下编程题照片，获取经过沙箱验证的解答
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - 由 Gemini 驱动的专家评审团提供设计点评
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 落地页反馈并自动生成优化版本
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 由多 Agent 团队联手打造的完整旅行行程
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 三家模型盲审同一份 diff，随后匿名展开辩论
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - 基于 Gemini 的 Google ADK 团队，每周在 OpenBot 中克隆并测试你仓库的新 PR

### 🗣️ 语音 AI Agent

*使用实时语音 API 实现语音输入与语音输出的 Agent。*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 根据你的位置、兴趣与节奏定制自助语音导览
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 基于自有文档提供有据可依的语音客服回复
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 基于 Gemini 3.8 Live 的语音理赔受理，自动撰写现场记录、通过摄像头查看损伤并绘制事故草图
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - 向你的 PDF 提问并收听语音回答
*   [🎙️ 开源语音听写 Agent（Wispr Flow 克隆）](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 外部链接</sub> - 随说随输的开源语音听写工具

### 🖼️ 生成式 UI 与 Agent 前端

*不仅输出文本，还能渲染表单、卡片、图表、可编辑计划等交互式 UI 组件的 Agent。*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 由对话驱动、供你与 Agent 协同使用的看板
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 以交互式卡片呈现预算、储蓄与债务计划
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 在对话中描述仪表盘需求，图表将在实时画布上自动拼装
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - 描述一个 MCP 应用，立即获得可交互的沙箱实例
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 渲染真实交互式 UI 的 MCP 应用示例，包含航班搜索
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 通过对话生成可直接用于生产的 shadcn 组件
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 每次工具调用都渲染为实时工作区卡片的深度研究应用

### 🎮 自主游戏 Agent

*端到端玩游戏的 Agent：涵盖推理、策略与执行。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 编写 PyGame 代码，浏览器 Agent 实时运行
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 带走法校验的白方 Agent 对战黑方 Agent
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 两个不同的 LLM 逐回合对弈

### ♾️ MCP AI Agent

*通过 Model Context Protocol 连接外部工具与数据的 Agent。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - 通过 MCP 用自然语言操控真实浏览器
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - 用自然语言探索并分析任意仓库
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - 在终端中直接与你的 Notion 页面对话
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - 基于 Airbnb 与 Google Maps 实时数据生成行程
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 各自接入独立 MCP 服务器的专家 Agent 集群
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - 将 OpenAI Function Calling 直接桥接到远程 MCP 服务器
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - 通过 MCP 读取库文档与 GitHub 仓库，评估依赖升级可能引发的破坏性变更
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - 直接在任何支持 MCP Apps 的客户端（Claude、ChatGPT、Antigravity、VS Code 等）内渲染交互式手绘动画架构图

### 📀 RAG（检索增强生成）

*从基础检索链到 Agentic RAG 与多源检索的完整流水线。*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - 基于 EmbeddingGemma 与 Llama 3.2 的全本地 Agentic RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 直观查看 Agent 在检索过程中的逐步推理
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - 基于 LangGraph 构建的博客内容 Agentic 搜索
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o 基于你的 PDF 作答，必要时回退到网页搜索
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - 托管式 RAG：几分钟内从数据存储搭建出有据可依的问答聊天
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 会自我评估检索结果并在作答前重试的 RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 输出带精确引用的校验答案，证据不足时主动拒答
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - 使用本地 DeepSeek 对自有文档进行推理
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - 使用 Gemini Flash Thinking 实现查询改写与网页回退
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - 结合关键词检索与向量检索，为 Claude 提供上下文
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - 完全离线与任意网页对话
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 全部组件均在本地运行的混合检索
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 支持文本、PDF、图片、音频和视频，并附带引用作答
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - 基于 Llama 3.2 与 Qdrant，无需任何 API Key
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 不足 50 行代码构建生产级 RAG 服务
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - 带网页搜索回退的 Command R7B 检索
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 应用于医药研究的极简检索流水线
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 自动将每个问题路由到最合适的数据库
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - 使用 Embed-4 对图片与 PDF 页面提问
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - 基于 PDF 单元格重新计算 LLM 的回答，揪出年份错误的引用与缺乏依据的输入
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - 系统化定位 RAG 流水线出错的根因
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 带可验证来源归因的多跳问答

### 💾 带记忆功能的 LLM 应用

*能够跨会话记住对话内容与用户状态的 Agent 和聊天机器人。*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 能记住你研究兴趣的论文搜索 Agent
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 能记住你偏好的旅行助手
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - 基于 Llama 3 的跨会话持久化聊天
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 在多轮对话之间保持上下文的聊天机器人
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - 完全本地部署，为每位用户提供独立个人记忆
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 多个模型共享同一份对话记忆

### 💬 与任意数据源对话（Chat with X）

*将任意数据源转化为聊天界面。*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 30 行 RAG 代码问答任意仓库
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 直接向你的收件箱提问
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - 30 行 Python 实现的经典 PDF 问答
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - 用 GPT-4o 以对话方式探索 arXiv 论文
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - 与任意 Newsletter 归档内容对话
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 基于字幕转录文本向视频提问

### 🎯 LLM 优化工具

*在不损失质量的前提下，降低 Token 消耗、上下文体积与 API 成本。*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - 使用 TOON 格式将 LLM API 成本降低 30–60%
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - 将 LLM API 成本降低 50–90%

### 🔧 LLM 微调

*面向开源模型的端到端微调方案。*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - 使用 Unsloth 进行 4-bit LoRA 微调，精简易读
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - 30 行代码即可在 Colab 免费微调

### 🧑‍🏫 AI Agent 框架速成课程

*主流 Agent 框架的深度实战教程。*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - 入门 Agent、结构化输出、工具（内置、函数、第三方、MCP）、记忆、回调、插件与多 Agent 模式，模型无关。
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 入门 Agent、Function Calling、结构化输出、工具、记忆、评测、交接（Handoffs）、群体编排与路由逻辑。

---

<div align="center">

⭐ **[给仓库点个 Star](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**，在新模板发布时第一时间收到通知。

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

<sub>Apache-2.0 · 详见 <a href="LICENSE">LICENSE</a> · Fork、发布、商用均可。</sub>

</div>
