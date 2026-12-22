<p align="center">
  <a href="https://scenario.com" target="_blank" rel="noopener noreferrer">
    <img src="./resources/scenario-logo.png" height="84" alt="Scenario" />
  </a>
  <br />
</p>
<div align="center">
  <h1>
    Scenario Agent Skills
  </h1>
  <a href="https://skills.sh/scenario-labs/skills">
    <img alt="skills.sh" src="https://skills.sh/b/scenario-labs/skills" />
  </a>
  <a href="https://github.com/scenario-labs/skills/releases">
    <img alt="Latest release" src="https://img.shields.io/github/v/release/scenario-labs/skills" />
  </a>
  <a href="https://github.com/scenario-labs/skills/actions/workflows/ci.yml">
    <img alt="CI" src="https://github.com/scenario-labs/skills/actions/workflows/ci.yml/badge.svg?branch=main" />
  </a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/scenario-labs/skills">
    <img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/scenario-labs/skills?label=openssf+scorecard&style=flat" />
  </a>
  <a href="LICENSE">
    <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-blue" />
  </a>
  <a href="https://mcp.scenario.com/docs">
    <img alt="MCP documentation" src="https://img.shields.io/badge/documentation-mcp-black.svg" />
  </a>
  <a href="https://docs.scenario.com">
    <img alt="API documentation" src="https://img.shields.io/badge/documentation-api-black.svg" />
  </a>
  <a href="https://help.scenario.com">
    <img alt="App documentation" src="https://img.shields.io/badge/documentation-app-black.svg" />
  </a>
  <a href="https://x.com/scenario_gg">
    <img alt="Follow on X" src="https://img.shields.io/twitter/url.svg?label=%40scenario_gg&style=social&url=https%3A%2F%2Fx.com%2Fscenario_gg" />
  </a>
  <br />
  <br />
</div>

这套 Agent Skills 用于指导 AI 编程 Agent（Claude Code、Cursor、Codex、Copilot 以及 70 多种其他 Agent）通过 [Scenario MCP 服务器](https://mcp.scenario.com) 使用 [Scenario](https://scenario.com) 创作可用于生产环境的内容：包括图像、视频、音频、纹理、天空盒、3D 资产和自定义训练模型，适用于游戏、娱乐及各类创意垂直领域。

列表底部的专家工具（Expert tools）工作方式不同：它们是由多个 Skill 组成的专家团队，直接驱动本机安装的 DCC（数字内容创作）软件与游戏引擎（ZBrush、Blender、Maya、3ds Max、Unreal Engine、Unity、Godot、Roblox Studio、After Effects），内容提炼自专家教程、行业大会演讲和官方文档。它们依赖对应的桌面应用程序而非 Scenario MCP 服务器，每个软件家族目录下的 README 均记录了其构建方式及验证程度。

所有 Skills 均遵循 [Agent Skills](https://agentskills.io) 格式规范。

## 安装

**安装全部 Scenario 技能。** 包含所有 Scenario 技能（不含专家工具），是通过 Scenario MCP 开展工作的默认配置。

```bash
# Every Scenario skill, without the expert tools
npx skills add scenario-labs/skills --skill scenario scenario-inspiration scenario-image scenario-multi-reference scenario-product-shots scenario-brand-kit scenario-image-editing scenario-text-overlay scenario-storyboards scenario-comic-creator scenario-mangaka scenario-game-assets scenario-sprite-animation scenario-side-view-game-kit scenario-blender-2d-animation scenario-textures scenario-skyboxes scenario-3d scenario-video-to-motion scenario-patina-retexture scenario-orbit-views scenario-walkable-room scenario-playable-ads scenario-video scenario-video-editing scenario-video-color-grade scenario-seedance-music-video scenario-kinetic-music-video scenario-chatgpt-pet-create scenario-chatgpt-pet-update scenario-seedance-storyboard scenario-seedance-drafts scenario-happywan-films scenario-video-ads scenario-game-ua-ads scenario-ugc scenario-fan-cam scenario-reel-recast scenario-audio scenario-video-assembly scenario-motion-loops scenario-kinetic-film scenario-caption-studio scenario-consistency scenario-identity-library scenario-model-training scenario-asset-analysis scenario-quality-gate scenario-refine-loop scenario-model-comparison scenario-delete-restore scenario-formats scenario-workflows scenario-workflow-authoring scenario-moderation scenario-report scenario-team-admin scenario-admin-analytics scenario-task-tracking scenario-gpt-image scenario-mai-image scenario-seedream scenario-gemini-image scenario-reve scenario-ideogram scenario-grok-imagine-image scenario-luma-image scenario-minimax-video scenario-gemini-omni scenario-grok-imagine-video scenario-veo scenario-seedance scenario-kling scenario-vidu scenario-wan scenario-runway scenario-luma-video scenario-minimax-music scenario-elevenlabs scenario-ace-step scenario-sonilo scenario-meshy scenario-rodin scenario-sparc3d scenario-3d-worlds scenario-ad-variants scenario-thumbnails
```

**按角色或目标安装。** [INSTALL.md](INSTALL.md) 按岗位（从 2D 美术到制片人）和产出目标（从游戏美术到 ChatGPT 宠物）对技能进行了分组，每组均提供一条一键安装命令。

**专家工具（Expert tools）。** 由于各专项技能会导入主控技能的脚本，每个软件家族需作为一整套安装：在安装器菜单中选择对应的“Expert tools”分组，或运行该家族 README 中的命令（[ZBrush](skills/dcc/zbrush/README.md)、[Blender](skills/dcc/blender/README.md)、[Maya](skills/dcc/maya/README.md)、[Unreal Engine](skills/game-engines/unreal/README.md)、[Unity](skills/game-engines/unity/README.md)、[Godot](skills/game-engines/godot/README.md)、[Roblox Studio](skills/game-engines/roblox/README.md)、[3ds Max](skills/dcc/3dsmax/README.md)、[After Effects](skills/dcc/after-effects/README.md)）。

**Scenario for Blender。** 用于连接 Blender 插件本地 MCP 服务器的 `scenario-blender` 技能需从[该插件仓库](https://github.com/scenario-labs/blender-plugin)安装。

**自选安装，或仅安装单个技能。**

```bash
# Pick from the installer menu, grouped by topic (it opens with nothing preselected: select before pressing enter)
npx skills add scenario-labs/skills

# A single skill
npx skills add scenario-labs/skills --skill scenario
```

**锁定已审核的发布版本。** 上述命令会从 `main` 分支拉取每个技能的最新副本。若希望安装经过审核的固定版本，请同时锁定安装器版本与发布标签对应的 commit；需要升级时，更换为更新的 commit 重新运行即可。

```bash
npx skills@1.7.4 add scenario-labs/skills#<commit> --skill <name>
```

菜单中的主题分组无法直接通过命令行选中：CLI 的 `--skill` 参数仅匹配精确的技能名称，分组参数目前仍是上游的待办需求（[vercel-labs/skills#992](https://github.com/vercel-labs/skills/issues/992)）。在脚本或 CI 环境中，可为上述默认命令或 INSTALL.md 中的角色命令加上 `-y` 参数，以跳过所有交互提示。

Scenario 技能需要连接 Scenario MCP 服务器：

```bash
claude mcp add --transport http scenario https://mcp.scenario.com/mcp
```

或者将 `https://mcp.scenario.com/mcp` 添加到任意 MCP 客户端，并使用 Scenario 账号登录（OAuth），或使用 [API 密钥](https://app.scenario.com/settings/api)。完整配置说明见 `scenario` 技能。

## 保持更新

所有变更均通过版本发布对外呈现：每一项合并至 `main` 的功能、修复与文档更新都会进入下一个版本，并由 release-please 暂存为开放的发布 PR。合并该 PR 后，系统会自动打上版本标签、更新本仓库的 `CHANGELOG.md`、发布 [GitHub Release](https://github.com/scenario-labs/skills/releases)，并将更新说明同步至 [Scenario 更新日志](https://www.scenario.com/changelog)。

- 若想及时获知某个技能的变更，可关注本仓库的发布动态（在 GitHub 点击 Watch → Custom → Releases），或查阅上述任一更新日志页面。仅涉及单个技能的条目会标注该技能名称；跨越多个技能的变更则会归入更宽泛的作用域（如 `skills`）。
- 拉取最新更新时，在安装目录运行 `npx skills update`，或重新运行你最初使用的 `npx skills add` 命令。
- 若需停留在经过审核的固定版本，请锁定安装版本（参见[安装](#安装)）。

## 技能目录

### 快速开始

连接 Scenario MCP 服务器，并掌握所有其他技能赖以运行的核心生成循环。

| 技能 | 适用场景 |
| --- | --- |
| [scenario](skills/scenario/SKILL.md) | 连接 Scenario MCP 及核心生成循环：发现模型、查看 Schema、运行、等待、展示与下载 |

### 寻找创作方向

将空白需求转化为参考素材、可供挑选的方案选项，以及供下一批生成使用的情绪板。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-inspiration](skills/scenario-inspiration/SKILL.md) | 生成前寻找创作方向：灵感探索、参考素材搜集、A/B/C/D 概念方案、情绪板合集 |

### 图像

图像生成与编辑：模型选型、尺寸设置、参考图控制、蒙版编辑、后处理工具以及零误差文字叠加卡片。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-image](skills/scenario-image/SKILL.md) | 文生图与图像编辑：模型选型、尺寸字段、提示词上限、参考图、蒙版局部重绘 |
| [scenario-multi-reference](skills/scenario-multi-reference/SKILL.md) | 多图参考合成单张图像，每张参考图各司其职（主体、场景、姿态、风格、配色）并检查特征串扰 |
| [scenario-product-shots](skills/scenario-product-shots/SKILL.md) | 基于实拍图生成商品摄影：白底/包装图、生活方式场景、重新打光与标签保真校验 |
| [scenario-brand-kit](skills/scenario-brand-kit/SKILL.md) | 品牌视觉识别：SVG Logo 与字标、配色与字体规范、受控变体及延展应用、归档品牌套件 |
| [scenario-image-editing](skills/scenario-image-editing/SKILL.md) | 工具模型图像编辑：3D LUT 调色、特效、扩图与重构图、缩放、切片、分层、背景移除 |
| [scenario-text-overlay](skills/scenario-text-overlay/SKILL.md) | 零误差文字叠加：用于合成的模板化透明 PNG 卡片（标语、CTA、法务免责文字、富媒体卡片） |
| [scenario-storyboards](skills/scenario-storyboards/SKILL.md) | 漫画页、绘本与预演分镜：脚本先行、逐格生成、锁定角色阵容、后期排字 |
| [scenario-comic-creator](skills/scenario-comic-creator/SKILL.md) | 从礼物故事到完整图画小说的漫画创作：引导式需求收集、风格定调、角色设定表、整页绘制、分级审校与 PDF 导出 |
| [scenario-mangaka](skills/scenario-mangaka/SKILL.md) | 在漫画技能基础上专攻日漫：从右向左翻页、网点纸、效果线、四格漫画、日漫拟声词与排字 |
| [scenario-thumbnails](skills/scenario-thumbnails/SKILL.md) | 成品视频封面：兼顾角色还原度、精准文案与小图预览可读性 |

### 游戏美术与 3D

面向游戏、Web 与交互场景的精灵图、图标、图块集、纹理、天空盒、3D 模型与可漫游空间。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-game-assets](skills/scenario-game-assets/SKILL.md) | 精灵图、图标、道具、图块集、像素美术、概念设计、透明背景与风格一致的批量产出 |
| [scenario-sprite-animation](skills/scenario-sprite-animation/SKILL.md) | 单条提示词生成行走循环、待机动画、VFX 精灵与动画序列图：GIF 与精灵表输出、切帧与像素清理 |
| [scenario-side-view-game-kit](skills/scenario-side-view-game-kit/SKILL.md) | 横版卷轴与平台跳跃美术：主角与敌人的侧视像素精灵条（奔跑、行走、攻击、受击、姿态）、视差背景层、无缝墙面纹理、平台条与道具 |
| [scenario-blender-2d-animation](skills/scenario-blender-2d-animation/SKILL.md) | 在 Blender 中将 Scenario 图像制作成横版卷轴动画：锁定风格的概念帧、视差图层、道具与按参考制作的主角奔跑循环、正交相机下的平面图像卡、关键帧跳跃与刚体道具，替换贴图即可一键换皮 |
| [scenario-textures](skills/scenario-textures/SKILL.md) | 无缝与可平铺纹理、PBR 材质、不破坏拼接的高清放大与引擎就绪尺寸 |
| [scenario-skyboxes](skills/scenario-skyboxes/SKILL.md) | 360° 等距柱状投影全景图与天空盒、无接缝高清放大与引擎导出 |
| [scenario-3d](skills/scenario-3d/SKILL.md) | 文生/图生 3D 网格、多视角重建、重贴图与重拓扑、内联 3D 预览及 GLB/FBX 下载 |
| [scenario-video-to-motion](skills/scenario-video-to-motion/SKILL.md) | 从参考视频或生成视频提取动作捕捉，或通过文本提示词生成动作：支持上传角色自动绑定与驱动，或在 Mixamo/MetaHuman 骨架上单独输出动作，提供原地、循环与引擎就绪导出 |
| [scenario-patina-retexture](skills/scenario-patina-retexture/SKILL.md) | 对成品网格进行 PATINA PBR 重贴图：划分材质家族、每组一套贴图、在 Blender 中无损几何体应用，以及前后对比展示短片 |
| [scenario-orbit-views](skills/scenario-orbit-views/SKILL.md) | 借助 3D 中间层为单张图片生成新相机视角：在真实落地全景中的白模布局、逐机位重绘与匹配透明图集 |
| [scenario-walkable-room](skills/scenario-walkable-room/SKILL.md) | 从单张室内照片构建可步入房间：干净底图、高斯泼溅（Splat）空间、带碰撞音效的 PBR 道具、基于 Splat 的校准以及支持抓取投掷的物理查看器 |
| [scenario-playable-ads](skills/scenario-playable-ads/SKILL.md) | 从实机录屏、截图或仅凭创意制作试玩广告（Playable Ads）：带引导手势、静音按钮与尾卡的单一核心操作 HTML5 小游戏，打包适配九大广告平台并在模拟容器中完成 QA |

### 视频与音频

视频生成、剪辑与调色、动态排版发布片、无缝动效循环，以及音乐、音效、人声与语音合成。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-video](skills/scenario-video/SKILL.md) | 文生视频与图生视频、动作提示词、口型同步、视频编辑、高清放大及裁剪/分割/拼接工具 |
| [scenario-video-editing](skills/scenario-video-editing/SKILL.md) | 工具模型素材剪辑：LUT 调色与特效、修剪、分割、缩放、倒放、抽帧、蒙版与图层 |
| [scenario-video-color-grade](skills/scenario-video-color-grade/SKILL.md) | 基于代码对现有素材调色：风格化调色、重新打光、Log 转 Rec.709、参考图匹配、蒙版单色保留、.cube LUT 与样片集 |
| [scenario-seedance-music-video](skills/scenario-seedance-music-video/SKILL.md) | 将歌曲制作成 MV：卡点镜头、歌词转录、主音轨下的镜头环境音与成片剪辑合成 |
| [scenario-seedance-storyboard](skills/scenario-seedance-storyboard/SKILL.md) | 跨镜头保持动作连贯：带时间码的分镜脚本、角色设定表与故事板、通过姿态衔接串成完整表演的镜头 |
| [scenario-seedance-drafts](skills/scenario-seedance-drafts/SKILL.md) | 先生成低成本 480p Seedance 样片并评审排序，仅将入选镜头精修至 1080p，附带草稿与终版成本测算 |
| [scenario-happywan-films](skills/scenario-happywan-films/SKILL.md) | 在 HappyWan 上单次生成长片、动画与 MV：定时分镜脚本、多参考图、编辑技巧及能力边界 |
| [scenario-video-ads](skills/scenario-video-ads/SKILL.md) | 从商品图打造视频广告：创意简报、分镜、影视语法、保真门禁、预算控制与交付 |
| [scenario-game-ua-ads](skills/scenario-game-ua-ads/SKILL.md) | 从一句话创意制作手游买量（UA）视频广告：编排玩法画面、合成游戏 UI、失败悬念与尾卡 |
| [scenario-ad-variants](skills/scenario-ad-variants/SKILL.md) | 基于现有素材批量制作有序的独立投放剪辑变体，完整保留原始玩法画面与音频 |
| [scenario-audio](skills/scenario-audio/SKILL.md) | 音乐、音效、人声与语音生成、视频配乐及音频处理工具 |
| [scenario-video-assembly](skills/scenario-video-assembly/SKILL.md) | 将素材片段装配为成片：时间轴合成、带转场拼接、叠层、配乐与字幕 |
| [scenario-motion-loops](skills/scenario-motion-loops/SKILL.md) | 用代码编写无缝品牌色动效循环（背景、片头缓冲、图形动画）并渲染为 MP4，叠加 Scenario 抠图素材 |
| [scenario-kinetic-film](skills/scenario-kinetic-film/SKILL.md) | 根据简报用代码制作动态排版发布片与预告片：定速配乐、Scenario 音效包与主视觉，支持 4K 与动态模糊 |
| [scenario-caption-studio](skills/scenario-caption-studio/SKILL.md) | 按投放平台为成片制作字幕：样式化硬字幕或 SRT、转录提示、翻译与各平台安全区排布 |

### 社交媒体

面向信息流与聊天应用打造：UGC 风格创作者视频、基于照片的粉丝应援反应、用自家角色重演热门短视频、动态排版歌词视频，以及新建或更新动画版 ChatGPT 与 Codex 宠物。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-ugc](skills/scenario-ugc/SKILL.md) | UGC 风格创作者视频：口播与数字人广告、产品演示、无出镜旁白、口语化脚本与宣称合规 |
| [scenario-fan-cam](skills/scenario-fan-cam/SKILL.md) | 个性化粉丝直拍/应援片段：将人物形象融入转播静帧、情绪反应节拍转视频、后期叠加包装图形 |
| [scenario-reel-recast](skills/scenario-reel-recast/SKILL.md) | 让自家角色重演热门短视频：复刻相同动作、运镜与配乐，支持换装与重新布置场景 |
| [scenario-kinetic-music-video](skills/scenario-kinetic-music-video/SKILL.md) | 横屏或 9:16 竖屏动态排版音乐视频：Scenario 风格帧与素材、按人声起拍触发歌词排版的 JavaScript 引擎、遮罩与分段落 Agent |
| [scenario-chatgpt-pet-create](skills/scenario-chatgpt-pet-create/SKILL.md) | 从创意或照片创建 ChatGPT / Codex 宠物：含 16 个朝向的 v2 精灵表、适配网页上传的 v1 副本、像素级精准模式、GIF 与 Codex 资产包 |
| [scenario-chatgpt-pet-update](skills/scenario-chatgpt-pet-update/SKILL.md) | 修改现有宠物精灵表：修复或重绘某一行、为 v1 表补充朝向、更换服饰或配色、重命名、校验与 GIF 预览 |

### 一致性与自定义模型

在整套作品中保持同一角色、产品或风格的一致性，并基于自有美术资产训练自定义模型。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-consistency](skills/scenario-consistency/SKILL.md) | 在整组生成中保持单一角色、产品或风格稳定：基线加增量提示词、参考图与控制图 |
| [scenario-identity-library](skills/scenario-identity-library/SKILL.md) | 将命名角色与道具沉淀为可复用身份资产：访谈转简报、受控合集、Grid Maker 设定表与复用 |
| [scenario-model-training](skills/scenario-model-training/SKILL.md) | 训练自定义模型以保障风格、角色或产品一致性，并使用自定义模型进行生成 |

### 产出评审与资产管理

回读已生成的资产：生成图像描述、提取风格或控制图、对照简报或 Quality Gate 批量质检、在同一简报下横评候选模型、归档保留项，以及安全删除或恢复资产。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-asset-analysis](skills/scenario-asset-analysis/SKILL.md) | 回读与分析资产：图像描述、风格提炼、对照简报批量评审、控制图、合集与标签 |
| [scenario-quality-gate](skills/scenario-quality-gate/SKILL.md) | 获取 Quality Gate 的通过/警告/失败判定：免费读取已存结果、预演计价、将改进建议回灌至下一次生成 |
| [scenario-refine-loop](skills/scenario-refine-loop/SKILL.md) | 持续迭代直至产出符合简报：先定评分标准、批量评审判定、最低成本定向修复与轮次上限控制 |
| [scenario-model-comparison](skills/scenario-model-comparison/SKILL.md) | 同一简报下的候选模型横评：标准化输入、预演成本矩阵、实付费用与耗时、缩略图总览（contact sheet）与预注册评测标准 |
| [scenario-delete-restore](skills/scenario-delete-restore/SKILL.md) | 安全删除资产、模型与合集，并在 30 天内恢复已删除的资产和模型 |

### 格式与投放版位

将一份审核通过的图像或视频母版分发至所有投放版位：覆盖从社交媒体信息流到电商、应用商店乃至印刷品的画幅比例、安全区与平台规范。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-formats](skills/scenario-formats/SKILL.md) | 从单一图像或视频母版衍生全渠道版位：裁剪、缩放、扩图与重构图取舍，以及平台规范和安全区 |

### 工作流与应用

发现、运行、构建并发布 Scenario 工作流（应用），以及从 Weavy、ComfyUI 或其他节点编辑器迁移节点图。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-workflows](skills/scenario-workflows/SKILL.md) | 运行已保存的工作流（应用）：构造运行输入、预演计价、疏通审批卡点 |
| [scenario-workflow-authoring](skills/scenario-workflow-authoring/SKILL.md) | 创建与编辑工作流图：editor_info 语法、节点连线、发布应用，以及从 Weavy、ComfyUI 或其他节点编辑器迁移图结构 |

### 故障排查

解决生成被拦截的问题，并将卡住的会话整理为可复现的公开 Issue。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-moderation](skills/scenario-moderation/SKILL.md) | 恢复被拦截的生成任务：服务商侧内容过滤、切换模型、克制措辞与形似错误排查 |
| [scenario-report](skills/scenario-report/SKILL.md) | 将 Bug 或需求变更整理为可复现、已脱敏的 Issue 提交至本仓库公开追踪器 |

### 团队管理

通过 Agent 治理团队：控制可用模型、管理团队与项目成员、设置成员消费上限、分配 API 密钥角色以及追踪消费归属。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-team-admin](skills/scenario-team-admin/SKILL.md) | 模型访问控制、团队与项目成员管理、单成员 Creative Unit 上限、API 密钥角色与消费归因 |
| [scenario-admin-analytics](skills/scenario-admin-analytics/SKILL.md) | 缓存式 MCP 用量分析、模型与用户排行、CSV 导出、采用率 PDF 报告及本地仪表盘 |
| [scenario-task-tracking](skills/scenario-task-tracking/SKILL.md) | 将每项工作计入团队任务追踪器的对应任务，并在工作变更时重新确认归属 |

### 图像模型家族

深度掌握主流图像模型家族：生成与编辑模式、参考图规则以及各成员模型的差异化上限。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-gpt-image](skills/scenario-gpt-image/SKILL.md) | GPT Image 2.5 Flare 与 Sunburst、GPT Image 2 和 1.5：成员路由、直至 max 的质量档位与阶梯价格、Alpha 蒙版、透明抠图、图内文字与像素尺寸 |
| [scenario-mai-image](skills/scenario-mai-image/SKILL.md) | MAI Image：图内排版、引号文案提示词、指令式编辑（优先保留原图、单次改一处）、各编辑器源输入规格与编辑成本拆分 |
| [scenario-seedream](skills/scenario-seedream/SKILL.md) | Seedream 图像：成员选择（5.5、Pro、Lite、Layerize）、退役成员替代方案、各成员尺寸契约、图内文字、连贯组图、图层拆分与成本 |
| [scenario-gemini-image](skills/scenario-gemini-image/SKILL.md) | Gemini 图像（Nano Banana）：模型选择（Flash、Pro、Lite）、指令编辑、参考图角色、视频静帧、联网搜索 grounding 与成本 |
| [scenario-reve](skills/scenario-reve/SKILL.md) | Reve 图像：v2.1 与 Remix 选型、帧标签参考连线、无蒙版指令编辑、成员上限与成本 |
| [scenario-ideogram](skills/scenario-ideogram/SKILL.md) | Ideogram 图像：成员选择（4.5 排版与编辑、Precise Edit、原生透明、文字分层、角色、去背景）、4.5 质量价梯与尺寸、保持画布不变的编辑以及精准文案时关闭提示词扩展 |
| [scenario-grok-imagine-image](skills/scenario-grok-imagine-image/SKILL.md) | Grok Imagine 图像：文生图与指令编辑、精准图内排版、引号文案规则、宽高比避坑、质量与成本档位 |
| [scenario-luma-image](skills/scenario-luma-image/SKILL.md) | Luma Uni-1 图像：创建与编辑模式、带角色标签的参考图、网页搜索 grounding、文字渲染与成本 |

### 视频模型家族

深度掌握主流视频模型家族：条件控制模式、原生音频、编辑与续写，以及各成员模型的上限和成本。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-minimax-video](skills/scenario-minimax-video/SKILL.md) | MiniMax Hailuo 视频：H3 关键帧与参考模式、方括号运镜指令、原生音频提示词、2.3 时长耦合与成本 |
| [scenario-gemini-omni](skills/scenario-gemini-omni/SKILL.md) | Gemini Omni 视频：1.2 Flash 成员选择（帧控制、参考图、编辑、续写、放大）、退役成员替代、档位计价与提示词原生音频 |
| [scenario-grok-imagine-video](skills/scenario-grok-imagine-video/SKILL.md) | Grok Imagine 视频：按模式匹配成员（首帧、@image 参考、编辑、续写）、提示词音频与对白、分辨率与预处理上限 |
| [scenario-veo](skills/scenario-veo/SKILL.md) | Veo 视频：模式选择（首帧、转场、参考图、续写）、资产或风格参考、提示词驱动原生音频与档位成本 |
| [scenario-seedance](skills/scenario-seedance/SKILL.md) | Seedance 视频：模式选择（首帧、参考图、编辑、续写）、条件控制避坑、原生音效与成本 |
| [scenario-kling](skills/scenario-kling/SKILL.md) | Kling 视频：优先选用现役 V4 或 V3 成员而非弃用版本（多镜头、参考图、编辑、动作控制、口型同步、数字人）、音频与成本 |
| [scenario-vidu](skills/scenario-vidu/SKILL.md) | Vidu 视频：档位与模式选择（文本、图像、首尾帧、参考图）、各档位上限、两类提示词写法与音乐开关避坑 |
| [scenario-wan](skills/scenario-wan/SKILL.md) | Wan 视频：优先路由至 Wan 3.0 而非弃用版本（文本、首尾帧、参考图、文档）、Video Edit 与 Animate 专精模型及音频设置 |
| [scenario-runway](skills/scenario-runway/SKILL.md) | Runway 视频：Gen4.5 生成（文本、首帧）、Aleph 2 素材编辑（替换、移除、重塑风格）、关键帧锚定、宽高比避坑与成本 |
| [scenario-luma-video](skills/scenario-luma-video/SKILL.md) | Luma Ray 视频：成员路由（生成、编辑、重构图、修改）、选项禁用规则（10 秒、循环、HDR、锚点）、双编辑器价梯与成本 |

### 音频模型家族

深度掌握主流音频模型家族：音乐、翻唱与分轨、音效、语音、配音以及视频配乐。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-minimax-music](skills/scenario-minimax-music/SKILL.md) | MiniMax 音乐：基于分段标签歌词表生成人声歌曲、自动填词、纯音乐模式、保旋律翻唱与按字数计费 |
| [scenario-elevenlabs](skills/scenario-elevenlabs/SKILL.md) | ElevenLabs 音频：成员选择（TTS、音乐、音效、配音、换声、人声分离）、音色与标签规则、歌曲段落语法与成本 |
| [scenario-ace-step](skills/scenario-ace-step/SKILL.md) | ACE-Step 音乐：按模式匹配成员、Turbo 与 Quality 通道、歌词表标签、翻唱强度、局部重绘窗口与分轨编辑 |
| [scenario-sonilo](skills/scenario-sonilo/SKILL.md) | Sonilo 音频：基于文本或视频生成音效与音乐、独立音轨与混流成片、分段提示词、保留对白配乐与成本 |

### 3D 模型家族

深度掌握主流 3D 模型家族：网格生成、重贴图与绑定工具链、肖像，以及可探索的 3D 世界与高斯泼溅。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-meshy](skills/scenario-meshy/SKILL.md) | Meshy 3D：图生、多视角或文生 3D，随后重贴图、重拓扑、UV 展开、绑定或驱动双足/四足角色；贴图优先级与面数避坑 |
| [scenario-rodin](skills/scenario-rodin/SKILL.md) | Rodin 3D：成员选择（图生 3D、文生 3D、Fast 通道、Bang! 网格拆分）、完整版与 Fast 参数差异、拓扑与档位避坑及成本 |
| [scenario-sparc3d](skills/scenario-sparc3d/SKILL.md) | Sparc3D 图生 3D：有序多视角输入、白模与带贴图输出、各成员分辨率拼写、面数预算与长任务等待 |
| [scenario-3d-worlds](skills/scenario-3d-worlds/SKILL.md) | 3D 世界与高斯泼溅：按输入类型选型（文本、图像、全景、多视角、视频、物体）、Marble 先草稿后升级的种子复用、HY World 天空盒转 Splat 管线与长任务耐心策略 |

### 专家工具：ZBrush

DCC 软件。由 1 个主控技能与 8 个专项技能组成，通过 Agent 桥接器驱动 Maxon ZBrush 2026：雕刻、角色与生物、风格化造型、硬表面、顶点着色与渲染、摆姿与 3D 打印、重拓扑与导出、自动化。桥接器已实机验证通过；全部技能的完整实机测试仍在进行中。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-zbrush-expert](skills/dcc/zbrush/scenario-zbrush-expert/SKILL.md) | ZBrush 主控：Agent 桥接器（启动、脚本笔触、无弹窗导出）、ZBrush Python 与 ZScript、评审渲染、2026 版本避坑及向专项技能派发任务 |
| [scenario-zbrush-automation](skills/dcc/zbrush/scenario-zbrush-automation/SKILL.md) | ZBrush 自动化：遍历 OBJ 或 ZTL 文件夹批处理、ZBrush Python 与 ZScript、宏、UV Master、Decimation Master、Multi Map Exporter 与 GoZ 往返 |
| [scenario-zbrush-character-creature](skills/dcc/zbrush/scenario-zbrush-character-creature/SKILL.md) | ZBrush 写实头部、人体与生物：解剖结构与骨点标志、皮肤、毛孔、皱纹与鳞片、细分与 HD Geometry 规划 |
| [scenario-zbrush-hard-surface](skills/dcc/zbrush/scenario-zbrush-hard-surface/SKILL.md) | ZBrush 硬表面：ZModeler、动态细分与折边、Live Boolean、Knife 与 Slice 切割曲线、IMM、ArrayMesh、NanoMesh、Panel Loops |
| [scenario-zbrush-paint-render](skills/dcc/zbrush/scenario-zbrush-paint-render/SKILL.md) | ZBrush Polypaint 与渲染：色彩分区、腔体与 AO 通道、Spotlight、烘焙至贴图或顶点色、BPR 或 Redshift 渲染与转盘展示 |
| [scenario-zbrush-pose-print](skills/dcc/zbrush/scenario-zbrush-pose-print/SKILL.md) | ZBrush 摆姿与 3D 打印：Transpose Master、带遮罩的 Gizmo 摆姿、ZSphere 绑定、打印比例、抽壳、壁厚与排液孔 |
| [scenario-zbrush-retopology-export](skills/dcc/zbrush/scenario-zbrush-retopology-export/SKILL.md) | ZBrush 中将雕刻、扫描或 AI 网格转为生产级拓扑与文件：ZRemesher 与引导线、Retopo 笔刷、Project All、UV、法线与置换贴图及导出 |
| [scenario-zbrush-sculpting](skills/dcc/zbrush/scenario-zbrush-sculpting/SKILL.md) | ZBrush 有机雕刻：大型与次级形体、DynaMesh、Sculptris Pro 或细分级别、核心笔刷、遮罩与多边形组 |
| [scenario-zbrush-stylized](skills/dcc/zbrush/scenario-zbrush-stylized/SKILL.md) | ZBrush 风格化角色、潮玩与手办：形体语言、刻意夸张、细分下的利落转折面与剪影辨识度 |

### 专家工具：Blender

DCC 软件。由 1 个主控技能与 14 个专项技能组成，以无头模式或实时会话通过 Python 驱动 Blender 5.2：雕刻、重拓扑、UV 与烘焙、着色、毛发、绑定、动画、预演、用于 render-to-real 视频的白模搭建、Geometry Nodes、灯光、Grease Pencil、硬表面与游戏引擎导出。12 套测试集已在 Blender 5.2.1 无头环境下全部通过。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-blender-expert](skills/dcc/blender/scenario-blender-expert/SKILL.md) | Blender 主控：Python 无头运行或实时 MCP 桥接、专家评审循环、共享审片与网格质检工具集、Blender 5.2 API 避坑 |
| [scenario-blender-animation](skills/dcc/blender/scenario-blender-animation/SKILL.md) | Blender 动画：循环动作、跳跃、表演与口型同步、从阶梯阻挡到曲线精修、节奏与间距、曲线编辑器、槽位动作（Slotted Actions）与 NLA |
| [scenario-blender-blockout](skills/dcc/blender/scenario-blender-blockout/SKILL.md) | 引导 render-to-real 视频的白模搭建：公制比例分色代理体、锁定时间轴的相机、构图审计、拍屏与交接单 |
| [scenario-blender-export](skills/dcc/blender/scenario-blender-export/SKILL.md) | 面向游戏引擎导出：适配 Unity、Unreal、Godot、Roblox、three.js 的 FBX、GLB、USDZ 与 STL 预设、往返校验、LOD、碰撞体与批处理 |
| [scenario-blender-geometry-nodes](skills/dcc/blender/scenario-blender-geometry-nodes/SKILL.md) | Geometry Nodes：程序化建模、散布、曲线与循环、模拟区、5.2 物理、闭包与捆绑（Closures & Bundles）、节点组资产 |
| [scenario-blender-grease-pencil](skills/dcc/blender/scenario-blender-grease-pencil/SKILL.md) | Blender 5.x 中的 Grease Pencil：2D 与 2.5D 插画、逐帧与剪纸动画、填充、插值、Line Art 及网格表面描边 |
| [scenario-blender-hair](skills/dcc/blender/scenario-blender-hair/SKILL.md) | 基于毛发曲线的头发与皮毛：发型、动物毛发、Essentials 毛发节点、密度遮罩与发缝、面向游戏的发片与网格毛发 |
| [scenario-blender-hard-surface](skills/dcc/blender/scenario-blender-hard-surface/SKILL.md) | Blender 硬表面：布尔与切割器、倒角、加权法线、卡线与折边、修复着色拉扯或挤压瑕疵 |
| [scenario-blender-lighting-rendering](skills/dcc/blender/scenario-blender-lighting-rendering/SKILL.md) | Blender 灯光与渲染：动机布光与三点布光、HDRI 与太阳光、EEVEE 与 Cycles 取舍、噪点与漏光排查、AgX 色彩管理、分层通道与合成 |
| [scenario-blender-previs-storyboard](skills/dcc/blender/scenario-blender-previs-storyboard/SKILL.md) | Blender 从剧本到预演：情节节拍转镜头表、相机与焦段、调度与轴线方向、剪辑与运镜、故事板与动态分镜 |
| [scenario-blender-retopology](skills/dcc/blender/scenario-blender-retopology/SKILL.md) | Blender 重拓扑：将高模雕刻、扫描或 AI 网格转化为适用于动画、细分或游戏低模的干净拓扑、循环边与极点布局 |
| [scenario-blender-rigging](skills/dcc/blender/scenario-blender-rigging/SKILL.md) | Blender 绑定：Rigify 元骨架、自动权重与刷权重修复、IK/FK、脚部滚动、扭转骨骼、驱动器与自定义属性 |
| [scenario-blender-sculpting](skills/dcc/blender/scenario-blender-sculpting/SKILL.md) | Blender 头部与角色雕刻：基本体起型、块面与骨点标志、风格化与写实面部、重构网格或多重分辨率 |
| [scenario-blender-texturing-shading](skills/dcc/blender/scenario-blender-texturing-shading/SKILL.md) | Blender 贴图与着色：基于贴图集的 PBR、程序化材质、磨损与污渍、三平面映射、皮肤与眼球、风格化质感 |
| [scenario-blender-uv-baking](skills/dcc/blender/scenario-blender-uv-baking/SKILL.md) | Blender UV 与烘焙：切缝、排布、纹素密度、UDIM、从高模或 Multires 烘焙法线/AO/曲率/ID 贴图及修复烘焙穿帮 |

### 专家工具：Maya

DCC 软件。由 1 个主控技能与 10 个专项技能组成，以批处理或实时模式通过 Python 驱动 Autodesk Maya 2027：建模、重拓扑与 UV、绑定、蒙皮、动画、毛发 Groom、特效、材质开发（Look Dev）、Arnold 灯光与渲染以及管线脚本。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-maya-expert](skills/dcc/maya/scenario-maya-expert/SKILL.md) | Maya 主控：maya.cmds 与 OpenMaya 2.0、mayapy 批处理、通过 commandPort 或 MCP 接入运行中的 Maya、场景校验与 Maya 2027 避坑 |
| [scenario-maya-animation](skills/dcc/maya/scenario-maya-animation/SKILL.md) | Maya 动画：循环、跳跃、负重搬运、表演与口型同步、阶梯阻挡到曲线精修、Graph Editor、动画层、动捕清理与游戏片段 |
| [scenario-maya-deformation](skills/dcc/maya/scenario-maya-deformation/SKILL.md) | Maya 蒙皮：绑定与权重绘制、Skin Tools 或 ngSkinTools 图层、修复夹捏与体积塌陷、面向 Unreal 或 Unity 的权重规范 |
| [scenario-maya-fx](skills/dcc/maya/scenario-maya-fx/SKILL.md) | Maya 特效：nCloth 与 Nucleus、nParticles、Bifrost 烟雾/火焰/液体/MPM 与 MASH 散布 |
| [scenario-maya-groom](skills/dcc/maya/scenario-maya-groom/SKILL.md) | XGen 毛发梳理：头发、眉毛、睫毛与皮毛、引导线、簇群与密度贴图、aiStandardHair 及动态毛发 |
| [scenario-maya-lighting-rendering](skills/dcc/maya/scenario-maya-lighting-rendering/SKILL.md) | Maya Arnold 灯光与渲染：主角、角色与序列布光、噪点与萤火虫噪斑排查、AOV 与灯光组、降噪与色彩管理 |
| [scenario-maya-lookdev](skills/dcc/maya/scenario-maya-lookdev/SKILL.md) | Maya Arnold 材质开发：OpenPBR 或 aiStandardSurface、Substance 与 UDIM 贴图集、色彩空间、法线与置换修复、皮肤/金属/玻璃 |
| [scenario-maya-modeling](skills/dcc/maya/scenario-maya-modeling/SKILL.md) | Maya 建模：硬表面道具与载具、游戏就绪或细分曲面模型、基础网格、卡线/倒角/折边取舍与场景清理 |
| [scenario-maya-pipeline-scripting](skills/dcc/maya/scenario-maya-pipeline-scripting/SKILL.md) | Maya 管线代码：mayapy 批处理、场景校验与修复、面向 Unreal 或 Unity 的 FBX 导出、Alembic、USD、引用管理与 PySide6 工具 |
| [scenario-maya-retopology-uv](skills/dcc/maya/scenario-maya-retopology-uv/SKILL.md) | Maya 重拓扑与 UV：将雕刻、扫描或 AI 网格转为动画或游戏就绪拓扑、Quad Draw、变形测试与 UV 排布 |
| [scenario-maya-rigging](skills/dcc/maya/scenario-maya-rigging/SKILL.md) | Maya 绑定：骨骼摆放与朝向、IK/FK 切换与匹配、空间切换、脚部滚动、样条脊柱、矩阵绑定与控制器 |

### 专家工具：Unreal Engine

游戏引擎。由 1 个主控技能与 9 个专项技能组成，在 macOS 上通过 Editor Python、无头任务与 Epic 官方 Unreal MCP 服务器驱动 Unreal Engine 5.8：世界构建、材质、灯光与渲染、玩法、动画、过场动画、VFX、管线自动化与性能优化。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-unreal-expert](skills/game-engines/unreal/scenario-unreal-expert/SKILL.md) | Unreal 主控：Editor Python、无头 UnrealEditor-Cmd 任务、Epic Unreal MCP 服务器、Remote Control API、控制台命令与 5.8 版本避坑 |
| [scenario-unreal-animation](skills/game-engines/unreal/scenario-unreal-animation/SKILL.md) | Unreal 动画：骨骼导入、IK Rig 与重定向器、Motion Matching 与 Pose Search、根运动、脚部 IK 与 Control Rig |
| [scenario-unreal-cinematics](skills/game-engines/unreal/scenario-unreal-cinematics/SKILL.md) | Sequencer 过场动画：镜头表、主序列与分镜序列、相机与焦段、逐镜头布光与 Movie Render Graph 输出 |
| [scenario-unreal-gameplay](skills/game-engines/unreal/scenario-unreal-gameplay/SKILL.md) | Unreal 玩法：角色与技能、敌人 AI、HUD、蓝图与 C++ 分工、GAS、StateTree 与行为树、Enhanced Input 及网络同步 |
| [scenario-unreal-lighting-rendering](skills/game-engines/unreal/scenario-unreal-lighting-rendering/SKILL.md) | Unreal 灯光与渲染：物理光照单位与曝光、Lumen、MegaLights、虚拟阴影贴图、天空与雾效、后期处理与路径追踪器 |
| [scenario-unreal-materials](skills/game-engines/unreal/scenario-unreal-materials/SKILL.md) | Unreal 材质：主材质与材质实例、Substrate、玻璃与自发光、贴花、地形层与 RVT、卡通着色与着色器变体 |
| [scenario-unreal-performance](skills/game-engines/unreal/scenario-unreal-performance/SKILL.md) | Unreal 性能：帧预算、CPU 与 GPU 瓶颈定位、卡顿与 PSO 编译掉帧、GC 尖峰、Lumen/Nanite/VSM/Niagara 开销及性能剖析 |
| [scenario-unreal-pipeline-automation](skills/game-engines/unreal/scenario-unreal-pipeline-automation/SKILL.md) | Unreal 管线：从 Maya、ZBrush 或 Blender 批量导入 FBX/USD/OBJ/glTF、Editor Python 工具、Interchange、命名规范校验、烘焙与打包 |
| [scenario-unreal-vfx](skills/game-engines/unreal/scenario-unreal-vfx/SKILL.md) | Unreal VFX：Niagara 特效系统（火球、拖尾、受击、烟雾、火花）、Niagara 流体、分级扩展与对象池、Chaos 破坏 |
| [scenario-unreal-world-building](skills/game-engines/unreal/scenario-unreal-world-building/SKILL.md) | Unreal 关卡与开放世界：World Partition、Data Layers、Level Instances、HLOD、地形、植被、PCG 散布与 Nanite |

### 专家工具：Unity

游戏引擎。由 1 个主控技能与 13 个专项技能组成，在 macOS 上通过批处理模式、实时编辑器与命令行构建驱动 Unity 6.3 LTS：架构、玩法、2D、动画、UI、VFX、着色器、渲染与灯光、世界构建、性能、移动端、Web 与管线自动化。每项流程均已在 Unity 6.3 中实机运行验证。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-unity-expert](skills/game-engines/unity/scenario-unity-expert/SKILL.md) | Unity 主控：批处理模式与 -executeMethod 任务、通过 Unity CLI 操作实时编辑器、MCP 服务器、Test Framework、命令行构建与截图验证 |
| [scenario-unity-2d](skills/game-engines/unity/scenario-unity-2d/SKILL.md) | URP 下的 Unity 2D：精灵导入与 PPU、图集、Tilemaps 与 Rule Tiles、2D 光照、2D 动画、横版平台与俯视角控制器 |
| [scenario-unity-animation](skills/game-engines/unity/scenario-unity-animation/SKILL.md) | Unity 动画与相机：人形骨骼导入与重定向、Animator Controller 与混合树、根运动、Animation Rigging、Timeline 与 Cinemachine 3 |
| [scenario-unity-architecture](skills/game-engines/unity/scenario-unity-architecture/SKILL.md) | Unity C# 架构：ScriptableObject 数据、事件与服务、背包与生命值系统、存档读档、Input System、Awaitable、程序集定义与 Git/LFS |
| [scenario-unity-gameplay](skills/game-engines/unity/scenario-unity-gameplay/SKILL.md) | Unity 玩法：敌人 AI、NavMesh 与寻路代理、状态机与行为树、抛射物物理、碰撞层及 CharacterController 与 Rigidbody 选型 |
| [scenario-unity-mobile](skills/game-engines/unity/scenario-unity-mobile/SKILL.md) | Android 与 iOS 端 Unity：帧率与发热预算、纹理压缩、触控与安全区、启动耗时优化、AAB 打包与签名 |
| [scenario-unity-performance](skills/game-engines/unity/scenario-unity-performance/SKILL.md) | Unity 性能：掉帧与卡顿、GC、Draw Call 与 SetPass Call、CPU 与 GPU 瓶颈、Profiler、Memory Profiler、Frame Debugger 与 GPU Resident Drawer |
| [scenario-unity-pipeline-automation](skills/game-engines/unity/scenario-unity-pipeline-automation/SKILL.md) | Unity 内容管线：AssetPostprocessor 导入规则、脚本生成预制体与场景、Addressables、内容校验测试与 CI 构建 |
| [scenario-unity-rendering-lighting](skills/game-engines/unity/scenario-unity-rendering-lighting/SKILL.md) | Unity 渲染与灯光：URP 配置与画质分级、太阳与天空、光照贴图与 Adaptive Probe Volumes、反射探针及阴影/烘焙修复 |
| [scenario-unity-shaders](skills/game-engines/unity/scenario-unity-shaders/SKILL.md) | URP 下的 Unity 着色器：HLSL、Shader Graph 水面/卡通/溶解/描边、基于 Render Graph 的 Renderer Feature、计算着色器及变体裁剪 |
| [scenario-unity-ui](skills/game-engines/unity/scenario-unity-ui/SKILL.md) | Unity 游戏 UI：菜单、设置页、HUD 与血条、uGUI 与 UI Toolkit 选型、从手机到 4K 适配、布局组及 UXML/USS |
| [scenario-unity-vfx](skills/game-engines/unity/scenario-unity-vfx/SKILL.md) | Unity VFX：使用 Particle System 或 VFX Graph 制作爆炸、弹道、法术与烟雾，控制过度绘制与移动端开销 |
| [scenario-unity-web](skills/game-engines/unity/scenario-unity-web/SKILL.md) | Web 端 Unity：WebGL 与 Web 构建配置、压缩与服务器响应头、包体大小与加载耗时、平台限制及 Web 端 Addressables |
| [scenario-unity-world-building](skills/game-engines/unity/scenario-unity-world-building/SKILL.md) | Unity 关卡与开放世界：代码或高度图生成地形、程序化岛屿、植被规则、ProBuilder 灰盒、模块化套件、地标与样条道路 |

### 专家工具：Godot

游戏引擎。由 1 个主控技能与 13 个专项技能组成，在 macOS 上通过无头任务、窗口截图、GUT 与 gdUnit4 测试及命令行导出驱动 Godot 4.7：架构、玩法、2D、3D 世界、动画、UI、VFX、着色器、渲染与灯光、音频、多人联机、性能与导出及管线自动化。每项流程均已在 Godot 4.7.2 中实机运行验证。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-godot-expert](skills/game-engines/godot/scenario-godot-expert/SKILL.md) | Godot 主控：无头 --script 任务、--import 与 --check-only、窗口截图、GUT 测试、命令行导出、接入编辑器的 MCP 与截图验证 |
| [scenario-godot-2d](skills/game-engines/godot/scenario-godot-2d/SKILL.md) | Godot 2D：横版平台与俯视角控制器、TileMapLayer 与地形集、像素级拉伸与相机、2D 光照、Y 轴排序、视差与 AI 生成精灵 |
| [scenario-godot-3d-world](skills/game-engines/godot/scenario-godot-3d-world/SKILL.md) | Godot 3D 关卡：第三人称与 FPS 控制器、CSG 灰盒、GridMap、地形、MultiMesh 散布、流式加载、Jolt 物理与 GLB 导入 |
| [scenario-godot-animation](skills/game-engines/godot/scenario-godot-animation/SKILL.md) | Godot 动画：AnimationPlayer 与 RESET、代码构建 AnimationTree 状态机与混合空间、Mixamo 重定向、根运动、IK 与过场动画 |
| [scenario-godot-architecture](skills/game-engines/godot/scenario-godot-architecture/SKILL.md) | Godot 代码结构：场景与节点、信号与事件总线自动加载、自定义 Resource、组件化、存档读档、InputMap 改键与强类型 GDScript |
| [scenario-godot-audio](skills/game-engines/godot/scenario-godot-audio/SKILL.md) | Godot 音频：音频总线与效果器、音量滑块、百人同屏战斗混音、3D 音效与混响区、自适应交互音乐与音效变体 |
| [scenario-godot-gameplay](skills/game-engines/godot/scenario-godot-gameplay/SKILL.md) | Godot 玩法：巡逻/追击/攻击敌人 AI、状态机与行为树、NavigationAgent3D、受击框战斗、对话系统与程序化地牢 |
| [scenario-godot-multiplayer](skills/game-engines/godot/scenario-godot-multiplayer/SKILL.md) | Godot 多人联机：ENet 与 WebSocket 建房与加入、RPC、MultiplayerSpawner 与 Synchronizer、权威控制、延迟处理、大厅与专用服务器 |
| [scenario-godot-performance-export](skills/game-engines/godot/scenario-godot-performance-export/SKILL.md) | Godot 性能与发布：性能剖析与监控器、CPU 与 GPU 瓶颈、卡顿、手机发热优化，以及 macOS、Web、Android、iOS 导出 |
| [scenario-godot-pipeline-automation](skills/game-engines/godot/scenario-godot-pipeline-automation/SKILL.md) | Godot 管线：批量 GLB 导入与命名规则、导入预设与后处理脚本、编辑器插件、@tool、gdUnit4 与 GitHub Actions CI |
| [scenario-godot-rendering-lighting](skills/game-engines/godot/scenario-godot-rendering-lighting/SKILL.md) | Godot 渲染：Forward+、Mobile 与 Compatibility 选型、SDFGI/VoxelGI/光照贴图、环境与雾效、阴影、漏光排查与画质分级 |
| [scenario-godot-shaders](skills/game-engines/godot/scenario-godot-shaders/SKILL.md) | Godot 着色器：spatial/canvas_item/particles/sky 类型的 .gdshader 代码、代码生成 VisualShader、卡通水面、溶解、描边、模板缓冲与后期处理 |
| [scenario-godot-ui](skills/game-engines/godot/scenario-godot-ui/SKILL.md) | Godot 游戏 UI：主菜单、设置、HUD 与血条、Control 布局、容器与锚点、主题、全屏比例适配、手柄焦点与本地化 |
| [scenario-godot-vfx](skills/game-engines/godot/scenario-godot-vfx/SKILL.md) | Godot VFX 与打击感：GPUParticles 爆炸、带拖尾火球、受击火花与烟雾、顿帧、震屏及移动端粒子开销控制 |

### 专家工具：Roblox Studio

游戏引擎。由 1 个主控技能与 13 个专项技能组成，在 macOS 上通过 Roblox Studio 内置 MCP 服务器、代码驱动试玩测试、离线 Luau 检查与 Rojo 构建驱动 Roblox Studio：架构、Luau、网络与安全、数据、工具链、环境、VFX 与音频、UI、动画、玩法、资产与虚拟形象物品、性能与商业化。各项流程均已在 Roblox Studio 0.743 中实机运行验证。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-roblox-expert](skills/game-engines/roblox/scenario-roblox-expert/SKILL.md) | Roblox 主控：Studio 内置 MCP 服务器、编辑态与试玩态运行 Luau、模拟输入与截图、双求解器类型检查、Rojo、RunScript 与 Open Cloud |
| [scenario-roblox-animation](skills/game-engines/roblox/scenario-roblox-animation/SKILL.md) | Roblox 动画：优先级与混合、事件与标记、Blender 与 FBX 导入、自定义与生物骨架、IKControl、FaceControls、替换 Animate 脚本与 NPC 动画器 |
| [scenario-roblox-architecture](skills/game-engines/roblox/scenario-roblox-architecture/SKILL.md) | Roblox 代码结构：脚本存放位置、RunContext、模块加载器、服务与控制器、信号与属性、CollectionService 标签、资源清理与 Rojo 目录布局 |
| [scenario-roblox-assets](skills/game-engines/roblox/scenario-roblox-assets/SKILL.md) | Roblox 3D 资产与虚拟形象物品：Blender/GLB/FBX 导入、AI 生成网格、Stud 比例换算、三角面与贴图预算、PBR SurfaceAppearance 与 UGC 校验 |
| [scenario-roblox-data](skills/game-engines/roblox/scenario-roblox-data/SKILL.md) | Roblox 玩家数据：DataStores 与 UpdateAsync、基于 ProfileStore 的会话锁、数据结构迁移、单次发奖凭证、交易、排行榜、MemoryStore 与传送 |
| [scenario-roblox-environment](skills/game-engines/roblox/scenario-roblox-environment/SKILL.md) | Roblox 地图与光照：灰盒、地形、Part 与 Union 取舍、碰撞精度、MaterialVariants、Lighting 与 Atmosphere 氛围、植被散布、流式加载与 LOD |
| [scenario-roblox-gameplay](skills/game-engines/roblox/scenario-roblox-gameplay/SKILL.md) | Roblox 玩法：NPC AI 与寻路、数百名同屏敌人、受击框与近战连招、射线检测与弹道、击退、物理推进器、载具与回合循环 |
| [scenario-roblox-luau](skills/game-engines/roblox/scenario-roblox-luau/SKILL.md) | Roblox Luau：task 库与延迟事件、--!strict 与新版类型求解器、带类型的类、内存泄漏排查、基于 Actor 的并行 Luau、--!native 与缓冲区 |
| [scenario-roblox-monetization](skills/game-engines/roblox/scenario-roblox-monetization/SKILL.md) | Roblox 商业化与长线运营：开发者商品与通行证、订阅、单次发奖凭证、掉落概率与 PolicyService 合规、激励视频、分析漏斗与 A/B 测试 |
| [scenario-roblox-networking](skills/game-engines/roblox/scenario-roblox-networking/SKILL.md) | Roblox 网络与安全：Remote 设计与服务端校验、限流、防加速/飞行/受击框外挂、网络所有权、Server Authority 与带宽控制 |
| [scenario-roblox-performance](skills/game-engines/roblox/scenario-roblox-performance/SKILL.md) | Roblox 性能：移动端帧率与掉帧、服务端心跳、物理与网络负载、内存泄漏、MicroProfiler 与 Script Profiler、流式加载、预算、发布与回滚 |
| [scenario-roblox-tooling](skills/game-engines/roblox/scenario-roblox-tooling/SKILL.md) | Roblox 团队工具链：Rojo 与 Script Sync、Wally、Rokit、luau-lsp、Selene、StyLua、Lune 与引擎内测试、GitHub Actions CI、Open Cloud 发布与 Luau Execution |
| [scenario-roblox-ui](skills/game-engines/roblox/scenario-roblox-ui/SKILL.md) | Roblox 游戏 UI 与输入：HUD、菜单、商店网格、从手机到电视适配、安全区、布局与 StyleSheets、手柄导航、Input Action System 与本地化 |
| [scenario-roblox-vfx-audio](skills/game-engines/roblox/scenario-roblox-vfx-audio/SKILL.md) | Roblox VFX 与音频：粒子、光束、拖尾、序列帧、受击与爆炸特效、带线缆与发射器的 Audio API、3D 音效、音乐闪避与脚步声 |

### 专家工具：3ds Max

DCC 软件。由 1 个主控技能与 11 个专项技能组成，在 Windows 上通过 pymxs 与 MAXScript、Autodesk 官方 3ds Max MCP 服务器、社区桥接器或 3dsmaxbatch 驱动 Autodesk 3ds Max 2027：场景管理、建模、游戏资产、UV 与烘焙、材质、Arnold/V-Ray/Corona 灯光与渲染、建筑可视化、动画与绑定、特效、脚本开发以及 Scenario 生成资产接入。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-3dsmax-expert](skills/dcc/3dsmax/scenario-3dsmax-expert/SKILL.md) | 3ds Max 主控：pymxs 与 MAXScript、Autodesk MCP 服务器、社区桥接器、3dsmaxbatch、评审循环、场景审计、2027 版本避坑与任务路由 |
| [scenario-3dsmax-animation-rigging](skills/dcc/3dsmax/scenario-3dsmax-animation-rigging/SKILL.md) | 3ds Max 动画与绑定：脚本打关键帧、Curve Editor、相机路径、约束翻转排查、CAT 与 Biped、Skin 以及面向引擎的 FBX 动画片段 |
| [scenario-3dsmax-archviz](skills/dcc/3dsmax/scenario-3dsmax-archviz/SKILL.md) | 3ds Max 建筑可视化：Revit、SketchUp 或 DWG 导入、相机定稿、软装与散布、静帧与动画预算及批量交付 |
| [scenario-3dsmax-fx](skills/dcc/3dsmax/scenario-3dsmax-fx/SKILL.md) | 3ds Max 特效：tyFlow 破坏与粒子、PhysX 刚体、布料垂坠与揭幕、散布、缓存与模拟预算 |
| [scenario-3dsmax-game-assets](skills/dcc/3dsmax/scenario-3dsmax-game-assets/SKILL.md) | 面向游戏引擎的 3ds Max 模型：高模转低模、光滑组、加权法线、LOD、UCX 碰撞体、挂点、轴心与 FBX 导出 |
| [scenario-3dsmax-generation](skills/dcc/3dsmax/scenario-3dsmax-generation/SKILL.md) | 在 3ds Max 中接入生成资产：以正确比例导入 Scenario 的 GLB、FBX、纹理、HDRI 与 Splat，并将渲染图送出增强 |
| [scenario-3dsmax-lighting-rendering](skills/dcc/3dsmax/scenario-3dsmax-lighting-rendering/SKILL.md) | 使用 Arnold、V-Ray 7 或 Corona 进行 3ds Max 灯光与渲染：噪点与萤火虫噪斑、曝光、ACES 与 OCIO、灯光混合与渲染耗时控制 |
| [scenario-3dsmax-materials](skills/dcc/3dsmax/scenario-3dsmax-materials/SKILL.md) | 3ds Max 材质：OpenPBR、Physical、VRayMtl、Corona Physical、PBR 贴图集、色彩空间、OCIO、分层磨损与材质审计 |
| [scenario-3dsmax-modeling](skills/dcc/3dsmax/scenario-3dsmax-modeling/SKILL.md) | 3ds Max 建模：Editable Poly、修改器堆栈、布尔切割、倒角与 Smart Bevel、OpenSubdiv 与折边、样条线与模型清理 |
| [scenario-3dsmax-scene](skills/dcc/3dsmax/scenario-3dsmax-scene/SKILL.md) | 3ds Max 场景管理：系统单位与比例、导入与合并、远离原点对象、图层与命名、XRef、CAD 清理与文件规范 |
| [scenario-3dsmax-scripting](skills/dcc/3dsmax/scenario-3dsmax-scripting/SKILL.md) | pymxs 与 MAXScript 代码：语法转换避坑、撤销与性能优化、批处理任务、工具打包、插件封装与旧脚本迁移 |
| [scenario-3dsmax-uv-baking](skills/dcc/3dsmax/scenario-3dsmax-uv-baking/SKILL.md) | 3ds Max UV 与烘焙：Unwrap UVW、Peel、排布、纹素密度、光照贴图通道、Bake to Texture 与法线贴图校验 |

### 专家工具：After Effects

动态图形设计软件。由 1 个主控技能与 13 个专项技能组成，通过 ExtendScript、实时会话中的信箱桥接（mailbox bridge）、osascript、AfterFX.exe 或 aerender 驱动 Adobe After Effects 27.0 与 2026：工程规范、关键帧动画、形状图层、动态排版、表达式、脚本与批量变体、角色绑定、合成、跟踪、3D、视觉特效、色彩与交付以及广告与投放变体。

| 技能 | 适用场景 |
| --- | --- |
| [scenario-after-effects-expert](skills/dcc/after-effects/scenario-after-effects-expert/SKILL.md) | After Effects 主控：信箱桥接（mailbox）、osascript、AfterFX.exe、aerender、检查-修改-验证循环、审计、缩略图总览（contact sheet）与任务路由 |
| [scenario-after-effects-3d](skills/dcc/after-effects/scenario-after-effects-3d/SKILL.md) | After Effects 3D：GLB 与 FBX 模型、Advanced 3D、环境光、阴影捕捉器、相机、景深与 2.5D 视差 |
| [scenario-after-effects-animation](skills/dcc/after-effects/scenario-after-effects-animation/SKILL.md) | After Effects 关键帧动画：缓动、过冲、预备动作、重叠与错峰、运动弧线、空对象、动态模糊与变速 |
| [scenario-after-effects-character-rigging](skills/dcc/after-effects/scenario-after-effects-character-rigging/SKILL.md) | After Effects 2D 剪纸角色：分层素材准备、关节与父子级、IK、行走与奔跑循环、木偶图钉与口型同步 |
| [scenario-after-effects-color-delivery](skills/dcc/after-effects/scenario-after-effects-color-delivery/SKILL.md) | After Effects 色彩与交付：色彩管理、OCIO 与 ACES、色带排查、渲染设置、ProRes 4444 带透明通道与平台交付规格 |
| [scenario-after-effects-compositing](skills/dcc/after-effects/scenario-after-effects-compositing/SKILL.md) | After Effects 合成：绿幕与蓝幕抠像、遮罩、Roto、物体移除、干净底图、光晕包裹与噪点匹配 |
| [scenario-after-effects-expressions](skills/dcc/after-effects/scenario-after-effects-expressions/SKILL.md) | After Effects 表达式：sourceRectAtTime 自适应文本框、控制器、延迟、循环、惯性回弹、计数器与保持流畅的高性能绑定 |
| [scenario-after-effects-motion-production](skills/dcc/after-effects/scenario-after-effects-motion-production/SKILL.md) | After Effects 广告与商业动效：简报、前几秒吸睛钩子、踩点剪辑、尾卡、安全区与 A/B 测试变体 |
| [scenario-after-effects-project](skills/dcc/after-effects/scenario-after-effects-project/SKILL.md) | After Effects 工程整理：接手遗留或杂乱工程、命名规范、缺失素材与字体修复、帧率、预合成、代理与交接 |
| [scenario-after-effects-scripting](skills/dcc/after-effects/scenario-after-effects-scripting/SKILL.md) | After Effects 脚本化：从 CSV 或 JSON 批量生成版本、本地化尾卡、批量渲染、aerender、模板与 ExtendScript 工具 |
| [scenario-after-effects-shape-layers](skills/dcc/after-effects/scenario-after-effects-shape-layers/SKILL.md) | After Effects 形状图层：线性图标、从 SVG 制作 Logo 演绎、修剪路径、中继器爆发、描边锥度、变形与 Lottie |
| [scenario-after-effects-tracking](skills/dcc/after-effects/scenario-after-effects-tracking/SKILL.md) | After Effects 跟踪：点跟踪与平面跟踪、屏幕替换、边角定位、变形稳定器与 3D 摄像机跟踪器 |
| [scenario-after-effects-typography](skills/dcc/after-effects/scenario-after-effects-typography/SKILL.md) | After Effects 排版动效：动态字体、文本动画器与选择器、音频同步字幕以及严格适配容器尺寸的文字 |
| [scenario-after-effects-vfx](skills/dcc/after-effects/scenario-after-effects-vfx/SKILL.md) | 使用 After Effects 内置工具制作视觉特效：辉光、火花、冲击波、光线射线、闪电、热浪扭曲、烟雾与火焰 |

## 示例提示词

安装好技能并连接 MCP 服务器后，你可以直接向 Agent 提出如下请求：

- “为我的 RPG 背包生成四张风格统一、透明背景的药水图标”
- “制作一张无缝砖墙纹理，然后在不破坏平铺拼接的前提下放大到 2048 分辨率”
- “把这张概念草图转成 3D 道具，并在我导出 GLB 之前先预览一下”

## 什么是 Agent Skill？

Skill 是一个包含程序化知识的 `SKILL.md` 文件，可供 Agent 按需加载，由开放的 [Agent Skills 规范](https://agentskills.io/specification) 定义。`skills` CLI 可将这些文件安装至 70 多种 Agent 中，生态目录位于 [skills.sh](https://www.skills.sh)。

## 参与贡献

贡献流程请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)；编写规范、公开内容政策、校验规则及应用测试标准请参阅 [AGENTS.md](AGENTS.md)。克隆仓库后的一次性环境准备：安装[前置依赖](CONTRIBUTING.md#setup)（含 uv），然后运行 `pnpm install`（安装 commitlint、cspell、prettier 以及 husky git hooks）。`pnpm run validate` 会执行与 CI 相同的内容校验；提交信息与 PR 标题则由 commitlint 单独检查。欢迎提交 PR；PR 标题需遵循 Conventional Commits 规范，因为它将作为合并到 `main` 时的 squash 提交标题。

每个核心技能附带的脚本都在 `tests/<name>/` 下配有测试套件；专家工具则按软件家族各配一套测试。运行 `pnpm test` 即可执行全部测试（CI 同样如此）。测试套件需要 Python 3.11+，涉及视频/音频处理时还需在 PATH 中备有 ffmpeg。若已安装 uv，`pnpm test` 会自动为每套测试安装 `tests/<name>/requirements.txt` 中的依赖；未安装 uv 时，请先手动将其安装至 `python3`。Python 测试套件使用标准库 `unittest`，TypeScript 测试套件使用 vitest。

## 许可证

[MIT](LICENSE)
