<h1 align="center">
  <a href="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.mp4">
    <img src="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.gif" alt="Cinetic v3 · 面向编程智能体的动态设计。一面动态画面墙折叠为 Cinetic 标志。" width="752">
  </a>
</h1>

<p align="center">
  <a href="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.mp4"><b>带声观看</b></a> · 60 秒 · 1080p60 ·
  <a href="https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.en.vtt">字幕</a> ·
  <a href="https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.credits.md">鸣谢</a>
</p>

<p align="center">
  <a href="https://github.com/sponsors/Leonxlnx"><img src=".github/sponsor.svg" alt="在 GitHub 上赞助 Leon Lin"></a>
</p>

**Cinetic v3** 是一款面向编程智能体（coding agents）的动态设计技能。只需给你的智能体一份关于发布片、功能演示、产品更新或解说视频的简报，Cinetic Studio 就能协助它撰写脚本、制作画面动画、配合音乐剪辑并检查导出成片。你最终得到的不仅是影片，**还有可供修改的代码**。

这段一分钟的展示片正是由 Studio 制作而成。片中的片段展示了你可以创作的影片示例。

<p align="center">
  <a href="#install-studio">安装 Studio</a> ·
  <a href="examples/jump">体验剪辑</a> ·
  <a href="examples/launch">学习剪接</a> ·
  <a href="docs/studio.md">实战指南</a>
</p>

## 安装 Studio

请选择一种安装方式。如需安装独立技能，请在终端中运行以下命令。

```sh
npx skills add Leonxlnx/cinetic --skill cinetic-studio
```

或者将 [`skills/cinetic-studio`](skills/cinetic-studio) 复制到你的智能体技能目录中。[v3 下载页](https://github.com/Leonxlnx/cinetic/releases/tag/v3.0.0)以 ZIP 压缩包和 `.skill` 文件的形式提供了同一文件夹。任选其一即可，请保持文件夹名称和内容完整。

### Codex 与 Claude Code 插件

这两个插件均包含 Studio 以及 [Cinetic 2 Remotion 套件](docs/setup.md)。创作新影片时，请让智能体使用 Cinetic Studio。现有项目可以继续使用 `cinetic`。

**Codex CLI** · 在终端中运行以下命令。

```sh
codex plugin marketplace add Leonxlnx/cinetic
codex plugin add cinetic@cinetic
```

**Claude Code** · 在 Claude Code 内逐条运行以下命令。

```text
/plugin marketplace add Leonxlnx/cinetic
/plugin install cinetic@cinetic
```

### 本地渲染

**工具** · 导演指南可配合你自己的渲染器使用。内置的本地工具使用 Python 3.10+、带 libx264 的 FFmpeg 以及 ffprobe。如需安装完整依赖，请在影片项目的 Python 环境中运行以下命令。

```sh
python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless
```

[安装详情与入门命令](docs/studio.md#start-small) · [阅读技能说明](skills/cinetic-studio/SKILL.md) · [使用自定义渲染器](skills/cinetic-studio/references/tools.md) · [更新日志](CHANGELOG.md)

## 探秘发布片

**在 00:46 处修改一个词。** 在 [Jump 示例](examples/jump)中，将 `ink = "Cobalt"` 改为 `ink = "Coral"`。先渲染单帧检查配色，再观看这个词跃起并将墨水溅满页面。

**查看剪辑如何运作。** [跟随剪辑映射表](examples/launch)来排练文案、逐帧检查转场衔接，或者聆听画笔落纸的瞬间。如果想体验无缝循环动画，可以试试[四秒循环示例](examples/loop)。

## 尝试一份简报

> Use $cinetic-studio to make a 20-second feature film for our translator. Show how the same invitation changes when you write to a friend instead of a new client. Deliver the movie with music, sound effects, credits and editable source.

一段好的剪辑可以在“Haben Sie”变成“Hast du”的同时让“Zeit?”保持静止。观众一眼就能看出正式德语变得亲切自然。产品界面只需停留足够长的时间来展示如何切换语气即可。

> Use $cinetic-studio to explain why we don’t see a solar eclipse every month. Show me what the Moon’s shadow does. Make the answer clear without sound.

> Use $cinetic-studio to make a launch film for our page editor. Use the river in our brochure to show how the new text wrap works.

Studio 可以在没有参考素材的情况下启动。如果你有参考片，请告诉智能体要学习哪一个片段。它可以在创作原创画面的同时，对比本地文件中的节奏与动作。默认横屏规格为 1920 × 1080、60 fps。你也可以在简报中指定其他尺寸或时长。

## v3 核心能力

| 创作决策 | Studio 为智能体提供什么 |
| --- | --- |
| 什么应该先动？ | [发布片导演指南](skills/cinetic-studio/references/launch.md)以及[定时脚本排练](skills/cinetic-studio/references/tools.md#play-the-words-before-there-is-a-movie) |
| 切镜时什么保持不动？ | [排字与动态效果](skills/cinetic-studio/references/type-and-vfx.md)，包含精确测量的基线、轮廓与间距 |
| 如何让一个镜头变为另一个镜头？ | [八种合成特效](skills/cinetic-studio/references/effects.md)，附带可运行示例、遮罩与时间控制 |
| 哪段配乐适合当前画面？ | [本地试听室](skills/cinetic-studio/references/tools.md#listen-against-one-picture)，用于匹配音量、切换音轨以及单独试听音效 |
| 剪辑在哪里变慢了？ | [节奏审查](skills/cinetic-studio/references/effects.md#review-the-weak-seconds)、[并排回放](skills/cinetic-studio/references/tools.md#compare-two-moments)与[导出检查](skills/cinetic-studio/references/tools.md#review-a-delivered-file) |

### 观看动态特效预览

在代码检出目录中安装好可选依赖后，即可渲染无声测试视频和联系表。以下命令会将结果输出到当前目录的 `out/` 中。

```sh
python skills/cinetic-studio/scripts/fx_preview.py --sheet out/FX.png --movie out/FX.mp4
python skills/cinetic-studio/scripts/tempo.py out/FX.mp4 --out out/pace.json --tail 1
```

接下来可以在粗剪片段上试试 `tempo.py`。将最安静的段落与最紧凑的段落对比播放，在剪掉停顿之前先判断观众是否需要这段留白。[浏览实战指南](docs/studio.md)以查看完整示例。

## 参与贡献

运行 `python evals/studio.py` 即可测试 Studio 的隔离副本，包括合成器、排字、音频对比、编码以及导出审查。加上 `--pack cinetic-studio.zip` 可将测试通过的文件夹打包保存到新路径。CI 也会检查现有的 Remotion 套件。[开发说明](docs/studio-previews.md)介绍了这七个预览工具。[发布检查](docs/release/README.md)说明了如何在本地构建和验证下载包。

## 许可证

[MIT](LICENSE) © 2026 Leonxlnx。Studio 音效目录链接至各自遵循独立条款的录音作品。请核对每段录音的许可证，并在你的影片中包含所有必要的署名信息。发布片及其第三方资产独立于本技能包之外。
