<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye：多智能体大语言模型金融交易框架


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## 最新动态
- [2026-03] **Bullseye v0.2.3** 发布，新增多语言支持、GPT-5.4 系列模型、统一模型目录、回测日期保真与代理支持。
- [2026-03] **Bullseye v0.2.2** 发布，覆盖 GPT-5.4 / Gemini 3.1 / Claude 4.6 模型，新增五级评级体系、OpenAI Responses API、Anthropic 思考强度控制以及跨平台稳定性提升。
- [2026-02] **Bullseye v0.2.0** 发布，支持多 LLM 提供商（GPT-5.x、Gemini 3.x、Claude 4.x、Grok 4.x）并优化系统架构。
- [2026-01] **Trading-R1** 终端预计即将上线。


> 🎉 **Bullseye** 正式发布！我们收到了大量关于该项目的研究咨询，衷心感谢社区的热情支持。
>
> 因此我们决定将框架完全开源。期待与大家一起打造有影响力的项目！

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [安装与 CLI](#installation-and-cli) | 📦 [Python 包用法](#bullseye-package) | 🤝 [参与贡献](#contributing) | 📄 [引用](#citation)

</div>

## Bullseye 框架

Bullseye 是一个多智能体交易框架，模拟真实交易公司的运作机制。通过部署基于 LLM 的专业化智能体——从基本面分析师、情绪专家、技术分析师到交易员与风险管理团队——平台协作评估市场状况并辅助交易决策。此外，这些智能体还会展开动态讨论，以确定最优策略。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## 核心特性

- **多智能体架构**：专业化 LLM 智能体（基本面、情绪、新闻、技术分析师）像真实交易公司一样协同工作
- **多空辩论机制**：看涨与看跌研究员在做出任何交易决策前进行结构化对抗辩论
- **多 LLM 提供商支持**：支持接入 OpenAI、Anthropic、Google Gemini、xAI Grok、DeepSeek、Qwen、GLM、OpenRouter 或本地 Ollama 模型，仅需一行配置即可切换
- **双速 LLM 路由**：为复杂推理任务分配强大的 `deep_think_llm`，为快速任务分配轻量的 `quick_think_llm`，兼顾质量与成本
- **灵活的数据源**：按数据类别（基本面、新闻、技术指标）在 `yfinance` 与 Alpha Vantage 之间自由切换，无需修改代码
- **回测引擎**：通过 Backtrader 集成，以精确的日期保真度在历史市场数据上重放交易决策
- **交互式 CLI 与 TUI**：丰富的终端界面支持交互式选择股票代码、日期、LLM 提供商与研究深度
- **风险管理层**：专职风险团队在投资组合经理做出最终交易批准前评估波动率与流动性
- **Docker 与 Ollama 支持**：支持全容器化运行，并提供专用 Ollama 配置以实现完全本地化、离线运行
- **企业级提供商支持**：通过 `.env.enterprise` 配置支持 Azure OpenAI 与 AWS Bedrock
- **研究级且可引用**：基于经过同行评审的 arXiv 论文（2412.20138），代码完全开源

> Bullseye 框架专为研究目的而设计。交易表现可能受多种因素影响，包括所选基础语言模型、模型温度、交易周期、数据质量及其他非确定性因素。[本项目不构成任何财务、投资或交易建议。](https://cookie-may.ai/disclaimer/)

我们的框架将复杂的交易任务拆解为专业化分工角色，从而使系统在市场分析与决策方面具备稳健且可扩展的能力。

### 分析师团队
- 基本面分析师：评估公司财务状况与业绩指标，识别内在价值及潜在风险信号。
- 情绪分析师：利用情绪评分算法分析社交媒体与公众舆论，衡量短期市场情绪。
- 新闻分析师：追踪全球新闻与宏观经济指标，解读事件对市场状况的影响。
- 技术分析师：运用技术指标（如 MACD 和 RSI）识别交易形态并预测价格走势。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 研究员团队
- 由看涨与看跌研究员组成，对分析师团队提供的洞察进行审慎评估。通过结构化辩论，在潜在收益与固有风险之间取得平衡。

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 交易员智能体
- 综合分析师与研究员的报告，做出有依据的交易决策。根据全面的市场洞察确定交易时机与仓位规模。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 风险管理与投资组合经理
- 通过评估市场波动率、流动性及其他风险因素持续监控组合风险。风险管理团队评估并调整交易策略，向投资组合经理提交评估报告以做出最终决策。
- 投资组合经理批准或拒绝交易提案。若获批准，订单将发送至模拟交易所并执行。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 安装与 CLI

### 安装

克隆 Bullseye：
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

使用您偏好的环境管理器创建虚拟环境：
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

安装软件包及其依赖：
```bash
pip install .
```

### Docker

也可以使用 Docker 运行：
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

使用 Ollama 运行本地模型：
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### 所需 API

Bullseye 支持多个 LLM 提供商。请为您选择的提供商设置 API 密钥：

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

对于企业级提供商（如 Azure OpenAI、AWS Bedrock），请将 `.env.enterprise.example` 复制为 `.env.enterprise` 并填写凭证。

对于本地模型，请在配置中使用 `llm_provider: "ollama"` 配置 Ollama。

或者，将 `.env.example` 复制为 `.env` 并填写您的密钥：
```bash
cp .env.example .env
```

### CLI 用法

启动交互式 CLI：
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
界面将引导您选择目标股票代码、分析日期、LLM 提供商、研究深度等参数。

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

随后界面会随结果加载实时展示内容，让您全程追踪智能体的运行进度。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Bullseye Python 包

### 实现细节

我们基于 LangGraph 构建 Bullseye，以确保系统的灵活性与模块化。该框架支持多个 LLM 提供商：OpenAI、Google、Anthropic、xAI、OpenRouter 以及 Ollama。

### Python 用法

要在代码中使用 Bullseye，可以导入 `bullseye` 模块并初始化 `BullseyeGraph()` 对象。`.propagate()` 方法将返回交易决策。您可以直接运行 `main.py`，下面是一个简短示例：

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

您还可以调整默认配置，自定义所选 LLM、辩论轮数等：

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

所有配置选项请参见 `bullseye/default_config.py`。

## 参与贡献

欢迎社区贡献！无论是修复 Bug、完善文档还是提出新功能建议，您的参与都将让项目变得更好。如果您对这一研究方向感兴趣，欢迎加入我们的开源金融 AI 研究社区 [cookie-may](https://cookie-may.ai/)。

## 引用

如果 *Bullseye* 对您有所帮助，请引用我们的工作 :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
