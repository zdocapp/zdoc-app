<a name="top"></a>
<h1 align="center">
  <img src="docs/banner.svg" width="100%" alt="Side Quests：把你不愿亲自处理的工作交给你的 Agent。">
</h1>

<div align="center">

你好，我是 Noor 👋 在我的产品管理和创业历程中，我反复遇到同样的阻碍。每遇到一次，我就会为 Claude Code 打造一个开箱即用的技能来跨过它。我把它们整理在这里，方便你也能直接拿去用，涵盖产品发布、营销、增长与预测等领域。

**免费且开源。** 一行命令即可安装，一句话就能调用。

[🚀 立即运行](#-run-one-now) · [📂 浏览全部 Side Quests](#-browse-all-side-quests) · [📦 应用](#-apps) · [➕ 添加你的 Side Quest](#-add-a-side-quest)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/noorsy/side-quests">Deutsch</a> | 
<a href="https://zdoc.app/es/noorsy/side-quests">Español</a> | 
<a href="https://zdoc.app/fr/noorsy/side-quests">Français</a> | 
<a href="https://zdoc.app/ja/noorsy/side-quests">日本語</a> | 
<a href="https://zdoc.app/ko/noorsy/side-quests">한국어</a> | 
<a href="https://zdoc.app/pt/noorsy/side-quests">Português</a> | 
<a href="https://zdoc.app/ru/noorsy/side-quests">Русский</a> | 
<a href="https://zdoc.app/zh/noorsy/side-quests">中文</a>

</div>

## 精选 Side Quests

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="launch-video/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/pile.gif" alt="产品发布视频：问题不断堆积，随后产品逐一解决"></a><br>
      <a href="launch-video/"><sub><b>Launch Video（发布视频）</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="product-walkthrough/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/walkthrough.gif" alt="带有缩放、点击标记与字幕的 Web 应用旁白演示"></a><br>
      <a href="product-walkthrough/"><sub><b>Product Walkthrough / Tutorials（产品演示 / 教程）</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://github.com/noorsy/foresight"><img src="docs/foresight-card.svg" alt="Foresight 为每条记录给出概率评分、分级区间及核心原因"></a><br>
      <a href="https://github.com/noorsy/foresight"><sub><b>Foresight</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 立即运行

在 Claude Code 中添加技能合集，然后安装你想要的 Side Quest：

```
/plugin marketplace add noorsy/side-quests
/plugin install launch-video@side-quests
```

接着直接对它说：*“make a launch video for mysite.com”*（为 mysite.com 制作一段发布视频）

全部配置到此完成，Side Quest 所需的任何依赖都会随之一并安装。

更偏好使用 [skills](https://www.skills.sh) 安装器？运行以下命令即可添加本仓库中的 Side Quests：

```
npx skills add noorsy/side-quests
```

视频和文章类技能还需要 Clapper 插件，而该安装方式不会自动安装它；运行技能时会自动提示如何添加。

## 📂 浏览全部 Side Quests

### 🎬 展示你的产品

*用视频和文章讲清楚你打造的产品，适用于产品发布、功能演示、帮助中心或新成员入职引导。*

*   [🚀 Launch Video](launch-video/) - 将你的产品网站转化为 30 到 60 秒发布视频的技能。例如，只需提供网站地址，它便会读取站点内容、撰写包含吸睛开场、痛点与解决方案的故事脚本，并按你自己的配色、字体和 Logo 生成动画场景，同时配好音乐与音效。适合用于产品发布、宣发帖以及官网首页<br><img src="https://img.shields.io/badge/product_launch-475569?style=for-the-badge" alt="product launch"> <img src="https://img.shields.io/badge/product_hunt_launch_demo-475569?style=for-the-badge" alt="product hunt launch demo"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">
*   [🧭 Product Walkthrough / Tutorials](product-walkthrough/) - 录制你的 Web 应用并将其转化为带旁白视频的技能：既可以制作完整产品导览，也可以针对单个任务制作操作教程。例如，提供应用地址并输入“如何邀请团队成员”，由你亲自完成登录后，它会自动摸索操作步骤、录制过程，并加上配音、局部缩放、点击标记、字幕和章节。适合用于新手引导、帮助文档和产品演示<br><img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/help_docs-475569?style=for-the-badge" alt="help docs"> <img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Clueso-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Clueso"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde"> <img src="https://img.shields.io/badge/Supademo-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Supademo"> <img src="https://img.shields.io/badge/Arcade-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Arcade"> <img src="https://img.shields.io/badge/Trupeer-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Trupeer">
*   [📝 Help Articles / How-to Guides](help-articles/) - 针对 Web 应用中的某项任务撰写帮助文章、操作指南、更新日志、发布说明或培训手册的技能，并为每一步配好带框选和编号的截图。例如，提供应用地址并输入“如何邀请团队成员”，由你自行登录后，它会自动走通流程、录制操作，并根据屏幕上的实际过程撰写文章。若再提供需求文档或笔记，它还会补充背景原因、限制条件和后续步骤。适合用于帮助中心、用户引导和发布说明<br><img src="https://img.shields.io/badge/help_center-475569?style=for-the-badge" alt="help center"> <img src="https://img.shields.io/badge/documentation-475569?style=for-the-badge" alt="documentation"> <img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/release_notes-475569?style=for-the-badge" alt="release notes"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Scribe-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Scribe"> <img src="https://img.shields.io/badge/Tango-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Tango"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde">
*   [🎙️ Polish Recording](https://github.com/noorsy/polish-recording) - 在你本地电脑上将带人声的录屏优化成精致视频的技能。例如，只需说“polish ~/Desktop/demo.mov”，它就会剪掉口头禅和空白停顿、润色你的原话、用清晰的声音配合你的点击节奏重新配音，在点击引起局部画面变化时自动缩放，并将你的应用套入整洁画框中。全程零上传：语音转写和配音均在本地完成。适合用于自己录制的产品演示、版本更新与操作教程。目前仅支持英文，单段录屏最长 15 分钟<br><img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/tutorials-475569?style=for-the-badge" alt="tutorials"> <img src="https://img.shields.io/badge/product_updates-475569?style=for-the-badge" alt="product updates"> <img src="https://img.shields.io/badge/runs_locally-475569?style=for-the-badge" alt="runs locally"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">

### 📣 提升产品曝光

*找到用户已经在搜寻同类工具的地方，让你的产品出现在他们面前。*

*   [🔎 Competitor Mentions](competitor-mentions/) - 找出所有提及竞品或在“best tools to X”类搜索中排名前列的页面，并按后续行动分类整理的技能。例如，告诉它你的产品名和“Loom”，它会自动搜索 Google、逐页阅读、剔除无关页面，然后交付一张表格：可申请收录的替代工具榜单、可参与回复的讨论帖、可评论的视频以及可联系推介的作者。适合用来获取外链、评测和收录推荐。需自备 [Serper](https://serper.dev) API Key<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/outreach-475569?style=for-the-badge" alt="outreach"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   [🗂️ Directory Submissions](directory-submissions/) - 将你的产品提交至导航站、评测站点和工具合集的技能。它会根据你的官网生成一套提交资料包，先逐个检查导航站要求（免费还是付费、是否需登录、CAPTCHA 验证码、徽章要求），再在你的浏览器中逐一提交，并将每次提交结果记录到共享表格中。仅提交免费收录；涉及密码和 CAPTCHA 时会交还给你处理<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/listings-475569?style=for-the-badge" alt="listings"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   💬 Reddit Replies - 查找正在询问你所做产品方向的用户帖子，并用你的口吻起草一条有帮助的回复。*即将推出*<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/community-475569?style=for-the-badge" alt="community">

### 🔮 预测模型

*从你自己的历史数据中学习并预测接下来的走向，让你明确把时间投入在哪里最有价值。*

*   [🎯 Foresight](https://github.com/noorsy/foresight) - 把历史记录交给它学习，即可依据过往带来最佳结果的规律与特征，为新记录预测结果。例如，提供去年的客户名单以及哪些客户已付费、哪些未付费，它就能告诉你每个新客户的付费可能性。随后你可以将付费意向最高的客户分配给最优秀的专员，并对不同分组采取差异化策略。它还会指出哪些高价值客户值得深挖，以及背后的原因<br><img src="https://img.shields.io/badge/intelligence-475569?style=for-the-badge" alt="intelligence"> <img src="https://img.shields.io/badge/prediction-475569?style=for-the-badge" alt="prediction"> <img src="https://img.shields.io/badge/account_penetration-475569?style=for-the-badge" alt="account penetration"> <img src="https://img.shields.io/badge/collections-475569?style=for-the-badge" alt="collections"> <img src="https://img.shields.io/badge/sales-475569?style=for-the-badge" alt="sales"> <img src="https://img.shields.io/badge/churn-475569?style=for-the-badge" alt="churn">

## 📦 应用

*需由你自己独立运行的完整开源应用，而非技能；每个应用均维护在各自的独立仓库中。*

*   [🌐 Clapper Browser](https://github.com/TryClapper/clapper-browser) - 部署在你自己机器上的 AI Agent 开源云浏览器。它可以在单台服务器上运行多个真实的 Chrome 浏览器实例，每个实例隔离在独立的受限容器中，统一通过精简的 API 对外提供服务。你的 Agent 可像连接本地 Chrome 一样通过 Playwright 接入。一旦遇到登录、一次性验证码或 CAPTCHA，人工会收到一个实时查看链接，在自己的标签页里完成验证后，Agent 即可继续执行。无需按分钟计费，且任何浏览器数据都不会离开你的服务器。适用于产品自动化录屏、自动化测试与 QA，以及需要在 Web 应用内工作的 AI Agent<br><img src="https://img.shields.io/badge/ai_agents-475569?style=for-the-badge" alt="ai agents"> <img src="https://img.shields.io/badge/browser_automation-475569?style=for-the-badge" alt="browser automation"> <img src="https://img.shields.io/badge/screen_recording-475569?style=for-the-badge" alt="screen recording"> <img src="https://img.shields.io/badge/testing_and_QA-475569?style=for-the-badge" alt="testing and QA"> <img src="https://img.shields.io/badge/self_hosted-475569?style=for-the-badge" alt="self hosted"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Browserbase-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browserbase"> <img src="https://img.shields.io/badge/Steel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Steel"> <img src="https://img.shields.io/badge/Browser_Use-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browser Use"> <img src="https://img.shields.io/badge/Kernel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Kernel">

## 🧩 什么是 Side Quest

Side Quest 是一种专注单一任务、交付单一结果的小型技能。每个技能都拥有独立的文件夹，内含：

| 文件 | 作用 |
|---|---|
| `SKILL.md` | Agent 需要遵循的执行指令 |
| `README.md` | 说明产出内容、所需条件及调用方式 |
| `.claude-plugin/plugin.json` | 使其能够作为独立插件被安装 |

部分 Side Quest 刻意保持轻量：它们只负责和你敲定需求摘要，再将繁重的执行工作转交给为你安装好的完整应用。

## ➕ 添加你的 Side Quest

有新的 Side Quest 创意？欢迎提交 Issue，说明你想输入什么指令以及希望得到什么结果。题材不限于视频，任何方向都可以。

## 📄 许可证

[MIT](LICENSE)。Clapper Open Source、Foresight 与 Polish Recording 各自在其独立仓库中采用各自的许可证。

<p align="right"><a href="#top">返回顶部 ↑</a></p>
