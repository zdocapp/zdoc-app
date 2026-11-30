<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness：自主金融深度研究框架

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="FinanceHarness 技术栈：编排、能力、工具、运行时与模型服务" width="100%">
  </a>
</p>

## 概览

**FinanceHarness 是一个自主金融深度研究框架。** 提出一个问题，FinanceHarness 便会规划路径、收集证据、运行分析并撰写附带引用的研究报告。

- **研究与计算。** 涵盖网页检索与阅读、公司与市场数据获取，以及基于所收集数据而非凭空猜测完成的估值与风险计算。
- **引用链式调用。** 一个工具的输出通过引用（`prev:<call_id>.<path>`）直接喂给下一个工具，因此价格序列无需重新输入即可直接计算相关性。
- **渐进式披露。** 仅核心循环常驻提示词中；其余工具待命于目录中按需加载，未调用前不占用任何上下文开销。
- **无需编写代码即可扩展。** 一个 `SKILL.md` 文件即可将现有工具编排成可复用的工作流。放入目录即可被自动发现。
- **有据可依。** 每一项数字都可追溯至其来源工具或原始信源。

## 快速开始

### 前置条件

FinanceHarness 需要 [`uv`](https://docs.astral.sh/uv/)：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 安装

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

在源码检出目录中，`uv sync` 可配置环境，`uv run python main.py ...`（或 `uv run fh ...`）无需安装即可运行同一 CLI。

### 配置主干模型（backbone）

主干模型以提供它们的服务商或运行时命名。默认为 `gemini`（仅需 API 密钥的云端主干模型）。请根据你所在机器配置合适的主干模型：

| 主干模型 | 提供模型 | 基础设施 | 所需配置 |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | 云端 | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | 云端 | `OPENAI_API_KEY` |
| `qwen` | Qwen（开放权重） | GPU 服务器 | 本地 vLLM 技术栈 |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

每次运行可通过 `--profile NAME` 选择主干模型，或通过 `FH_PROFILE` 以及 `providers.json`（见下文）设置默认值。

### 配置文件

默认配置已内置，无需额外创建任何文件。如需修改，可将对应文件放入 `~/.financeharness/`（或 `FH_CONFIG_DIR` 指定的目录）。已安装版本与源码检出目录的行为完全一致。每项配置按如下顺序读取，后者覆盖前者：内置默认值、配置文件、环境变量。

`providers.json` 用于设置默认主干模型并修改或新增配置档案：

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` 用于设置运行限制与页面读取参数，只需填写需要修改的键：

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`：发送给阅读器的单页字符数。`null`（默认值）会根据阅读器的上下文窗口自动调整（优先读取配置档案中的 `context_window`，否则使用 `recovery.context_window`）。
- `fetch.sec_user_agent`（或 `FH_SEC_USER_AGENT`）：发送给 sec.gov 的 User-Agent。SEC 要求自动化客户端提供名称与联系邮箱。

无法使用的 `runtime.json` 会被整体忽略；无效的配置档案会被跳过，若其覆盖了内置配置档案则保留内置版本。上述每种情况都会在 stderr 输出一条警告。`runtime.json` 的各配置节与默认值对应 [`financeharness/runtime/config.py`](financeharness/runtime/config.py) 中的模型定义。

### 运行

单次研究。带引用的报告输出到 stdout，进度信息输出到 stderr，因此 stdout 可直接用于管道传递：

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

参数选项：`--mode {auto|research|analytical}`、`--profile NAME`、`--reader NAME`、`--save PATH`、`--quiet`。当智能体生成回答时退出码为 `0`，否则为 `1`。

### 模式

模式是在固定工具注册表之上的提示词变体，因此切换模式绝不会中断执行轨迹。可通过 `--mode` 设置。

| 模式 | 侧重点 |
|---|---|
| `auto` | 完整工具集；由智能体自主决策 |
| `research` | 网页优先的深度研究 |
| `analytical` | 数据优先：以数据与估值工具为主，网页用于补充背景 |

`-p` 单次运行默认使用 `research` 模式。

## 工具

七个核心工具始终可见；其余工具位于目录中，通过 `load_tool` 按需加载。

| 分组 | 工具 |
|---|---|
| **网页研究** | `search`、`visit`、`compose_citations` |
| **核心** | `calc`、`update_plan`、`load_tool`、`load_skill` |
| **股票数据** | `data_equity_reference`、`data_equity_prices`、`data_equity_fundamentals`、`data_equity_ratios`、`data_equity_comps`、`data_equity_estimates` |
| **市场数据** | `data_market_rates`、`data_market_indices` |
| **期权数据** | `data_options_chain` |
| **估值计算** | `compute_valuation_dcf`、`compute_valuation_dcf_sensitivity`、`compute_valuation_wacc` |
| **风险分析** | `compute_risk_correlation`、`compute_risk_var`、`compute_risk_beta` |
| **期权定价** | `compute_options_black_scholes`、`compute_options_implied_vol` |

公司、市场与期权链数据通过 `yfinance` 获取；期权报价存在延迟且不包含希腊字母（Greeks），后者由期权工具负责计算。`data_equity_prices` 返回实际成交的 `close` 以及经分红调整的 `adj_close`。风险工具会接收其完整的 `bars` 数据，按日期对齐序列并读取 `adj_close`。

## 使用技能（skills）扩展

**技能（skill）** 是一个 `SKILL.md` 文件（YAML 前置元数据 + Markdown 正文），无需代码即可将现有工具编排成可复用的工作流。当技能契合当前任务时，模型会通过 `load_skill` 加载。内置技能包括：

| 技能 | 作用 |
|---|---|
| `ticker-snapshot` | 单只股票的快速结构化概览（基本信息、财务比率、价格/趋势）。 |
| `dcf-valuation` | 基于 DCF 的内在价值计算：基本面 → CAPM/WACC → 预测与折现。 |
| `relative-valuation` | 将同业可比公司的中位数倍数应用于目标公司以得出隐含估值区间。 |
| `consensus-check` | 结合网页信息交叉核验卖方观点（目标价、盈利预测、评级）。 |
| `equity-deep-dive` | 完整研究流程：定性分析 + 基本面 + DCF + 可比估值 + 市场一致预期。 |
| `options-pricing` | 结合期权链、无风险利率与已实现波动率计算 Black-Scholes 理论价、希腊字母和隐含波动率，并与市场对比。 |

技能发现按优先级递增顺序执行：内置 `financeharness/skills/` → 项目 `./skills/` → `FH_SKILLS_DIR`。项目技能会按名称覆盖内置技能，格式错误的技能会被跳过而不会导致致命错误。

## HTTP + SSE 服务（可选）

该软件包还提供用于远程客户端或编程调用的 HTTP+SSE 服务，与 CLI 完全独立：

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## 基准测试

**FinanceGym** 基准测试与排行榜维护在 [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness)。

## 引用

如果 *FinanceHarness* 对你有帮助，请引用我们的工作。

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
