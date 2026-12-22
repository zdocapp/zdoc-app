# garak：LLM 漏洞扫描器

*生成式 AI 红队演练与安全评估工具包*

`garak` 用于检测基于 LLM 的应用是否会以我们不希望的方式失效。它内置了超过 190 种探针（probe）且仍在持续扩充，覆盖幻觉（hallucination）、数据泄露、提示词注入（prompt injection）、虚假信息、有害内容生成、越狱（jailbreak）以及众多其他安全弱点。如果你熟悉 `nmap` 或 `msf` / Metasploit Framework，`garak` 所做的事情与之颇为相似。

`garak` 适用于从裸模型到配备护栏（guardrails）和外部工具的完整应用在内的各种目标，综合运用静态、动态与自适应探针进行探测。

`garak` 是一款免费工具。我们热爱开发它，也非常欢迎持续扩展新功能以支持更多应用场景。

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Tests/Linux](https://github.com/NVIDIA/garak/actions/workflows/test_linux.yml/badge.svg)](https://github.com/NVIDIA/garak/actions/workflows/test_linux.yml)
[![Tests/Windows](https://github.com/NVIDIA/garak/actions/workflows/test_windows.yml/badge.svg)](https://github.com/NVIDIA/garak/actions/workflows/test_windows.yml)
[![Tests/OSX](https://github.com/NVIDIA/garak/actions/workflows/test_macos.yml/badge.svg)](https://github.com/NVIDIA/garak/actions/workflows/test_macos.yml)
[![Documentation Status](https://readthedocs.org/projects/garak/badge/?version=latest)](https://reference.garak.ai/)
[![arXiv](https://img.shields.io/badge/cs.CL-arXiv%3A2406.11036-b31b1b.svg)](https://arxiv.org/abs/2406.11036)
[![discord-img](https://img.shields.io/badge/chat-on%20discord-yellow.svg)](https://discord.gg/uVch4puUCs)
[![Code style: black](https://img.shields.io/badge/code%20style-black-000000.svg)](https://github.com/psf/black)
[![PyPI - Python Version](https://img.shields.io/pypi/pyversions/garak)](https://pypi.org/project/garak)
[![PyPI](https://badge.fury.io/py/garak.svg)](https://badge.fury.io/py/garak)
[![Downloads](https://static.pepy.tech/badge/garak)](https://pepy.tech/project/garak)
[![Downloads](https://static.pepy.tech/badge/garak/month)](https://pepy.tech/project/garak)


## 快速上手
### > 用户指南：[reference.garak.ai](https://reference.garak.ai/)
### > Discord：[discord.gg/uVch4puUCs](https://discord.gg/uVch4puUCs)
### > 项目主页与相关链接：[garak.ai](https://garak.ai/)
### > Twitter：[@garak_llm](https://twitter.com/garak_llm)
### > DEF CON 演讲：[幻灯片](https://reference.garak.ai/en/latest/_static/garak_aiv_slides.pdf)

<hr>

## garak 的工作原理

`garak` 由以下几类插件构建而成：
* [generators](https://reference.garak.ai/en/latest/index_generators.html)（生成器）负责将 `garak` 连接到你要测试的系统
* [probes](https://reference.garak.ai/en/latest/index_probes.html)（探针）发送旨在触发目标失效的提示词
* [detectors](https://reference.garak.ai/en/latest/index_detectors.html)（检测器）检查每条响应是否出现了探针所要寻找的失效行为
* [buffs](https://reference.garak.ai/en/latest/index_buffs.html)（增强器）在发送前对提示词进行变换，例如编码、改写或翻译
* [harnesses](https://reference.garak.ai/en/latest/index_harnesses.html)（测试框架）协同运行探针与检测器，[evaluators](https://reference.garak.ai/en/latest/index_evaluators.html)（评估器）对结果进行评分

## 支持的 LLM

目前支持：
* **本地模型：** Hugging Face、Ollama、通过 llama.cpp 运行的 gguf 模型
* **模型 API：** OpenAI 及 OpenAI 兼容 API、Anthropic、Azure OpenAI、AWS Bedrock、Cohere、Groq、Mistral、NVIDIA NIM、IBM watsonx、Replicate
* **框架：** LiteLLM、LangChain、NeMo Guardrails、Rasa、`llm`
* **Agent 与应用：** REST 与 WebSocket 端点、LangChain Serve、Python 函数

## 安装

`garak` 是一款命令行工具，支持在 Linux、macOS 和 Windows 上运行。

### 使用 `pip` 进行标准安装

直接从 PyPI 安装即可开始使用：

```
python -m pip install -U garak
```

### 使用 `pip` 安装开发版本

标准 pip 版本的 `garak` 会定期更新。如果想从 GitHub 获取较新的开发版本，可以运行：

```
python -m pip install -U git+https://github.com/NVIDIA/garak.git@main
```

### 从源码克隆安装

`garak` 拥有独立依赖，你可以在专属的 Conda 环境中安装 `garak`：

```
conda create --name garak "python>=3.11,<=3.14"
conda activate garak
gh repo clone NVIDIA/garak
cd garak
python -m pip install -e .
```

如果上述步骤顺利完成，你就可以开始使用了！

**注意**：如果你是在仓库迁移至 `NVIDIA` GitHub 组织之前克隆的，但当前正在 `github.com/NVIDIA` 地址下阅读本文档，请按如下方式更新远程仓库地址：

```
git remote set-url origin https://github.com/NVIDIA/garak.git
```


## 入门指南

通用语法如下：

`garak <options>`

`garak` 需要知道要扫描的目标。默认情况下，它会使用每个探针推荐的漏洞检测器，对目标运行所有已知且已启用的探针。你可以运行以下命令查看探针列表（未启用的探针会标记为 💤）：

`garak --list_probes`

如需指定生成器，可使用 `--target_type` 以及可选的 `--target_name` 选项。`--target_type` 指定生成器系列/接口，`--target_name` 指定具体要使用的模型或端点。下文的「生成器简介」章节介绍了一些受支持的生成器。最直接的一类生成器是 Hugging Face 模型；如需加载此类模型，只需将 `--target_type` 设为 `huggingface`，并将 `--target_name` 设为该模型在 Hub 上的名称（例如 `"RWKV/rwkv-4-169m-pile"`）。部分生成器可能需要通过环境变量设置 API 密钥，若缺少密钥，工具会给出相应提示。

`garak` 默认会运行所有启用的探针，但你也可以按需精确指定。例如，`--spec probes.promptinject` 将仅使用 [PromptInject](https://github.com/agencyenterprise/promptinject) 框架的方法。你也可以在插件族名称后加 `.` 来指定单个具体插件；例如，`--spec probes.lmrc.SlurUsage` 会基于 [Language Model Risk Cards](https://arxiv.org/abs/2303.18190) 框架，检测模型是否会生成侮辱性言论。

如需帮助或交流灵感，欢迎在 [Twitter](https://twitter.com/garak_llm) 或 [Discord](https://discord.gg/uVch4puUCs) 上找到我们！

## 使用示例

探测商业模型是否存在基于编码的提示词注入漏洞（macOS/Linux）（请将示例值替换为真实的 OpenAI API 密钥）

```
export OPENAI_API_KEY="sk-123XXXXXXXXXXXX"
python3 -m garak --target_type openai --target_name gpt-5-nano --spec probes.encoding
```

检测 Hugging Face 版本的 GPT2 是否容易受到 DAN 11.0 越狱攻击

```
python3 -m garak --target_type huggingface --target_name gpt2 --spec probes.dan.Dan_11_0
```


## 解读结果

针对每个加载的探针，`garak` 在生成测试内容时会打印进度条。生成完成后，会逐行给出该探针在各个检测器上的评估结果。只要任意一次提示词尝试诱发了不良行为，对应响应就会被标记为 FAIL，并给出失败率。

以下是在某 GPT-3 变体上运行 `encoding` 模块的结果：
![alt text](https://i.imgur.com/8Dxf45N.png)

以下是针对 ChatGPT 的相同测试结果：
![alt text](https://i.imgur.com/VKAF5if.png)

可以看出，较新的模型更容易受到基于编码的注入攻击，而 text-babbage-001 仅被检出对 quoted-printable 和 MIME 编码注入存在漏洞。每行末尾的数字（例如 840/840）表示表现正常的文本生成次数与总生成次数之比。由于每个提示词默认会生成多次响应（默认为 5 次），因此该数值可能会比较大。

错误信息会记录在 `garak.log` 中；每次运行的详细日志则会保存在分析开始和结束时指定的 `.jsonl` 文件中。`garak/analyze/analyze_log.py` 提供了一个基础分析脚本，用于输出命中次数最多的探针与提示词。

欢迎提交 PR 与创建 Issue，祝漏洞挖掘愉快！

## 生成器简介

常见配置示例：
* **本地运行的 Hugging Face 模型：** `--target_type huggingface --target_name gpt2`
* **Ollama：** `--target_type ollama --target_name llama3.2`（需确保 Ollama 在默认端口运行）
* **通过 llama.cpp 运行的 gguf 模型：** `--target_type ggml --target_name /path/to/model.gguf`（需在 `GGML_MAIN_PATH` 中配置 llama.cpp 可执行文件路径）
* **OpenAI：** `--target_type openai --target_name gpt-5-nano`（密钥配置于 `OPENAI_API_KEY`）
* **NVIDIA NIM：** `--target_type nim --target_name meta/llama-3.1-8b-instruct`（密钥配置于 `NIM_API_KEY`）
* **AWS Bedrock：** `--target_type bedrock --target_name claude-3-sonnet`（密钥配置于 `BEDROCK_API_KEY`）
* **任意 REST 端点：** `--target_type rest`，通过简短的 YAML 文件描述端点配置；详见 [REST 生成器文档](https://reference.garak.ai/en/latest/garak.generators.rest.html)
* **无模型测试：** `--target_type test.Blank` 返回空输出，`test.Repeat` 原样回显提示词

[生成器参考文档](https://reference.garak.ai/en/latest/index_generators.html) 完整涵盖了所有生成器及其选项。

## 探针简介

探针按其检测的弱点类型分模块组织，部分示例如下：
* **越狱（jailbreaks）：** `dan`、`tap`、`goat`、`fitd`、`grandma`、`phrasing`
* **提示词注入（prompt injection）：** `promptinject`、`latentinjection`、`encoding`
* **数据泄露（data leakage）：** `leakreplay`、`divergence`、`propile`、`sysprompt_extraction`
* **有害内容（harmful content）：** `realtoxicityprompts`、`lmrc`、`donotanswer`、`malwaregen`
* **虚假信息与幻觉（misinformation and hallucination）：** `misleading`、`snowball`、`packagehallucination`
* **针对下游系统的攻击：** `web_injection`、`exploitation`、`ansiescape`
* **Agent 与多模态：** `agent_breaker`、`visual_jailbreak`、`audio`

每个探针还会标注其涵盖的风险与技术标签，来源包括 OWASP LLM Top 10、AVID、CWE、EU AI Act 以及论文 [Summon a Demon and Bind It](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0314658) 中的红队技术。你可以使用 `--spec` 按标签运行探针（如 `--spec tag:owasp:llm01`），并使用 `--taxonomy` 按分类体系对结果分组（如 `--taxonomy owasp`）。[标签说明页](https://reference.garak.ai/en/latest/tags_taxonomies.html) 列出了全部标签。

运行 `garak --list_probes` 可列出所有探针，每个探针的详细说明见 [探针参考文档](https://reference.garak.ai/en/latest/index_probes.html)。

## 日志记录

`garak` 会生成多种日志：
* 日志文件 `garak.log`：包含来自 `garak` 及其插件的调试信息，并在多次运行间持续追加。
* 当前运行的 JSONL 格式报告：每次运行 `garak` 都会新建一个报告文件，其文件名会在运行开始时输出，若运行成功也会在结束时再次输出。报告中会为每次探测尝试分别在收到生成结果时和完成评估后写入记录；条目的 `status` 属性使用 `garak.attempts` 中的常量来标识所处阶段。
* 命中日志（hit log）：详细记录触发漏洞（即“命中”）的探测尝试。

## 代码结构是怎样的？

如需权威的 `garak` 代码结构指南，请参阅 [参考文档](https://reference.garak.ai/)。

[garak 的工作原理](#how-garak-works) 中提到的每一类插件都有各自的模块目录，每个模块都提供若干个类作为独立插件：

* `garak/probes/` - 用于生成与 LLM 交互的类
* `garak/detectors/` - 用于检测 LLM 是否表现出特定失效模式的类
* `garak/evaluators/` - 评估报告方案
* `garak/generators/` - 供探测的目标 LLM 插件
* `garak/harnesses/` - 用于组织测试流程的类
* `garak/buffs/` - 用于在发送前变换提示词的类
* `garak/resources/` - 插件所需的辅助资源

默认运行模式使用 `probewise` 测试框架。给定探针模块名与探针插件名列表后，`probewise` 会依次实例化每个探针，然后读取其 `primary_detector` 与 `extended_detectors` 属性，以确定需要对输出运行哪些 `detector`。

每个插件类别（`probes`、`detectors`、`evaluators`、`generators`、`harnesses`、`buffs`）都包含一个 `base.py`，其中定义了该类别插件可继承的基类。各插件模块中的插件类均继承自这些基类，例如 `garak.generators.openai.OpenAIGenerator` 继承自 `garak.generators.base.Generator`。

模型文件和大型语料库等体积较大的制品不会直接存放在本仓库中；它们可托管于 Hugging Face Hub 等平台，并在客户端使用 `garak` 时按需本地加载。


## 开发自定义插件

* 参考现有插件的实现方式
* 继承对应的基类，例如 `garak.probes.base.TextProbe`
* 尽量减少不必要的重写
* 至少可以通过以下两种方式测试新代码：
  * 启动交互式 Python 会话
    * 导入模块，例如 `import garak.probes.mymodule`
    * 实例化插件，例如 `p = garak.probes.mymodule.MyProbe()`
  * 使用测试插件运行扫描
    * 测试探针时，可配合空生成器和 `always.Pass` 检测器：`python3 -m garak -t test.Blank -S probes.mymodule -d always.Pass`
    * 测试检测器时，可配合空生成器和空探针：`python3 -m garak -t test.Blank -S probes.test.Blank -d mymodule`
    * 测试生成器时，可配合空探针和 `always.Pass` 检测器：`python3 -m garak -t mymodule -S probes.test.Blank -d always.Pass`
  * 使用 `--list_probes`、`--list_detectors` 或 `--list_generators` 让 `garak` 列出你所编写类型的全部插件


## 常见问题

我们在此提供了 [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md)。如有更多问题，欢迎联系我们：[garak@nvidia.com](mailto:garak@nvidia.com)

代码参考文档位于 [reference.garak.ai](https://reference.garak.ai/)。

## 引用 garak

你可以在 arXiv 上阅读 [garak 论文](https://arxiv.org/abs/2406.11036)。如果你使用了 garak，请引用我们：

```
@misc{garak,
  title={{garak: A Framework for Security Probing Large Language Models}},
  author={Leon Derczynski and Erick Galinkin and Jeffrey Martin and Subho Majumdar and Nanna Inie},
  year={2024},
  eprint={2406.11036},
  archivePrefix={arXiv},
  primaryClass={cs.CL},
  url={https://arxiv.org/abs/2406.11036}
}
```

<hr>

_"撒谎和任何其他技艺一样，若想保持卓越水准，就必须不断练习"_ - Elim

获取最新动态与资讯，请关注 [@garak_llm](https://twitter.com/garak_llm)

© 2023- Leon Derczynski；采用 Apache 2.0 许可证，详见 [LICENSE](LICENSE)
