> [!NOTE]
> **[Git worktree、运行限制与 OpenAI 网络安全访问检查](https://github.com/KeygraphHQ/shannon/discussions/541)：**直接扫描 worktree、为慢速模型端点调优扫描，并在扫描开始前发现 OpenAI 访问权限缺失的问题。

<div align="center">

<picture>
<source media="(prefers-color-scheme: dark)" srcset="./assets/github-banner-dark.png">
<source media="(prefers-color-scheme: light)" srcset="./assets/github-banner-light.png">
<img src="./assets/github-banner-light.png" alt="Shannon——由 Keygraph 打造的面向 Web 应用与 API 的 AI 渗透测试工具" width="100%">
</picture>

<a href="https://trendshift.io/repositories/15604" target="_blank"><picture><source media="(prefers-color-scheme: dark)" srcset="https://trendshift.io/api/badge/repositories/15604?theme=dark"><img src="https://trendshift.io/api/badge/repositories/15604" alt="KeygraphHQ%2Fshannon | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></picture></a>

### Shannon 是一款面向 Web 应用与 API 的自主 AI 渗透测试工具。

它分析你的源代码、识别攻击路径，并执行真实的漏洞利用，在漏洞进入生产环境之前加以证实。**无利用，不报告。**

**本仓库即 Shannon：完整的开源智能体，在你的命令行中本地运行。**

<p><strong>启动 Shannon</strong></p>

```bash
npx @keygraph/shannon@latest
```

<sub>交互式启动器将引导你完成配置与第一次渗透测试。</sub>

---

<a href="https://discord.gg/9ZqQPuhJB7"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/discord_button_dark.png"><source media="(prefers-color-scheme: light)" srcset="./assets/discord_button_light.png"><img src="./assets/discord_button_light.png" height="40" hspace="10" vspace="4" alt="加入 Discord"></picture></a> <a href="https://keygraph.io/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=shannon_oss_2026q4&amp;utm_content=readme_header_button"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/keygraph_button_dark.png"><source media="(prefers-color-scheme: light)" srcset="./assets/keygraph_button_light.png"><img src="./assets/keygraph_button_light.png" height="40" hspace="10" vspace="4" alt="访问 Keygraph.io"></picture></a>

---

</div>

> [!TIP]
> **AI 智能体与 LLM：**从 [llms.txt](llms.txt) 开始获取本仓库的简明导览，或使用 [llms-full.txt](llms-full.txt) 获取合并为单文件的 README 与文档。



## 目录

- [目录](#table-of-contents)
- [Shannon 是什么？](#what-is-shannon)
  - [Shannon 为何而生](#why-shannon-exists)
  - [为什么叫“Shannon”？](#why-shannon)
  - [并非替代人类渗透测试专家](#not-a-replacement-for-human-pentesters)
- [Shannon 实战](#shannon-in-action)
- [快速开始](#quick-start)
  - [前置条件](#prerequisites)
  - [运行 Shannon](#run-shannon)
- [核心能力](#key-capabilities)
- [CI/CD 集成](#cicd-integrations)
  - [GitHub Actions](#github-actions)
- [版本](#editions)
- [架构](#architecture)
- [文档](#documentation)
- [安全、适用范围与限制](#safety-scope-and-limitations)
- [许可证](#license)
- [致谢](#acknowledgements)
- [关于 Keygraph](#about-keygraph)
- [社区与支持](#community-and-support)
- [常见问题](#common-questions)
  - [我可以自托管 Shannon 吗？](#can-i-self-host-shannon)
  - [Shannon 支持自带密钥（BYOK）吗？](#does-shannon-support-bring-your-own-key-byok)
  - [Shannon 会输出 SARIF 吗？](#does-shannon-output-sarif)
  - [Shannon 支持哪些 AI 提供商？](#which-ai-providers-does-shannon-support)
  - [我可以在本地或自托管模型上运行 Shannon 吗？](#can-i-run-shannon-on-a-local-or-self-hosted-model)
  - [Shannon 是真的利用漏洞，还是只做扫描？](#does-shannon-actually-exploit-vulnerabilities-or-just-scan)



## Shannon 是什么？

Shannon 是由 [Keygraph](https://keygraph.io/?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_intro) 开发的自主 AI 渗透测试工具。它将源代码分析与实际漏洞利用相结合，对 Web 应用及其底层 API 执行安全测试。

Shannon 分析你的 Web 应用源代码以识别潜在攻击向量，然后使用浏览器自动化与命令行工具，对运行中的应用及其 API 执行真实的漏洞利用。只有具备可用概念验证（PoC）的漏洞才会进入最终报告。

Shannon 就是这个智能体。本仓库即 Shannon——你可以自行运行的开源渗透测试工具。同一个 Shannon 也驱动着 Keygraph 的商业版本 [Pro 与 Enterprise](https://keygraph.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_intro_pricing)。关于 Shannon 与 Pro、Enterprise 及 Community Program 的对比，参见[版本](#editions)。

<a id="why-shannon-exists"></a>
<details>
<summary><strong>Shannon 为何而生</strong></summary>

得益于 Claude Code 与 Cursor 这样的工具，你的团队在持续不断地交付代码。但你的渗透测试呢？一年才做一次。这造成了巨大的安全缺口：在其余 364 天里，你可能在不知不觉中把漏洞带进生产环境。

Shannon 通过提供按需的自动化渗透测试来弥合这一缺口，让每次构建或发布都能接受测试。

</details>

<a id="why-shannon"></a>
<details>
<summary><strong>为什么叫“Shannon”？</strong></summary>

它以信息论之父克劳德·香农（Claude Shannon）命名。渗透测试本质上是一个信息问题：每一次探测都在降低对系统状态的不确定性。最好的工具会最大化每个请求带来的信号，把这些信息碎片转化为一条利用路径。

另外，我们也希望你能直接说一句“Hey Claude, run Shannon”，就找出你那个 vibe-coded 应用里的所有安全缺陷。

</details>

<a id="not-a-replacement-for-human-pentesters"></a>
<details>
<summary><strong>并非替代人类渗透测试专家</strong></summary>

Shannon 的定位是与资深渗透测试专家和红队成员协作，而不是取代他们。优秀的渗透测试专家理解业务，能以无人预料的方式串联攻击，并具备多年经验积累的判断力，这是当前模型无法企及的。

Shannon 解决的是另一个问题：需要测试的软件远远多于安全团队有时间覆盖的范围。关键系统能得到专家的定期评估，而长尾的内部应用、API 与快速迭代的服务却几乎从不被测试。

Shannon 将渗透测试左移到软件开发生命周期（SDLC）中。用它按实际交付节奏对预发布（staging）环境与发布版本执行有漏洞利用支撑的测试，把专家的时间留给那些需要了解组织背景的风险。

</details>

## Shannon 实战

![Shannon 执行自主渗透测试](assets/shannon-demo.gif)

这些报告来自 Shannon OSS 对 Photoview 2.4.0 的扫描——它是 Doyensec 对比 Aikido 与 XBOW 时使用的应用之一。我们对同一应用版本运行了 Shannon，并独立评估了其结果。方法、局限、成本与结果详见 [Doyensec 研究](https://doyensec.com/resources/ComparingAIApplicationSecurityTestingPlatforms_Doyensec.pdf)与我们的 [Shannon 后续对比](docs/shannon-xbow-aikido-benchmark.md)。


| 模型             | 报告                                                                       | SARIF                                                            |
| ----------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| DeepSeek v4 Flash | [查看报告](benchmark/photoview-deepseek-v4-flash.pdf) | [SARIF](benchmark/photoview-deepseek-v4-flash.sarif) |
| Grok 4.6          | [查看报告](benchmark/photoview-grok-4-6.pdf)          | [SARIF](benchmark/photoview-grok-4-6.sarif)          |
| Claude Opus 5     | [查看报告](benchmark/photoview-opus-5.pdf)            | [SARIF](benchmark/photoview-opus-5.sarif)            |

## 快速开始



### 前置条件

- **Docker**：worker 容器必需。
- **Node.js 22+**：推荐的 `npx` 工作流必需。
- **AI 提供商凭据**：Shannon 可运行在 Anthropic、OpenAI、xAI、AWS Bedrock 以及 harness 目录中的[任何其他提供商](docs/ai-providers.md#any-other-provider)上——每个提供商都可以通过[自定义 base URL](docs/ai-providers.md#custom-base-url) 指向代理或 LLM 网关，目录未收录的模型也可以用[自定义模型配置](docs/ai-providers.md#custom-model-configuration)来描述。你自带密钥，Keygraph 从不代理你的模型流量。Shannon 不绑定提供商。建议的模型 ID 参见 [AI 提供商](docs/ai-providers.md#suggested-models)。
- **已在提供商处通过网络安全审查**：Anthropic 与 OpenAI 会对网络安全类工作负载施加实时安全防护，可能在扫描中途将其打断。首次运行前，请先完成其为合法安全测试人员提供的指引——参见 [AI 提供商](docs/ai-providers.md#cyber-safeguards-do-this-before-your-first-scan)与[网络安全验证公告](https://github.com/KeygraphHQ/shannon/discussions/483)。xAI 模型近期开始拒绝网络安全类工作负载，且 xAI 不提供验证计划，因此目前不支持使用 xAI 模型。



### 运行 Shannon

> [!WARNING]
> Shannon 会主动执行漏洞利用。只能对你拥有或已获得明确书面授权的应用与环境运行它。请勿对生产系统运行 Shannon。

```bash
# Configure credentials with the interactive wizard.
npx @keygraph/shannon@latest setup

# Run a pentest against a source-available target.
npx @keygraph/shannon@latest start \
  -u https://your-app.com \
  -r /path/to/your/repo
```

Shannon 会从 Docker Hub 拉取 worker 镜像，启动所需的本地基础设施，将目标仓库以只读方式挂载进临时 worker 容器，并把结果写入本地工作区。

源码构建、认证扫描、各提供商的专属配置与平台注意事项，参见[文档](#documentation)。

> [!TIP]
> **更想使用订阅而不是 API 额度？**
>
> - **OpenAI Codex：**最新版 Shannon 支持 ChatGPT Plus 与 Pro 订阅。按照 [OpenAI Codex 订阅配置指南](docs/ai-providers.md#openai-codex-chatgpt-pluspro-subscription)开始使用。
> - **xAI（Grok）：**xAI 模型近期开始拒绝网络安全类工作负载，因此目前不支持 xAI 订阅。详情参见 [xAI 订阅指南](docs/ai-providers.md#xai-grok-subscription)。
> - **Claude Code：**最新版 Shannon 支持 Claude Pro 与 Max 订阅，通过 `claude setup-token` OAuth 令牌或 Pi 登录接入。按照 [Claude Code 订阅配置指南](docs/ai-providers.md#claude-code-subscription)开始使用。



## 核心能力

- **无利用，不报告**：仅报告经可复现概念验证确认的漏洞，减少臆测式扫描器噪音。
- **高级代码分析**：先梳理架构、信任边界、接口、数据流与关键资产，再把可信的攻击路径交给实时渗透测试智能体。
- **自主执行**：一条命令即可完成侦察、分析、漏洞利用与报告。
- **实时终端体验**：简化扫描配置，展示智能体进度与结果，而不暴露编排日志。
- **认证测试**：通过配置支持凭据、登录流程、TOTP、邮箱认证、重点关注区域与测试规则（rules of engagement）。
- **聚焦 OWASP 的覆盖**：检测可被利用的注入、XSS、SSRF、认证失效与授权失效。
- **可恢复的工作区**：恢复中断的扫描，无需重复已完成的工作。
- **原生 CI/CD 集成**：通过官方 GitHub Action 或 GitLab CI/CD 组件运行，保留产物、发布发现项，并基于已证实的漏洞对发布设置门禁。
- **多格式报告**：生成证据丰富的 PDF 与 Markdown 报告，外加 JSON 与 SARIF 2.1.0。利用模式扫描默认启用 SARIF。
- **提供商无关与 BYOK**：支持 Anthropic、OpenAI、xAI、AWS Bedrock、兼容 API 与 LLM 网关，以及通过 Ollama、vLLM 或 LM Studio 提供的本地模型。
- **从设计上保障私密**：在你自己的基础设施中运行，结果存储在本地，模型请求直接发送到你选择的端点。使用本地端点可让数据始终留在你的环境内。



## CI/CD 集成

通过面向 [GitHub Actions](https://github.com/KeygraphHQ/shannon-action) 与 [GitLab CI/CD](https://gitlab.com/KeygraphHQ/shannon-ci) 的官方集成，Shannon 可以对已部署的预发布与开发环境持续运行测试。

两种集成都会：

- 分析已检出的源代码仓库，同时攻击运行中的目标；
- 将 PDF、Markdown 与 SARIF 报告保留为流水线产物；
- 保留扫描与智能体日志以便调试，包括未完成的运行；
- 支持 Pull Request、发布与定时渗透测试；
- 区分未完成的评估与已完成但无发现的扫描；以及
- 当 Shannon 利用的漏洞达到或超过配置的严重性阈值时，可选择让流水线失败。

代码分析假设不会导致流水线失败。严重性门禁只统计 `status: exploited` 的发现项。

### GitHub Actions

```yaml
name: Shannon Pentest

on:
  workflow_dispatch:

permissions:
  security-events: write

jobs:
  pentest:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Run Shannon
        uses: KeygraphHQ/shannon-action@v1
        with:
          url: https://staging.example.com
          api-key: ${{ secrets.SHANNON_AI_API_KEY }}
          fail-on-severity: high
          upload-sarif: true
```

该 Action 默认将 `repo` 设为已检出的 GitHub 工作区。它会上传一个包含安全评估报告与 SARIF 的产物，以及一个包含扫描与智能体日志的独立运行产物。启用 `upload-sarif` 后，受支持的发现项会发布到 GitHub code scanning。

要求：

- 私有仓库；
- 装有 Docker 与 Docker Compose v2 的运行器；
- 能够访问运行中的预发布或开发目标；以及
- 以 GitHub Actions secret 形式存储的模型提供商凭据。

参见 [Shannon GitHub Action 文档](https://github.com/KeygraphHQ/shannon-action)与 [GitHub Marketplace 页面](https://github.com/marketplace/actions/shannon-ai-pentester)。

## 版本

| 版本 | 说明 | 价格 |
| --- | --- | --- |
| **Shannon**（开源） | 本仓库。一个完整的自主渗透测试工具，由你自己在本地或 CI/CD 中运行，面向你持有源代码的应用。非常适合个人开发者与小型团队。 | 基于 AGPL-3.0 开源。你只需承担自己的模型成本。 |
| **Community Program** | 免费使用的 Keygraph Pro，面向美国 501(c)(3) 非营利组织，以及活跃开发者不超过 20 人的种子轮或 A 轮前初创公司。 | 符合条件期间云服务费为 $0。 |
| **Pro** | Keygraph 的云托管版本，由 Keygraph 托管维护，包含全部模块。 | 每位活跃开发者每月 $50。 |
| **Enterprise** | 包含 Pro 的全部能力，自托管于你自己的环境，或完全物理隔离部署。 | 定制报价。 |

最新价格与完整功能对照表见 [keygraph.io/pricing](https://keygraph.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_editions_pricing)。

**Pro**、**Enterprise** 与 **Community Program** 由增强版企业级 Shannon 引擎驱动，三者均额外提供：

- **黑盒渗透测试**：无需源代码，从外部对运行中的应用进行测试。
- **依赖（SCA）与密钥检查**：带可达性分析的 SCA，以及覆盖仓库历史的密钥扫描。
- **发现项管理**：跨扫描与扫描器，每个仓库的每个漏洞仅一条记录，附带状态历史、负责人、SLA 与仪表盘。
- **修复 Pull Request 与复测**：可审查的修复 Pull Request，每个修复都通过重新分析与漏洞利用回放验证，无需全量重扫。
- **Jira 与访问控制**：Jira 双向同步、SSO、RBAC 与审计日志。

没有源代码？使用 [Blackbox Pentester](https://keygraph.io/agentic-blackbox-pentester?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_editions_blackbox)。

[详细对比 Shannon、Pro 与 Enterprise →](docs/keygraph-platform.md)

## 架构

Shannon 将多阶段安全代码分析与实时侦察、漏洞利用相结合：

```mermaid
flowchart TD
    S["Source code"] --> EXISTING["Recon + vulnerability analysis"]
    S --> SAST["Agentic security code analysis"]

    EXISTING -- "Pentest candidates" --> REC["Finding reconciliation<br/>(merge + deduplicate)"]
    SAST -- "SAST candidates" --> REC

    REC -- "Reconciled exploitation queue" --> EXP["Exploitation agents"]
    APP["Running application"] --> EXP

    EXP -- "Exploit demonstrated" --> REPORT["Reporting<br/>PDF · Markdown · SARIF"]
    EXP -- "No exploit demonstrated" --> DROP["Discard"]

    REPORT --> CICD["CI/CD gate"]
```



逐阶段说明：

1. **侦察与漏洞分析**探索运行中的应用，将运行时行为关联回源代码，并在注入、XSS、SSRF、认证与授权方向运行专项智能体。
2. **Agentic 安全代码分析**梳理应用的架构、信任边界、暴露接口、依赖、数据流与高风险资产，然后针对它们展开定向调查。
3. **发现项归并**合并两路候选结果，去重重叠部分，并把剩余项编入利用队列。
4. **漏洞利用智能体**对运行中的应用尝试真实的概念验证攻击。
5. **验证**丢弃所有 Shannon 无法证实的候选项。
6. **报告生成**产出附带证据的 PDF 与 Markdown 报告，以及供下游系统使用的结构化 JSON 与 SARIF。

只有经实时验证的漏洞才会成为 Shannon 渗透测试发现项，或计入 CI/CD 严重性门禁。

每次扫描都在临时 Docker 容器中运行，配有隔离的工作区，编排按每次调用独立进行。

## 文档

以下指南提供操作细节：


| 指南                                                     | 用途                                                                                                                                                                |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [源码构建与 CLI 命令](docs/development.md)      | 克隆、构建、常用命令、输出路径与本地开发。                                                                                                  |
| [配置](docs/configuration.md)                    | 认证测试、登录流程、测试规则与报告过滤。                                                                                              |
| [AI 提供商](docs/ai-providers.md)                      | 选择模型、受支持的提供商（Anthropic、OpenAI、xAI、AWS Bedrock 及任何其他 Pi 支持的提供商）与自定义 LLM 网关。                             |
| [平台与网络](docs/platforms.md)             | Windows/WSL2、Linux、macOS、Docker 网络、本地应用与自定义主机名。                                                                                          |
| [工作区与恢复](docs/workspaces.md)             | 工作区命名、恢复中断的扫描与工作区存储。                                                                                                     |
| [安全与限制](docs/safety.md)                  | 授权使用要求、非生产环境指引、状态变更影响、成本与模型注意事项。                                                                          |
| [覆盖范围与路线图](docs/coverage-roadmap.md)          | 当前漏洞覆盖范围与计划中的工作。                                                                                                                          |
| [Pro 与 Enterprise](docs/keygraph-platform.md)           | Shannon 与 Pro、Enterprise 及 Community Program 的对比：黑盒渗透测试、SCA 与密钥、发现项管理、修复 Pull Request、复测、Jira 与部署。 |




## 安全、适用范围与限制

Shannon 不是被动扫描器。它的漏洞利用智能体可能创建用户、提交表单、变更应用状态、触发外发请求，或以其他方式影响目标系统。请使用沙箱、预发布或本地开发环境，并使用可丢弃的数据。

你有责任合法、合乎道德地使用 Shannon。不要将 Shannon 指向你不拥有或未获明确授权测试的系统、仓库或应用。

重要限制：

- Shannon 面向日常开发与 CI/CD 中快速、有代码信息支撑的渗透测试进行了调优。详尽的 Agentic SAST、更广的扫描器覆盖、集中式治理与全生命周期漏洞管理由 Pro、Enterprise 与 Community Program 提供。
- 发现项仍需人工复核。LLM 生成的报告可能包含依据薄弱或错误的细节。
- Anthropic、OpenAI、xAI 与 AWS Bedrock 是内置提供商，harness 目录中的任何其他提供商同样可用——每个都可以通过自定义 base URL 指向代理或 LLM 网关。模型能力各不相同，无法可靠遵循 Shannon 指令或工具调用约束的模型会产出较弱的结果。
- 一次完整运行大约需要 1 到 1.5 小时，并可能因模型定价与应用复杂度产生 LLM API 成本。
- 不要扫描不可信或含对抗性内容的代码库。读取源代码的 AI 工具可能暴露于提示词注入风险。

在新环境中运行 Shannon 之前，请阅读完整的[安全与限制](docs/safety.md)指南。

## 许可证

Shannon 基于 [GNU Affero General Public License v3.0](LICENSE) 许可发布。

对于需要不同许可条款、商业支持、私有再分发、托管服务用途或更广泛部署选项的组织，可获得商业与企业许可，包括 Keygraph Pro 与 Enterprise。

商业许可请联系 [shannon@keygraph.io](mailto:shannon@keygraph.io)。

## 致谢

感谢 [Pi](https://github.com/earendil-works/pi)、[Playwright CLI](https://github.com/microsoft/playwright-cli)
与 [Mantis](https://github.com/google/mantis)。

许可与署名详情见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

## 关于 Keygraph

**Keygraph** 是 Shannon 背后的公司，同时打造 **Keygraph Pro** 与 **Keygraph Enterprise**——这两个商业版本覆盖完整的 AppSec 生命周期，并以增强版 Shannon 作为其渗透测试引擎。

## 社区与支持

**社区答疑时间**提供针对缺陷、部署与配置问题的实操帮助。

- 美国/欧洲：周四 10:00 AM PT
- 亚洲：周四 2:00 PM IST
- [预约时段](https://cal.com/george-flores-keygraph/shannon-community-office-hours)

[加入 Discord](https://discord.gg/cmctpMBXwE) 提问、分享反馈，并与其他 Shannon 用户交流。

目前 Keygraph 不接受外部代码贡献。欢迎通过 Issue 提交缺陷报告与功能请求：

- [报告缺陷](https://github.com/KeygraphHQ/shannon/issues)
- [建议功能](https://github.com/KeygraphHQ/shannon/discussions)

保持关注：

- [Keygraph 官网](https://keygraph.io/?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_community_website)
- [Twitter/X：@KeygraphHQ](https://twitter.com/KeygraphHQ)
- [LinkedIn：Keygraph](https://linkedin.com/company/keygraph)



## 常见问题



### 我可以自托管 Shannon 吗？

可以。Shannon 在你的基础设施内以临时 worker 容器运行。它以只读方式挂载仓库，并把结果写入本地工作区。

Keygraph 从不接收你的源代码，也从不代理你的模型流量。你的模型请求直接发往你配置的提供商或端点，并随请求携带源代码与应用上下文。把 Shannon 指向本地托管的端点，这些流量也会留在你的环境内。

### Shannon 支持自带密钥（BYOK）吗？

支持，始终如此。在所有部署形态（开源与商业版）中，都由你提供 Shannon 执行渗透测试所用的 LLM 凭据。Shannon 将模型请求直接发往你配置的提供商或端点，Keygraph 从不代理。在自托管的 Enterprise 部署中，模型请求从不经过 Keygraph 的基础设施：它们离开你的环境只是为了到达你配置的端点。而在由 Keygraph 托管的 Keygraph Pro 中，模型请求会经由 Keygraph 的 LLM 网关路由。

### Shannon 会输出 SARIF 吗？

会。Shannon 在输出结构化 JSON 的同时，输出 SARIF 2.1.0——OASIS 的静态分析结果标准格式。任何 SARIF 消费端都能读取它：代码扫描服务、漏洞管理平台、安全仪表盘与 CI/CD 流水线。利用模式扫描默认写入 SARIF；在配置文件中将 `report.sarif` 设为 `"false"` 即可关闭。

### Shannon 支持哪些 AI 提供商？

Anthropic、OpenAI、xAI 与 AWS Bedrock 为内置提供商，直接按提供商 ID 配置。除此之外，Shannon 可运行在 Pi harness 目录中的任何提供商上，同样以 `<provider>:<model-id>` 方式命名。任何提供商都可以通过自定义 base URL 指向代理或 LLM 网关，这只覆盖端点，保留该提供商的 API 方言。目录未收录的模型——例如路由服务或网关以自有 ID 提供的模型，或自托管模型——在[自定义模型配置](docs/ai-providers.md#custom-model-configuration)文件中描述，并通过 `--models-config` 传入。Shannon 在整个渗透测试过程中使用统一的模型设置。

### 我可以在本地或自托管模型上运行 Shannon 吗？

Shannon 支持通过 Ollama、vLLM 或 LM Studio 提供的本地模型（它们暴露 OpenAI 兼容端点），也支持 OpenRouter 等路由服务与 LiteLLM 等 LLM 网关。harness 目录未收录的模型（大多数自托管模型都是如此）在[自定义模型配置](docs/ai-providers.md#custom-model-configuration)文件中描述并通过 `--models-config` 传入；路由服务与网关也可以通过自定义 base URL 接入。模型能力各不相同，无法可靠遵循 Shannon 指令或工具调用约束的模型，其渗透测试效果会弱于前沿模型，因此只有在你了解所选模型的行为时才建议走这条路线。参见[本地与自托管模型](docs/ai-providers.md#local-and-self-hosted-models)。

### Shannon 是真的利用漏洞，还是只做扫描？

Shannon 执行真实的漏洞利用。只有产出可用的概念验证时它才会报告发现项，并丢弃无法证实的假设。它是渗透测试工具，不是被动扫描器。

**由 [Keygraph](https://keygraph.io/?utm_source=github&utm_medium=referral&utm_campaign=shannon_oss_2026q4&utm_content=readme_footer) 打造**