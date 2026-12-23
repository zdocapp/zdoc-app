<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/logo/light.svg">
    <img alt="HyperFrames" src="docs/logo/light.svg" width="300">
  </picture>
</p>

<p align="center">
  <a href="https://skills.sh/heygen-com/hyperframes"><img src="https://img.shields.io/endpoint?style=flat&url=https%3A%2F%2Fskills.sh%2Fapi%2Fbadge%2Fheygen-com%2Fhyperframes" alt="Skills 下载量"></a>
  <a href="https://www.star-history.com/heygen-com/hyperframes"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=heygen-com/hyperframes&type=rank&theme=dark"><img alt="GitHub 热门仓库全球排名" src="https://api.star-history.com/badge?repo=heygen-com/hyperframes&type=rank" height="36"></picture></a>
  <a href="https://www.npmjs.com/package/hyperframes"><img src="https://img.shields.io/npm/v/hyperframes.svg?style=flat" alt="npm 版本"></a>
  <a href="https://www.npmjs.com/package/hyperframes"><img src="https://img.shields.io/npm/dm/hyperframes.svg?style=flat" alt="npm 下载量"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="许可证"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D22.19-brightgreen" alt="Node.js"></a>
  <a href="https://discord.gg/fzbdWyjphr"><img src="https://img.shields.io/badge/Discord-Join-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
</p>

<p align="center"><b>开源 AI 视频编辑器：创作、剪辑、复刻。</b></p>

<p align="center">编写 HTML，渲染视频，专为 Agent 打造。</p>

<p align="center">
  <a href="https://hyperframes.studio/agent?src=github-readme-top&utm_source=github&utm_medium=readme&utm_content=top"><img src="docs/readme/try-in-browser.svg" height="56" alt="在浏览器中免费试用"></a>&nbsp;&nbsp;
  <a href="https://hyperframes.studio/studio/download?src=github-readme-download-top&utm_source=github&utm_medium=readme&utm_content=download-top"><img src="docs/readme/download-app.svg" height="56" alt="下载 Mac、Windows 和 Linux 版本"></a>
</p>

<p align="center">
  <a href="https://hyperframes.heygen.com/quickstart?utm_source=github&utm_medium=readme">快速开始</a> ·
  <a href="https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme">作品展示</a> ·
  <a href="https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme">组件目录</a> ·
  <a href="https://hyperframes.heygen.com/introduction?utm_source=github&utm_medium=readme">文档</a> ·
  <a href="https://discord.gg/fzbdWyjphr">Discord</a> ·
  <a href="https://x.com/HyperFrames_">X</a> ·
  <a href="https://www.youtube.com/@HyperFrames_Official">YouTube</a>
</p>

<p align="center"><a href="https://static.heygen.ai/hyperframes-oss/site/studio-launch-nib-sf-audio.mp4"><picture><source type="image/avif" srcset="https://static.heygen.ai/hyperframes-oss/readme/2026-11/hero-studio-intro-26s-v3.avif"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/hero-studio-intro-v1.webp" width="800" alt="HyperFrames Studio AI 视频编辑器：描述想要的产品发布视频，即可获得可编辑项目，随后只需标出一个词，Agent 就会精准修改那一处"></picture></a></p>

HyperFrames 是 HeyGen 面向人类创作者和 AI Agent 打造的 AI 视频编辑器。描述你想要的视频、导入自己的素材，或复刻一支喜欢的视频，即可获得一个精细到单帧的可编辑工程：只需提出放大标题、加快剪辑节奏或更换字幕，它就会精准修改你指定的部分。

在底层，HyperFrames 是一个免费开源的框架（Apache 2.0 协议），可将 HTML、CSS、JavaScript、媒体素材及可寻帧动画（seekable animations）转化为确定性的 MP4 视频。你可以在本地通过 CLI 使用它，通过 Skills 在 Claude Code、Codex 和 Cursor 等 AI 编程 Agent 中调用它，或将其作为托管式创作工作流背后的渲染核心。无需使用 React。

## 四种使用方式

| | 最适合 | 开始使用 |
| --- | --- | --- |
| **浏览器版 HyperFrames Studio** | 所有人，零代码、无需安装。描述想要的视频或拖入素材，内置的 HyperFrames Agent 即可为你制作和剪辑。使用免费 HeyGen 账号登录即可。 | [在浏览器中免费试用](https://hyperframes.studio/agent?src=github-readme-ways-web&utm_source=github&utm_medium=readme&utm_content=ways-web) |
| **HyperFrames Studio 桌面应用** | 与网页版相同的编辑器，作为电脑本地应用运行。支持通过打字或点选画面进行剪辑，可使用内置 Agent，也可接入你自己的 Claude Code 或 Codex。 | [下载 Mac、Windows 或 Linux 版本](https://hyperframes.studio/studio/download?src=github-readme-ways-desktop&utm_source=github&utm_medium=readme&utm_content=ways-desktop)（提供免费套餐） |
| **你的编程 Agent 或 CLI** | Claude Code、Codex、Cursor、Gemini CLI 及其他 Agent，或手动使用 `hyperframes` CLI。 | `npx skills add heygen-com/hyperframes` |
| **Claude、ChatGPT 或 Grok**（测试版） | 在对话中直接制作视频，无需安装。ChatGPT 支持 Business、Enterprise 和 Edu 工作区。 | 连接 [HyperFrames by HeyGen](https://hyperframes.heygen.com/guides/mcp?utm_source=github&utm_medium=readme)，已上架 [Claude 连接器目录](https://claude.com/connectors/hyperframes-heygen) |

[HyperFrames Studio](https://hyperframes.studio/download?src=github-readme-plans-studio&utm_source=github&utm_medium=readme&utm_content=plans-studio) 在浏览器端和桌面应用中均提供免费套餐，且包含 HyperFrames Agent；新注册的网页端账号可一次性获得最高 20,000 积分。[Pro](https://hyperframes.studio/pricing?utm_source=github&utm_medium=readme&utm_content=plans-pricing) 套餐（每月 25 美元）额外提供顶级视频、图像、语音和音乐模型（HeyGen Video 1、Seedance 2.5、Lyria 3 Pro 等）以及每月 25,000 积分。

## 使用 HyperFrames 制作

<table>
<tr><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2113670541274144802"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/script-based-editing-v1.webp" width="195" alt="在 HyperFrames Studio 中通过编辑文稿来剪辑口播视频"></a><br><b>基于文稿的剪辑</b></td><td align="center" valign="bottom"><a href="https://x.com/liu8in/status/2123562606535565629"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/edit-your-own-footage-v1.webp" width="195" alt="使用 HyperFrames 将创作者自己用手机拍摄的素材剪辑成社交媒体成片"></a><br><b>剪辑自己的素材</b></td><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2112960682526490691"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/captions-v1.webp" width="195" alt="使用 HyperFrames 为口播视频添加动态字幕"></a><br><b>为视频添加字幕</b></td><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2110784695634178256"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/remake-any-video-v1.webp" width="195" alt="将一支视频重建为可编辑的 HyperFrames 项目并进行修改"></a><br><b>复刻任意视频</b></td></tr>
<tr><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/website-to-launch-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/launch-from-website-v1.webp" width="195" alt="使用 HyperFrames 根据公司官网生成的产品发布视频"></a><br><b>基于官网生成发布视频</b></td><td align="center" valign="bottom"><a href="https://x.com/WaterrrMiao/status/2114585876160455057"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/faceless-explainer-v1.webp" width="195" alt="使用 HyperFrames 制作的无人出镜 YouTube 科普视频"></a><br><b>无人出镜科普视频</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/readme/2026-11/films/flat-cartoon-explainer-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/flat-cartoon-explainer-v1.webp" width="195" alt="使用 HyperFrames 制作的关于太阳的扁平卡通科普视频"></a><br><b>扁平卡通科普</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/real-ui-newspaper-1969-v2.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/real-ui-newspaper-v1.webp" width="195" alt="使用 HyperFrames 基于 1969 年真实报纸头版制作的动态图形"></a><br><b>真实界面动态图形</b></td></tr>
<tr><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/cartoon-frameys-launch-one-take-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/3d-one-take-trailer-v1.webp" width="195" alt="使用 HyperFrames 制作的 3D 一镜到底发布预告片"></a><br><b>3D 一镜到底预告片</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/readme/2026-11/films/3d-type-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/3d-type-v1.webp" width="195" alt="使用 HyperFrames 制作的动态 3D 字体排版"></a><br><b>3D 动态字体</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/remotion-to-hyperframes-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/remotion-ported-voxels-v1.webp" width="195" alt="迁移至 HyperFrames 的 3D 体素 Remotion 项目"></a><br><b>Remotion 项目迁移</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/generative-replica-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/generative-motion-v1.webp" width="195" alt="使用 HyperFrames 制作的生成式动态设计"></a><br><b>生成式动态设计</b></td></tr>
</table>

点击任意片段即可有声观看。

## 你可以制作什么

| 视频类型 | 实现方式 |
| --- | --- |
| 使用自己的手机素材制作 TikTok 和 Instagram 品牌 UGC 视频：字幕、配乐、吸睛文案，快速响应客户修改 | Studio 桌面应用：拖入素材，随后通过打字或点选进行剪辑 |
| 视频播客节目：对齐多机位录制素材、自动切换至发言人画面、音频降噪优化并添加字幕 | Studio 桌面应用的播客剪辑功能 |
| 基于你的网站或录屏制作产品演示、教程、发布视频和功能公告 | 将网址粘贴到 Studio 应用中，或直接让你的 Agent 生成 |
| 基于主题、脚本或配音制作科普讲解与无人出镜 YouTube 系列视频 | 直接向 Agent 提出需求；使用 [`/style-sampling`](skills/style-sampling) 套用五种经过验证的系列风格 |
| 复刻一支喜欢的视频，再改造成你自己的作品 | [`/reverse-any-video`](skills/reverse-any-video) |
| 带有动态字幕、贴片叠加和背景音乐的社交媒体视频 | 结合[组件目录](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme)使用 [`/hyperframes`](skills/hyperframes) |
| 数据可视化、动态排名图表和地图动画 | 组件目录中的图表与地图模块 |
| 带有动态代码 Diff、旁白解说与字幕的 PR 导览和更新日志视频 | 让你的 Agent 读取对应的 Pull Request |
| 文档转视频及网站导览讲解视频 | 将文档或链接提供给你的 Agent |
| 用代码替代 After Effects 制作动态图形，并复用于自动化内容流水线 | CLI、云端渲染或 AWS Lambda |
| 支持演讲者模式的演示文稿 | [`/slideshow`](skills/slideshow) |
| 基于 Figma 设计稿生成动效 | [`/figma`](skills/figma) |
| 迁移现有的 Remotion 项目 | [`/remotion-to-hyperframes`](skills/remotion-to-hyperframes) |

按场景浏览：[AI 视频编辑器](https://hyperframes.heygen.com/tools/ai-video-editor?utm_source=github&utm_medium=readme) · [动态字幕](https://hyperframes.heygen.com/tools/animated-captions?utm_source=github&utm_medium=readme) · [视频加文字](https://hyperframes.heygen.com/tools/add-text-to-video?utm_source=github&utm_medium=readme) · [AI 动态图形](https://hyperframes.heygen.com/tools/ai-motion-graphics?utm_source=github&utm_medium=readme) · [HTML 转 MP4](https://hyperframes.heygen.com/tools/html-to-video?utm_source=github&utm_medium=readme) · [Lottie 转 MP4](https://hyperframes.heygen.com/tools/lottie-to-mp4?utm_source=github&utm_medium=readme) · [SVG 转 MP4](https://hyperframes.heygen.com/tools/svg-animation-to-mp4?utm_source=github&utm_medium=readme)

**社区技能**（[hyperframes-community-skills](https://github.com/heygen-com/hyperframes-community-skills)，由社区维护，使用前请自行审查）：`camera-3d-captions`（环绕演讲者的 3D 字幕）、`vox-explainer`（拼贴风科普讲解）、`p5-paint-animation`（手写与绘画渐现效果）、`prod-by-claude`（实时编码音乐视频）、`session-story` 与 `day-in-my-life`（将你的 Agent 会话拍成短片）、`duo`（双屏手机分屏梗图）、`x-posting-license`（为任意 X 账号生成证件卡风格视频）。

## 开发者快速开始

正在使用 Claude Code、Codex、Cursor 或其他编程 Agent？只需安装一次 Skills，之后直接让你的 Agent 制作视频即可。

### 为你的编程 Agent 安装 Skills（推荐）

```bash
npx skills add heygen-com/hyperframes     # pick "Core Skills" in the picker
# or, with no picker (scripts, CI):
npx hyperframes skills update
```

然后试试这条提示词：*使用 `/hyperframes`，创建一个 10 秒的产品介绍视频，包含淡入标题、背景视频和柔和的背景音乐。*

### Agent 技能市场

主入口文件：[`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json)。将任意支持读取该文件的 Agent 指向本仓库，然后安装 `hyperframes@hyperframes` 即可。仓库中也附带了 Claude Code 和 Codex 专用的清单文件，但使用通用市场路径时并非必需。

```bash
# Agents that use .agents/plugins/marketplace.json:
# add heygen-com/hyperframes as a marketplace, then install hyperframes@hyperframes

# Claude Code
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

# Codex
codex plugin marketplace add heygen-com/hyperframes
codex plugin add hyperframes@hyperframes
```

Cursor、Gemini CLI、Copilot 以及更新方式请参阅[插件指南](https://hyperframes.heygen.com/guides/plugins?utm_source=github&utm_medium=readme)。

### 手动使用 CLI

```bash
npx hyperframes init my-video
cd my-video
npx hyperframes preview      # live preview in the browser
npx hyperframes render       # render to MP4
```

环境要求：Node.js 22.19+ 和 FFmpeg。可通过 `hyperframes cloud render` 进行云端渲染，或部署至你自己的 [AWS Lambda](https://hyperframes.heygen.com/deploy/aws-lambda?utm_source=github&utm_medium=readme)。

<details>
<summary>Skill 安装选项、更新及核心技能集（完整详情）</summary>

### Claude Code 插件更新

要为 **hyperframes** 技能市场开启自动更新，请在项目目录的终端中运行 `claude`。在 Claude Code 的终端界面中执行 `/plugin`，然后依次选择 **Marketplaces** → **hyperframes** → **Enable auto-update**。完成后即可使用 `/hyperframes:hyperframes`。关于 Copilot、VS Code、Cursor、Gemini CLI、更新与迁移说明，请参阅[插件指南](docs/guides/plugins.mdx)。

### 独立 Skills（含 OpenCode）

> 选择器打开时默认不勾选任何项目——你只需要选择 **Core Skills** 分组即可；`/slideshow`、`/remotion-to-hyperframes`、`/figma` 和 `/agent-wrapped` 可按需安装。在无交互选择器的环境（如脚本或 CI 任务）中，`npx hyperframes skills update` 会精确安装核心技能集，而 `skills add --all` 则会安装全部 10 个已发布的 Skills（含社区技能）。位于 `.claude/skills` / `.agents/skills` 下的 6 个仓库内部 Skills 默认会被排除。`npx hyperframes skills` 会安装除社区技能以外的所有已发布 Skills；社区技能（例如 `/agent-wrapped`）可按名称单独安装：`npx hyperframes skills update agent-wrapped`。
>
> `skills add` 会拉取 skills.sh 注册表中的快照，可能会比 `main` 分支滞后数小时。而 `npx hyperframes skills update` 会从与你当前 CLI 版本匹配的发布标签安装 Skills，从而保证 Skills 与运行它们的 CLI 版本一致。

请在你的视频项目目录中执行项目级本地安装。如果你位于 HyperFrames 源码仓库检出目录内，请改用 `npx hyperframes skills update` 进行全局安装：项目级本地安装路径可能会与 Git 跟踪的 `skills/` 源码目录重叠，从而覆盖未提交的修改。详见[贡献者环境配置](CONTRIBUTING.md#getting-started)。

</details>

这些 Skills 教会 Agent 完整的 HyperFrames 生产闭环：规划视频、编写合规 HTML、接入可寻帧动画、添加媒体素材、代码检查（lint）、预览以及渲染。它们兼容 Claude Code、Codex、Cursor、Gemini CLI、IBM Bob 及其他支持 Skills 的编程 Agent。

### 分享视频以供审阅

先执行 `npx hyperframes auth login` 登录，然后运行 `npx hyperframes share` 选择谁可以打开渲染后的审阅链接。当修改需要发布为新版本时使用 `share --update`，需要调整网页端设置时使用 `share --manage`。CLI 与桌面端共用同一套分享系统，每个工作区享有 5 个免费项目额度。此前通过旧版发布的链接仍可正常访问。

## 技能（Skills）

HyperFrames 内置 10 个 Skills。只需提出你的需求即可制作任意视频；`/hyperframes` 技能承载了核心渲染规范以及各类参考文档（成片、字幕、叠加层、动效、视觉风格），请先阅读它。

下方的**核心技能集**即 `npx hyperframes skills update` 默认安装的内容，也是选择器中的“Core Skills”。如需单独安装某个技能，运行 `npx skills add heygen-com/hyperframes --skill <name>`；如需安装全部 10 个技能，可加上 `--all`。以非交互模式或由 Agent 运行不带 `--skill` 参数的 `npx skills add` 时，将默认安装全部 10 个技能。`npx hyperframes init` 仅在缺失核心技能集时才会补充安装，绝不会修改你已有的技能；按需技能可通过 `npx hyperframes skills update <name>` 安装。

### 核心技能集

| 技能 | 适用场景 |
| --- | --- |
| `/hyperframes` | 任何使用 HyperFrames（将 HTML 渲染为视频）来制作、编辑、添加动画或渲染视频、动态图形、字幕或叠加层的请求均应**首先阅读**。包含渲染规范与工作流闭环，并指引查阅画幅格式、动效、视觉风格、字幕、完整成片与分镜脚本等参考文档。 |
| `/hyperframes-cli` | 按任务分类的 HyperFrames CLI 指南——脚手架初始化、校验、抽帧查看、时间轴编辑、预览、本地或云端渲染、分享、项目历史——以及如何解析 CLI 的 JSON 输出并从构建或渲染失败中恢复。 |
| `/hyperframes-registry` | 约 450 个可作为源码直接安装的现成模块与组件——转场、叠加层、标题、动态字体、字幕、图表、地图、3D 效果、镜头运动。在手写任何常见视觉元素前应优先使用；同样适用于 `hyperframes add` 和 `catalog`。 |
| `/media-use` | 借助 HeyGen 或免费本地工具获取或生成视频所需的各类媒体素材——音乐、音效、图片、图标、Logo、配音、数字人及生成式视频、字幕转写、抠图、调色与画面风格——并进行音轨混音。也适用于修复偏暗、发灰或平淡的画面素材。 |
| `/reverse-any-video` | 将任意视频文件（动态图形、口播视频、实拍画面、AI 生成素材）重建为可编辑的 HyperFrames 项目，并与原视频逐帧比对校验。 |
| `/style-sampling` | 使用五种经过验证的风格围绕你的主题制作新一期视频：Collage Explainer（拼贴科普）、Finance Explainer（财经科普）、Animated Science Explainer（动画科学科普）、3D Brand Explainer（3D 品牌科普）、3D True Crime（3D 真实罪案）。 |

### 按需安装

| 技能 | 适用场景 |
| --- | --- |
| `/figma` | 将 Figma 内容引入视频——导出的视觉素材、品牌设计 Token、组件、重构为动效的分镜画板、着色器及连接器辅助动效。当你粘贴 figma.com 链接时使用。 |
| `/slideshow` | 制作演示文稿、融资路演 Deck 或交互式幻灯片——独立页面、分步显现、分支跳转、热点导航及带演讲者备注的演示模式。输出为可交互浏览的演示文稿，而非渲染后的 MP4。 |
| `/remotion-to-hyperframes` | 将现有的视频代码或素材迁移至 HyperFrames（优先支持 Remotion；同时支持 Motion Canvas、Lottie、Three.js、Canvas 及其他工具的渲染产物），并进行逐帧校验。 |
| `/agent-wrapped` | 根据你的 Claude Code、Codex 或 ChatGPT 使用记录生成个人年度回顾短片（Wrapped）。 |

社区技能存放在 [`skills/community/`](skills/community) 目录下，支持按需安装：它们不包含在插件包内，可通过 `npx hyperframes skills update <name>` 单独安装。

关于视觉设计交付工作流，请参阅 [Claude Design 指南](https://hyperframes.heygen.com/guides/design-tools?utm_source=github&utm_medium=readme#start-from-claude-design-or-open-design)和 [Open Design 指南](https://hyperframes.heygen.com/guides/design-tools?utm_source=github&utm_medium=readme#start-from-claude-design-or-open-design)。

更多社区作品：[hyperframes-community-skills](https://github.com/heygen-com/hyperframes-community-skills)。

## Frame.md

**frame.md —— 让你的设计系统为视频做好准备。**

每个品牌都有一份 `design.md`，但它们都不是为镜头画面而写的。`frame.md` 正是缺失的那一层转换桥梁：它读取你面向网页端的设计规范，并将其转换为面向视频画面的规范——保留相同的 Design Tokens 与设计规则，但重新表述为让 AI Agent 无需猜测尺寸比例、也不会误用网页控件样式就能直接编排宣传视频的语言。

最终输出是一份你的整个工具链都能读取的 `DESIGN.md` 超集。原子规范神圣不可侵犯，构图编排保持自由，具体数值由脚本驱动。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/biennale-yellow?utm_source=github&utm_medium=readme&utm_content=framemd-biennale-yellow"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/biennale-yellow.png" alt="Biennale Yellow" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/biennale-yellow?utm_source=github&utm_medium=readme&utm_content=framemd-biennale-yellow">Biennale Yellow</a></b>
    </td>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/blockframe?utm_source=github&utm_medium=readme&utm_content=framemd-blockframe"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/blockframe.png" alt="BlockFrame" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/blockframe?utm_source=github&utm_medium=readme&utm_content=framemd-blockframe">BlockFrame</a></b>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/blue-professional?utm_source=github&utm_medium=readme&utm_content=framemd-blue-professional"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/blue-professional.png" alt="Blue Professional" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/blue-professional?utm_source=github&utm_medium=readme&utm_content=framemd-blue-professional">Blue Professional</a></b>
    </td>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/bold-poster?utm_source=github&utm_medium=readme&utm_content=framemd-bold-poster"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/bold-poster.png" alt="Bold Poster" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/bold-poster?utm_source=github&utm_medium=readme&utm_content=framemd-bold-poster">Bold Poster</a></b>
    </td>
  </tr>
</table>

前往 [hyperframes.studio/design](https://hyperframes.studio/design?utm_source=github&utm_medium=readme&utm_content=framemd-all) 浏览并二次创作所有模板。

## 工作原理

用 HTML 定义视频，通过 `data-*` 属性指定时间轴与轨道，并结合 GSAP、CSS、Lottie、Three.js、Anime.js、WAAPI 或自定义帧适配器实现可寻帧动画。

```html
<div id="stage" data-composition-id="launch" data-start="0" data-width="1920" data-height="1080">
  <video
    class="clip"
    data-start="0"
    data-duration="6"
    data-track-index="0"
    src="intro.mp4"
    muted
    playsinline
  ></video>

  <h1 id="title" class="clip" data-start="1" data-duration="4" data-track-index="1">Launch day</h1>

  <audio
    data-start="0"
    data-duration="6"
    data-track-index="2"
    data-volume="0.5"
    src="music.wav"
  ></audio>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.from("#title", { opacity: 0, y: 40, duration: 0.8 }, 1);
    window.__timelines = window.__timelines || {};
    window.__timelines.launch = tl;
  </script>
</div>
```

在浏览器中即时预览，并在本地或 Docker 中完成渲染。渲染器会在无头 Chrome（headless Chrome）中逐帧定位画面，并通过 FFmpeg 编码输出，因此相同的输入必定生成完全一致的视频。

## 为什么选择 HyperFrames？

- **HTML 原生：** 使用 HTML、CSS 和 JavaScript 以编程方式制作视频；合成工程就是带有 `data-*` 属性的 HTML 文件。不强制依赖 React，也无专有时间轴格式。
- **对 Agent 友好：** AI Agent 本身就擅长编写 HTML，且 CLI 默认采用非交互模式。
- **确定性渲染：** 相同的输入对应相同的每一帧和相同的输出，专为 CI、回归测试与自动化渲染构建。
- **无需构建步骤：** 一个 `index.html` 合成文件开箱即播，可直接在浏览器中预览。
- **基于适配器的动画体系：** 自由接入 GSAP、CSS 动画、Lottie、Three.js、Anime.js、WAAPI 或自定义运行时。
- **开源免费：** 采用 Apache 2.0 许可证，无按次渲染收费或商用门槛。

## HyperFrames 与 Remotion 对比

HyperFrames 受到 [Remotion](https://www.remotion.dev) 的启发。两者都使用无头 Chrome 和 FFmpeg 渲染视频，核心差异在于创作模型：Remotion 选择了 React 组件，而 HyperFrames 选择了人类与 Agent 都能轻松编写的纯 HTML。

| | **HyperFrames** | **Remotion** |
| --- | --- | --- |
| 创作方式 | HTML + CSS + 可寻帧动画 | React 组件 |
| 构建步骤 | 无需构建；`index.html` 直接可播放 | 需要打包构建工具（Bundler） |
| Agent 协作交付 | 纯 HTML 文件 | JSX / React 项目 |
| 第三方动画库时钟 | 通过适配器实现可寻帧、帧级精准控制 | 基于真实时钟（wall-clock）的动画模式需额外处理 |
| 分布式渲染 | 支持本地与 AWS Lambda 渲染路径 | Remotion Lambda，成熟的云端渲染器 |
| 许可证 | Apache 2.0 | 源码可用的 Remotion License |

阅读完整对比请参阅 [HyperFrames vs Remotion 指南](https://hyperframes.heygen.com/guides/hyperframes-vs-remotion?utm_source=github&utm_medium=readme)，或查看[并排对比页面](https://hyperframes.heygen.com/vs/remotion?utm_source=github&utm_medium=readme)。

## 组件目录

安装开箱即用的模块与组件：

```bash
npx hyperframes add flash-through-white   # shader transition
npx hyperframes add instagram-follow      # social overlay
npx hyperframes add data-chart            # animated chart
```

前往 [hyperframes.heygen.com/catalog](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme) 浏览全部组件目录。

## HyperFrames 技术栈

HyperFrames 既是开源渲染引擎，也是围绕 HTML 原生视频创作持续壮大的工具生态。

| 模块 | 状态 | 功能说明 |
| --- | --- | --- |
| CLI | 已可用 | 初始化、预览、检查、调试与渲染本地视频项目 |
| Core / Engine / Producer | 已可用 | 解析合成工程、驱动无头 Chrome、编码视频及混音处理 |
| 组件目录（Catalog） | 已可用 | 面向转场、叠加层、字幕、图表、地图与特效的可复用模块和组件 |
| Agent Skills | 已可用 | 向编程 Agent 传授通用 Web 文档未涵盖的视频制作模式 |
| 浏览器编辑器（`hyperframes preview`） | 已可用，持续演进 | 在浏览器中预览和编辑合成工程：画布、时间轴、关键帧 |
| AWS Lambda 渲染 | 已可用 | 部署分布式渲染栈，从个人电脑或 CI 触发云端渲染 |
| [hyperframes.studio](https://hyperframes.studio/?utm_source=github&utm_medium=readme&utm_content=stack-studio) | 已可用 | 浏览器版以及 Mac、Windows 和 Linux 桌面版 HyperFrames Studio、套餐计划与社区 |
| [frame.md](https://hyperframes.studio/design?utm_source=github&utm_medium=readme&utm_content=stack-framemd) | 已可用 | 将你的设计系统转换为面向镜头的规范——供 Agent 编排视频的 DESIGN.md 超集 |

## 核心包

| 包名 | 说明 |
| --- | --- |
| [`hyperframes`](packages/cli) | 用于创建、预览、检查和渲染合成工程的 CLI 工具 |
| [`@hyperframes/core`](packages/core) | 类型定义、解析器、生成器、代码检查器、运行时与帧适配器 |
| [`@hyperframes/engine`](packages/engine) | 基于 Puppeteer 与 FFmpeg 的可寻帧页面转视频捕获引擎 |
| [`@hyperframes/producer`](packages/producer) | 涵盖画面捕获、编码与音频混音的完整渲染流水线 |
| [`@hyperframes/studio`](packages/studio) | 基于浏览器的合成编辑器界面 |
| [`@hyperframes/player`](packages/player) | 可嵌入式的 `<hyperframes-player>` Web Component 播放器 |
| [`@hyperframes/shader-transitions`](packages/shader-transitions) | 适用于合成工程的 WebGL 着色器转场效果 |
| [`@hyperframes/aws-lambda`](packages/aws-lambda) | 用于分布式渲染的 AWS Lambda SDK 与部署接口 |

## 文档

完整文档：[hyperframes.heygen.com/introduction](https://hyperframes.heygen.com/introduction?utm_source=github&utm_medium=readme)

- [快速开始](https://hyperframes.heygen.com/quickstart?utm_source=github&utm_medium=readme)
- [作品展示](https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme)
- [使用指南](https://hyperframes.heygen.com/guides/gsap-animation?utm_source=github&utm_medium=readme)
- [API 参考](https://hyperframes.heygen.com/packages/core?utm_source=github&utm_medium=readme)
- [组件目录](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme)
- [示例](https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme)
- [AWS Lambda 渲染](https://hyperframes.heygen.com/deploy/aws-lambda?utm_source=github&utm_medium=readme)
- [隐私与遥测](https://hyperframes.heygen.com/privacy?utm_source=github&utm_medium=readme)

## 社区

HyperFrames 已在 [HeyGen](https://www.heygen.com?utm_source=github&utm_medium=readme) 投入生产使用，并拥有来自 [tldraw](https://tldraw.com)、[TanStack](https://tanstack.com) 等团队的社区案例，更多信息见 [ADOPTERS.md](ADOPTERS.md)。如果你的团队也在使用 HyperFrames，欢迎提交 PR。

- 提问与交流：[Discord](https://discord.gg/fzbdWyjphr)
- 缺陷反馈与功能建议：[GitHub Issues](https://github.com/heygen-com/hyperframes/issues)
- 用户调研：[预约与 HyperFrames 团队的 30 分钟轻松交流](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2cSpKoDgmcmRrgekrnrgqmvPT8W6F2Zg6e7MY7IJqaZKwpn_I0NdTHkN390iguMepE_NVg8ezb?gv=true) —— 无需提前准备，也无任何推销
- 安全漏洞报告：[SECURITY.md](SECURITY.md)
- 参与贡献：[CONTRIBUTING.md](CONTRIBUTING.md)
- 关注动态：[X](https://x.com/HyperFrames_) · [YouTube](https://www.youtube.com/@HyperFrames_Official)

[![Star History Chart](https://api.star-history.com/svg?repos=heygen-com/hyperframes&type=Date)](https://www.star-history.com/#heygen-com/hyperframes&Date)

## 开发说明

本仓库使用 [Git LFS](https://git-lfs.com) 存储位于 `packages/producer/tests/**/output.mp4` 下的回归测试黄金基准文件（约 240 MB 的 `.mp4` 文件）。如果你需要克隆完整仓库进行开发，请先安装 Git LFS：

```bash
# macOS
brew install git-lfs

# Ubuntu / Debian
sudo apt install git-lfs

# Windows
winget install GitHub.GitLFS

# Then, once per machine
git lfs install
```

如果你只需要源码文件，可以跳过 LFS 内容：

```bash
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/heygen-com/hyperframes.git
```

## 许可证

[Apache 2.0](LICENSE)
