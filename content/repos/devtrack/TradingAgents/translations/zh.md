<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents：多智能体 LLM 金融交易框架

> 🎉 **TradingAgents** 现已正式发布！我们收到了大量关于本项目的咨询，在此衷心感谢社区各位的热情支持。
>
> 因此，我们决定将该框架完全开源。期待与大家共同打造富有影响力的项目！

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [安装与 CLI](#安装与-cli) | 🎬 [演示](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [包使用指南](#tradingagents-包) | 🤝 [参与贡献](#参与贡献) | 📄 [引用](#引用)

</div>

## TradingAgents 框架

TradingAgents 是一个多智能体交易框架，模拟真实交易公司的运作机制。通过部署基于 LLM 的专业智能体——涵盖基本面分析师、情绪分析专家、技术分析师，以及交易员和风控团队——该平台能够协同评估市场状况并辅助交易决策。此外，这些智能体还会开展动态讨论，以确定最优交易策略。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> TradingAgents 框架专为研究目的而设计。交易表现可能受多种因素影响，包括所选底层大语言模型、模型温度、交易周期、数据质量以及其他非确定性因素。[本框架不构成任何财务、投资或交易建议。](https://tauric.ai/disclaimer/)

我们的框架将复杂的交易任务拆解为各具专长的角色分工，从而使系统在市场分析与决策制定方面实现稳健且可扩展的架构。

### 分析师团队
- 基本面分析师：评估公司财务状况与业绩指标，识别内在价值与潜在风险信号。
- 情绪分析师：利用情绪评分算法分析社交媒体与公众情绪，研判短期市场氛围。
- 新闻分析师：监控全球新闻与宏观经济指标，解读各类事件对市场环境的影响。
- 技术分析师：运用技术指标（如 MACD 和 RSI）识别交易形态并预测价格走势。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 研究员团队
- 由看多（Bullish）和看空（Bearish）研究员共同组成，对分析师团队提供的洞察进行批判性评估。通过结构化辩论，在潜在收益与固有风险之间取得平衡。

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 交易员智能体
- 综合分析师与研究员的报告，做出有理有据的交易决策。基于全面的市场洞察确定交易时机与仓位规模。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 风险管理与投资组合经理
- 通过评估市场波动率、流动性及其他风险因素，持续监控投资组合风险。风控团队负责评估并调整交易策略，并向投资组合经理提交评估报告以供最终决策。
- 投资组合经理批准或驳回交易提案。一旦获批，订单将被发送至模拟交易所执行。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 安装与 CLI

### 安装

克隆 TradingAgents：
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

使用您偏好的环境管理工具创建虚拟环境：
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

安装依赖：
```bash
pip install -r requirements.txt
```

### 所需 API
您还需要 FMP API 来获取金融数据。我们的全部代码均基于其免费层级实现。
如需访问 LLM，请通过**登录流程连接您的 OpenAI 账户**（见下文），而非提供 `OPENAI_API_KEY` 密钥。
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

默认情况下，框架使用 FMP 获取所有金融数据。如果您更倾向于使用 Finnhub，请在运行时配置中将 `financial_data_provider` 设置为 `finnhub`。


### 身份认证与模型发现

要使用 CLI，请先登录认证后端（device-code OAuth）。

- **前置条件**：在目标 API 上拥有已授权的账户。默认 URL 和凭据可通过环境变量 `TRADINGAGENTS_AUTH_BASE_URL`、`TRADINGAGENTS_CLIENT_ID` 和 `TRADINGAGENTS_SCOPE` 进行自定义。
- **登录**：运行 `python -m cli.main login`（若已作为包安装，也可运行 `tradingagents login`）。该命令会显示验证 URL 并打开浏览器（可使用 `--open-browser False` 禁用自动打开）。
- **令牌存储**：客户端会优先将令牌持久化至**系统密钥环（system keyring）**。若密钥环不可用，则会以受限权限（`0600`）存储在 `~/.tradingagents/auth_tokens.json` 中。
- **列出/选择模型**：登录后运行 `python -m cli.main models list` 以获取模型目录（`models list`）。表格将展示各个提供商、可用模型及其能力，帮助您选择配置中要使用的模型。

#### 快速测试检查清单

1. **初始化环境**
   - 创建并激活虚拟环境（`conda` 或 `venv`），然后安装依赖：`pip install -r requirements.txt`。
   - 导出 `FMP_API_KEY` 密钥（或配置 `financial_data_provider=finnhub`）。LLM 访问通过 `python -m cli.main login` 使用**您已连接的 OpenAI 账户**完成，无需 `OPENAI_API_KEY`。

2. **测试 device-code 认证**
   - 运行 `python -m cli.main login --open-browser False` 以显示 URL 和验证码。
   - 在浏览器中输入验证码以授权应用，随后确认令牌已正确保存（密钥环或 `~/.tradingagents/auth_tokens.json`）。

3. **验证模型发现**
   - 运行 `python -m cli.main models list` 以查看当前会话可访问的提供商、模型及能力。
   - 可选：若配置了多个后端，可使用 `python -m cli.main models list --provider openai` 进行过滤。

4. **通过 CLI 进行端到端测试**
   - 启动 `python -m cli.main` 并按照交互式界面操作（选择股票代码、日期、上一步获取的模型、研究深度等）。
   - 验证在登录有效的情况下，LLM 调用确实使用了认证会话（不会再要求显式输入 API 密钥）。

5. **自动化测试（可选）**
   - 运行 `pytest -q` 启动单元测试与集成测试套件。如有需要，可通过测试中预留的环境变量模拟网络调用。


### CLI 用法

您也可以直接运行以下命令体验 CLI：
```bash
python -m cli.main
```
您将看到一个交互界面，可在其中选择目标股票代码、日期、LLM、研究深度等参数。

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

随后界面将随着数据加载实时展示结果，让您全程追踪智能体的运行进度。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents 包

### 实现细节

我们基于 LangGraph 构建了 TradingAgents，以确保灵活性与模块化。在实验中，我们使用 `o1-preview` 和 `gpt-4o` 分别作为深度思考与快速思考的 LLM。不过，在测试阶段我们建议您使用 `o4-mini` 和 `gpt-4.1-mini` 以节省成本，因为本框架会发起**大量** API 调用。

### Python 用法

要在您的代码中使用 TradingAgents，可以导入 `tradingagents` 模块并初始化一个 `TradingAgentsGraph()` 对象。`.propagate()` 函数将返回交易决策。您可以直接运行 `main.py`，以下也提供一个快速示例：

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

您还可以调整默认配置，自定义所选用的 LLM、辩论轮数等参数：

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> 对于 `online_tools`，我们建议在实验时开启，因为它们能够提供实时数据访问。智能体的离线工具则依赖于我们为回测而精心整理的 **Tauric TradingDB** 缓存数据集。我们目前正在进一步完善该数据集，并计划很快随后续项目一同发布，敬请期待！

您可以在 `tradingagents/default_config.py` 中查看完整的配置项列表。

## 参与贡献

我们热忱欢迎社区贡献！无论是修复 Bug、完善文档还是提出新功能建议，您的每一份力量都将帮助这个项目变得更好。如果您对该研究方向感兴趣，欢迎加入我们的开源金融 AI 研究社区 [Tauric Research](https://tauric.ai/)。

### 运行测试

安装好包依赖后，您可以通过以下命令运行单元测试：

```bash
pip install pytest
pytest
```

## 引用

如果 *TradingAgents* 对您有所帮助，请引用我们的研究工作 :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
