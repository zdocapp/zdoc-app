<p align="center">
  <a href="https://getbootstrap.com/">
    <img src="site/static/docs/%5Bversion%5D/assets/brand/bootstrap-logo.svg" alt="Bootstrap logo" width="200">
  </a>
</p>

<h3 align="center">Bootstrap</h3>

<p align="center">
  简洁、直观、强大的前端框架，让 Web 开发更迅速、更简单。
  <br>
  <a href="https://getbootstrap.com/docs/6.0/"><strong>浏览 Bootstrap 文档 »</strong></a>
  <br>
  <br>
  <a href="https://github.com/twbs/bootstrap/issues/new?assignees=-&labels=bug&template=bug_report.yml">报告 Bug</a>
  ·
  <a href="https://github.com/twbs/bootstrap/issues/new?assignees=&labels=feature&template=feature_request.yml">功能请求</a>
  ·
  <a href="https://blog.getbootstrap.com/">官方博客</a>
</p>

## Bootstrap 6

我们的默认分支用于开发 Bootstrap 6 版本。如需查看 Bootstrap 5 的 README、文档与源码，请前往 [`v5-dev` 分支](https://github.com/twbs/bootstrap/tree/v5-dev)。

## 目录

- [快速开始](#quick-start)
- [项目状态](#status)
- [包含内容](#whats-included)
- [Bug 与功能请求](#bugs-and-feature-requests)
- [文档](#documentation)
- [参与贡献](#contributing)
- [社区](#community)
- [版本控制](#versioning)
- [创建者](#creators)
- [致谢](#thanks)
- [版权与许可证](#copyright-and-license)

## 快速开始

提供多种快速开始方式：

- [下载最新版本](https://github.com/twbs/bootstrap/archive/v6.0.0-alpha.2.zip)
- 克隆仓库： `git clone https://github.com/twbs/bootstrap.git`
- 使用 [npm](https://www.npmjs.com/) 安装：`npm install bootstrap@6.0.0-alpha.2`
- 使用 [yarn](https://yarnpkg.com/) 安装：`yarn add bootstrap@6.0.0-alpha.2`
- 使用 [Bun](https://bun.sh/) 安装：`bun add bootstrap@6.0.0-alpha.2`
- 使用 [Composer](https://getcomposer.org/) 安装：`composer require twbs/bootstrap:6.0.0-alpha.2`
- 使用 [NuGet](https://www.nuget.org/) 安装：CSS：`Install-Package bootstrap` Sass：`Install-Package bootstrap.sass`

阅读[快速入门页面](https://getbootstrap.com/docs/6.0/getting-started/)，了解框架内容、模板、示例及更多信息。

## 项目状态

[![Build Status](https://img.shields.io/github/actions/workflow/status/twbs/bootstrap/js.yml?branch=main&label=JS%20Tests&logo=github)](https://github.com/twbs/bootstrap/actions/workflows/js.yml?query=workflow%3AJS+branch%3Amain)
[![npm version](https://img.shields.io/npm/v/bootstrap?logo=npm&logoColor=fff)](https://www.npmjs.com/package/bootstrap)
[![Gem version](https://img.shields.io/gem/v/bootstrap?logo=rubygems&logoColor=fff)](https://rubygems.org/gems/bootstrap)
[![Meteor Atmosphere](https://img.shields.io/badge/meteor-twbs%3Abootstrap-blue?logo=meteor&logoColor=fff)](https://atmospherejs.com/twbs/bootstrap)
[![Packagist Prerelease](https://img.shields.io/packagist/vpre/twbs/bootstrap?logo=packagist&logoColor=fff)](https://packagist.org/packages/twbs/bootstrap)
[![NuGet](https://img.shields.io/nuget/vpre/bootstrap?logo=nuget&logoColor=fff)](https://www.nuget.org/packages/bootstrap/absoluteLatest)
[![Coverage Status](https://img.shields.io/coveralls/github/twbs/bootstrap/main?logo=coveralls&logoColor=fff)](https://coveralls.io/github/twbs/bootstrap?branch=main)
[![CSS gzip size](https://img.badgesize.io/twbs/bootstrap/main/dist/css/bootstrap.min.css?compression=gzip&label=CSS%20gzip%20size)](https://github.com/twbs/bootstrap/blob/main/dist/css/bootstrap.min.css)
[![CSS Brotli size](https://img.badgesize.io/twbs/bootstrap/main/dist/css/bootstrap.min.css?compression=brotli&label=CSS%20Brotli%20size)](https://github.com/twbs/bootstrap/blob/main/dist/css/bootstrap.min.css)
[![JS gzip size](https://img.badgesize.io/twbs/bootstrap/main/dist/js/bootstrap.min.js?compression=gzip&label=JS%20gzip%20size)](https://github.com/twbs/bootstrap/blob/main/dist/js/bootstrap.min.js)
[![JS Brotli size](https://img.badgesize.io/twbs/bootstrap/main/dist/js/bootstrap.min.js?compression=brotli&label=JS%20Brotli%20size)](https://github.com/twbs/bootstrap/blob/main/dist/js/bootstrap.min.js)
[![Open Source Security Foundation Scorecard](https://img.shields.io/ossf-scorecard/github.com/twbs/bootstrap)](https://scorecard.dev/viewer/?uri=github.com/twbs/bootstrap)
[![Backers on Open Collective](https://img.shields.io/opencollective/backers/bootstrap?logo=opencollective&logoColor=fff)](#backers)
[![Sponsors on Open Collective](https://img.shields.io/opencollective/sponsors/bootstrap?logo=opencollective&logoColor=fff)](#sponsors)

## 包含内容

在下载包中，你会看到以下目录与文件，它们按逻辑对常用资源进行分组，并同时提供已编译与压缩精简两种版本。

<details>
  <summary>下载包内容</summary>

  ```text
  bootstrap/
  ├── css/
  │   ├── bootstrap-grid.css
  │   ├── bootstrap-grid.css.map
  │   ├── bootstrap-grid.min.css
  │   ├── bootstrap-grid.min.css.map
  │   ├── bootstrap-reboot.css
  │   ├── bootstrap-reboot.css.map
  │   ├── bootstrap-reboot.min.css
  │   ├── bootstrap-reboot.min.css.map
  │   ├── bootstrap-utilities.css
  │   ├── bootstrap-utilities.css.map
  │   ├── bootstrap-utilities.min.css
  │   ├── bootstrap-utilities.min.css.map
  │   ├── bootstrap.css
  │   ├── bootstrap.css.map
  │   ├── bootstrap.min.css
  │   └── bootstrap.min.css.map
  └── js/
      ├── bootstrap.bundle.js
      ├── bootstrap.bundle.js.map
      ├── bootstrap.bundle.min.js
      ├── bootstrap.bundle.min.js.map
      ├── bootstrap.js
      ├── bootstrap.js.map
      ├── bootstrap.min.js
      └── bootstrap.min.js.map
  ```
</details>

我们提供已编译的 CSS 和 JS（`bootstrap.*`），以及已编译并压缩的 CSS 和 JS（`bootstrap.min.*`）。[Source maps](https://web.dev/articles/source-maps)（`bootstrap.*.map`）可供部分浏览器的开发者工具使用。打包版 JS 文件（`bootstrap.bundle.js` 及其压缩版 `bootstrap.bundle.min.js`）内置了 [Floating UI](https://floating-ui.com/) 和 [Vanilla Calendar Pro](https://vanilla-calendar.pro/)。得益于 CSS 逻辑属性，所有 CSS 文件均同时兼容 LTR 与 RTL 布局——只需在 HTML 元素上设置 `dir="rtl"` 即可。

## Bug 与功能请求

遇到了 Bug 或有功能需求？请先阅读 [Issue 指南](https://github.com/twbs/bootstrap/blob/main/.github/CONTRIBUTING.md#using-the-issue-tracker)，并搜索现有的开放与已关闭 Issue。如果尚未有人提出你的问题或想法，[请提交新的 Issue](https://github.com/twbs/bootstrap/issues/new/choose)。

## 文档

Bootstrap 的文档包含在本仓库的根目录中，基于 [Astro](https://astro.build/) 构建，并公开托管于 GitHub Pages：<https://getbootstrap.com/>。文档也可以在本地运行。

文档搜索由 [Pagefind](https://pagefind.app/) 提供支持。

### 本地运行文档

1. 运行 `npm install` 安装 Node.js 依赖，包括 Astro（静态站点生成器）。
2. 运行 `npm run test`（或特定的 npm 脚本）重新构建分发的 CSS 和 JavaScript 文件以及文档资源。
3. 在 `/bootstrap` 根目录下，于命令行运行 `npm run docs-serve`。
4. 在浏览器中打开 <http://localhost:9001>，即可查看。

阅读 [Astro 官方文档](https://docs.astro.build/en/getting-started/)了解更多用法。

### 历史版本文档

你可以在以下地址找到所有历史版本的文档：<https://getbootstrap.com/docs/versions/>。

[历史版本](https://github.com/twbs/bootstrap/releases) 及其对应文档同样支持下载。

## 参与贡献

请仔细阅读我们的[贡献指南](https://github.com/twbs/bootstrap/blob/main/.github/CONTRIBUTING.md)，其中包含提交 Issue 的说明、编码规范以及开发注意事项。

此外，如果你的 Pull Request 包含 JavaScript 补丁或新功能，则必须附带[相应的单元测试](https://github.com/twbs/bootstrap/tree/main/js/tests)。所有 HTML 和 CSS 代码均应遵循由 [Mark Otto](https://github.com/mdo) 维护的 [Code Guide](https://github.com/mdo/code-guide)。

常用文本编辑器的格式偏好配置位于[编辑器配置文件](https://github.com/twbs/bootstrap/blob/main/.editorconfig) 中。更多信息与插件下载请访问 <https://editorconfig.org/>。

## 社区

获取 Bootstrap 的最新开发动态，并与项目维护者及社区成员交流。

- 在 X 上关注 [@getbootstrap](https://x.com/getbootstrap)。
- 阅读并订阅 [Bootstrap 官方博客](https://blog.getbootstrap.com/)。
- 在 [GitHub Discussions](https://github.com/orgs/twbs/discussions) 提问并探索讨论。
- 在[社区 Discord](https://discord.gg/bZUvakRU3M) 或 [Bootstrap Subreddit](https://www.reddit.com/r/bootstrap/) 参与讨论与提问。
- 在 IRC 上与同好交流：服务器 `irc.libera.chat`，频道 `#bootstrap`。
- 实现相关帮助可在 Stack Overflow 寻找（标签 [`bootstrap-5`](https://stackoverflow.com/questions/tagged/bootstrap-5)）。
- 开发者在通过 [npm](https://www.npmjs.com/browse/keyword/bootstrap) 或类似渠道分发修改或扩展 Bootstrap 功能的包时，应使用 `bootstrap` 关键词以获得最佳可发现性。

## 版本控制

为了保证发布周期的透明度并尽可能维护向后兼容性，Bootstrap 遵循[语义化版本规范（Semantic Versioning）](https://semver.org/)。虽然偶有疏漏，但我们会尽可能严格遵守这些规则。

各发布版本的更新日志请参阅我们 GitHub 项目的 [Releases 页面](https://github.com/twbs/bootstrap/releases)。[Bootstrap 官方博客](https://blog.getbootstrap.com/) 上的发布公告文章则汇总了每个版本中最值得关注的变更。

## 创建者

### Mark Otto

- <https://x.com/mdo>
- <https://github.com/mdo>

### Jacob Thornton

- <https://x.com/fat>
- <https://github.com/fat>

## 致谢

<a href="https://www.netlify.com/">
  <img src="https://www.netlify.com/assets/logos/full/large/lightmode/logo-netlify-large-fullcolor-lightmode.svg" alt="Netlify" width="147" height="40">
</a>

感谢 [Netlify](https://www.netlify.com/) 为我们提供部署预览（Deploy Previews）服务！

## 赞助商

成为赞助商以支持本项目。你的 Logo 将显示在此处并附带指向你网站的链接。[[成为赞助商](https://opencollective.com/bootstrap#sponsor)]

[![OC sponsor 0](https://opencollective.com/bootstrap/sponsor/0/avatar.svg)](https://opencollective.com/bootstrap/sponsor/0/website)
[![OC sponsor 1](https://opencollective.com/bootstrap/sponsor/1/avatar.svg)](https://opencollective.com/bootstrap/sponsor/1/website)
[![OC sponsor 2](https://opencollective.com/bootstrap/sponsor/2/avatar.svg)](https://opencollective.com/bootstrap/sponsor/2/website)
[![OC sponsor 3](https://opencollective.com/bootstrap/sponsor/3/avatar.svg)](https://opencollective.com/bootstrap/sponsor/3/website)
[![OC sponsor 4](https://opencollective.com/bootstrap/sponsor/4/avatar.svg)](https://opencollective.com/bootstrap/sponsor/4/website)
[![OC sponsor 5](https://opencollective.com/bootstrap/sponsor/5/avatar.svg)](https://opencollective.com/bootstrap/sponsor/5/website)
[![OC sponsor 6](https://opencollective.com/bootstrap/sponsor/6/avatar.svg)](https://opencollective.com/bootstrap/sponsor/6/website)
[![OC sponsor 7](https://opencollective.com/bootstrap/sponsor/7/avatar.svg)](https://opencollective.com/bootstrap/sponsor/7/website)
[![OC sponsor 8](https://opencollective.com/bootstrap/sponsor/8/avatar.svg)](https://opencollective.com/bootstrap/sponsor/8/website)
[![OC sponsor 9](https://opencollective.com/bootstrap/sponsor/9/avatar.svg)](https://opencollective.com/bootstrap/sponsor/9/website)

## 支持者

感谢我们所有的支持者！🙏 [[成为支持者](https://opencollective.com/bootstrap#backer)]

[![Backers](https://opencollective.com/bootstrap/backers.svg?width=890)](https://opencollective.com/bootstrap#backers)

## 版权与许可证

代码与文档版权归 2011-2026 [Bootstrap Authors](https://github.com/twbs/bootstrap/graphs/contributors) 所有。代码依据 [MIT License](https://github.com/twbs/bootstrap/blob/main/LICENSE) 发布。文档依据 [Creative Commons](https://creativecommons.org/licenses/by/3.0/) 许可发布。
