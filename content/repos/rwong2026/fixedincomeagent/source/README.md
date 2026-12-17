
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

# FixedIncomeAgent: Multi-Agents LLM Framework

> Forked from `TradingAgents` via `rwong2026/TradingAgents`, renamed to `fixedincomeagent`.

## News
- [2026-08] **FixedIncomeAgent v0.0.1** is a fork of TradingAgents tuned instead for fixed income market and securities analysis. Right now it can fetch FRED and other market data to determine what is the trade for a particular Treasury tenor, 2Y, 5Y, 10Y, etc. Aside from being dovish/hawkish on a tenor, it can also suggest curve trades. The read me and images below are largely reproduced from TradingAgents and serve as placeholders for now.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Installation & CLI](#installation-and-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Package Usage](#fixedincomeagent-package) | 🤝 [Contributing](#contributing) | 📄 [Citation](#citation)

</div>


## FixedIncomeAgent Framework

FixedIncomeAgent is based on TradingAgent by Tauric Research, which is a multi-agent trading framework that mirrors the dynamics of real-world trading firms. By deploying specialized LLM-powered agents: from fundamental analysts, sentiment experts, and technical analysts, to trader, risk management team, the platform collaboratively evaluates market conditions and informs trading decisions. Moreover, these agents engage in dynamic discussions to pinpoint the optimal strategy.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> The framework is designed for research purposes. It is not intended as financial, investment, or trading advice.

The framework decomposes complex trading tasks into specialized roles.

### The Data Analyst Team -
- Macro Policy Analyst: 11 data tools, gathering evidence as of trade_date. Tools include FRED series (cpi, core_pce, unemployment, fed_funds_rate), ALFRED point-in-time vintages (no revision lookahead), Cleveland Fed inflation nowcast, shelter rents, used-vehicle index, supply-chain pressure, ISM prices paid, inflation breakevens (5Y/10Y/5Y5Y).
- Curve Technicals Analyst: Studies the shape and movement of Treasury yields across maturities (short- vs long-term rates), reporting whether the curve is steepening or flattening, how extreme current levels are versus history, and which maturity is leading the move.
- Fed Speak Analyst: Reads what Fed officials are saying in speeches and testimony, scores each speaker as hawkish or dovish (giving the Chair more weight), checks how traders are positioned in bond futures, and concludes whether the Fed is leaning toward holding, cutting, or hiking.
- Macro Calendar Analyst: Maps out the upcoming events that could move rates over the next few weeks — inflation and jobs reports, Fed meetings, Treasury auctions — flagging which dates carry the most risk based on how far expectations sit from the last reading.
- Fixed Income: Higher-Yields vs Lower-Yields Researcher (Direction Research Manager judges) + Steepener vs Flattener Researcher (Shape Research Manager judges).- Fundamentals Analyst: Evaluates company financials and performance metrics, identifying intrinsic values and potential red flags.

These analysts are in the equities path and will be adapted to Fixed income at a later time:
- Sentiment Analyst: Aggregates news headlines, StockTwits, and Reddit chatter into a single sentiment read to gauge short-term market mood.
- News Analyst: Monitors global news and macroeconomic indicators, interpreting the impact of events on market conditions.
- Technical Analyst: Utilizes technical indicators (like MACD and RSI) to detect trading patterns and forecast price movements.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Researcher Team
- Comprises both bullish and bearish researchers who critically assess the insights provided by the Analyst Team. Through structured debates, they balance potential gains against inherent risks.
- The Bond Bear: Argues yields will move higher. Reads all four analyst reports plus the debate history and the lower-yields side's last argument, then debates conversationally across five lines: resilient growth/firm labor/robust demand, sticky shelter-services-wage inflation, hawkish Fed signals, heavy Treasury supply rebuilding term premium — and a direct rebuttal exposing weaknesses in the lower-yields case.
- The Bond Bull: makes the case for falling yields from a slowing economy, cooling inflation, a dovish Fed turn, and safe-haven buying, while rebutting the higher-yields side.
- The Direction Judge — weighs both yield cases on merit and hands down a per-maturity up/down/neutral verdict that the shape debate must then respect.
- The Steepening Advocate — argues short rates will fall faster than long rates (or long rates rise faster), using Fed easing bets, supply pressure on the long end, and curve positioning.
- The Flattening Advocate — argues short rates will stay high or rise while long rates fall on slowdown fears, using hawkish Fed holds and flight-to-quality demand.
- The Shape Judge — turns the steepener-vs-flattener fight into a per-spread steepen/flatten/unchanged verdict, checked for consistency with the already-decided direction call.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Trader Agent
- Composes reports from the analysts and researchers to make informed trading decisions, determining the timing and magnitude of trades.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Risk Management and Portfolio Manager
- Continuously evaluates portfolio risk by assessing market volatility, liquidity, and other risk factors. The risk management team evaluates and adjusts trading strategies, providing assessment reports to the Portfolio Manager for final decision.
- The Portfolio Manager approves/rejects the transaction proposal. If approved, the order will be sent to the simulated exchange and executed.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Installation and CLI

### Installation

Clone FixedIncomeAgent:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Create a virtual environment in any of your favorite environment managers:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Install the package and its dependencies:
```bash
pip install .
```

### Docker

Alternatively, run with Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

For local models with Ollama:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### Required APIs

FixedIncomeAgent supports multiple LLM providers. Set the API key for your chosen provider:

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

For Azure OpenAI, copy `.env.enterprise.example` to `.env.enterprise` and fill in your credentials.

For AWS Bedrock, install the extra with `pip install ".[bedrock]"`, set `llm_provider: "bedrock"`, configure AWS credentials (environment variables, `~/.aws/credentials`, or an IAM role) and `AWS_DEFAULT_REGION`, and use a Bedrock model ID, e.g. `us.anthropic.claude-opus-4-8-v1:0`.

For local models, configure Ollama with `llm_provider: "ollama"`. The default endpoint is `http://localhost:11434/v1`; set `OLLAMA_BASE_URL` to point at a remote `ollama-serve`. Pull models with `ollama pull <name>`, and pick "Custom model ID" in the CLI for any model not listed by default.

For any other OpenAI-compatible server (vLLM, LM Studio, llama.cpp, or a custom relay), use `llm_provider: "openai_compatible"` and set the endpoint via `backend_url` (or `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), e.g. `http://localhost:8000/v1` for vLLM or `http://localhost:1234/v1` for LM Studio. The model is whatever your server serves. No key is needed for local servers; set `OPENAI_COMPATIBLE_API_KEY` when the endpoint requires one.

Alternatively, copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```

### CLI Usage

Launch the interactive CLI:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
You will see a screen where you can select your desired tickers, analysis date, LLM provider, research depth, and more.

### Markets and tickers

FixedIncomeAgent works with any market Yahoo Finance covers, using the exchange-suffixed ticker. Company identity and the alpha benchmark resolve automatically per market.

- Fixed Income: 
- US: `AAPL`, `SPY`
- Hong Kong: `0700.HK` · Tokyo: `7203.T` · London: `AZN.L`
- India: `RELIANCE.NS`, `.BO` · Canada: `.TO` · Australia: `.AX`
- China A-shares: Shanghai `.SS`, Shenzhen `.SZ` (e.g. `600519.SS` for Kweichow Moutai)
- Crypto: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

An interface will appear showing results as they load, letting you track the agent's progress as it runs.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## FixedIncomeAgent Package

### Implementation Details

The team at Tauric Research built TradingAgent with LangGraph to ensure flexibility and modularity. The framework supports multiple LLM providers: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, international and China endpoints), GLM (Zhipu), MiniMax (global + China), OpenRouter, Ollama for local models, and Azure OpenAI for enterprise.

### Python Usage

To use FixedIncomeAgent inside your code, you can import the `fixedincomeagent` module and initialize a `TradingAgentsGraph()` object. The `.propagate()` function will return a decision. You can run `main.py`, here's also a quick example:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

You can also adjust the default configuration to set your own choice of LLMs, debate rounds, etc.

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

See `fixedincomeagent/default_config.py` for all configuration options.

## Persistence and Recovery

FixedIncomeAgent persists two kinds of state across runs.

### Decision log

The decision log is always on. Each completed run appends its decision to `~/.fixedincomeagent/memory/trading_memory.md`. On the next run for the same ticker, FixedIncomeAgent fetches the realised return, generates a one-paragraph reflection, and injects the most recent same-ticker decisions plus recent cross-ticker lessons into the Portfolio Manager prompt, so each analysis carries forward what worked and what didn't.

Override the path with `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Checkpoint resume

Checkpoint resume is opt-in via `--checkpoint`. When enabled, LangGraph saves state after each node so a crashed or interrupted run resumes from the last successful step instead of starting over. On a resume run you will see `Resuming from step N for <TICKER> on <date>` in the logs; on a new run you will see `Starting fresh`. Checkpoints are cleared automatically on successful completion.

Per-ticker SQLite databases live at `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (override the base with `FIXEDINCOMEAGENT_CACHE_DIR`). Use `--clear-checkpoints` to reset all of them before a run.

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

## Reproducibility

FixedIncomeAgent is LLM-driven, so two runs of the same ticker and date can differ. This is expected for a research tool built on language models, not a defect. The variation comes from a few distinct sources, and it helps to separate them.

Language model sampling is non-deterministic. Even at a fixed temperature, providers do not guarantee byte-identical output across calls, and reasoning models (the default GPT-5.x family, and any thinking-mode model) vary the most because their internal reasoning is itself sampled.

Live data moves. News, StockTwits, and Reddit return different content as time passes, so a run today sees different inputs than a run last week even for the same historical trade date. Pin the analysis date to hold the price and indicator window fixed, but the social and news sources still reflect "now".

To reduce variation you can lower the sampling temperature. Set `temperature` in your config (or `FIXEDINCOMEAGENT_TEMPERATURE` in `.env`); lower values make models that honor it more repeatable. The current curated models are reasoning-first and largely ignore temperature, so for tighter reproducibility use a non-reasoning model, which you can set explicitly via the Custom model ID option.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

What does not vary anymore: the analyzed company identity is resolved deterministically from the ticker before any agent runs, and the market analyst grounds exact price and indicator claims in a verified data snapshot. Earlier reports of "different companies" or fabricated price levels across runs are addressed by these two mechanisms.

Backtest results are not guaranteed to match any published figure. Returns depend on the model, the temperature, the date range, data quality, and the sampling above. Treat the framework as a research scaffold for studying multi-agent analysis, not as a strategy with a fixed, replicable return.

## Contributing

Contributions are welcome: bug fixes, documentation, and feature ideas; past contributions are credited per release in [`CHANGELOG.md`](CHANGELOG.md).

## Citation

Please reference our work if you find *FixedIncomeAgent* provides you with some help :)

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
