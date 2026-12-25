<div align="center">

# zdoc.app

**免费、零侵入的开源 GitHub 仓库 9 语种 README 翻译服务 — 每日自动同步。**

[官网](https://zdoc.app) · [30 秒添加你的仓库](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [通过 Issue 提交](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## 为什么开源维护者选择 zdoc.app

- **零仓库冗余** — 保持仓库与 Git 历史清爽整洁。无需维护一堆 `README_xx.md` 文件，无需审核繁杂的翻译 PR，也无需配置任何 CI 密钥。
- **每日增量同步** — 每日通过精确的 `git diff` 追踪上游 `README.md` 变更，仅更新被修改的章节，确保既有译文风格与表述长期一致。
- **免费实时阅读分析** — 每个项目页面均自带实时多语言 UV/PV 统计面板，助你直观了解全球读者来源（`简体中文`、`日本語`、`한국어`、`Español` 等）。
- **LLM 友好的 Markdown** — 读者与 AI 工具可一键复制纯净的译文 Markdown（`Copy page for LLMs`）、直接下载 `.md` 文件，或一键在 ChatGPT 中打开当前页面。
- **开放、可验证的质量** — 每一份译文文件、严格静态校验门禁以及每次更新 diff 均透明托管在本公开仓库中。

## 工作原理与质量保障

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

大多数 README 翻译机器人会将 Markdown 机械切分为碎片、插入脆弱的占位符、孤立地调用原始 LLM API，再把结果强行拼接回去——这往往会导致文档上下文断裂、复杂 HTML/表格损坏或术语前后漂移。

**zdoc.app 采取了截然不同的技术路线：**

- **Coding Agent Harness，而非原始 API 切片** — zdoc 不做机械的文本切分与拼接，而是直接在完整的 `README.md` 上运行 **Coding Agent**。凭借全文件上下文与原生文件编辑能力，它能完成外科手术级的精准翻译，在语气自然度、技术准确性和文档结构还原度上远胜孤立的 API 调用。
- **外科手术级 `git diff` 增量更新** — 当上游 README 发生变动时，zdoc 不会无故重译整篇文档，而是精确分析 `git diff`，仅更新改动的段落、标题或表格行，让已经验证过的译文保持稳定。
- **严格的结构与术语保护** — 围栏代码块、行内代码、CLI 命令、文件路径、徽章、HTML 布局（`<details>`、`<picture>`、`<table>`）、GitHub Callouts（`[!NOTE]`、`[!TIP]`、`[!WARNING]` 等）以及仓库专属的 `preserve_terms` 均受到严格保护。相对链接与图片会在构建阶段自动解析，确保展示不出错。
- **确定性零警告质量门禁** — 任何更新上线前，每个语种文件都必须以 **0 错误、0 警告** 通过 `validate.mjs --strict` 校验：全面检查源文件提交 SHA 对齐、代码块围栏配对平衡、1:1 URL 一致性（零篡改、零遗漏链接）、GitHub Callout 数量、目标文字体系完整性、截断防护，以及零 AI 前言或占位符残留。

## 内置阅读分析

无需埋点脚本，也无需注册账号——每个已收录仓库均自动配备阅读分析，让你清楚看到哪些地区与语种的读者正在阅读你的文档：

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="zdoc.app 阅读分析仪表盘，展示实时在线读者、30 天多语言访问趋势以及各语种分布" width="780" />
</p>

## 支持语言（9 种）

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## 由 zdoc.app 驱动的精选项目

| 仓库 | Stars | 在线预览（全部 8 种目标译文） |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## 30 秒添加你的仓库

1. 打开 **[zdoc.app/en/add](https://zdoc.app/en/add)**（或 **[zdoc.app/zh/add](https://zdoc.app/zh/add)**）并输入 `owner/repo` — 生成的代码片段会自动排除你的源 README 语言，你可以选择全部支持语言或按需挑选部分语种。
2. 将生成的 Markdown 或 HTML 语言导航栏复制到 `README.md` 顶部，并推送到默认分支。
3. 点击 **我已贴入 README，检测链接并提交收录**（英文页为 **Verify Link & Submit**），或直接点击你刚添加的任意一条 zdoc 链接 — 验证通过后，无需手动填写 Issue 表单，你的仓库将自动进入收录队列，并在每日批次中发布译文（通常 24 小时内上线）。

## 常见问题（FAQ）

**zdoc 会向我的仓库提 PR 或添加文件吗？**  
不会。zdoc 绝不会向你的仓库写入任何内容，不会发起翻译 PR，也不需要安装 GitHub App 或提供任何 Token。你只需在 `README.md` 中添加指向 `zdoc.app` 的语言导航栏即可。

**真的免费吗？**  
是的 — 对公开开源仓库 100% 免费，无需注册，无付费墙，也不需要绑定信用卡。

**更新是如何同步的？改 1 行文字会重新翻译整篇 README 吗？**  
zdoc 每日巡检已收录仓库。当你的 `README.md` 发生更新时，它会计算精确的 `git diff`，仅对变动章节执行外科手术级的增量修改，未改动部分保持原样不动。

**会破坏我的代码块、相对图片路径、徽章或复杂 HTML 吗？**  
不会。代码块、行内代码、HTML 属性、徽章与 GitHub Callouts 均受到严格保护，相对链接与图片会自动解析至你的仓库路径，且每次更新发布前都必须以 0 错误、0 警告通过 `validate.mjs --strict` 校验。

**可以只选择特定语言，或保护品牌名与专业术语吗？**  
可以。在 [zdoc.app/en/add](https://zdoc.app/en/add) 上，你可以选择全部支持语言，或仅勾选需要的语种子集 — zdoc 会自动匹配你嵌入在 README 中的语种列表。如需保留特定品牌名或技术术语不翻译（`preserve_terms`），可在提交时注明，或随时发起 Issue 告知。

**如何查看我项目的阅读分析？**  
无需埋点脚本或账号。打开你项目的任意一个 `zdoc.app` 页面，点击底部的 **查看多语言趋势（View trends）**，即可查看实时在线读者以及按语种细分的 7 天 / 30 天访问趋势。

**如何反馈翻译问题或退出收录？**  
所有译文文件均公开托管在本仓库中 — 欢迎随时发起 Issue 或提交 PR 来润色任何表述。如果你日后想退出收录，只需从 `README.md` 中移除 zdoc 链接即可，零绑定、零门槛。
