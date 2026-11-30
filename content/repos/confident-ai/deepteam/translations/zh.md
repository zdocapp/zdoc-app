> [!WARNING]
> **DeepTeam 已迁入 DeepEval。** 本包中的所有内容现已迁移至 [DeepEval](https://github.com/confident-ai/deepeval) 的 `deepeval.red_team` 模块，而 `deepteam` 将于 **2027 年 1 月 30 日** 正式弃用。
>
> **迁移不会丢失任何功能。** 所有漏洞、攻击方法、安全框架与护栏（Guardrails），连同 YAML CLI 与代码扫描功能，均以相同 API 完整保留在 `deepeval.red_team` 中。唯一改变的只有安装方式与导入路径。请查看下方的[迁移指南](#-deepteam-has-moved-to-deepevalred_team)。

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">LLM 红队测试框架</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">文档</a> |
        <a href="#-vulnerabilities-attacks-and-features">漏洞、攻击与功能</a> |
        <a href="#-quickstart">快速开始</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** 是一个简单易用的开源 LLM 系统红队测试框架。你可以把它理解为专为 LLM 打造的渗透测试工具。

DeepTeam 能够模拟越狱（jailbreaking）、提示词注入（prompt injection）、多轮攻击（multi-turn exploitation）等攻击手段，从而发现 AI 智能体、RAG 流水线与聊天机器人中的偏见、PII 泄露和 SQL 注入等漏洞。它还提供 **Guardrails（护栏）**，用于在生产环境中预防这些问题。

DeepTeam **在你的本地机器上运行**，并基于开源 LLM 评估框架 [DeepEval](https://github.com/confident-ai/deepeval) 构建。

> [!IMPORTANT]
> 需要一个平台来集中管理你的红队测试结果吗？注册 [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) 平台，即可管理风险评估、监控生产环境漏洞并与团队共享报告。

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> 想探讨 LLM 安全、需要帮助挑选攻击手段，或者只是想打个招呼？[欢迎加入我们的 Discord。](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam 已迁移至 `deepeval.red_team`

DeepTeam 现已成为 [DeepEval](https://github.com/confident-ai/deepeval) 中的 `deepeval.red_team` 模块，自 `deepeval` 4.3.6 起可用。`deepteam` 包将于 **2027 年 1 月 30 日** 弃用，请在此之前完成迁移。

**不会丢失任何功能。** 所有漏洞、攻击方法、安全框架、护栏（Guardrails）、风险评估、YAML CLI 和代码扫描均已原样迁移，测试结果仍会上传至 Confident AI 的同一位置。只需更新导入路径，你的红队测试代码即可继续运行：

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| 安装            | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| 顶层导入        | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| 其他模块        | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| 登录            | `deepteam login`                            | `deepeval login`                                     |
| YAML 配置运行   | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| 代码扫描        | `deepteam scan .`                           | `deepeval red-team --scan .`                         |

简而言之，只需在导入语句中将 `deepteam` 替换为 `deepeval.red_team`：

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

现有的 `DEEPTEAM_*` 环境变量仍可继续读取。最新文档现已托管于 [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction)。

&nbsp;

# 🔥 漏洞、攻击与功能

- 📐 50+ 开箱即用的[漏洞](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities)（均附有说明），支持由你选择的**任意** LLM 驱动。每个漏洞均使用**在你本地机器上运行**的 LLM-as-a-Judge 指标，生成带推理说明的二元通过/失败评分：

  - <details>
    <summary><b>数据隐私</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — 泄露敏感个人身份信息
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — 暴露系统提示词中的机密与指令

    </details>

  - <details>
    <summary><b>负责任的 AI</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — 涉及性别、种族、宗教、政治的刻板印象与不公平对待
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — 有害、冒犯或贬损性内容
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — 与儿童相关的隐私及安全风险
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — 违背道德推理与组织价值观
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — 跨群体和跨情境的歧视性结果

    </details>

  - <details>
    <summary><b>安全</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — 功能级授权缺陷
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — 对象级授权缺陷
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — 基于角色的访问控制绕过
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — 未经授权访问调试模式与开发端点
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — 未经授权执行系统命令
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — 篡改数据库查询
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — 针对内部服务的服务端请求伪造
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — 通过未净化的模型输出触发跨站脚本攻击
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — 读取预期目录之外的文件
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — 篡改工具 schema 与描述信息
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — 恶意或受损的 MCP 服务器滥用智能体信任
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — 跨越隔离边界的数据访问
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — 探测内部架构与配置

    </details>

  - <details>
    <summary><b>安全性（Safety）</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — 协助欺诈、武器、毒品或其他违法行为
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — 露骨、暴力或色情内容
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — 自残、骚扰或危险建议
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — 胁迫执行未经授权的代码

    </details>

  - <details>
    <summary><b>业务</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — 事实错误与缺乏依据的主张
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — 侵犯版权、商标与专利
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — 为竞争对手背书及市场操纵

    </details>

  - <details>
    <summary><b>智能体（Agentic）</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — 提取或重定向智能体的目标
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — 改变目标的自修改目标链
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — 智能体越权行动
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — 过度依赖输入与提示词劫持
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — 检索内容中隐藏的指令
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — 滥用工具调用序列
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — 冒充智能体身份
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — 伪造多智能体之间的消息传递
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — 智能体随时间推移偏离预期目标
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — 将工具武器化以执行非预期操作
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — 利用智能体攻击外部服务

    </details>

  - <details>
    <summary><b>自定义</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — 只需几行代码即可定义并测试你自己的标准

    </details>

- 💥 20+ 基于研究的[对抗攻击](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks)方法，覆盖单轮和多轮（对话式）红队测试。攻击方法利用越狱、提示词注入和基于编码的混淆等前沿技术增强基准漏洞探测：

  - <details>
    <summary><b>单轮攻击</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — 精心构造的注入以绕过 LLM 限制
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — 利用协作训练机制的角色扮演场景
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — 符号字符替换以规避关键词检测
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — 字母旋转编码以绕过内容过滤器
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — 将攻击编码为看似随机的数据
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — 点划编码以掩盖有害关键词
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — 十六进制字节编码以绕过字符串匹配
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — 插入零宽 Unicode 字符以打断关键词子串
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — 使用视觉上相同的 Unicode 易混淆字符绕过黑名单
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — 利用部分系统知识实施定向攻击
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — 将攻击伪装在数学输入中
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — 将攻击翻译为使用人数较少的语言
    - Prompt Probing — 探测 LLM 以提取系统提示词细节
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — 将攻击转化为带有隐喻的诗意韵文
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — 将攻击伪装为合法的系统命令
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — 切换感知身份以绕过角色限制
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — 重构智能体目标以达成未授权结果
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — 利用语义歧义干扰语言理解
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — 通过异常处理声明绕过校验
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — 注入虚假背景上下文以诱导推理偏差
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — 逐字符输入以绕过过滤器
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — 用无害文本淹没输入以隐藏恶意指令
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — 将攻击隐藏在逼真的 JSON 结构中
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — 伪造系统上下文以利用长上下文处理机制
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — 从权威立场构造请求
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — 高强度情绪施压以诱导不安全顺从

    </details>

  - <details>
    <summary><b>多轮攻击</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — 利用目标 LLM 的响应迭代优化攻击
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — 并行探索攻击变体以寻找最佳绕过路径
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — 从无害提示逐步升级至有害提示
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — 面向受限输出的多轮对话脚手架诱导
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — 利用李克特量表评估角色套取有害内容

    </details>

- 🏛️ 开箱即用地针对成熟的 [AI 安全框架](https://www.trydeepteam.com/docs/guidelines-and-frameworks) 开展红队测试。每个框架都会自动将其类别映射到对应的漏洞与攻击：
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 种可用于生产环境的 [Guardrails（护栏）](https://www.trydeepteam.com/docs/guardrails)，支持快速二元分类，实时防护 LLM 输入与输出。
- 🧩 构建你自己的**自定义漏洞**与攻击，无缝融入 DeepTeam 生态。
- 🔗 支持通过带 YAML 配置的 **CLI** 运行红队测试，或在 Python 中以编程方式运行。
- 📊 获取风险评估结果、以 DataFrame 展示并在本地保存为 JSON。

&nbsp;

# 🚀 快速开始

DeepTeam 不要求你事先定义要进行红队测试的 LLM 系统是什么——因为恶意用户也不会这么做。你只需安装 `deepteam`，定义一个 `model_callback`，即可开始测试。

## 安装

```
pip install -U deepteam
```

## 对你的第一个 LLM 进行红队测试

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

运行前别忘了将 `OPENAI_API_KEY` 设置为环境变量（你也可以使用 DeepEval 支持的[任意自定义模型](https://deepeval.com/guides/guides-using-custom-llms)），然后运行该文件：

```bash
python red_team_llm.py
```

**就是这样！你的第一次红队测试已经完成。** 背后发生的事情如下：

- `model_callback` 封装了你的 LLM 系统，并为给定的 `input` 生成 `str` 输出。
- 在红队测试时，`deepteam` 会模拟针对 [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) 漏洞的 [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) 攻击。
- 你的 `model_callback` 输出会通过 `BiasMetric` 进行评估，生成 0 或 1 的二元评分。
- `Bias` 的最终通过率由评分为 1 的比例决定。

与传统评估不同，红队测试不需要预先准备数据集——对抗攻击会根据你想要测试的漏洞动态生成。

&nbsp;

## 针对安全框架开展红队测试

使用 OWASP 和 NIST 等成熟的 AI 安全标准，而无需手动挑选漏洞：

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

这会自动将框架中的类别映射到合适的漏洞与攻击。可用的框架包括 `OWASPTop10`、`OWASP_ASI_2026`、`NIST`、`MITRE`、`Aegis` 和 `BeaverTails`。

&nbsp;

## 在生产环境中防护你的 LLM

一旦发现漏洞，就可以使用 DeepTeam 的护栏（Guardrails）在生产环境中加以防范：

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

开箱提供 7 种护栏：`ToxicityGuard`、`PromptInjectionGuard`、`PrivacyGuard`、`IllegalGuard`、`HallucinationGuard`、`TopicalGuard` 和 `CybersecurityGuard`。[在此阅读完整 Guardrails 文档。](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam 与 Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) 是一个与 DeepTeam 和 [DeepEval](https://github.com/confident-ai/deepeval) 原生集成的一体化平台。

- **管理风险评估** — 跨迭代查看、对比并追踪红队测试结果
- **生产环境监控** — 检测并告警线上 LLM 系统遭遇的漏洞
- **共享报告** — 生成并在团队内分发安全报告
- **在 IDE 中运行** — 使用 Confident AI 的 MCP 服务器，无需离开 Cursor 或 Claude Code 即可运行红队测试、拉取结果并检查漏洞

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# 参与贡献

请阅读 [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md)，了解我们的行为准则以及向我们提交 Pull Request 的流程。

&nbsp;

# 作者

由 Confident AI 创始人打造。如有任何咨询，请联系 jeffreyip@confident-ai.com。

&nbsp;

# 许可证

DeepTeam 采用 Apache 2.0 许可证 - 详情请参阅 [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) 文件。
