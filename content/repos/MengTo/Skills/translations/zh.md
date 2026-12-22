# Agent Skills

这些是我从自己的落地页、游戏与短片项目中开源整理出的 Agent Skills。只需将对应的 `SKILL.md` 链接交给 Codex、Claude Code 或 Cursor，并说明你想构建的页面或场景即可使用。

我在 [DesignCode](https://designcode.io) 教授如何使用 AI 工具构建应用与游戏。

![雨中的 Exuvia、Folvra 的硬币交接、Saltmere 的海岸图集以及 Cloud Pass 摩托骑行场景](assets/landing-page-skills.gif)

## 封面项目对应的 Skills

| 体验页面 | 制作方式 | 开源 Skills |
| --- | --- | --- |
| [Exuvia](https://threeui.com/exuvia) | 使用 GPT-6.2 Astra（Extra High 模式）编写了一个会跟随光标并扫描界面的 3D 机器人，雨水会在玻璃按钮表面汇集并滴落。 | [Project Scan UI](agent-skills/web-design/project-scan-ui/SKILL.md) · [Rain on Controls](agent-skills/web-design/rain-on-controls/SKILL.md) |
| [Folvra](https://threeui.com/folvra) | 先用 Seedream 5.0 Pro 设计账簿画面，再用 Seedream 5.5 生成透明 PNG 图层，从而为手绘插画添加动效，并在悬停时显现墨线。 | [Animate Ink Landscapes](agent-skills/web-design/animate-ink-landscapes/SKILL.md) · [Reveal Ink on Hover](agent-skills/web-design/reveal-ink-on-hover/SKILL.md) |
| [Saltmere](https://threeui.com/saltmere) | 一座配备 3D 仪器、可消散为粒子的起重机以及交互式地形图的海岸野外考察站。30 分钟就做出了可运行原型，最终成品历时四天，Agent 累计运行约 20 小时。 | [Hover Particle Dissolve](agent-skills/3d/hover-particle-dissolve/SKILL.md) · [Interactive Topography](agent-skills/3d/interactive-topography/SKILL.md) |
| [Cloud Pass](https://threeui.com/cloud-pass) | 花了几天用 Three.js 制作的无尽摩托骑行场景。近处路段循环衔接，远山缓慢移动，滚动控制的鱼眼镜头会围绕骑手拓宽视野。 | [Endless Riding Parallax](agent-skills/3d/endless-riding-parallax/SKILL.md) · [Scroll Fisheye Dolly Zoom](agent-skills/3d/scroll-fisheye-dolly-zoom/SKILL.md) |

## Rain Hollow

我使用 Astra 6.3 开发了 *Rain Hollow*——一款致敬经典暗黑破坏神、具备程序化生成地牢的游戏。我先用 Muse Video 2 研究 Boss 的动作节奏，再在 Three.js 中复现整套攻击逻辑。

1. [Game Bosses](agent-skills/game-development/game-bosses/SKILL.md) — 为 Keywarden 设计一条可闪避、格挡或借助闸门阻断的锁链，并打造四场打法各异的 Boss 战。
2. [Video to Animations](agent-skills/game-development/video-to-animations/SKILL.md) — 将一段五秒参考视频转化为可交互的投掷动作，保持锁链握持手感，并让盗贼的七把飞刀错峰出手。
3. [Procedural Dungeons](agent-skills/game-development/procedural-dungeons/SKILL.md) — 生成五种不同结构的楼层，并验证每条可达路径，包括横跨积水洞穴的第二座桥。

[我如何构建 Rain Hollow](RAIN-HOLLOW.md) · [一键安装全部三项技能并重现战斗](RAIN-HOLLOW.md#use-the-three-skills)

## Room 07 · 五项 Three.js 技能

探索 [Room 07](https://mengto.com/) 或[一次性安装全部五项技能](ROOM-07.md#use-the-skills)。每项技能均包含房间中的实景片段与可运行代码示例。

1. [构建赛博朋克房间](agent-skills/3d/build-a-cyberpunk-room/SKILL.md) — 用温暖的台灯光线与驶过列车的冷色光晕共同照亮书桌。
2. [构建可读 3D 书籍](agent-skills/3d/build-readable-3d-books/SKILL.md) — 拿起书本并自然翻页，同时确保印刷文字不发生拉伸变形。
3. [检视游戏卡带](agent-skills/3d/inspect-game-cartridges/SKILL.md) — 从架子上取下卡带，360° 旋转检视后再放回插槽。
4. [建模复古主机](agent-skills/3d/model-retro-consoles/SKILL.md) — 还原做旧塑料质感、自然弯曲的手柄线缆以及配 CRT 显示器的米黄色 Pentium PC。
5. [床头站牌动效](agent-skills/3d/animate-a-station-sign/SKILL.md) — 在发光指示牌上平滑切换日文字样、东京天气与空气质量信息。

## Alderford 游戏 Skills

我花了 7 天开发等距视角 ARPG 游戏 *Alderford*。以下三项 Skills 沉淀了其中的法术特效、角色绑定以及让游戏世界显得真实可信的打磨流程。

1. [Game VFX](agent-skills/game-development/game-vfx/SKILL.md) — 先在 Muse Video 2 中研究法术效果，再用 three.js 实现，让闪电沿水面传导并仅命中接触水面的生物。
2. [Character Rig](agent-skills/game-development/character-rig/SKILL.md) — 对 Tripo3D 角色进行分部件骨骼绑定，确保长剑紧贴握持位置、巨魔护甲贴合身形、八条蜘蛛腿稳稳踩在楼梯台阶上。
3. [AAA Realism Persistence](agent-skills/game-development/aaa-realism-persistence/SKILL.md) — 反复运行同一场遭遇战，逐帧比对并修正依然出戏的细节，顺带回头复查镜头、光照、雨效、树木与水面表现。

## 从项目历史到 YouTube 教程

当我为 Alderford 提交第一次 Git Commit 时，游戏其实已经可以游玩了。为了还原整个制作过程，我回溯了自己最初的提示词，以及游戏在 Retina 屏幕上显得模糊时发出的修正指令。

1. [Create Project History](agent-skills/workflow/create-project-history/SKILL.md) · 将提示词、修正记录、工具、模型、素材与参考来源归档到私有的 `HISTORY.md` 中。[示例文件](agent-skills/workflow/create-project-history/references/example.json)保留了两条文字完全相同的提示词，因为它们对应不同的截图上下文。
2. [Plan a YouTube Tutorial](agent-skills/video-editing/plan-youtube-tutorial/SKILL.md) · 将这些决策整理为包含五个实操章节、真实录屏三屏预览与口播台词的 `Tutorial.MD`。可参考[30 分钟节奏示例](agent-skills/video-editing/plan-youtube-tutorial/references/example.json)。

## Halcyon 像素游戏技能

来自我用浏览器构建的 2D 像素风类魂游戏 *Halcyon* 的三项技能。每项技能都附带免安装、打开即玩的起始模板，所有美术资源均由代码绘制。

1. [Pixel game](agent-skills/game-development/pixel-game/SKILL.md) — 面对出招前有前摇预警的敌人实现翻滚、弹反与处决反击，并加入顿帧、精力条与伤害数字。
2. [Pixel game shaders](agent-skills/game-development/pixel-game-shaders/SKILL.md) — 玩家选择职业时在墙面触发扩散涟漪，并叠加泛光、镜头畸变与光照贴图。
3. [Animated pixel backgrounds](agent-skills/game-development/animated-pixel-backgrounds/SKILL.md) — 借助雨滴、倒影、随风摇曳的常春藤与闪电，让静态像素背景活起来。

## Tideworks 游戏技能

来自 *Tideworks · Last Tram* 的三项核心技术，每项技能均附带实机画面帧与可运行示例。

1. [构建日式驾驶小镇](agent-skills/game-development/build-japanese-driving-towns/SKILL.md) — 沿着可驾驶路线串联起港口、有轨电车街道与半山神社寺庙。
2. [构建自定义改装车库](agent-skills/game-development/build-custom-car-garages/SKILL.md) — 实时预览车漆与轮毂、为每辆车保存改装方案，并直接开上公路。
3. [液态铬金属字标动效](agent-skills/procedural-film/animate-chrome-wordmarks/SKILL.md) — 用距离场着色器将三颗液态金属珠融合成指定字标。

## Cinder Flight 落地页技能

来自人像首屏的五项技术，每项均附带成品页面截图帧与可复用实现。

1. [Black Liquid Glass](agent-skills/ui/black-liquid-glass/SKILL.md) — 让动态背景透过深色玻璃按钮产生折射，并在按钮顶部边缘汇聚墨色光泽。
2. [Sculpt Wax Seals](agent-skills/3d/sculpt-wax-seals/SKILL.md) — 在火漆印章中压出清晰纹样，配合会随视角移动并捕捉逆光的卷边。
3. [Stage 3D Portraits](agent-skills/3d/stage-3d-portraits/SKILL.md) — 为肩部裁切、限制轨道旋转角度的 3D 人物精准调整手部、折扇与眼睑细节。
4. [Light Shallow-Focus Groves](agent-skills/3d/light-shallow-focus-groves/SKILL.md) — 用真实树木、树冠投影与感知深度的镜头虚化烘托主体。
5. [Fold Origami Lettering](agent-skills/web-design/fold-origami-lettering/SKILL.md) — 勾勒折纸字形、保留开放镂空结构，并为每一道折痕制作独立动画。

## 最近新增

- **12 月 10 日 · Kyoto Machiya Tea-Loft** 将 3D 场景开场设计为 1:1 档案平面图，以湿墨效果缓缓显影并立体折叠成真实房间，搭配手绘枯笔书法标题，随着页面滚动在昼夜光影变化中穿梭浏览 3D 场景的各个角落。[3D Floorplan Intro](agent-skills/3d/3d-floorplan-intro/SKILL.md) · [Ink Brush Heading](agent-skills/web-design/ink-brush-heading/SKILL.md) · [Scroll 3D Scene Tour](agent-skills/3d/scroll-3d-scene-tour/SKILL.md)

- **12 月 7 日 · Weekly Project Roundup** 将四段发布视频复用拼接为 4K60 四宫格画面，并撰写一篇附带每个实验在线演示链接的合集帖。[Weekly Project Roundup](agent-skills/video-editing/weekly-project-roundup/SKILL.md)

- **12 月 5 日 · Bellwater** 在岸边垂钓、种植作物并将收获带回家烹饪。每项技能均附带精简的 JavaScript 示例与单元测试。[Fishing](agent-skills/game-development/build-game-fishing/SKILL.md) · [Farming](agent-skills/game-development/build-game-farming/SKILL.md) · [Cooking](agent-skills/game-development/build-game-cooking/SKILL.md)
- **12 月 5 日 · Exuvia** 让动态场景透过带雨滴的玻璃折射、赋予飘雪层次纵深，并让机器人眼部光束与检视面板的展开时机精准同步。[Refract Rain Glass](agent-skills/web-design/refract-rain-glass/SKILL.md) · [Render Depth Snow](agent-skills/web-design/render-depth-snow/SKILL.md) · [Project Scan UI](agent-skills/web-design/project-scan-ui/SKILL.md)
- **12 月 5 日 · Techniques Short** 将已完成的项目转化为竖屏“我是如何制作这个的”短视频，在真实可运行 Demo 上逐项展示核心技巧，并让原始提示词与字幕精准卡点旁白。[Techniques Short](agent-skills/video-editing/techniques-short/SKILL.md)
- **12 月 4 日 · Stillhertz** 鼠标悬停时重新打亮人像、点击照片网格触发折射波纹，或随页面滚动以湿墨笔触绘出地图。[Relight Windblown Portraits](agent-skills/web-design/relight-windblown-portraits/SKILL.md) · [Create Photo Grid Ripples](agent-skills/web-design/create-photo-grid-ripples/SKILL.md) · [Paint Ink on Scroll](agent-skills/web-design/paint-ink-on-scroll/SKILL.md)
- **12 月 4 日 · Brackenmere** 构建第一人称剑术与法术操控，并在手绘风格地图上实时标示玩家位置。[First-Person Spellblade](agent-skills/game-development/build-first-person-spellblade/SKILL.md) · [Elemental Spells](agent-skills/game-combat/build-elemental-spells/SKILL.md) · [Wayfinder HUD](agent-skills/game-development/build-wayfinder-hud/SKILL.md)
- **12 月 4 日 · What the Hand Remembers** 制作手部抓握道具动画、编排第一人称运镜，并借助镜面反射完成无缝转场。[八项程序化短片制作技能](agent-skills/procedural-film/README.md)
- **12 月 2 日 · Folvra** 先用墨线勾勒风景，再随光标移动在彩绘插画下方显现底层线稿。[Animate Ink Landscapes](agent-skills/web-design/animate-ink-landscapes/SKILL.md) · [Reveal Ink on Hover](agent-skills/web-design/reveal-ink-on-hover/SKILL.md)

[按分类浏览全部 Skills](agent-skills/) · [可运行演示与复刻提示词](DEMOS.md) · [截图画廊](SCREENSHOTS.md)

<details>
<summary>早期采集与提示词工作流</summary>

1. **[Video to Super Prompt](agent-skills/codex/video-to-superprompt/SKILL.md)**
   将设计稿、落地页或动画的录屏转化为极其详尽的提示词，供 Fable 5 一次性生成完整 HTML。
2. **[HTML to Interaction Prompts](agent-skills/codex/html-to-interaction-prompts/SKILL.md)**
   将现有 HTML 页面（例如 Aura Build 页面）拆解为针对单个区块、单个动画、单个按钮、单个悬停态或单个 WebGL 特效的可复用提示词。
3. **[Stitched Full Page Capture](agent-skills/codex/stitched-full-page-capture/SKILL.md)**
   捕获整张落地页而非仅截取首屏，为 Agent 提供完整的页面结构、节奏与视觉层级参考。
4. **[Daily UI Inspiration](agent-skills/codex/daily-ui-inspiration-capture/SKILL.md)**
   将浏览、截图采集、参考分析与提示词生成串联成高效的 Agent 闭环，把优秀落地页沉淀为详尽的提示词包。

</details>

<details>
<summary>技能指南、Agent 配置与技能库索引</summary>

## 以图生码（Image-to-code）落地页

支撑我近期落地页的三项技能：先将页面设计生成为图像，再对照图像精准编码，同时杜绝平庸的“AI 味”默认样式。

1. [Image to Code](agent-skills/web-design/image-to-code/SKILL.md) — 先以图像形式生成页面设计稿并仔细研究，再高保真地还原为网页代码。
2. [No AI Design Slop](agent-skills/ui/no-ai-design-slop/SKILL.md) — 在构建、修改或评审页面过程中识别并清除千篇一律的 AI 默认设计套路。
3. [3D Sky Background](agent-skills/3d/3d-sky-background/SKILL.md) — 构建符合相机透视的天空背景，具备地平线薄雾、方向一致的阳光以及从白昼到黑夜自然过渡的光照。

## 程序化短片制作

### What the Hand Remembers

用于在 Three.js 中制作第一人称短片的八项 Codex 技能。[阅读短片制作指南](agent-skills/procedural-film/README.md)。

1. [短片导演](agent-skills/procedural-film/direct-procedural-short-films/SKILL.md) — 围绕一个核心手势策划整部短片，并将其贯穿剪辑全过程。
2. [镜头运动](agent-skills/procedural-film/block-first-person-camera-motion/SKILL.md) — 调度第一人称视角下的前倾、转身或焦点切换。
3. [动态设计](agent-skills/procedural-film/design-motion-for-shot-transitions/SKILL.md) — 通过倒影、几何形态或速度变化自然衔接镜头。
4. [人类与机械手部](agent-skills/procedural-film/animate-human-and-robot-hands/SKILL.md) — 在拿起或放下道具时确保指尖与手腕始终保持真实接触。
5. [眼镜与镜片](agent-skills/procedural-film/render-eyewear-and-lens-distortion/SKILL.md) — 角色戴上眼镜时，让画面透过左右镜片产生真实折射。
6. [AR 文本与图形](agent-skills/procedural-film/design-spatial-ar-readouts/SKILL.md) — 将压力读数或标签精准锚定到其所测量的空间点位。
7. [点阵网格](agent-skills/procedural-film/project-surface-dot-grids/SKILL.md) — 让点阵网格在镜头运动过程中始终贴合目标表面。
8. [3D 写实光照](agent-skills/procedural-film/light-photorealistic-threejs-sets/SKILL.md) — 通过布光让金属、木材与玻璃表面的磨损质感在镜头下清晰可辨。

## Exuvia 交互技能

1. [Render Depth Snow](agent-skills/web-design/render-depth-snow/SKILL.md) — 焦点内的细腻冰晶、镜头前的半透明雪片以及随风飘曳的轨迹。
2. [Rain on Controls](agent-skills/web-design/rain-on-controls/SKILL.md) — 雨丝落在弧形边缘，汇聚成水珠沿表面滑落并最终滴落。
3. [Refract Rain Glass](agent-skills/web-design/refract-rain-glass/SKILL.md) — 实时场景透过流动水膜覆盖的斜切玻璃边缘发生折射。
4. [Align Diagonal Guides](agent-skills/web-design/align-diagonal-guides/SKILL.md) — 垂直参考轨紧贴内容边缘，并在小型空心方块处与镜像斜线精准交汇。
5. [Project Scan UI](agent-skills/web-design/project-scan-ui/SKILL.md) — 移动光束以可控停顿、分时文字显现与方向性模糊逐步揭开面板。

## Stillhertz 交互技能

来自 Stillhertz 落地页的四项动效。每项技能均包含可运行 Demo、浏览器预览图以及用于复刻或二创的提示词。

1. [Relight Windblown Portraits](agent-skills/web-design/relight-windblown-portraits/SKILL.md) — 使用 Seedream 5.5 与抠图流程准备透明背景人像，随后在悬停时重新打亮面部并驱动散落发丝随风飘动。[预览](agent-skills/web-design/relight-windblown-portraits/demo/preview.jpg) · [Demo 文件](agent-skills/web-design/relight-windblown-portraits/demo)
2. [Create Photo Grid Ripples](agent-skills/web-design/create-photo-grid-ripples/SKILL.md) — 为照片包裹三角网格，并在点击或轻触时向四周传递折射水波。[预览](agent-skills/web-design/create-photo-grid-ripples/demo/preview.jpg) · [Demo 文件](agent-skills/web-design/create-photo-grid-ripples/demo)
3. [Light Three.js Backgrounds](agent-skills/web-design/light-threejs-backgrounds/SKILL.md) — 照亮移动中的城市场景，并在镜头切换过程中始终保持前景文字清晰可读。[预览](agent-skills/web-design/light-threejs-backgrounds/demo/preview.jpg) · [Demo 文件](agent-skills/web-design/light-threejs-backgrounds/demo)
4. [Paint Ink on Scroll](agent-skills/web-design/paint-ink-on-scroll/SKILL.md) — 当地图或铁路线进入视口时，以湿墨水笔触实时绘制线条。[预览](agent-skills/web-design/paint-ink-on-scroll/demo/preview.jpg) · [Demo 文件](agent-skills/web-design/paint-ink-on-scroll/demo)

## Saltmere 交互技能

1. [Hover Particle Dissolve](agent-skills/3d/hover-particle-dissolve/SKILL.md) — 拂散真实模型表面的颗粒，再让它们自然回落重聚为原有轮廓。
2. [3D Feature Objects](agent-skills/3d/3d-feature-objects/SKILL.md) — 建模并打光一排陈列仪器，鼠标悬停时各自独立旋转。
3. [Interactive Topography](agent-skills/3d/interactive-topography/SKILL.md) — 为时间轴地图集绘制精细等高线，并构建按压触发地震波的立体浮雕地形。
4. [Gradient Border Flashlight](agent-skills/web-design/gradient-border-flashlight/SKILL.md) — 让一束柔和的光标灯光平滑掠过页面表面与相邻的渐变边框。

探索 [3D 渲染技能](agent-skills/3d/README.md)，涵盖超写实水体、水下丁达尔光束、虚拟漫游、天空光束、天空背景、落叶、四季变换、高精度材质与模型以及 200% Retina 渲染。

探索 [插画技能](agent-skills/illustration/README.md)，包含 15 种手写 SVG 插画风格，涵盖扁平风、描边卡通、半调网点、一笔画、等距视角与复古徽章等；每种风格均提供示例卡片、配色表、绘图工具包以及渲染与校验闭环。

在需要以下能力时，可以直接使用这些 Skills：
- 可复现的设计方向
- 可复用的游戏架构与玩法 QA
- 程序化的实现步骤
- 即拿即用的代码片段
- 常见避坑指南与质量护栏
- 可复用的工作流，而非一次性的聊天回答

---

## Agent 支持

本仓库特意采用纯 Markdown 与文件夹结构。

- **Codex**：执行任务前先加载对应的 `SKILL.md`。仓库级规范放在 `AGENTS.md` 中；本仓库内的浏览器相关任务应使用 Codex 内置浏览器。
- **Claude Code**：在 `CLAUDE.md` 中引用对应技能、将其复制到 Claude Skills 配置中，或直接打开 `SKILL.md` 作为工作上下文。
- **Cursor**：将 Cursor Rules 或对话上下文指向具体的技能文件夹，让可复用片段、约束与默认参数便于随时粘贴。
- **其他 Agent**：遵循相同约定——先读取匹配度最窄的具体技能，再按其中的步骤与参考链接执行。

---

## 设计理念

### 1) 提示词即资产
只要一次行之有效，就应该沉淀为可复用资产：
- 将提示词保存为文件
- 进行版本管理
- 建设提示词库与风格卡（stylecards）

### 2) 规范胜过凭感觉（Specs beat vibes）
获得稳定一致产出的最快方式是：
- 明确的约束条件
- 清晰的层级结构
- 每次迭代“只改 1–2 处”

### 3) 参考图胜过长篇文字
截图与示例本身就承载了：
- 字体、间距与色彩
- 布局节奏
- 图标风格

### 4) 技能即标准作业程序（SOP）
优秀的 Skill 会明确告诉 Agent：何时启用、第一步做什么、套用哪些默认值，以及要规避哪些常见错误。

---

## 仓库结构

```txt
agent-skills/
  3d/
    README.md
    3d-ultra-realistic-water/
    animate-procedural-birds/
    control-camera-lenses/
    3d-underwater-god-rays/
    3d-virtual-tour/
    3d-sky-rays/
    3d-sky-background/
    3d-falling-leaves/
    3d-four-seasons/
    relight-painted-surfaces/
    3d-high-resolution-textures/
    3d-high-poly-models/
    3d-harbour-water/
    3d-kasumidera-ultra-realism/
    3d-survey-scan/
    3d-construction-sequence/
    3d-modular-buildings/
    3d-retina-resolution/
  codex/
    audit-verify-explain-grade-5/
      SKILL.md
    build-daily-inspiration-sites/
      SKILL.md
    daily-ui-inspiration-capture/
      SKILL.md
  game-combat/
    README.md
    build-elemental-spells/
      SKILL.md
      assets/
    fire-smoke-skill-vfx/
      SKILL.md
      assets/
      demo/
    game-dev-combat-animation/
      SKILL.md
      references/
      scripts/
      templates/
    game-dev-combat-skill-polish/
      SKILL.md
      references/
      scripts/
      templates/
    ice-frost-skill-vfx/
      SKILL.md
      assets/
      demo/
    lightning-energy-skill-vfx/
      SKILL.md
      assets/
      demo/
    water-crystal-skill-vfx/
      SKILL.md
      assets/
      demo/
  game-development/
    README.md
    game-bosses/
      SKILL.md
      agents/
      assets/
      references/
      scripts/
    video-to-animations/
      SKILL.md
      agents/
      assets/
      references/
      scripts/
    procedural-dungeons/
      SKILL.md
      agents/
      assets/
      references/
      scripts/
    game-vfx/
      SKILL.md
      references/
      scripts/
    character-rig/
      SKILL.md
      references/
    aaa-realism-persistence/
      SKILL.md
      references/
    build-first-person-spellblade/
      SKILL.md
      assets/
    build-wayfinder-hud/
      SKILL.md
      assets/
    build-isometric-arpg/
      SKILL.md
    build-ultra-realistic-game-interiors/
      SKILL.md
    author-game-levels/
      SKILL.md
    design-action-combat/
      SKILL.md
    build-threejs-enemy-systems/
      SKILL.md
    build-game-monster-system/
      SKILL.md
    build-vesperfall-review-assets/
      SKILL.md
    game-dev-character-model/
      SKILL.md
      assets/
      demo/
      scripts/
    character-turnaround-sheet/
      SKILL.md
      references/
      assets/
    image-to-rigged-character/
      SKILL.md
      references/
      assets/
      scripts/
    test-playable-web-games/
      SKILL.md
    pixel-game/
      SKILL.md
      agents/
      references/
      assets/
    pixel-game-shaders/
      SKILL.md
      agents/
      references/
      assets/
    animated-pixel-backgrounds/
      SKILL.md
      agents/
      references/
      assets/
  illustration/
    README.md
    illustration-flat/
    illustration-outlined-cartoon/
    illustration-bold-pop/
    illustration-line-interior/
    illustration-flat-with-black/
    illustration-framed-panel/
    illustration-grainy-gouache/
    illustration-ink-sketch/
    illustration-vintage-emblem/
    illustration-halftone-line/
    illustration-one-line/
    illustration-isometric-v2/
    illustration-isometric-mono/
    illustration-teal-spot/
    illustration-two-colour-brush/
  media/
    aura-asset-images/
      SKILL.md
    unsplash-asset-images/
      SKILL.md
  video-editing/
    plan-youtube-tutorial/
      SKILL.md
      agents/
      references/
      scripts/
    review-video-scenes/
      SKILL.md
      agents/
      references/
      scripts/
    project-to-tutorial-film/
      SKILL.md
      REFERENCES.md
      references/
      scripts/
      starter/
    making-of-film/
      SKILL.md
      references/
      scripts/
      assets/
    genjutsu-scene/
      SKILL.md
      references/
      scripts/
    landing-page-to-tutorial/
      SKILL.md
      references/
      scripts/
    long-video-to-short/
      SKILL.md
      references/
      scripts/
    room-short-9x16/
      SKILL.md
      references/
      scripts/
      assets/
    short-release/
      SKILL.md
    short-twin-camera/
      SKILL.md
      scripts/
    sponsored-tutorial-film/
      SKILL.md
      references/
    techniques-short/
      SKILL.md
      references/
      scripts/
      example/
    tiktok-post/
      SKILL.md
    weekly-project-roundup/
      SKILL.md
      REFERENCES.md
      scripts/
  ui/
    design-first-ui-prompting/
      SKILL.md
      ARTICLE.md
      REFERENCES.md
  web-design/
    add-shader-cursor-trail/
      SKILL.md
    build-awwwards-quality-sites/
      SKILL.md
    pricing-page/
      SKILL.md
      REFERENCES.md
    landing-page/
      SKILL.md
      REFERENCES.md
    gsap/
      SKILL.md
      REFERENCES.md
    threejs/
      SKILL.md
      REFERENCES.md
    tailwindcss/
      SKILL.md
      REFERENCES.md
    matterjs/
      SKILL.md
    globe-gl/
      SKILL.md
    css-border-gradient/
      SKILL.md
    progressive-blur/
      SKILL.md
    animation-on-scroll/
      SKILL.md
    css-alpha-masking/
      SKILL.md
    vantajs/
      SKILL.md
      REFERENCES.md
    cobejs/
      SKILL.md
      REFERENCES.md
    unicorn-studio/
      SKILL.md
      REFERENCES.md
  workflow/
    README.md
    create-project-history/
      SKILL.md
      agents/
      references/
      scripts/
    release-threeui-demo/
    workflow-progress-screenshots/
    workflow-score-to-target/
    workflow-ship-change/
    workflow-threads-manager/
```

目录契约：

```txt
agent-skills/<category>/<skill-name>/
  SKILL.md            # required: frontmatter + workflow
  REFERENCES.md       # optional: links only
  ARTICLE.md          # optional: long-form explanation
  assets/             # optional: images, templates, examples
  scripts/            # optional: helper scripts
  demo/               # optional: visual or interaction proof
    index.html         # standalone HTML, CSS, and JavaScript
    PROMPT.md          # exact recreation and remix prompts
    assets/            # local demo assets when required
```

约定说明：
- `SKILL.md` 是 Agent 加载并执行的技能主文件。
- `REFERENCES.md` 仅存放链接，保持 `SKILL.md` 精炼。
- 视觉与交互类技能可附带可移植的 `demo/index.html` 与 `demo/PROMPT.md`。
- 工作流类技能在有助于验证效果时，可附带虚构的 `demo/input.md` 与 `demo/expected-output.md` 交接示例。
- 技能内容应保持**步骤化**（流程、模式、护栏），而非写成百科全书。
- 优先使用明确的触发条件：“Use when...” 远胜于模糊描述。
- 优先给出明确默认值：时长、间距、层级、命令与验收检查项。

---

## 当前技能库

本快照包含横跨十二个分类的 **310 项技能**。

以 `find agent-skills -name SKILL.md | sort` 的输出结果为准。

### Slipstream

来自雨夜机甲场景的三项技能，覆盖从投影分层到成片输出。

- [Slipstream captions](agent-skills/ui/slipstream-captions/SKILL.md) 渲染 JetBrains Mono 底部字幕条、打字机显现与做旧边缘。
- [Project depth-mapped layers](agent-skills/3d/project-depth-mapped-layers/SKILL.md) 在 Blender 中组装对齐的色彩、遮罩、深度、法线与粗糙度图层。
- [Relight layers in Blender](agent-skills/3d/relight-layers-in-blender/SKILL.md) 添加环绕面光源、光标导向控制与投射阴影。

### 3D 渲染（51）

- [Room 07](ROOM-07.md) — 可交互室内空间、装帧书籍、卡带检视、复古主机与发光站牌。

- [Sculpt Wax Seals](agent-skills/3d/sculpt-wax-seals/SKILL.md) — 在火漆印章中压出清晰纹样，配合会随视角移动并捕捉逆光的卷边。
- [Stage 3D Portraits](agent-skills/3d/stage-3d-portraits/SKILL.md) — 为肩部裁切、限制轨道旋转角度的 3D 人物精准调整手部、折扇与眼睑细节。
- [Light Shallow-Focus Groves](agent-skills/3d/light-shallow-focus-groves/SKILL.md) — 用真实树木、树冠投影与感知深度的镜头虚化烘托主体。

- [3D Floorplan Intro](agent-skills/3d/3d-floorplan-intro/SKILL.md) — 将 Three.js 场景化作 1:1 档案平面图加载开场，结合水墨/水彩显影、触感立体浮雕道具、陶土水墨折纸展开、材质实体化波前与植物生长动画。
- [Scroll 3D Scene Tour](agent-skills/3d/scroll-3d-scene-tour/SKILL.md) — 随页面滚动引导访客穿行 3D 场景各章节，结合曲线运镜、焦距浅景深、连续昼夜光影变化以及即时自由轨道视角切换。
- [Rig Modular Characters](agent-skills/3d/rig-modular-characters/SKILL.md) — 将角色原画转化为带独立头发的装甲骨骼绑定，完成动作检查与原生 4K 评审。
- [Build the Ashwyrm Character](agent-skills/3d/build-ashwyrm-character/SKILL.md) — 在 Blender 中将 17 个独立 Tripo 部件装配到一套 HumGen 骨骼上，并核检导出部件与 4K 贴图。
- [Animate Ashwyrm](agent-skills/3d/animate-ashwyrm-moves/SKILL.md) — 重定向 25 组动作、校正手足接触点，并在导出后验证坐姿与睡眠状态过渡。
- [Simulate Character Cloth](agent-skills/3d/simulate-character-cloth/SKILL.md) — 在 Blender 中烘焙腰带与围巾布料解算，并在导出角色上测试褶皱、固定点与风力控制。

- [Hover Particle Dissolve](agent-skills/3d/hover-particle-dissolve/SKILL.md) — 拂散真实模型表面的颗粒，再让它们自然回落重聚为原有轮廓。
- [3D Feature Objects](agent-skills/3d/3d-feature-objects/SKILL.md) — 建模并打光一排陈列仪器，鼠标悬停时各自独立旋转。
- [Interactive Topography](agent-skills/3d/interactive-topography/SKILL.md) — 为时间轴地图集绘制精细等高线，并构建按压触发地震波的立体浮雕地形。
- [Light a Three.js Workspace](agent-skills/3d/light-a-threejs-workspace/SKILL.md) — 搭建带有可动百叶窗与深度裁切丁达尔光束的质感书桌场景。
- [Model Three.js Control Icons](agent-skills/3d/model-threejs-control-icons/SKILL.md) — 为小型实体仪器建模并渲染至共享图标图集。

- [Woodland Chapter Cameras](agent-skills/3d/woodland-chapter-cameras/SKILL.md) — 在多个滚动章节中调度同一片实时林地场景。
- [Perching Butterfly](agent-skills/3d/perching-butterfly/SKILL.md) — 为蝴蝶制作贴合落点的栖息姿态与循环飞行动画。
- [Forest Floor Specimen](agent-skills/3d/forest-floor-specimen/SKILL.md) — 培育可供多角度观察的蕨类与苔藓标本，适用于自然图鉴场景。

富有氛围感与细节的 Three.js 3D 场景。详见 [3D 指南](agent-skills/3d/README.md)。
- [3D ultra-realistic water](agent-skills/3d/3d-ultra-realistic-water/) 涵盖辽阔海面与浅溪水流、折射以及礁石周边的倒影。
- [Animate procedural birds](agent-skills/3d/animate-procedural-birds/) 涵盖鸟类剪影、收拢羽毛、落地爪姿与振翅飞行。
- [Control camera lenses](agent-skills/3d/control-camera-lenses/) 涵盖 Three.js 中的焦距控制、视线追踪与浅景深虚化。
- `3d-underwater-god-rays` - 穿透水体的体积光束，伴随焦散与涟漪水面。
- `3d-virtual-tour` - 引导式漫游、房间与平面图导航以及轨道视角检视。
- `3d-sky-rays` - 受屋檐、枝叶与场景遮挡塑形的阳光光束。
- `3d-sky-background` - 具备协调地平线与环境光的程序化或全景天空。
- `3d-falling-leaves` - 随风翻滚飘落的实例化落叶。
- `3d-four-seasons` - 春夏秋冬协同联动的材质、植被、光照与粒子效果。
- [relight-painted-surfaces](agent-skills/3d/relight-painted-surfaces/SKILL.md) - 利用深度、法线与粗糙度贴图，在手绘金属、皮肤与布料表面实现动态影棚布光。
- `3d-high-resolution-textures` - 具备正确 UV、纹理过滤与渐进加载的锐利 PBR 材质。
- `3d-high-poly-models` - 兼具精细轮廓与实用多级细节（LOD）的高模方案。
- [3d-survey-scan](agent-skills/3d/3d-survey-scan/SKILL.md) - 以青色脉冲扫过场景物体，沿真实网格边线勾勒轮廓。
- [3d-construction-sequence](agent-skills/3d/3d-construction-sequence/SKILL.md) - 从地基到屋顶逐步拼装建筑，实现线框与刚体部件的同步显现。
- [3d-modular-buildings](agent-skills/3d/3d-modular-buildings/SKILL.md) — 建模在远观与平视高度均具辨识度的结构开间、入口与屋顶轮廓。
- [3d-harbour-water](agent-skills/3d/3d-harbour-water/SKILL.md) - 在雨点微澜的水面上映出码头灯光，让快艇随涌浪起伏并在转弯时留下尾迹。
- [3d-kasumidera-ultra-realism](agent-skills/3d/3d-kasumidera-ultra-realism/SKILL.md) - 构建可漫步的绘画感 Three.js 场景，包含温润漆器、精细榫卯、层叠云海以及 200% 放大评审的材质细节。
- `3d-wood-material` - 带有纹理、毛孔、漆面、刀痕与端面木纹的程序化木材。
- `3d-cloth-material` - 具备织物经纬、光泽、褶皱、包边与毛边的布料材质。
- `3d-paper-material` - 呈现纤维、毛边、透光感与折痕的和纸、棉纸与牛皮纸。
- `3d-metal-material` - 带有拉丝纹、划痕与包浆的钢、黄铜、黄金与红铜材质。
- `3d-orbit-inspect-demo` - 悬停时微微倾斜、点击后抬升进入全景检视模式的 3D 物件。
- `3d-wood-lighting-scorecard` - 暖色主光、光束与浮尘，并附带 10 分制渲染评分卡。
- `3d-retina-resolution` - 固定 200% 渲染与正确的 HiDPI 尺寸适配。

### Codex 工作流（20）

面向可复现 Codex 工作的实操技能：
- `article-prompts-to-skills` - 将文章与提示词合集转化为聚焦、经过校验的技能包。
- `audit-reference-originality` - 将网站与参考案例对比，识别原创性风险。
- `audit-verify-explain-grade-5` - 审查成果、核验论断，并用浅显直白的语言解释结果。
- `browser-video-recording` - 根据脚本化 UI 场景渲染精致的浏览器录屏视频。
- `build-daily-inspiration-sites` - 将五份采集到的参考转化为五个原创 Sites 站点。
- `codex-gpt-image-2-5-flare` - 使用 Codex 内置生图能力生成或编辑美术素材：透明装饰元素、精灵图、徽章与 UI 图形。
- `daily-ui-inspiration-capture` - 定期沉淀包含截图、动效与提示词的 UI 灵感包。
- `elevenlabs-tts` - 基于本地声线配置生成可复用的 ElevenLabs 旁白配音。
- `generate-reference-inspired-brand-worlds` - 将参考案例的视觉语法转化为原创品牌世界观方向。
- `html-to-interaction-prompts` - 将 HTML 页面转化为配截图的交互提示词文章。
- `implement-fog-of-war` - 为 Three.js 动作游戏实现柔和、感知墙体遮挡的战争迷雾与视野系统。
- `iterate-until-verified` - 面向复杂任务的提示词无关“执行-验证”迭代闭环。
- `optimize-web-animations` - 分析并降低动画、Canvas 与 WebGL 的性能开销。
- `performance-profiling` - 使用 Instruments、诊断工具与 MetricKit 进行 Apple 平台性能剖析。
- `publish-project-to-github` - 将成品项目打包发布为带有 README、预览图与 GitHub Pages 链接的仓库。
- `stitched-full-page-capture` - 面向懒加载、动效与 WebGL 页面的可靠整页长截图方案。
- `video-to-superprompt` - 解析参考视频并生成详尽的复刻提示词。
- `web-technique-to-skill` - 将你已经做出的网页特效沉淀为可复用的 Web 设计技能。
- `write-like-meng-on-x` - 对照作者语料校准简洁利落的 X（Twitter）推文草稿。
- `x-bookmark-quote-posts` - 将近期 X 书签整理为有据可查的引用转推草稿。

### 媒体与视觉资产（7）

选图、视频与数字分身相关技能：
- `aura-asset-images` - 使用 Aura Assets 获取图库风格的设计与营销图像。
- `unsplash-asset-images` - 按使用场景、裁切方式与画幅比例挑选高质量 Unsplash 素材。
- `create-ai-avatar` - 打造属于你自己的 HeyGen 数字分身，用你自己的克隆声线说出新台词。
- `digital-twin` - 在你自己的房间中生成写实定妆照、口播片段与克隆声线台词。
- `html-explainer-video` - 结合脚本、配音与 HTML 场景生成一分钟解说视频。
- `html-reel` - 将推文、视频或落地页转化为每处剪辑都精准卡词的 9:16 竖屏短视频。
- `url-to-motion-design` - 将指定 URL 的发布短片或帖子转化为 Fil HTML 动态设计场景。

### 视频剪辑（14）

- [Plan a YouTube Tutorial](agent-skills/video-editing/plan-youtube-tutorial/SKILL.md) · 从成品演示与观众最关心的问题切入，围绕真实提示词规划五节课程，并核查每种版式所占时长。

- [Review Video Scenes](agent-skills/video-editing/review-video-scenes/SKILL.md) — 对照已定稿的开场逐镜检查：已有镜头按时间码列出修改清单待确认，新建镜头则在制作时即时修正。

- [Weekly Project Roundup](agent-skills/video-editing/weekly-project-roundup/SKILL.md) — 将四条以链接打头的项目介绍与由原始录屏拼接而成的 2×2 画面视频配对呈现。

- `genjutsu-scene` - 将你自己置身于游戏、three.js 或 Blender 世界的服装与光影之中，以你本人的面容与声音说出设定台词：由 HeyGen Avatar 6 数字分身驱动 Genjutsu 动作迁移，配以针对你声线的 Sync Lipsync 3 口型同步、4K60 插入镜头以及盲测评审。
- `landing-page-to-tutorial` - 覆盖 15 到 25 分钟 YouTube 教程的全链路制作，以使用编码模型设计和构建落地页为主线：先回答 14 个筹备问题，随后依次产出大纲、固定顺序的页面提示词、带过程日志的构建、4K60 真实演示、基于核实事实的脚本、以实操演示而非 PPT 汇报为核心的成片、导出检查、免费资源包、正式发布、配套短视频与社媒帖子，并将各环节交由对应专职技能执行。
- `long-video-to-short` - 从已完成的横屏长视频提炼 60 秒 9:16 竖屏短视频（Reels、Shorts、TikTok）：使用克隆声线配音、按短语精准卡音的字幕、长视频原素材打底、由 HeyGen Avatar 6 数字分身出镜（仅在需要的镜头做 Higgsfield Genjutsu 换装）、导出两版小于 30 MB 的剪辑、成片校验、独立评审，并将待发帖文暂存为暂停状态。
- `room-short-9x16` - 设定在你自己的 3D 房间内的 60 秒 9:16 短视频：先确认静帧、分镜、Blender 场景、脚本、封面与发布配置，随后依次完成黑白分镜、统一画风的场景静帧、租用 GPU 在 Blender 中渲染真实设备演示画面、用 Seedance 2.5 生成真人出镜（先出草稿再对精选镜头输出 1080p 成片）、画面内排版文字、基于量化参考的配乐、以封面作为首帧、两版成片、全面质检与评审，并附带全部提示词。
- `sponsored-tutorial-film` - 完全使用 HTML 制作的 20 到 30 分钟品牌赞助 YouTube 教程，复刻一部真实商业合作片的完整做法：合作简报与合规表述边界、事实清单、策划与版式、遵循赞助方措辞规范的脚本、逐词重对时间的克隆声线、按时间轴绘制的场景（真实应用、真实录屏、还原 Claude Code 窗口实时输入真实提示词并与结果同屏展示）、在真实账号上实测赞助方产品并按真实界面用 HTML 重绘、带审计工具的单一高亮规范、用精炼标签取代滚动字幕、画中画气泡中的 HeyGen Avatar 6 数字分身、Blender 空镜、按 earshot 技能规范加入少量真实音效、在 RunPod 上严格 4K60 渲染并扫描杂帧、全套质检（清晰度、高亮、停顿、闪烁、杂帧、帧网格）、以单镜 9/10 为目标的盲测评审与返修轮次，并附带首部成片的全部笔记与结果。
- `short-release` - 在 Instagram、YouTube Shorts 与 TikTok 发布已完成的 9:16 短视频并完成收尾闭环：一套主文案搭配各平台变体、提前配置评论关键词自动私信（Auto-DM）、设置 Shorts 关联视频、通过 TikTok Studio 发布 TikTok、发后与次日复查、附送免费资源包、为每项公开动作记账留痕，并列出仍待跟进的事项。
- [short-twin-camera](agent-skills/video-editing/short-twin-camera/SKILL.md) - 使用统一的 HeyGen Avatar 6 训练形象重剪竖屏短视频，在开头、中段与结尾采用上方演示、下方数字分身的构图，并导出 Instagram 与 Shorts/TikTok 两版剪辑。
- `tiktok-post` - 针对 API 应用显示“已发布”却始终未出现在账号上的情况，改用网页端 TikTok Studio 发布或定时排期视频：创作者拖入文件后，由 Agent 设置文案、公开可见与 AI 生成标签、核对检查项、在人工输入确认后发布并回读确认发布结果。
- [`project-to-tutorial-film`](agent-skills/video-editing/project-to-tutorial-film/SKILL.md) - 将任意已完成的项目（落地页、游戏、应用、3D 作品、插件）及其提示词、提交记录、图片、视频、代码与工作流历史，转化为一部质感、节奏与声音媲美 Saltmere 短片的 20 到 30 分钟 4K60 深度 YouTube 教程。真实场景均以可运行代码呈现：画面构图、液态玻璃、粒子打字、点阵扫描、实时 3D 物件、桌面镜头、Claude Code 与 Codex 窗口、镜头框与人声配方；你只需提供项目的素材、文案与配色，其余涵盖读取项目历史、4K60 录屏采集、按人声对齐每一幕、渲染、混音与质检的全套工具均已备齐。
- `making-of-film` - 从成品项目制作 4–5 分钟“我是如何做出 X 的” YouTube 短片：使用本人声线脚本、项目原汁原味的视觉与录屏、每处切镜精准卡词、关键节点穿插数字分身、4K60 输出与盲测评审。
- [`techniques-short`](agent-skills/video-editing/techniques-short/SKILL.md) - 制作一条 55 秒 9:16“我是如何做到这个的”短视频，展示你作品背后的 3 到 4 项核心技巧且全部落在实际成品上：在虚拟时钟下全宽录制实时页面并推进特写、将真实提示词随克隆声线同步键入屏幕并配以注释与评分、由 HeyGen Avatar 6 数字分身担任开场钩子、中段过渡与结尾出镜，并输出两版剪辑（Instagram 评论关键词版与 Shorts/TikTok 完整版）。单份 `short.json` 驱动全套工具链——录制器、时间轴、数字分身槽位、文字层、合成器、混音、导出、检查项与评审表，并附带首条短视频的完整构建示例。

### UI（9）

- [Black Liquid Glass](agent-skills/ui/black-liquid-glass/SKILL.md) — 让动态背景透过深色玻璃按钮产生折射，并在按钮顶部边缘汇聚墨色光泽。

- [Refract Liquid Glass](agent-skills/ui/refract-liquid-glass/SKILL.md) — 让实时背景透过可拖拽的圆角玻璃透镜产生折射弯曲。
- [Shade a Glass Button Press](agent-skills/ui/shade-glass-button-press/SKILL.md) — 在触点处压出透镜凹陷，并沿表面向外释放涟漪波纹。

- [Moss Glass Controls](agent-skills/ui/moss-glass-controls/SKILL.md) — 构建深苔藓色玻璃卡片与边缘发光按钮。
- [Segmented Field Menu](agent-skills/ui/segmented-field-menu/SKILL.md) — 打造右上角分段停靠栏与同步联动章节状态。

- `audit-ai-design-slop` - 审查网站、应用与设计原型中的“AI 套路化设计”与 UI 缺陷，并给出具体证据。
- `no-ai-design-slop` - 在创建或修改 UI 时提前规避并清除平庸的 AI 默认样式。

#### `design-first-ui-prompting`
设计优先的 UI 提示词体系：
- 提示词模板（目标 → 形式 → 布局 → 字体 → 色彩 → 约束）
- “多方案变体 > 盲目重摇”工作流
- 反向提示词 / 护栏
- 两阶段排版工作流（先生成布局，再在 Figma 中精排字体）

包含文件：
- `agent-skills/ui/design-first-ui-prompting/SKILL.md`
- `agent-skills/ui/design-first-ui-prompting/ARTICLE.md`

### 插画（14）

以手写 SVG 实现的原创点缀插画，每种风格对应一项独立技能，均配备三张示例卡片、实测配色表、绘图工具包、无头渲染器与代码检查器。详见[插画指南](agent-skills/illustration/README.md)。
- `illustration-flat` - 无描边、薰衣草紫与暖阳黄填色、飘浮彩纸屑。
- `illustration-outlined-cartoon` - 墨线勾边、大头比例、星芒十字点缀。
- `illustration-bold-pop` - 藏青色立体挤出、排线阴影、高饱和几何造型。
- `illustration-line-interior` - 靛蓝细线、留白填充、克制点缀色。
- `illustration-flat-with-black` - 纯黑色块、丹宁蓝与叶绿色搭配。
- `illustration-framed-panel` - 粉彩卡片、紫罗兰画框、突破边框的立体元素。
- `illustration-grainy-gouache` - Riso 颗粒质感、柔和明暗、治愈系小动物。
- `illustration-ink-sketch` - 抖动手绘笔触、排线阴影、灵动大眼睛。
- `illustration-vintage-emblem` - 精简色板、细线框饰、窄体复古字标。
- `illustration-halftone-line` - 黑色线条、半调网点、开放式轮廓。
- `illustration-one-line` - 连续回环一笔画、轻微套印错位色块。
- `illustration-isometric-mono` - 纯正等距视角、绿色色阶、平台底座。
- `illustration-teal-spot` - 青绿色阶、硬边投影、悬浮装饰元素。
- `illustration-two-colour-brush` - 黑色马克笔刷、薄荷色块、曲线迷彩纹理。

### 游戏战斗（7）

[Elemental spells](agent-skills/game-combat/build-elemental-spells/SKILL.md) 涵盖火球、连锁闪电与冰箭从施法出手到目标判定、碰撞、伤害结算及地表反应的完整流程。

视觉表现与可读性向《暗黑破坏神 IV》看齐的战斗动画与战斗技能体系，配备量化盲测机制，以及涵盖能量、火焰、水流与冰霜技能的可复用特效语言。详见[游戏战斗指南](agent-skills/game-combat/README.md)。
- `fire-smoke-skill-vfx` - 在 Three.js 中将火焰技能特效统一为一套视觉语言：随浮力升腾的射线步进火焰（从白热核心过渡到深红焰尖，细节按火焰缓冲区带宽限制）；拆分为高低错落火簇并带飞溅火舌的火墙；螺旋片状火龙卷；仅受火光照明的炭黑烟雾（条状烟幕、带炽热裂缝的翻涌浓烟与缕缕轻烟）；冷却成灰的余烬、热浪折射以及热区仍在阴燃松针的焦土，并附带可复用模块、基于 CC0 扫描地面的五阶段演示以及对照目标图的评分卡。
- `game-dev-combat-animation` - 按照编号化的手臂、手腕与手部规范构建、修复与评审攻击动作与招式组合，配合真实网格逐帧测试与盲测评审。
- `game-dev-combat-skill-polish` - 由两位盲测评委按 10 分制为战斗技能打分，将最薄弱环节拉升至达标线（面向可读性或对标《暗黑破坏神 IV》等美术参考），附带步进时钟录屏、接触帧序列图与评审脚本。
- `ice-frost-skill-vfx` - 在 Three.js 中将冰雪技能特效统一为一套视觉语言：在 CPU 上以竞争树形式生长并按到达时间在地表显现的枝晶霜纹（含纤细羽纹、白霜、晶点闪光与炽亮生长尖端）；沿霜线破土而出的多面体冰刺，对其自身平面进行光线追踪（含折射、全内反射、比尔-朗伯蓝调、气泡与内部裂纹网），沿可见裂面碎裂后平稳落回地面；原地翻涌的低空雾带、螺旋分布细雪构成的暴雪柱，以及带雪丘、硬雪壳、斜射月光与两类闪光粒子的扫描雪地，附带两个可复用模块、基于 CC0 扫描地面的五阶段演示与对照目标图的评分卡。
- `lightning-energy-skill-vfx` - 在 Three.js 中将雷电能量技能特效统一为一套视觉语言：以阶梯先导形式延伸、迸亮、滞留并消退的单次放电闪电，带有分叉再分叉的纤细枝杈；原地翻涌、自带撕裂黑影并跃动等离子球电弧的雷云球；沿石缝爬行的地面电击；纯折射空气激波前缘、火花、碎石以及负片水墨冲击帧，附带可复用模块、基于 CC0 扫描地面的五阶段演示与盲测评分卡。
- `water-crystal-skill-vfx` - 在 Three.js 中将水与水晶技能特效统一为一套视觉语言：通过折射与镜面反射而非廉价青绿发光呈现清澈水体；以球体追踪构建的水球，借水滴模态、毛细波环与漂移扭曲在原地变形，呈现锐利倒置地平线与银色边缘；从潮汐水洼卷起的水珠流、抽打成残缺不对称水冠的水鞭以及解析涟漪环与雨滴；自水中生长而出并对自身平面进行追踪的石英晶体（全内反射、限幅色散边缘、裂纹盘、白热根部辉光与攀升共振带），碎裂后碎片真实贴合岩石表面静止；以及按目标图布局在潮间带岩滩上的平静镜面水洼与月光闪烁光柱，附带可复用模块、基于 CC0 扫描地面的五阶段演示与目标图评分卡。

### 游戏开发（52）

可游玩的 Three.js 与浏览器游戏工作流。技能选型表与系统边界请参阅[游戏开发指南](agent-skills/game-development/README.md)。

关于响应式法术特效、分部件角色绑定与动态画面视觉测试，请参阅[Alderford 游戏技能](#alderford-game-skills)。

使用[三项 Rain Hollow 技能](#rain-hollow)生成程序化地牢、编排 Boss 战并将参考视频转化为卡点攻击动作。

来自 Brackenmere：使用 [First-person spellblade](agent-skills/game-development/build-first-person-spellblade/SKILL.md) 实现持剑手感与副手施法，用 [Elemental spells](agent-skills/game-combat/build-elemental-spells/SKILL.md) 构建法术特效与命中判定，用 [Wayfinder HUD](agent-skills/game-development/build-wayfinder-hud/SKILL.md) 打造手绘地图、头像、技能栏与 Logo。

使用 [Fishing](agent-skills/game-development/build-game-fishing/SKILL.md)、[Cooking](agent-skills/game-development/build-game-cooking/SKILL.md) 与 [Farming](agent-skills/game-development/build-game-farming/SKILL.md) 搭建 Bellwater 的食物采集与烹饪系统。每项技能均包含实现指南与带测试的精简 JavaScript 示例。

来自 Bellwater Post Town：[3D 建筑结构](agent-skills/game-development/site-3d-game-structures/SKILL.md)、[玻璃质感游戏 UI](agent-skills/game-development/design-glass-game-hud/SKILL.md)、[游戏音效](agent-skills/game-development/author-game-foley/SKILL.md)、[3D 地形贴图](agent-skills/game-development/texture-3d-game-landscapes/SKILL.md)、[3D 建造动画](agent-skills/game-development/animate-3d-construction/SKILL.md)。

来自 Halcyon：使用 [Pixel game](agent-skills/game-development/pixel-game/SKILL.md) 构建主循环、玩家与敌人，用 [Pixel game shaders](agent-skills/game-development/pixel-game-shaders/SKILL.md) 叠加 Canvas 之上的 WebGL2 特效，用 [Animated pixel backgrounds](agent-skills/game-development/animated-pixel-backgrounds/SKILL.md) 呈现雨效、倒影与光照。

来自 Tideworks 驾驶游戏：[Image to 3D Character](agent-skills/game-development/image-to-3d-character/SKILL.md)、[Procedural 3D Cars](agent-skills/game-development/model-procedural-3d-cars/SKILL.md)、[Retro 3D Worlds](agent-skills/game-development/build-retrofuturistic-3d-worlds/SKILL.md)。

来自 three.js 课程角色篇：[Character Turnaround Sheet](agent-skills/game-development/character-turnaround-sheet/SKILL.md)（需求简报、情绪板、三视图、正背面视图）与 [Image to Rigged Character](agent-skills/game-development/image-to-rigged-character/SKILL.md)（Tripo H3.5 与 Smart Mesh 对比、骨骼绑定，以及 three.js 中的待机、行走与奔跑动作）。

基础架构与世界构建：
- [`build-ultra-realistic-game-interiors`](agent-skills/game-development/build-ultra-realistic-game-interiors/SKILL.md)、`build-isometric-arpg`、`author-game-levels`、`build-game-map-editor`、`build-game-camera-controls`、`build-mobile-threejs-games`

战斗、敌人与遭遇战：
- `design-action-combat`、`build-threejs-enemy-systems`、`build-game-monster-system`、`tune-enemy-ai`、`design-game-encounters`

玩家系统与反馈：
- `build-game-inventory`、`create-game-vfx`、`build-game-audio-feedback`、`build-game-changelog`
- [`build-point-cloud-scan`](agent-skills/game-development/build-point-cloud-scan/SKILL.md)、[`build-lens-raindrops`](agent-skills/game-development/build-lens-raindrops/SKILL.md)、[`build-3d-character-selector`](agent-skills/game-development/build-3d-character-selector/SKILL.md)

资产、性能、QA 与发布：
- `game-dev-character-model`、`build-rigged-game-assets`、`build-hybrid-game-assets`、`build-vesperfall-review-assets`、`optimize-threejs-games`、`test-playable-web-games`、`ship-web-games`

演示示例：[`game-dev-character-model`](agent-skills/game-development/game-dev-character-model/demo/index.html) - 一位原创女主角的概念图、A-pose 前后对比及四角度核验视图。

### 网页设计（117）

- [Fold Origami Lettering](agent-skills/web-design/fold-origami-lettering/SKILL.md) — 勾勒折纸字形、保留开放镂空结构，并为每一道折痕制作独立动画。

关于人像打光、波纹、光照与墨水效果，请参阅[四项 Stillhertz 技能](#stillhertz-interaction-skills)。

- [Ink Brush Heading](agent-skills/web-design/ink-brush-heading/SKILL.md) — 制作手绘枯笔水墨与书法标题，包含无白边光学 Alpha 提取、渐变着色、无障碍 HTML 语义结构以及协调的笔刷/编辑排版搭配。
- [Image to Code](agent-skills/web-design/image-to-code/SKILL.md) — 先以图像形式生成页面设计稿并仔细研究，再高保真地还原为网页代码。
- [Gradient Border Flashlight](agent-skills/web-design/gradient-border-flashlight/SKILL.md) — 让一束柔和的光标灯光平滑掠过页面表面与相邻的渐变边框。
- [Scroll Mesh Survey](agent-skills/web-design/scroll-mesh-survey/SKILL.md) — 随滚动在鲜活形态表面扫过可逆的拓扑测绘光带。
- [Sylva Field Guide Layout](agent-skills/web-design/sylva-field-guide-layout/SKILL.md) — 对齐野外图鉴风格的字体排版、分隔线与图注。
- [Compose a Woodland Landing Page](agent-skills/web-design/compose-a-woodland-landing-page/SKILL.md) — 围绕生机盎然的林地场景编排编辑感落地页。
- [Pollen Pointer Trail](agent-skills/web-design/pollen-pointer-trail/SKILL.md) — 在固定性能预算内沿光标轨迹播撒轻柔花粉粒子。

Folvra 工作室技法

- [动态手绘背景](agent-skills/web-design/animate-ink-landscapes/SKILL.md) · 在水彩晕染落定于页面之前，先以粗犷墨线逐笔绘出风景。
- [悬停显墨](agent-skills/web-design/reveal-ink-on-hover/SKILL.md) · 在彩绘抠图上随光标移动精准显现底层对位墨线稿。
- [新古典主义 UI](agent-skills/web-design/design-neoclassical-pages/SKILL.md) · 构建配海港油画、精致细线与实时账户控件的响应式账簿跨页界面。
- [Neoclassical Ledger UI](agent-skills/web-design/neoclassical-ledger-ui/SKILL.md)
- [Dither and ASCII Ink Hover](agent-skills/web-design/dither-ascii-ink-hover/SKILL.md)
- [Generate a Ledger Logo Register](agent-skills/web-design/generate-ledger-logo-register/SKILL.md)
- [Painted Product Showcase](agent-skills/web-design/painted-product-showcase/SKILL.md)
- [Scroll-Scrubbed Object Handoff](agent-skills/web-design/scroll-scrubbed-object-handoff/SKILL.md)

转化与工程实现：
- `build-awwwards-quality-sites`、`landing-page`、`pricing-page`、`tailwindcss`、`animation-systems`、`webgl-landing-steering`

动效与滚动：
- `animation-on-scroll`、`cinematic-gsap-lenis-motion-system`、`cinematic-scroll-storytelling`、`gsap`、`gsap-scrolltrigger-storytelling`、`horizontal-scroll-scenes`、`marquee-loop`、`masked-reveal`、`staggered-word-reveal`

WebGL、Canvas 与 3D：
- `add-mouse-driven-orbit`、`add-shader-cursor-trail`、`background-grid-webgl`、`build-interactive-particle-trail`、`build-threejs-scroll-worlds`、`build-wireframe-scan-reveal`、`fire-paper-loader`、`cobejs`、`globe-gl`、`globe-particles`、`matterjs`、`threejs`、`threejs-landscape`、`threejs-towers`、`threejs-weather`、`paper-cinder-transition`、`unicorn-studio`、`vantajs`、`webgl-3d-object`、`webgl-laser`

CSS 质感与细节：
- `beautiful-shadows`、`company-logos`、`container-lines`、`corner-diagonals`、`corner-lasers`、`css-alpha-masking`、`css-border-gradient`、`gooey-blob-system`、`number-details`、`progressive-blur`、`solar-duotone-bold`

布局体系：
- `agency-grid-layout-minimal`、`book-serif-index`、`editorial-tech`、`framed-grid-layout`、`image-first-grid-layout`、`nested-container-frames`、`split-layout-technical`、`technical-wireframe-info-layout`

视觉风格与页面氛围：
- `atmosphere-background`、`blue-cloudy-clean-modern`、`blue-laser-clean-glass-layout`、`bright-green-tech-system-webgl`、`clean-minimal-beige-light-mode`、`dark-blue-contrasting-clean`、`dark-glass-clean-layout`、`dither-background`、`dither-laser-dark-mode`、`framed-tech-dark-border-gradient`、`funky-purple-container-tech`、`glass-dark-mode-clock`、`glass-dark-ui`、`high-contrast-skeuomorphic-clean`、`light-mode-paper-technical`、`mesh-gradient-dark-blue-clean`、`nested-container-clean-agency`、`orange-clean-paper-saas`、`skeuomorphic-ui`、`tech-green-dark-mode-modern`

其他交互、叙事与产品体系：
- `ambient-section-particles`、`beam-glow-states`、`documentary-brutalist-agency`、`editorial-portfolio-chapters`、`editorial-service-booking`、`falling-leaves`、`html-demo`、`liquid-metal-border`、`operational-enterprise-ai`、`pointer-trail-emitter`、`product-proof-saas`、`reveal-hover-effect`、`scroll-progress-timeline`、`scroll-scrubbed-visual-sequence`、`scroll-scrubbed-word-reveal`、`scroll-world-storytelling`、`shaders-cursor-ripples`、`thinking-orbs`

### 工作流（6）

如何在真实项目中与 Agent 协作：将每个对话线程里反复强调的规则沉淀为配有脚本的标准流程。详见[工作流指南](agent-skills/workflow/README.md)。

- [Create Project History](agent-skills/workflow/create-project-history/SKILL.md) · 留存原始提示词，并将每次重要改动与背后的工具、技能、素材及参考关联起来。
- [Release a ThreeUI Demo](agent-skills/workflow/release-threeui-demo/SKILL.md) - 采集 4K60 母版视频，发布交互预览与三项技能，并准备好适配各平台的 Fil 帖子。
- `workflow-progress-screenshots` - 随着工作推进主动发送起始、关键节点与最终结果的真实截图，附带无头截图与左右对比脚本。
- `workflow-score-to-target` - 基于锚定评分标准按 10 分制打分，经独立评审后逐轮迭代优化，直到每项指标达标。
- `workflow-ship-change` - 规范交付每一次变更：截图、更新日志、测试、仅改动归属文件、快进推送、先草稿后上线、体积极限度量及 50 MB 熔断上限。
- `workflow-threads-manager` - 统筹管理同一仓库上的多个 Agent 线程：追踪已合并项、已上线项、更新日志遗漏项、待归档项以及被中断的线程。

### Mac 开发（3）

内嵌实时 three.js 场景的原生 Mac 应用，源自我的全屋 3D 智能家居应用 Andon。详见 [Mac 开发指南](agent-skills/mac-development/README.md)。

- [Build a Mac App with three.js](agent-skills/mac-development/build-mac-app-with-threejs/SKILL.md) - 在 WKWebView 中承载 three.js 引擎的 SwiftUI 应用：通信契约、桥接层、演示数据、空闲时 0 帧渲染、构建脚本及双端测试。
- [Reverse Engineer Devices and Apps](agent-skills/mac-development/reverse-engineer-devices-and-apps/SKILL.md) - 在正式集成前摸清设备通信方式：用 pyatv 分析 AirPlay 下的 HomePod，并通过 REA 核验 Hue 桥接器证书与 Philips 根证书的链式关系。
- [3D Realism with Dream Loop](agent-skills/mac-development/3d-realism-with-dream-loop/SKILL.md) - 围绕 Anshu Chimala 的 Dream Loop 构建的分部件评分卡、目标参考图、盲测评审、Blender 与 Poly Haven 资产以及务实的收手标准。

</details>

<details>
<summary>贡献与仓库说明</summary>

## 如何新增一项技能（工作流）

1) 创建文件夹：
- `agent-skills/<category>/<skill-name>/`

2) 添加 `SKILL.md`：
- Frontmatter：`name`、`description`
- 正文内容：适用时机、工作流、常见坑、配方示例、需要向用户确认的问题

3) 在有助于提供视觉或交互证明时，添加可移植 Demo：
- 包含内联 CSS 与 JavaScript 的 `demo/index.html`
- 包含最小化、复刻与二创提示词的 `demo/PROMPT.md`
- 存放于 `demo/assets/` 下的本地文件

4) （可选）添加 `REFERENCES.md`：
- 仅包含文档链接

5) 验证技能契约：
- 明确的触发条件
- 具体可执行的流程
- 可复用的代码片段或命令
- 避坑提示与验收检查
- 不含密钥或私有客户信息

6) 提交代码：
- 每项技能单独小步提交
- 清晰的提交信息，通常写作 `Add <skill-name> skill` 或 `Update <skill-name> skill`

---

## 写作风格

- 保持 Meng To 的风格：易于扫读、务实、自信。
- 优先给出约束与默认值。
- 拒绝废话。
- 长篇深度解析放在 `ARTICLE.md` 中，不要塞进 `SKILL.md`。
- 参考资料放在 `REFERENCES.md` 中，不要混入工作流正文。

---

## 维护思路

- 随着技能库增长，及时同步更新各分类 README 文件。
- 待首选配置方案稳定后，补充 Codex、Claude Code 与 Cursor 的安装说明。
- 为必填 Frontmatter 增加轻量级校验。
- 保持导入技能的可移植性：不含密钥、不含本地私有路径、不隐含特定账号假设。

---

## 仓库地址

GitHub: `https://github.com/MengTo/Skills`

推送更新：
```bash
cd /Users/mengto/clawd/@MengTo/Skills
git push origin main
```

</details>

## 许可证
MIT License，详见 [LICENSE](LICENSE)。
