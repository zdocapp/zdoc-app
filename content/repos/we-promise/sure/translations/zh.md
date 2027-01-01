[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![在 Skylight 上查看性能数据](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="双栏布局的 Sure 仪表盘（现金流、净资产、支出与流出），旁边是回答储蓄问题的 AI 助手" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure：适合每个人的个人财务应用

<b>参与交流：[Discord](https://discord.gg/36ZGBsxYEK) • [官网](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> 本仓库是已停止维护的 Maybe Finance 项目的社区分支（Fork）。<br />
> 在其[最终发布](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0)文档中了解更多信息。

## 背景故事

[Maybe Finance](https://github.com/maybe-finance/maybe)（已归档/停止维护的仓库）团队在 2021–2022 年的大部分时间里打造了一款功能完备的个人财务与财富管理应用。它甚至包含“Ask an Advisor”功能，可将用户与真正的 CFP/CFA 顾问连接起来——全部包含在订阅服务中。

但商业化未能走通，因此他们在 2023 年年中停止了该应用的开发。

在投入近 100 万美元进行开发（员工、外包人员、数据提供商、基础设施等）之后，团队将该应用开源。他们的目标是让用户免费自托管——并最终以较低的费用推出托管版本。

他们确实推出了那个托管版本……但只持续了很短时间。

那也未能成功——至少作为可持续的 B2C 业务而言没有成功——于是有了现在：由社区维护的分支，让代码库保持活力，看看它接下来能走向何方。

欢迎加入我们！

## 托管 Sure

Sure 是一款功能完整的个人财务应用，可以[使用 Docker 自托管](docs/hosting/docker.md)。
Sure 可通过浏览器、macOS 桌面应用、移动应用、API 客户端以及 LLM Agent 访问。概览请参阅 [Sure 客户端](docs/clients.md)。

## 分支与署名说明

本仓库是已归档的 Maybe Finance 仓库的社区分支。你可以依据 AGPLv3 许可证自由 Fork——但我们更希望你能留下来直接为这里做贡献。

为保持合规并避免商标问题：

- 请务必保留原始的 [AGPLv3 许可证](https://github.com/maybe-finance/maybe/blob/main/LICENSE)，并在你的 README 中明确说明你的分支基于 Maybe Finance，但**与 Maybe Finance Inc. 无关，也未获得其背书**。
- “Maybe”是 Maybe Finance Inc. 的商标，因此不得在 Fork 仓库中使用该名称（或 Logo）。

## 性能问题

对于数据密集型应用，性能问题在所难免。我们搭建了一个公开的仪表盘，展示演示站点上出现的异常请求及堆栈跟踪，以便协助排查调试。

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

非常欢迎任何有助于提升性能的贡献。

## 本地开发环境搭建

**如果你想_自托管_此应用，[请阅读此指南开始](docs/hosting/docker.md)。**
请按照指南说明从[最新发布版本](https://github.com/we-promise/sure/releases/latest)下载 compose 文件。`main` 分支上的 `compose.example*.yml` 会跟随开发进度更新，可能需要比 `stable` 更新的镜像。

以下说明面向希望参与应用开发的贡献者。

### 环境要求

- 所需 Ruby 版本请查看 `.ruby-version` 文件
- PostgreSQL 12 或更高版本（推荐最新稳定版）
- Redis > 5.4（推荐最新稳定版）

### 快速开始
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

访问 http://localhost:3000 查看应用。

如果你加载了可选的演示数据，请使用以下凭据登录：

- 邮箱：`user@example.com`
- 密码：`Password1!`

更多说明请参阅下方指南。

### 搭建指南

- [Mac 开发环境搭建](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Linux 开发环境搭建](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Windows 开发环境搭建](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers - 访问[此指南](https://code.visualstudio.com/docs/devcontainers/containers)

### 一键安装

Render 要求按钮对应的每个目标分支在仓库根目录下都有一个 `render.yaml`。各分支就绪的 Blueprint 文件位于单独仓库的 `branches/<branch-name>/render.yaml`，可复制到对应分支的根目录中。

[![在 CoreHost 部署 Sure：低至 US$2.30/月](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| 选项 | 部署内容 | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure Web、Sidekiq Worker、Render Postgres 与 Render Key Value。AI 令牌刻意留空。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | 包含由 OpenAI 支持的 AI 设置的 Sure、支持 pgvector 的 Postgres、Sidekiq 与 Render Key Value。Render 会提示输入 OpenAI 令牌。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | 包含外部助手设置的 Sure，以及在 Render 上管理 OpenClaw 网关的 AlphaClaw。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![在 Weeny Cloud 上部署 Sure](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## 许可证与商标

Maybe 和 Sure 均依据 [AGPLv3 许可证](https://github.com/we-promise/sure/blob/main/LICENSE)分发。
- “Maybe”是 Maybe Finance, Inc. 的商标。
- “Sure”并非商标，而是指代此社区分支。
