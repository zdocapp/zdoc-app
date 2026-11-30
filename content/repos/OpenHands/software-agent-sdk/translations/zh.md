<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

OpenHands Software Agent SDK 提供 Python、TypeScript 和 REST API，用于**构建能够处理代码的智能体**。

你可以使用 OpenHands Software Agent SDK 来完成：
* 一次性任务，例如为你的仓库编写 README
* 日常维护任务，例如更新依赖项
* 涉及多个智能体的大型任务，例如代码重构与重写

更重要的是，智能体既可以将本地机器作为工作区，也可以借助 Agent Server 在临时工作区（例如 Docker 或 Kubernetes）中运行。

你甚至可以使用该 SDK 构建全新的开发者体验：它正是 [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) 和 [OpenHands Cloud](https://github.com/OpenHands/OpenHands) 背后的核心引擎。

你可以先查看一些 [示例](https://docs.openhands.dev/sdk/guides/hello-world) 或 [阅读文档](https://docs.openhands.dev/sdk) 了解更多信息。

## 快速开始

使用该 SDK 进行构建的示例如下：

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

有关安装说明和详细配置，请参阅 [入门指南](https://docs.openhands.dev/sdk/getting-started)。
如需从本仓库进行本地开发，请运行 `make build` 安装工作区依赖和 pre-commit 钩子。

## 仓库职责边界

本仓库拥有标准的 Python SDK 和 Agent Server 实现，以及兼容浏览器的 [TypeScript 客户端](clients/typescript/)。它负责智能体、工具、对话、工作区、事件、REST/WebSocket API 以及对该 API 的类型化客户端访问。[`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) 将 TypeScript 客户端用作 Agent Canvas，而 [`OpenHands/automation`](https://github.com/OpenHands/automation) 负责调度、Webhook、运行历史与任务分发。SDK/Agent Server 负责执行由 automation 分发的对话。

常规流程为：SDK/Agent Server → OpenAPI 契约 → `clients/typescript` → Agent Canvas。后端行为与接口属于 Python SDK 或 Agent Server 包；兼容浏览器的客户端访问属于 `clients/typescript`，UI 属于 Agent Canvas，自动化生命周期行为属于 `automation`。

## 文档

如需查看详细文档、教程与 API 参考，请访问：

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

文档内容包括：
- [入门指南](https://docs.openhands.dev/sdk/getting-started) - 安装与配置
- [架构与核心概念](https://docs.openhands.dev/sdk/arch/overview) - 智能体、工具、工作区等
- [指南](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World、自定义工具、MCP、技能等
- [Agent Server API 参考](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - 远程智能体服务器的 REST API 参考

## 示例

`examples/` 目录包含完整的使用示例：

- **独立 SDK** (`examples/01_standalone_sdk/`) - 基础智能体用法、自定义工具和核心工作流
- **远程 Agent Server** (`examples/02_remote_agent_server/`) - 客户端-服务器架构与 WebSocket 连接
- **GitHub 工作流** (`examples/03_github_workflows/`) - CI/CD 集成与自动化工作流
- **技能与插件** (`examples/05_skills_and_plugins/`) - AgentSkills、插件与市场示例

## 面向现代包管理工具的技能

如果通过 `AgentContext(load_public_skills=True)` 启用公开技能，默认的 `OpenHands/extensions` 市场中包含例如 `uv` 和 `deno` 技能。
智能体可以自动为使用 `uv.lock`、`deno.json`、`deno.jsonc` 或 `deno.lock` 等标记的仓库获取最新的包管理指南。

启用公开技能加载的最简示例请参阅 `examples/01_standalone_sdk/03_activate_skill.py`。

## 参与贡献

开发环境配置、测试与贡献指南请参阅 [DEVELOPMENT.md](DEVELOPMENT.md)。

## 社区

- [加入 Slack](https://openhands.dev/joinslack) - 与 OpenHands 社区交流
- [GitHub 仓库](https://github.com/OpenHands/software-agent-sdk) - 源码与议题
- [文档](https://docs.openhands.dev/sdk) - 完整文档

## 引用

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### 感谢我们的贡献者

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

<hr>

### 深受以下公司工程师的信赖

<div align="center">
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
  <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
  <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
  <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
  <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
  <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
  <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
  <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
  <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
  <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
  <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
</picture>
</div>
