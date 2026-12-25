# Transitions.dev

Transitions.dev 是一个可复用 CSS 过渡动效的交互式合集。首页上的每张卡片都演示了一种不同的交互模式，并附带可直接复制、可移植的 CSS 代码片段。

[在线动效库](https://transitions.dev/library.html) · [面向编程智能体的参考文档](https://transitions.dev/llms.txt) · [Agent Skill](https://transitions.dev/skill.html) · [Motion Agent](https://transitions.dev/agent.html) · [报告问题](https://github.com/Jakubantalik/transitions.dev/issues)

## 过渡动效列表

| # | 名称 | 展示效果 |
|---|------|----------|
| 1 | **[Card resize](https://transitions.dev/transitions/card-resize/)** | 平滑的卡片尺寸缩放过渡。 |
| 2 | **[Number pop-in](https://transitions.dev/transitions/number-pop-in/)** | 带模糊与错峰效果的数字翻转弹出。 |
| 3 | **[Notification badge](https://transitions.dev/transitions/notification-badge/)** | 对角线滑入并伴随弹性弹出。 |
| 4 | **[Text states swap](https://transitions.dev/transitions/text-states-swap/)** | 带模糊效果的文本状态切换过渡。 |
| 5 | **[Menu dropdown](https://transitions.dev/transitions/menu-dropdown/)** | 感知展开原点的下拉菜单开合过渡。 |
| 6 | **[Modal open / close](https://transitions.dev/transitions/modal-open-close/)** | 带缩放效果的弹窗打开/关闭过渡。 |
| 7 | **[Panel reveal](https://transitions.dev/transitions/panel-reveal/)** | 面板展开/收起过渡。 |
| 8 | **[Page side-by-side](https://transitions.dev/transitions/page-side-by-side/)** | 页面前进/后退的并排切换过渡。 |
| 9 | **[Icon swap](https://transitions.dev/transitions/icon-swap/)** | 带缩放与模糊效果的图标切换。 |
| 10 | **[Success check](https://transitions.dev/transitions/success-check/)** | 融合淡入、旋转、模糊、纵向轻弹与 SVG 路径绘制的确认图标。 |
| 11 | **[Avatar group hover](https://transitions.dev/transitions/avatar-group-hover/)** | 悬停的头像弹性上浮，相邻头像按衰减幅度顺次跟随。 |
| 12 | **[Error state shake](https://transitions.dev/transitions/error-state-shake/)** | 校验出错时输入框抖动，随后自动恢复至中性状态。 |

以上是前 12 个。动效库共有 66 个过渡动效（51 个免费，15 个 Pro）：[查看全部](https://transitions.dev/transitions/)。

每张卡片都配有复制按钮，可输出自包含的 CSS 片段：包含挂载在 `:root` 上的语义化 CSS 自定义属性、统一置于 `t-*` 类命名空间下的过渡规则，以及 `@media (prefers-reduced-motion: reduce)` 降级保护——你可以直接将片段粘贴到任意项目中并应用到任意组件，而无需引入演示专用的标记结构或尺寸样式。

## 使用 CLI（npm）安装

直接从终端将任意过渡动效拉取到你的项目中，无需手动复制：

```bash
npx transitions-dev add card-resize      # 免费，无需账号
npx transitions-dev add --free           # 一次性拉取所有免费过渡动效
npx transitions-dev list                 # 查看全部可用项
```

Pro 过渡动效可通过无密码浏览器登录解锁（采用设备授权流，终端中无需配置 API 密钥）：

```bash
npx transitions-dev login                # 打开浏览器确认授权码
npx transitions-dev add confetti-burst    # 拉取 Pro 版 CSS + React 代码
```

CLI 源码位于 [`cli/`](./cli)（作为公开包 `transitions-dev` 发布；`transitions-pro` 为旧包名，仅转发至此包——它不包含任何付费源码，Pro 配方均通过鉴权 API 拉取）。

## 作为 Agent Skill 使用

同一套过渡动效也打包成了可安装的 Agent Skill，让 AI 编程工具（Cursor、Claude Code、Codex 等）能够直接在你的项目中应用这些动效。

```bash
npx skills add Jakubantalik/transitions.dev
```

Skill 源码位于 [`skills/transitions-dev/`](./skills/transitions-dev)——包含 `SKILL.md`、54 份逐项过渡参考文件（`01-card-resize.md` … `54-table-sort-reorder.md`）以及 `_root.css`（独立的通用安装样式块）。

同一条命令还会安装 [`skills/transitions-ui-generation/`](./skills/transitions-ui-generation)：它能让任意 UI 呈现出如同正由智能体实时生成般的视觉效果。系统会先依据元素自身结构绘制点状线框，再逐步显现真实 UI。它提供 `skeleton` 与 `skeleton-texts` 两种模式（后者附带智能体日志、正在编写的动效 CSS 与步骤行），以及一套零依赖、适配任意框架的运行时。可通过 [`demo.html`](./skills/transitions-ui-generation/demo.html) 预览。

除组件（`ui`，默认模式）外，它还针对大标题与图片提供了多种变体：`text`（沿标题每个字形的真实轮廓以点阵描摹后淡入）、`small-text`（以点状线扫过每一行文字）、`image`（先勾勒照片明暗草图、再呈现像素半调网点与彩色点阵，最后显现原图）以及 `auto`（在同一区块中自动组合全部效果）。可通过 [`demo-text.html`](./skills/transitions-ui-generation/demo-text.html) 与 [`demo-editorial.html`](./skills/transitions-ui-generation/demo-editorial.html) 预览。此外，`transform` 可将一版 UI 流畅变形为新版 UI（每个部件在生成特效下移动并缩放至新位置，新增部件被描摹引入，移除部件逐渐消散）：[`demo-transform.html`](./skills/transitions-ui-generation/demo-transform.html)。针对已呈现在屏幕上的 UI，`scan` 会依据其自身布局生成点阵光带扫过界面，`analyze` 用带标签的方框追踪各个部件，而 `generation` 则是采用更细腻点阵、直接淡入真实 UI 的组件变体；这三种效果均可在 [`demo.html`](./skills/transitions-ui-generation/demo.html) 中体验。

该 Skill 由 `index.html` 自动生成，确保代码片段始终与展示站点的演示效果保持一致。编辑源站点后可重新运行：

```bash
npm run build
```

`build/extract.mjs` 会从 `index.html` 解析出 `PROTO_TEMPLATES` 与 `:root { --pX-* }` 样式块，并依据 `build/templates/` 中的模板重新渲染 `skills/transitions-dev/` 下的所有文件。

## Refine 工具

**Refine** 是该 Skill 的实时智能体协作配套工具。一条命令即可在运行中的应用上叠加时间轴与 Refine 面板——无需 `npm install`，也无需自行修改源码——每次点击“Refine”都会让你的编程智能体将选中的 CSS/Motion 过渡动效对齐到 transitions.dev 的动效 Token（或直接替换为库中的过渡动效）。建议结果会以右侧滑入面板的形式呈现，你可以自由挑选并以实时、可撤销的覆盖样式应用。

```bash
# 注入面板并启动本地中继（确定性建议可立即可用）
npx transitions-refine live

# 同上，但会同时安装/接入 Cursor CLI，使中继持续通过 LLM 响应
npx transitions-refine live --llm

# 移除此前注入的 <script> 标签
npx transitions-refine stop
```

如果不加 `--llm`，你也可以在编辑器中运行 `/refine live`，用 IDE 内置智能体为面板提供支持。源码位于 [`refine/`](./refine)，以公开 npm 包 `transitions-refine` 发布。完整流程与环境变量配置请参阅 [`refine/README.md`](./refine/README.md)。

## 文件结构

- `index.html` — 主展示页，包含全部 18 种过渡动效及每张卡片的“复制 CSS”按钮。
- `prototypes.html` — 每种过渡动效的交互式演练场，支持实时调节参数（时长、位移、缓动曲线）。
- `skill.html` — Agent Skill 介绍页（包含安装说明与并排对比嵌入演示）。
- `example.html` — 弹窗演示页，提供“通用 AI 输出”与“使用 Transitions.dev Skill”的并排切换对比，作为 iframe 嵌入 `skill.html`。
- `skills/transitions-dev/` — 已发布的 Skill 包内容（供 `npx skills add` 使用）。
- `refine/` — **Refine** 工具：用于注入实时时间轴与 Refine 面板并运行本地中继的 CLI（在 npm 上以 `transitions-refine` 发布）。
- `build/extract.mjs` + `build/templates/` — 重新生成脚本，确保 Skill 内容与 `index.html` 严格同步。
- `assets/` — 图标、网站图标（favicon）与社交分享 OG 图片。
- `site.webmanifest`、`robots.txt`、`sitemap.xml` — PWA/SEO 元数据。

## 本地运行

```bash
python3 -m http.server 8765
```

然后在浏览器中打开 http://127.0.0.1:8765/。

## 许可证

你（以及为你工作的任何编程智能体）可以在不限数量的个人和商业项目中使用、修改这些过渡动效与 Skill，并将其分发给你的用户。唯一限制是：不得将本库本身作为竞品过渡动效库或工具包重新分发。配套工具（CLI、Agent、Refine）采用 MIT 许可证。详情请参阅 [LICENSE](LICENSE) 与[完整条款](https://transitions.dev/terms.html)。
