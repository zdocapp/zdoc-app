<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps。AI 智能体、技能与 RAG 应用。150K GitHub Stars。"></a>
</h1>

<div align="center">

基于 Gemini、OpenAI GPT、Claude 以及开源模型构建的 AI Agent、技能与 RAG 应用。

**100% 免费且开源。** 克隆即可发布，亦可商用。

[🚀 快速开始](#-quick-start) · [📂 所有模板](#-browse-all-templates) · [📖 教程](https://www.theunwindai.com)

</div>

## 精选项目

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live 将你的语音实时转化为可编辑图表"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="收集理赔信息供理算员审核"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="为 Pull Request 录制界面变更"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="对比技能与修订版本"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="测试 Pull Request 并标记需要审查的变更"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="为每日晨报对热门资讯排序"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 快速开始

在你的编程 Agent 中安装 Project Graveyard 技能：

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

然后向它提问：*“为什么我总是无法完成自己的业余项目？”*

或者运行 [ExcaliFlow Live](voice_ai_agents/excaliflow_live/)（需要 Node.js 22+）。打开 `http://127.0.0.1:4188` 即可立即绘图，或在 `.env` 中配置 `GEMINI_API_KEY` 启用语音功能（API 调用可能产生费用）。

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 每周上新模板。[通过 Unwind AI 订阅邮件推送](https://www.theunwindai.com)。

## 📂 浏览全部模板

### 🧩 Agent 技能

*一条命令安装技能，用自然语言即可调用。[浏览全部技能 →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 找出被放弃的业余项目，分析各自搁浅的原因，并判断哪一个值得重启
*   [👁️ First Reader](agent_skills/first-reader/) - 模拟真实读者通读你的草稿，标出他们失去兴趣停下来的位置
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - 标记 diff 中超出既定意图的变更
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 根据 git 历史还原某段代码存在的缘由
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 检查依赖清单中未锁定版本、过时及冲突的包
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - 使用更强模型担任顾问，调度多个并行工作节点
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 将语音口述整理成简报，待你确认后再由 Agent 执行
*   [🧾 Notary](agent_skills/notary/) - 要求 Agent 为报告中的每个数字提供可核查的来源
*   [📨 Shift Brief](agent_skills/shift-brief/) - 将任务及所需文件打包，方便队友的 Agent 独立接手启动
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - 借助 Gemini 与 Google ADK 自动测试并改写你的技能

### 🔌 编程 Agent 插件

*适用于 Antigravity、Claude Code、Codex 与 Cursor 的插件，打包集成技能、CLI 与 MCP 服务器。*

*   [🎬 Open Capture](plugins/open-capture/) - 录制界面变更并剪辑成适用于 Pull Request 的演示视频

### 🧰 独立应用与工具

*开箱即用的 Web 应用、浏览器扩展与 Agent 实用剧本。*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - 借助 Gemini Live 在你口述时实时绘制可编辑图表
*   [🪡 Needle](advanced_llm_apps/needle/) - 基于 TypeSafe Jev 按语义搜索网页并高亮最佳匹配片段
*   [🌀 Ripple](advanced_llm_apps/ripple/) - 基于 TypeSafe Jev 在编辑 Google Doc 时发现其他需要同步修改的内容
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - 将智能电视满屏广告的主屏幕替换为你自己的照片

### 🌱 入门级 AI Agent

*从 CSV 表格或旅行计划起步，逐步进阶到财报电话会与公开记录调查。*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - 用自然语言对任意 CSV 或 Excel 文件提问分析
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - 使用 OpenAI 或本地模型规划逐日行程
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - 通过自有钱包按次付费获取数据，无需订阅
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 向多个大语言模型提出同一问题并融合各方回答
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - 通过多个 Agent 协同调研主题并撰写带引用的报告
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - 对每次 Agent 操作执行放行、拦截或请求人工审批
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - 将房间照片转化为装修方案与 Nano Banana Pro 效果图
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 汇集 GitHub、arXiv 与 Hacker News 信号评分并生成统一摘要
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - 调研初创公司并撰写投资分析报告
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - 在线调研市场并提出战略建议
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - 使用 DeepSeek R1 与 Claude 评审软件架构
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 分析你的预算、负债与储蓄并制定理财计划
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 根据你的创意起草剧本大纲并推荐演员阵容
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - 结合 Yahoo Finance 数据与公司新闻对比股票
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - 同步播放进度分析 YouTube 财报电话会
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 围绕你的目标制定饮食与训练计划
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - 研究竞争对手的产品发布策略
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 标记公开记录存在矛盾的托育机构
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 针对任意主题开展调研、撰写并编辑文章
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 通过 Agent 团队制定心理健康支持计划
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 为会议准备背景资料、行业洞察与沟通策略
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - 使用 EvoAgentX 将目标转化为代码并自动检查修复
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - 基于实时竞品调研生成销售作战卡

### ⏰ 常驻后台 Agent

*按计划在后台持续运行，并在需要你关注时主动汇报。*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 每日向 Slack 或邮箱发送排序精选简报
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 针对破坏性变更、安全更新与主要依赖发布向你发出预警

### 🤝 多 Agent 协作团队

*由多个各司其职的 Agent 分工协作完成同一项任务。*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - 展示 100 个 Agent 如何共享 20 个工作节点并持久化各自文件
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 将竞品官网转化为详尽分析报告
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 由游戏设计专家团队协作打磨游戏构想
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 支持云端或本地审查合同并规划法律策略
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 筛选简历、起草回复并安排面试
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - 搜寻房源、分析市场并给出推荐选项
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 根据照片解答编程问题并运行代码
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 评审落地页设计并生成改进版本
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 规划行程中的机票、酒店、活动与预算
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 让三个模型分别审查代码 diff 后展开辩论
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - 每周在 OpenBot 中克隆并测试仓库的新 Pull Request

### 🔊 语音 AI Agent

*能听会说，部分还能通过摄像头实时“看见”画面的 Agent。*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 根据你的位置与兴趣生成语音步行导览
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 基于你自己的文档以语音解答客服问题
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 通过语音受理理赔并借助摄像头检查受损情况

### 🪟 生成式 UI 与 Agentic 前端

*在工作过程中动态构建界面的 Agent：仪表盘、知识图谱、组件与 MCP 应用。*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - 根据描述构建 MCP 应用并在沙箱中运行
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - 将文档或代码转化为可交互探索的知识图谱
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - 实时演示两个 Agent 就一辆二手车讨价还价
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 根据自然语言提示词生成 shadcn/ui 组件
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 在对话过程中向仪表盘实时添加图表与指标
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 在对话中完成模拟旅行预订并操作看板
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 在工作区中以实时卡片呈现每一步研究进展
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 以交互式卡片展示预算、储蓄与偿债计划
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 提供由你与 Agent 共同编辑的协作看板

### 🎮 自主博弈 Agent

*两个 Agent 同台对弈，每一步走法均由规则严格校验。*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 让两个 Agent 进行国际象棋对弈，每步落子均经合法性校验
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 让两个不同的大语言模型逐回合进行井字棋对战

### 🔗 MCP AI Agent

*通过 Model Context Protocol（MCP）访问工具、API 与数据的 Agent。*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - 在升级依赖包之前提前发现破坏性变更
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 将每个请求路由给配备专属 MCP 工具的专家 Agent
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - 将 OpenAI 函数调用连接到远程 MCP 服务器
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - 用自然语言指令操控真实浏览器

### 📚 RAG（检索增强生成）

*基于你自己的文档回答问题，从基础流水线到能够核验出处的 Agent 一应俱全。*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 检索文本、PDF、图像、音频与视频并附带引用出处
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - 根据文字描述或截图定位视频中的对应片段
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 跨文档追踪关联并标明引用来源
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 严格校验每一条引用，无法证实则拒绝作答
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - 捕获 AI 在财报问答中出现的错误数字
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 评估检索到的文档质量并修正较弱结果
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - 针对图表、图像与 PDF 页面回答问题
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 将每个问题路由至最合适的数据库
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 在本地结合关键词搜索、向量检索与重排序
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - 使用 Ollama 在本地运行向量嵌入与文本生成
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - 使用 Qwen、Gemma 或 DeepSeek 与本地文档对话
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - 当文档信息不足时自动改写查询并联网搜索
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 使用 LangChain 流水线解答研究论文相关问题

### 🎓 AI Agent 框架速成课

*循序渐进的 Python 实战课程，带你从第一个 Agent 迈向多 Agent 系统。*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - 通过 9 个模块涵盖工具、记忆、回调与 Agent 团队
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 通过 11 个模块涵盖安全护栏、任务移交与语音能力

---

<div align="center">

⭐ **[为仓库点个 Star](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**，帮助更多人发现它。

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

<sub>基于 <a href="LICENSE">Apache-2.0 许可证</a>发布。</sub>

</div>
