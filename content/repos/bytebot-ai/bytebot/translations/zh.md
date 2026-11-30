<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot：开源 AI 桌面 Agent

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**拥有自己专属电脑、为你完成任务的 AI**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 官网](https://bytebot.ai) • [📚 文档](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## 什么是桌面 Agent？

桌面 Agent 是拥有自己电脑的 AI。与仅限浏览器的 Agent 或传统 RPA 工具不同，Bytebot 自带一个完整的虚拟桌面，在其中它可以：

- 使用任何应用程序（浏览器、邮件客户端、办公软件、IDE）
- 通过自己的文件系统下载并整理文件
- 使用密码管理器登录网站和应用
- 阅读并处理文档、PDF 和电子表格
- 跨不同程序完成复杂的多步骤工作流

你可以把它看作一位拥有自己电脑的虚拟员工——能够像人类一样看到屏幕、移动鼠标、敲击键盘并完成任务。

## 为什么给 AI 配备专属电脑？

当 AI 能够访问完整的桌面环境时，便能解锁仅靠浏览器 Agent 或 API 集成无法实现的能力：

### 完整的任务自主性

给 Bytebot 下达类似“从我们的供应商门户下载所有发票并整理到一个文件夹中”的任务，它将会：

- 打开浏览器
- 导航到各个门户网站
- 处理身份验证（包括通过密码管理器完成 2FA）
- 将文件下载到本地文件系统
- 将文件整理到一个文件夹中

### 处理文档

直接将文件上传到 Bytebot 的桌面，它可以：

- 将整份 PDF 读入上下文
- 从复杂文档中提取数据
- 跨多个文件交叉核对信息
- 基于分析结果创建新文档
- 处理 API 无法访问的文件格式

### 使用真实应用程序

Bytebot 并不局限于 Web 界面。它可以：

- 使用文本编辑器、VS Code 或邮件客户端等桌面应用
- 运行脚本和命令行工具
- 根据需要安装新软件
- 针对特定工作流配置应用程序

## 快速开始

### 2 分钟部署

**方案 1：Railway（最简单）**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

只需点击并填入你的 AI 提供商 API Key 即可。

**方案 2：Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[完整部署指南 →](https://docs.bytebot.ai/quickstart)

## 工作原理

Bytebot 由四个集成组件构成：

1. **虚拟桌面**：预装了应用程序的完整 Ubuntu Linux 环境
2. **AI Agent**：理解你的任务并操控桌面来完成它们
3. **任务界面**：用于创建任务并实时观看 Bytebot 工作的 Web UI
4. **API**：用于以编程方式创建任务和控制桌面的 REST 端点

### 核心特性

- **自然语言任务**：只需描述你需要完成的事情
- **文件上传**：将文件拖放到任务中供 Bytebot 处理
- **实时桌面视图**：实时观看 Bytebot 工作
- **接管模式（Takeover Mode）**：在需要协助或配置时随时接管控制权
- **密码管理器支持**：安装 1Password、Bitwarden 等实现自动认证
- **持久化环境**：安装的程序会保留下来，供后续任务继续使用

## 示例任务

### 基础示例

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### 文档处理

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### 跨应用工作流

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## 编程控制

### 通过 API 创建任务

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### 直接桌面控制

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[完整 API 文档 →](https://docs.bytebot.ai/api-reference/introduction)

## 配置你的桌面 Agent

### 1. 部署 Bytebot

使用上述任一部署方式启动 Bytebot。

### 2. 配置桌面

使用 UI 中的 Desktop 标签页来：

- 安装你所需的其他程序
- 设置用于身份验证的密码管理器
- 按你的偏好配置应用程序
- 登录你希望 Bytebot 访问的网站

### 3. 开始下达任务

用自然语言创建任务，看着 Bytebot 使用配置好的桌面完成它们。

## 使用场景

### 业务流程自动化

- 发票处理与数据提取
- 多系统数据同步
- 从多个来源生成报告
- 跨平台合规性检查

### 开发与测试

- 自动化 UI 测试
- 跨浏览器兼容性检查
- 带截图的文档生成
- 代码部署验证

### 研究与分析

- 跨网站竞品分析
- 多来源数据采集
- 文档分析与摘要
- 市场调研汇编

## 架构

Bytebot 基于以下技术构建：

- **桌面**：搭载 XFCE、Firefox、VS Code 及其他工具的 Ubuntu 22.04
- **Agent**：协调 AI 与桌面操作的 NestJS 服务
- **UI**：用于任务管理的 Next.js 应用
- **AI 支持**：支持 Anthropic Claude、OpenAI GPT、Google Gemini
- **部署**：便于自托管的 Docker 容器

## 为什么选择自托管？

- **数据隐私**：所有数据均运行在你自己的基础设施上
- **完全控制**：按需自定义桌面环境
- **无限制**：使用你自己的 AI API Key，不受平台限制
- **灵活性**：安装任意软件，访问任意系统

## 高级特性

### 多 AI 提供商

通过我们的 [LiteLLM 集成](https://docs.bytebot.ai/deployment/litellm)使用任意 AI 提供商：

- Azure OpenAI
- AWS Bedrock
- 通过 Ollama 运行本地模型
- 100+ 其他提供商

### 企业级部署

使用 Helm 部署到 Kubernetes：

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[企业级部署指南 →](https://docs.bytebot.ai/deployment/helm)

## 社区与支持

- **Discord**：[加入我们的社区](https://discord.com/invite/d9ewZkWPTP)获取帮助与交流讨论
- **文档**：[docs.bytebot.ai](https://docs.bytebot.ai) 上的详尽指南
- **GitHub Issues**：报告 Bug 与提出功能请求

## 参与贡献

我们欢迎各种形式的贡献！无论是：

- 🐛 修复 Bug
- ✨ 新功能
- 📚 改进文档
- 🌐 翻译

请按以下步骤参与：

1. 先查看现有的 [issues](https://github.com/bytebot-ai/bytebot/issues)
2. 针对重大变更先提交 Issue 进行讨论
3. 提交附带清晰说明的 PR
4. 加入我们的 [Discord](https://discord.com/invite/d9ewZkWPTP) 讨论想法

## 许可证

Bytebot 基于 Apache 2.0 许可证开源。

---

<div align="center">

**给你的 AI 配备一台专属电脑。看看它能做些什么。**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>由 [Tantl Labs](https://tantl.com) 与开源社区共同打造</sub>

</div>
