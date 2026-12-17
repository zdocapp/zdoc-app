<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent：多智能体 LLM 框架

> 从 `TradingAgents` 经 `rwong2026/TradingAgents` 分叉而来，更名为 `fixedincomeagent`。

## 新闻
- [2026-08] **FixedIncomeAgent v0.0.1** 是 TradingAgents 的一个分支，转而针对固定收益市场与证券分析进行调优。目前它可以获取 FRED 及其他市场数据，判断特定美国国债期限（2 年、5 年、10 年等）上该怎么交易。除了对某一期限给出鸽派/鹰派判断外，它还能建议收益率曲线交易。下方的 README 与图片大部分复制自 TradingAgents，目前仅作为占位内容。

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [安装与 CLI](#installation-and-cli) | 🎬 [演示](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [包用法](#fixedincomeagent-package) | 🤝 [参与贡献](#contributing) | 📄 [引用](#citation)

</div>


## FixedIncomeAgent 框架

FixedIncomeAgent 基于 Tauric Research 的 TradingAgent 构建，后者是一个模拟真实交易公司运作方式的多智能体交易框架。通过部署各司其职的 LLM 智能体——从基本面分析师、情绪专家、技术分析师，到交易员和风险管理团队——平台协同评估市场状况并为交易决策提供依据。此外，这些智能体还会展开动态讨论，以确定最优策略。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> 本框架仅供研究用途，不构成金融、投资或交易建议。

框架将复杂的交易任务拆解为多个专业角色。

### 数据分析团队 -
- 宏观政策分析师：配备 11 个数据工具，收集截至 trade_date 的证据。工具包括 FRED 系列（cpi、core_pce、unemployment、fed_funds_rate）、ALFRED 时点 vintage 数据（无修订前视偏差）、克利夫兰联储通胀即时预测、住房租金、二手车指数、供应链压力、ISM 支付价格指数、盈亏平衡通胀率（5Y/10Y/5Y5Y）。
- 曲线技术面分析师：研究各期限美国国债收益率（短端与长端利率）的形态与变动，报告曲线正在陡峭化还是平坦化、当前水平相对历史有多极端，以及哪个期限在引领这轮变动。
- 美联储言论分析师：阅读美联储官员在讲话与证词中的表态，为每位发言人打分判定鹰派或鸽派（主席权重更高），检查交易员在债券期货上的仓位，并得出美联储倾向于按兵不动、降息还是加息的结论。
- 宏观日历分析师：梳理未来几周可能影响利率的事件——通胀与就业报告、美联储会议、国债拍卖——并根据预期与上一次读数的偏离程度，标记风险最高的日期。
- 固定收益：更高收益率 vs 更低收益率研究员（由方向研究经理裁决）+ 陡峭化 vs 平坦化研究员（由形态研究经理裁决）。- 基本面分析师：评估公司财务与业绩指标，识别内在价值与潜在危险信号。

以下分析师目前处于股票路径中，稍后将适配到固定收益：
- 情绪分析师：将新闻标题、StockTwits 与 Reddit 讨论汇总为单一情绪读数，衡量短期市场情绪。
- 新闻分析师：监测全球新闻与宏观经济指标，解读事件对市场状况的影响。
- 技术分析师：利用技术指标（如 MACD 和 RSI）识别交易形态并预测价格走势。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 研究员团队
- 由看多与看空研究员组成，批判性地评估分析师团队提供的洞见。通过结构化辩论，在潜在收益与固有风险之间取得平衡。
- 债券空头：主张收益率将上行。阅读全部四份分析师报告、辩论历史以及低收益率一方的最新论点，然后沿五条主线展开对话式辩论：增长有韧性/就业坚挺/需求旺盛、住房-服务-工资通胀黏性、美联储鹰派信号、国债供给放量重建期限溢价——以及一条直接反驳，指出低收益率论证的弱点。
- 债券多头：从经济放缓、通胀降温、美联储转鸽与避险买盘出发，论证收益率将下行，同时反驳高收益率一方。
- 方向裁判——依据论证本身的质量权衡双方的收益率观点，对每个期限给出上行/下行/中性的裁决，随后的形态辩论必须遵循该裁决。
- 陡峭化倡导者——主张短端利率下行快于长端（或长端上行更快），论据包括美联储宽松押注、长端供给压力与曲线仓位。
- 平坦化倡导者——主张短端利率维持高位或上行，而长端利率因经济放缓担忧而下行，论据包括美联储鹰派按兵不动与避险资金流向优质资产。
- 形态裁判——将陡峭化与平坦化之争转化为每个利差的陡峭化/平坦化/不变裁决，并校验其与已裁定的方向判断是否一致。
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 交易员智能体
- 综合分析师与研究员的报告，做出有依据的交易决策，确定交易时机与规模。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 风险管理与投资组合经理
- 通过评估市场波动率、流动性及其他风险因素，持续评估组合风险。风险管理团队评估并调整交易策略，向投资组合经理提交评估报告以供最终决策。
- 投资组合经理批准或否决交易提案。若获批准，订单将发送至模拟交易所并执行。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 安装与 CLI

### 安装

克隆 FixedIncomeAgent：
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

在你惯用的环境管理器中创建虚拟环境：
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

安装包及其依赖：
```bash
pip install .
```

### Docker

也可以用 Docker 运行：
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

使用 Ollama 运行本地模型：
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### 所需 API

FixedIncomeAgent 支持多家 LLM 提供商。为你选择的提供商设置 API 密钥：

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

如需使用 Azure OpenAI，请将 `.env.enterprise.example` 复制为 `.env.enterprise` 并填入你的凭据。

如需使用 AWS Bedrock，请通过 `pip install ".[bedrock]"` 安装额外依赖，设置 `llm_provider: "bedrock"`，配置 AWS 凭据（环境变量、`~/.aws/credentials` 或 IAM 角色）与 `AWS_DEFAULT_REGION`，并使用 Bedrock 模型 ID，例如 `us.anthropic.claude-opus-4-8-v1:0`。

如需使用本地模型，请通过 `llm_provider: "ollama"` 配置 Ollama。默认端点为 `http://localhost:11434/v1`；可设置 `OLLAMA_BASE_URL` 指向远程 `ollama-serve`。用 `ollama pull <name>` 拉取模型；对于默认列表之外的模型，在 CLI 中选择“Custom model ID”。

如需使用其他 OpenAI 兼容服务（vLLM、LM Studio、llama.cpp 或自建中转），请设置 `llm_provider: "openai_compatible"`，并通过 `backend_url`（或 `FIXEDINCOMEAGENT_LLM_BACKEND_URL`）指定端点，例如 vLLM 用 `http://localhost:8000/v1`，LM Studio 用 `http://localhost:1234/v1`。模型取决于你的服务端所提供的模型。本地服务无需密钥；若端点要求密钥，请设置 `OPENAI_COMPATIBLE_API_KEY`。

也可以将 `.env.example` 复制为 `.env` 并填入密钥：
```bash
cp .env.example .env
```

### CLI 用法

启动交互式 CLI：
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
你会看到一个界面，可在其中选择目标代码、分析日期、LLM 提供商、研究深度等。

### 市场与代码

FixedIncomeAgent 支持 Yahoo Finance 覆盖的任何市场，使用带交易所后缀的代码。公司身份与 alpha 基准会按市场自动解析。

- 固定收益： 
- 美国：`AAPL`、`SPY`
- 中国香港：`0700.HK` · 东京：`7203.T` · 伦敦：`AZN.L`
- 印度：`RELIANCE.NS`、`.BO` · 加拿大：`.TO` · 澳大利亚：`.AX`
- 中国 A 股：上海 `.SS`、深圳 `.SZ`（如贵州茅台 `600519.SS`）
- 加密货币：`BTC-USD`、`ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

随后会出现一个界面，随加载进度展示结果，让你实时跟踪智能体的运行进展。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## FixedIncomeAgent 包

### 实现细节

Tauric Research 团队使用 LangGraph 构建了 TradingAgent，以确保灵活性与模块化。框架支持多家 LLM 提供商：OpenAI、Google、Anthropic、xAI、DeepSeek、Qwen（阿里云 DashScope，国际与中国端点）、GLM（智谱）、MiniMax（全球 + 中国）、OpenRouter、用于本地模型的 Ollama，以及面向企业的 Azure OpenAI。

### Python 用法

要在代码中使用 FixedIncomeAgent，可以导入 `fixedincomeagent` 模块并初始化一个 `TradingAgentsGraph()` 对象。`.propagate()` 函数会返回一个决策。你可以运行 `main.py`，这里也有一个快速示例：

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

你也可以调整默认配置，设置自己选择的 LLM、辩论轮数等。

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

全部配置选项见 `fixedincomeagent/default_config.py`。

## 持久化与恢复

FixedIncomeAgent 会跨运行持久化两类状态。

### 决策日志

决策日志始终开启。每次完成的运行都会将其决策追加到 `~/.fixedincomeagent/memory/trading_memory.md`。下次针对同一代码运行时，FixedIncomeAgent 会获取已实现收益，生成一段反思，并将最近的同代码决策与近期跨代码经验注入投资组合经理的提示词，让每次分析都延续此前的成败经验。

可通过 `FIXEDINCOMEAGENT_MEMORY_LOG_PATH` 覆盖该路径。

### 检查点续跑

检查点续跑通过 `--checkpoint` 选择性开启。开启后，LangGraph 会在每个节点后保存状态，崩溃或中断的运行可从最后一个成功步骤恢复，而不必从头开始。恢复运行时，日志中会出现 `Resuming from step N for <TICKER> on <date>`；全新运行则会显示 `Starting fresh`。成功完成后检查点会自动清除。

每个代码的 SQLite 数据库位于 `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db`（可通过 `FIXEDINCOMEAGENT_CACHE_DIR` 覆盖基础目录）。运行前可用 `--clear-checkpoints` 重置全部检查点。

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## 可复现性

FixedIncomeAgent 由 LLM 驱动，因此同一代码、同一日期的两次运行结果可能不同。对于构建在语言模型之上的研究工具而言，这是预期行为，而非缺陷。差异来自几个不同来源，把它们区分开来会有帮助。

语言模型采样是非确定性的。即使固定温度，提供商也不保证多次调用输出逐字节一致；推理模型（默认的 GPT-5.x 系列及任何思考模式模型）差异最大，因为其内部推理本身就是采样出来的。

实时数据在变化。新闻、StockTwits 与 Reddit 的内容随时间推移而不同，因此即便分析的是同一个历史交易日，今天的运行看到的输入也不同于上周。固定分析日期可以锁定价格与指标窗口，但社交与新闻来源反映的仍是“当下”。

要减少差异，可以降低采样温度。在配置中设置 `temperature`（或在 `.env` 中设置 `FIXEDINCOMEAGENT_TEMPERATURE`）；较低的值会让支持该参数的模型更可重复。当前精选的模型以推理为先，基本忽略温度参数，因此若要更严格的可复现性，请使用非推理模型，可通过 Custom model ID 选项显式设置。

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

不再变化的部分：被分析公司的身份会在任何智能体运行之前由代码确定性地解析；市场分析师的精确价格与指标论断均以经过校验的数据快照为依据。此前关于多次运行出现“不同公司”或虚构价格水平的报告，已由这两个机制解决。

回测结果不保证与任何已发表数字一致。收益取决于模型、温度、日期范围、数据质量以及上述采样因素。请将本框架视为研究多智能体分析的研究脚手架，而非具有固定、可复制收益的策略。

## 参与贡献

欢迎贡献：缺陷修复、文档与功能想法；过往贡献会在每个版本的 [`CHANGELOG.md`](CHANGELOG.md) 中致谢。

## 引用

如果 *FixedIncomeAgent* 对你有所帮助，请引用我们的工作 :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```