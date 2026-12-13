<a href="https://zerodha.tech"><img src="https://zerodha.tech/static/images/github-badge.svg" align="right" alt="Zerodha Tech Badge" /></a>

<br>
<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="https://s3.ap-south-1.amazonaws.com/libredesk.io/libredesk_white.png?v=2">
  <source
    media="(prefers-color-scheme: light)"
    srcset="https://s3.ap-south-1.amazonaws.com/libredesk.io/libredesk_black.png?v=3">
  <img
    alt="LibreDesk"
    src="https://s3.ap-south-1.amazonaws.com/libredesk.io/libredesk_white.png?v=4"
    width="250">
</picture>

<br> 开源、可自托管的客户支持软件，统一管理电子邮件、实时聊天与 WhatsApp，以单个二进制文件分发。

![image](https://libredesk.io/hero-dark.png?v=1)


访问 [libredesk.io](https://libredesk.io) 了解更多信息，或体验[**在线演示**](https://demo.libredesk.io/)。

## 核心功能

### 收件箱与渠道

- **共享收件箱：** 在同一界面集中处理电子邮件、实时聊天与 WhatsApp 会话。
- **实时聊天：** 为你的网站轻松嵌入实时客服聊天组件。
- **WhatsApp：** 通过 Meta Cloud API 接入 WhatsApp 号码。
- **收件箱整理：** 支持团队分组、标签、自定义状态、自定义属性、稍后提醒（Snoozing）与全文搜索。

### 帮助中心与 AI

- **帮助中心：** 发布可检索的多语言知识库。
- **AI 助手：** 基于知识库自动解答实时聊天问题，必要时平滑转接人工客服。
- **客服副驾驶（Agent copilot）：** 无需离开收件箱即可起草回复、总结会话并快速查找答案。

### 工作流与报表

- **自动化规则：** 按自定义规则自动为会话打标签、分配与路由。
- **快捷宏（Macros）：** 一键发送预设回复并批量执行会话操作。
- **自动分配：** 按客服负载或自定义条件自动分配接入会话。
- **SLA 管理：** 设定响应目标，并在会话存在超时风险时及时提醒。
- **满意度（CSAT）与数据分析：** 收集客户评分，追踪响应时长、解决率与客服工作表现。

### 系统管理与集成

- **权限与单点登录（SSO）：** 创建细粒度操作权限的角色，支持通过 Google、Microsoft 或其他 OIDC 提供商登录。
- **操作日志：** 审计客服与管理员执行的各项操作。
- **API 与 Webhook：** 将 LibreDesk 接入其他系统与业务工作流。

完整功能列表请访问 [libredesk.io](https://libredesk.io)，或直接体验[在线演示](https://demo.libredesk.io/)。


## 安装部署

### Railway（一键部署）

最快启动 LibreDesk 实例的方式，Railway 会自动为你配置应用、Postgres 与 Redis。

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/libredesk?referralCode=4gdm5b&utm_medium=integration&utm_source=template&utm_campaign=generic)

__________________

### Docker

最新镜像已发布至 DockerHub：[`libredesk/libredesk:latest`](https://hub.docker.com/r/libredesk/libredesk/tags?page=1&ordering=last_updated&name=latest)

```shell
# Download the compose file and sample config file in the current directory.
curl -LO https://github.com/abhinavxd/libredesk/raw/main/docker-compose.yml
curl -LO https://github.com/abhinavxd/libredesk/raw/main/config.sample.toml

# Copy the config.sample.toml to config.toml and edit it as needed.
cp config.sample.toml config.toml

# Run the services in the background.
docker compose up -d

# Setting System user password.
docker exec -it libredesk_app ./libredesk --set-system-user-password
```

打开 `http://localhost:9000`，使用用户名 `System` 以及通过 `--set-system-user-password` 命令设置的密码登录。

详见[安装文档](https://docs.libredesk.io/getting-started/installation)

__________________

### 二进制文件
- 下载[最新版本](https://github.com/abhinavxd/libredesk/releases)并解压 `libredesk` 可执行文件。
- 按需编辑 `config.toml`。
- 运行 `./libredesk --install` 初始化 Postgres 数据库。
- 运行 `./libredesk --set-system-user-password` 为 `System` 用户设置密码。
- 运行 `./libredesk`，访问 `http://localhost:9000`，使用邮箱 `System` 及通过 `--set-system-user-password` 命令设置的密码登录。

详见[安装文档](https://docs.libredesk.io/getting-started/installation)
__________________

## 开发者指南

- 如果你有兴趣参与贡献，**请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)**。
- 本地开发环境搭建请参阅[开发者配置指南](https://docs.libredesk.io/contributing/developer-setup)。
- 规划中的功能与项目路线图见 [ROADMAP.md](./ROADMAP.md)。

后端采用 Go 编写，前端基于 Vue.js 3 与 Shadcn UI。



## 参与翻译
欢迎在 [Crowdin](https://crowdin.com/project/libredesk) 上帮助将 LibreDesk 翻译为你的语言。
