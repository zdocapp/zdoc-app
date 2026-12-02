# ADA：大语言模型的数学臂膀

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  如果它帮你省下了一个下午，欢迎 <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ 给 ADA 点个 Star</b></a> ·
  <a href="https://automated-data-analyst.streamlit.app/">浏览器在线试用</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">文档</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">0.8.0 更新内容</a>
  <br>
  <sub>切换语言：<a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA（Automated Data Analyst）是语言模型中专门负责数学计算的部分。将它指向
CSV 或 Excel 数据并用自然语言提问，它会使用 pandas、SciPy 和 statsmodels
计算答案，返回数值及其计算过程和依据的数据行，或在无法回答时说明拒绝原因。它还会核验关于数据的陈述数字：给出“已验证（verified）”，或给出“未验证（unverified）”连同原因以及能消除歧义的那个关键问题。

模型再也不用靠“心算”做算术了。这对 Claude 和 Codex 很有帮助，对开源模型帮助更大：通过
Ollama、llama.cpp、vLLM 或 LM Studio 运行的小型本地模型只需选择工具并读取答案即可。ADA
既是一个 Python 包，也是一个命令行工具，还是一套任何支持 Function Calling 的模型都能调用的工具定义。

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## 为语言模型装上数学臂膀

**与本地模型对话。** 在运行 [Ollama](https://ollama.com) 的情况下：

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

这个 1.4 GB 大小的模型在无 GPU 的四核 CPU 上运行，它负责选择工具；ADA
计算出每一个数字并展示计算过程。每次工具调用及其结果都会打印在回答上方。

**将 ADA 添加到支持 MCP 服务器的应用中**：LM Studio、Jan、Claude Desktop、Cursor、VS Code、Cline
等。将其写入对应的 `mcp.json`：

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

对于 Open WebUI，运行 `ada mcp --http`，并在 External Tools 中将
`http://127.0.0.1:8000/mcp` 添加为 MCP（Streamable HTTP）服务器。

**在你自己的代码中**，`ada.chat.chat(question, "penguins.csv", model=...)`
会运行完整循环，或者你可以将 `tools.definitions()` 提供给模型并通过 `tools.run` 执行其调用：

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

[将 ADA 用作语言模型的数学工具](docs/llm-tools.md) 介绍了各应用的配置方法、适用的本地模型、与
Anthropic API、LangChain 及 LangGraph 配合的循环写法，以及返回值结构。

## 核验数值

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` 表示该数值确实基于这些行、通过该计算、在所列假设下成立。`unverified`
并不代表结论为假：只有当原因为 `failed_check` 时，才表示数据给出了不同的数值。`--json`
会输出完整记录，Python 中的 `ada.check_claim(...)` 也是如此。有关原因、区间和单位的说明，请参阅
[核验陈述](docs/reference/claims.md)。

## 精确算术计算

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`、`ada.compute()` 以及 `ada_compute`
工具使用精确分数与整数计算表达式，写出每一步以及所合并的数值，并声明所依赖的运算约定（例如 -2^2 为 -4）。
存在两种歧义读法的表达式会被拒绝并给出两个值，非实数结果也会被拒绝。模型只需写出表达式并读取答案，而不必自己进位算数字。详见
[精确算术](docs/reference/compute.md)。

给定方程时，同一命令和工具还能求解：单字母未知数的线性方程与方程组、单未知数多项式方程，以及具有有限个解的多项式方程组；全程保留精确分数，排除会导致除以零的值，并在最后一步对每个解进行验算。`x^2 - 3x + 1 = 0`
会给出 (3 - sqrt(5))/2 和 (3 + sqrt(5))/2，`x*y = 6; x + y = 5` 会给出 x = 2, y = 3 或 x = 3, y = 2；没有精确形式的值会附带其所在区间。还可以针对公式中的某个字母求解：`solve h = v*t - g*t^2/2 for t`
会给出 t = (v ± sqrt(-2g*h + v^2))/g 以及所需条件（g ≠ 0 且根号下非负）。详见
[代数求解](docs/reference/algebra.md)。

`ada.check_arithmetic(text)` 会检查解题过程里的每一个等式，让模型可以用自己的话推理，同时在出错时获得具体哪一步有误及正确数值的提示。它既能读取纯文本，也能读取竞赛题解答中常见的 LaTeX（`\frac{14}{3}`、`\sqrt{27} = 3\sqrt{3}`、`\binom{6}{2}`）。在 GSM8K 和 GSM-Hard 上使用 13 个小型本地模型测试时，校验将 167 个错误答案修正为正确，仅将 5 个正确答案误改为错误。当数值较大时，由模型把问题写成方程交给 ADA 求解效果更好：llama3.2:3b 用这种方式在 300 道 GSM-Hard 题目中做对了 195 道，而单独作答仅做对 86 道（[基准测试](benchmarks/README.md)）。

## 计算答案或映射文件夹

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` 会询问分析要解决什么问题、每一行代表什么，以及 ADA 默认会做出的各项选择及其建议答案；`ada ask` 和 `ada claim`
会读取编辑后的文件。当答案依赖于某项选择（例如在计算平均值时排除 World 和地区汇总行）时，它会说明所作选择，并通过 `--decide`
切换另一项（[决策选项](docs/reference/decisions.md)）。针对文件夹的问题或陈述，会从匹配的文件中回答，或从 ADA 确信可关联的两个文件连接后回答。ADA 无法回答的问题会连同原因一并拒绝。详见
[向 ADA 提问](docs/reference/ask-ada.md) 与 [读取表格文件夹](docs/reference/folder.md)。

在给出答案前，ADA 会报告被排除的行及其原因；当多个行对应同一主体时只对每个主体计数一次；当分组结果反转汇总数值时给出提示；对计数表的计数字段求和；并在数据过少时给出原因而非硬算一个数字。

`ada analyze data.csv` 可对任意表格进行初步探索：数据中的问题、哪些分组存在差异、变量之间的相关性以及随时间的变化趋势，并附带每项结论的计算过程。

## 在 Claude Code 或 Codex 中使用

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

它也可以作为插件安装（[安装方法](plugins/automated-data-analyst/README.md)）。该
[Skill](ada/skills/ada/SKILL.md) 会引导助手将算术交给 ADA 完成，用 `ada claim` 核验它给出的每一个数字，并在存在歧义时向你提出 ADA 的问题，而不是擅自选定一种解释。

## 尚未支持的能力

需要连接三个文件的数值计算、部分自然语言表述（如用“horsepower”指代 `hp`、斜率、单条陈述中包含多个数字）以及某些被当作数字而非日期读取的年份列。这些情况会返回未验证或附带原因的拒绝。详见
[尚未覆盖的范围](docs/reference/claims.md#not-covered-yet)。

## 进展

在 20 个公开数据集上共设 73 个测试案例，每个期望值均分别使用 pandas、SciPy 和 statsmodels 独立计算；每个数据集有五分之一的案例为仅用于评分的留出集（holdout）（[详情](results/verification/README.md)）。

| | ADA 0.5.0 | 当前 |
|---|---|---|
| 开发案例 | 9/58 | 50/58 |
| 留出案例（Holdout） | 0/15 | 14/15 |
| 陈述核验误判 | | 0/35 |
| 真实陈述通过核验 | 0/25 | 23/25 |
| 虚假陈述被识别 | 0/7 | 6/7 |

每次改动还会在新一轮公开数据上评分：每轮选取 6 个来自统计局、城市数据门户和研究项目的数据集，并按报告中的写法编写陈述；具体得分见对应的 Pull Request。

这是一个个人项目。所有观点均仅代表我个人，不代表我的雇主。
## ADA Lab

研究工作流（基于 `study.yml` 生成论文表格、图表与方法草稿）、建模模式（`ada model`）以及浏览器应用位于
[ADA Lab](https://github.com/saineshnakra/ada-lab)：`pip install ada-lab`。安装后，也可以直接通过 `ada` 命令运行 `ada init`、`ada build`、`ada model` 和 `ada app`。

## 更多

[全部文档](docs/README.md) · [参与贡献](CONTRIBUTING.md) ·
[致谢](docs/credits.md) · [引用信息](CITATION.cff) · MIT [许可证](LICENSE)
