<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Weblab 预览" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    设计师的 Cursor
    <br />
    <a href="https://docs.weblab.build"><strong>浏览文档 »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">报告缺陷</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">请求功能</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **在找文档？** 请查看 [`docs/README.md`](./docs/README.md) 获取总目录，涵盖 Agent 文档、指南、审计记录、工作笔记、产品/营销、功能规划与归档。已发布文档站的源码位于 [`apps/docs`](./apps/docs)。

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

一款开源、视觉优先的代码编辑器，用于借助 AI 构建和编辑真实的 Web 项目。Weblab 让你能够生成项目、查看实时预览、进行可视化编辑，并始终让这些修改与代码保持联动。

Weblab 目前聚焦于 React 及 Next.js、Vite、Remix、Astro、TanStack Start 和静态 HTML 等 Web 项目，并为 TailwindCSS 提供一流支持。

### 🚧 🚧 🚧 Weblab 仍在开发中 🚧 🚧 🚧

我们正在积极寻找贡献者，共同将 Weblab for Web 打造成出色的提示词到构建（prompt-to-build）体验。欢迎查看[开放的 Issues](https://github.com/Ludvig-Hedin/Weblab/issues)，了解提议功能与已知问题的完整列表，与其他开发者一起协作。

## 使用 Weblab 你可以做什么

- [x] 数秒内创建 Web 应用
  - [x] 从文本或图片开始
  - [x] 使用预置模板
  - [x] 自动检测项目框架
  - [x] 从 Figma 导入
  - [x] 从 GitHub 仓库导入
  - [ ] 向 GitHub 仓库发起 PR（即将推出）
- [x] 可视化编辑你的应用
  - [x] 使用类 Figma 界面
  - [x] 实时预览你的应用
  - [x] 管理品牌资产与设计 Token
  - [x] 创建并跳转页面
  - [x] 浏览图层
  - [x] 管理项目图片
  - [x] 检测并使用组件 – _此前位于 [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)_
  - [ ] 拖拽式组件面板（即将推出）
  - [x] 使用分支（Branching）实验不同设计
- [x] 开发工具
  - [x] 实时代码编辑器
  - [x] 保存与恢复检查点
  - [x] 通过 CLI 运行命令
  - [x] 接入应用市场
- [x] 数秒内部署你的应用
  - [x] 生成可分享链接
  - [x] 绑定自定义域名
- [x] 与团队协作
  - [x] 实时编辑
  - [x] 添加评论
- [ ] 高级 AI 能力
  - [x] 一次将多条消息加入队列
  - [x] 在项目中将图片用作参考与素材
  - [ ] 在项目中配置并使用 MCP
  - [ ] 允许 Weblab 将自身作为工具调用来创建分支与迭代
- [x] 高级项目支持
  - [x] 支持非 Next.js 项目
  - [x] 支持非 Tailwind 项目

## 快速开始

使用我们的[托管应用](https://weblab.build)，或[在本地运行](https://docs.weblab.build/developers/running-locally)。

### Mac 安装包

- [Weblab for Mac 0.2.0，Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 测试构建，Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [旧版 Mac 安装包](https://github.com/Ludvig-Hedin/Weblab/releases)

安装包作为 Release 下载提供，不保存在 Git 仓库检出中。

### 使用方法

将现有项目导入 Weblab，或在编辑器内从零开始。Weblab 针对组件化 Web 应用进行了优化，支持 Next.js、Vite、Remix、Astro、TanStack Start 及静态 HTML 项目。

使用 AI 聊天创建或编辑你正在开发的项目。你随时可以右键点击任意元素，直接打开该元素在代码中的精确位置。

<br>

绘制新的 div，并通过拖拽在其父容器内重新排列。

<img width="600" alt="图片" src="assets/insert-div.png">

<br>

将代码与网站设计并排预览。

<img width="600" alt="图片" src="assets/code-connect.png">

<br>

使用 Weblab 编辑器工具栏调整 Tailwind 样式、直接操作对象并尝试不同布局。

<img width="600" alt="图片" src="assets/text-styling.png" />

## 文档

完整文档请访问 [docs.weblab.build](https://docs.weblab.build)。

如需了解如何贡献，请访问文档中的[参与 Weblab 贡献](https://docs.weblab.build/developers)。

## 工作原理

<img width="676" alt="架构" src="assets/architecture.png">

1. 当你创建应用时，我们会将代码加载到 Web 容器中
2. 容器运行并对外提供代码服务
3. 我们的编辑器接收预览链接并在 iFrame 中展示
4. 我们的编辑器从容器中读取并索引代码
5. 我们对代码进行插桩，将界面元素映射到代码中的对应位置
6. 当元素被编辑时，我们会先在 iFrame 中更新该元素，再同步修改代码
7. 我们的 AI 聊天同样具备代码访问权限及工具，可以理解并编辑代码

这一架构可扩展至任何以声明式方式呈现 DOM 元素的语言或框架，如 JSX、TSX 和 HTML。Weblab 目前专注于现代 Web 技术栈，同时保持框架层的可扩展性。

如需完整介绍，请查看我们的[架构文档](https://docs.weblab.build/developers/architecture)。

### 技术栈

#### 前端与编辑器

- [Next.js](https://nextjs.org/) - App Router Web 应用
- [React](https://react.dev/) - UI 运行时
- [TailwindCSS](https://tailwindcss.com/) - 样式方案
- [MobX](https://mobx.js.org/) - 编辑器状态管理
- [CodeMirror](https://codemirror.net/) - 代码编辑
- [TipTap](https://tiptap.dev/) - AI 提示词编辑器

#### 后端、数据与认证

- [Convex](https://www.convex.dev/) - 应用后端、实时数据与文件存储
- [Clerk](https://clerk.com/) - 身份认证与用户身份管理
- [tRPC](https://trpc.io/) - 遗留 API 接口，剩余调用点正逐步迁移至 Convex
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - 为迁移兼容性保留的遗留数据层

#### AI

- [AI SDK](https://ai-sdk.dev/) - LLM 客户端与流式 UI
- [OpenRouter](https://openrouter.ai/) - LLM 模型提供商
- [Morph Fast Apply](https://morphllm.com) - 快速应用（Fast Apply）模型提供商
- [Relace](https://relace.ai) - 快速应用（Fast Apply）模型提供商

#### 沙箱、部署与基础设施

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - 云端开发沙箱
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - 可选云端沙箱运行时
- [Freestyle](https://www.freestyle.sh/) - 托管应用部署
- [Railway](https://railway.com/) - Weblab 应用与文档部署

#### 运行时

- [Bun](https://bun.sh/) - Monorepo 包管理器、脚本与运行时
- [Docker](https://www.docker.com/) - 容器管理

## 参与贡献

![图片](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

如果你有改进建议，请 Fork 本仓库并创建 Pull Request，也可以[提交 Issue](https://github.com/Ludvig-Hedin/Weblab/issues)。

请查阅 [CONTRIBUTING.md](CONTRIBUTING.md) 了解贡献指南与行为准则。

## 联系方式

- 团队：
  [电子邮件](mailto:contact@weblab.build)
- 项目：
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- 官网：[https://weblab.build](https://weblab.build)

## 许可证

基于 Apache 2.0 许可证分发。更多信息请参见 [LICENSE.md](LICENSE.md)。

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
