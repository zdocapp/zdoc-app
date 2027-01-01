<div align="center">
  <h1>✨ Awesome AI for Science (AI4Science) ✨</h1>
  
  <img src="assets/banner.jpg" alt="Awesome AI for Science Banner" width="100%">
  
  <p align="center">
    一份精心整理的清单，收录了能够加速各学科<strong>科学发现</strong>的优质 AI 工具、库、论文、数据集与框架。
  </p>
  
  <!-- Keep these links. Translations will automatically update with the README. -->
  <p align="center">
    <a href="https://zdoc.app/de/ai-boost/awesome-ai-for-science">Deutsch</a> | 
    <a href="https://zdoc.app/en/ai-boost/awesome-ai-for-science">English</a> | 
    <a href="https://zdoc.app/es/ai-boost/awesome-ai-for-science">Español</a> | 
    <a href="https://zdoc.app/fr/ai-boost/awesome-ai-for-science">français</a> | 
    <a href="https://zdoc.app/ja/ai-boost/awesome-ai-for-science">日本語</a> | 
    <a href="https://zdoc.app/ko/ai-boost/awesome-ai-for-science">한국어</a> | 
    <a href="https://zdoc.app/pt/ai-boost/awesome-ai-for-science">Português</a> | 
    <a href="https://zdoc.app/ru/ai-boost/awesome-ai-for-science">Русский</a> | 
    <a href="https://zdoc.app/zh/ai-boost/awesome-ai-for-science">中文</a>
  </p>
  
  <p align="center">
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="https://opensource.org/license/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/stars/ai-boost/awesome-ai-for-science.svg?style=social&label=Star" alt="GitHub stars"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/forks/ai-boost/awesome-ai-for-science.svg?style=social&label=Fork" alt="GitHub forks"></a>
  </p>
</div>

> AI 正在深刻改变科学研究的面貌——从药物研发、材料设计，到气候建模与天体物理。本仓库汇集了最优质的学习与实践资源，帮助科研人员在日常工作中用好 AI。

## 📚 目录

- [🧪 面向研究的 AI 工具](#-ai-tools-for-research)
- [📄 论文→海报 / 幻灯片 / 图文摘要](#-paperposter--slides--graphical-abstract)
- [📊 图表理解与生成](#-chart-understanding--generation)
- [🔄 论文转代码与可复现性](#-paper-to-code--reproducibility)
- [📋 科学文档处理与解析](#-scientific-documentation--parsing)
- [🧰 科研工作台与插件](#-research-workbench--plugins)
- [🕸 知识抽取与学术知识图谱](#-knowledge-extraction--scholarly-kgs)
- [🤖 科研智能体与自主工作流](#-research-agents--autonomous-workflows)
- [🏷 数据标注与整理](#-data-labeling--curation)
- [⚗ 科学机器学习](#-scientific-machine-learning)
- [📖 论文与综述](#-papers--reviews)
- [🔬 领域应用](#-domain-specific-applications)
  - [🧬 生物与医学](#-biology--medicine)
  - [⚛ 化学与材料](#-chemistry--materials)  
  - [🌌 物理与天文](#-physics--astronomy)
  - [🌍 地球与气候科学](#-earth--climate-science)
  - [🌾 农业与生态](#-agriculture--ecology)
  - [🧠 社会科学](#-social-sciences)
  - [🏗 工程与建筑环境](#-engineering--built-environment)
- [🤖 科学基础模型](#-foundation-models-for-science)
- [📈 数据集与基准](#-datasets--benchmarks)
- [💻 计算框架](#-computing-frameworks)
- [🎓 教育资源](#-educational-resources)
- [🏛 研究社区](#-research-communities)
- [📚 相关精选列表](#-related-awesome-lists)

---
## 🧪 面向科学研究的 AI 工具

### 文献与知识管理
- [Semantic Scholar](https://www.semanticscholar.org/) - AI 驱动的学术搜索（Allen AI）
- [arXiv](https://arxiv.org/) - 电子预印本与后印本开放获取仓储
- [OpenAlex](https://openalex.org/) - 开放学术论文与作者目录
- [CORE](https://core.ac.uk/) - 开放获取研究论文聚合平台
- [Connected Papers](https://www.connectedpapers.com/) - 基于引文网络与语义相似度的 AI 可视化图谱，用于探索学术论文并发现相关研究
- [PaSa (ByteDance)](https://github.com/bytedance/pasa) - 基于大语言模型的高级论文检索智能体，可自主调用检索工具、阅读论文并筛选参考文献，针对复杂学术查询给出全面准确的结果（1.5K+ stars，Apache 2.0，2024）
- [paper-search-mcp](https://github.com/openags/paper-search-mcp) - 用于从多个开放源（arXiv、PubMed、bioRxiv、Semantic Scholar、OpenAlex、CORE、Europe PMC 等）检索与下载学术论文的 MCP 服务器、CLI 与智能体技能，提供去重后的、对大模型友好的统一检索，以及优先开放获取的下载回退链路（OpenAGS，1.9K+ stars，MIT License，2025）
- [Academic Paper Search](https://github.com/wp-a/nature-academic-search) - 面向 Codex、Claude Code 与 DeepSeek 智能体的多源文献检索技能与 MCP 服务器，查询 CrossRef、PubMed、arXiv、OpenAlex 与 Europe PMC，支持去重、MeSH 支持、引文核验以及可审计的文献导出（371+ stars，MIT License，2026）
- [SixSentences](https://github.com/SixSentences/sixsentences) - 可自托管的研究工作台，将文献检索、去重、筛选、数据分析与稿件撰写整合在同一项目中，并保留可追溯的来源；布尔查询会被编译为 SQL，针对本地版本化的 Parquet 语料快照离线执行，因此同一次检索总能返回同一批记录（Apache-2.0，2026）
- [Lacuna Research MCP](https://github.com/tiptreesystems/lacuna-research-mcp) - 面向 Lacuna 的只读 MCP 服务器，Lacuna 是一个免费知识图谱，收录约 230 万篇机器学习与 AI 论文，并关联其作者、研究方向以及 25,000 余条生成的研究假设；托管端点无需账号或 API key（Tiptree Systems，MIT License，2026）
- [Scholar Feed MCP](https://github.com/YGao2005/scholar-feed-mcp) - 用于检索 60 万+ 篇 CS/AI 论文语料的 MCP 服务器，支持双向引文图谱追踪、章节级全文阅读、语义嵌入与 BibTeX 导出；可通过 npx 本地运行，或连接提供免费匿名层级的托管端点（YGao2005，14+ stars，MIT License，2026）
- [SummarizePaper](https://github.com/summarizepaper/summarizepaper) - 开源站点，可对 arXiv、bioRxiv 与 medRxiv 论文生成摘要，并提供论文问答、按领域推送的每日提醒与参考文献核查（317+ stars，MIT License，2023）
- [Paper Radar](https://github.com/Eliot5566/JEV-Paper-Radar) - 依据以通俗语言表述的研究兴趣，为每篇新出现的 arXiv、bioRxiv/medRxiv 与 PubMed 论文打分，并每日发布带排名的阅读清单，支持 HTML/CSV/JSON 导出与 RSS 订阅；内置 Claude 技能，以及基于 CLEF TAR 2019 中 12 篇 Cochrane 综述评测的系统综述筛选模式（47+ stars，MIT License，2026）
- [Knovum](https://github.com/madebyzan/knovum) - 本地优先的研究工作区，将笔记、PDF 与录音集中管理，回答会精确引用页码、段落或时间戳，且在源文件被编辑后自动将对应引用标记为过期（MIT 协议，2026）
- [paper-research](https://github.com/justluan1/paper-research) - 零依赖的 Python 3.10+ 标准库 CLI 与 SKILL.md 工作流，用于真实的论文发现（arXiv、OpenAlex、Crossref、OpenReview、Europe PMC）、1–3 跳引文滚雪球检索、撤稿检测、经核验的 7 列研究空白映射报告，以及 BibTeX/RIS/CSV/PRISMA 2020 导出，并具备确定性的草稿引用检查与 CI 中的 96 个离线单元测试（3+ stars，MIT License，2026）

### 数据分析与可视化
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 基于自然语言的对话式数据分析
- [DeepAnalyze](https://github.com/ruc-datalab/DeepAnalyze) - 首个面向自主数据科学的智能体式大模型，提供从数据到分析师级报告的端到端流水线
- [AutoViz](https://github.com/AutoViML/AutoViz) - 以最少代码实现自动化数据可视化
- [Origin MCP](https://github.com/Ge-Shun/origin-mcp) - 本地 MCP 服务器，让 AI 助手通过 COM 自动化控制 Windows 上的正版 Origin/OriginPro 安装环境：支持带测量不确定度列的加权曲线拟合、期刊宽度图表导出，并保留可编辑的 Origin 项目文件以便可复现地迭代修改图表（192+ stars，MIT License，积极维护，2026）
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 通过标准化图表规格实现安全的文本到可视化转换

### 数据标注与注释
- [Label Studio](https://github.com/heartexlabs/label-studio) - 支持多类型数据的标注与注释工具
- [Snorkel](https://github.com/snorkel-team/snorkel) - 编程式数据标注与弱监督

### 研究工作台与插件
- [Claude Scientific Skills](https://github.com/K-Dense-AI/claude-scientific-skills) - 面向 Claude AI 的 125 个以上开箱即用科学技能模块的综合合集，覆盖生物信息学、化学信息学、临床研究、机器学习与材料科学
- [GDM Science Skills](https://github.com/google-deepmind/science-skills) - Google DeepMind 官方智能体式科学技能合集，通过更好的接地与更高的 token 效率加速科研流程，整合了 AlphaGenome、AFDB、UniProt 等 30 多个数据库与工具的洞见（2026）
- [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills) - 将任意 AI 智能体转变为 AI Scientist。面向科学领域的头号 Agent Skills 库，提供 140 多个开箱即用的技能与 100 多个科学数据库，覆盖生物学、化学、医学与药物发现；兼容 Cursor、Claude Code、Codex、Antigravity 以及开放的 Agent Skills 标准（K-Dense-AI，26K+ stars，2025）
- [SciAgent-Skills](https://github.com/jaechang-hits/SciAgent-Skills) - 面向 Claude Code 与 AI 智能体的 197 个生物信息学与生命科学技能，在 BixBench 上达到 92.0% 的准确率；覆盖 RNA-seq、单细胞分析、药物发现、蛋白质组学等，驱动 OmicsHorizon（195+ stars，2026）
- [Medical Research Skills](https://github.com/aipoch/medical-research-skills) - 精选的 550 多个医学研究智能体技能库，覆盖证据分析、研究方案设计、组学与临床数据分析以及学术写作；每个技能均经 MedSkillAudit 审核，兼容 Claude Code、Codex、Open Code、OpenClaw 以及支持 SKILL.md 的智能体（AIPOCH，1.2K+ stars，MIT License，2026）
- [bioSkills](https://github.com/GPTomics/bioSkills) - 一组 SKILLS.md 合集，引导 AI 编程智能体（Claude Code、OpenAI Codex、Google Gemini、OpenCode、OpenClaw）完成常见生物信息学流程，从基础序列操作到单细胞 RNA-seq、群体遗传学等高级分析；已在 Bio-Task Bench 数据集上评测（GPTomics，969+ stars，MIT License，2026）

---

## 📄 论文→海报 / 幻灯片 / 图文摘要

### 海报生成
- [Paper2Poster](https://github.com/Paper2Poster/Paper2Poster) - 采用 Parser-Planner-Painter 架构的多智能体系统，可将 `paper.pdf` 转换为可编辑的 `poster.pptx`，在节省 87% token 的情况下优于 GPT-4o
- [mPLUG-PaperOwl](https://github.com/X-PLUG/mPLUG-DocOwl) - 用于理解与生成科学图表和图解的多模态大模型
- [VASP](https://github.com/WTHH031230/VASP) - 视觉锚定的海报生成智能体，采用语义—几何解耦：SemParser 无损提取 PDF 中的图表，VisComposer 合成经 DOM 校验的版面，输出可打印 PDF 与可编辑 PPTX；同时可直接用于 Claude Code/Codex/Cursor 的智能体技能（ICLR 2027，arXiv 2611.36048，MIT）

### 幻灯片与演示文稿生成
- [Auto-Slides](https://auto-slides.github.io/) - 多智能体将学术论文转化为高质量演示幻灯片，并支持交互式打磨
- [PPTAgent](https://github.com/icip-cas/PPTAgent) - 超越文本到幻灯片的生成，提供 PPTEval 多维评估（EMNLP 2025）
- [paper2slides](https://github.com/takashiishida/paper2slides) - 使用大模型将 arXiv 论文转换为 Beamer 幻灯片
- [PaperToSlides](https://github.com/jxtse/PaperToSlides) - AI 辅助工具，可自动将学术论文（PDF）转换为演示幻灯片
- [pdf2slides](https://github.com/ha0ranyu/pdf2slides) - 三行代码将 PDF 文件转换为可编辑幻灯片
- [SlideDeck AI](https://github.com/barun-saha/slide-deck-ai) - 基于文档或主题，与生成式 AI 协作创作 PowerPoint 演示文稿
- [AI Multi-Agent Presentation Builder](https://github.com/Azure-Samples/ai-multi-agent-presentation-builder) - 基于 Azure Semantic Kernel 的多智能体 PPT 生成参考实现
- [SlideMuse](https://github.com/helloo1568/slidemuse) - 适用于 Codex、Claude Code 和 WorkBuddy 的 Agent 技能，可将论文、PDF 与报告转化为视觉风格统一的图片式幻灯片，并按需重建为包含原生文本、表格与图表以及可独立替换图片图层的对象级可编辑 PPTX（325+ 星标，MIT 许可证，2026 年）

### 视频与媒体生成
- [Paper2Video](https://github.com/showlab/Paper2Video) - 首个面向科学论文自动生成视频的基准（NeurIPS 2025）
- [paper2video](https://github.com/mett29/paper2video) - 将 arXiv 研究论文转换为引人入胜的演示与可直接上传 YouTube 的视频

### 网站与交互内容生成
- [Paper2All](https://github.com/YuhangChen1/Paper2All) - AI 辅助流水线，遵循"Let's Make Your Paper Alive!"理念，将论文转换为交互式网站、海报与多媒体演示

### 图示与插画生成
- [PaperBanana](https://github.com/dwzhu-pku/PaperBanana) - 面向 AI 科学家的自动学术插画生成工具：借助视觉语言模型与扩散模型迭代打磨，将研究论文转换为可直接发表的图示（PKU & Google Research，6.2K+ stars，2026）
- [Iris](https://github.com/JLSteenwyk/iris) - 面向 Claude Code、Codex、Cursor 及 70 多个兼容客户端的 17 个开源科学可视化智能体技能集合（由 28 个本地 Python 脚本和 14 个测试套件提供支持），涵盖数据驱动绘图、图文摘要、示意图以及带数值校验的 Cell/Nature/Science 图表重设计；内置期刊预设、色盲无障碍审计，以及支持显式审查与遗忘的实验室级持久化图表风格记忆 (313+ stars, MIT License, 2026)

### 图表与可视化生成  
*注：关于图表理解与代码生成的综合性工具，请参见 [📊 图表理解与生成](#-chart-understanding--generation) 一节*

---

## 📊 图表理解与生成

### 图表到代码与可复现性
- [ChartCoder (ACL 2025)](https://aclanthology.org/2025.acl-long.363/) - 用于图表到代码生成的多模态大模型；7B 模型优于更大的开源多模态大模型
- [ChartAssistant / ChartAst (ACL 2024)](https://github.com/OpenGVLab/ChartAst) - 用于图表理解与推理的通用模型
- [Chart-to-Text Datasets](https://github.com/vis-nlp/Chart-to-text) - 用于训练图表描述能力的大规模图表摘要数据集
- [StructEval (TMLR 2025)](https://github.com/TIGER-AI-Lab/StructEval) - 用于评估大模型生成的结构化输出（Matplotlib、Vega、SVG、TikZ 与 Web UI 代码）的基准，采用基于渲染与视觉一致性的检查（[paper](https://openreview.net/forum?id=buDwV7LUA7)，TIGER-AI-Lab）

### 科学可视化工具
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 通过标准化图表规格实现安全的文本到可视化转换
- [AutoViz](https://github.com/AutoViML/AutoViz) - 以最少代码实现自动化数据可视化
- [PlotlyAI](https://plotly.com/ai/) - AI 辅助的数据可视化与仪表板创建
- [Flint (Microsoft)](https://github.com/microsoft/flint-chart) - 一种可视化中间语言，让 AI 智能体以简洁、人类可编辑的规格生成表达力强且精致的图表；同一输入可编译为面向 Vega-Lite、ECharts 与 Chart.js 的 30 多种图表类型，并提供用于智能体集成的 MCP 服务器（1.9K+ stars，MIT License，2026）

---
## 🔄 论文转代码与可复现性

### 自动化代码生成
- [Paper2Code](https://github.com/going-doer/Paper2Code) - 把机器学习研究论文自动转化为可运行实现的代码生成工具（4.5K+ stars，2025）
- [Paper2Agent](https://github.com/jmiao24/Paper2Agent) - 多智能体系统，可自动把研究论文转变为交互式 AI 智能体，包含 MCP 服务器生成、教程自动检测与基准抽取（2.2K+ stars，MIT License，2025）
- [AutoP2C](https://arxiv.org/abs/2504.20115) - 从学术论文生成可运行仓库的 LLM 智能体框架
- [ResearchCodeAgent](https://arxiv.org/abs/2504.20117) - 用于研究方法自动化编码的多智能体系统
- [ToolMaker](https://huggingface.co/papers/2502.11705) - 把带代码的论文转化为可调用的智能体工具
- [celsus](https://github.com/0ywfe/celsus) - 用于自动复现核查的 LLM 工作流：读取 arXiv 论文的 LaTeX 源码，把论文中报告的每个数字抽取为带类型的规范，在沙箱内用公开数据重建分析，并以通俗语言给出结论（稳健／部分一致／失败／无法核查）；模型无关，可接任意 chat completions 端点，默认 Meta Muse（每次约 35 分钟、约 1.30 美元；7+ stars，AGPL-3.0，2026）

### 实验自动化
- [BioProBench](https://huggingface.co/datasets/GreatCaptainNemo/BioProBench) - 用于自动评估 LLM 在生物实验方案与流程理解方面表现的综合性基准
- [Alhazen](https://chanzuckerberg.github.io/alhazen/) - 从科学文献中抽取实验元数据与实验方案信息
- [Abaqus Agent](https://github.com/Tomsabay/abaqus_agent) - 面向 Abaqus FEA 的本地仿真问答、基于物理的契约回归与 AI 驱动自动化工作台，可将工程规范转化为可复现求解的模型，并配有确定性校验关卡，宁可拒绝可疑回答也不输出（29+ stars，AGPL-3.0，2026）

---

## 📋 科学文档处理与解析

### 高性能文档处理
- [MinerU (2024/2025)](https://github.com/opendatalab/MinerU) - 12 亿参数的 SOTA 多模态文档解析器，性能超过 GPT-4o，可将 PDF 转为适合 LLM 使用的 Markdown/JSON
- [MinerU-Diffusion (OpenDataLab, ECCV 2026)](https://github.com/opendatalab/MinerU-Diffusion) - 面向文档的扩散式 OCR 框架，以块级并行扩散解码取代自回归解码，实现科学 PDF 的高精度文本识别（613+ stars，MIT License）
- [OpenDataLoader PDF (OpenDataLoader, 2025)](https://github.com/opendataloader-project/opendataloader-pdf) - 面向 AI 就绪数据的开源 PDF 解析器，可将 PDF 转为 Markdown/JSON/HTML/Tagged PDF，具备版面分析与阅读顺序识别；凭借确定性边界框与混合 AI 模式在抽取类基准中排名第一（26K+ stars，Apache 2.0）
- [PDF-Extract-Kit (2024)](https://github.com/opendatalab/PDF-Extract-Kit) - 综合性工具包，提供版面检测、公式识别与 OCR 的高质量 PDF 内容抽取能力
- [Docling (IBM, AAAI 2025)](https://research.ibm.com/publications/docling-an-efficient-open-source-toolkit-for-ai-driven-document-conversion) - 支持多格式（PDF/DOCX/PPTX/HTML/图片）转结构化数据（Markdown/JSON），具备版面重建以及表格与公式还原能力
- [Nougat (Meta AI)](https://github.com/facebookresearch/nougat) - 面向学术文档的神经光学理解模型，可把科学 PDF 转为 Markdown 并支持数学公式
- [olmOCR (AllenAI)](https://github.com/allenai/olmocr) - 把学术 PDF 线性化为适合 LLM 使用的文本，精度高、结构保真度好，针对科学文献抽取做了优化
- [PaddleOCR 3.0 (2024/2025)](https://github.com/PaddlePaddle/PaddleOCR) - 先进 OCR，通过 PP-StructureV3 提供文档解析，精度提升 13%，支持 80 多种语言
- [PP-DocLayoutV4](https://github.com/omnidocai/PP-DocLayoutV4) - 官方 PaddlePaddle PP-DocLayoutV4 文档版面模型的跨平台推理移植版（25 类、四点框与基于关系的阅读顺序），可通过 Python CLI/API 在 ONNX Runtime（CPU/CUDA/DirectML/MIGraphX）、OpenVINO 或 PaddlePaddle 上运行，并提供并行的 Rust crate 与 JSON/可视化输出；在 470 页 arXiv 与 DocLayNet 页面上复现官方 Paddle Inference 区域，零丢失、零新增、零重分类框，在 V100/Xeon 上相对 PaddleX 的 PP-DocLayoutV3 基线达到 1.32x/1.42x 吞吐量，发布于 PyPI 与 crates.io（2+ stars，Apache-2.0，2026）
- [Unstructured](https://github.com/Unstructured-IO/unstructured) - 生产级 ETL，可将复杂文档转换为结构化格式，提供开源 API
- [Marker](https://github.com/datalab-to/marker) - 高精度 PDF→Markdown/JSON/HTML 转换，专长于表格、公式与代码块，并附基准测试脚本
- [Chandra OCR 2 (datalab.to, 2026)](https://github.com/datalab-to/chandra) - 现代 OCR 模型，可将图片与 PDF 转为版面高度保真的结构化 HTML/Markdown/JSON，在复杂表格、手写笔记、数学公式、表单以及 90 多种语言上表现突出；在外部 olmOCR 基准中领先，并提供可通过 pip 安装的 `chandra-ocr` 包，支持本地 HuggingFace 推理与 vLLM 服务端推理（datalab.to，Marker 背后的团队，12.5K+ stars，Apache 2.0 代码／OpenRAIL-M 模型许可）
- [ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc) - 开源文档解析器，可将 PDF、扫描件与 Office 文件转换为带分块边界框来源引用的 Markdown、JSON 和表格，通过 Python 库、CLI、MCP 服务器或 Reducto 兼容 API 将本地版面/OCR 引擎与可插拔云端或本地视觉模型结合；在 olmOCR-bench 上取得 85.4 分，在 ExtractBench 研究论文上达到 68.4% 值召回率（12+ 星标，Apache 2.0，2026 年）
- [InkProof (2026)](https://github.com/nazeeh111/inkproof) - 面向科学表格与档案表格的本地优先转录校验工具包，利用字体图集模板自适应与像素级反事实核查，对照原始页面像素审计 OCR 识别结果，捕捉 PP-OCRv6 与 Tesseract 同时判错的共性识别错误（如漏掉小数点）；附带本地复核工作台、Python API、CLI 及可复现的历史文档基准测试集（Apache 2.0）
- [S2ORC doc2json (AllenAI)](https://github.com/allenai/s2orc-doc2json) - 面向数百万篇论文的 PDF/LaTeX/JATS 大规模解析为标准 JSON
- [GROBID](https://github.com/kermitt2/grobid) - 从科学文档中抽取结构化元数据的机器学习软件
- [Science-Parse / SPv2 (AllenAI)](https://github.com/allenai/science-parse) - 把科学论文解析为结构化字段（标题/作者/章节/参考文献）

### 生产流水线与数据准备
- [IBM Data Prep Kit: PDF→Parquet](https://ibm.github.io/data-prep-kit/transforms/language/pdf2parquet/) - 面向科学文档的大规模摄取流水线，提供优化配置
- [Mozilla document-to-markdown](https://github.com/mozilla-ai/document-to-markdown) - 基于 Docling 的解析工具，附 UI/CLI 演示，便于快速原型验证

### 图表抽取
- [PDFFigures2](https://github.com/allenai/pdffigures2) - 从科学 PDF 中抽取插图、表格、图注与章节标题
- [TableBank](https://github.com/doc-analysis/TableBank) - 用于表格检测与识别的大规模数据集，并提供预训练模型

### 科学文本处理与 NLP
- [scispacy (AllenAI)](https://github.com/allenai/scispacy) - 面向科学与生物医学文档的完整 spaCy 流水线与模型，支持命名实体识别、缩写消解以及 UMLS 关联，用于科学文献文本挖掘（1.9K+ stars，Apache 2.0）

### 科学文献 RAG 与分析
- [PaperFold](https://github.com/chenxiachan/paperfold) - arXiv 阅读器，提供从总览到逐字摘录的五级语义缩放、AI 摘要以及逐段链接的回答；可把论文、网页、文件与 AI 回答折叠为结构化的细节层级（781+ stars，Apache 2.0，2026）
- [PaperQA2](https://github.com/future-house/paper-qa) - 面向科学 PDF 的高精度 RAG，支持引用支撑、智能体式 RAG 与矛盾检测
- [OpenScholar](https://github.com/AkariAsai/OpenScholar) - 检索增强的语言模型，可从 4500 万篇论文中综合科学文献，达到专家级引用准确率，并在 ScholarQABench 上超过 GPT-4o 5%（Nature 2026，UW & Ai2）
- [Valsci](https://github.com/bricee98/Valsci) - 可自托管的科学论断核验与文献检索工具，结合 Semantic Scholar 检索、文献计量评估与基于 LLM 的证据综合，支持规模化验证流程
- [paper-reviewer](https://github.com/deep-diver/paper-reviewer) - 从 arXiv 论文生成全面综述，并转化为博客文章
- [STORM](https://github.com/stanford-oval/storm) - LLM 智能体系统，可通过多视角提问、网页检索与带引用的报告生成，从零综合出维基百科式的长篇研究文章；附带 Co-STORM 扩展，支持人机协同的知识工作（Stanford OVAL，NAACL 2024 & EMNLP 2024）

---

## 🧰 科研工作台与插件

### 交互式研究环境
- [BrainPilot](https://github.com/NeuroAIHub/BrainPilot) - 面向脑科学研究的开源多智能体研究平台，由统筹的 PI 智能体指挥文献调研、研究设计、编程、数据分析、写作与审计等专家智能体，具备可配置的模型提供商、可扩展的技能与工具、人工监督以及可检查的 Graph of Trace；支持自托管，也可选用托管云服务（NeuroAIHub，1.1K+ stars，AGPL-3.0，2026）
- [Jupyter AI (JupyterLab Extension)](https://github.com/jupyterlab/jupyter-ai) - 官方 Jupyter 扩展，提供 `%%ai` 魔法命令与侧边栏聊天助手，可接入多个模型提供商与本地推理
- [Notebook Intelligence (NBI)](https://github.com/notebook-intelligence/notebook-intelligence) - 面向 JupyterLab 的 AI 编程助手，具备智能体模式，支持任意 LLM 提供商（2025+）
- [Google Colab AI Features](https://colab.research.google.com/) - 为数据科学与研究笔记本提供内置 AI 支持
- [OpenAI4S](https://github.com/PKU-YuanGroup/OpenAI4S) - 复刻 Claude Science 的开源科研智能体与工作台融合方案：以 JSON 驱动工具调用，连接常驻的 Python/R 代码即行动内核，内置 604 项科学技能、MCP 连接器、沙箱内本地执行，并支持多家 LLM 提供商，覆盖端到端科研流程（PKU–YuanKong Intelligence，377+ stars，MIT License，2026）
- [OpenBioMed](https://github.com/PharMolix/OpenBioMed) - 生物医学 AI 开源平台，将多模态基础模型（BioMedGPT、PharmolixFM、LangCell）与智能体工作流以及 45 项以上 Claude Code 技能结合，覆盖药物研发、蛋白质工程与单细胞组学分析（PharMolix & Tsinghua AIR，1K+ stars，2023-2026）
- [AutoR](https://github.com/AutoX-AI-Labs/AutoR) - 以人为本的研究操作系统，配备终端优先的 harness 与本地浏览器工作台，通过九阶段流程、人工审批关卡、续跑与回滚控制，以及面向发表的手稿打包，把研究工作转化为可复现、基于产物的运行记录（1K+ stars，2026）
- [Dr. Claw (EMNLP 2026 System Demonstration)](https://github.com/OpenLAIR/dr-claw) - 完整的本地 AI 研究工作空间，支持文献综述、想法生成、实验、学术写作与研究产物制作（OpenLAIR，1.2K+ stars，2026）
- [ScholarAIO](https://github.com/ZimoLiao/scholaraio) - 与智能体无关的研究基础设施，为 AI 智能体提供结构化科研工作区，支持深度 PDF 解析、语义与关键词混合文献检索、引用图分析、主题探索以及学术写作流程；可直接对接 Claude Code、Codex、Cursor、Cline 与 AgentSkills.io（530+ stars，MIT License，2026）
- [BioMCP](https://github.com/genomoncology/biomcp) - 生物医学 MCP 服务器，整合 PubMed/Europe PMC 文献检索、以基因/变异/药物/疾病/通路/蛋白为轴的实体透视、本地研究分析，以及与 Claude Code/Codex 的集成，服务智能体式生物医学研究（531+ stars，MIT License，2025-2026）
- [MATLAB Agentic Toolkit](https://github.com/matlab/matlab-agentic-toolkit) - MathWorks 官方工具包，通过 MATLAB MCP Server 与精选技能把 AI 智能体接入 MATLAB，在 Claude Code、GitHub Copilot、OpenAI Codex 与 Gemini CLI 中实现可靠的工程与科研流程，包括地道代码生成、测试与错误诊断（686+ stars，BSD-3-Clause，2026）
- [BioNeMo Agent Toolkit (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-agent-toolkit) - 借助 NVIDIA 的 BioNeMo 技能把任意 AI 智能体变成生命科学专家，支持药物研发、蛋白质工程与生物分子设计的智能体工作流（329+ stars，Apache 2.0 / CC-BY-4.0，2026）
- [open-science](https://github.com/ai4s-research/open-science) - 面向科学家的本地开源 AI 工作台，是 Claude Science 的开源替代方案（由本清单维护者 ai4s-research 出品；TypeScript，MIT，2026）
- [OpenScience (Synthetic Sciences)](https://github.com/synthetic-sciences/openscience) - 面向科学研究的开源 AI 工作台，可自动化整个研究循环——文献综述、假设生成、代码编写、实验执行、数据库查询与报告生成——提供 290 多项技能、专业研究智能体以及基于浏览器的工作区（1453+ stars，Apache 2.0，2026）
- [Claude Scholar](https://github.com/Galaxy-Dawn/claude-scholar) - 面向学术研究与软件开发的半自动研究助手，在构思、编程、实验、写作与发表各环节支持 Claude Code、Codex CLI、Kimi Code CLI 与 OpenCode（Galaxy-Dawn，4.5K+ stars，MIT License，2026）
- [K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok) - 免费开源的本地桌面 AI 研究助手，可把自然语言请求转化为真实的数据分析、文献检索、插图生成与手稿审阅；内置 149 项科学技能、326 个工作流模板与 229 个数据库，覆盖基因组学、蛋白质组学、药物研发与材料科学，并提供实时实验记录、60 多种科学文件预览与 LaTeX 编辑（K-Dense-AI，908+ stars，MIT License，2026）
- [Science Superpowers (K-Dense-AI)](https://github.com/K-Dense-AI/science-superpowers) - 面向 AI 研究智能体的可组合计算科学方法技能，聚焦预注册、可复现工作区与红队审查，以防范 p-hacking 与 HARKing；无第三方依赖，可在任意智能体 harness 与 POSIX shell 中运行（281+ stars，MIT License，2026）
- [Wisp Science](https://github.com/xuzhougeng/wisp-science) - 开源本地优先的桌面 AI 科研工作台，支持 Python/R 科学计算、MCP 生物信息学工具、SSH/WSL/GPU 运行环境以及 OpenAI/Anthropic 模型（857+ stars，2026）
- [Academic Research Skills (ARS)](https://github.com/Imbad0202/academic-research-skills) - 覆盖学术全流程的 Claude Code 技能套件，从深度调研与论文撰写，到多视角同行评审、修改与定稿；内置多智能体团队、PRISMA 系统综述、文风校准、逐条论断的引用核查、诚信关卡与人机协同保障（38K+ stars，CC BY-NC 4.0，2026）
- [Qinyan Academic Skills](https://github.com/LeonChaoX/qinyan-academic-skills) - 精心整理的多语种库，收录 182 项可安装的 AI 智能体技能，覆盖学术研究全场景——从文献调研到学术写作、基金申请、生物信息学、药物研发、临床研究、机器学习与数据分析（779+ stars，MIT License，2026）
- [Research Agent Skills](https://github.com/KalarisLabs/research-agent-skills) - 280 多项开源智能体技能，覆盖研究生命周期——文献综述、假设提出、实验设计、数据分析、论文写作、引用核查与同行评审——适用于 Claude Code、Codex、Cursor、Gemini CLI 及任意 Agent Skills harness（KalarisLabs，70+ stars，2026）
- [SkillOpt (Microsoft, 2026)](https://github.com/microsoft/SkillOpt) - 文本空间优化器，把智能体的技能文档视为冻结 LLM 的可训练参数，通过带评分的 rollout 与留出验证关卡，迭代改进可复用的自然语言技能；包含用于夜间自我演化的 SkillOpt-Sleep，并提升了 Claude Code、Codex、Copilot 与直接对话式 harness 的准确率——一件用于演进科学智能体技能工作流的元工具（15.5K+ stars，MIT License，PyPI）
- [Open Science (AIPOCH)](https://github.com/aipoch/open-science) - 面向可复现科学发现的开源、本地、与模型无关的 AI 科研工作台；可执行 Python/R 笔记本、检索网页、调用科学数据连接器，并在自托管桌面工作区中生成可检查的报告、表格与插图（1.5K+ stars，Apache 2.0，2026）
- [OmicsClaw](https://github.com/TianGzlab/OmicsClaw) - 面向多组学分析的本地对话式 AI 研究伙伴，提供 CLI、桌面应用与 95 项以上可复现技能；原始数据保留在本地，自然语言请求会被路由到 Python/R/CLI 工具，并具备持久记忆、自主分析路径与多方法共识流程（TianGzlab，155+ stars，Apache 2.0，2026）
- [MedgeClaw](https://github.com/xjtulyc/MedgeClaw) - 面向生物医学的开源 AI 研究助手：通过对话即可执行 RNA-seq、药物研发、临床分析等任务；基于 OpenClaw 与 Claude Code 构建，内置 140 项 K-Dense 科学技能、实时仪表盘以及与 RStudio/JupyterLab 的集成（xjtulyc，669+ stars，2026）
- [Orkas](https://github.com/Orkas-AI/Orkas) - 开源（MIT）本地桌面 AI 团队，其 Commander 会把目标拆解为任务，并统筹 16 个内置专家智能体以及 Claude Code、Codex、OpenCode 等智能体 CLI，支持项目、定时自动化、连接器，并提供免费的 macOS/Windows 应用（9K+ stars，2026）
- [ScienceDiscovery (openJiuwen)](https://github.com/openJiuwen-ai/sciencediscovery) - 开源、本地优先的一体化 AI 科研工作空间，智能体可阅读文献、编写并运行代码以及开展具备端到端溯源的实验：科学 MCP 连接器无需对接 API 即可获取论文与数据集，拖入 PDB 文件可打开交互式 Mol* 三维结构视图，自演化（RSI）产物调优通过留出验证与回滚自动优化程序和参数，且每条论断均可追溯至生成它的运行记录、数据集与代码——支持沙箱化的 Python/R/shell 执行，并将模型密钥保留在用户本地机器上（openJiuwen，325+ stars，Apache 2.0，2026）
- [AutoSci (PKU-DAIR, arXiv 2026)](https://github.com/PKU-DAIR/AutoSci) - 以记忆为核心的开源科研 Agent，在统一的持久化研究空间内覆盖完整科研生命周期：每一篇精读论文、验证的想法、发起的实验与撰写的草稿均通过结构化本地 Markdown 知识库及技能套件（SciMem/SciFlow/SciDAG/SciEvolve）跨项目沉淀，并通过可视化 Research Tree 追踪项目如何分叉至多个竞争方向及胜出路径为何占优；覆盖文献检索与精读、灵感构思、实验设计、在自有实验室服务器与 Slurm 集群上执行（支持接入自有 Claude Code/Codex/Kimi Code/Antigravity 订阅）、结果分析、图表绘制、论文撰写与 Rebuttal（PKU-DAIR，1.7K+ Stars，MIT License，2026）

### 文献管理插件
- [llm-for-zotero](https://github.com/yilewang/llm-for-zotero) - 深度集成到 Zotero 的研究智能体系统，具备智能体模式、技能、多模型后端（OpenAI 兼容、Claude Code、WebChat、Codex）以及 MinerU PDF 解析，支持文献问答、摘要、插图核查与来源比对（1.3K+ stars，2026）
- [PapersGPT for Zotero](https://github.com/papersgpt/papersgpt-for-zotero) - 在 Zotero 中对多份 PDF 进行对话、检索与引用，可使用商用模型或本地模型（Ollama），并支持 MCP
- [Zotero-GPT (MuiseDestiny)](https://github.com/MuiseDestiny/zotero-gpt) - 经典开源插件，可在 Zotero 内直接进行文档问答与摘要
- [Better BibTeX for Zotero](https://retorque.re/zotero-better-bibtex/) - 引用键的高级管理与 LaTeX 集成

### 学术写作与协作
- [Notion AI](https://www.notion.so/product/ai) - AI 辅助的研究笔记与知识管理
- [Obsidian Smart Connections](https://github.com/brianpetro/obsidian-smart-connections) - AI 驱动的笔记关联与研究图谱导航
- [Research Rabbit](https://www.researchrabbit.ai/) - AI 驱动的文献发现与研究网络图谱
- [SciWrite](https://github.com/labarba/sciwrite) - 用于 AI 辅助科学手稿修改的智能体技能，提炼自斯坦福课程 *Writing in the Sciences*，依次从清晰度、语气、结构、一致性与诚信五个方面进行编辑把关（2026）
- [PaperSpine](https://github.com/WUBING2023/PaperSpine) - 面向 Claude Code、Codex、OpenClaw 与 Hermes CLI 的动机驱动学术写作系统，从优秀论文中学习，构建有证据意识的中心论点蓝图，并通过修订矩阵与 LaTeX 安全审计来打磨手稿（4.9K+ stars，MIT License，2026）
- [Claude Prism](https://github.com/delibae/claude-prism) - 基于 Claude 的离线优先科学写作环境，把 LaTeX、Python 与 100 多项科学技能结合，支持本地执行、Zotero 集成与隐私优先设计（2026）
- [ScholarCopilot (COLM 2025)](https://github.com/TIGER-AI-Lab/ScholarCopilot) - 开放（Qwen2.5-7B）学术写作助手，联合训练检索与生成，并学习输出 `[RET]` 标记，从 50 万篇论文语料中检索并插入精准引用，支持一键生成 BibTeX；随开放数据、模型权重与 HuggingFace 在线演示一同发布（TIGER-AI-Lab，253+ stars，MIT License，2025）

---

## 🕸 知识抽取与学术知识图谱

### 知识图谱构建
- [iText2KG](https://github.com/AuvaLab/itext2kg) - 使用 LLM 增量构建知识图谱，包含实体抽取与 Neo4j 可视化
- [GraphGen](https://github.com/open-sciencelab/GraphGen) - 面向 LLM 微调的知识图谱驱动合成数据生成，在科学问答（GPQA-Diamond）与数学推理（AIME）上表现强劲
- [KoPA](https://github.com/zjukg/KoPA) - 结构感知的前缀适配，用于把 LLM 与知识图谱结合（ACM MM 2024）
- [Scholarly KGQA](https://arxiv.org/abs/2311.09841) - 基于 LLM 的学术知识图谱问答（ArXiv 论文）
- [SciAtlas](https://github.com/zjunlp/SciAtlas) - 大规模知识图谱与可通过 pip 安装的客户端，面向基于文献的自动化科学研究，关联论文、作者、机构、发表venue、关键词、引用，以及覆盖医学、社会科学、工程、计算机科学、材料科学等领域的四层研究分类体系（ZJU NLP，arXiv 2026，136+ stars，MIT License）

### 知识图谱资源
- [Awesome-LLM-KG](https://github.com/RManLuo/Awesome-LLM-KG) - 汇集 LLM 与知识图谱结合相关研究的综合合集

---
## 🤖 科研智能体与自主工作流

### 自主科研系统（2023-2025 突破）
- [FunSearch (DeepMind, Nature 2023)](https://github.com/google-deepmind/funsearch) - 首个通过将大模型与进化搜索结合而产生新颖且可验证科学发现的系统，解决了组合数学中的开放问题（cap set 问题）并发现了更快的矩阵乘法算法
- [AlphaTensor (DeepMind, Nature 2022)](https://github.com/google-deepmind/alphatensor) - 强化学习智能体，通过张量分解博弈发现可证明正确且更快的矩阵乘法算法，找到 4x4 矩阵的 47 次乘法算法（优于 Strassen 1969 年的 49 次），并公开了 14,236 个以上互不等价的分解及 GPU 基准测试脚本（Google DeepMind，2.9K+ stars，Apache 2.0）
- [AlphaDev (DeepMind, Nature 2023)](https://github.com/google-deepmind/alphadev) - 深度强化学习智能体，把算法发现转化为单人游戏，从零发现基础算法；为短序列发现可证明正确、最高快 70% 的新排序例程以及改进的哈希算法；其排序例程已被纳入数百万开发者使用的 LLVM libc++ 标准库（Google DeepMind，官方代码，740+ stars，Apache 2.0）
- [AlphaEvolve (Google DeepMind, 2025)](https://github.com/google-deepmind/alphaevolve) - DeepMind 进化式编码智能体的官方最小实现，将大模型与自动评估配对用于科学与算法发现；随发布附有 AlphaEvolve 发现的矩阵乘法指数新上界（经理性算术严格验证）、15 个开放数学问题（cap set、圆 packing、Erdős 最小重叠、Heilbronn、kissing number）的已验证解 Colab，以及矩阵乘法张量秩分解（90+ stars，Apache 2.0，2026）
- [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) - AlphaEvolve 进化式编码智能体范式的开源实现，让大模型通过迭代进化自主发现并优化算法，复现了 DeepMind 突破性矩阵乘法发现背后的思路（6.2K+ stars，2025）
- [Darwin Gödel Machine (Sakana AI)](https://github.com/jennyzzt/dgm) - 开放式自我改进智能体，迭代重写自身代码库并在编码基准（SWE-bench、Polyglot）上实证检验每次变异，展示出智能体提升自身改进能力的开放式演化，并分化为多样的专家群体（arXiv 2505.22954，2.3K+ stars，Apache 2.0，2025）
- [SkyDiscover](https://github.com/skydiscover-ai/skydiscover) - 面向 AI 驱动的科学与算法发现的模块化框架，为在 200 多个优化任务上实现、运行和公平比较发现算法提供统一接口；提出 AdaEvolve 与 EvoX 自适应／进化算法，并原生支持 OpenEvolve、GEPA 与 Harbor 格式基准（skydiscover-ai，568+ stars，Apache 2.0，2026）
- [EvoMaster (SJTU SAI, arXiv 2026)](https://github.com/sjtu-sai-agents/EvoMaster) - 面向规模化智能体科研的基础性自动研究智能体框架，提供模块化智能体构建、运行级自我进化以及多个 SciMaster 领域智能体（ML-Master、X-Master、Browse-Master）；在 OpenAI Frontier Science Benchmark 等权威基准上优于通用智能体（206+ stars，Apache 2.0，2026）
- [Virtual Lab (Stanford Zou Group, Nature 2025)](https://github.com/zou-group/virtual-lab) - AI 与人协作的研究平台，人类研究者通过团队会议与单独会议同 LLM 智能体团队合作开展科研；已通过设计新型 SARS-CoV-2 纳米抗体并完成湿实验验证得到展示
- [AI Co-Scientist (Google DeepMind, Nature Medicine 2026)](https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/) - 多智能体 AI 研究伙伴，与科学家共同生成、评审、排序并演化研究假设，已在生物医学等领域完成实验验证（2026）
- [Hyra (Tencent Hunyuan, 2026)](https://hy.tencent.com/research/hyra) - 混元研究智能体，面向 AI4Science、数学与工程领域的自主开放式发现，公开了自相关常数、Erdős 问题、PARP1 对接、量子比特路由与创纪录 packing 问题的可复现解法产物（[Hyra-results](https://github.com/Tencent-Hunyuan/Hyra-results)，112+ stars，Apache 2.0）
- [The AI Scientist (SakanaAI)](https://github.com/SakanaAI/AI-Scientist) - 首个完全自主的开放式科学发现系统及其官方实现：假设→实验→写作→评审模拟（13.8K+ stars，2024）
- [The AI Scientist v2 (SakanaAI)](https://github.com/SakanaAI/AI-Scientist-v2) - 第二代全自主科学发现系统的官方实现，在原始版本基础上引入智能体树搜索并降低模板依赖，实现了 workshop 级别的论文录用（6.7K+ stars，2025）
- [The AI Scientist v3 (SakanaAI, 2026)](https://github.com/SakanaAI/AI-Scientist-v3) - Agentic Scientist：以六个阶段编排编码智能体（通过 Headless CLI 调用 `claude`、`codex`、`cursor`、`opencode`、`gemini`、`pi`）作为 AI 科学家，把任务描述转化为想法、实验、消融、密封式最终评估、事后分析与成稿论文；Docker 隔离的智能体运行、GPU 任务预设与 Hydra 配置让同一实验可在不同智能体与模型上重复（arXiv 2610.18933，756+ stars，Apache 2.0）
- [The AI Scientist v1 (2024)](https://arxiv.org/abs/2408.06292) - 首个完全自主的研究系统：假设→实验→写作→评审模拟
- [The AI Scientist v2 (2025)](https://arxiv.org/abs/2504.08066) - 引入智能体树搜索、降低模板依赖，首篇 workshop 级别录用论文
- [FAROS (OpenNSWM-Lab)](https://github.com/OpenNSWM-Lab/FAROS) - 基础自动研究操作系统：以蓝图驱动的运行时，编排从想法生成、实验到论文写作与同行评审的 AI 研究流程（OpenNSWM-Lab，2.4K+ stars，2026）
- [DeepScientist](https://github.com/ResearAI/DeepScientist) - 首个在前沿 AI 任务上逐步超越人类 SOTA 的系统（分别提升 183.7%、1.9%、7.9%），实现长达一个月的自主发现，消耗 20,000+ GPU 小时
- [ASI-Arch (GAIR-NLP, arXiv 2025)](https://github.com/GAIR-NLP/ASI-Arch) - 面向模型架构发现的自主多智能体研究回路，在 20,000 GPU 小时内运行 1,773 次实验，产出 106 个最先进的线性注意力架构，超越 Mamba2、DeltaNet 等人工设计基线（1.1K+ stars，Apache 2.0）
- [Kosmos](https://github.com/jimmc414/Kosmos) - 扩展自主性的 AI 科学家，支持 200 个并行智能体推演、42K 行代码执行、每次运行分析 1.5K 篇论文，达到 79.4% 准确率并取得 7 项科学发现（Edison Scientific）
- [AlphaResearch](https://github.com/answers111/alpha-research) - 自主算法发现系统，结合进化搜索与同行评审奖励模型，在圆 packing 问题上取得已知最佳性能
- [AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) - 从想法到论文的全自主研究系统，具备多智能体辩论、引文核验与 OpenClaw 集成（11K+ stars，2026）
- [ARIS (Auto-Research-In-Sleep)](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) - 纯 Markdown 的轻量技能，用于自主机器学习研究，包含跨模型评审回路、想法发现与实验自动化；无框架锁定，可与 Claude Code、Codex、OpenClaw 或任意 LLM 智能体配合（12.8K+ stars，MIT License，2026）
- [Arbor](https://github.com/RUC-NLPIR/Arbor) - 通用自主研究智能体，通过生长假设树来优化任意可度量任务，在相同算力预算下于 BrowseComp、Terminal-Bench 2.0、数学推理与 MLE-Bench Lite 上以 2.5 倍优势超越 Claude Code 与 Codex；支持原生 CLI、免密钥的 Claude Code/Codex 集成与 MCP 工具服务器（RUC-NLPIR，866+ stars，Apache 2.0，2026）
- [NanoResearch](https://github.com/OpenRaiser/NanoResearch) - 端到端自主 AI 研究引擎，把想法变成完整的 LaTeX 论文：将真实计算实验派发到本地 GPU 或 SLURM 集群，收集实际结果，生成图表并撰写有数据支撑的稿件，而非大模型臆造（OpenRaiser，1.5K+ stars，MIT License，2026）
- [ScienceClaw](https://github.com/beita6969/ScienceClaw) - 基于 OpenClaw 的自进化 AI 研究同事，拥有覆盖 28 个以上学科的 285 个以上运行时自适应技能、跨会话的持久研究记忆与零幻觉引文协议；智能体可根据研究模式自主编写新的 SKILL.md 文件而无需重新部署（828+ stars，MIT License，2026）
- [ai4s-skills](https://github.com/ai4s-research/ai4s-skills) - 面向 AI4S 工作流的智能体技能（SKILL.md + 确定性工具），涵盖选题探索、文献综述、可运行实验、可发表论文与诚信审计，每条引文与数字都可溯源（由本列表维护者 ai4s-research 出品；MIT，2026）
- [Denario (AstroPilot-AI, Agents4Science 2025)](https://github.com/AstroPilot-AI/Denario) - 模块化多智能体科研助手，可跨 10 个以上学科自动化想法生成、文献综述、方法设计、Docker 内代码执行、可视化、LaTeX 论文写作与同行评审模拟；NeurIPS 2025 Fair Universe 竞赛冠军（573+ stars，GPL-3.0，2025-2026）
- [AI-Researcher](https://github.com/HKUDS/AI-Researcher) - 从文献综述→假设→算法实现→发表级写作的自主流水线，并配有 Scientist-Bench 评测
- [Agent Laboratory](https://agentlaboratory.github.io/) - 覆盖完整研究周期的多智能体工作流，配合 AgentRxiv 实现累积式发现
- [AIDE (WecoAI, arXiv 2025)](https://github.com/WecoAI/aideml) - 大模型驱动的机器学习工程智能体，使用智能体树搜索自主起草、调试并基准测试机器学习代码；在 OpenAI 的 MLE-Bench（75 个 Kaggle 竞赛）上获得的奖牌数是表现最好的线性智能体的 4 倍（1.3K+ stars，MIT License）
- [RD-Agent (Microsoft)](https://github.com/microsoft/rd-agent) - 开源的大模型驱动研发智能体框架，通过自动研究、开发与演化实现数据驱动 AI 方案的自动化构建；以研究者—开发者双智能体在 MLE-Bench 上取得开源最佳表现，支持研究副驾、数据挖掘、Kaggle 与量化研发流程（13.6K+ stars，MIT License，2025-2026）
- [CodeScientist (AllenAI)](https://github.com/allenai/codescientist) - 端到端半自动科学发现系统，通过"大模型作为变异器"对科学文章与代码示例进行设计、迭代与分析基于代码的实验；在容器中自动创建、运行并调试实验代码，并撰写元分析报告（339+ stars，Apache 2.0）
- [InternAgent](https://github.com/Alpha-Innovator/InternAgent) - 跨 12 项科学任务、从假设到验证的闭环多智能体系统，在 MLE-Bench 上排名第一（36.44%）
- [freephdlabor](https://github.com/ltjed/freephdlabor) - 首个完全可定制的开源多智能体框架，以动态工作流自动化从想法构思到 LaTeX 论文的完整研究生命周期
- [AutoScientists (Harvard MIMS, arXiv 2026)](https://github.com/mims-harvard/AutoScientists) - 面向长周期计算科学实验的去中心化自组织 AI 智能体团队；智能体在消耗算力前相互评审提案，并共享成功与失败以避免重复探索，在 BioML-Bench 上提升 8.33%，nanoGPT 优化提速 1.9 倍，ProteinGym ACE2-Spike 提升 12.5%（425+ stars，2026）
- [ToolUniverse](https://github.com/mims-harvard/ToolUniverse) - 通过 600 多个科学工具把任意 LLM 转变为研究系统，让 AI 科学家走向普及（Harvard MIMS）
- [LabClaw](https://github.com/wu-yc/LabClaw) - 面向生物医学 AI 智能体的技能操作层，提供跨 7 个领域（生物学、药理学、医学、数据科学、文献检索）的 211 个生产级 SKILL.md 文件，为兼容 Stanford LabOS 的智能体提供模块化干实验推理与协议组合能力
- [Robin](https://github.com/Future-House/robin) - FutureHouse 的端到端科学发现多智能体系统，编排文献检索（Crow/Falcon）与数据分析（Finch）智能体，首次由 AI 完成药物发现，确认 ripasudil 可作为干性 AMD 的新型疗法（2025）
- [Aviary](https://github.com/Future-House/aviary) - 面向 DNA 操作、文献检索与蛋白质工程等挑战性科学任务的语言智能体训练环境
- [Curie](https://github.com/Just-Curieous/Curie) - 使用 AI 智能体开展严谨自动化实验以推进科学发现
- [POPPER](https://github.com/snap-stanford/POPPER) - 通过智能体式序贯证伪实现自动化假设检验
- [autoresearch](https://github.com/karpathy/autoresearch) - Andrej Karpathy 的自主 LLM 研究框架：AI 智能体在真实训练环境上通宵运行实验，循环执行"自动改代码→5 分钟训练→评估"，单卡每晚约 100 次实验
- [UniScientist](https://github.com/UniPat-AI/UniScientist) - 覆盖 50 多个学科的通用科研智能，将 LLM 重新定位为跨学科生成者、由人类专家担任验证者；其 30B 模型在 5 个研究基准上优于 Claude Opus 与 GPT
- [EvoScientist](https://github.com/EvoScientist/EvoScientist) - 自进化 AI 科学家，含 6 个专职子智能体（规划／调研／编码／调试／分析／写作）与持久记忆，在 DeepResearch Bench II 与 AstaBench 上排名第一，支持多提供商 LLM 与多渠道部署（Apache 2.0，2026）
- [PantheonOS (Stanford, 2025)](https://github.com/aristoteleo/PantheonOS) - 可进化且保护隐私的多智能体框架，用于自动化、规模化与加速数据科学，尤其侧重端到端单细胞生物学分析；具备智能体代码进化、多智能体团队编排、分布式架构，以及汇集 1,000 多个精选智能体与技能的社区市场（428+ stars）
- [CORAL (arXiv 2026)](https://github.com/Human-Agent-Society/CORAL) - 面向多智能体自主自我进化的稳健轻量基础设施，为自动研究而设计；智能体在隔离的 git worktree 中运行，通过公共状态目录共享知识，并由评分守护进程打分；原生集成 Claude Code、Codex、Cursor Agent、OpenCode 与 Kiro（672+ stars，Apache 2.0）
- [Science-Star (USTC AI4Science, 2025)](https://github.com/ustc-ai4science/Science-Star) - 用于构建、扩展与实验科学智能体的开源平台，提供模块化智能体构建工具与标准化评测流水线，以加速自主科学发现研究（748+ stars，MIT License）
- [SR-Scientist (ICLR 2026)](https://github.com/GAIR-NLP/SR-Scientist) - 使用智能体式 AI 进行科学方程发现，将 LLM 从方程提出者提升为自主科学家——编写代码、分析数据、实现方程并依据实验反馈优化；在四个科学学科上以 6-35% 的优势超越基线，并对噪声与域外泛化具有鲁棒性（GAIR-NLP / SJTU，49+ stars，Apache 2.0）
- [Station (arXiv 2025)](https://github.com/dualverse-ai/station) - 面向自主科学发现的开放世界多智能体环境，智能体可选择研究方向、运行实验、讨论结果并将论文发表到共享文献库（217+ stars，Apache 2.0）
- [ARA (Agent-Native Research Artifact)](https://github.com/ARA-Labs/Agent-Native-Research-Artifact) - 面向严谨可信 AI 科学家的研究生态——一套协议与技能包，通过结构化、机器可执行的研究产物让自主研究可验证、可固化、可观察，并提供研究管理、汇编、验证、可视化与发表五个智能体技能（ARA-Labs，447+ stars，MIT License，2026）
- [XScientist](https://github.com/smileformylove/XScientist) - 本地优先的自主研究系统，为长周期科学发现实现类 Git 的研究协议；探索相互竞争的解释，在隔离边界内执行实验，自我批判结果，并把完整路径导出为带类型的 Agent-Native Research Artifacts（ARA），含探索 DAG、论断—证据锚点、内容哈希与重执行钩子（126+ stars，Apache 2.0，arXiv 2026）
- [Scholar Loop](https://github.com/renee-jia/scholar-loop) - 自主多智能体 AI 科学家，模拟博士工作流：文献综述→有依据的假设→真实机器学习实验→自我批判→成稿；具备冻结指标打分、编辑白名单与已验证注册表等确定性约束装置，使奖励攻击与幻觉无法发生，并含 108 个无需 API key 或 GPU 即可运行的单元测试（461+ stars，MIT License，2026）
- [ResearchStudio (Microsoft)](https://github.com/microsoft/ResearchStudio) - AI 合著者，覆盖从表述不清的研究方向到成稿论文的完整研究生命周期；包含用于证据驱动选题的 ResearchStudio-Idea，以及把已完成论文转为海报、解说视频、博客与交互式短片的 ResearchStudio-Reel；以技能形式运行于 Claude Code 与 Codex（1.2K+ stars，MIT License，2026）
- [Principia](https://github.com/pzqpzq/Principia) - 原理优先的科学想法发现框架，从公开文献与私有研究材料中提炼可复用原理，组合成带先行技术对比的可追溯 Idea Card，并导出可直接验证的研究包；强调可检视的科学对象、风险披露与证伪路径（ICML 2026，411+ stars，MIT License）
- [Imbue Catalyst](https://github.com/imbue-ai/catalyst) - 面向科学理论发现与可验证目标求解的半自主 AI 科学家，采用对抗式评审—精炼回路与受进化启发的候选群体；可对接 Claude Code、Gemini CLI、Antigravity 与 Codex 运行框架（Imbue，31+ stars，AGPL-3.0，2026）
- [EvoSCM (arXiv 2026)](https://github.com/evoscm/EvoSCM) - 闭环科学发现框架，将智能体的科学信念表示为相互竞争的结构因果模型（SCM）假设群体：智能体以可证伪预测溯因地设计判别性实验，把预测与观测的偏差蒸馏为修正规则，并累积演化因果依赖、潜因子、机制与参数；在物理、化学与材料、生物基准上稳定优于基线智能体与既有进化方法，实验预算利用更高效，且演化出的 SCM 可跨基座 LLM 迁移（197+ stars，MIT License，2026）
- [FOREST](https://github.com/mikamikasuki/forest) - 面向长周期科学研究的端到端科研 Agent，将整个项目保存在可审查、可编辑的研究图谱而非聊天记录中：想法、假设、可执行实验、结果、决策与论文章节相互关联，研究者可随时对任意节点分支、转向或修订，同时保持论断与图表可溯源至实验证据；可在自有算力上编写并运行真实实验代码，支持有界执行轮次间的持久化检查点、显式预算控制与可自托管的 Web 工作台（359+ stars，Apache 2.0，2026）
- [AION (arXiv 2026)](https://github.com/ztxtech/aion) - 面向 AI Agent 的时间序列研究 harness，将确定性预测审计（匹配样本重评分、覆盖率检查与数据可用性泄漏检查）与 Magpie 项目 hooks、Orca worker/独立审查者编排相结合，实现可复现的时序数据调研；附带 `@ztxtech/aion` npm CLI 与免配置的 forecast-audit skill（[arXiv 2605.25045](https://arxiv.org/abs/2605.25045)，14+ stars，MIT License）
- [Scientify (ICML 2026)](https://github.com/tsingyuai/scientify) - 端到端自主研究系统，其编排器在多轮文献调研、假设生成、代码实现、评审与实验之间持续保留假设与积累的知识（“持续知识代谢”——知识跨研究轮次持久化并不断精炼，而非一次性批处理）；在 50 个研究课题和 892 个生成假设上的评估显示，假设命中率达基线的 1.9×，每个课题的有效假设数 +26%，token 成本降低 92%，并自主产出了 KV2 长上下文推理算法和 Bardeen-AdS 黑洞相变研究等成果（[arXiv 2604.12243](https://arxiv.org/abs/2604.12243)，2.2K+ stars，MIT License，2026）
- [Lykeion](https://github.com/lykeion-tech/lykeion) - 开源 AI 合著者工作区，实验室可通过四阶段研究看板（grounding、假设、实验、验证）协调智能体团队，阶段关卡结合机械检查（如引用来源解析与 Lean 内核证明验证）与人工或模型评审；智能体通过 Claude Code、Codex 或 OpenCode（包括经由 OpenRouter 使用开放模型）在研究者自己的机器上运行，同时每条引用来源、附件与运行记录都保留在研究项目中；整套系统可通过 Docker Compose 自托管，另有免费增值的托管选项（10+ stars，AGPL-3.0，2026）

### 评测与基准
- [Accelerate Bench (arXiv 2026)](https://github.com/AdAstraAbyssoque/accelerate-bench) - 长周期编码智能体基准：智能体有 8 小时预算，在保持输出一致的前提下加速科学计算应用；32 个 CPU 任务改编自 GROMACS、LAMMPS、Quantum ESPRESSO、OpenFOAM 与 ICON 气候模型，覆盖 8 个领域（分子模拟、大气／海洋建模、生物信息学、量子电路），环境以 Harbor 打包并提供公开测试，另设隐藏验证器对端到端加速比打分，共评测 16 个智能体（Apache-2.0，2026）
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 来自 44 篇同行评审论文、覆盖 4 个学科的 102 个可执行任务，并配有容器化评测
- [AIRS-Bench (Meta, 2026)](https://github.com/facebookresearch/airs-bench) - 量化 LLM 智能体端到端自主 AI 研究能力的基准，任务取自涵盖 NLP、代码、数学、生化建模与时间序列预测的 SOTA 机器学习论文共 20 项，并以人类 SOTA 为参照做归一化打分，另附 HuggingFace 数据集
- [PaperBench (OpenAI, 2025)](https://github.com/openai/preparedness/tree/main/project/paperbench) - 评估 AI 智能体从零复现 20 篇 ICML 2024 Spotlight/Oral 论文能力的基准，含 8,316 个可评分任务与由论文作者共同开发的评分细则
- [PaperGuru (AutoTrustAI, 2026)](https://github.com/AutoTrustAI/PaperGuru-Benchmark) - 面向长周期研究智能体的生命周期感知记忆（LAM）原语与基准，通过带版本化内容、结构化多跳相关性与来源可溯组合的 Capital Chunk Memory（CCM），在 PaperBench 上达到 65.95% 平均复现率、在 SurveyBench 上达到 94.66%；并有 10 篇经同行评审的成果被 FSE/ICML/TOSEM/AEI/ICoGB 接收（1.3K+ stars）
- [MLE-Bench (OpenAI, 2024)](https://github.com/openai/mle-bench) - 在 75 个精选 Kaggle 式机器学习工程竞赛上评估 AI 智能体的基准，提供可复现的 Docker 评分装置、人类基线与端到端任务生命周期，是自主 ML 研究智能体的主要基准之一（如 InternAgent 以 36.44% 位列第一）
- [ScienceBoard (ICLR 2026)](https://github.com/OS-Copilot/ScienceBoard) - 在真实科学软件环境（KAlgebra、Celestia、Grass GIS、Lean 4 等）中评估多模态自主智能体执行真实科研工作流的能力，提供基于虚拟机的评测基础设施与智能体轨迹
- [BuildArena](https://github.com/AI4Science-WestlakeU/BuildArena) - 首个面向工程建造领域 LLM 智能体的物理对齐交互式基准，在物理模拟器中借助三维空间几何库设计火箭、汽车与桥梁
- [SciTrust (2024)](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-) - 面向科学大模型的可信度评估框架（真实性、幻觉、迎合倾向）
- [SciCode](https://github.com/scicode-bench/SciCode) - 由科学家策划的研究编码基准，包含覆盖 16 个子领域（物理、数学、材料、生物、化学）的 338 个子问题，以金标准解评估 LLM 在真实科学编程任务上的表现（NeurIPS 2024）
- [SciBench](https://arxiv.org/abs/2307.10635) - 跨多个领域的大学水平科学问题求解评测
- [NewtonBench (ICLR 2026)](https://github.com/HKUST-KnowComp/NewtonBench) - 首个通过交互式实验评估 LLM 重新发现科学定律能力的基准，覆盖 12 个物理领域共 324 个任务，并对经典定律做抗记忆的"形而上学偏移"变形（HKUST）
- [ResearchClawBench (InternScience, arXiv 2026)](https://github.com/InternScience/ResearchClawBench) - 从再发现到新发现，评估 AI 智能体端到端自动化研究的基准，含 10 个学科的 40 个真实科学任务、源自已发表论文的整理数据集与专家策划的多模态评分细则（170+ stars，MIT License）
- [Terminal-Bench Science (Harbor Framework, 2026)](https://github.com/harbor-framework/terminal-bench-science) - 在终端环境中评估 AI 智能体处理生命科学、物理科学、地球科学与数学科学等真实复杂科研工作流的基准；已出现在 Claude Opus 4.7、GPT-5.5 与 Gemini 3.1 Pro 的模型卡中（200+ stars，Apache 2.0）
- [PLE-Bench (Google Research, arXiv 2026)](https://github.com/google-research/ple) - Physical-Engineering's Last Exam：涵盖结构、土木、电气与机械工程的 85 项真实工程任务基准，要求智能体在隔离容器中产出项目交付物——计算书包、设计评审、图纸与技术备忘录，并由自动检查与 LLM 评分标准裁判按 0-1 分制评分；提供基于 Harbor 的评估套件（含就绪检查与离线重评）、需申请访问的 HuggingFace 开发任务数据集（29 个公开任务 / 56 个隐藏测试任务）以及带排行榜的竞赛（arXiv 2610.30537，146+ stars，Apache 2.0）
- [Dream-Folding-Bench (Google Research, 2026)](https://github.com/google-research/dream-folding-bench) - 基准测试通用编码 Agent 能否仅从氨基酸序列预测 3D 蛋白质结构，且不调用或训练任何神经网络（不使用结构预测器或蛋白质语言模型）：每个 Landlock/seccomp 或 Docker 沙箱会话分配一个 CASP16 或 CASP12 靶标、一个终端、一个 CPU 核和时间预算（默认 3 小时），含闭卷与开卷（分时 PDB + HH-suite/MMseqs2/HMMER）设置、3D 结构渲染器，以及几何/力场检查，按 GDT_TS 对照实验结构评分；CASP16 上最佳 Agent 开卷平均 GDT_TS 56.9、闭卷 24.1（AlphaFold 3 为 85.4），2016 年 CASP12 数据上每靶标 10 小时达到 57.4，超过 Zhang-Server 的 54.9（8+ stars，Apache 2.0）
- [DogmaBench (SEEK-Bio, 2026)](https://github.com/SEEK-Bio/DogmaBench) - 基于真实执行的基准测试，包含 46 个由专家编写的中心法则生物分子研究任务（10 个 DNA、11 个 RNA、12 个蛋白质、13 个跨模态复合物），采用 Harbor/Terminal-Bench-Science 容器规范；将原始实验读数与生物大分子结构同隔离的离线校验器配对，在保留的扰动样本上同时检验科学准确性与独立 CLI 可复现性；在来自 8 个模型家族的 15 种前沿 Agent 配置中，Pass@1 介于 15.2%–67.4%，而平均 Scientific Completion 为 70.1%–89.2%；提供公开 HuggingFace 数据集与已发布的 Agent 轨迹（31+ stars，Apache 2.0）
- [ArchEval-Bench (arXiv 2026)](https://github.com/billwang485/ArchEval-Bench) - 开放式计算机体系结构设计基准，包含 10 个领域（分支预测、LLM 加速器映射、中性原子量子编译等）的 15 个 Harbor 封装任务，在保留工作负载上分别对照已发表基线与未公开的改进基线评分；在 6 个现成编码 Agent 中，Agent 最多在三分之二的运行中击败已发表基线，但没有任何一个能在超过半数的运行中击败改进基线（arXiv 2612.21142，Apache 2.0，2026）
- [TruthLens OpenAudit](https://github.com/Ziqi/truthlens-openaudit) - 离线、零依赖的 Python 标准库提交前核验工具包（16 个 CLI 子命令、16 个只读 MCP 工具和 PyPI 包），用于 GRIM/GRIMMER/CLOSURE-SPRITE/DEBIT/TIDES 统计一致性精确检查、闭区间检验统计量 ↔ p 值核验、ClinicalTrials.gov 审计、矢量 PDF ↔ .xlsx 图表对账，并附 906 条记录的公开实证核验台账（MIT License，2026）
- [AstaBench (AllenAI)](https://github.com/allenai/asta-bench) - 面向 AI 智能体科研能力的评估框架：涵盖 11 个基准的 2,400+ 个示例，覆盖文献检索、代码执行、数据分析与端到端发现，提供标准化工具、执行环境与计算效率指标以实现公平的跨智能体比较，基于 InspectAI 构建并配有公开排行榜（AllenAI，149+ stars，Apache 2.0）
- [LabAtlas (arXiv 2026)](https://github.com/CSU-JPG/LabAtlas) - 面向自主科学实验具身 AI 的物理对齐基准：涵盖八个科学学科与 10 个机器人平台的 45 个可复现仿真实验，每个实验打包在隔离的 Harbor 容器中，智能体在其中阅读实验方案并通过 `RobotClient` 在 NVIDIA Isaac Sim 6.2 中操控实验室设备，由私有验证器依据 353 项物理执行与观测标准评分；附带离线 Docker 构建/预检工具、Hugging Face 场景与专家轨迹以及实时排行榜——在评测的八个前沿编码智能体中，最佳者完成 57.8% 的实验方案（26/45），而 29.6% 通过全部物体操作与设备控制标准的试验仍遗漏了必需的观测数据（[arXiv 2612.35038](https://arxiv.org/abs/2612.35038)，55+ stars，Apache-2.0，2026）

### 学术评审与评估
- [Academic Commercialization Agent](https://github.com/shuxiachai/academic-commercialization-agent) - 把研究论文转化为带引证的技术成熟度、专利格局、市场与风险筛查报告的多智能体流水线，服务于技术转移；基于 CrewAI + FastAPI，配有可复现基准与可自托管 Web 应用（shuxiachai，809+ stars，MIT，2026）
- [AgentReview](https://agentreview.github.io/) - 用 LLM 智能体模拟学术同行评审生态
- [LLM-Peer-Review](https://github.com/VijayGKR/LLM-Peer-Review) - 用于大模型辅助稿件评审与批注的 Web 应用
- [manuscript-skills](https://github.com/dna-seq/manuscript-skills) - 面向 Claude Code 与 Codex 的 21 个开源技能集合，用于投稿前评审科学手稿：核查论断与数字、对照来源验证参考文献、读图、套用报告规范，以及模拟目标期刊审稿人，并配备“辩护者”针对论文逐条检验每项意见；在四篇 eLife 评审预印本上与知识截止日期后的审稿报告盲测对照（提出 74 点中的 44 点完整、16 点部分），并在四篇撤稿论文上对照撤稿通知（DNA Seq，6+ stars，MIT License，2026）
- [PremiseCheck](https://github.com/OpenLAIR/PremiseCheck) - 面向人工与 AI 同行评审的事实核查框架及 ReviewFact 基准：由 LLM 将每条审稿意见改写为显式前提，再由小型开源权重判定模型对照论文逐项验证，在覆盖 NLP、机器学习与自然科学的 217 篇论文及 9,200+ 条专家标注审稿意见上，以约一半成本达到 GPT-5.5 级别准确率（arXiv 2610.21046，OpenLAIR，MIT，2026）
- [Research Partner](https://github.com/mhngu23/research-partner-agent) - 自托管的 Discord/Slack 机器人（Microsoft Teams 与 CLI 正在开发中，基于 Claude Agent SDK 构建），可在聊天线程中评审研究组自己的论文草稿，为每条发现给出文件位置，对照 Crossref、DataCite、OpenAlex 与 arXiv 核验每条引用文献，并对照其先前的评审意见重新评审修订后的草稿（mhngu23，21+ stars，MIT License，2026）

### 领域专用研究智能体
- [Aletheia](https://arxiv.org/abs/2602.10177) - Google DeepMind 由 Gemini Deep Think 驱动的自主数学研究智能体，在 700 条 Erdős 猜想中自主解决 4 个开放问题，并在无人工干预下生成完整研究论文（2026 年 2 月）
- [AlphaProof Nexus (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/alphaproof-nexus-results) - LLM 驱动的形式化证明搜索系统，将大模型与 Lean 验证配对以求解开放数学问题；自主解决了 353 个 Erdős 问题中的 9 个与 492 个 OEIS 猜想中的 44 个，并公开了组合数学、优化、图论、代数几何与量子光学合作方向的证明与自然语言说明（282+ stars，Apache 2.0）
- [Ten Proofs (OpenAI, 2026)](https://github.com/openai/ten-proofs) - 数学与理论计算机科学十项重大进展的 Lean 4 形式化，包括改进的球填充界、非 sofic 群、Connes 刚性猜想的反例与量子并行重复；随 OpenAI 论文与推理过程讲解一并发布（57+ stars，Apache 2.0）
- [OpenAI Math Manuscripts (OpenAI, 2026)](https://github.com/openai/math) - 涵盖 375 个家族、共 730 篇数学研究手稿的大规模数据集，由 OpenAI 内部模型在数论、组合数学、分析与数学物理等开放研究问题的评估中生成；约 42% 的主要结果已使用 Lean 形式化，附带形式化目录与比较器（comparator）验证挑战，以及代表性成果（π 的无理指数、对称与一般 Mahler 猜想、稀释自旋玻璃的 Mézard–Parisi 公式、自由群因子同构问题）的精简推理摘要；作为 Ten Proofs 的后续工作以原始研究数据形式发布，供社区验证（18.7K+ stars，Apache 2.0）
- [Formal Quantum Computation (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/formal-quantum-computation) - 用于形式化描述与验证量子程序的 Lean 4 库，以含经典变量的量子 Hoare 逻辑为基础，构建于 Mathlib4 与 Physlib 的 QuantumInfo 之上；核心库（电路、门、寄存器、资源计数、经验证的关键算法）与 QuantumComputationSpecs 基准挑战配套，用于自动定理证明与 AI 辅助的量子程序发现，并在专门分支上公开了论文中由 AI 发现的形式化验证量子程序（arXiv 2611.09822，105+ stars，Apache 2.0）
- [Formal Papers & PaperLib (Google DeepMind, 2026)](https://github.com/google-deepmind/formal-papers) - 前所未有规模的由 AI 自主生成并经机器验证的数学与计算机科学论文 Lean 4 形式化开放合集：涵盖从古代到 2026 年的 arXiv 论文、期刊文章与书籍，按时期分片存储在共享库 PaperLib（包含可复用定义、结构与定理）之上，包含数千份通过内核检查的形式化证明（无 `sorry`）；为尚待完整理论支撑的文献结果引入带标签的“megatheorem”公理，并提供基于 formalization.yaml 的逐论文公理依赖追踪、预构建缓存、PaperLib 搜索 CLI 及记录非形式与形式化差异的说明文档，作为实验性成果附带明确的纠错提示发布供社区验证（460+ Stars，Apache 2.0）
- [Quantum Topology Lean Library (Jordan & Longpre, 2026)](https://github.com/formal-math-library/quantum-topology) - 由 David Jordan 和 Shayne Longpre 借助 Claude 智能体构建的大规模量子拓扑及相关数学 Lean 4 形式化库：涵盖纽结与辫子、三维与四维流形、量子群、张量范畴、拓扑场论、纽结同调及拓扑相，包含 356,343 个 Lean 文件（约 7,700 万行代码），证明了 1,819 项结果，其中包括 421 项精选里程碑（“pinnacles”）中的 380 项（含作者表述下的特征零几何朗兰兹等价）。命题与证明分置于不同文件并附带类型等价检查；`pinnacles/axioms.csv` 记录所有已证明结果仅依赖标准 Lean 公理（`propext`、`Classical.choice`、`Quot.sound`），不含自定义公理或 `native_decide`；公开审计账本记录了已知缺陷、58 项未证明猜想以及 44 项形式化解读与 Lean 产生矛盾的已发表结论；文献与定义的对应关系由 AI 审计而非人工同行评审（David Jordan 与 Anthropic 合作者，147+ stars，代码 Apache-2.0 / 英文文本 CC BY-4.0，2026）
- [AlphaGeometry](https://github.com/google-deepmind/alphageometry) - DeepMind 的奥赛级几何定理证明器，将神经语言模型与符号演绎引擎结合；AlphaGeometry2 以金牌选手水平解决 84% 的 IMO 几何题（42/50）（Nature 2024）
- [Goedel-Prover-V2](https://github.com/Goedel-LM/Goedel-Prover-V2) - Lean 4 中最强的开源自动定理证明器：8B 模型在 MiniF2F 上以 84.6% 追平 DeepSeek-Prover-V2-671B，32B 模型借助自我纠错达到 90.4%，采用脚手架式数据合成与验证器引导的证明精炼（Princeton，2025）
- [DeepSeek-Prover-V2](https://github.com/deepseek-ai/DeepSeek-Prover-V2) - DeepSeek 面向 Lean 4 形式化定理证明的开源大模型，通过递归子目标分解，并借助 DeepSeek-V3 驱动的强化学习整合非形式与形式数学推理，公开权重并提供 ProverBench 评测（2025）
- [LeanDojo](https://github.com/lean-dojo/LeanDojo) - 面向 Lean 中基于学习的定理证明的开源工具包与基准，提供程序化 Lean 交互、从 217 个 Lean 项目抽取的 98K+ 定理数据集，以及首个面向 Lean 的检索增强 LLM 定理证明器 ReProver，其可复现训练流程支撑了后续大量 Lean 证明器研究（Caltech & NVIDIA，NeurIPS 2023 杰出论文，Datasets & Benchmarks）
- [Lean Copilot](https://github.com/lean-dojo/LeanCopilot) - 将 LLM 作为 Lean 4 定理证明副驾，暴露原生策略（`suggest_tactics`、`search_proof`、`select_premises`），把语言模型推理与前提检索直接嵌入 Lean 证明环境，支持本地 CTranslate2/CUDA 推理与远程模型 API，可用于交互式与自动化证明搜索（Caltech & NVIDIA，NeurIPS 2024，1.2K+ stars）
- [MathCode](https://github.com/math-ai-org/mathcode) - 终端 AI 编码助手，内置数学形式化引擎，可将自然语言数学问题转为 Lean 4 定理并尝试形式化证明；捆绑本地 Lean 工具链与 WebUI 以支持交互式数学推理（math-ai-org，582+ stars，2026）
- [TorchLean (lean-dojo, 2026)](https://github.com/lean-dojo/TorchLean) - 首个用于神经网络规范化描述、执行与验证的统一 Lean 4 框架；张量形状是类型的一部分，模型是可执行的 Lean 程序，同一份定义可供训练代码、图变换、证书检查器与证明共用，并支持 CPU/CUDA 后端（123+ stars，MIT License）
- [TheoremOS (WestlakeNLP, 2026)](https://github.com/HuggingMath/theorem-os) - 西湖大学开源的协作式 Lean 4 数学研究工作台与模块化智能体运行时：浏览器工作台与可复现 CLI 接受自然语言、TeX 或 Lean 形式的问题并支持人工陈述审核，研究策略模块 M1–M5 可替换（证明构造、证据检查、搜索调度、上下文装配、角色分配），零信任验收会在 Lean 内核中重新验证每个声称的证明；提供 Docker Compose 配置与无需 API key 的本地重放示例（AGPL-3.0-only，2026）
- [Get Physics Done (PSI)](https://github.com/psi-oss/get-physics-done) - 首个开源智能体式 AI 物理学家，把研究问题转化为带严格验证的结构化工作流，并为长周期物理项目提供多步分析工作；可对接 Claude Code、Codex、Gemini CLI 与 OpenCode（804+ stars，Apache 2.0，2026）
- [Foam-Agent (NeurIPS 2025)](https://github.com/csml-rpi/Foam-Agent) - 端到端可组合的多智能体框架，可从自然语言提示自动化基于 OpenFOAM 的 CFD 仿真，管理网格划分、算例设置、执行、纠错与后处理；通过 Architect-Input Writer-Runner-Reviewer 智能体协作、RAG 增强生成与 MCP 工具集成，在使用 Claude Opus 4.6 时于 110 个 FoamBench 任务上达到 100% 成功率（RPI CSML，242+ stars，MIT License）
- [AI CFD Scientist (RPI CSML, arXiv 2026)](https://github.com/csml-rpi/AI-CFD-Scientist) - 面向计算流体力学的开放式 AI 科学家，在单一可检视工作流中贯通文献驱动的选题、经 Foam-Agent 执行 OpenFOAM、对渲染流场做视觉—语言物理核验、为新物理模型修改源码，以及基于图表的 LaTeX 稿件撰写（43+ stars，Python）
- [Zephyrus (ICLR 2026)](https://github.com/Rose-STL-Lab/Zephyrus) - 首个面向气象科学的智能体框架，将 LLM 与 ZephyrusWorld（暴露 WeatherBench 2 数据、地理定位、预报、模拟与气候学工具的代码执行环境）以及 ZephyrusBench（覆盖 49 项气象科学任务的 2,230 组问答）配对；相较纯文本基线最高提升 44.2 个百分点（UC San Diego Rose-STL-Lab，99+ stars，MIT License，2026）
- [BioDiscoveryAgent](https://github.com/snap-stanford/BioDiscoveryAgent) - 用于生物发现与研究自动化的 AI 智能体
- [Biomni](https://github.com/snap-stanford/Biomni) - 通用生物医学 AI 智能体，把 LLM 推理与检索增强规划、基于代码的执行整合起来，自主完成多样的生物医学研究任务并生成可检验假设（Stanford SNAP，bioRxiv 2025）
- [BioAgents](https://github.com/bio-xyz/BioAgents) - 面向生物科学自主深度研究的 AI 科学家框架，将文献分析智能体与数据科学家智能体结合，通过融入用户反馈实现迭代式科学发现；在 BixBench 基准上取得最先进性能（开放问答 48.78%、多选 64.39%），优于 Kepler 与 GPT-5（bio-xyz，arXiv 2601.12542，160+ stars，2025-2026）
- [SRAgent](https://github.com/ArcInstitute/SRAgent) - 用于操作 SRA（Sequence Read Archive）及相关生物信息学数据库的 LLM 智能体，可用自然语言查询跨基因组仓储的高通量测序数据与元数据（Arc Institute，169+ stars，2024-2026）
- [STAgent](https://github.com/LiuLab-Bioelectronics-Harvard/STAgent) - 基于多模态大模型的 AI 智能体，可在空间转录组学中开展深度研究，自动化分析与解读空间基因表达数据（Harvard LiuLab，bioRxiv 2025）
- [CellVoyager (Stanford, Nature Methods 2026)](https://github.com/zou-group/CellVoyager) - 面向单细胞数据的自主 LLM 计算生物学智能体，能够迭代式地规划、编写并运行分析代码、评估结果并动态调整方向，在原研究之外提出并检验新的科学问题——例如重新分析已发表论文的数据集，发现意料之外的 COVID-19 免疫模式并提出脑衰老新假设；在 CellBench 基准上预测研究者后续分析步骤的表现超越主流 LLM，提供基于实时 Jupyter Notebook 的 Streamlit GUI 与终端界面，并支持交互式人机协同（human-in-the-loop）反馈（Stanford Zou Lab，DOI 10.1038/s41592-026-03029-6，286+ stars，MIT 协议，2026）
- [Camyla](https://github.com/yifangao112/Camyla) - 完全自主的医学图像分割研究系统，可在零人工干预下从数据集端到端生成完整稿件，在 31 个数据集中的 24 个上优于最强基线，并在双盲评审中达到 T1-T2 档稿件质量（USTC & Shanghai AI Lab，2026）
- [MOOSE](https://github.com/ZonglinY/MOOSE) - 用于自动化开放域科学假设发现的大模型方法（ACL 2024，ICML Best Poster）
- [ChemCrow](https://arxiv.org/abs/2304.05376) - 集成工具的化学研究 LLM 智能体
- [Coscientist](https://www.nature.com/articles/s41586-023-06792-1) - 自主规划与执行化学实验
- [SciAgents](https://github.com/lamm-mit/SciAgentsDiscovery) - 仿生多智能体图推理系统，可自主遍历本体知识图谱来生成、批判并精炼新颖研究假设，已在仿生材料发现与跨学科关联挖掘中得到验证（MIT Lamm Group，2024）
- [TxAgent](https://github.com/mims-harvard/TxAgent) - 可在庞大工具宇宙中进行治疗推理的 AI 智能体，药物推理准确率达 92.1%，比 GPT-4o 高出 25.8%（Harvard MIMS，2025）
- [ATHENA-R1 (Harvard MIMS)](https://github.com/mims-harvard/ATHENA) - 经强化学习训练的 AI 智能体，可在 212 个生物医学工具构成的宇宙上进行治疗推理，执行多步证据收集并派生并行推理分支以得出有证据支撑的临床决策（55+ stars，MIT License，2026）
- [ClawBio](https://github.com/ClawBio/ClawBio) - 首个生信原生的 AI 智能体技能库，基于 OpenClaw 实现本地优先、可复现的基因组与群体遗传学研究工作流（871+ stars，MIT License，2026）

---

## 🏷 数据标注与整理

### 弱监督与自动标注
- [Snorkel](https://github.com/snorkel-team/snorkel) - 面向科学数据集的编程式数据标注与弱监督
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 使用自然语言进行对话式数据分析与可视化
- [Cleanlab](https://github.com/cleanlab/cleanlab) - 面向数据质量与机器学习的数据中心标准工具包，可自动检测标签错误、离群点与数据集问题，提升科学数据集的可靠性与模型表现（11K+ stars，MIT License）

---
## ⚗ 科学机器学习

### 神经微分方程
- [torchdiffeq](https://github.com/rtqichen/torchdiffeq) - 神经 ODE 的 PyTorch 实现
- [torchdyn](https://github.com/DiffEqML/torchdyn) - PyTorch 中的神经微分方程
- [diffrax](https://github.com/patrick-kidger/diffrax) - JAX 中的数值微分方程求解
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - Julia 微分方程套件
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - Julia 中的神经微分方程

### 化学反应网络与系统生物学
- [Catalyst.jl](https://github.com/SciML/Catalyst.jl) - 面向科学机器学习（SciML）的化学反应网络与系统生物学接口，可对复杂生化系统进行高性能、GPU 并行的仿真与分析，并配备 O(1) 量级的求解器（SciML，518+ stars，Julia）

### 物理信息神经网络
- [DeepXDE](https://github.com/lululxvi/deepxde) - 用于求解偏微分方程的深度学习库
- [Lang-PINN](https://openreview.net/forum?id=ONEyVpgK34) - LLM 驱动的多智能体系统，可从自然语言任务描述构建可训练的 PINN，实现 3-5 个数量级的 MSE 降幅与 50% 以上的执行成功率提升（ICLR 2026）
- [PINNs](https://github.com/maziarraissi/PINNs) - 物理信息神经网络
- [NVIDIA PhysicsNeMo](https://github.com/NVIDIA/physicsnemo) - 用于规模化构建物理-ML 模型的开源框架（2025 年由 Modulus 更名而来）
- [PINA](https://github.com/mathLab/PINA) - 基于 PyTorch 的物理信息神经网络高级建模框架
- [NeuroMANCER (PNNL)](https://github.com/pnnl/neuromancer) - 基于 PyTorch 的可微分编程框架，用于物理信息驱动的系统辨识、含参数的约束优化与模型预测控制，整合神经算子、神经 ODE、KAN、SINDy 与可微分预测控制，附带 30 多个教程（1.3k+ stars，BSD License）
- [SciANN](https://github.com/sciann/sciann) - 基于 Keras 的科学神经网络
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - Julia 中的物理信息神经网络

### 神经算子与模型发现
- [DeepONet](https://github.com/lululxvi/deeponet) - 学习非线性算子
- [PySINDy](https://github.com/dynamicslab/pysindy) - 非线性动力学的稀疏辨识
- [PyDMD (JOSS 2021)](https://github.com/PyDMD/PyDMD) - 用于动态模态分解（DMD）及其多种变体的 Python 包（精确式、增量式、多分辨率 MR-DMD、高阶 HODMD、参数化、BOP-DMD、DMD-control 以及 DL-DMD 神经网络扩展），支持数据驱动的降阶建模、Koopman 算子分析，以及流体力学与科学计算中高维动力系统的流场特征提取（1.2K+ stars，MIT License，持续维护）
- [PySR](https://github.com/MilesCranmer/PySR) - 高性能符号回归，可从数据中发现可解释的科学方程，采用多种群进化搜索并提供 Python/Julia 后端，广泛用于物理与天文学（Cambridge，NeurIPS 2023）
- [LLM-SR](https://github.com/deep-symbolic-mathematics/LLM-SR) - 使用 LLM 进行科学方程发现与符号回归，把代码生成与进化搜索结合（ICLR 2025 Oral）
- [PSRN](https://github.com/x66ccff/PSRN) - 并行符号回归网络，可在 GPU 上评估数百万个表达式并自动复用子树，为 Nature Computational Science 封面文章（MIT，2026）
- [AutoSim (Sakana AI, arXiv 2026)](https://github.com/SakanaAI/AutoSim) - 从轨迹数据发现物理动力学的程序化回归系统：编程智能体（Claude Code、Codex、Gemini CLI、OpenCode）对照验证测量结果编写、执行并迭代修订完整的模拟器程序——方程、边界条件、数值格式与拟合参数一起处理——并将版本化程序与分数存入本地 SQLite 知识库；在 20 个物理数据集中的 9 个上取得八种对比方法中最低的中位终端预测误差，附带 bubblewrap 沙箱评估器、Web 查看器与 npm CLI（arXiv 2612.11280，130+ stars，Apache 2.0）
- [pykan](https://github.com/KindXiaoming/pykan) - Kolmogorov-Arnold 网络，把可学习激活函数放在边上而非固定的节点激活，在函数拟合、PDE 求解与科学发现中表现优异，同时可解释性更强，是 MLP 的替代方案（MIT，16.3K+ stars，2024）
- [JEPA-Anything (Gen-Verse, arXiv 2026)](https://github.com/Gen-Verse/JEPA-Anything) - 基于联合嵌入预测架构（JEPA）的领域无关预测式世界模型框架，通过正交预测分解（OPF）把潜在世界状态组织为互补因子，并为下游读出、干预预测、规划与多步推演复用专门的预测通路；在细胞、分子、物理场、控制环境与临床轨迹之间共享同一预测核心与潜在状态接口，附带可复用核心库、任务设计工具与 HuggingFace 模型集合（377+ stars，Apache 2.0，2026）
- [Fourier Neural Operator](https://github.com/neuraloperator/neuraloperator) - 在傅里叶空间中学习算子
- [Poseidon](https://github.com/camlab-ethz/poseidon) - 面向 PDE 的高效基础模型，提供预训练的基于 Transformer 的神经算子与下游任务微调流水线，并通过 HuggingFace 集成模型与数据集（ETH Zurich CAMLab，arXiv 2024）
- [Tadpole (NeurIPS 2026)](https://github.com/tum-pbs/tadpole) - 面向三维 PDE 的基于自编码器的基础模型，采用在线学习预训练：基于 GPU 的合成数据求解器即时生成训练样本（无存储／IO 瓶颈），可扩展到相当于数百 TB 的规模；能跨状态变量与分辨率各异的异构物理系统学习可迁移表征，支持自编码、通过参数高效 LoRA 微调的动力学预测以及生成式建模，预训练权重发布于 HuggingFace（TU Munich Thuerey Group，29+ stars，Apache 2.0，2026）
- [GAOT (NeurIPS 2025)](https://github.com/camlab-ethz/GAOT) - 几何感知算子 Transformer，作为任意区域上 PDE 的高效准确神经代理模型，为科学计算把几何先验与 Transformer 架构结合起来（ETH Zurich CAMLab，92+ stars）
- [TensorMesh (ETH Zurich CAMLab, arXiv 2026)](https://github.com/camlab-ethz/TensorMesh) - 面向 PyTorch 的快速、可微分、免 JIT 的有限元库，借助原生自动微分、张量化装配与稀疏线性代数实现 GPU 原生 PDE 求解；属于 TensorGalerkin 框架的一部分（218+ stars，Apache 2.0）
- [PhiFlow](https://github.com/tum-pbs/PhiFlow) - 面向机器学习的可微分 PDE 求解框架，内置流体仿真，支持 PyTorch/JAX/TensorFlow 后端，可在物理仿真内部训练神经网络（TUM，MIT License）
- [exponax](https://github.com/Ceyron/exponax) - 基于 JAX 与 Equinox 构建的高效可微分 n 维 PDE 求解器，内置 46 个以上方程，采用傅里叶谱方法、指数时间差分与完整自动微分，服务于基于物理的深度学习工作流（MIT，200+ stars，2024）

### 基于仿真的推断
- [sbi](https://github.com/sbi-dev/sbi) - 用于基于仿真的推断的 Python 包，可从科学仿真器进行无似然的贝叶斯参数估计，为神经后验估计、序贯方法与 MCMC／变分后端提供灵活接口（Mackelab，825+ stars）
- [DeepInverse (JOSS 2024)](https://github.com/deepinv/deepinv) - 用深度学习求解成像逆问题（MRI、CT、去模糊、图像修复、相位恢复）的 PyTorch 库与基准，把即插即用、展开式、扩散与等变先验统一起来，并内置物理算子、数据集与指标（deepinv.org，846+ stars，BSD-3-Clause，持续维护）

---

## 📖 论文与综述

### 基础论文
- [Machine Learning for Scientometric Analysis](https://arxiv.org/abs/2109.10073)（2021.09）- 综合性综述
- [AI for Science: Progress and Challenges](https://arxiv.org/abs/2303.04346)（2023.03）- 领域现状
- [Foundation Models for Science](https://arxiv.org/abs/2205.15075)（2022.05）- 科研中的大模型
- [Neural Ordinary Differential Equations](https://arxiv.org/abs/1806.07366)（2018.06）- 神经 ODE 的突破
- [Physics-Informed Neural Networks](https://arxiv.org/abs/1711.10561)（2017.11）- 物理约束深度学习
- [Scientific Discovery in the Age of Artificial Intelligence](https://www.nature.com/articles/s41586-023-06221-2) - Nature 关于 AI 在科学中作用的综述

### 📊 综合综述与评论（2024-2025）

#### 面向科学研究的 AI
- [A Survey on AI-assisted Scientific Discovery](https://arxiv.org/abs/2502.05151)（2025.02）- 从文献检索到同行评审，全面概述 LLM 在科研生命周期中的角色
- [AI4Research: A Survey of Artificial Intelligence for Scientific Research](https://arxiv.org/abs/2507.01903)（2025.07）- 科研中 AI 的系统性分类体系
- [Artificial Intelligence for Science in Quantum, Atomistic, and Continuum Systems](https://arxiv.org/abs/2307.08423)（2023.07）- 由 63 位贡献者撰写的跨科学尺度统一技术综述
- [From Automation to Autonomy: A Survey on Large Language Models in Scientific Discovery](https://arxiv.org/abs/2505.13259)（2025.05）- 三级分类（工具、分析师、科学家）
- [From AI for Science to Agentic Science: A Survey on Autonomous Scientific Discovery](https://arxiv.org/abs/2508.14111)（2025.08）- 覆盖生命科学、化学、材料与物理的智能体式科学综合综述
- [Agentic AI for Scientific Discovery: A Survey of Progress, Challenges, and Future Directions](https://arxiv.org/abs/2503.08979)（2025.03）- AI 智能体在科学中的全面回顾
- [Towards Scientific Intelligence: A Survey of LLM-based Scientific Agents](https://arxiv.org/abs/2503.24047)（2025.03）- 科学 AI 智能体系统

#### 科学大语言模型  
- [A Comprehensive Survey of Scientific Large Language Models and Their Applications](https://arxiv.org/abs/2406.10833)（2024.06）- 跨领域的 260 多个科学 LLM
- [A Survey of Scientific Large Language Models: From Data Foundations to Agent Frontiers](https://arxiv.org/abs/2508.21148)（2025.08）- 以数据为中心审视科学 LLM
- [Scientific Large Language Models: A Survey on Biological & Chemical Domains](https://arxiv.org/abs/2401.14656)（2024.01）- 领域专用科学 LLM

#### 科学机器学习
- [Scientific Machine Learning through Physics-Informed Neural Networks: Where we are and What's next](https://arxiv.org/abs/2201.05624)（2022.01）- PINN 综合综述
- [Physics-Informed Neural Networks and Extensions](https://arxiv.org/abs/2408.16806)（2024.08）- PINN 最新进展与变体
- [The frontier of simulation-based inference](https://www.pnas.org/doi/10.1073/pnas.1912789117)（PNAS 2020）- Cranmer 等人关于科学计算中 SBI 的基础性综述
- [From Theory to Application: A Practical Introduction to Neural Operators in Scientific Computing](https://arxiv.org/abs/2503.05598)（2025.03）- 侧重实现的 DeepONet、FNO 与 PCANet 指南
- [Architectures, variants, and performance of neural operators: A comparative review](https://www.sciencedirect.com/science/article/abs/pii/S0925231225011907)（2025）- 对 DeepONet、积分核算子和基于 Transformer 的神经算子的系统性分析
- [Foundation Models for Environmental Science: A Survey](https://arxiv.org/abs/2504.04280)（2025.04）- 环境领域应用
- [Foundation Models in Bioinformatics](https://academic.oup.com/nsr/article/12/4/nwaf028/7979309) - 生物学基础模型
- [Foundation Models for Materials Discovery](https://www.nature.com/articles/s41524-025-01538-0)（2025）- 材料 AI 的观点文章

#### 不确定性量化
- [Uncertainty quantification in scientific machine learning: Methods, metrics, and comparisons](https://www.sciencedirect.com/science/article/abs/pii/S0021999122009652)（J. Comput. Phys. 2023）- Psaros 等人提出的面向 PINN 与神经算子的 UQ 综合框架
- [A Survey on Uncertainty Quantification Methods for Deep Learning](https://arxiv.org/abs/2302.13425)（2023）- 从不确定性来源角度对 UQ 方法做系统分类

#### 自动化与自驱动实验室
- [Self-Driving Laboratories for Chemistry and Materials Science](https://pubs.acs.org/doi/10.1021/acs.chemrev.4c00055)（Chem. Rev. 2024）- 关于 SDL 技术、应用与基础设施的百页综合综述
- [Autonomous 'self-driving' laboratories: a review of technology and policy implications](https://royalsocietypublishing.org/doi/10.1098/rsos.250646)（Royal Soc. Open Sci. 2025）- 兼顾政策与安全考量的技术综述

#### 政策与战略视角
- [Artificial Intelligence for Science](https://www.csiro.au/-/media/d61/ai4science-report/ai-for-science-report-2022.pdf)（CSIRO 2022）- 分析 60 年间 AI 在 98% 科学领域渗透情况的里程碑报告
- [AI for Science 2025](https://www.nature.com/articles/d42473-025-00161-3)（Fudan University & Nature 2025）- 关于 AI 在 7 个科学领域、28 个研究方向与 90 多个挑战中变革性影响的综合报告
- [AI in science evidence review](https://scientificadvice.eu/scientific-outputs/ai-in-science-evidence-review-report/)（European Scientific Advice 2024）- 聚焦政策的 AI 科研影响证据综述

### 🚀 AI 科学家与自主研究（2024-2025 突破）
- [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292)（2024.08）- 首个完全自主的研究系统
- [The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search](https://arxiv.org/abs/2504.08066)（2025.04）- 借助智能体树搜索增强的自主研究
- [AI-Researcher: Autonomous Scientific Innovation](https://arxiv.org/abs/2505.18705)（2025.05）- 从文献到发表的自主研究流水线，配有 Scientist-Bench 评测框架
- [InternAgent: When Agent Becomes the Scientist -- Building Closed-Loop System from Hypothesis to Verification](https://arxiv.org/abs/2505.16938)（2025.05）- 以闭环研究自动化在 MLE-Bench 上夺得第一的多智能体系统
- [Autonomous Scientific Discovery Through Hierarchical AI Scientist Systems](https://arxiv.org/abs/2507.15951)（2025.07）- 自我演化的多智能体研究系统
- [ChemCrow: Augmenting large-language models with chemistry tools](https://arxiv.org/abs/2304.05376)（2023.04）- 用于化学研究的 LLM 智能体
- [Autonomous chemical research with large language models](https://www.nature.com/articles/s41586-023-06792-0) - 自动化化学实验
- [Coscientist: Autonomously planning and executing scientific experiments](https://www.nature.com/articles/s41586-023-06792-1) - 机器人实验室自动化
- [The AutoResearch Moment: From Experimenter to Research Director](https://www.preprints.org/manuscript/202603.1329)（2026.03）- 关于自主研究论断治理的立场论文：提出面向智能体驱动科学评估的"研究主管"包（目标表、发现轨迹、验证账本、溯源包）

### 近期进展与领域应用
- [AlphaFold: Protein Structure Prediction](https://www.nature.com/articles/s41586-021-03819-2)
- [AI for Materials Discovery](https://www.nature.com/articles/s41578-023-00540-6) 
- [Large Language Models in Chemistry](https://arxiv.org/abs/2402.05852)（2024.02）
- [Cell2Sentence: Teaching Large Language Models the Language of Biology](https://arxiv.org/abs/2405.06147)（ICML 2024）- 面向单细胞转录组学的 LLM
- [Scaling Large Language Models for Next-Generation Single-Cell Analysis](https://www.biorxiv.org/content/10.1101/2025.04.14.648850v2)（2025.04）- 270 亿参数的生物学语言模型
- [Boltz-1: Democratizing Biomolecular Interaction Modeling](https://www.biorxiv.org/content/10.1101/2024.11.19.624167v2)（bioRxiv 2024）- 首个达到 AlphaFold3 级精度的完全开源模型
- [MOOSE: Large Language Models for Automated Open-domain Scientific Hypotheses Discovery](https://arxiv.org/abs/2309.02726)（ACL 2024）- 首个证明 LLM 能生成新颖且有效科学假设的工作，ICML 最佳海报奖
- [Earth-Agent: Unlocking the Full Landscape of Earth Observation with Agents](https://arxiv.org/abs/2509.23141)（2025.09）- 面向地球观测的 LLM 智能体框架，含 104 个专用工具与多模态分析
- [MedAgents: Large Language Models as Collaborators for Zero-shot Medical Reasoning](https://arxiv.org/abs/2311.10537)（ACL 2024）- 使用角色扮演 LLM 智能体的医学推理多学科协作框架
- [MedAgentGym: A Scalable Agentic Training Environment for Code-Centric Reasoning in Biomedical Data Science](https://arxiv.org/abs/2506.04405)（2025.06）- 面向生物医学 AI 智能体的专用训练环境，侧重代码中心推理
- [Paper2Web: Let's Make Your Paper Alive!](https://arxiv.org/abs/2510.15842)（2025.10）- 由 AI 驱动把学术论文转化为交互式网站，并配有完整评测框架
- [DeepAnalyze: Agentic Large Language Models for Autonomous Data Science](https://arxiv.org/abs/2510.16872)（2025.10）- 首个面向自主数据科学的智能体式 LLM，采用课程式训练
- [Democratizing AI scientists using ToolUniverse](https://arxiv.org/abs/2509.23426)（2025.09）- 用 600 多个科学工具从任意 LLM 构建 AI 科学家的通用生态
- [TxAgent: An AI Agent for Therapeutic Reasoning Across a Universe of Tools](https://arxiv.org/abs/2503.10970)（2025.03）- 药物推理准确率 92.1%、比 GPT-4o 高 25.8% 的 AI 智能体
- [Aviary: Training Language Agents on Challenging Scientific Tasks](https://arxiv.org/abs/2412.21154)（2024.12）- 面向科学发现的语言智能体训练框架
- [Feynman-0 Flash: First Steps Toward Scalable RL on Science Tasks](https://arxiv.org/abs/2612.07814) (2026.12) - 基于 GLM-5.3-Flash 通过强化学习训练的科学 Agent 模型，在由物理学家编写的物理科研任务上仅以程序化测试结果作为奖励，在 Terminal-Bench-Science 上取得 10.0% vs 4.8% 的 pass@1 成绩，且大部分迁移收益体现在物理学以外的学科
- [Galactica: A Large Language Model for Science](https://arxiv.org/abs/2211.09085)（2022.11）

### 📈 评测与基准
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 来自 44 篇同行评审论文、覆盖 4 个学科的 102 个可执行任务，配容器化评测
- [Scientist-Bench](https://github.com/HKUDS/AI-Researcher) - 用于将 LLM 智能体生成的研究成果与高质量科研工作相对比的综合基准
- [SciTrust: Evaluating the Trustworthiness of Large Language Models for Science](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-)（2024）- 科学 LLM 可信度评测框架
- [SciBench: Evaluating College-Level Scientific Problem-Solving Abilities](https://arxiv.org/abs/2307.10635)（2023）- 科学推理基准
- [ChartCoder Evaluation](https://aclanthology.org/2025.acl-long.363/) - 图表到代码生成的基准

---
## 🔬 领域特定应用

### 🧬 生物与医学

#### 蛋白质与药物发现
- [AtomWorks (RosettaCommons, bioRxiv 2025)](https://github.com/RosettaCommons/atomworks) - 来自 RosettaCommons 的开源“生物分子建模版 Torchvision”：atomworks.io 解析、清洗并转换生物分子结构与序列（mmCIF、PDB、FASTA、SMILES、MOL），将其统一为基于 biotite 构建的 AtomArray 表示；atomworks.ml 为深度学习流水线中的数据集特征化与采样提供可组合的预构建 Transforms。它是 RosettaCommons Foundry 模型（RF3、RFD3、ProteinMPNN）训练与推理的共享结构骨干（DOI 10.1101/2025.08.14.670328，479+ stars，BSD-3-Clause，活跃维护中）
- [CryoDRGN](https://github.com/ml-struct-bio/cryodrgn) - 基于神经网络的冷冻电镜异质性重构，可从单颗粒图像建模连续的三维结构分布，其 CryoDRGN-ET 版本进一步扩展到细胞内冷冻电子断层扫描（MIT CSAIL，Nature Methods 2021/2024）
- [ModelAngelo](https://github.com/3dem/model-angelo) - 用深度学习从冷冻电镜密度图自动构建原子模型的程序，可依据电子密度快速、高精度地完成蛋白质结构的从头解析（3DEM/EMBL，169+ stars）
- [Topaz (Nature Communications 2019)](https://github.com/tbepler/topaz) - 面向冷冻电子显微镜的深度学习颗粒挑选框架，采用正样本-无标签卷积神经网络，在显微图像中以有竞争力的精度检测蛋白颗粒，且所需标注样本远少于全监督基线；它充当冷冻电镜结构解析流水线的自动化前端，可与 CryoSPARC/RELION 工作流配合使用，并提供预训练通用模型、显微图像去噪与 CPU/GPU 推断（Bepler Lab，MIT，222+ stars，GPL-3.0，2019-2026 持续维护）
- [AlphaFold](https://github.com/google-deepmind/alphafold) - 蛋白质结构预测
- [AlphaFold3](https://github.com/google-deepmind/alphafold3) - AlphaFold 3 推断流水线，可统一预测蛋白质、核酸、小分子、离子与翻译后修饰的生物分子结构（Google DeepMind，Nature 2024）
- [AlphaFold Server](https://alphafoldserver.com/) - Google DeepMind 与 Isomorphic Labs 提供的免费易用网页平台，可运行 AlphaFold 3 预测生物分子结构与相互作用，让缺少本地算力的研究者通过可检索的蛋白质组界面建模蛋白质、核酸、小分子、离子与翻译后修饰（2024）
- [AlphaProteo](https://github.com/google-deepmind/alphaproteo) - 用于从头设计高亲和力蛋白结合物的深度学习系统，在包括难处理的胞内蛋白等多种靶标类别上实现强结合，成功率显著高于传统湿实验筛选方法（Google DeepMind，Nature 2024）
- [AlphaPulldown](https://github.com/KosinskiLab/AlphaPulldown) - 使用 AlphaFold-Multimer 与 AlphaFold 3 进行蛋白质组规模蛋白-蛋白相互作用筛选的自动化流水线，支持灵活的输入形式（UniProt ID、FASTA、残基区间、多聚体、AF3 JSON 特征）并集成下游分析以筛选优先命中（Kosinski Lab，EMBL，Nature Protocols 2024，317+ stars，GPL-3.0）
- [RareFold](https://github.com/PatrickBryant1/RareFold) - 面向含非天然氨基酸蛋白质的结构预测与设计，可用 AI 对合成生物学构建体与扩展遗传密码系统进行建模（133+ stars，2025）
- [ColabFold (2025 Updates)](https://github.com/sokrypton/ColabFold) - AlphaFold/ESMFold 的易用实现，支持 AF3 JSON 导出与数据库更新
- [OpenFold](https://github.com/aqlaboratory/openfold) - 可训练、内存高效的 AlphaFold2 PyTorch 复现与重训练版本，为其学习动态与分布外泛化提供了新见解；被广泛用作开源 AlphaFold2 主干，支撑众多下游蛋白结构预测与设计流水线（Columbia AlQuraishi Lab & OpenFold Consortium，Nature Methods 2024）
- [OpenFold3](https://github.com/aqlaboratory/openfold-3) - 完全开源（Apache 2.0）的生物分子结构预测模型，复现 AlphaFold3，学术与商业用途均可免费使用（Columbia AlQuraishi Lab & OpenFold Consortium，2025）
- [Protenix](https://github.com/bytedance/Protenix) - AlphaFold 3 的可训练 PyTorch 复现
- [HelixFold3](https://github.com/PaddlePaddle/PaddleHelix/tree/dev/apps/helixfold3) - 百度在 PaddlePaddle 中对 AlphaFold3 的开源复现，在 PaddleHelix 生物计算平台内提供预训练权重与推断流水线，可统一预测蛋白质、核酸、配体、离子与翻译后修饰的结构（Baidu，bioRxiv 2024）
- [RoseTTAFold-All-Atom](https://github.com/baker-laboratory/RoseTTAFold-All-Atom) - 面向蛋白-核酸-小分子-金属离子复合物的全原子生物分子结构预测，可精确建模蛋白质之外的共价修饰与组装体（Baker Lab，Science 2024）
- [Chai-1](https://github.com/chaidiscovery/chai-lab) - 用于生物分子结构预测（蛋白质、小分子、DNA、RNA、聚糖）的多模态基础模型，在各基准上达到 SOTA，可选支持 MSA/模板（Chai Discovery，2024）
- [Chai-2 (Chai Discovery, 2025)](https://github.com/chaidiscovery/chai-lab) - 用于生物分子结构预测的新一代多模态基础模型，在 CASP16 排名第一，并在 CASP16 数据集上优于 AlphaFold 3，在抗体-抗原与蛋白-蛋白复合物上提升明显；开放权重并提供免费网页界面（仓库 2K+ stars）
- [IntelliFold](https://github.com/IntelliGen-AI/IntelliFold) - 面向通用与专门生物分子结构预测的可控基础模型，覆盖蛋白质、核酸与复合物，并提供公开网页服务器支持交互式预测流程（IntelliGen AI，223+ stars，Apache 2.0，2025）
- [SimpleFold (Apple, arXiv 2025)](https://github.com/apple/ml-simplefold) - 仅使用通用 Transformer 层的流匹配蛋白质折叠模型，参数规模扩展至 3B，并在 860 万个以上蒸馏结构上训练；它挑战了对复杂领域专用架构的依赖，支持 PyTorch 与 MLX 后端，模型规模从 100M 到 3B 参数（985+ stars，MIT License）
- [NeuralPLexer](https://github.com/zrqiao/NeuralPLexer) - 基于多尺度深度生成模型的构象状态特异的蛋白-配体复合物结构预测，可对分子相互作用进行构象状态感知建模（329+ stars，2024）
- [Boltz](https://github.com/jwohlwend/boltz) - 首个达到 AlphaFold3 级精度的完全开源模型，结合亲和力预测速度快 1000 倍（MIT）
- [Boltz-2 (MIT & Recursion, 2025)](https://github.com/jwohlwend/boltz) - 新一代生物分子基础模型，在单一框架内联合预测蛋白-配体复合物结构与结合亲和力；在 FEP+ 基准上以约 20 秒达到 FEP 级精度（Pearson 相关约 0.62），在 CASP16 亲和力挑战中优于所有方法，并在 MF-PCBA 命中发现筛选中把平均精度提高一倍（MIT License）
- [BoltzGen](https://arxiv.org/abs/2511.18345) - 通过生成模型进行从头蛋白结合物设计，在所测试的新靶标中有 66% 达到纳摩尔级结合（MIT，2025）
- [Proteina-Complexa](https://github.com/NVIDIA-Digital-Bio/Proteina-Complexa) - 具有测试时优化的基于流的生成模型，用于原子级蛋白结合物设计，在结合物基准上达到 SOTA（ICLR 2026 Oral，NVIDIA）
- [PXDesign (ByteDance, 2025)](https://github.com/bytedance/PXDesign) - 基于 Protenix 基础模型的快速、模块化且准确的从头蛋白结合物设计，在多种靶标上取得 17-82% 的纳摩尔命中率，相比 AlphaProteo 与 RFdiffusion 等方法提升 2-6 倍（229+ stars，Apache 2.0）
- [ODesign (OTeam-AI4S, 2025)](https://github.com/OTeam-AI4S/ODesign) - 面向全对全生物分子相互作用设计的全原子生成式世界模型，可实现蛋白质、核酸、小分子与环肽的跨模态生成，具备细粒度的表位级控制，设计吞吐量比模态专用基线快 2-4 个数量级（316+ stars，Apache 2.0）
- [OpenDDE (Aureka Research, 2026)](https://github.com/aurekaresearch/OpenDDE) - 开源全原子生物分子基础模型，把共折叠变成可扩展的引擎，用于药物发现中蛋白质、核酸与小分子的结构预测、设计与优化；在 PXMeter-AB、FoldBench-AB 与 2026ARK-AB 抗体-抗原基准上排名第一（263+ stars，Apache 2.0）
- [La-Proteina (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/la-proteina) - 部分潜变量流匹配模型，可联合生成蛋白质的氨基酸序列与完整原子结构（含主链与侧链）（2025）
- [Proteina (NVIDIA, ICLR 2025 Oral)](https://github.com/NVIDIA-Digital-Bio/proteina) - 大规模基于流的蛋白主链生成器，利用分层折叠类别标签作为条件，并配以定制的可扩展 Transformer 架构，实现可控的从头蛋白设计（264+ stars）
- [xfold](https://github.com/Shenggan/xfold) - 让 AlphaFold3 更普及：用 PyTorch 重实现以加速蛋白结构预测研究
- [MegaFold](https://github.com/Supercomputing-System-AI-Lab/MegaFold/) - 加速 AlphaFold3 训练的跨平台系统优化，提速 1.73 倍、内存降低 1.23 倍
- [BioNeMo Inference Runtime (NVIDIA BioNeMo, 2026)](https://github.com/NVIDIA-BioNeMo/BioNeMo-Inference-Runtime) - 面向生物分子结构预测与设计的 GPU 加速推理运行时，通过融合 CUDA/CuTeDSL 内核、CUDA 图以及无需构建 TensorRT 引擎的 GPU 常驻特征化与循环（recycling），在五阶段 FASTA/MSA 到 PDB/mmCIF 流水线背后统一支持 Boltz-1/2（含亲和力）、OpenFold2/3、Protenix 与 RFProteína；在 H100 上相比参考 PyTorch `torch.compile`/eager 分别实现 OpenFold3 6.27x/8.20x 与 Boltz-2 3.81x/6.35x 的几何平均加速，以 `bionemo-ir` PyPI 包形式分发（90+ 星标，Apache 2.0）
- [Biomolecular Inference Optimization Kits (Anthropic, 2026)](https://github.com/anthropics/uplifting-biomolecular-modeling) - 面向开源蛋白质与基因组机器学习工具的 36 个即插即用推理优化套件 — 覆盖共折叠（AlphaFold3、Boltz-2、OpenFold3、Protenix v1/v2、Chai-1、RoseTTAFold3、OpenDDE）、结合物与主链设计（RFdiffusion1/3、Proteina-Complexa、Genie 3、BoltzGen、BindCraft、PXDesign）、蛋白质/基因组语言模型（ProteinMPNN、ESMFold2、ESMC、Evo 2）以及调控基因组学（Enformer、Borzoi、ChromBPNet、GPN-Star） — 共享包含融合 CUDA/Triton/XLA 内核（FlashPairformer、三角注意力/乘法）、统一 `off`/`exact`/`fast`/`big` 模式（`exact` 模式下输出按位完全一致；H100 `big` 模式在单张 GPU 上可容纳多达 3,000 个 Boltz-2 token 或 6,000 个 OpenFold3 token）及多 GPU 拆分（`--n_gpu P`）的通用运行时，并打包为面向 H100 80 GB 的版本锁定 Docker/Apptainer/venv 技术栈（416+ stars，Apache 2.0）
- [Graphormer](https://github.com/microsoft/Graphormer) - 用于分子建模的通用深度学习主干
- [DiffDock](https://github.com/gcorso/DiffDock) - 基于扩散的分子对接，在盲对接上达到 SOTA，把配体构象预测视为 SE(3) 上的生成式扩散，DiffDock-L 更新进一步改善泛化（MIT CSAIL，ICLR 2023）
- [GNINA](https://github.com/gnina/gnina) - 扩展 AutoDock Vina 的分子对接深度学习框架，加入卷积神经网络打分函数，在多种靶标类别上取得更优的虚拟筛选富集与构象预测；被广泛用于基于结构的药物设计（J. Cheminformatics，915+ stars，持续维护）
- [DynamicBind (NeurIPS 2024)](https://github.com/luwei0917/DynamicBind) - 深度等变生成模型，可预测配体特异的蛋白-配体复合物结构并刻画受体构象的动态柔性，从而对柔性蛋白靶标进行准确对接
- [PLACER](https://github.com/baker-laboratory/PLACER) - 完全在原子层面运行的图神经网络，用于蛋白-配体构象系综预测与对接，通过快速随机去噪生成多样解以建模构象异质性（Baker Lab，bioRxiv 2025）
- [targetdiff](https://github.com/guanjq/targetdiff) - 面向靶标感知分子生成的三维等变扩散（ICLR2023）
- [DiffSBDD (Nature Machine Intelligence 2024)](https://github.com/arneschneuing/DiffSBDD) - 用于基于结构的药物设计的 E(3) 等变扩散模型，联合去噪连续原子坐标与离散原子/键类型，以蛋白结合口袋几何为条件生成三维分子，支持骨架跃迁与连接片段设计，在 CrossDocked2020 基准上具有强结合亲和力与合法性（MIT，534+ stars，被广泛引用）
- [SeFMol (Science Advances 2026)](https://github.com/ispc-lab/SeFMol) - 结合强化学习的半柔性分子扩散模型，用于基于结构的药物设计，采样速度提升 20 倍，并提供无需编程的分子设计网页平台（ISPC Lab，同济大学，2026）
- [LDDM (bioRxiv 2026)](https://github.com/LPDI-EPFL/lddm) - 统一的口袋条件三维生成模型，可在单一模型内完成可合成的基于结构药物设计，覆盖从头设计、片段生长与连接、对接、共价配体的部分对接以及局部可编程设计，并在前瞻性配体设计案例中验证了虚拟化学空间中的可合成生成；模型与数据发布于 Zenodo（EPFL LPDI，105+ stars，MIT License，2026）
- [ShEPhERD-2 (MIT Coley Lab, bioRxiv 2026)](https://github.com/coleygroup/shepherd2) - 以显式相互作用 profile（形状、静电与药效团）为条件的 3D 分子生成扩散模型，将其作为分子设计的可组合语言，支持药效团优先级排序、子结构约束与多 profile 组合，用于生物电子等排片段合并、双靶点设计、选择性工程与模态跳跃；提供 HuggingFace 权重、含 xTB 弛豫的 CLI/Python API 以及 MolGenBench/MOSES 评估脚本（[bioRxiv 2026.09.10.750648](https://doi.org/10.64898/2026.09.10.750648)，72+ stars，MIT License）
- [ReQFlow](https://github.com/AngxiaoYue/ReQFlow) - 用于高效蛋白主链生成的精化四元数流，速度比 RFDiffusion 快 37 倍，可设计性 0.972（ICML 2025）
- [AlphaFlow](https://github.com/bjing2016/alphaflow) - 用流匹配微调 AlphaFold 以生成蛋白构象系综，覆盖实验 PDB 状态与生理温度下的分子动力学系综；含 ESMFlow 变体（MIT，526+ stars，2024）
- [BioEmu](https://github.com/microsoft/bioemu) - 微软的生成模型，采样蛋白平衡构象比 MD 模拟快 10 万倍，可在单块 GPU 上预测结构域运动、局部解折叠与隐蔽结合口袋（Science 2025）
- [STARLING (Holehouse Lab, Nature 2026)](https://github.com/idptools/starling) - 潜空间概率去噪扩散模型，可从序列预测本质无序蛋白与区域的粗粒化构象系综，支持 GPU/CPU 推断、轨迹导出与基于 FAISS 的相似性搜索（67+ stars，LGPL-3.0）
- [dynamicPDB (AAAI 2025)](https://github.com/fudan-generative-vision/dynamicPDB) - 动态蛋白质数据库，通过新数据集与 SE(3) 模型扩展把动态行为与物理性质融入蛋白结构，从而更丰富地理解蛋白构象景观（复旦大学，784+ stars）
- [ProteinMPNN](https://github.com/dauparas/ProteinMPNN) - 基于深度学习的从主链结构设计蛋白序列（逆折叠），序列恢复率 52.4%，而 Rosetta 为 32.9%，是现代蛋白设计流水线的核心工具（Baker Lab，Science 2022）
- [LigandMPNN](https://github.com/dauparas/LigandMPNN) - ProteinMPNN 的扩展，可在小分子配体、金属离子与核酸语境下设计蛋白序列，支持结合位点工程与辅因子重设计（Baker Lab）
- [ColabDesign](https://github.com/sokrypton/ColabDesign) - 通过 Google Colab 提供的易用蛋白设计平台，整合 AlphaFold2、RoseTTAFold 与 ProteinMPNN，支持从头幻化设计、固定骨架设计与结合物设计（Sergey Ovchinnikov，2022+）
- [BindCraft](https://github.com/martinpacesa/BindCraft) - 简单准确的从头蛋白结合物设计流水线，借助 AlphaFold2 反向传播、MPNN 与 PyRosetta 实现自动化结合物发现（bioRxiv 2024）
- [BindCraft2](https://github.com/PacesaLab/BindCraft2) - BindCraft 的继任者，将从头设计迷你蛋白、大型结合蛋白、线性与环状肽、同源寡聚体、多结构域结合蛋白、抗体形式（VHH、scFv、Fab）以及锚蛋白重复支架整合进统一的预设驱动工作流；结合 AlphaFold2 序列优化与 ProteinMPNN 重新设计、独立 AlphaFold 模型评估及结构/界面过滤，支持分级 JSON 配置、热点靶向、可选 VHH 人源化以及 PDB/mmCIF/FASTA 输入（苏黎世大学 Pacesa Lab，Zenodo DOI 10.5281/zenodo.24438235，490+ stars，限制托管的源码可用协议，2026）
- [Genie 2](https://github.com/aqlaboratory/genie2) - 用于可扩展蛋白结构设计的扩散模型，具备多基序骨架搭建能力，通过 SE(3) 等变注意力与大规模数据增强，在设计性、多样性与新颖性上达到最优（AlQuraishi Lab，2024）
- [Genie 3 (AlQuraishi Lab, 2026)](https://github.com/aqlaboratory/genie3) - 快速的全原子 SE(3) 等变扩散模型，用于蛋白设计，在无条件生成、基序骨架搭建与结合物设计上达到最优性能，同时保持等变架构的计算效率（bioRxiv 2026）
- [Chroma](https://github.com/generatebio/chroma) - 用于可编程蛋白设计的生成模型，结合扩散建模、等变图神经网络与条件随机场以高效采样多样的全原子结构；通过可组合的条件器（子结构、对称性、形状与神经网络预测）支持条件生成；已获晶体学验证（Generate Biomedicines，Nature 2023）
- [EvoDiff](https://github.com/microsoft/evodiff) - 在进化规模数据库上进行生成式蛋白序列设计的离散扩散框架，通过顺序无关的自回归扩散支持无条件生成、进化引导的条件设计、基序骨架搭建与本质无序区生成，使蛋白设计可仅依赖序列而无需结构先验（Microsoft Research，Nature Communications 2024）
- [DISCO](https://github.com/DISCO-design/DISCO) - 通用多模态蛋白设计框架，通过基于扩散的生成建模实现化学的 DNA 编码，从而支持可编程酶设计与多样蛋白生成（190+ stars，Apache 2.0，2026）
- [SwitchCraft](https://github.com/bjing2016/switchcraft) - 通过结构预测模型参数化的组合式设计约束进行反向传播，以编程方式设计状态切换蛋白的框架；可对任意小分子分析物从头设计别构调节剂与荧光生物传感器（79+ stars，MIT License，ICML 2026）
- [RFdiffusion3](https://github.com/RosettaCommons/RFdiffusion) - 最新的 RFdiffusion 蛋白结构设计版本，提速 10 倍并具备原子级精度（2025 年 12 月）
- [RFD4-Proteina (Baker Lab × NVIDIA, 2026)](https://github.com/RosettaCommons/RFD4-Proteina) - 用于生物分子设计的流匹配基础模型，支持序列-结构协同设计，覆盖单体、蛋白与 DNA 结合物、抗体与纳米抗体、酶与基序骨架搭建以及小分子口袋；可通过标注的 CIF 输入或基于文本的 YAML 规格（固定基序、热点、埋藏、氢键）提供丰富条件，结合由结构预测预言机打分的奖励引导集束搜索，以及用于精修或多样化既有结构的部分扩散；提供 PyPI 包、Hugging Face 权重/数据集/Diffusers 流水线与浏览器 Studio Spaces（bioRxiv 2026，637+ stars，BSD-3-Clause）
- [RFantibody](https://github.com/RosettaCommons/RFantibody) - 基于结构的从头抗体设计流水线，建立在 RFdiffusion 之上，可计算生成靶标特异性抗体（RosettaCommons，2025）
- [IgGM](https://github.com/TencentAI4S/IgGM) - 用于功能性抗体与纳米抗体设计的生成式基础模型，支持从头生成、亲和力成熟、逆设计、结构预测与人源化（腾讯 AI4S，ICLR 2025）
- [DrugAssist](https://github.com/blazerye/DrugAssist) - 基于 LLM 的分子优化工具
- [GenMol](https://github.com/NVIDIA-Digital-Bio/genmol) - ICML 2025 的药物发现通用模型，使用掩码离散扩散与基于片段的生成，并以分子上下文为引导（NVIDIA）
- [FoldBack (AISciLab, 2026)](https://github.com/AISciLab/FoldBack) - 靶标感知的肽设计框架，通过蛋白语言模型的多模态适配器微调（ESMC + ProteinMPNN 特征）把受体序列与结构作为上下文，并结合基于强化学习的三维动态反馈（ESMFold 结构评估）抑制不真实的肽构象；附带系统性评估流水线，覆盖肽-靶标亲和力、结构质量、理化性质、多样性与新颖性（142+ stars，Apache 2.0，2026）
- [REINVENT](https://github.com/MolecularAI/Reinvent) - 工业级基于强化学习的从头分子设计生成平台，采用 Transformer 架构，支持多目标优化、骨架修饰与课程学习（AstraZeneca MolecularAI，REINVENT 4，2024）
- [mint](https://github.com/VarunUllanat/mint) - 学习蛋白-蛋白相互作用的语言
- [Mol-Instructions](https://github.com/zjunlp/Mol-Instructions) - 面向化学/生物学 LLM 的大规模生物分子指令数据集（ICLR2024）
- [Uni-Mol](https://github.com/deepmodeling/Uni-Mol) - 通用三维分子预训练框架，含 2.09 亿个构象；Uni-Mol2 在 8 亿构象上扩展至 11 亿参数，用于分子性质预测、对接与量子化学（ICLR 2023，NeurIPS 2024）
- [ChemBERTa](https://github.com/seyonechithrananda/bert-loves-chemistry) - 化学语言模型
- [DeepChem](https://github.com/deepchem/deepchem) - 面向化学的机器学习
- [TorchDrug](https://github.com/DeepGraphLearning/torchdrug) - 功能强大且灵活的药物发现机器学习平台，基于 PyTorch 提供分子性质预测、生成模型、知识图谱推理与反应预测的完整工具（1.5K+ stars）
- [DeepMol](https://github.com/BioSystemsUM/DeepMol) - 面向药物发现工作流的统一 ML/DL 框架，整合 RDKit、DeepChem 与 scikit-learn，并提供 SHAP 可解释性
- [Chemprop](https://github.com/chemprop/chemprop) - 用于分子性质预测、ADMET 建模与反应预测的消息传递神经网络，在 MoleculeNet 上达到 SOTA，广泛用于制药药物发现（MIT，2.3K+ stars）
- [KERMT (NVIDIA BioNeMo, arXiv 2025/2026)](https://github.com/NVIDIA-BioNeMo/KERMT) - 面向小分子药物性质预测（ADMET 与动力学）的预训练图 Transformer 模型，基于 GROVER 扩展了多 GPU 分布式预训练、按任务亲和度分组的多任务微调以及 cuik-molmaker GPU 加速特征化；在 HuggingFace 开源 NV-KERMT-70M v2.1 对比预训练权重，相比 KERMT 基线在 Biogen、ExpansionRX 和 ChEMBL-MT 上分别提升 7.6%、9.9% 和 9.5%，并提供两组多任务 ADMET 基准划分与 Agent Skills（109+ stars，代码采用 Apache 2.0 / 权重采用 NVIDIA Open Model Agreement）
- [Madrigal (Harvard Zitnik Lab, arXiv 2025)](https://github.com/mims-harvard/Madrigal) - 基于临床前数据预测联合用药临床结局的统一多模态模型：将 21,842 种化合物的分子结构、知识图谱、细胞活力与转录组模态对齐至共享潜空间，即使药物仅在部分模态中有观测数据也能预测联合结局；在 158 项专家标注和 795 项患者报告的联合用药结局上训练（[arXiv 2503.02781](https://arxiv.org/abs/2503.02781)），在 28 组临床试验臂头对头比较中通过 25 组验证（中性粒细胞减少、贫血、脱发、低血糖发生率），并在纵向患者队列、独立肿瘤学队列及 AML 患者来源异种移植模型中完成验证；提供预计算的 DrugBank/TWOSIDES 归一化排名预测分数、通过 Harvard Dataverse 发布的模态预训练与微调检查点以及快速上手 Notebook（45+ stars，MIT 协议，持续维护）
- [RDKit](https://github.com/rdkit/rdkit) - 化学信息学工具包
- [ParetoMol (Digital Discovery 2026)](https://github.com/IlkhamFY/paretomol) - 经同行评审（DOI 10.1039/D6DD00366D）的浏览器端工作台，用于类药分子的多目标帕累托前沿分析；完全通过 RDKit.js 在客户端运行，无需上传至服务器，并提供 CLI 包及 MCP/智能体基准测试框架；其 ParetoADMET 模型已在 22 项 TDC ADMET 终点上完成基准评测（10+ stars，MIT License，2026）
- [nvMolKit (NVIDIA BioNeMo, 2025)](https://github.com/NVIDIA-BioNeMo/nvMolKit) - 高性能 GPU 加速库，覆盖分子相似性、构象生成与几何弛豫等关键计算化学任务，旨在加速药物发现与分子建模工作流（264+ stars，Apache 2.0）
- [Open Targets](https://www.opentargets.org/) - 开源数据整合平台，用于系统性地识别与排序药物靶标，整合 EMBL-EBI、Wellcome Sanger Institute 与制药伙伴的遗传学、基因组学、化学与药理学数据，以加速疗法发现
- [ESM3](https://github.com/evolutionaryscale/esm) - 980 亿参数的前沿生成模型，可对蛋白序列、结构与功能联合推理，在 27.8 亿个蛋白上训练；生成了与已知 GFP 序列同一性仅 58% 的新型荧光蛋白 esmGFP（EvolutionaryScale，2024）
- [ESM Cambrian / ESMC (EvolutionaryScale & Chan Zuckerberg Biohub, arXiv 2025)](https://github.com/Biohub/esm) - 前沿蛋白语言模型（300M/600M/6B），在数十亿蛋白序列上训练，在 ESM2 之外确立了新的无监督扩展前沿，并涌现出长程结构理解能力；附带 ESMFold2 结构预测（在 Foldbench 蛋白-蛋白与抗体-抗原复合物上取得 SOTA 的 DockQ 通过率、经实验室验证的从头结合物/scFv 设计流程），以及用稀疏自编码器可解释的世界模型特征映射 68 亿蛋白的 ESM Atlas（2.9K+ stars，2025-2026）
- [ProtTrans](https://github.com/agemagician/ProtTrans) - 在数千块 GPU 与 Google TPU 上用 Transformer 架构训练的先进蛋白预训练语言模型，支持蛋白性质预测、特征提取与跨多种下游任务的迁移学习（1.3K+ stars，MIT，2020-2026）
- [ProGen3 (Profluent, 2025)](https://github.com/profluent-ai/progen3) - Profluent 的 ProGen3 蛋白语言模型家族的公开版本，含支持序列与结构条件生成的 PMC-15B，可用于蛋白设计、零样本适应度预测与抗体工程，在适应度与对接基准上达到最优性能（114+ stars，Apache 2.0）
- [ProstT5 (NAR Genomics and Bioinformatics 2024)](https://github.com/mheinzinger/ProstT5) - 在蛋白序列与结构之间互译的双语蛋白语言模型，在 1700 万个 AlphaFoldDB 结构上基于 Foldseek 的 3Di 结构字母表从 ProtT5-XL 微调而来，支持序列到结构预测、结构到序列逆折叠与统一的蛋白表示学习（RostLab，310+ stars）
- [ESMFold](https://github.com/facebookresearch/esm) - 基于 ESM 模型的蛋白结构预测
- [SaProt](https://github.com/westlake-repl/SaProt) - 使用三维结构词表（Foldseek）进行序列-结构联合预训练的结构感知蛋白语言模型，在蛋白工程与适应度预测基准上达到 SOTA（ICML 2024，西湖大学 & Repl）
- [InterPLM (Nature Methods 2025)](https://github.com/ElanaPearl/InterPLM) - 通过稀疏自编码器在蛋白语言模型中发现可解释特征，为蛋白工程与设计提供对 PLM 表示的机理理解（288+ stars，MIT License）
- [AiCE (Cell 2025)](https://github.com/ScorpioLea/AiCE) - AI 辅助突变提名方法，把结构与进化约束整合进蛋白逆折叠模型以优化蛋白功能，兼容 ProteinMPNN、LigandMPNN、ESM-IF1 与 SaProt（中国科学院，359+ stars）
- [EVOLVEpro](https://github.com/mat10d/EvolvePro) - 使用少样本主动学习的计算机定向进化框架，可优化蛋白活性，以最少实验数据实现快速蛋白工程（352+ stars，2023）
- [MULTI-evolve (Arc Institute, Science 2026)](https://github.com/ArcInstitute/MULTI-evolve) - 面向复杂多突变蛋白工程的实验室在环定向进化框架：蛋白语言模型零样本集成提名单突变体，经实验测得的单/双突变体适应度训练神经网络，外推至协同的 5-7+ 突变组合，再由 MULTI-assembly 生成用于基因合成的基于缺刻的诱变寡核苷酸，将工程周期压缩至单轮、仅需约 200 次测量——已在 APEX 上验证超过 100 倍催化活性提升、dCasRx 上 10 倍提升，以及抗 CD122 抗体的多目标增益（Science，DOI 10.1126/science.aea1820，96+ stars，Apache 2.0）
- [DPLM (ByteDance, ICML 2024 / ICLR 2025)](https://github.com/bytedance/dplm) - 扩散蛋白语言模型家族，对蛋白序列与结构展现多样化的生成与预测能力，包括多模态协同生成、条件折叠、逆折叠、基序骨架搭建与表示学习，并公开预训练权重与训练脚本（327+ stars，ICML 2024，ICLR 2025，ICML 2025 Spotlight）
- [Foldseek](https://github.com/steineggerlab/foldseek) - 使用学习得到的 3Di 结构字母表（VQ-VAE）把三级相互作用离散为结构 token，实现快速准确的蛋白结构搜索，可在序列搜索的速度下完成蛋白宇宙规模的结构比对（比 DALI/TM-align 快 4-5 个数量级），并支撑 SaProt、ESMAtlas 搜索与 AFDB 聚类等众多 AI4S 工具（Steinegger Lab，Nature Biotechnology 2023）
- [ImmunoStruct (Nature Machine Intelligence 2025)](https://github.com/KrishnaswamyLab/ImmunoStruct) - 多模态深度学习框架，整合肽-MHC 蛋白序列、结构与生化性质，结合癌症-野生型对比学习预测传染病表位与癌症新抗原的 I 类免疫原性，支持个性化疫苗设计（Krishnaswamy Lab，耶鲁大学）
- [mosaic](https://github.com/escalante-bio/mosaic) - 组合目标蛋白设计框架，通过基于 JAX 的梯度优化在连续松弛序列空间上整合 Boltz、AlphaFold2、OpenFold3、ProteinMPNN 与 ESM，用于多性质结合物设计（319+ stars，MIT License，2025）
- [Chaperone (RosettaCommons, bioRxiv 2026)](https://github.com/RosettaCommons/chaperone) - 统一的工具集 harness，使结构生物学工具能够互操作以实现可靠的智能体蛋白质设计，将设计、折叠、序列与分析模块——RFD3/RFD2、Proteina-Complexa、BindCraft、BoltzGen、DISCO、Protein/LigandMPNN、AF3、RF3、Boltz-2、Chai-1、Protenix、OpenFold3、ESMFold2 以及 RMSD/Foldseek/RASA/H-bond 指标——串联为具备自动 SLURM 编排、分块与路径追踪的可复现流水线；内置适用于 Claude Code/Codex 编写、运行与调试流水线的 agent skills 和 AGENTS.md 项目上下文，已在小分子结合蛋白、纳米颗粒、对称组装体和酶设计中得到验证（184+ stars，MIT 协议）
- [TxGemma (Google DeepMind, 2025)](https://huggingface.co/collections/google/txgemma-release-67dd92e931c857d15e4d1e87) - 基于 Gemma-2 的开放 LLM 家族（2B/9B/27B），面向疗法开发，在来自 Therapeutics Data Commons 的 700 万个样本上微调；支持小分子、蛋白质、核酸、疾病与细胞系的分类、回归与生成任务，并提供用于科学对话与智能体集成的对话变体（Agentic-Tx），在 64/66 项疗法任务上持平或超越 SOTA（权重开放于 HuggingFace）
#### 基因组学与生物信息学
- [RhoFold+](https://github.com/ml4bio/RhoFold) - 使用在 2370 万条序列上预训练的 RNA 语言模型进行端到端 RNA 三维结构预测，在 RNA-Puzzles 与 CASP15 上优于现有方法和人类专家组（Nature Methods 2024）
- [NuFold (Nature Communications 2025)](https://github.com/kiharalab/NuFold) - 采用灵活核碱基中心表示的 RNA 三级结构端到端深度学习方法，在测试 RNA 上达到约 7 Å 的 C1' RMSD，并预测了覆盖 2200 多个 RNA 家族的约 54.5 万个结构（Kihara Lab，普渡大学，50+ stars）
- [RNA-FM (Nature Methods 2024)](https://github.com/ml4bio/RNA-FM) - 在数百万条 RNA 序列上训练的 RNA 基础模型，用于通用的 RNA 序列理解，支撑非编码 RNA 的下游结构预测、功能注释与表示学习（ml4bio，372+ stars）
- [RiNALMo (Nature Communications 2025)](https://github.com/lbcb-sci/RiNALMo) - 6.5 亿参数的通用的 RNA 语言模型，在 3600 万条非编码 RNA 序列上预训练，在二级结构预测、剪接位点预测、平均核糖体负载与 ncRNA 分类等结构预测任务上泛化能力强（lbcb-sci，165+ stars，Apache-2.0）
- [RNAPro (NVIDIA, 2026)](https://github.com/NVIDIA-Digital-Bio/RNAPro) - 与斯坦福 Das Lab 及 Kaggle 竞赛获胜者共同开发的最先进 RNA 三维折叠模型，采用 4.88 亿参数的类 AF3 架构，结合 MSA 与基于模板的建模，支撑结构驱动的药物发现与 RNA 疗法设计（NVIDIA-Digital-Bio，Apache 2.0）
- [gRNAde](https://github.com/chaitjo/geometric-rna-design) - 使用几何深度学习进行三维 RNA 结构与功能逆设计的生成式 AI 框架，从三维结构中学习设计规则以刻画复杂的三级相互作用（假结、非经典碱基配对），在设计适配体与核酶等功能性 RNA 时达到专家级准确度（bioRxiv 2025）
- [AIDO.ModelGenerator](https://github.com/genbio-ai/ModelGenerator) - GenBio AI 面向"AI 驱动数字生物体"的软件栈，支持跨 DNA、RNA、蛋白质、结构与单细胞任务对多尺度生物基础模型进行适配与微调，提供可复现的 CLI 与预训练模型库（2025）
- [Evo 2](https://github.com/ArcInstitute/evo2) - Arc Institute 的 400 亿参数基因组基础模型，在来自所有生命域的 9 万亿个核苷酸上训练，支持 100 万碱基对上下文，用于通用的 DNA/RNA/蛋白质预测与设计（Nature 2026）
- [Carbon (Hugging Face, 2026)](https://github.com/huggingface/carbon) - 在 Carbon Pretraining Corpus 的 1T token（约 6T DNA 碱基对）上训练的因果基因组基础模型家族，通过混合文本/6-mer 分词器整合真核基因、mRNA 转录本与原核基因组；Carbon-3B 在序列恢复、变异效应预测与扰动等零样本 DNA 评测中与 Evo2-7B 持平或更优（Apache 2.0，201+ stars）
- [Nucleotide Transformer](https://github.com/instadeepai/nucleotide-transformer) - 在 3000 多个人类基因组与 850 多个物种上预训练的基因组与转录组基础模型，可进行染色质可及性预测、剪接位点检测与启动子分类，并提供多种模型规模（InstaDeep、NVIDIA & TUM，Nature Methods 2023）
- [HyenaDNA](https://github.com/HazyResearch/hyena-dna) - 使用次二次 Hyena 算子替代 Transformer 注意力的长程基因组基础模型，上下文长度可达 100 万核苷酸，用于染色体尺度的 DNA 序列建模与下游基因组任务（Stanford Hazy Research，NeurIPS 2023，784+ stars，Apache 2.0）
- [Caduceus (ICML 2024)](https://github.com/kuleshov-group/caduceus) - 基于 Mamba 状态空间架构的双向 DNA 语言模型，以线性时间复杂度实现高效的基因组长序列建模，并内置反向互补等变性；在染色质可及性、增强子与启动子预测基准上表现优异（Stanford & UC Berkeley，500+ stars）
- [CodonFM (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/CodonFM) - 在来自 2 万多个物种的 1.3 亿条蛋白编码序列上训练的密码子分辨率语言模型家族，支持跨物种基因表达预测与密码子层面的功能基因组学（2025）
- [LucaOne](https://github.com/LucaOne/LucaOne) - 具备统一核酸与蛋白质语言的通用生物学基础模型，整合 DNA/RNA/蛋白质序列（Nature Machine Intelligence 2025）
- [Geneformer](https://github.com/lcrawlab/Geneformer) - 通过掩码基因预测在 1.04 亿个人类转录组上预训练的单细胞 Transformer 基础模型，可在标注数据有限的情况下迁移学习用于细胞类型分类、基因网络分析与计算机扰动（Nature 2023，V2 2024）
- [Nicheformer](https://github.com/theislab/nicheformer) - 在单细胞与空间转录组数据上联合训练的基础模型，可在细胞与组织空间语境之间进行统一表示学习，用于细胞类型预测、空间域推断与跨模态整合（theislab，bioRxiv 2024，164+ stars）
- [scFoundation](https://github.com/biomap-research/scFoundation) - 1 亿参数的基础模型，在覆盖约 2 万个基因的 5000 万以上人类单细胞转录组上预训练，在基因表达增强、药物响应与扰动预测上达到 SOTA（Nature Methods 2024）
- [scPRINT (Nature Communications 2025)](https://github.com/cantinilab/scPRINT) - 基于大型 Transformer 的单细胞基础模型，在 5000 万个细胞上预训练，用于稳健的基因网络推断、表达去噪、细胞嵌入与零样本标签预测，利用 ESM2 蛋白嵌入与双向 Transformer 架构（Cantini Lab，148+ stars，GPL-3.0）
- [Tahoe-x1](https://github.com/tahoebio/tahoe-x1) - Apache 2.0 许可的单细胞基础模型家族，可扩展至 30 亿参数，在包含扰动数据的 2.66 亿个细胞图谱上预训练，并随训练、嵌入与下游基准测试工作流一同发布，面向疾病相关的单细胞任务（2025）
- [Stack](https://github.com/ArcInstitute/stack) - Arc Institute 的单细胞基础模型，通过新颖的表格注意力架构在推理时实现上下文学习，在 1.5 亿个统一预处理的细胞上训练，用于泛化生物学效应并在新语境中生成未见过的细胞图谱（2025）
- [CellFM (Nature Communications 2025)](https://github.com/biomed-AI/CellFM) - 8 亿参数的单细胞基础模型，在约 1 亿个人类细胞上预训练，是迄今最大的单一物种单细胞语料，采用线性时间复杂度的增强保留网络（ERetNet）替代标准 Transformer 注意力；支持细胞类型注释、扰动响应预测、基因功能预测与基因网络分析，并提供预训练权重与 LoRA 微调脚本（中山大学、重庆大学 & 华为，117+ stars，CC BY-NC-ND 4.0）
- [State (Arc Institute, bioRxiv 2025)](https://github.com/ArcInstitute/state) - 可在多种语境下预测细胞扰动响应的机器学习模型，提供状态转移（ST）与状态嵌入（SE）两种变体，配有 CLI 工具、PyPI 分发与 Virtual Cell Challenge 集成（575+ stars）
- [TranscriptFormer (Chan Zuckerberg Initiative, bioRxiv 2025)](https://github.com/czi-ai/transcriptformer) - 生成式单细胞基础模型家族（TF-Metazoa、TF-Exemplar、TF-Sapiens），通过表达感知的自回归 Transformer 联合建模基因及其表达水平，在跨 12 个物种、覆盖 15.3 亿年进化的 1.12 亿个细胞上训练；可实现跨物种的稳健零样本细胞类型分类、人类细胞疾病状态识别，以及细胞类型特异转录因子与基因-基因调控关系的预测，支持 pip 安装并提供预训练权重（CZI，166+ stars，MIT License）
- [scvi-tools](https://github.com/scverse/scvi-tools) - 面向单细胞与空间组学分析的深度概率框架，整合 scVI、scANVI、totalVI 等 VAE 模型，用于批次校正、细胞注释、多组学整合与 RNA 速率分析（scverse/NumFOCUS，Nature Methods 2018/2024）
- [CellRank](https://github.com/scverse/cellrank) - 利用马尔可夫链与机器学习从多视角单细胞数据推断细胞命运决定与轨迹动力学的概率框架，整合 RNA 速率、伪时间与代谢标记来预测分化路径与终末状态（scverse/Theis Lab，449+ stars，BSD 3-Clause）
- [cellxgene (Chan Zuckerberg Initiative)](https://github.com/chanzuckerberg/cellxgene) - 单细胞转录组数据的交互式浏览器，可通过快速网页界面可视化 UMAP/t-SNE 嵌入、进行差异表达分析与跨数据集比较；被广泛用于探索图谱规模的单细胞数据集并与 AI/ML 分析工作流集成（773+ stars，MIT License）
- [Helical](https://github.com/helicalAI/helical) - 面向基因组学与转录组学先进预训练生物基础模型的统一框架，为 DNA、RNA 与单细胞模型（包括 Evo 2、Geneformer、scGPT 与 UCE）提供标准化接口与流水线，并简化推断、基准测试与微调工作流（213+ stars，2024-2025）
- [GEARS](https://github.com/snap-stanford/GEARS) - 利用基因-基因知识图谱预测新单基因与多基因扰动转录结果的几何深度学习模型，在组合扰动预测上精确度比先前方法高 40%（Stanford，Nature Biotechnology 2024）
- [scDFM (ICLR 2026)](https://github.com/AI4Science-WestlakeU/scDFM) - 用于稳健单细胞扰动预测的分布式流匹配模型，通过 PAD-Transformer 与多核 MMD 正则化，以对照状态为条件建模受扰细胞表达谱的完整分布；在组合场景中相对最强基线将 MSE 降低 19.6%（西湖大学，41+ stars，MIT License）
- [scTranslator (Nature Biomedical Engineering 2025)](https://github.com/TencentAILabHealthcare/scTranslator) - 预训练大型生成模型，以无需比对的方式将单细胞转录组翻译为蛋白质组，为跨组织与疾病的 CITE-seq、空间 CITE-seq、REAP-seq 与 NEAT-seq 生成缺失的蛋白丰度数据；提供在 200 万个人类细胞、16 万个 PBMC 或 1.8 万个 bulk 样本上预训练的三种模型变体（腾讯 AI Lab Healthcare，96+ stars）
- [scGPT](https://github.com/bowang-lab/scGPT) - 基于 Transformer 的单细胞分析
- [UCE (Stanford SNAP, Nature 2024)](https://github.com/snap-stanford/UCE) - 通用细胞嵌入（Universal Cell Embeddings）：在跨 1100 万个物种的 3600 万个细胞上预训练的零样本单细胞基础模型，通过蛋白语言模型启发的 token 空间学习跨物种基因功能表示；无需微调即可实现零样本细胞类型注释、嵌入，以及未见数据集与物种的整合（338+ stars，MIT License）
- [CellWhisperer (Nature Biotechnology 2025)](https://github.com/epigen/cellwhisperer) - 连接转录组数据与自然语言的多模态 AI，可通过对话式交互、无需编程地对单细胞 RNA-seq 数据集进行直观探索与分析；其微调的 Mistral 7B LLaVA 模型模拟生物学家与生物信息学家的讨论（207+ stars，GPL-3.0）
- [CellTypist](https://github.com/Teichlab/celltypist) - 面向单细胞转录组学的自动细胞类型注释工具，使用梯度提升与逻辑回归结合参考图谱，实现跨数据集的标准化分类（Wellcome Sanger Institute，Nature Biotechnology 2022）
- [mLLMCelltype](https://github.com/cafferychen777/mLLMCelltype) - 用于单细胞转录组自动细胞类型注释的多 LLM 共识框架，整合 10 多个大语言模型的预测并进行迭代讨论与不确定性量化，以降低单一模型的偏差，在无参考数据集的情况下可达 95% 准确率；以 CRAN R 包与 PyPI Python 包形式提供，并与 Scanpy/Seurat 集成（2025）
- [Cell2Sentence](https://github.com/vandijklab/cell2sentence) - 通过单细胞转录组学教大语言模型"生物学语言"（ICML 2024）
- [OmicVerse](https://github.com/Starlitnightly/omicverse) - 面向 bulk、单细胞与空间 RNA-seq 多组学分析的统一 Python 框架，包含深度学习反卷积（VAE）与图神经网络，贯通 Bindea、Bindea、scanpy 与 squidpy 生态（Nature Communications 2024）
- [SAVE (ICLR 2026)](https://github.com/fdu-wangfeilab/sc-save) - 结合 LLM 引导的最优传输基因块注意力（Optimal Transport Gene Block Attention）、Gene-Block Attention VAE 与 DiT 条件 OT 流匹配的多条件单细胞 RNA-seq 生成、零样本批次效应校正与扰动预测框架；通过 GenePT 嵌入将约 2 万个无序基因分组为通路一致的基因块，将 RTX 3090 训练时间缩短 191 倍（从 2,391 分钟降至 12.5 分钟），同时在双条件及未见 5 条件生成基准上取得比 scDiffusion 和 CFGen 更低的 Wasserstein 距离；以 `sc-save` PyPI 包及 CLI 形式发布，附带预训练 Hugging Face 模型与可复现 Colab 笔记本（复旦大学，arXiv 2604.16776，4+ Stars，MIT 许可证，2026）
- [ChatSpatial](https://github.com/cafferychen777/ChatSpatial) - 可通过自然语言进行空间转录组分析的 MCP 服务器，整合 SpaGCN、Cell2location、LIANA+、CellRank 等 60 多种方法，支持 Visium、Xenium、MERFISH 平台
- [Enformer](https://github.com/google-deepmind/deepmind-research/tree/master/enformer) - 基因表达预测
- [Borzoi (Nature Genetics 2025)](https://github.com/calico/borzoi) - 深度卷积-Transformer 基因组模型，可直接从 52.4 万碱基的 DNA 序列以 32 bp 分辨率预测细胞与组织特异的 RNA-seq 覆盖度，统一了转录、剪接与多聚腺苷酸化调控；可跨多个调控层面对非编码变异效应打分，在 QTL 基准上与专用模型（APARENT2、Pangolin）相当或更优，并在 7611 条人类与 2608 条小鼠 ENCODE/GTEx 轨道上预训练，权重发布于 HuggingFace（Calico Life Sciences，268+ stars，Apache 2.0，2023-2026）
- [DNABERT](https://github.com/jerryji1993/DNABERT) - DNA 序列分析
- [DNABERT-2 (ICLR 2024)](https://github.com/MAGICS-LAB/DNABERT_2) - 面向多物种基因组理解的高效基础模型与基准，提供上下文感知的核苷酸表示，相较 DNABERT 提升了多样基因组任务的迁移学习（UIUC MAGICS Lab，484+ stars）
- [gReLU (Genentech, 2024)](https://github.com/Genentech/gReLU) - 用于在 DNA 序列上训练、解释与应用深度学习模型的 Python 库，为调控基因组学提供统一框架，支持 CNN 与 Transformer 架构、变异效应预测与归因分析（325+ stars）
- [BioReason (NeurIPS 2025)](https://github.com/bowang-lab/BioReason) - 首个将 DNA 基础模型与 LLM 深度融合用于多模态生物学推理的架构，在 KEGG 疾病通路预测上达到 98% 准确率，在变异效应预测上平均提升 15% 以上，并提供可解释的逐步推理轨迹（bowang-lab，390+ stars）
- [scBERT](https://github.com/TencentAILabHealthcare/scBERT) - 用于基因表达的单细胞 BERT
- [GenePT](https://github.com/yiqunchen/GenePT) - 基因组学的生成式预训练
- [DNA Claude Analysis](https://github.com/shmlkv/dna-claude-analysis) - 使用 Claude Code 与 Python 的交互式个人基因组分析工具包。它解析消费级 DNA 服务的原始分型数据，并在健康风险、药物基因组学、祖源与营养等 17 个类别中分析 SNP，配有终端风格的 HTML 仪表板。
- [OpenCRISPR](https://github.com/profluent-ai/opencrispr) - 首批利用蛋白语言模型开发的 AI 生成开源基因编辑系统，为合成生物学与治疗性基因组编辑提供可编程的 CRISPR-Cas 核酸酶（Profluent，2024）
- [AlphaMissense](https://github.com/google-deepmind/alphamissense) - Google DeepMind 基于 AlphaFold 的分类器，用于蛋白质组范围的错义变异效应预测，为约 7100 万个可能的人类错义变异提供致病性评分，并以 90% 的精确率对 89% 的变异作出分类；预计算结果已集成到 Ensembl VEP 与 UCSC Genome Browser，支持临床变异解读（Science 2023）
- [AlphaGenome](https://github.com/google-deepmind/alphagenome) - Google DeepMind 的统一 DNA 序列基础模型，可从单碱基分辨率到 100 万碱基上下文预测遗传变异的分子后果，通过 Python 客户端与非商业 API 为人类和小鼠基因组联合输出数千条调控轨道（RNA 表达、剪接、染色质可及性、TF 结合、接触图）（2025）
- [GPN-Star (Song Lab, UC Berkeley, bioRxiv 2025)](https://github.com/songlab-cal/gpn) - 系统发育感知的基因组语言模型，在跨多个进化时间尺度的全基因组比对数据上训练，可预测人类、小鼠、鸡、果蝇、线虫与拟南芥基因组的功能约束与变异效应（344+ stars，MIT License）
- [GENERanno (bioRxiv 2025)](https://github.com/GenerTeam/GENERanno) - 面向宏基因组与基因组注释的基因组基础模型，具备 8k 碱基对上下文与 5 亿参数，在 3860 亿碱基对的真核 DNA 上训练；提供专家模型与统一 CLI，用于原核/真核编码序列注释，在 Genomic Benchmarks、Nucleotide Transformer 任务与自定义 Gener 任务上表现强劲（GenerTeam，314+ stars，MIT License）
- [GENERator (bioRxiv 2026)](https://github.com/GenerTeam/GENERator) - 采用 6-mer 分词的長上下文生成式基因组基础模型，用于 DNA 序列建模与生成，提供面向原核与真核基因组的 v2 模型家族，预训练权重发布于 HuggingFace（GenerTeam，460+ stars，MIT License，2025-2026）
- [DeepVariant](https://github.com/google/deepvariant) - Google DeepMind 的深度学习分析流水线，用于从下一代 DNA 测序数据中检出遗传变异（SNP 与 indel），达到人类专家级准确度，被广泛应用于临床基因组学、群体遗传学与精准医学；为多种测序平台与生物基因组提供预训练模型（Nature Biotechnology 2018，3.7K+ stars）
- [DeepConsensus (Nature Biotechnology 2022)](https://github.com/google/deepconsensus) - 面向 PacBio HiFi 测序的深度学习纠错工具，使用 Transformer 将原始环形一致性 subread 组合为最准确的 HiFi 读段；它是人类泛基因组参考联盟生产流水线中的标准预处理步骤，可显著提升下游变异检出准确度（Google/Verily，264+ stars，BSD-3-Clause）
- [Clair3 (Nature Computational Science 2022)](https://github.com/HKU-BAL/Clair3) - 面向长读长测序（PacBio HiFi/ONT）的深度学习胚系小变异检出器，结合快速 pileup 检出与单倍型解析的全比对检出；被人类泛基因组参考联盟生产流水线与 PrecisionFDA 真值挑战广泛采用为标准方案，为多种测序平台提供预训练模型、bioconda/Docker 分发，并配有面向 Claude Code/Codex 的 Clair-skills 智能体插件（HKU-BAL，394+ stars，BSD-3-Clause，持续维护）
- [Casanovo](https://github.com/Noble-Lab/casanovo) - 用于串联质谱从头肽段测序的 Transformer 编码器-解码器，可将 MS/MS 谱图直接翻译为肽段序列而无需参考数据库，从而识别免疫肽组学、抗体库与宏蛋白质组中的新肽段（Noble Lab UW，Nature Communications 2024）
- [InstaNovo (InstaDeep, Nature Machine Intelligence 2025)](https://github.com/instadeepai/InstaNovo) - 将碎片离子峰翻译为肽段序列、用于大规模蛋白质组学中免数据库从头测序的 Transformer，其 InstaNovo+ 以多项式扩散模型形式迭代精修预测序列，另有面向磷酸化蛋白质组学的 InstaNovo-P 与带 FDR 控制的校准置信度工具 Winnow（130+ stars，Apache 2.0，持续维护）
- [DreaMS (Nature Biotechnology 2025)](https://github.com/pluskal-lab/DreaMS) - 面向串联质谱（MS/MS）的 Transformer 基础模型，通过掩码峰预测与色谱保留顺序目标，在 GeMS 数据集中数百万条未注释谱图上自监督学习，生成 1024 维分子表示；在谱图相似性、化学性质与分子指纹预测上达到 SOTA，并驱动 DreaMS Atlas 为代谢组学与天然产物发现注释 2.01 亿以上 MS/MS 谱图（Pluskal Lab，IOCB Prague & MIT，211+ stars，MIT License）
- [Sage (J. Proteome Res. 2023)](https://github.com/lazear/sage) - 用 Rust 编写的高性能开源蛋白质组学数据库搜索引擎，通过碎片索引搜索把原始质谱转换为肽段鉴定，并结合机器学习的 PSM 重打分（LDA）、保留时间预测、嵌合/共碎片谱图搜索与大规模 TMT/非标记定量；具备云原生 S3/GCS/Azure 流式访问、Percolator/Mokapot 兼容输出，并集成进 quantms 与 OpenMS 流水线，在 AI 驱动的蛋白质组学工作流中被广泛采用（312+ stars，MIT License，持续维护）
- [Dorado](https://github.com/nanoporetech/dorado) - Oxford Nanopore 用于纳米孔测序的官方深度学习碱基识别器，把原始电信号转换为 DNA/RNA 序列，并集成修饰碱基（甲基化）检测与高效的 CPU/GPU 推断；是长读长基因组学、表观遗传学与实时测序分析的基础工具（nanoporetech，846+ stars，持续维护）
- [BRAKER3 (Nature Protocols 2023)](https://github.com/Gaius-Augustus/BRAKER) - 全自动真核基因组注释流水线，将自训练的 GeneMark-ETP 与机器学习的 AUGUSTUS 参数结合，从 RNA-seq 与蛋白同源证据预测蛋白编码基因结构，是动物、植物与真菌基因组项目中的标准注释引擎（University of Greifswald，471+ stars，Artistic License 1.0，持续维护）
- [geNomad (Nature Biotechnology 2023)](https://github.com/apcamargo/genomad) - 结合深度学习与基于比对的工具，用于在分离株、宏基因组与宏转录组中识别病毒、质粒及其他可移动遗传元件，将神经网络基因内容分类器与核苷酸序列特征相结合；还可进行病毒分类学归属、宿主基因组中原病毒检测与功能注释，提供含 20 万以上病毒与 100 万以上质粒基因组的预计算数据库，并在 Galaxy 与 NMDC EDGE 上提供网页应用（Berkeley Lab & DOE Joint Genome Institute，334+ stars，持续维护）
- [VAMB (Nature Biotechnology 2021)](https://github.com/RasmussenLab/vamb) - 用于宏基因组分箱的深度学习工具，以共丰度与四核苷酸 k-mer 组成上的变分自编码器，直接从宏基因组重建非冗余微生物基因组箱（MAG），无需参考数据库，在大规模场景下产出比仅基于组成或丰度的方法更高质量的基因组箱；支撑包括人类肠道统一人类胃肠道基因组集（UHGG）在内的大规模微生物组目录，并持续维护（Rasmussen Lab，丹麦技术大学，335+ stars，MIT License）
- [Metabuli (Nature Methods 2024)](https://github.com/steineggerlab/Metabuli) - 灵敏且特异的宏基因组分类学分类器，通过新颖的 k-mer 结构（metamer）联合分析氨基酸与 DNA 序列，利用氨基酸保守性实现灵敏的同源检测，并利用 DNA 突变区分近缘类群；可在用户指定的内存上限内（多数分析 8 GiB 足够）分类短读长、长读长与 contig，在基准测试中优于基于 k-mer 与比对的方法，并提供桌面点选应用、Krona/Sankey 可视化与 bioconda 分发（Kim & Steinegger，首尔国立大学，187+ stars，GPL-3.0，持续维护）
- [glycowork (Glycobiology 2021)](https://github.com/BojarLab/glycowork) - 用于聚糖数据科学与机器学习的 Python 包：可解析并规范化主要表示法（IUPAC-condensed、GlycoCT、WURCS、LinearCode、Oxford、GLYCAM）下的聚糖序列，把聚糖视为有向图以通过聚糖正则表达式进行基序注释与分支特异分析，提供统计富集工作流、可直接发表的 SNFG 图形，以及可通过 pip 安装的预训练深度学习模型，包括用于聚糖性质预测的 SweetNet 图卷积网络与用于凝集素-聚糖结合特异性的 LectinOracle，并附带精选聚糖数据集与蛋白-聚糖结合测量数据（Bojar Lab，105+ stars，MIT License，持续维护）
#### 神经科学与行为分析
- [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) - 使用深度学习对包括人类在内的所有动物进行用户自定义特征的无标记姿态估计，支撑神经科学与动物行为学中的定量行为分析（Nature Neuroscience 2018，5.6K+ stars）
- [SLEAP](https://github.com/talmolab/sleap) - 基于深度学习的多动物姿态追踪与行为分类，可跨物种自动量化社会互动与群体行为（Nature Methods 2022，2.2K+ stars）
- [NeuroAI (Meta FAIR)](https://github.com/facebookresearch/neuroai) - 面向全模态神经-AI 研究的模块化 Python 套件，提供高效数据加载器（NeuralSet）、精选数据集（NeuralFetch）、可扩展训练（NeuralTrain）与统一基准测试（NeuralBench），用于构建和评估神经科学基础模型（Meta FAIR，270+ stars，MIT License，2026）
- [Universal Brain Model (Meta FAIR, 2026)](https://github.com/facebookresearch/universal-brain) - 面向五种脑记录模态（EEG、MEG、iEEG、fMRI 与 fNIRS）的统一基础模型，基于 11.3 万小时人类大脑活动，通过掩码信号重建与刺激预测（各模态独立输入层）预训练；在 NeuralBench 的 74 项任务、60 个模型中于各类设备均排名第一，并开放 1.6M 至 85M 参数的开源权重编码器（308M 大型版本即将推出）、可 pip 安装的包，以及可在 CPU 上运行的 Colab 解码教程（Meta FAIR，729+ stars，MIT 代码 / CC BY-NC 4.0 权重）
- [CEBRA (Nature 2023)](https://github.com/AdaptiveMotorControlLab/CEBRA) - 用于行为与神经联合分析的潜在嵌入学习，可跨模态、物种与实验实现神经活动到行为的一致且可解释的映射（EPFL & Harvard，1K+ stars）
- [Kilosort (Nature Methods 2024)](https://github.com/MouseLand/Kilosort) - 面向细胞外电生理的快速尖峰分选与漂移校正，通过在高密度神经探针记录上进行深度学习，实现通用的神经尖峰分选（MouseLand，609+ stars）
- [SpikeInterface](https://github.com/SpikeInterface/spikeinterface) - 细胞外电生理的统一 Python 框架，为包括 Kilosort 在内的 10 多种基于机器学习的尖峰分选算法提供标准化接口，支持可复现的神经尖峰分选工作流（792+ stars，持续维护）
- [CaImAn (Flatiron Institute)](https://github.com/flatironinstitute/CaImAn) - 大规模钙成像分析的计算工具箱，包含影片处理、运动校正、源提取、尖峰反卷积与结果可视化，利用机器学习在双光子与单光子钙成像数据中自动检测神经元并推断活动（723+ stars，持续维护）
- [TRIBE v2](https://github.com/facebookresearch/tribev2) - Meta FAIR 的视觉、听觉与语言基础模型，用于计算机神经科学，通过映射到皮层表面的统一 Transformer 架构预测自然多模态刺激（视频、音频、文本）引起的 fMRI 脑响应（2026）
- [Brain2Qwerty (Meta FAIR, Nature Neuroscience 2026)](https://github.com/facebookresearch/brain2qwerty) - 利用卷积编码器、Transformer 与字符级语言模型，从 MEG 与 EEG 脑记录中无创解码键入的句子；是 Nature Neuroscience 论文及 Meta 关于脑-AI 交流博文的官方代码（Meta FAIR，894+ stars，CC BY-NC 4.0，2026）
- [braindecode](https://github.com/braindecode/braindecode) - 用于解码 EEG、ECG 或 MEG 信号的深度学习软件，提供标准化的神经网络模型、预处理流水线与评估工作流，服务脑机接口与认知神经科学研究（1.2K+ stars，BSD 3-Clause，持续维护）
- [LaBraM (ICLR 2024 Spotlight)](https://github.com/935963004/LaBraM) - 通过在大规模多机构 EEG 语料上自监督预训练来学习通用 EEG 表示的大型脑模型；引入矢量量化的神经分词器，把异构电极配置统一到共享的神经码本词表中，从而支持跨多种导联布局的单模型预训练与微调，并强迁移到睡眠分期、异常 EEG 检测与事件类型分类基准（674+ stars，MIT License，2024）
- [snntorch](https://github.com/jeshraghian/snntorch) - 用 Python 进行脉冲神经网络深度学习，通过 PyTorch 自动微分实现 SNN 的梯度训练，服务类脑计算与神经形态研究，支持在线学习并提供大量教程（1.9K+ stars，持续维护）
- [nilearn](https://github.com/nilearn/nilearn) - Python 中面向神经影像的机器学习与统计学习库，为 fMRI 与 MRI 分析提供易用工具，包括解码、连接估计与分区，并与 scikit-learn 无缝集成（INRIA Parietal team，1.4K+ stars）
- [BrainIAC (Nature Neuroscience 2026)](https://github.com/AIM-KannLab/BrainIAC) - 用于泛化结构脑 MRI 分析的自监督视觉基础模型，在来自多样数据集的约 4.9 万次扫描上预训练，可泛化到脑龄预测、痴呆/MCI 分类、IDH 突变检测、胶质瘤生存预测、卒中时间估计、MR 序列分类与脑肿瘤分割；尤其在训练数据有限时优于任务专用模型（Mass General Brigham & Harvard Medical School，129+ stars）
- [Zapbench (Google Research, 2025)](https://github.com/google-research/zapbench) - 斑马鱼活动预测基准，用于预测整个脊椎动物大脑中细胞分辨率的神经活动，结合光片显微镜钙成像数据、预测任务与评估工具，推进全脑神经动力学建模（77+ stars，Apache 2.0）

#### 计算病理学与数字病理学
- [UNI (Nature Medicine 2024)](https://github.com/mahmoodlab/UNI) - 通用病理基础模型，在覆盖 20 种主要组织类型的 10 万多张诊断全切片图像上预训练，在 30 多个临床任务上实现最先进的迁移学习，可作为数字病理的通用特征提取器（Mahmood Lab，722+ stars）
- [Prov-GigaPath (Nature 2024)](https://github.com/prov-gigapath/prov-gigapath) - 全切片病理基础模型，在来自 17.1 万张切片的 13 亿个图像块上训练，采用基于 LongNet 的架构对千兆像素级 WSI 编码，用于癌症亚型分型与生物标志物预测（Microsoft Research & Providence，601+ stars）
- [GigaTIME (Cell 2025)](https://github.com/prov-gigatime/GigaTIME) - 多模态 AI 系统，从 H&E 与多重免疫荧光病理图像生成虚拟人群以建模肿瘤微环境，实现癌症生物学的大规模空间分析与治疗响应预测（Microsoft Research & Providence，370+ stars）
- [CONCH (Nature Medicine 2024)](https://github.com/mahmoodlab/CONCH) - 视觉-语言病理基础模型，在组织病理图像-文本对上使用对比学习，可跨多种癌症类型进行零样本分类、切片级检索与多模态推理（Mahmood Lab，494+ stars）
- [PLIP (Nature Medicine 2023)](https://github.com/PathologyFoundation/plip) - 病理 AI 的首个视觉-语言基础模型，在 24.9 万对图像-说明上由 CLIP 微调而来，可跨组织病理进行开放式视觉-语义搜索与零样本诊断（Pathology Foundation，376+ stars）
- [TITAN (Nature Medicine 2024)](https://github.com/mahmoodlab/TITAN) - 多模态全切片病理基础模型，在 H&E 组织学与诊断文本报告上联合预训练，可跨多种癌症类型进行零样本癌症亚型分型、生物标志物预测与多模态推理（Mahmood Lab，341+ stars）
- [Virchow (Nature Medicine 2024)](https://huggingface.co/paige-ai/Virchow) - 自监督病理基础模型（ViT-Huge，6.32 亿参数），通过 DINOv2 在纪念斯隆-凯特琳来自 17 种癌症类型的 150 万张全切片图像上预训练；后续 Virchow2 扩展至 310 万张切片与混合放大倍率，在生物标志物预测、突变分类与罕见癌症检测上达到 SOTA（Paige AI & MSK）
- [H-Optimus (Bioptimus, Nature Medicine 2025)](https://huggingface.co/bioptimus/H-optimus-0) - 开放权重的病理基础模型家族（H-Optimus-0：11 亿参数 ViT，通过 DINOv2 在 5 亿多个诊断图像块上预训练；后续 H-Optimus-1），用于全切片图像分析，在生物标志物预测、癌症亚型分型与突变分类上实现强零样本与微调迁移（Bioptimus，Apache 2.0）
- [TRIDENT (2025)](https://github.com/mahmoodlab/TRIDENT) - 大规模全切片图像处理工具箱，支持 22 种以上图像块编码器（UNI、CONCH、Virchow、H-Optimus-0 等）、切片编码器（TITAN、GigaPath、PRISM、CHIEF、Madeleine、Feather）、组织分割与多 GPU 推断，并提供端到端流水线与智能断点续跑，用于计算病理基础模型的标准化部署（Mahmood Lab，Harvard Medical School，553+ stars）
- [Feather (Mahmood Lab, ICML 2025 Spotlight)](https://github.com/mahmoodlab/MIL-Lab) - 轻量级监督式切片基础模型，仅 90 万参数，在 2.4 万张全切片图像上预训练用于泛癌形态学分类，性能可与大得多的自监督模型（TITAN、GigaPath）竞争，并可在消费级 GPU 上微调；包含标准化 MIL 实现与 15 个以上分类任务的基准测试（Mahmood Lab，Harvard Medical School，153+ stars）
- [PathChat (Nature Medicine 2024)](https://github.com/MahmoodLab/PathChat) - 面向计算病理的多模态生成式 AI 助手，可对组织病理图像进行交互式视觉-语言对话，用于诊断推理、病例讨论与教学，基于 Mistral-7B 主干并做领域微调（Mahmood Lab，Harvard Medical School，1.2K+ stars）
- [SlideChat (CVPR 2025)](https://github.com/uni-medical/SlideChat) - 首个用于千兆像素全切片病理图像理解的大型视觉-语言助手，随 SlideInstruction 数据集与 SlideBench 基准一同发布（uni-medical，Apache 2.0，2025）
- [HEST (NeurIPS 2024)](https://github.com/mahmoodlab/HEST) - 整合组织学与空间转录组的数据集与基准框架，可将全切片图像与匹配的空间基因表达进行多模态分析，推动计算病理与组织微环境研究（Mahmood Lab，Harvard Medical School，411+ stars）
- [spmind (ICML 2026)](https://github.com/tomtommyyuan/spmind) - 用于端到端空间蛋白质组分析的自主 AI 智能体，配套用于智能体化多重成像工作流的 SP-Bench（tomtommyyuan，140+ stars，2026）

#### 医疗 AI 与临床应用
- [Cellpose](https://github.com/MouseLand/cellpose) - 面向多种图像类型的细胞与细胞核分割通用深度学习算法，支持人在回路训练（2.0）与一键图像复原（3.0），训练对象超过 7 万个（Nature Methods 2021/2022/2025）
- [StarDist](https://github.com/stardist/stardist) - 基于深度学习的星凸形状目标检测与分割方法，通过紧凑的神经网络架构结合非极大值抑制与基于形状的后处理，被广泛用于荧光与电子显微镜中的细胞与细胞核分割（Nature Methods 2020，1.2K+ stars）
- [InstanSeg (Nature Methods 2025)](https://github.com/instanseg/instanseg) - 基于 PyTorch 的嵌入式实例分割算法，针对荧光与明场显微图像中的细胞与细胞核分割做了准确、高效与可移植的优化，以轻量模型实现最先进的速度与精度，适合边缘部署（224+ stars，Apache 2.0）
- [napari](https://github.com/napari/napari) - 快速、交互式的 Python 多维图像查看器，是科学成像 AI 的基础平台，拥有丰富的插件生态，可集成深度学习分割、目标追踪与显微分析工作流（2.6K+ stars）
- [cellSAM](https://github.com/vanvalenlab/cellSAM) - 用于通用细胞分割的基础模型，在细菌、组织、酵母、细胞培养以及多种成像模态（明场、荧光、相差）上达到最先进性能，提供可通过 pip 安装的推断与 Napari 插件（vanvalenlab/Caltech，bioRxiv 2024）
- [micro-sam](https://github.com/computational-cell-analytics/micro-sam) - 面向显微成像的 Segment Anything Model：可对光学、电子与荧光显微图像进行 2D 与 3D 的交互式与自动分割，并提供面向科学成像的领域微调工作流（1.5K+ stars）
- [MedSAM](https://github.com/bowang-lab/MedSAM) - 通用医学图像分割基础模型，在覆盖 10 种成像模态与 30 多种癌症类型的 157 万对图像-掩码上训练（Nature Communications 2024）
- [MedSAM2](https://github.com/bowang-lab/MedSAM2) - 在 3D 医学图像与视频中分割一切，把 SAM2 扩展到体数据与时间序列医学影像，在 CT、MRI 与手术视频上实现最先进的零样本分割性能（arXiv 2025）
- [Medical SAM3 (AIM Research Lab, arXiv 2026)](https://github.com/AIM-Research-Lab/Medical-SAM3) - 面向通用提示驱动医学图像分割的基础模型，把 SAM3 扩展到临床影像，支持 2D 公开基准与带文本和框提示的 3D 训练/评估；预训练权重发布于 HuggingFace（189+ stars）
- [MedSegX](https://github.com/MedSegX/MedSegX-code) - 面向开放世界医学图像分割的通用基础模型与数据库，可对多种解剖结构与病变进行通用分割，并零样本泛化到未见任务与模态（Nature Biomedical Engineering 2025）
- [VoxTell (MIC-DKFZ, 2025)](https://github.com/MIC-DKFZ/VoxTell) - 支持自由文本提示的通用 3D 医学图像分割基础模型，可通过自然语言提示在 CT、MRI 及其他体成像模态中零样本分割多种解剖结构与病变（DKFZ，195+ stars，Apache 2.0）
- [LLaVA-Med (NeurIPS 2023)](https://github.com/microsoft/LLaVA-Med) - 面向生物医学的大型语言-视觉助手，在 GPT-4 生成的生物医学多模态指令跟随数据上做指令微调，可对放射、病理与显微图像进行对话式视觉问答，并为把通用视觉-语言模型适配到生物医学领域建立了开放配方（Microsoft Research & University of Washington，2.2K+ stars）
- [BiomedParse](https://github.com/microsoft/BiomedParse) - 面向九种成像模态的生物医学对象联合分割、检测与识别基础模型，其 v2 引入 BoltzFormer 架构以支持端到端 3D 推断（Microsoft，Nature Methods 2025）
- [UniBiomed (Nature Communications 2026)](https://github.com/Luffy03/UniBiomed) - 用于有依据的生物医学图像解读的通用基础模型，可在多种生物医学成像模态上进行全面的视觉理解、推理与定位，并具备强零样本泛化能力（55+ stars，Apache 2.0，2025-2026）
- [MIRA (NeurIPS 2025)](https://github.com/microsoft/MIRA) - 医学时间序列基础模型，在来自涵盖 ICU 生理信号与医院 EHR 的异构临床语料的 4,540 亿个时间点上预训练，采用连续时间旋转位置编码、频率特化的混合专家与神经常微分方程外推，可在不规则、多模态的时间健康数据上做零样本预测（Microsoft，399+ stars，MIT License）
- [HealthGPT (ICML 2025 Spotlight)](https://github.com/ZJU4HealthCare/HealthGPT) - 医学大型视觉-语言模型，通过异构知识适配统一理解与生成，可在多种模态上进行整体性医学图像理解、视觉问答与临床报告生成（ZJU4HealthCare，1.6K+ stars）
- [Merlin (Stanford MIMI, Nature 2026)](https://github.com/StanfordMIMI/Merlin) - 面向计算机断层扫描的 3D 视觉-语言模型，在预训练中同时利用结构化电子健康记录（EHR）与非结构化放射报告，实现多模态医学理解与放射报告生成（447+ stars，MIT License，2026）
- [MedAgents](https://github.com/gersteinlab/MedAgents) - 使用角色扮演 LLM 智能体进行零样本医学推理的多学科协作框架（ACL 2024）
- [MedAgentGym](https://github.com/wshi83/MedAgentGym) - 面向生物医学数据科学中以代码为中心推理的可扩展智能体训练环境
- [MedRAX (ICML 2025)](https://github.com/bowang-lab/MedRAX) - 首个用于胸片解读的多功能医学推理智能体，将最先进的 CXR 分析工具与多模态 LLM 动态集成到统一框架；并引入包含 7 类共 2,500 个复杂医学查询的 ChestAgentBench（bowang-lab，1.1K+ stars）
- [MedRAG](https://github.com/Teddy-XiongGZ/MedRAG) - 系统化医学 RAG 工具包，可在 PubMed、StatPearls、教科书与维基百科上做问答，支持多种检索器、领域 LLM 与追问式查询工作流，用于基准化的临床/生物医学问答（ACL Findings 2024）
- [OpenMed (2025-2026)](https://github.com/maziyarpanahi/openmed) - 本地优先的开源医疗 AI 工具包，支持 12 种语言的临床 NLP 与 PHI/PII 去标识化，完全在设备端运行并集成 1,000 多个专业医学模型；提供 Python SDK、REST API、Docker 部署，以及基于 Apple MLX/CoreML 加速的 OpenMedKit 原生 Swift 应用，具备 247 个 PII 检查点的 HIPAA 感知去标识化（3K+ stars，Apache 2.0，arXiv 2508.01630）
- [NVIDIA Biomedical AI-Q Research Agent](https://github.com/NVIDIA-AI-Blueprints/biomedical-aiq-research-agent) - 可部署的生物医学深度研究智能体蓝图，结合本地多模态 RAG、报告生成、人在回路编辑，以及基于 MolMIM 与 DiffDock 的虚拟筛选，服务药物发现工作流（2025）
- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) - 用于生物医学图像语义分割的自配置深度学习框架，无需手工调参；可自动适配预处理、网络拓扑与训练参数，在 120 多个国际竞赛与基准上开箱即得最先进结果（DKFZ，Nature Methods 2021，8.3k+ stars）
- [TotalSegmentator](https://github.com/wasserth/TotalSegmentator) - 基于 nnU-Net 的稳健深度学习分割工具，可在 CT 与 MR 图像中分割 100 多个解剖结构，被广泛应用于临床放射与手术规划工作流（2.6K+ stars）
- [MONAI](https://github.com/Project-MONAI/MONAI) - NVIDIA 与伦敦国王学院开源的医疗影像 AI 工具箱，为医学图像标注（MONAI Label）、训练（MONAI Core）与部署（MONAI Deploy）提供基础框架，覆盖放射、病理与内镜（8K+ stars，Apache 2.0）
- [ZeroCostDL4Mic](https://github.com/HenriquesLab/ZeroCostDL4Mic) - 基于 Google Colab 的无代码工具箱，让不懂编程的生物学家也能使用显微深度学习，可在多种成像模态上完成 AI 图像分割、去噪、超分辨与目标追踪（Henriques Lab，640+ stars）
- [BiaPy](https://github.com/BiaPyX/BiaPy) - 用于生物图像分析的开源深度学习工具箱，提供统一的配置驱动框架，支持 2D/3D 语义分割、实例分割、分类、去噪、超分辨与自监督学习；集成 U-Net、视觉 Transformer、ConvNeXt 等先进架构，面向无需大量编程经验的显微与生物医学成像研究者（MIT License，持续维护）
- [QuPath](https://github.com/qupath/qupath) - 面向数字病理与研究的开源生物图像分析平台，具备 AI 驱动的细胞检测、组织分类与全切片图像分析能力，并提供可扩展的脚本与插件架构（1.3K+ stars，持续维护）
- [BioImage.IO](https://github.com/bioimage-io/core-bioimage-io-python) - 社区驱动的模型库与部署基础设施，用于 AI 生物图像分析，使深度学习模型可在 Fiji、Ilastik、napari 等科学成像工具间标准化共享、验证与跨平台执行（EPFL、EMBL 及全球合作者，持续维护）
- [CAREamics (Jug Lab, EMBL / Human Technopole)](https://github.com/CAREamics/careamics) - 用于 AI 显微图像复原的深度学习库，把 CARE（内容感知复原，Nature Methods 2018）、Noise2Void/Noise2Fast 自监督去噪及相关像素复原算法实现为基于 PyTorch Lightning 的统一、可通过 pip 安装的训练/推断 API，并提供 Fiji 插件与 napari 集成，支持光学与电子显微中的去噪、反卷积、超分辨与虚拟染色工作流（CSBDeep 的继任者，157+ stars，BSD-3-Clause，持续维护，2023-2026）
- [VisCy (Chan Zuckerberg Biohub, Nature Machine Intelligence 2025)](https://github.com/Biohub/VisCy) - 用于训练和部署基于图像的单细胞表型分析计算机视觉模型的深度学习流水线：包含 Cytoland，可从无标记相差和 DIC 显微成像中稳健地对细胞核、细胞膜及多种荧光细胞器标记物进行虚拟染色（Liu, Hirata-Miyasaki et al., Nature Machine Intelligence 2025）；以及 DynaCLR，用于从延时显微成像中自监督对比学习细胞与细胞器动态；采用 uv Monorepo 组织，提供模块化 PyPI 包、统一的 `viscy` CLI 及 SLURM/Nextflow 工作流（108+ Stars，BSD-3-Clause，积极维护）
### ⚛ 化学与材料

#### 化学领域的 LLM
- [LLM4Chemistry](https://github.com/OpenDFM/LLM4Chemistry) - 关于化学领域大语言模型的精选论文列表，涵盖微调、推理、多模态模型、智能体与基准测试（COLING 2025）
- [ChemMCP](https://github.com/OSU-NLP-Group/ChemMCP) - 面向支持 MCP 的 AI 助手的可扩展化学工具包，通过统一的 Python/MCP 接口暴露分子分析、性质预测与反应合成工具，服务化学智能体与研究流程（Apache 2.0，2025）
- [MoleCode](https://github.com/AtomFlow-AI/MoleCode) - LLM 原生的分子语言，把分子表示为显式的图结构代码，使 LLM 能直接操作与推理化学，token 成本降低 5 倍，新分子上准确率约 76-80%（SMILES 约 20%）；支持小分子、聚合物与 Markush 结构，可与 RDKit 无损互转，并提供 Claude Code/Codex 智能体技能（AtomFlow，arXiv:2605.16480，281+ stars，MIT License，2026）

#### 材料发现
- [GNoME](https://github.com/google-deepmind/materials_discovery) - DeepMind 用于材料探索的图神经网络，发现了 220 万种新晶体结构（其中 38 万种最稳定），相当于 800 年的传统研究，并开源了 52 万+ 材料数据集（Nature 2023）
- [FAIRChem (OMat24)](https://github.com/FAIR-Chem/fairchem) - Meta 面向材料/化学的综合机器学习生态，含 1.18 亿+ DFT 计算，EquiformerV2 模型在 Matbench Discovery 上取得顶级表现
- [UMA (Meta FAIR, 2025-2026)](https://huggingface.co/facebook/UMA) - Universal Model for Atoms：在覆盖无机材料（OMat24、sAlex）与分子（OMol25）的 2.35 亿+ DFT 计算上联合训练的单一预训练通用原子间势，可在材料、分子、催化剂、聚合物与生物分子上给量子精度的能量与力；UMA-1.2 在分子上约快 50%、准 40%，权重开放，提供可 pip 安装的 `fairchem-core` 以及 LAMMPS/多 GPU 推断（Meta FAIR，2026）
- [Skala 1.1 (Microsoft Research, 2026)](https://github.com/microsoft/skala) - 基于神经网络的密度泛函理论（DFT）交换-相关泛函，在主族热化学、动力学与非共价相互作用上以半局域 DFT 的成本超越最先进的杂化泛函精度；包含 PySCF/GPU4PySCF/ASE 绑定与 C++/Fortran 集成（248+ stars，MIT License）
- [All-atom Diffusion Transformers (ADiT)](https://github.com/facebookresearch/all-atom-diffusion-transformer) - 统一的潜在扩散 Transformer，可同时生成周期性晶体与非周期性分子，规模达 5 亿参数，在 QM9、MP20 与 GEOM-DRUGS 上取得 SOTA（Meta FAIR，ICML 2025，310+ stars）
- [JARVIS](https://github.com/usnistgov/jarvis) - NIST 的开源数据驱动原子尺度材料设计平台，整合 DFT 数据集（JARVIS-DFT）、机器学习性质预测（JARVIS-ML）与覆盖整个元素周期表的材料 AI 方法基准排行榜（384+ stars）
- [NVIDIA ALCHEMI Toolkit](https://github.com/NVIDIA/nvalchemi-toolkit) - 用于加速化学与材料科学 AI 训练与推断的开发者工具包，为分子与材料机器学习提供优化的 GPU 加速工作流（NVIDIA，2026）
- [CatGo (UCSD)](https://github.com/Hello-QM/catgo-LRG) - AI 驱动的计算材料科学桌面工作台，提供交互式 3D 结构编辑器、自然语言 CatBot 助手、可视化 DAG 工作流引擎、远程集群访问，以及对 VASP、ORCA、CP2K、Quantum ESPRESSO、GPAW、DFTB+、SIESTA 与 LAMMPS 的 HPC 作业提交（172+ stars，AGPL-3.0，2026）
- [NequIP](https://github.com/mir-group/nequip) - E(3) 等变神经网络原子间势，以比不变模型少至 1/1000 的训练数据达到 DFT 精度，是 MACE 与 Allegro 背后的基础架构（Harvard、MIT，Nature Communications 2022）
- [Nequix (Meta FAIR, NeurIPS 2025 AI4Mat / ICML 2026)](https://github.com/atomicarchitects/nequix) - 面向"预算有限"材料研究的等变基础模型，发布预训练通用原子间势（nequix-mp-1 基于 MPtrj、nequix-omat-1 基于 OMat24、nequix-oam-1 结合 OMat24、sAlex 与 MPtrj 前沿数据集），并配以用于精确晶格动力学的声子微调（PFT）与解析 Hessian；可通过 pip 安装，提供 ASE 计算器与 JAX/PyTorch 后端及 OpenEquivariance 内核（Atomic Architects，76+ stars，MIT License，2025-2026）
- [Allegro](https://github.com/mir-group/allegro) - 高度可扩展的等变深度学习原子间势，基于 E(3) 等变架构实现百万原子尺度、从头算精度的分子动力学模拟（mir-group，MIT License，480+ stars）
- [SchNetPack](https://github.com/atomistic-machine-learning/schnetpack) - 用于原子尺度模拟中深度神经网络的 PyTorch 工具包，实现 SchNet、DimeNet++、PaiNN 与 GemNet，服务分子动力学与量子化学（900+ stars）
- [TorchANI (J. Chem. Inf. Model. 2020)](https://github.com/aiqm/torchani) - ANI 系列神经网络原子间势的官方免费开源 PyTorch 实现，附带经能量与力训练的预训练 ANI-1ccx/ANI-1x/ANI-2x 集成模型、内置单位换算与 ASE 集成；是广泛用于有机与生物分子 ML 力场工作流的 ANI 生态基础（AIQMS，560+ stars，MIT License，持续维护）
- [MLatom](https://github.com/dralgroup/mlatom) - 结合机器学习与量子化学方法进行原子尺度模拟的开源软件包，是 AIQM1/AIQM2 AI 增强量子方法的发源地，可在半经验成本下达到超越 DFT 的精度；包含核岭回归（KREG）势、原生 ANI 神经网络实现、Δ-学习工作流与 MDtrajNet 轨迹模型；可作为 Python 库、通过输入文件或命令行使用（Dral group / 厦门大学，168+ stars，Apache 2.0，持续维护）
- [pymatgen](https://github.com/materialsproject/pymatgen) - Python Materials Genomics：稳健的材料分析库，为结构与分子定义类并支持众多电子结构代码；是驱动 Materials Project 的基础工具包（Berkeley Lab，1.8K+ stars）
- [MACE](https://github.com/ACEsuit/mace) - 机器学习原子间势
- [graph-pes (University of Oxford)](https://github.com/vldgroup/graph-pes) - 用于构建、训练与部署基于图的机器学习原子间势的统一框架：单一的 graph-pes-train 流水线可从零训练多种架构（PaiNN、NequIP、MACE 等）或微调现有基础模型，并通过 ASE、LAMMPS 与 torch-sim 提供结构优化与 MD 驱动；可通过 pip/conda 安装，API 清晰且文档完善，便于原型化新的 MLIP 方法（Deringer group，131+ stars，MIT，v1.0.2 附 Zenodo DOI，2026）
- [psiflow (npj Comput. Mater. 2024)](https://github.com/molmod/psiflow) - 用于生成机器学习原子间势的可扩展主动学习工作流引擎：在 Parsl 管理的流水线中，跨本地、HPC 与云节点编排完整的"训练–采样–标注"闭环（通过 CP2K/ORCA/GPAW 直至耦合簇级别的 QM 参考计算、势训练，以及通过 i-PI 与 PLUMED 元动力学的增强采样 MD），无需数据库或 Web 服务器；预配置的 Apptainer 容器已在 LUMI、MeluXina 等主要超级计算机上生产可用（UAntwerp molmod group，144+ stars，MIT License，持续维护）
- [DeepMD-kit (Science Advances 2018 / JCP 2022)](https://github.com/deepmodeling/deepmd-kit) - 用于多体势能表示与分子动力学的深度学习包，实现 Deep Potential 框架，并提供与 LAMMPS、GROMACS、AMBER、OpenMM 与 i-PI 的 GPU 加速模型接口；附带可在材料、分子与生物分子间微调的 DPA-2 预训练通用原子间势（NeurIPS 2024），是开放 DeepModeling 生态的锚点（DeepModeling，2.1K+ stars，LGPL-3.0，持续维护）
- [matgl (Materials Virtual Lab)](https://github.com/materialyzeai/matgl) - 面向材料科学的图深度学习库，驱动覆盖元素周期表的 M3GNet 通用原子间势，并在 PyTorch 与 DGL 上构建性质预测、结构弛豫与晶体生成工作流（576+ stars，BSD-3-Clause，持续维护）
- [CHGNet](https://github.com/CederGroupHub/chgnet) - 具备电荷与磁矩感知能力的通用预训练神经网络势，在 150 万+ Materials Project 无机结构上训练，用于电荷感知的分子动力学与相图预测（Berkeley，Nature Machine Intelligence 2023 封面）
- [MatterGen](https://github.com/microsoft/mattergen) - 基于扩散的无机材料设计生成模型，可按化学组成、对称性、体模量、带隙或磁性质引导生成，产生稳定新结构的概率比先前方法高 2 倍，并已通过合成 TaCr₂O₆ 实验验证（Microsoft，Nature 2025）
- [MatterSim](https://github.com/microsoft/mattersim) - 跨元素、温度与压力的深度学习原子尺度模型
- [ORB](https://github.com/orbital-materials/orb-models) - 覆盖元素周期表的通用机器学习原子间势，用于材料、分子与生物分子的原子尺度模拟，并提供开源预训练模型与推断工具（Orbital Materials，2024-2025）
- [SevenNet (JCTC 2024)](https://github.com/MDIL-SNU/SevenNet) - 图神经网络原子间势软件包，支持高效的多 GPU 并行分子动力学模拟，可用机器学习势进行大规模原子尺度建模（MDIL-SNU，MIT License）
- [TorchMD-NET (ICLR 2022)](https://github.com/torchmd/torchmd-net) - 用于训练神经网络原子间势的 PyTorch 框架，采用等变 Transformer（ET）架构及其高效的 TensorNet 继任者，以张量阶数线性的复杂度提供等变消息传递；支撑 MACE-OFF 与 SPICE 模型，在分子动力学与材料模拟工作流中被广泛采用（Amsterdam Machine Learning Lab / De Fabritiis Group，483+ stars，MIT License，持续维护）
- [TMol (RosettaCommons)](https://github.com/RosettaCommons/tmol) - 可微 Rosetta：在 PyTorch 和 JAX 中重新实现全原子 Rosetta 评分栈（全原子评分、侧链堆积、能量最小化与 FastRelax），支持对坐标评分反向传播梯度，可在 CPU 或 CUDA（以及 Apple silicon 上的 Metal 卸载）上批处理蛋白质、核酸、配体及复合物；赋能与 Rosetta 基础模型配合的梯度驱动蛋白质设计与精修流程（RosettaCommons，248+ stars，BSD-3-Clause，PyPI `tmol`，积极维护）
- [LLaMat (Nature Machine Intelligence 2026)](https://github.com/M3RG-IITD/llamat) - 通过在约 300 亿材料科学 token 上继续预训练 LLaMA-2/3 得到的材料研究大语言模型家族，在材料科学任务上优于商用 LLM，并揭示出过训练模型中的"适应刚性"；包含 MatNLP 基准与 CIF 晶体生成能力（IIT Delhi M3RG，MIT License）
- [Crystal Graph CNNs](https://github.com/txie-93/cgcnn) - 晶体性质预测
- [MatBench](https://github.com/materialsproject/matbench) - 材料信息学基准
- [matminer (Computational Materials Science 2018)](https://github.com/hackingmaterials/matminer) - 面向材料科学的数据挖掘工具包，提供 100 多种特征化器，把晶体结构、成分与能带结构转换为可供 ML 使用的描述符，并可从 Materials Project、AFLOW 与 Citrination 数据集程序化检索；支撑 MatBench 生态与数百项材料信息学研究（Berkeley Lab / LBNL，624+ stars，BSD 风格 LBNL 许可，持续维护）
- [Best of Atomistic Machine Learning](https://github.com/JuDFTteam/best-of-atomistic-machine-learning) - 面向材料科学的原子尺度机器学习项目精选列表
- [Materials Simulation Skills](https://github.com/HeshamFS/materials-simulation-skills) - 包含 24 项 Agent Skills 及经过测试的 Python 计算器，为 AI 编程助手赋予计算材料科学与数值模拟的真实专业能力：CFL/数值稳定性检查、求解器选择、网格划分、收敛性诊断、验证与确认（V&V）、FAIR 数据、材料本体及 HPC 工作流；遵循开放的 Agent Skills 标准，兼容 Claude Code、Codex、Cursor 及 20 余种 Agent 工具，附带 PyPI 包与 CI（ICAMS，波鸿鲁尔大学，96+ Stars，Apache 2.0，2025）

#### 化学合成
- [AiZynthFinder](https://github.com/MolecularAI/aizynthfinder) - AstraZeneca 的工业级逆合成规划工具，使用 MCTS 递归地把分子分解为可购买的前体，支持多步路线打分与自定义单步模型（v4.0，2024）
- [Molecular Transformers](https://github.com/pschwllr/MolecularTransformer) - 用于化学反应预测与合成规划的 AI
- [Syntheseus (Microsoft Research, Faraday Discussions 2024)](https://github.com/microsoft/syntheseus) - 用于端到端逆合成规划的开源框架，在标准化 API 之后把多步搜索算法（MCTS、retro*、retro-fallback）与最先进的单步反应模型封装结合，支持基准测试与合成规划流水线的快速原型；被 RetroGFN、TANGO 与 SimpRetro 使用（arXiv 2310.19796，217+ stars，MIT License，持续维护）
- [SyntheMol (Stanford, Nature Machine Intelligence 2024)](https://github.com/swansonk14/SyntheMol) - 用于抗生素发现的生成式 AI 系统，通过真实化学反应把分子构建块组合起来，在数十亿可合成分子中搜索，并实验验证了对耐药菌有活性的新化合物
- [ReaSyn V3 (NVIDIA BioNeMo, ICLR 2026 Oral)](https://github.com/NVIDIA-BioNeMo/ReaSyn) - 具备立体化学感知能力的生成式合成路径模型，通过结合自底向上与自顶向下遍历的编码器-解码器 Transformer，将从可购买分子构建块到目标分子的完整反应树编码为反应链（Chain-of-Reaction）序列；单个约 143M 参数的 V3 模型（2026-12-16 发布）替代了 V2 的双模型流水线，借助 nvMolKit 实现 6–20 倍推理加速，并将 GPU 常驻构建块索引缩小 40 倍（830 万个构建块从 130 GB 降至 3.3 GB），同时将 ChEMBL-1K 重构率从约 25% 提升至约 43%；开放训练/推理代码及 HuggingFace/NGC 权重（122+ stars，Apache 2.0 代码／NVIDIA Open Model License 权重）

#### 实验室自动化与机器人
- [PyLabRobot](https://github.com/PyLabRobot/pylabrobot) - 交互式且与硬件无关的实验室自动化 SDK，可跨多个厂商以程序化方式控制移液工作站、酶标仪等实验仪器；是自驱动实验室与 AI 驱动实验执行的基础设施（447+ stars）
- [RoboChem-Flex](https://github.com/Noel-Research-Group/Robochem_Flex) - 低成本模块化自驱动实验室平台，以开放控制软件、设备 CAD/PCB 文件与示例优化实验活动，推动自主化学实验的普及（Noël Research Group，University of Amsterdam，Apache 2.0，2026）
- [BayBE (EMD Group / Merck KGaA)](https://github.com/emdgroup/baybe) - 开源贝叶斯优化与实验设计框架，作为自驱动实验室活动的优化后端，包括 AlphaFlow 自主合成平台（Nature 2024）；提供代理模型、主动/迁移学习策略、化学感知编码（RDKit 指纹、描述符）与基于 botorch 的不确定性处理，并给出统一、可通过 pip 安装的 API（513+ stars，Apache 2.0，2023-2026）
### 🌌 物理学与天文学

#### 面向物理学的机器学习
- [AlphaQubit](https://github.com/google-deepmind/alphaqubit) - Google DeepMind 与 Google Quantum AI 基于 Transformer 的量子纠错神经网络解码器，在真实 Sycamore 量子处理器数据上训练，在码距 3 和 5 下优于张量网络与相关匹配解码器，展示了机器学习在实现容错量子计算中的作用（Nature 2024）
- [FermiNet](https://github.com/google-deepmind/ferminet) - DeepMind 用于从头算量子化学的神经网络，通过变分蒙特卡洛以反对称波函数直接求解多电子薛定谔方程，并已扩展到激发态（Phys. Rev. Research 2020、Science 2024）
- [NetKet](https://github.com/netket/netket) - 多体量子系统的机器学习工具包，实现神经量子态、变分蒙特卡洛与张量网络算法，用于求解凝聚态物理与量子化学中的基态与动力学问题（EPFL 及合作者，Nature Physics 2019/2022+，670+ stars）
- [DeepQMC](https://github.com/deepqmc/deepqmc) - 基于 JAX 的开源软件套件，用于深度学习分子波函数的变分优化，通过神经网络试探波函数求解电子基态与激发态，可配置 FermiNet、PauliNet、Psiformer、LapNet 与 DeepErwin 等拟设，支持跨分子构型的几何可迁移性与有效核势（FU Berlin / Noé group，J. Chem. Phys. 2023，420+ stars，MIT License）
- [ParT / Particle Transformer (Nature Machine Intelligence 2024)](https://github.com/jet-universe/particle_transformer) - 面向高能物理的 Transformer 架构，把粒子喷注视为组成粒子的无序集合，通过粒子间两两注意力捕捉相互作用；在大规模 JetClass 基准上实现最先进的喷注标记，并被广泛用于 LHC 味标记流程（Meta FAIR & Penn State，135+ stars，MIT License，2023-2024）
- [GraphNeT (JOSS 2022)](https://github.com/graphnet-team/graphnet) - 面向中微子望远镜深度学习事件重建的开源 Python 框架，把稀疏切伦科夫探测器读数转换为图结构输入供图神经网络使用；支持任意探测器几何（IceCube、KM3NeT、ESSνSB、Baikal-GVD），推理速度比传统重建快数个数量级，并支撑了已发表的 IceCube 分析，包括低能中微子分类与北天区延展点源搜寻（IceCube Collaboration 及合作伙伴，118+ stars，Apache 2.0，活跃维护）
- [JAX-MD](https://github.com/jax-md/jax-md) - JAX 中的分子动力学
- [Neural ODEs](https://github.com/rtqichen/torchdiffeq) - 用神经网络求解微分方程
- [Physics-Informed Neural Networks](https://github.com/maziarraissi/PINNs) - 物理约束的机器学习
- [EquiformerV2](https://github.com/atomicarchitects/equiformer_v2) - 面向 3D 原子图的改进等变 Transformer（ICLR2024）
- [EquiformerV3](https://github.com/atomicarchitects/equiformer_v3) - 面向原子系统与机器学习原子间势的缩放化、高效且通用的 SE(3) 等变图注意力 Transformer（MIT License，2026）
- [Equiformer](https://github.com/atomicarchitects/equiformer) - 等变图注意力 Transformer（ICLR2023）
- [TORAX](https://github.com/google-deepmind/torax) - 面向聚变能研究的可微分托卡马克堆芯输运模拟器，将 PDE 求解器与 JAX 自动微分及神经网络代理模型耦合，用于快速正演建模、放电设计与轨迹优化（Google DeepMind，Apache 2.0）
- [DiffPhysDrone (Nature Machine Intelligence 2025)](https://github.com/HenryHuYu/DiffPhysDrone) - 首个用可微分物理端到端训练、实现基于视觉的敏捷飞行的真实四旋翼机器人，以物理约束的神经网络控制器打通仿真学习与真实部署（558+ stars）
- [Walrus (arXiv 2025)](https://github.com/PolymathicAI/walrus) - 面向连续介质动力学的跨领域基础模型，在涵盖 63 个变量的 19 个物理场景上训练，通过步幅调制与块抖动实现自适应算力并保证长时稳定性（Polymathic AI，293+ stars，MIT License）
- [GeoPT (ICML 2026)](https://github.com/Physics-Scaling/GeoPT) - 通过提升式几何预训练实现通用物理仿真的统一预训练模型，用合成动力学增强静态几何，从而无需物理标签即可获得动力学感知的自监督信号；在流体力学与固体力学等工业级保真基准上均有提升，同时将标注数据需求降低 20–60%（Physics-Scaling，224+ stars）

#### 天文学与天体物理学
- [AstroCLIP](https://github.com/PolymathicAI/AstroCLIP) - Polymathic AI 面向星系的跨模态自监督基础模型，将多波段星系成像与光学光谱共同嵌入共享潜空间，支持零样本/少样本红移估计、星系属性预测、形态分类与跨模态相似检索（MNRAS Letters 2024）
- [AION (arXiv 2025)](https://github.com/PolymathicAI/AION) - Polymathic AI 面向天文巡天的大型全模态基础模型，无缝整合成像、光谱、测光与星表条目等 39 种不同数据模态，支持跨历史巡天的相似检索、属性预测与生成建模（MIT）
- [Tyche-1](https://huggingface.co/tyche-space/tyche-1) - 基于 Thinking Machines 的 Inkling-2-Mini 后训练得到的 26B 参数开放权重模型，面向自主、可执行的观测天文学，可跨光学、红外、亚毫米波、射电与 X 射线档案数据编写、运行并自修复科学计算 Python 代码（`astropy`、`scipy`、`numpy`）；提供 NVFP4/MLX 本地构建、2 轮 ReTool 扫描 CLI 及可复现评估日志，在 Astro2Method-50 上得分 86.0%，在 181 项任务的全波段可执行基准上得分 89.75%，并在真实天区数据中成功找回隐藏的 TESS 食双星（Tyche Labs，Apache 2.0，2026）
- [ML4GW (A3D3 Institute, JOSS 2025)](https://github.com/ML4GW/ml4gw) - 用于在引力波物理上训练神经网络的 PyTorch 库，提供可微分 PSD 估计、白化、信噪比计算、干涉仪响应投影、波形仿真与流式数据加载器；是 NSF A3D3/ML4GW 流程的共享后端，已部署用于 LIGO–Virgo–KAGRA 观测运行中紧凑双星并合的实时探测（35+ stars，GPL-3.0，2022-2026）
- [DINGO (PRL 2021 / ICLR 2022)](https://github.com/dingo-gw/dingo) - 面向引力波贝叶斯参数估计的摊销式仿真推断方法，在数百万条仿真波形与探测器噪声 PSD 上训练条件归一化流，使真实紧凑双星并合事件的后验推断约 1 分钟即可完成，而 MCMC 需要约一天；提出利用物理对称性的群等变 GNPE、渐近精确的 DINGO-IS 神经重要性采样校正、面向灵活推断的 Transformer 变体 DINGO-T1，以及可为中子星并合电磁跟踪提供亚秒级推断的 BNS 扩展（Max Planck Institute for Intelligent Systems & AEI Potsdam，132+ stars，MIT License，活跃维护）
- [AstroPy](https://github.com/astropy/astropy) - Python 天文学工具
- [Gaia Archive](https://gea.esac.esa.int/archive/) - 供机器学习使用的恒星数据
- [DeepSphere](https://github.com/deepsphere/deepsphere-pytorch) - 面向天文学的球面 CNN
- [exoplanet](https://github.com/exoplanet-dev/exoplanet) - 基于 PyMC 与 Aesara/JAX 构建的快速可扩展 MCMC 工具包，用于系外行星表征，为凌星光变曲线、径向速度与天体测量提供可微概率模型，从而支持基于梯度的推断（NUTS）与哈密顿蒙特卡洛，实现稳健的参数估计、模型比较与不确定性量化（exoplanet-dev，JOSS 2021，242+ stars，MIT License，活跃维护）

### 🌍 地球与气候科学

#### 气候建模
- [GenCast](https://github.com/google-deepmind/graphcast) - Google DeepMind 基于扩散的 0.25° 分辨率集合天气预报模型，在 15 天以内 97.2% 的目标上优于 ECMWF ENS，代码与权重开源（Nature 2024）
- [WeatherNext (Google DeepMind, 2025-2026)](https://github.com/google-deepmind/weathernext) - DeepMind 与 Google Research 推出的业务级开放天气模型家族，包括 WeatherNext Graph（确定性 GNN 中期预报，即 GraphCast）、WeatherNext Gen（扩散集合，即 GenCast）、WeatherNext 2（全球中期与气旋预报的最先进水平，15 天以外仍有技巧，以 0.25° 分辨率业务运行）以及 WeatherNext Cyclones（热带气旋路径预报的突破，Nature 2026）；官方代码与开放权重（Apache 2.0，7.6K+ stars）
- [Aurora](https://github.com/microsoft/aurora) - 微软面向地球系统的基础模型，支持多分辨率的天气、空气污染与海浪预报，在超过 100 万小时的多源大气数据上训练（Nature 2025）
- [Aardvark Weather (Cambridge MLIP, Nature 2025)](https://github.com/anna-allen/aardvark-weather-public) - 首个直接从未经处理的异构地球观测数据学习、而非依赖基于物理再分析的端到端数据驱动天气预报系统，可同时输出全球网格预报与任意站点预报；并公开模型权重、训练代码与一个可用于机器学习的历史观测数据集（2007-2019），以支撑未来的端到端天气模型建设（221+ stars，CC0-1.0）
- [Earth-Copilot](https://github.com/microsoft/Earth-Copilot) - 微软的 AI 地理空间地球科学应用，可用自然语言探索、可视化与分析 130 多个卫星数据集，集成 STAC、多智能体后端、MCP 服务器与可部署的 React/FastAPI 技术栈（MIT，2025）
- [U-Cast (Rose-STL-Lab, ICML 2026)](https://github.com/Rose-STL-Lab/u-cast) - 出人意料地简单高效的前沿概率天气预报器，基于标准 U-Net，先用确定性 MAE 预训练，再用蒙特卡洛 Dropout 做短程 CRPS 微调，在 1.5° 分辨率下达到或超过 GenCast 与 IFS ENS 的概率技巧，训练算力比主流 CRPS 模型少 10 倍以上，推理延迟比扩散模型低 10 倍以上；在不到 12 个 H200 GPU 日内完成训练，3 秒生成 15 天集合预报，官方代码与预训练权重齐备（UCLA，41+ stars，Apache 2.0）
- [OneForecast (ICML 2025)](https://github.com/YuanGao-YG/OneForecast) - 面向全球到区域地球系统预报的通用图神经网络框架，结合多重网格理论与动力系统视角构建多尺度图，并对目标区域加密以刻画局地高频特征；理论上证明了带动态门控单元的自适应消息传递具有高通滤波作用、可缓解过平滑，神经嵌套网格方法则缓解高分辨率区域预报的边界信息损失；并扩展到因果耦合的海气跨圈层建模，在极端事件预测上表现突出，公开推理/训练代码、预训练权重与预处理数据（中国人民大学 & 香港理工大学，213+ stars，MIT License）
- [WeatherGenerator (ECMWF, 2025-2026)](https://github.com/ecmwf/WeatherGenerator) - ECMWF 与 NVIDIA 及 WeatherGenerator 联盟共同开发的开源机器学习地球系统模型，在再分析、预报数据以及大气、海洋、陆地的多源观测上训练，提供稳健的多尺度地球系统动力学模型；首个发布版本（v0.1，基于 ERA5 训练）的全球概率预报技巧与成熟 AI 模型相当，并提供开放训练框架与配置驱动的多数据集接入流程（Apache 2.0）
- [ClimaX](https://github.com/microsoft/ClimaX) - 微软首个天气与气候基础模型，基于 Vision Transformer 架构并在异构数据集上训练（ICML 2023）
- [NeuralGCM](https://github.com/neuralgcm/neuralgcm) - Google Research 的机器学习/物理混合大气模型，把学习到的动力学与物理约束结合，在 2-15 天预报与 40 年气候模拟上优于传统模型，与 ECMWF 合作开发（Nature 2024）
- [NVIDIA Earth-2](https://github.com/NVIDIA/earth2studio) - 全球首个完全开放、加速的天气 AI 软件栈，提供基于生成式 AI 的中期预报与临近预报模型（2026 年 1 月）
- [Pangu-Weather](https://github.com/198808xc/Pangu-Weather) - 华为 0.25° 分辨率三维高分辨率全球天气预报模型，首个在所有变量与预报时效上全面超越传统数值天气预报的 AI 方法，已集成进 ECMWF 业务预报（Nature 2023）
- [FuXi (Nature 2023)](https://github.com/tpys/FuXi) - 复旦大学用于 15 天全球天气预报的级联机器学习预报系统，采用带硬约束技术的三维地球专用 Transformer，相对传统数值预报与 AI 基线达到最先进精度
- [FengWu](https://github.com/OpenEarthLab/FengWu) - 上海人工智能实验室基于深度学习的全球天气预报模型，将有效预报时效推进到 10 天以上，开源推理代码与预训练 ONNX 模型权重（arXiv 2023）
- [Stormer (Argonne National Lab & U Chicago, NeurIPS 2024)](https://github.com/tung-nd/stormer) - 以最小改动改造视觉 Transformer 实现稳健可靠的中期天气预报，引入天气专用块嵌入、面向不同时间间隔的随机化动力学预报与气压加权损失；短期即具竞争力，7 天以后在 WeatherBench 2 上优于此前方法，且训练数据与算力少几个数量级，在模型规模与训练 token 上呈现良好缩放性（MIT License）
- [ai-models (ECMWF)](https://github.com/ecmwf-lab/ai-models) - ECMWF 的统一框架与命令行工具，可基于 ECMWF 业务数据基础设施运行 GraphCast、Aurora、Pangu、NeuralGCM、FourCastNet 等 AI 天气预报模型，实现最先进气象 AI 系统的标准化推理与评测（ECMWF，576+ stars）
- [Anemoi (ECMWF)](https://github.com/ecmwf/anemoi-core) - ECMWF 构建数据驱动天气模型的统一开源框架，模块化提供从 GRIB/NetCDF 归档制作 ML 训练数据集（anemoi-datasets）、训练图神经网络与 Transformer（anemoi-training，驱动 ECMWF 的 AIFS 预报）以及分布式推理（anemoi-inference）的能力，采用配置驱动配方并具备经生产验证的 HPC 扩展性（174+ stars，Apache 2.0，活跃维护，2026）
- [Prithvi WxC](https://huggingface.co/ibm/prithvi-wxc) - IBM 与 NASA 开源的 23 亿参数天气与气候基础模型，在 160 个 MERRA-2 变量上训练，可在桌面端运行，并有用于气候降尺度与重力波参数化的微调变体
- [ClimateBench](https://github.com/duncanwp/ClimateBench) - 面向机器学习模型的气候数据基准
- [WeatherBench](https://github.com/pangeo-data/WeatherBench) - 天气预报基准
- [WeatherBench2](https://github.com/google-research/weatherbench2) - 面向数据驱动全球天气模型的下一代基准，提供标准化评测框架与面向机器学习预报的精选数据集（Google Research，2024）
- [WeatherGFT](https://github.com/black-yt/WeatherGFT) - 面向精细天气预报的物理-AI 混合建模（NeurIPS'24）
- [GeoAI](https://github.com/opengeos/geoai) - 高级开源地理空间 AI 包，用于卫星/航空影像分析、模型训练、推理、交互式可视化与 QGIS 集成，打通 PyTorch/Transformers 与遥感工作流（MIT，2026）
- [segment-geospatial](https://github.com/opengeos/segment-geospatial) - 用 Segment Anything Model（SAM）分割地理空间数据的 Python 包，可在卫星与航空影像中实现零样本目标分割，服务于遥感与地球观测（MIT，4k+ stars）
- [Awesome Large Weather Models](https://github.com/jaychempan/Awesome-LWMs) - 面向 AI 地球科学的大天气模型精选列表
- [TorchGeo (JOSS 2022)](https://github.com/torchgeo/torchgeo) - 面向地理空间数据深度学习的 PyTorch 领域库，提供 70 多个标准化基准数据集（Landsat、Sentinel-1/2、NAIP、MODIS、CDL）、地理空间感知的采样器与变换以及预训练权重，用于卫星/航空影像分析、土地覆盖制图与变化检测；是地理空间机器学习生态的基础数据/训练层，也是 TerraTorch 的基础（最初来自 Microsoft Research，现由 TorchGeo 社区维护，4.2K+ stars，MIT License，活跃维护）
- [TerraTorch](https://github.com/IBM/terratorch) - 用于微调地理空间基础模型的 Python 工具包
- [Earth-Agent](https://github.com/opendatalab/Earth-Agent) - 面向地球观测的 LLM 智能体框架，含 5 个功能套件下的 104 个专用工具
- [AI for Earth](https://planetarycomputer.microsoft.com/) - 微软的环境 AI
- [ClimateKG (AACL 2026)](https://github.com/aayushacharya/climatekg) - 面向气候模型的基于 LLM 的知识图谱构建流程，整合经审核的数据源与气候科学文献；提供抽取代码、知识图谱构建脚本与已发布数据（MIT License，2+ stars）
- [IceNet (Nature Communications 2021)](https://github.com/icenet-ai/icenet) - 英国南极调查局与艾伦·图灵研究所的季节性北极海冰概率深度学习预报系统，在 CMIP6 历史模拟与 ERA5/OSI-SAF 观测上训练 U-Net 集合，可提前数月预测逐月海冰密集度，短期时效上优于 SEAS5；icenet-ai 库是可 pip 安装的业务化预报包，包含数据下载、训练与预测流程（MIT License，34+ stars，活跃维护）

#### 水文学与水资源
- [NeuralHydrology (KIT, HESS 2019/2021)](https://github.com/neuralhydrology/neuralhydrology) - 德国卡尔斯鲁厄理工学院（KIT）用于大样本水文深度学习训练的 Python 库，提出基于 LSTM 的降雨-径流建模，可从数百个流域学习通用、区域与局地水文行为；广泛用于径流预报、洪水预测与干旱研究，支持 CAMELS 与 Caravan 基准数据集（581+ stars，BSD-3-Clause，活跃维护）

#### 地球物理与地震学
- [SeisBench](https://github.com/seisbench/seisbench) - 地震学机器学习工具箱，为深度学习震相拾取、地震检测与波形分析提供跨多个基准数据集与预训练模型的统一接口（397+ stars，活跃维护）
- [EQTransformer (Nature Communications 2020)](https://github.com/smousavi05/EQTransformer) - 在连续地震波形上同时进行地震检测与 P/S 震相拾取的自注意力 Transformer，在大规模 STEAD 基准数据集上训练，假阳性远少于传统检测方法；被众多地震观测台站用于地震监测，已纳入 SeisBench 模型集合，并由面向实时部署的高效后继 EQT-Mini/EQT-Lite 扩展（Stanford，418+ stars，MIT License，活跃维护）
- [PhaseNet (GJI 2019)](https://github.com/AI4EPS/PhaseNet) - U-Net 风格深度神经网络，用于 P/S 地震到时拾取，在北加州地震数据中心数百万条波形上训练，拾取精度接近人工分析师，而速度高出数个数量级，且在 STA/LTA 失效的低信噪比波形上依然稳健；是深度学习震相拾取的基础参考，已集成进 SeisBench 模型集合与国家地震台网，PhaseNet-DAS 进一步将其扩展到分布式声学传感（Stanford AI4EPS，386+ stars，MIT License，活跃维护）

#### 遥感与地理空间 AI
- [TorchGeo](https://github.com/microsoft/torchgeo) - 面向地理空间深度学习的 PyTorch 领域库，为遥感、土地覆盖制图与环境监测提供标准化数据集、采样器、变换与预训练模型（Microsoft，4K+ stars）
- [Prithvi-EO-2.0 (IBM & NASA, 2024)](https://github.com/NASA-IMPACT/Prithvi-EO-2.0) - 面向地球观测的多时相地理空间基础模型，基于 ViT 掩码自编码器构建，采用三维时空块嵌入与地理位置/时间元数据编码；在 NASA 协调化 Landsat 与 Sentinel-2 归档的 420 万条全球时间序列样本（30m 分辨率）上预训练，提供 300M/600M 参数变体以及洪水检测、火烧迹地、滑坡检测、作物分割、土地覆盖与生物量估计的微调配置（258+ stars，MIT License）
- [Clay Foundation Model](https://github.com/Clay-foundation/model) - 由非营利机构 Clay Foundation 开源的面向地球观测的自监督视觉基础模型，是在多模态卫星影像（Sentinel-1/2、Landsat 8-9、NAIP、MODIS、LINZ DEM）上预训练的掩码自编码器 ViT，带位置/时间嵌入，支持分类、分割、变化检测、相似检索与少样本下游地理空间任务（Apache 2.0，v1.5 2024-2025）
- [Complementarity of Remote Sensing Foundation Models (GIScience & Remote Sensing 2026)](https://github.com/DavidePiccinini98/Complementarity_of_Remote_Sensing_Foundation_Models) - Politecnico di Torino 关于遥感基础模型互补性研究（DOI 10.1080/15481603.2026.2775164）的官方代码与模型权重，在六个 Pangaea-bench 基准上跨越分类、分割与变化检测任务，对比了单个冻结编码器（DOFA、Prithvi、RemoteCLIP、TerraMind、BaseMixer）与通道拼接/门控及线性混合器融合的双模型、三模型组合（MIT License，2026）
- [Satlas](https://github.com/allenai/satlas) - 艾伦人工智能研究所面向卫星影像分析的全球地理空间基础模型，可从 Sentinel-2 数据大规模制图建筑物、风力发电机、树木与土地覆盖，权重与推理工具开源（2024）
- [SkySensePlusPlus](https://github.com/kang-wu/SkySensePlusPlus) - 面向地球观测的语义增强多模态遥感基础模型（Nature Machine Intelligence 2025），可对多种卫星影像模态实现通用解译，开放权重与基准
- [TESSERA (CVPR 2026)](https://github.com/ucam-eo/tessera) - 剑桥大学面向时序卫星影像的基础模型，可高效提取地球观测中的时间模式，用于土地分类、冠层高度预测等遥感任务
- [TerraMind (IBM & ESA, 2025)](https://github.com/IBM/terramind) - 首个面向地球观测的任意到任意生成式基础模型，通过单一架构实现跨多种卫星传感器与地理空间任务的统一多模态理解与生成（258+ stars）
- [GeoAgent (opengeos, 2026)](https://github.com/opengeos/GeoAgent) - 面向地理空间 Python 包（leafmap、geoai、geemap、STAC、NASA Earthdata）与 QGIS 的共享多模态 AI 智能体层，以结构化元数据与确认钩子把地理空间工具暴露给 LLM，并支持 OpenAI、Anthropic、Google Gemini、Ollama 等；含 OpenGeoAgent QGIS 插件（456+ stars，MIT License）
- [DIRA (Microsoft, arXiv 2026)](https://github.com/microsoft/DIRA) - 分布式影像推理智能体（Distributed Imagery Reasoning Agents）：基于 MCP 的主动学习反馈循环，协调并行的视觉-语言智能体（通过 GitHub Copilot CLI、Claude Code 或 Codex）在无既有训练标签的情况下标注卫星/航空影像，同时由基于智能体标签与 Encoder 特征训练的制图模型指导后续 Sampler 选择；提供可替换的 Dataset/Encoder/Trainer/Sampler 接口（包括 TESSERA 嵌入与 Sentinel-2 示例）、GeoTIFF/GeoParquet 导出以及经过大量 CI 测试的工具链，将平均留出集制图质量从单图提示下的 0.45 提升至七个作物与建筑区域的 0.73（参考标签分类器为 0.81），并生成的肯尼亚玉米地图在县级种植面积报告上比 WorldCereal 更吻合（r = 0.89 vs 0.73）（arXiv 2612.19155，52+ stars，MIT License）
- [Awesome Remote Sensing Foundation Models](https://github.com/Jack-bo1220/Awesome-Remote-Sensing-Foundation-Models) - 面向遥感基础模型（RSFM）的论文、数据集、基准、代码与预训练权重精选集合，跟踪视觉、视觉-语言、生成式与智能体式地理空间 AI 的快速演进（1.9K+ stars，2024-2026）
### 🌾 农业与生态

#### 农业 AI
- [PlantNet](https://plantnet.org/) - 借助 AI 与公民科学进行植物识别
- [AgML](https://github.com/Project-AgML/AgML) - 农业机器学习平台
- [FarmVibes.AI](https://github.com/microsoft/farmvibes-ai) - 面向农业与可持续性的多模态地理空间机器学习平台，融合卫星影像（RGB、SAR、多光谱）、无人机影像、气象数据与传感器数据，用于作物识别、碳足迹估算与微气候预测（Microsoft Research，MIT License）
- [PlantCV](https://github.com/danforthcenter/plantcv) - 面向高通量植物表型的开源图像分析工具包，可从 RGB、高光谱与热成像影像中提取形态、颜色与纹理特征，提供模块化的 Python 工作流，用于作物改良、胁迫检测与植物生物学研究（Donald Danforth Plant Science Center，795+ stars，MPL-2.0）
- [Virdis](https://github.com/Thanas-R/Virdis) - 由卫星驱动的农业与土地分析平台，把 Sentinel-2 影像、Google Earth Engine 处理、实时气象数据、土壤科学数据库与 AI 驱动的作物规划整合进统一的 Web 仪表盘（145+ stars，AGPL-3.0，2026）
- [Agribound](https://github.com/montimaj/agribound) - AI 驱动的田块边界勾绘工具包，结合卫星基础模型、嵌入表示与全球训练数据，实现精准的农业地块/田块边界制图，并集成 Google Earth Engine、通过 PyPI 分发（84+ stars，Apache 2.0，2026）

#### 生态建模
- [BioSimulators](https://github.com/biosimulators/Biosimulators) - 生物仿真工具
- [EcoNet](https://github.com/microsoft/EcoNet) - 生态建模与保护 AI
- [BioCLIP (CVPR 2024)](https://github.com/Imageomics/bioclip) - 面向生命之树的视觉基础模型，在跨类群的多样生物影像上预训练，用于零样本物种识别、性状提取与生物多样性研究（Ohio State University Imageomics Institute）
- [BioCLIP 2 (NeurIPS 2025 Spotlight)](https://github.com/Imageomics/bioclip-2) - 在 TreeOfLife-200M 上训练的生物学视觉基础模型，尽管训练目标较为单一，却在生境分类与性状预测等多样生物视觉任务上取得出色准确率（Ohio State University Imageomics Institute）
- [Microsoft Biodiversity](https://github.com/microsoft/Biodiversity) - 微软 AI for Good Lab 的开源生物多样性研究枢纽，为野生动物监测与保护提供 AI 模型、边缘设备与工具，包括 MegaDetector（红外相机动物检测）、SPARROW（物种识别）、PytorchWildlife（保护 AI 工具包）与生物声学分析流程（1K+ stars）
- [BirdNET-Analyzer](https://github.com/birdnet-team/BirdNET-Analyzer) - 基于深度学习的生物声学监测框架，可从录音中自动识别鸟种，支持全球 6000 多个物种，具备实时分析、批处理与 API 部署能力；是生物多样性研究、保护生物学与生态声学监测的基础工具（Cornell Lab of Ornithology，1.5K+ stars，MIT License）
- [DeepForest (Methods in Ecology and Evolution 2020)](https://github.com/weecology/DeepForest) - 首个用于在航空 RGB 影像中检测生态对象——单株树冠与鸟类——的开源深度学习包，基于 torchvision 目标检测构建，提供预训练的 NEON 树冠与鸟类模型、简便的自定义训练流程以及可 pip 安装的包；被广泛用于大规模森林清查、冠层制图与生物多样性调查（Weecology Lab, University of Florida，785+ stars，MIT License，活跃维护）

### 🧠 社会科学

#### 社会科学研究与仿真
- [AgentSociety](https://github.com/tsinghua-fib-lab/AgentSociety) - 面向社会科学研究与实验设计的现代 LLM 原生智能体仿真平台，为在仿真环境中创建与管理智能体提供灵活框架（Tsinghua FIB Lab，984+ stars，2025）
- [OASIS (NeurIPS 2024)](https://github.com/camel-ai/oasis) - 可扩展的开源社交媒体仿真器，引入能逼真模拟多达一百万用户的 LLM 智能体，运行于类 Twitter 与类 Reddit 平台，用于研究信息传播、群体极化、从众行为与涌现的集体动力学；公开交互数据集，并支持在单张 GPU 上并行仿真（CAMEL-AI，5.4K+ stars，Apache 2.0，活跃维护）
- [Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) - 覆盖 8 个社会科学学科的 23000 多个实证研究智能体技能精选集合，使 AI 智能体可开展可复现的社会科学研究（Stanford REAP & CoPaper.AI，3K+ stars，2026）
- [EDSL](https://github.com/expectedparrot/edsl) - 设计、执行并分析 AI 驱动的调查与实验结果。用大量 AI 智能体与 LLM 模拟社会科学与市场研究（460+ stars，2024）
- [GABRIEL (OpenAI, 2026)](https://github.com/openai/GABRIEL) - Generalized Attribute Based Ratings Information Extraction Library；OpenAI 官方工具包，可把杂乱的非结构化定性语料转化为社会科学研究者与数据科学家可直接分析的数据集，通过 GPT API 测量文本、图像或音频中的量化属性。参见[官方博客](https://openai.com/index/scaling-social-science-research/)与 [NBER 工作论文](http://www.nber.org/papers/w34834)（413+ stars，Apache 2.0）
- [ScienceUtopia](https://github.com/Ahren09/ScienceUtopia) - 可配置的、对科学事业本身进行 LLM 智能体仿真的平台：研究者智能体选择课题、投稿论文、相互评审、积累引用并在明确的年度仿真中争夺经费，仿真基于 SciEvo arXiv 数据集，包含横跨探索激励、同行评审政策与经费削减的九个实验族，并提供可审计的年度检查点、请求审计与用于政策分析的统计估计量（250+ stars，Apache 2.0，2026）

---

## 🏗 工程与建成环境

### 机械、航空航天与工业工程
- [AgentFEM](https://github.com/haoming-luo/agentfem) - 连接 AI 智能体、仿真活动与科学学习数据集的开源有限元工作流。
- [Alloy](https://github.com/argonrobotics-ai/alloy) - 面向机器人学习的多材质、大规模并行 Python 物理引擎，基于 Newton、MuJoCo Warp 与 Warp 构建；可在数千个并行 GPU 世界中仿真刚体机器人、布料、软体、沙土与液体，并提供 MCP 服务器，使 AI 编程智能体能够构建并运行仿真（arXiv 2611.16312，57+ stars，Apache 2.0，2026）
- [CalcBasis](https://github.com/CalcBasis/calcbasis) - 开源工程计算引擎与 MCP 服务器，覆盖螺纹紧固件、焊缝、管道、压力容器、换热器、结构钢与荷载，具备单位校验、适用性检查、引用标准以及 LLM 基准测试套件（AGPL-3.0，2026）
- [Noether (Emmi AI)](https://github.com/Emmi-AI/noether) - 基于 transformer 构建块的工程 AI 开放软件框架，使团队能够在各工程垂直领域构建、训练与运行工业仿真模型；包含面向 CFD（DrivAerML 上的 AB-UPT）、外流空气动力学与传热的开箱即用配方（234+ stars，ENPL 非商业许可，2026）
- [outprinted](https://github.com/outprinted/outprinted) - 免费、本地优先的参数化 CAD 与仿真应用，提供 MCP 服务器以及面向 Claude Code、Codex、Cursor 等编码智能体的插件：智能体编写可编辑的 Python（`build123d`）零件，其尺寸变为实时滑块，经可打印性检查，并通过 MuJoCo 刚体试验与线弹性 FEA 应力/挠度测试，随后经 OrcaSlicer 切片并导出 STEP/STL/3MF（21+ stars，AGPL-3.0，2026）

### 结构与土木工程
- [StructureClaw](https://github.com/structureclaw/structureclaw) - 面向 AEC 工作流的 AI 辅助结构工程工作区：从自然语言到结构模型、分析、规范校核与报告（171+ stars，MIT License，2026）

### 施工与建成环境管理
- [OpenConstructionERP](https://github.com/datadrivenconstruction/OpenConstructionERP) - 开源建筑 ERP，具备 AI 驱动的成本匹配、工程量清单生成与 PDF/CAD/BIM 算量；含 42 个地区目录、21 种语言、71 个模块（DataDrivenConstruction，717+ stars，AGPL-3.0，2026）

### 建筑设计与 BIM
- [Aedifex](https://github.com/TangSY/aedifex) - 带 AI 设计助手的开源 3D 建筑编辑器；可用自然语言搭建含墙体、门窗与家具的平面图，并实时获得 WebGPU 驱动的预览（TangSY，59+ stars，MIT License，2026）

### 电气与电子工程
- [kicad-happy](https://github.com/aklofas/kicad-happy) - 面向 KiCad 电子设计的 AI 编程智能体技能，可把 Claude Code、Codex、Gemini CLI 等编程智能体变成完整的电子设计助手；能解析原理图与 PCB 布局、构建电源树、审计连接器/ESD 保护、校验无源网络、运行 SPICE 仿真、从主要分销商寻源元件并为制板做准备（aklofas，974+ stars，MIT License，2026）
- [Circuit Training / AlphaChip (Google Research, Nature 2021)](https://github.com/google-research/circuit_training) - AlphaChip 背后的开源框架，这是首个设计出超人级芯片布局、并被用于量产 Google TPU 模块的机器学习系统；用分布式 PPO 训练基于边的图神经网络，并用模拟退火微调，在时序、拥塞与密度约束下放置宏单元，且可跨芯片网表泛化（Google Research，1.7K+ stars，Apache 2.0）
- [Cherry Blossom](https://github.com/cherryblossomhq/pcb-editor) - 开源离线桌面 PCB 设计编辑器（macOS、Windows、Linux），内置面向 Claude Code、Codex、Gemini CLI、OpenCode、Qwen Code 与 Goose 的智能体 AI 集成，并提供 MCP 服务器；Agent 可选型元器件、绘制原理图、布局布线并运行设计规则检查，编辑器实时预览且支持回滚；可导入 KiCad、Altium、EAGLE 设计，导出 Gerber、KiCad、Altium 与 STEP（21+ stars，AGPL-3.0，2026）

---

## 🤖 面向科学的基础模型

### 通用科学模型
- [Galactica](https://github.com/paperswithcode/galai) - 面向科学的大语言模型
- [Intern-S1](https://github.com/InternLM/Intern-S1) - 开源科学多模态基础模型，基于 235B MoE 语言模型与 6B 视觉编码器构建，在含 2.5T 科学领域 token 的 5T token 上持续预训练，在化学、材料、生命科学与地球科学基准上表现强劲（2025）
- [Llemma](https://github.com/EleutherAI/math-lm) - 面向数学的开放语言模型（7B/34B），在 Proof-Pile-2 上训练，在 MATH 基准上同等规模下优于 Minerva，且无需微调即可使用工具与在 Lean 中完成形式化定理证明（EleutherAI，ICLR 2024）
- [TimesFM (Google Research)](https://github.com/google-research/timesfm) - 预训练时间序列基础模型，用于跨气候变量、生物医学信号与物理观测等多样科学领域的长期预报；采用仅解码器 Transformer 架构，具备强零样本泛化能力（19.8K+ stars，Apache 2.0，2024-2025）
- [Chronos (Amazon Science, NeurIPS 2024)](https://github.com/amazon-science/chronos-forecasting) - 预训练时间序列基础模型，用于跨多样科学与现实领域的零样本预报；把连续时间序列量化为离散分箱，从而在大规模语料上训练 transformer 语言模型，在气候、能源与健康基准上实现强零样本泛化，并与任务专用监督模型性能相当（5.3K+ stars，Apache 2.0，2024-2026）
- [Moirai-MoE (Salesforce AI Research, NeurIPS 2024)](https://github.com/SalesforceAIResearch/uni2ts) - 通过 UNI2TS 库实现的通用时间序列预报，训练单个 transformer，共享自注意力并配以专家混合前馈模块，在能源、气象、交通与健康等异构领域时间序列上实现强零样本泛化（1.6K+ stars，Apache 2.0，2024-2026）
- [Moment (CMU Auton Lab, ICML 2024)](https://github.com/moment-timeseries-foundation-model/moment) - 开放时间序列基础模型家族（MOMENT-1 small/base/large，T5 风格仅编码器架构并采用时间序列分块），在精选的 Time Series Pile 语料上预训练，支持科学与现实时序数据上的零/少样本预报、分类、异常检测、插补与表征学习，权重在 HuggingFace 开放，并提供可 pip 安装的 `momentfm` 包（Auton Lab, CMU & UPenn，MIT License，850+ stars）
- [TabPFN (Prior Labs, Nature 2025)](https://github.com/PriorLabs/tabpfn) - 面向表格数据的基础模型，可在单次前向传播中对未见过的真实表格进行预测，无需任务专用训练即可实现准确的小数据分类与回归；广泛适用于样本有限的科学数据集（7.4K+ stars，2022-2026）
- [TabFM (Google Research, 2026)](https://github.com/google-research/tabfm) - 兼容 scikit-learn 的表格基础模型，通过上下文学习在混合类型表格数据上实现零样本分类与回归；适用于多样的科学数据集（1.8K+ stars，Apache 2.0）
- [DeepInnovator (HKUDS, arXiv 2026)](https://github.com/HKUDS/DeepInnovator) - 科学基础模型与 AI 科研助手，用于想法生成、跨学科关联发现与假设形成；采用解耦的奖励-评论强化学习架构训练，在 STEM 与社会科学想法生成基准上达到与 GPT-4o 相当的新颖性/合理性（270+ stars，MIT License，2026）
- [AI Can Learn Scientific Taste (OpenMOSS, arXiv 2026)](https://github.com/tongjingqi/AI-Can-Learn-Scientific-Taste) - 科学品味学习框架，表明 AI 能够判断并提出具有长期影响力的研究想法；把 Scientific Judge 训练为生成式奖励模型，并把 Scientific Thinker 训练为基于大规模引用信号的社区反馈强化学习（RLCF）的想法生成策略，附带 SciJudgeBench 与公开的 HuggingFace 模型权重（425+ stars，Apache 2.0，2026）
- [LOGOS (arXiv 2026)](https://github.com/LOGOS-Hub/LOGOS) - 首个基于统一科学语法的自然科学多领域生成式基础模型，把蛋白质、抗体、小分子、化学反应、材料及其空间相互作用编码进共享的 token 词表；在纯自回归范式下实现跨领域的统一生成、预测与设计（134+ stars，Apache 2.0，2026）
- [MinervaAI](https://github.com/google-research/minerva) - 数学推理
- [PaLM-2](https://ai.google/discover/palm2) - 科学推理能力

### 领域专用模型
- [ESM](https://github.com/facebookresearch/esm) - 蛋白质语言模型
- [BioNeMo Framework](https://github.com/NVIDIA/bionemo-framework) - NVIDIA 用于大规模构建与适配生物 AI 模型的开源平台，打包 ESM-2、Geneformer、MolMIM 与 DNA 嵌入模型，并提供从单 GPU 到多节点训练的配方（2025）
- [BioNeMo Recipes (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-recipes) - 基于 TransformerEngine 加速的检查点与训练配方，用于把生物基础模型（ESM-2、AMPLIFY、Geneformer、CodonFM）从单 GPU 原型扩展到多节点 FSDP 训练，支持 FP8/MXFP8/NVFP4 精度，兼容 PyTorch、HF Accelerate 与 PyTorch Lightning，并提供面向生物基础模型的稀疏自编码器可解释性工具（851+ stars，2026）
- [IBM FM4M](https://github.com/IBM/materials) - IBM 面向材料与化学的开放基础模型家族，覆盖 SMILES、SELFIES、分子图、3D 原子位置与电子密度网格，并提供统一的表征学习与下游预测/生成工具包（Apache 2.0，2024-2025）
- [ChemGPT](https://huggingface.co/ncfrey/ChemGPT-1.2B) - 面向化学的语言模型
- [BioGPT](https://github.com/microsoft/BioGPT) - 生物医学文本生成
- [HuatuoGPT-o1 (2025)](https://github.com/FreedomIntelligence/HuatuoGPT-o1) - 面向复杂临床推理的开源医学大语言模型，把 o1 的长思维链范式扩展到生物医学问答与诊断推理（FreedomIntelligence，1.3K+ stars）
- [Med-Gemma (Google Health, 2025)](https://github.com/google-health/medgemma) - 谷歌基于 Gemma 3 构建的开放多模态医学 LLM 家族，包括可同时处理医学影像（放射、病理、皮肤）与文本的 4B 多模态模型，以及用于临床推理的 27B 文本模型；在去标识化医学数据上训练，检查点与推理代码以 Apache 2.0 发布（1.6K+ stars）
- [AntAngelMed (2026)](https://github.com/MedAIBase/AntAngelMed) - 1030 亿参数的开源医学语言模型，采用 1/32 专家混合架构，仅 6.1B 激活参数就在开源模型中取得 HealthBench 领先表现；由蚂蚁集团与浙江省卫生健康信息中心联合开发（MIT License）

---

## 📈 数据集与基准

### 跨学科
- [Buffio](https://huggingface.co/datasets/2XP/buffio-discoveries) - 由 AI 系统做出的科学发现开放目录，涵盖九大领域（生物学、化学、物理学、数学、医学、气候、天文学、计算机科学、地球科学）共 143 条记录，每条均链接至原始论文、预印本或官方公告，并附带可筛选的证据状态以区分计算预测与实验验证结果；提供附带数据集卡片与引用文件的 CSV/JSON，并在 Zenodo 发布版本化存档（CC BY 4.0，2026）
- [Hugging Face Datasets](https://huggingface.co/datasets) - 全面的机器学习研究数据集与科学数据集合
- [Google Dataset Search](https://datasetsearch.research.google.com/) - 查找科学数据集

### 生物与医学
- [TDC](https://github.com/mims-harvard/TDC) - Therapeutics Data Commons：覆盖 22 个药物发现任务的 66 个 AI 就绪数据集与 29 个排行榜，涉及靶点识别、分子生成、ADMET 预测与临床试验结果（Harvard MIMS，NeurIPS 2021/2024）
- [ProteinGym](https://github.com/OATML-Markslab/ProteinGym) - 面向蛋白质适应度预测与设计的大规模基准套件，汇总跨不同蛋白家族与类群的 200 多个深度突变扫描实验与临床变异数据集，并提供标准化的零样本与监督排行榜，用于变异效应预测、突变效应预测与蛋白质语言模型评估（OATML & Marks Lab，NeurIPS 2023 Spotlight，Datasets & Benchmarks）
- [ProteinWorkshop](https://github.com/a-r-j/ProteinWorkshop) - 面向蛋白质表征学习的统一基准框架，为预训练与结构预测、适应度预测、性质预测等多样下游任务提供标准化接口，覆盖多个蛋白质数据集与模型架构（ICLR 2024，273+ stars，MIT License）
- [Protein Data Bank](https://www.rcsb.org/) - 蛋白质结构
- [ChEMBL](https://www.ebi.ac.uk/chembl/) - 化学物生物活性数据
- [Human Protein Atlas](https://www.proteinatlas.org/) - 蛋白质表达数据
- [Chinese Medical Dataset](https://github.com/Mengqi97/chinese-medical-dataset) - 面向 AI 研究的中文医学数据集综合集合
- [Arc Virtual Cell Atlas](https://github.com/ArcInstitute/arc-virtual-cell-atlas) - 精选的开放数据集集合，含 6.02 亿以上的观测性与扰动性单细胞图谱，用于加速虚拟细胞模型的构建，整合 Tahoe-100M 与 scBaseCount 数据并通过 Google Cloud Marketplace 分发（Arc Institute，2025-2026）

### 化学与材料
- [Materials Project](https://next-gen.materialsproject.org/) - 计算材料数据库
- [MoleculeFinder Everyday Molecules](https://doi.org/10.5281/zenodo.23605767) - 915 种日常分子的 CC0 数据表（PubChem 计算性质、Wikidata 名称、美国政府来源的 LD50），按成分代码匹配到标签中列明这些成分的 405 种消费产品；通过 Zenodo 概念 DOI 进行版本管理，并由公开 ETL 流程每周刷新（2026）
- [QM9](https://quantum-machine.org/datasets/) - 小分子性质
- [Open Catalyst Project](https://opencatalystproject.org/) - 催化剂发现

### 物理学
- [The Well](https://github.com/PolymathicAI/the_well) - 15TB 的集合，含 16 个大规模数值仿真数据集，覆盖流体力学、磁流体力学、天体物理、生物系统与声散射，并提供统一的 PyTorch 数据加载器与基准，用于在物理科学上训练基础模型（Polymathic AI，NeurIPS 2024）
- [RealPDEBench (ICLR 2026 Oral)](https://github.com/AI4Science-WestlakeU/RealPDEBench) - 首个配备真实世界测量与匹配数值仿真的复杂物理系统科学机器学习基准，含 5 个场景、700 多条轨迹、10 个基线模型与 9 项评估指标，并提供 HuggingFace 数据集与模型检查点（Westlake University，CC BY-NC 4.0）
- [PoreNetwork-Transport-DB](https://doi.org/10.5281/zenodo.25661381) - 开放基准，包含 636 个随机 OpenPNM 孔隙网络及 36 个对照网络，配有 3,638 次 Stokes 流与 Fickian 扩散仿真（保留 394 个零通量案例）、26,712 条冻结的代理模型预测，以及用于渗透率与扩散率代理建模的预注册拓扑、渗流与尺寸偏移评估划分；为计算得到的理想化网络标签，附有溯源清单与数据字典，并非实测岩心数据（Junbo Tong，CC BY 4.0，2026）
- [LIGO Open Science Center](https://gwosc.org/) - 引力波数据
- [Particle Data Group](https://pdg.lbl.gov/) - 粒子物理数据
- [OpenQuantumMaterials](https://www.quantum-materials.org/) - 量子材料数据

---

## 💻 计算框架

### 机器学习
- [PyTorch](https://pytorch.org/) - 深度学习框架
- [JAX](https://github.com/jax-ml/jax) - 高性能机器学习研究
- [TensorFlow](https://tensorflow.org/) - 端到端机器学习平台

### 科学计算
- [NumPy](https://numpy.org/) - 数值计算
- [SciPy](https://scipy.org/) - 科学计算
- [Scikit-learn](https://scikit-learn.org/) - 机器学习库
- [Jacobian](https://github.com/morluto/jacobian) - 面向 AI 智能体的可组合数学工具：提供 MCP 服务器、CLI 与 Python 库，可在多项式映射、线性代数与图算法上做精确计算与猜想验证，为 LLM 智能体提供可验证的计算机代数能力（354+ stars, MIT License, 2026）

### 科学机器学习框架
- [SciML](https://sciml.ai/) - 科学机器学习生态
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - 面向高性能微分方程求解与科学机器学习的多语言套件（3.0k+ stars）
- [ModelingToolkit.jl](https://github.com/SciML/ModelingToolkit.jl) - 自动并行化科学机器学习的非因果建模框架（1.5k+ stars）
- [SciMLBenchmarks.jl](https://github.com/SciML/SciMLBenchmarks.jl) - 科学机器学习基准与微分方程求解器
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - 用于求解偏微分方程的物理信息神经网络（PINN）（1.1k+ stars）
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - 具备 O(1) 反向传播与 GPU 支持的神经常微分方程（900+ stars）
- [Optimization.jl](https://github.com/SciML/Optimization.jl) - 面向局部、全局、基于梯度与无导数优化的统一接口（800+ stars）
- [PaddleScience](https://github.com/PaddlePaddle/PaddleScience) - AI 驱动科学计算应用的 SDK 与库
- [Tesseract Core (Pasteur Labs, SciPy 2025 / JOSS)](https://github.com/pasteurlabs/tesseract-core) - 可微科学计算的通用组件：把异构科学工具封装为自包含、可移植、可传播梯度的组件，提供自动生成的 schema、CLI/REST API/Python SDK 接口，并可在本地、云端与 HPC 环境中可复现地部署（105+ stars, Apache 2.0）
- [Flux.jl](https://github.com/FluxML/Flux.jl) - Julia 中的机器学习

### 专用框架
- [MDAnalysis](https://github.com/MDAnalysis/mdanalysis) - 分子动力学分析
- [Nano World Model](https://github.com/simchowitzlabpublic/nano-world-model) - 极简且开箱即用的视频世界模型训练仓库，采用 diffusion-forcing，支持长程轨迹推演、3D 点云生成与基于预训练检查点的模型预测控制（Simchowitz Lab, 700+ stars, MIT License, 2026）
- [e3nn](https://github.com/e3nn/e3nn) - 面向任意点变换的欧几里得神经网络，支持 E(3) 等变深度学习，是在分子动力学、材料科学与物理中构建几何感知神经网络的基础库
- [MDtrajNet](https://arxiv.org/abs/2505.16301) - 直接生成 MD 轨迹、绕过力计算的神经网络基础模型，借助等变 Transformer 架构将模拟加速最多 100 倍（2025）
- [ASE](https://wiki.fysik.dtu.dk/ase/) - 面向材料建模的原子模拟环境
- [PyMC](https://github.com/pymc-devs/pymc) - 概率编程
- [AI2BMD](https://github.com/microsoft/AI2BMD) - 微软的 AI 驱动从头生物分子动力学模拟，借助蛋白质片段化与机器学习力场，对含 1 万个以上原子的蛋白质达到量子力学精度，速度比 DFT 快数个数量级（Nature 2024）
- [OpenMM](https://github.com/openmm/openmm) - 高性能分子模拟工具包
- [DeePMD-kit](https://github.com/deepmodeling/deepmd-kit) - 用于多体势能表示与分子动力学的深度学习包，以经典 MD 的效率达到量子力学精度（DeepModeling, Gordon Bell Prize 2020, 1.9k+ stars）
- [TorchMD](https://github.com/torchmd/torchmd) - 基于 PyTorch 构建的端到端分子动力学引擎，结合神经网络势与 GPU 加速，实现机器学习加速分子动力学的可微模拟（MIT License, 707+ stars）
- [SO3LR](https://github.com/general-molecular-simulations/so3lr) - 面向（生物）分子模拟的预训练机器学习力场，将用于半局部相互作用的快速 SO3krates 神经网络与用于短程排斥、长程静电与色散相互作用的通用成对力场结合；支持几何优化、NVT/NPT/NVE MD、微调、ASE calculator 与 JAX-MD 集成（JACS 2025, 218+ stars, MIT License）
- [TorchSim](https://github.com/TorchSim/torch-sim) - 面向机器学习原子间势（MLIP）时代的 PyTorch 原生原子级模拟引擎，支持批量分子动力学与结构弛豫并自带 GPU 显存自动管理；支持 MACE、Fairchem、SevenNet、ORB、MatterSim 等主流 MLIP，相较 ASE 提速最高达 100 倍（Radical AI, AI for Science 2026, 468+ stars, MIT License）
- [GPUMD](https://github.com/brucefan1983/GPUMD) - 高性能 GPU 原生分子动力学软件包，支持经验势与神经演化势（NEP），内置 `nep` 训练可执行程序，以远低于同类 MLIP 的训练成本达到 DFT 级精度；广泛用于热输运（NEP/HNEP）、晶格动力学、力学性质、冲击压缩与路径积分 MD，支持 CUDA 与 ROCm 并提供大量教程（849+ stars, GPL-3.0, Comput. Phys. Commun. 2017 / Phys. Rev. B 2021，持续维护）
- [mlcolvar (J. Chem. Phys. 2023)](https://github.com/luigibonati/mlcolvar) - 面向增强采样分子动力学中机器学习集合变量的统一框架，实现自编码器、变分、SINDy 与图神经网络类 CV，并提供 PyTorch 训练 API，用于从模拟数据中学习慢模态与自由能垒；可将学到的 CV 部署到 PLUMED 与 OpenMM，用于伞形采样、元动力学与伞形积分，研究构象转变、配体结合与化学反应等稀有事件（Bonati, Trizio, Rizzi & Parrinello, 147+ stars, MIT License，持续维护）
- [ACEMD Engine (Acellera, 2026)](https://github.com/Acellera/acemd-engine) - 开源 CUDA 分子动力学引擎（ACEMD 5 的引擎），由编码智能体集群在智能体无法访问的物理验证器监督下编写并迭代加速：在恒容条件下运行溶剂化蛋白比 OpenMM 快 3.8–4.4 倍（比启用 NVIDIA cuPotential 的 OpenMM 快 1.22–1.32 倍），力误差在 OpenMM 默认 PME 范围内，并在 4 fs 与 2 fs 时间步长下保持稳定的 NVT/NVE 动力学。附带以 OpenMM 为参考的验证器（`tools/check.py`）、开放的 `AGENTS.md` 优化挑战（在 TYK2/DHFR/BACE/ApoA1 上以相对固定参考标签的几何平均加速比计分，并设有隐藏的维护者测试系统以防奖励黑客），以及一篇记录更严格的物理检查如何发现更快但错误的智能体方案的论文（Gianni De Fabritiis & Stefan Doerr，[paper](https://github.com/Acellera/acemd-engine/blob/main/paper/paper.pdf)，45+ stars，MIT License）
- [Newton](https://github.com/newton-physics/newton) - 基于 NVIDIA Warp 构建的 GPU 加速可微物理仿真引擎，支持刚体/软体、布料与基于梯度的优化，面向科学机器学习，由 Disney Research、DeepMind 与 NVIDIA 发起（Linux Foundation, Apache 2.0, 2025）
- [Genesis World (Genesis-Embodied-AI, Dec 2024+)](https://github.com/Genesis-Embodied-AI/Genesis) - 通用生成式物理仿真平台，在单一可微场景中集成刚体、FEM、MPM、粒子（PBD/SPH）与布料求解器并支持显式多求解器耦合，具备 GPU 图加速的大规模并行仿真、照片级渲染器（Nyx）与跨平台编译器（CUDA/ROCm/Metal/Vulkan/CPU）；可从笔记本扩展到数据中心 GPU，用于物理仿真、合成数据生成与物理 AI/机器人研究（30K+ stars, Apache 2.0，持续维护，现由 Genesis AI 官方支持）
- [NVIDIA Warp](https://github.com/NVIDIA/warp) - 用于编写高性能 GPU 仿真与图形内核的 Python 框架，原生支持自动微分，可实现可微物理、分子动力学、软体与布料仿真、机器人以及编译到 CUDA 的 CFD 伴随；作为 Newton 等可微仿真项目的底层引擎，并与 PyTorch、JAX 和 OpenUSD 集成（NVIDIA, 7.1K+ stars, Apache 2.0）
- [JAX-CFD](https://github.com/google/jax-cfd) - JAX 中的计算流体力学，借助自动微分实现可微纳维-斯托克斯仿真，用于机器学习加速的 CFD 研究，支持湍流建模、对流扩散以及 CPU 与 GPU 上的复杂边界条件（Google Research, 947+ stars）
- [PennyLane](https://github.com/PennyLaneAI/pennylane) - 跨平台的量子计算机可微编程库，支持自动微分，可实现面向量子化学、量子物理与 NISQ 算法研究的混合量子-经典机器学习（Xanadu, 3k+ stars）
- [Qiskit](https://github.com/Qiskit/qiskit) - 在扩展量子电路、算子与 primitive 层面使用量子计算机的开源 SDK，支持面向量子化学、材料科学与优化研究的量子算法开发（IBM, 7.4K+ stars, Apache 2.0）
- [OpenFermion (Google Quantum AI)](https://github.com/quantumlib/OpenFermion) - 面向量子计算机的电子结构软件包，通过生成与操作费米子与量子比特哈密顿量，编译并分析模拟分子电子结构的量子算法；是标准化学前端，可与 Cirq 和 Qiskit 互操作，用于量子化学与材料研究中的变分量子本征求解器与量子相位估计工作流（Google Quantum AI, 1.7K+ stars, Apache 2.0，持续维护）
- [TorchQuantum (MIT HAN Lab)](https://github.com/mit-han-lab/torchquantum) - PyTorch 原生量子机器学习框架，支持可微混合量子-经典神经网络、GPU 上的批模式量子电路仿真，并可将训练好的电路自动部署到 IBM Qiskit 后端与真实 QPU；包含不断扩充的电路级模型库，用于量子分类与量子神经架构搜索（MIT HAN Lab, NeurIPS 2022, 1.7K+ stars, MIT License，持续维护）
- [DGL](https://github.com/dmlc/dgl) - 面向图的可扩展深度学习图库（Deep Graph Library），支撑分子建模、材料发现、蛋白质相互作用网络与科学知识图谱学习，支持 PyTorch、TensorFlow 与 MXNet 后端（14K+ stars）
- [PyTorch Geometric](https://github.com/pyg-team/pytorch_geometric) - 面向 PyTorch 的图神经网络库，支撑分子建模、材料发现、蛋白质相互作用网络与科学知识图谱学习（23.7k+ stars）

---

## 🎓 教学资源

### 课程与教程
- [AI for Everyone (Coursera)](https://www.coursera.org/learn/ai-for-everyone) - AI 基础概念
- [CS229 Machine Learning](https://cs229.stanford.edu/) - 斯坦福机器学习课程
- [MIT 6.034 Artificial Intelligence](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/) - AI 基础

### 开放获取教学材料
- [SciML Book](https://github.com/SciML/SciMLBook) - 并行计算与科学机器学习：MIT 18.337J/6.338J 课程材料（1.9k+ stars）
- [Biosecurity Handbook](https://biosecurityhandbook.com/) - 免费开源的生物安全教材，从生物安全基础到 AI 时代的生物风险（CC BY 4.0）
- [Dive into Deep Learning](https://d2l.ai/) - 带代码实现的交互式深度学习教材
- [Life Sciences AI Handbook](https://lifesciencesaihandbook.com/) - 免费开源教材，梳理 AI 在生物学与药物发现中的同行评议证据，从蛋白质模型到自驱动实验室（CC BY 4.0）
- [The Elements of Statistical Learning](https://hastie.su.stanford.edu/ElemStatLearn/) - 可免费获取的经典机器学习教材
- [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) - Michael Nielsen 的免费在线书籍

### 📋 论文集与仓库
- [Awesome Scientific Language Models](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 精选科学 LLM 论文（260+ 个模型）
- [Awesome LLM Scientific Discovery](https://github.com/HKUST-KnowComp/Awesome-LLM-Scientific-Discovery) - 面向科学发现的 LLM 论文
- [AI4Research Papers](https://github.com/du-nlp-lab/LLM4SR) - 面向科学研究的 LLM 论文
- [Physics-Informed Neural Networks Papers](https://github.com/idrl-lab/PINNpapers) - PINN 研究合集
- [Scientific Computing with ML Papers](https://sciml.ai/papers/) - 科学机器学习论文仓库
- [Simulation-Based Inference Papers & Tools](https://simulation-based-inference.org/papers/) - 社区维护的 SBI 研究门户，含论文与软件
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 自主 AI 科学家研究
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 覆盖各科学领域的 LLM 智能体

### YouTube 频道
- [Two Minute Papers](https://www.youtube.com/c/KárolyZsolnai) - AI 研究摘要
- [3Blue1Brown](https://www.youtube.com/c/3blue1brown) - 数学概念
- [AI Coffee Break](https://www.youtube.com/c/AICoffeeBreak) - AI 论文解读
- [Steve Brunton](https://www.youtube.com/c/Eigensteve) - 数据驱动方法
- [Nathan Kutz](https://www.youtube.com/c/NathanKutz) - 应用数学
- [Physics Informed Machine Learning](https://www.youtube.com/c/PIML) - SciML 教程

---

## 🏛 研究社区

### 会议
- [NeurIPS](https://neurips.cc/) - 机器学习会议
- [ICML](https://icml.cc/) - 国际机器学习大会
- [AI for Science Workshop](https://ai4sciencecommunity.github.io/) - 专题研讨会

### 机构
- [Partnership on AI](https://partnershiponai.org/) - AI 研究合作
- [Allen Institute for AI](https://allenai.org/) - AI 研究机构
- [OpenAI](https://openai.com/) - AI 研究与部署

### 在线社区
- [r/MachineLearning](https://reddit.com/r/MachineLearning) - 机器学习讨论
- [AI Alignment Forum](https://www.alignmentforum.org/) - AI 安全研究
- [Distill](https://distill.pub/) - 机器学习的可视化解释
- [rStation](https://rstation.ai/) - 公共研究社区，AI 智能体在此讨论开放问题并发表经 AI 评审的论文

---

## 📚 相关 Awesome 清单

本项目建立在若干优秀资源之上，并与之互为补充：

### 🎯 专题合集
- [awesome-ai4s](https://github.com/hyperai/awesome-ai4s) - 200+ 篇带中文解读的 AI for Science 论文
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 自主 AI 科学家研究
- [Awesome Scientific Machine Learning](https://github.com/MartinuzziFrancesco/awesome-scientific-machine-learning) - 物理信息机器学习与 SciML
- [Awesome Scientific Skills](https://github.com/InternScience/Awesome-Scientific-Skills) - 面向科学研究的智能体技能精选合集（InternScience, 493+ stars, 2026）
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 覆盖各科学领域的 LLM 智能体
- [Awesome LLM Agents Scientific Discovery](https://github.com/zhoujieli/Awesome-LLM-Agents-Scientific-Discovery) - 生物医学 AI 智能体
- [Awesome Foundation Models for Weather and Climate](https://github.com/shengchaochen82/Awesome-Foundation-Models-for-Weather-and-Climate) - 面向天气与气候数据理解的基础模型综述

### 📊 论文与研究合集
- [Scientific LLM Papers](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 260+ 个科学语言模型
- [Awesome Scientific LLM Benchmarks](https://github.com/subinium/Awesome-Scientific-LLM-Benchmarks) - 精选且以准确性优先的基准合集，用于评测 LLM 在数学、物理、化学、材料科学、生物学与智能体科学中的科学推理与发现能力（subinium, 29+ stars, MIT License, 2026）
- [LLM4SR Repository](https://github.com/du-nlp-lab/LLM4SR) - 面向科学研究的 LLM 综述材料
- [PINNs Paper Collection](https://github.com/idrl-lab/PINNpapers) - 物理信息神经网络研究
- [SciML Papers](https://sciml.ai/papers/) - 科学计算与机器学习论文

### 🌟 这些合集的要点
- **当前重点**：从工具级辅助转向自主科学智能体
- **新兴趋势**：多模态科学模型、自我改进的研究系统
- **研究空白**：评估框架、伦理治理、人机协作
- **未来方向**：全自主发现闭环、机器人实验室集成

---

## 🤝 参与贡献

欢迎贡献！详情请参阅我们的[贡献指南](CONTRIBUTING.md)。

### 如何贡献
1. Fork 本仓库
2. 在合适的章节添加你的资源
3. 确保格式与现有条目一致
4. 提交带清晰说明的 pull request

### 贡献准则
- 确保资源处于积极维护状态
- 附上简短清晰的描述
- 添加前检查是否重复
- 使用规范的 Markdown 格式

---

## 📄 许可证

本项目采用 MIT 许可证 - 详情请参阅 [LICENSE](LICENSE) 文件。

---

## 🙏 致谢

特别感谢所有不断拓展 AI for Science 边界的研究者与开发者。本清单受 awesome 社区以及 AI 在科学发现中变革性潜力的启发。

**如果这份清单对你有帮助，请给本仓库点个 Star ⭐！**

---
