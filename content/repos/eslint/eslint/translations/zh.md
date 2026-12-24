[![npm 版本](https://img.shields.io/npm/v/eslint.svg)](https://www.npmjs.com/package/eslint)
[![下载量](https://img.shields.io/npm/dm/eslint.svg)](https://www.npmjs.com/package/eslint)
[![构建状态](https://github.com/eslint/eslint/workflows/CI/badge.svg)](https://github.com/eslint/eslint/actions)
<br>
[![Open Collective 支持者](https://img.shields.io/opencollective/backers/eslint)](https://opencollective.com/eslint)
[![Open Collective 赞助商](https://img.shields.io/opencollective/sponsors/eslint)](https://opencollective.com/eslint)

# ESLint

[官网](https://eslint.org) |
[配置 ESLint](https://eslint.org/docs/latest/use/configure) |
[规则](https://eslint.org/docs/rules/) |
[为 ESLint 做贡献](https://eslint.org/docs/latest/contribute) |
[报告 Bug](https://eslint.org/docs/latest/contribute/report-bugs) |
[行为准则](https://eslint.org/conduct) |
[X](https://x.com/geteslint) |
[Discord](https://eslint.org/chat) |
[Mastodon](https://fosstodon.org/@eslint) |
[Bluesky](https://bsky.app/profile/eslint.org)

ESLint 是一个用于识别并报告 ECMAScript/JavaScript 代码中特定模式的工具。在很多方面，它与 JSLint 和 JSHint 相似，但有几点不同：

- ESLint 使用 [Espree](https://github.com/eslint/js/tree/main/packages/espree) 来解析 JavaScript。
- ESLint 使用 AST（抽象语法树）来评估代码中的模式。
- ESLint 是完全可插拔的，每一条规则都是一个插件，而且你可以在运行时添加更多规则。

## 目录

1. [安装与使用](#installation-and-usage)
1. [配置](#configuration)
1. [版本支持](#version-support)
1. [行为准则](#code-of-conduct)
1. [提交 Issue](#filing-issues)
1. [常见问题](#frequently-asked-questions)
1. [发布周期](#releases)
1. [安全策略](#security-policy)
1. [语义化版本策略](#semantic-versioning-policy)
1. [ESM 依赖](#esm-dependencies)
1. [许可证](#license)
1. [团队](#team)
1. [赞助商](#sponsors)
1. [技术赞助商](#technology-sponsors) <!-- markdownlint-disable-line MD051 -->

<a id="installation-and-usage"></a>
## 安装与使用

### 前置要求

要使用 ESLint，你必须安装支持 SSL 和 ICU 的 [Node.js](https://nodejs.org/)（`^20.19.0`、`^22.13.0` 或 `>=24`）。（如果你使用的是官方 Node.js 发行版，则 SSL 和 ICU 始终是内置的。）

如果你使用 ESLint 的 TypeScript 类型定义，则需要 TypeScript 5.3 或更高版本。

### npm 安装

你可以使用以下命令安装并配置 ESLint：

```shell
npm init @eslint/config@latest
```

之后，你可以像这样在任何文件或目录上运行 ESLint：

```shell
npx eslint yourfile.js
```

### pnpm 安装

如需配合 pnpm 使用 ESLint，我们建议创建 `.npmrc` 文件并至少包含以下设置：

```text
auto-install-peers=true
node-linker=hoisted
```

这可以确保 pnpm 以更兼容 npm 的方式安装依赖项，从而降低出错的可能性。

<a id="configuration"></a>
## 配置

你可以像下面的示例一样在 `eslint.config.js` 文件中配置规则：

```js
import { defineConfig } from "eslint/config";

export default defineConfig([
	{
		files: ["**/*.js", "**/*.cjs", "**/*.mjs"],
		rules: {
			"prefer-const": "warn",
			"no-constant-binary-expression": "error",
		},
	},
]);
```

名称 `"prefer-const"` 和 `"no-constant-binary-expression"` 是 ESLint 中[规则](https://eslint.org/docs/rules)的名称。第一个值是规则的错误级别，可以是以下值之一：

- `"off"` 或 `0` - 关闭该规则
- `"warn"` 或 `1` - 开启该规则，级别为警告（不影响退出码）
- `"error"` 或 `2` - 开启该规则，级别为错误（退出码为 1）

这三种错误级别让你能够细粒度地控制 ESLint 如何应用规则（更多配置选项和详情请参阅[配置文档](https://eslint.org/docs/latest/use/configure)）。

<a id="version-support"></a>
## 版本支持

ESLint 团队为当前版本提供持续支持，并为上一个版本提供为期六个月的有限支持。有限支持仅包括关键 Bug 修复、安全问题和兼容性问题。

ESLint 通过我们的合作伙伴 [HeroDevs][herodevs] 为旧版本提供商业支持。

更多详情请参阅[版本支持](https://eslint.org/version-support)。

<a id="code-of-conduct"></a>
## 行为准则

ESLint 遵循 [OpenJS Foundation 行为准则](https://eslint.org/conduct)。

<a id="filing-issues"></a>
## 提交 Issue

在提交 Issue 之前，请务必阅读你要报告类型对应的指南：

- [Bug 报告](https://eslint.org/docs/latest/contribute/report-bugs)
- [提议新规则](https://eslint.org/docs/latest/contribute/propose-new-rule)
- [提议规则变更](https://eslint.org/docs/latest/contribute/propose-rule-change)
- [请求变更](https://eslint.org/docs/latest/contribute/request-change)

<a id="frequently-asked-questions"></a>
## 常见问题

### ESLint 支持 JSX 吗？

是的，ESLint 原生支持解析 JSX 语法（必须在[配置](https://eslint.org/docs/latest/use/configure)中启用）。请注意，支持 JSX 语法_并不_等同于支持 React。React 为 JSX 语法赋予了 ESLint 无法识别的特定语义。如果你正在使用 React 并希望支持 React 语义，我们建议使用 [eslint-plugin-react](https://www.npmjs.com/package/eslint-plugin-react)。

### Prettier 可以取代 ESLint 吗？

不能，ESLint 和 Prettier 职责不同：ESLint 是代码检查工具（用于发现有问题的模式），而 Prettier 是代码格式化工具。同时使用这两个工具非常常见，请参阅 [Prettier 文档](https://prettier.io/docs/en/install#eslint-and-other-linters)，了解如何配置它们以实现良好的协同工作。

### ESLint 支持哪些 ECMAScript 版本？

ESLint 完全支持 ECMAScript 3、5，以及从 2015 年起直到最新 Stage 4 规范（默认）的每一年度版本。你可以通过[配置](https://eslint.org/docs/latest/use/configure)设置所需的 ECMAScript 语法以及其他选项（例如全局变量）。

### 实验性特性怎么办？

ESLint 的解析器仅正式支持最新的最终版 ECMAScript 标准。为了避免在 Stage 3 ECMAScript 语法提案上崩溃（只要它们使用了正确的实验性 ESTree 语法实现），我们会修改核心规则。我们也可能会视具体情况调整核心规则，以更好地配合语言扩展（如 JSX、Flow 和 TypeScript）工作。

在其他情况下（包括如果规则需要针对新语法增加或减少警告，而不仅仅是不崩溃），我们建议你使用其他解析器和/或规则插件。如果你在使用 Babel，可以使用 [@babel/eslint-parser](https://www.npmjs.com/package/@babel/eslint-parser) 和 [@babel/eslint-plugin](https://www.npmjs.com/package/@babel/eslint-plugin) 来使用 Babel 支持的任何选项。

一旦某项语言特性被采纳进 ECMAScript 标准（按照 [TC39 流程](https://tc39.github.io/process-document/)达到 Stage 4），我们将根据[贡献指南](https://eslint.org/docs/latest/contribute)接受与该新特性相关的 Issue 和拉取请求（Pull Request）。在此之前，请为实验性特性使用相应的解析器和插件。

### ESLint 支持哪些 Node.js 版本？

ESLint 会在每次发布主版本时更新所支持的 Node.js 版本。届时，ESLint 支持的 Node.js 版本将更新为：

1. 最新的 Node.js 维护版本（Maintenance release）
1. 包含 ESLint 团队希望使用的特性的最低次版本 Node.js LTS 发行版
1. Node.js 当前版本（Current release）

预计 ESLint 也能在 Node.js Current 版本之后发布的 Node.js 版本上正常工作。

请参阅[快速入门指南](https://eslint.org/docs/latest/use/getting-started#prerequisites)，了解特定 ESLint 版本正式支持的 Node.js 版本。

### 去哪里寻求帮助？

你可以发起一个 [Discussion 讨论](https://github.com/eslint/eslint/discussions)或前往我们的 [Discord 服务器](https://eslint.org/chat)。

### 为什么 ESLint 不锁定依赖版本？

像 `package-lock.json` 这样的锁文件对于已部署的应用程序很有帮助，它们能确保不同环境和多次部署之间的依赖保持一致。

像 `eslint` 这样发布到 npm 注册表的包不包含锁文件。用户执行 `npm install eslint` 时会遵循 ESLint 的 `package.json` 中的版本约束。如果用户项目存在锁文件，ESLint 及其依赖项会被写入用户的锁文件中，但 ESLint 自己的锁文件不会被使用。

我们有意不锁定依赖版本，以便在开发和 CI 中使用与用户在项目中安装 ESLint 时相同的最新兼容依赖版本。

Twilio 博客有一篇[更深入的文章](https://www.twilio.com/blog/lockfiles-nodejs)供你了解更多详情。

<a id="releases"></a>
## 发布周期

我们每两周在周五或周六按计划发布新版本。你可以关注对应的[发布 Issue](https://github.com/eslint/eslint/issues?q=is%3Aopen+is%3Aissue+label%3Arelease)，了解特定版本的发布安排更新。

<a id="security-policy"></a>
## 安全策略

ESLint 高度重视安全性。我们努力确保 ESLint 对所有人都安全可靠，并迅速、负责任地处理安全问题。请阅读完整的[安全策略](https://github.com/eslint/.github/blob/master/SECURITY.md)。

<a id="semantic-versioning-policy"></a>
## 语义化版本策略

ESLint 遵循[语义化版本规范](https://semver.org)。然而，由于 ESLint 作为代码质量工具的特性，什么时候会发生次版本（minor）或主版本（major）升级并不总是显而易见。为了让大家更清楚地了解这一点，我们为 ESLint 定义了以下语义化版本策略：

- 补丁版本（Patch，旨在不破坏你的 lint 构建）
    - 修复规则中的 bug，从而导致 ESLint 报告更少的 lint 错误。
    - 修复 CLI 或核心（包括格式化器）中的 bug。
    - 文档改进。
    - 不面向用户的变更，例如重构代码、添加/删除/修改测试以及提高测试覆盖率。
    - 发布失败后的重新发布（即此前发布的版本对任何人都无法正常使用）。
- 次版本（Minor，可能会破坏你的 lint 构建）
    - 修复 bug，从而导致 ESLint 报告更多的 lint 错误（例如修复核心规则中的漏报，或检查之前被错误跳过的文件）。
    - 新增规则。
    - 为现有规则新增选项，且默认情况下不会导致 ESLint 报告更多 lint 错误。
    - 为现有规则新增对新加入语言特性（最近 12 个月内）的支持，且默认情况下会导致 ESLint 报告更多 lint 错误。
    - 弃用现有规则。
    - 新增 CLI 功能。
    - 为公共 API 新增功能（如新类、新方法、现有方法的新参数等）。
    - 新增格式化器（formatter）。
    - 更新 `eslint:recommended`，且严格导致更少的 lint 错误（例如移除规则）。
- 主版本（Major，很可能会破坏你的 lint 构建）
    - 更新 `eslint:recommended`，且可能导致新的 lint 错误（例如新增规则、大多数规则选项更新）。
    - 为现有规则新增选项，且默认情况下会导致 ESLint 报告更多 lint 错误。
    - 移除现有格式化器。
    - 移除或以不兼容的方式修改部分公共 API。公共 API 包括：
        - 规则模式（Rule schemas）
        - 配置模式（Configuration schema）
        - 命令行选项（Command-line options）
        - Node.js API
        - 规则、格式化器、解析器、插件 API

根据我们的策略，任何次版本更新都可能比上一版本报告更多的 lint 错误（例如来自 bug 修复）。因此，我们建议在 `package.json` 中使用波浪号（`~`），例如 `"eslint": "~3.1.0"`，以确保构建结果的一致性。

<a id="esm-dependencies"></a>
## ESM 依赖

由于 ESLint 是一个 CommonJS 包，因此对哪些仅支持 ESM 的包（ESM-only packages）可以作为依赖项存在限制。

由 ESLint 团队控制且没有外部依赖的包可以使用 [`require(esm)`](https://nodejs.org/api/modules.html#loading-ecmascript-modules-using-require) 安全地同步加载，因此可以在任何上下文中使用。

对于外部包，我们不使用 `require(esm)`，因为该包可能会添加顶层 `await` 从而破坏 ESLint。只有在异步代码中才需要某个外部仅 ESM 包时，我们才会使用它，此时可以通过动态 `import()` 进行加载。

这些策略不适用于仅供我们内部使用的包，例如 `eslint-config-eslint`。

<a id="license"></a>
## 许可证

MIT License

Copyright OpenJS Foundation and other contributors, <www.openjsf.org>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

<a id="team"></a>
## 团队

这些成员推动项目不断前进，也是寻求帮助的资源。

<!-- NOTE: This section is autogenerated. Do not manually edit.-->

<!--teamstart-->

### 技术指导委员会（TSC）

负责管理版本发布、评审功能请求并定期召开会议以确保 ESLint 得到妥善维护的成员。

<table><tbody><tr><td align="center" valign="top" width="11%">
<a href="https://github.com/nzakas">
<img src="https://github.com/nzakas.png?s=75" width="75" height="75" alt="Nicholas C. Zakas's Avatar"><br />
Nicholas C. Zakas
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/fasttime">
<img src="https://github.com/fasttime.png?s=75" width="75" height="75" alt="Francesco Trotta's Avatar"><br />
Francesco Trotta
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/mdjermanovic">
<img src="https://github.com/mdjermanovic.png?s=75" width="75" height="75" alt="Milos Djermanovic's Avatar"><br />
Milos Djermanovic
</a>
</td></tr></tbody></table>

### 审阅者

负责审阅并实现新功能的成员。

<table><tbody><tr><td align="center" valign="top" width="11%">
<a href="https://github.com/aladdin-add">
<img src="https://github.com/aladdin-add.png?s=75" width="75" height="75" alt="唯然's Avatar"><br />
唯然
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/snitin315">
<img src="https://github.com/snitin315.png?s=75" width="75" height="75" alt="Nitin Kumar's Avatar"><br />
Nitin Kumar
</a>
</td></tr></tbody></table>

### 提交者

负责审阅和修复 bug 并协助分类整理 issue 的成员。

<table><tbody><tr><td align="center" valign="top" width="11%">
<a href="https://github.com/DMartens">
<img src="https://github.com/DMartens.png?s=75" width="75" height="75" alt="fnx's Avatar"><br />
fnx
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/SwetaTanwar">
<img src="https://github.com/SwetaTanwar.png?s=75" width="75" height="75" alt="Sweta Tanwar's Avatar"><br />
Sweta Tanwar
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/Tanujkanti4441">
<img src="https://github.com/Tanujkanti4441.png?s=75" width="75" height="75" alt="Tanuj Kanti's Avatar"><br />
Tanuj Kanti
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/lumirlumir">
<img src="https://github.com/lumirlumir.png?s=75" width="75" height="75" alt="lumir's Avatar"><br />
lumir
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/Pixel998">
<img src="https://github.com/Pixel998.png?s=75" width="75" height="75" alt="Pixel's Avatar"><br />
Pixel
</a>
</td></tr></tbody></table>

### 官网团队

专注于维护 eslint.org 的团队成员。

<table><tbody><tr><td align="center" valign="top" width="11%">
<a href="https://github.com/amareshsm">
<img src="https://github.com/amareshsm.png?s=75" width="75" height="75" alt="Amaresh  S M's Avatar"><br />
Amaresh  S M
</a>
</td><td align="center" valign="top" width="11%">
<a href="https://github.com/kecrily">
<img src="https://github.com/kecrily.png?s=75" width="75" height="75" alt="Percy Ma's Avatar"><br />
Percy Ma
</a>
</td></tr></tbody></table>

<!--teamend-->

<!-- NOTE: This section is autogenerated. Do not manually edit.-->
<!--sponsorsstart-->

<a id="sponsors"></a>
## 赞助商

以下公司、组织和个人支持 ESLint 的持续维护与开发。[成为赞助商](https://eslint.org/donate)，即可将你的徽标展示在我们的 README 和[官网](https://eslint.org/sponsors)上。

<h3>金牌赞助商</h3>
<p><a href="#"><img src="https://images.opencollective.com/vite-ecosystem-fund/logo.png" alt="Vite Ecosystem Fund" height="96"></a> <a href="https://qlty.sh/"><img src="https://images.opencollective.com/qltysh/33d157d/logo.png" alt="Qlty Software" height="96"></a> <a href="https://shopify.engineering/"><img src="https://avatars.githubusercontent.com/u/8085" alt="Shopify" height="96"></a> <a href="https://www.coderabbit.ai/?utm_source=cr_org&utm_medium=github"><img src="https://avatars.githubusercontent.com/u/132028505" alt="CodeRabbit" height="96"></a> <a href="https://automattic.com"><img src="https://avatars.githubusercontent.com/u/887802" alt="Automattic" height="96"></a></p><h3>银牌赞助商</h3>
<p><a href="https://vite.dev/"><img src="https://images.opencollective.com/vite/d472863/logo.png" alt="Vite" height="64"></a> <a href="https://liftoff.io/"><img src="https://images.opencollective.com/liftoff/2d6c3b6/logo.png" alt="Liftoff" height="64"></a> <a href="https://stackblitz.com"><img src="https://avatars.githubusercontent.com/u/28635252" alt="StackBlitz" height="64"></a></p><h3>铜牌赞助商</h3>
<p><a href="https://cybozu.co.jp/"><img src="https://images.opencollective.com/cybozu/933e46d/logo.png" alt="Cybozu" height="32"></a> <a href="https://opensource.sap.com"><img src="https://avatars.githubusercontent.com/u/2531208" alt="SAP" height="32"></a> <a href="https://discord.com"><img src="https://images.opencollective.com/discordapp/f9645d9/logo.png" alt="Discord" height="32"></a> <a href="https://www.gitbook.com"><img src="https://avatars.githubusercontent.com/u/7111340" alt="GitBook" height="32"></a> <a href="https://citadel-ai.com"><img src="https://avatars.githubusercontent.com/u/75781367" alt="Citadel AI" height="32"></a> <a href="https://www.testmuai.com"><img src="https://avatars.githubusercontent.com/u/171592363" alt="TestMu AI Open Source Office (Formerly LambdaTest)" height="32"></a> <a href="https://photon.codes"><img src="https://avatars.githubusercontent.com/u/230767697" alt="Photon" height="32"></a></p>
<a id="technology-sponsors"></a>
<h3>技术赞助商</h3>
技术赞助商作为对开源生态和我们工作的贡献，允许我们免费使用其产品和服务。
<p><a href="https://netlify.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/netlify-icon.svg" alt="Netlify" height="32"></a> <a href="https://algolia.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/algolia-icon.svg" alt="Algolia" height="32"></a> <a href="https://1password.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/1password-icon.svg" alt="1Password" height="32"></a></p>

<!--sponsorsend-->

[herodevs]: https://www.herodevs.com/support/eslint-nes?utm_source=ESLintWebsite&utm_medium=ESLintWebsite&utm_campaign=ESLintNES&utm_id=ESLintNES
