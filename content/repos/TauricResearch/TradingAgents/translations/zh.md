<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents 今日排名第一仓库" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents：迈向智能体驱动的金融研究</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents 在终端中研究问题的演示" width="100%">
</p>

## 快速开始

**1. 获取 API 密钥**

- 在 [Tauric Research](https://tauric.ai/signup) 注册账号。
- 创建你的 [Tauric API key](https://tauric.ai/settings/api-keys)。

**2. 安装**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

或使用 npm 安装：`npm i -g @tauric/tradingagents`

**3. 运行**

```bash
tradingagents
```

立即使用 Tauric 开启你的智能体金融研究！

## 模型支持

| 模型提供方                                        | 所需配置                                      |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | 对应平台的 API 密钥                           |
| 自托管模型（vLLM、Ollama）                         | 服务地址与模型名称                            |
| AI 订阅账号（ChatGPT）                             | `tradingagents login chatgpt`              |

使用其他模型提供方时，可通过 `/login` 添加 Tauric API 密钥以获取财报文件、财务报表和新闻数据。详见 [docs/models.md](docs/models.md)。

## 使用方式

输入问题并按 Enter 键。回答中的每一个数字都会标注来源，并在文末附上带编号的参考来源列表。

| 命令      | 功能说明                                             |
| --------- | ---------------------------------------------------- |
| `/`       | 打开命令菜单                                         |
| `/model`  | 选择模型及推理深度                                   |
| `/resume` | 恢复之前的会话                                       |
| `/export` | 将最新回答导出为 PDF 报告，或将整个会话导出为 Markdown |
| `/copy`   | 复制最新回答                                         |
| `/help`   | 列出所有命令与快捷键                                 |

按 Shift+Tab 可切换至规划模式，智能体会先提出研究计划。

## 架构概览

<p align="center">
  <img src="assets/taxonomy.svg" alt="TradingAgents 可调用的能力体系：主智能体的工具、数据与计算工具、专项智能体以及技能" width="100%">
</p>

## 智能体与技能

主智能体负责规划研究路径，调用数据工具读取问题所需信息，并使用计算工具完成数值运算。如需深入分析，主智能体会向各专项智能体下达任务，每个专项智能体都在独立上下文中运行：

| 智能体          | 覆盖范围                                                           |
| --------------- | ------------------------------------------------------------------ |
| 股票研究        | 公司财务报表、监管申报文件、盈利预测、估值、股权结构与新闻         |
| 宏观策略        | 经济增长、通胀、利率与收益率曲线、信用市场、行业板块与跨资产走势   |
| 量化研究        | 收益率、波动率、回撤、相关性与 Beta 以及技术指标                   |
| 风险分析        | 可能导致持仓亏损的因素，以及可提前预警的信号                       |

针对常见的研究类型，智能体会按预设技能执行：

| 领域      | 技能                                                               |
| --------- | ------------------------------------------------------------------ |
| 公司分析  | 公司速览、财报前瞻与复盘、申报文件审查、深度综合分析               |
| 估值分析  | DCF 估值、相对估值、情景分析                                       |
| 市场分析  | 宏观展望、市场简报、表现对比、行业复盘、技术分析                   |
| 风险管理  | 投资组合审查、风险评估、投资逻辑复核                               |

你可以以 Markdown 文件形式添加自定义智能体与技能（详见 [docs/usage.md](docs/usage.md)）。TradingAgents 仅用于研究与问答，不会执行实际交易。

## 文档

- [安装指南](docs/install.md)：安装脚本、npm、发布文件与版本更新。
- [使用指南](docs/usage.md)：终端交互、单次提问、会话管理、智能体与技能、来源标注、同步与限制说明。
- [模型配置](docs/models.md)：模型提供方、密钥配置、推理设置与 OpenAI 兼容服务端。
- [配置说明](docs/configuration.md)：配置文件与环境变量。

如需反馈问题或提交拉取请求，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)；如需报告安全漏洞，请参阅 [SECURITY.md](SECURITY.md)。

## 引用

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## 许可证

Apache-2.0。详见 [LICENSE](LICENSE)。
