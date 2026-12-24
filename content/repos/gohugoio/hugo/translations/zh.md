[Git]: https://git-scm.com/book/en/v2/Getting-Started-Installing-Git
[Go]: https://go.dev/doc/install
[bep]: https://github.com/bep
[bugs]: https://github.com/gohugoio/hugo/issues?q=is%3Aopen+is%3Aissue+label%3ABug
[contributing]: CONTRIBUTING.md
[create a proposal]: https://github.com/gohugoio/hugo/issues/new?labels=Proposal%2C+NeedsTriage&template=feature_request.md
[details]: https://gohugo.io/host-and-deploy/deploy-with-hugo/
[documentation repository]: https://github.com/gohugoio/hugoDocs
[documentation]: https://gohugo.io/documentation/
[dragonfly bsd, freebsd, netbsd, and openbsd]: https://gohugo.io/installation/bsd/
[features]: https://gohugo.io/about/features/
[forum]: https://discourse.gohugo.io
[friends]: https://github.com/gohugoio/hugo/graphs/contributors
[hugo modules]: https://gohugo.io/hugo-modules/
[installation]: https://gohugo.io/installation/
[issue queue]: https://github.com/gohugoio/hugo/issues
[linux]: https://gohugo.io/installation/linux/
[macos]: https://gohugo.io/installation/macos/
[prebuilt binary]: https://github.com/gohugoio/hugo/releases/latest
[requesting help]: https://discourse.gohugo.io/t/requesting-help/9132
[spf13]: https://github.com/spf13
[static site generator]: https://en.wikipedia.org/wiki/Static_site_generator
[support]: https://discourse.gohugo.io
[themes]: https://themes.gohugo.io/
[website]: https://gohugo.io/
[windows]: https://gohugo.io/installation/windows/

<a href="https://gohugo.io/"><img src="https://raw.githubusercontent.com/gohugoio/gohugoioTheme/master/static/images/hugo-logo-wide.svg?sanitize=true" alt="Hugo" width="565"></a>

由 [bep][bep]、[spf13][spf13] 和[朋友们][friends]用 Go 倾情打造的快速、灵活的静态网站生成器。

---

[![GoDoc](https://godoc.org/github.com/gohugoio/hugo?status.svg)](https://godoc.org/github.com/gohugoio/hugo)
[![Linux、MacOS 和 Windows 测试](https://github.com/gohugoio/hugo/workflows/Test/badge.svg)](https://github.com/gohugoio/hugo/actions?query=workflow%3ATest)

[官网][website] | [安装][installation] | [文档][documentation] | [支持][support] | [参与贡献][contributing] | <a rel="me" href="https://fosstodon.org/@gohugoio">Mastodon</a>

## 概览

Hugo 是一个使用 Go 编写的[静态网站生成器][static site generator]，专为速度优化并兼顾灵活性。凭借其先进的模板系统和快速的资源管道（asset pipelines），Hugo 通常可在几秒甚至更短时间内渲染完整个网站。

由于其灵活的框架、多语言支持和强大的分类系统（taxonomy system），Hugo 被广泛用于创建：

- 企业、政府、非营利组织、教育、新闻、活动及项目网站
- 文档网站
- 图片作品集
- 落地页（Landing pages）
- 商业、专业及个人博客
- 简历与履历（CV）

在开发期间使用 Hugo 的内置 Web 服务器，即可即时查看内容、结构、行为和样式的变化。随后将网站部署到你的托管平台，或者将更改推送到你的 Git 服务商以实现自动化构建与部署。

Hugo 的快速资源管道包括：

- CSS 处理 &ndash; 打包、转换、压缩、生成 Source Map、执行 SRI 哈希计算，并集成 PostCSS。
- 图像处理 &ndash; 转换、调整大小、裁剪、旋转、调整颜色、应用滤镜、叠加文本和图片以及提取元数据
- JavaScript 打包 &ndash; 将 TypeScript 和 JSX 转译为 JavaScript，支持打包、Tree Shaking、压缩、生成 Source Map 和执行 SRI 哈希计算。
- Sass 处理 &ndash; 将 Sass 转译为 CSS，支持打包、Tree Shaking、压缩、生成 Source Map、执行 SRI 哈希计算，并集成 PostCSS
- Tailwind CSS 处理 &ndash; 将 Tailwind CSS 实用类编译为标准 CSS，支持打包、Tree Shaking、优化、压缩、执行 SRI 哈希计算，并集成 PostCSS

借助 [Hugo Modules][hugo modules]，你还可以通过公开或私有的 Git 仓库与其他项目共享内容、资源、数据、翻译、主题、模板和配置。

请参阅文档中的[功能特性][features]部分，了解 Hugo 能力的全面总结。

## 赞助商

<p>&nbsp;</p>
<p float="left">
  <a href="https://www.jetbrains.com/go/?utm_source=OSS&utm_medium=referral&utm_campaign=hugo" target="_blank"><img src="https://raw.githubusercontent.com/gohugoio/hugoDocs/master/assets/images/sponsors/goland.svg" width="200" alt="专为专业 Go 开发者打造的完整 IDE。"></a>
  &nbsp;&nbsp;&nbsp;
    <a href="https://cloudcannon.com/hugo-cms/?utm_campaign=HugoSponsorship&utm_source=sponsor&utm_content=gohugo" target="_blank"><img src="https://raw.githubusercontent.com/gohugoio/hugoDocs/master/assets/images/sponsors/cloudcannon-cms-logo.svg" width="200" alt="CloudCannon"></a>
</p>

## 版本

Hugo 提供两个版本。除非你需要额外功能，否则请使用标准版（standard edition）。

功能|standard|deploy
:--|:-:|:-:
核心功能|:heavy_check_mark:|:heavy_check_mark:
直接云端部署 (1)|:x:|:heavy_check_mark:

(1) 将你的网站直接部署到 Google Cloud Storage 存储桶、AWS S3 存储桶或 Azure Storage 容器。查看&nbsp;[详情][details]。

## 安装

可通过[预编译二进制文件][prebuilt binary]、包管理器或软件包仓库安装 Hugo。请查看适用于你操作系统的安装说明：

- [macOS][macos]
- [Linux][linux]
- [Windows][windows]
- [DragonFly BSD、FreeBSD、NetBSD 和 OpenBSD][dragonfly bsd, freebsd, netbsd, and openbsd]

## 从源码构建

要从源码构建 Hugo，你必须安装：

1. [Git][Git]
1. [Go][Go] 1.27.0 或更高版本

### 标准版（Standard edition）

构建并安装标准版：

```sh
CGO_ENABLED=0 go install github.com/gohugoio/hugo@latest
```

### 部署版（Deploy edition）

构建并安装部署版：

```sh
CGO_ENABLED=0 go install -tags withdeploy github.com/gohugoio/hugo@latest
```

## 文档

Hugo 的[文档][documentation]包含安装说明、快速入门指南、概念解释、参考信息和示例。

请向[文档仓库][documentation repository]提交文档问题和拉取请求（Pull Request）。

## 支持

请**不要使用 Issue 队列**来提问或排查故障。除非你确定遇到的是软件缺陷，否则请使用[论坛][forum]。

Hugo 的[论坛][forum]是一个活跃的用户与开发者社区，大家在那里回答问题、分享知识并提供示例。快速搜索超过 20,000 个主题通常就能找到你问题的答案。在提出你的第一个问题之前，请务必阅读关于[如何寻求帮助][requesting help]的说明。

## 参与贡献

你可以通过以下方式为 Hugo 项目做出贡献：

- 在[论坛][forum]上回答问题
- 改进[文档][documentation]
- 关注并跟进 [Issue 队列][issue queue]
- 创建或改进[主题][themes]
- 修复 [Bug][bugs]

请向[文档仓库][documentation repository]提交文档问题和拉取请求。

如果你有关于增强或新功能的想法，请在[论坛][forum]的 “Feature” 分类下创建一个新主题。这有助于你：

- 确定该功能是否已经存在
- 评估社区兴趣
- 完善构想

如果社区表现出足够的兴趣，请[创建提案][create a proposal]。在项目负责人接受提案之前，请勿提交拉取请求。

有关为 Hugo 做出贡献的完整指南，请参阅[贡献指南](CONTRIBUTING.md)。

## 许可证

有关 Hugo 源代码的许可证，请参阅 [LICENSE](/LICENSE)。

我们还以二进制/WASM 形式捆绑了以下库：

- [libwebp](https://github.com/webmproject/libwebp)，[BSD-3-Clause 许可证](https://github.com/webmproject/libwebp?tab=BSD-3-Clause-1-ov-file#readme)
- [Katex](https://github.com/KaTeX/KaTeX)，[MIT 许可证](https://github.com/KaTeX/KaTeX?tab=MIT-1-ov-file#readme)
- [QuickJS](https://github.com/bellard/quickjs?tab=License-1-ov-file#readme)，[许可证](https://github.com/bellard/quickjs?tab=License-1-ov-file#readme)
