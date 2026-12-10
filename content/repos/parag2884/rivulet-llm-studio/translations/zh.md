<div align="center">

# Rivulet LLM Studio

**Docker 化的 LLM Agent 作品集，并附带一键打开任意项目的仪表盘。**

支持 Azure OpenAI、Claude、Gemini、GPT 以及本地模型。

**[快速开始](#-run-one-now)** · **[浏览全部模板](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard：帮你复盘烂尾副业项目的 Agent"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team：实时语音处理保险理赔"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent：公开记录交叉核查"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills：基于评测结果自我改写的技能"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent：输入实景照片，输出照片级改造方案"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent：在你熟睡时阅读 Hacker News"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 立即运行

Studio 仪表盘（包含全部项目，Docker）：

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

打开 http://localhost:8080 ，选择一个项目并点击 **Open app**。Rivulet Claims 始终运行在 http://localhost:4177 。

或者不使用 Docker，直接运行单个 Streamlit Agent：

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 浏览全部模板

### 🧩 Agent Skills

*为你的编程 Agent 赋予新能力。一条命令即可安装，用自然语言即可使用。每个 Skill 都包含真实代码，并通过安全与评测 CI 门禁。支持 Claude Code、Codex、Cursor 及其他编程 Agent。[浏览全部 Skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 找出所有被你搁置的副业项目，分析每个项目失败的原因，并帮助你完成最值得重启的那一个
*   [👁️ First Reader](agent_skills/first-reader/) - 模拟真实读者阅读你的草稿，在不改写任何一个字的前提下，指出他们在哪里失去兴趣、在哪里停止阅读以及读完后记住了什么
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - 检查 diff 是否超出了既定意图，并建议哪些内容应保留、拆分或补充说明
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 结合引入提交、后续修改、协同变更与意图线索，还原某个文件或代码区域存在的原因
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 检查依赖清单中的标准库锁定、过时向后兼容包、未锁定版本条目、重复约束以及已撤回版本
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - 以 Claude Fable 5.1 为顾问、GPT-6 Astra 为编排器、Gemini 3.8 Flash 为执行器的元循环架构
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - 使用 Gemini 和 ADK 自动优化 Agent Skills

### 🌱 入门级 AI Agents

*仅需一个 API Key 即可运行的单文件 Agent，非常适合入门。*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - 将任意博客链接转换为带配音的播客单集
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 陪你走出分手低谷的 Agent 团队
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - 用自然语言向任意 CSV 或 Excel 文件提问
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - 使用 Gemini 对 X 光片与扫描影像进行辅助诊断分析
*   [😂 AI Meme Generator Agent (浏览器)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 通过操控真实浏览器而非图像 API 来制作表情包
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - 输入提示词，输出 MP3 音轨
*   [🛫 AI Travel Agent (本地与云端)](starter_ai_agents/ai_travel_agent/) - 个性化的逐日旅行行程规划
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - 自带钱包的 Agent，按调用次数为所需数据付费，无需 API Key
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 在单个 Agent 中融合视频分析与网页搜索
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 多个 LLM 并行作答，由一个模型汇总最佳结果
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - 由 Grok 驱动的实时股票分析
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - 基于 OpenAI Agents SDK 的多 Agent 主题研究
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 描述要提取的内容，Agent 自动完成网页抓取

### 🚀 进阶 AI Agents

*具备工具调用、记忆与多步推理能力的生产级风格 Agent。*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 输入空间照片，输出翻新方案与照片级渲染效果图
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 聚合技术信号并评分，生成每日情报摘要
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - 基于 OpenAI Agents SDK 和 Firecrawl 的深度网页研究
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - 基于 Gemini 3 的多 Agent 创业项目投资尽调分析
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - 支持有状态对话与自动生成信息图的多阶段研究
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - 结合实时网页研究的市场分析与战略建议
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - 结合 DeepSeek R1 推理与 Claude 的系统架构评审
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 个性化预算、债务与储蓄分析
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 根据一句话电影创意生成剧本草稿与选角建议
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - 基于 Yahoo Finance 数据生成股票对比报告
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - 将 YouTube 财报电话会转化为与播放进度同步的分析师工作台
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 根据你的目标定制饮食与训练计划
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 针对竞品发布的 Go-to-Market 情报分析
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 交叉核验公开记录，标记存在异常的机构
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 围绕任意主题完成调研、撰稿与编辑
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 协同制定心理健康支持方案的 Agent 团队
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 会前为你准备背景资料、行业洞察与策略简报
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - 借助 EvoAgentX 自主改写工作流的 Agent
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 实时生成竞品销售作战卡
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 精选你信赖的信息源，生成简报与播客节目
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ 外部链接</sub> - 操控真实浏览器的开源 Agent
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 每个 Agent 均经过验证，每次操作都记录在哈希链审计日志中

### 🛰️ 常驻型 Agents

*按计划或事件在后台持续运行，监控上下文变化，判断需要关注的事项，并主动交付更新、产物或执行动作。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 定时巡检并向 Slack 或邮箱推送排序后的每日简报
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 监控依赖库发布动态，及时通报破坏性变更、废弃项、安全修复与大版本更新

### 🤝 多 Agent 团队

*多个 Agent 协同合作，完成跨领域的复杂任务。*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 基于竞品官网直接生成结构化竞品拆解报告
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - 仅用 20 行 Python 打造的金融分析师团队
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 由设计专家集群构思完整游戏方案
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - 基于 AG2 构建，具备路由与回退机制的 Agent 协作团队
*   [👨‍⚖️ AI Legal Agent Team (云端与本地)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 由完整法律团队提供调研、合同审查与策略建议
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 从简历筛选到面试安排的端到端招聘流程
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 房源检索、市场分析与置业推荐
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - 帮你界定范围并规划软件项目的数字代理机构
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 为你定制完整学习路径的 Agent 教师团
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 拍下编程题照片，获取沙箱验证后的解答
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - 由 Gemini 驱动的专家评审团提供设计点评
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 落地页体验反馈并自动生成优化版本
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 由多 Agent 团队联手打造的完整旅行计划

### 🗣️ 语音 AI Agents

*基于实时语音 API 的语音输入与语音输出 Agent。*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 根据你的位置、兴趣与节奏定制自助语音导览
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 基于自有文档提供有据可依的语音客服回答
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 语音受理理赔，自动写入 Rivulet 理赔档案、通过摄像头查看受损情况并绘制事故草图
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - 向你的 PDF 提问并直接收听语音回答
*   [🎙️ OpenSource Voice Dictation Agent (Wispr Flow 克隆版)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 外部链接</sub> - 开源语音听写工具，开口即可在光标处输入文字

### 🖼️ 生成式 UI 与 Agent 前端

*不仅输出文本，还能渲染表单、卡片、图表与可编辑计划等交互式 UI 组件的 Agent。*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 由对话驱动、你与 Agent 协同操作的看板应用
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 以交互式卡片呈现预算、储蓄与还款计划
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 在对话中描述仪表盘需求，图表将在实时画布上自动组装
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - 描述一个 MCP 应用，立即返回一个可运行的沙箱实例
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 渲染真实交互式 UI 的 MCP 应用示例，含航班搜索
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 通过对话生成可直接用于生产的 shadcn 组件
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 每次工具调用都会渲染为实时工作区卡片的深度研究工具

### 🎮 自主博弈游戏 Agents

*端到端自主游玩游戏的 Agent：涵盖推理、策略与执行。*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 编写 PyGame 代码，浏览器 Agent 实时运行
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 带合法走法校验的白方 Agent 对战黑方 Agent
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 两个不同的 LLM 逐回合展开对决

### ♾️ MCP AI Agents

*通过 Model Context Protocol 连接外部工具与数据的 Agent。*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - 通过 MCP 用自然语言操控真实浏览器
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - 用自然语言探索并分析任意代码仓库
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - 在终端里直接与你的 Notion 页面对话
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - 基于 Airbnb 与 Google Maps 实时数据生成行程
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 各自接入独立 MCP 服务器的专家 Agent 路由
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - 将 OpenAI Function Calling 直接桥接到远程 MCP 服务器

### 📀 RAG（检索增强生成）

*从极简检索链到 Agentic 与多源架构的完整检索流水线。*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - 基于 EmbeddingGemma 与 Llama 3.2 的全本地 Agentic RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 直观查看 Agent 在检索过程中的逐步推理
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - 基于 LangGraph 构建的博客内容 Agentic 搜索
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o 优先基于 PDF 作答，必要时回退至网页搜索
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - 托管式 RAG：几分钟内从数据存储搭建可溯源对话
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 作答前自我评估检索结果并自动重试的 RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 返回带精确引用的校验回答，证据不足时主动拒答
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - 在本地用 DeepSeek 对自有文档进行推理问答
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - 基于 Gemini Flash Thinking 的查询改写与网页回退
*   [👀 Hybrid Search RAG (云端)](rag_tutorials/hybrid_search_rag/) - 融合关键词与向量检索结果输入 Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - 完全离线地与任意网页对话
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 全部组件均在本地运行的混合检索系统
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 支持文本、PDF、图像、音频与视频，并附带引用作答
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - 基于 Llama 3.2 与 Qdrant，无需 API Key
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 不足 50 行代码实现生产级 RAG 服务
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - 支持网页搜索回退的 Command R7B 检索
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 应用于医药研究场景的极简检索流水线
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 自动将每个问题路由至最合适的数据库
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - 使用 Embed-4 对图像和 PDF 页面进行问答
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - 系统化定位 RAG 流水线出错的原因
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 带可验证来源归因的多跳问答

### 💾 带记忆的 LLM 应用

*能够跨会话记住对话内容与用户状态的 Agent 和聊天机器人。*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 记住你研究兴趣的论文检索助手
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 记住你偏好的旅行助手
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - 基于 Llama 3 的会话持久化对话
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 跨对话保持上下文记忆的聊天机器人
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - 全本地部署，支持按用户隔离的个人记忆
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 多个不同模型共享同一份对话记忆

### 💬 Chat with X

*将任意数据源转化为对话界面。*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 用 30 行 RAG 问答任意代码仓库
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 直接向你的收件箱提问
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - 30 行 Python 实现的经典 PDF 对话
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - 用 GPT-4o 以对话方式探索 arXiv 论文
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - 与任意 Newsletter 归档内容对话
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 基于字幕向视频内容提问

### 🎯 LLM 优化工具

*在不牺牲质量的前提下降低 Token 消耗、上下文体积与 API 成本。*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - 使用 TOON 格式将 LLM API 成本降低 30–60%
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - 将 LLM API 成本降低 50–90%

### 🔧 LLM 微调

*面向开源模型的端到端微调实践指南。*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - 基于 Unsloth 的 4-bit LoRA，精简清晰
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - 30 行代码完成微调，可在 Colab 免费运行

### 🧑‍🏫 AI Agent 框架速成课程

*主流 Agent 框架的深度实战教程。*

*   [Google ADK 速成课程](ai_agent_framework_crash_course/google_adk_crash_course/) - 入门 Agent、结构化输出、工具（内置、函数、第三方、MCP）、记忆、回调、插件以及多 Agent 模式。模型无关。
*   [OpenAI Agents SDK 速成课程](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 入门 Agent、函数调用、结构化输出、工具、记忆、评测、交接（Handoffs）、集群编排以及路由逻辑。

---

<div align="center">

⭐ **[给仓库点个 Star](https://github.com/parag2884/rivulet-llm-studio/stargazers)**，在新模板发布时第一时间收到通知。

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

<sub>Apache-2.0 · 详见 <a href="LICENSE">LICENSE</a> · 欢迎 Fork、发布与商用。</sub>

</div>
