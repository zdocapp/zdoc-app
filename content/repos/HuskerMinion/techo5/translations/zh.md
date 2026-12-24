<p align="center">
  <img src="logo/TECHO5_logo.png" alt="TECHO5" width="220">
</p>

<h3 align="center">重塑你的 Echo。内置 Linux，由 Home Assistant 掌控，告别 Amazon 云端。</h3>

<p align="center">
  <a href="https://github.com/HuskerMinion/techo5/releases/latest"><img src="https://img.shields.io/github/v/release/HuskerMinion/techo5?label=release&color=e9a23b" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Linux-Alpine-0D597F?logo=alpinelinux&logoColor=white" alt="Alpine Linux">
  <img src="https://img.shields.io/badge/Android-none-3a2c22" alt="No Android">
  <img src="https://img.shields.io/badge/Alexa-none-3a2c22" alt="No Alexa">
  <img src="https://img.shields.io/badge/Home%20Assistant-ESPHome%20API-41BDF5?logo=homeassistant&logoColor=white" alt="Home Assistant">
  <a href="https://awesome.alexgaoth.com/#q=techo5"><img src="https://img.shields.io/badge/listed%20in-awesome--reverse--engineered-ffb000?labelColor=0e0f0d" alt="Listed in Awesome Reverse-Engineered"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <a href="https://buymeacoffee.com/huskerminion"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee"></a>
</p>

<p align="center">
  <a href="https://trendshift.io/repositories/241911"><img src="https://trendshift.io/api/badge/repositories/241911" alt="TECHO5 on GitHub Trending: Repository of the Day" width="250" height="55"></a>
  <a href="https://trendshift.io/repositories/241911"><img src="https://trendshift.io/api/badge/trendshift/repositories/241911/daily?language=Go" alt="TECHO5 on Trendshift: Go Repository of the Day" width="250" height="55"></a>
</p>

<p align="center">
  <a href="#what-it-does">核心功能</a> ·
  <a href="#supported-devices">支持设备</a> ·
  <a href="#install">安装指南</a> ·
  <a href="#whats-new">更新日志</a> ·
  <a href="#screenshots">界面截图</a> ·
  <a href="#stock-vs-techo5">原厂对比</a> ·
  <a href="#made-possible-by">致谢</a>
</p>

---

**TECHO5** 可以将 Amazon Echo 及其他几款智能带屏音箱改造为高速、私密的 Home Assistant 设备。它以精简的 Alpine Linux 系统与单个主控程序取代原厂 Fire OS 与 Alexa 来驱动整台设备。你的语音只会发送到你自己的 Home Assistant，而不是 Amazon。

该项目最初面向 Echo Show 5 开发，名称也由此而来（Tech Echo 5）。如今它已支持 Echo Show 系列、Echo Dot 系列、Echo Spot 及更多设备，详见[支持设备](#supported-devices)。

**无需解锁：**[TECHO5 Panel](https://github.com/HuskerMinion/techo5-panel) 是一款内置相同核心软件的 Android 应用，适用于 Meta Portal 和 Android 平板。

我计划长期支持这个项目。请做好备份，并接受它偶尔会有不完善的地方。:-)

<p align="center">
  <img src="docs/screenshots/sunrise-show.gif" alt="闹钟响起前二十分钟屏幕逐渐亮起模拟日出：深红天空渐变为橙色再转为淡金，太阳缓缓升起，期间时间始终清晰可读" width="560">
</p>

## 核心功能

- **Home Assistant 语音卫星节点。**支持同时启用两个唤醒词，各自绑定独立的助手。内置 11 个唤醒词（包括 Alexa、Okay Nabu 和 Hey Jarvis），也可以自行训练。直接说“stop”即可停止闹钟或音乐，无需先说唤醒词。（[语音配置](docs/setup.md#two-wake-words-two-assistants)）
- **彻底告别 Amazon。**无需 Alexa、无需 Amazon 账号、不连接 Amazon 云端。只要你的 Home Assistant 语音流水线部署在本地，断网时语音与控制功能依然正常工作。
- **真正实用的屏幕。**支持时钟与天气、带封面和歌词的正在播放界面、Home Assistant 仪表盘、摄像头画面、日历、计时器与闹钟、降雨雷达及天气预警。内置 13 套主题、16 种时钟样式和 15 种语言。
- **音乐播放。**支持 Music Assistant（Sendspin）、AirPlay 2、Spotify Connect、DLNA、蓝牙以及网络电台，还内置由设备本地生成的助眠白噪音。（[音乐配置](docs/setup.md#5-music)）
- **相册展示。**可将来自 Home Assistant、Immich 或设备本地的照片设为时钟背景或屏保。（[相册配置](docs/setup.md#2-photos)）
- **独立响铃的闹钟。**即使 Home Assistant 离线也能准时响铃，并可选配响铃前的屏幕日出渐亮效果。
- **全屋联动。**支持全屋广播、设备间通话、按需开启的 Drop In，以及仅由最近的设备响应唤醒词。设备间直连通信，即使 Home Assistant 离线也能使用。（[通话配置](docs/phone.md#calling-another-device-in-the-house)）
- **电话呼叫。**通过你自己的 SIP 服务商拨打与接听电话。（[电话配置](docs/phone.md)）
- **由你掌控的摄像头。**接入为 Home Assistant 摄像头实体，除非有客户端正在查看，否则默认保持关闭。
- **插件扩展（Add-ons）。**可在设置页面的已签名目录中安装插件，也可自行编写。（[插件说明](docs/setup.md#add-ons)）
- **安全升级。**已签名的发行版可直接从 Home Assistant 的更新卡片安装到备用分区槽位；若新版本启动异常，设备会自动回退到旧版本。
- **默认安全。**SSH 默认关闭且仅允许密钥登录，网页管理端默认关闭，防火墙仅放行设备对外提供的必要服务。
- **爱护闪存。**在 Echo Show 8 第 2 代上每日写入量仅约 35 MB，让老旧 Echo 的存储芯片更耐用。

还有更多玩法：Stream Deck 快捷面板、婴儿监护器、视频播放、手机投屏、脱离 Home Assistant 的独立语音功能等。[配置指南](docs/setup.md) 涵盖了全部细节。

## 支持设备

| 设备 | 型号 | 入门入口 | 状态 |
|---|---|---|---|
| <img src="docs/images/badges/cronos.png" alt="" width="36" align="absmiddle"> **Echo Show 5，第 2 代**（2021，`cronos`） | C76N8S | [快速开始](docs/show-quick-start.md) | 日常主力使用；可选 Linux 6.18（[指南](docs/install.md#the-2nd-gen-show-5-on-linux-618)） |
| <img src="docs/images/badges/checkers.png" alt="" width="36" align="absmiddle"> **Echo Show 5，第 1 代**（2019，`checkers`） | H23K37 | [快速开始](docs/show-quick-start.md) | 日常主力使用 |
| <img src="docs/images/badges/crown.png" alt="" width="36" align="absmiddle"> **Echo Show 8，第 1 代**（2019，`crown`） | C7H6N3 | [快速开始](docs/show-quick-start.md) | 日常主力使用 |
| <img src="docs/images/badges/athena.png" alt="" width="36" align="absmiddle"> **Echo Show 8，第 2 代**（2021，`athena`） | A8H3N2 | [install-athena.md](docs/install-athena.md) | 两台设备日常主力使用 |
| <img src="docs/images/badges/rook.png" alt="" width="36" align="absmiddle"> **Echo Spot，第 1 代**（2017，`rook`） | VN94DQ | [install-rook.md](https://github.com/HuskerMinion/techo5-spot/blob/main/docs/install-rook.md) | 日常主力使用；可选 Linux 6.18（[指南](docs/spot-618.md)） |
| <img src="docs/images/badges/biscuit.png" alt="" width="36" align="absmiddle"> **Echo Dot，第 2 代**（2016，`biscuit`） | RS03QR | [install-biscuit.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-biscuit.md) | 日常主力使用 |
| <img src="docs/images/badges/radar.png" alt="" width="36" align="absmiddle"> **Echo，第 2 代**（2017，`radar`） | XC56PY | [install-radar.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-radar.md) | 一台设备正常运行 |
| <img src="docs/images/badges/donut.png" alt="" width="36" align="absmiddle"> **Echo Dot，第 3 代**（2018，`donut`） | D9N29T | [install-donut.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-donut.md) | 两台设备正常运行 |
| **Echo Dot，第 3 代，2019 款**（`crumpet`） | C78MP8 | [install-crumpet.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-crumpet.md) | 四台设备正常运行（由 [@Jer0](https://github.com/Jer0) 移植） |
| <img src="docs/images/badges/cupcake.png" alt="" width="36" align="absmiddle"> **Echo Input**（2018，`cupcake`） | C1125P | [install-cupcake.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-cupcake.md) | 一台设备正常运行 |
| <img src="docs/images/badges/brownie.png" alt="" width="36" align="absmiddle"> **Echo Dot，第 4 代**（2020，`brownie`） | B7W64E | [install-brownie.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-brownie.md) | 两台设备正常运行；可选 Linux 6.18（[指南](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-brownie.md#dot-4-on-linux-618)） |
| <img src="docs/images/badges/brownie.png" alt="" width="36" align="absmiddle"> **Echo Dot，第 4 代带时钟**（2020，`ganache`） | B7W644 | [install-ganache.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-ganache.md) | 四台设备正常运行 |
| **Echo，第 4 代**（2020，`laser`） | L4S3RE | [install-laser.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-laser.md) | 一台设备正常运行 |
| <img src="docs/images/badges/cannoli.png" alt="" width="36" align="absmiddle"> **Echo Dot，第 5 代**（2022，`cannoli`） | C2N6L4 | [install-cannoli.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-cannoli.md) | 多台设备日常主力使用 |
| <img src="docs/images/badges/churro.png" alt="" width="36" align="absmiddle"> **Echo Pop，第 1 代**（2023，`churro`） | C2H4R9 | [install-churro.md](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-churro.md) | 一台设备正常运行 |
| **Lenovo ThinkSmart View** | CD-18781Y | [install-thinksmart.md](docs/install-thinksmart.md) | 两台设备正常运行（由 [@tfitts](https://github.com/tfitts) 移植） |
| **Lenovo Smart Clock，第 1 代**（`sparrow`） | CD-24501F | [install-sparrow.md](docs/install-sparrow.md) | 两台设备正常运行；安装程序会在你的电脑上构建镜像（由 [@jegoforth](https://github.com/jegoforth) 移植） |
| **Skylight Calendar 15**，无需解锁 | 150-CAL | [install-skylight.md](docs/install-skylight.md) | 一台设备正常运行；支持屏幕与扬声器，无麦克风 |
| **Meta Portal**，无需解锁 | Portal（第 2 代） | [TECHO5 Panel](https://github.com/HuskerMinion/techo5-panel) | 已在一台设备上测试 |
| **Android 平板**，无需解锁 | Android 7.1 及以上，ARM | [TECHO5 Panel](https://github.com/HuskerMinion/techo5-panel) | 已在 Fire HD 8、Galaxy Tab S6 Lite 与墙面控制面板上测试 |

打算买二手 Echo Show 8？请认准机身标签上的型号（C7H6N3 为第 1 代，A8H3N2 为第 2 代），商品页面或包装盒上未必会区分清楚。

各设备的硬件详情见 [docs/devices.md](docs/devices.md)。TECHO5 与 EchoLocal、EchoMuse、echo-dot-assist、Kiosk Satellite 及 View Assist 的对比见 [docs/comparison.md](docs/comparison.md)。

## 安装指南

每台 Echo 设备都需要先完成解锁。解锁工具来自社区其他开发者，具体链接均列在对应指南中。

- **初次接触？**建议从[新手入门](docs/getting-started.md)开始，它可以帮助你找到对应设备的指南、配置好电脑，并将设备接入 Home Assistant。
- **已经知道自己的设备型号？**直接前往[支持设备表格](#supported-devices)中“入门入口”下的对应指南即可。

接入 Home Assistant 后，[配置指南](docs/setup.md) 涵盖相册、天气、摄像头、音乐与夜间设置。

## 更新日志

**v1.6.87**（同步发布 spot-v1.4.87 与 dot-v1.0.114）：

- Echo Spot 与不带时钟的 Echo Dot 第 4 代可以迁移到 TECHO5 自行维护的 Linux 6.18。这是可选项，并且可以回退。（[Spot 指南](docs/spot-618.md)、[Dot 4 指南](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-brownie.md#dot-4-on-linux-618)）
- Echo Dot 第 4 代（无论是否带时钟）现已支持蓝牙与 3.5 mm 音频接口。
- TECHO5 现已支持 2019 款 Echo Dot 第 3 代。（[指南](https://github.com/HuskerMinion/techo5-dot/blob/main/docs/install-crumpet.md)）
- 运行中的计时器会显示在仪表盘之上，并且可以滑动回看较长的回答。
- 你授权的插件（Add-ons）可以读取你日历上的标题与时间。
- 你可以自行选择计时器与闹钟的灯环颜色。

历史更新记录见 [docs/whats-new.md](docs/whats-new.md)，每个[发行版页面](https://github.com/HuskerMinion/techo5/releases) 均包含完整变更列表。

## 界面截图

均直接截取自设备实机屏幕。查看[全部截图](docs/screenshots/README.md)（包含 Echo Show 8 与 Echo Spot）。

| | |
|---|---|
| ![背景为照片的时钟与天气界面](docs/screenshots/clock.png) | ![正在响铃的闹钟界面，带有停止与贪睡按钮](docs/screenshots/ringing.png) |
| **时钟**、天气以及自定义照片背景 | **响铃闹钟**，大按钮方便迷糊时一键点按 |
| ![来自 Music Assistant 的正在播放界面与专辑封面](docs/screenshots/now-playing-cover.png) | ![底部带有 Home Assistant 快捷状态条的时钟界面](docs/screenshots/clock-glance.png) |
| **正在播放**，带专辑封面显示 | **底部速览条**：来自 Home Assistant 的状态卡片 |
| ![包含五天预报的天气界面](docs/screenshots/weather.png) | ![隐私与安全设置界面](docs/screenshots/settings-privacy.png) |
| **一周天气**，轻点即可查看降雨雷达 | **隐私控制**：每个对外入口都有独立开关 |

## 原厂对比

| | 原厂 Echo（Alexa） | TECHO5 |
|---|---|---|
| 系统 | Fire OS（Android） | Alpine Linux 与单一主程序 |
| 语音助手 | 位于 Amazon 云端的 Alexa | Home Assistant Assist，或你自建的语音服务与对话模型 |
| 语音数据去向 | Amazon | 加密传输至你的 Home Assistant |
| 唤醒词 | “Alexa” | 同时支持两个：Alexa、Okay Nabu、Hey Jarvis 等，或自定义训练 |
| 屏幕显示 | Alexa 卡片与广告 | 时钟、天气、仪表盘、摄像头、正在播放、计时器 |
| 音乐服务 | Amazon Music 与技能 | Music Assistant、AirPlay 2、Spotify Connect、DLNA、蓝牙、电台 |
| 闹钟 | Alexa | 设备本地独立响铃，即使 Home Assistant 离线也不受影响 |
| 系统更新 | Amazon 随时自动推送 | 由你决定何时从本仓库更新，并支持异常自动回退 |
| 购物与 Alexa 技能 | 支持 | 不支持，这些属于 Alexa 云端服务 |

## 收音效果如何？

| 设备 | 麦克风数量 |
|---|:---:|
| Echo Show 5，第 1 代与第 2 代 | 2 |
| Echo Show 8，第 1 代与第 2 代 | 4 |
| Echo Spot | 4 |
| Echo Dot 第 2 代、Echo 第 2 代 | 7 |
| Echo Dot 第 3 代与第 4 代、Echo Input | 4 |
| Echo Dot 第 5 代 | 3 |
| Lenovo ThinkSmart View | 2 |
| Lenovo Smart Clock，第 1 代 | 2 |

唤醒词检测在设备本地运行；唤醒之后，你说的话会发送到你的 Home Assistant 语音流水线，因此识别误差通常取决于你的语音转文本（STT）引擎，而非麦克风本身。回声消除功能可让设备在播放自身音乐时依然听清你的指令。

在我自己的 Echo Show 5 上，隔着整个房间说话也能清晰识别；播放音乐时则需要稍微提高音量。由于不使用 Amazon 专有的语音处理算法，它在极限场景下尚无法完全媲美 Alexa，但每个版本都在持续改进。你也可以在 Home Assistant 中微调增益、混音、降噪等参数：[麦克风设置](docs/setup.md#microphone-settings)。

想要列表之外的自定义唤醒词？可以使用我们的唤醒词训练工具 [wakesmith](https://github.com/HuskerMinion/wakesmith) 自行训练（[教程](docs/training-wake-word.md)）。

## 底层架构

| 层级 | 说明 |
|---|---|
| 引导层（Boot） | 已解锁的引导加载程序、重新编译的内核（LineageOS 4.9 内核，或较新移植机型上的 TECHO5 自行维护的主线内核），以及负责选择启动槽位的救援系统 |
| 系统层（System） | 安装在两个只读分区槽位中的 Alpine Linux，配合带试启动确认（trial-and-commit）的启动计数器 |
| 守护进程（Daemon） | `echod`，单一 Go 程序统一接管音频、唤醒词、屏幕、触控、摄像头、蓝牙与升级 |
| Home Assistant | 原生 ESPHome API：提供语音卫星节点、媒体播放器、摄像头、更新与设置实体 |

- [docs/overview.md](docs/overview.md)：一页看懂整体架构。
- [docs/building.md](docs/building.md)：自行从源码构建。
- [docs/porting-plan.md](docs/porting-plan.md)：移植与研发历程（包含走过的弯路）。
- [CONTRIBUTING.md](CONTRIBUTING.md)：反馈问题与提交 Pull Request。

## 基于 EchoLocal 构建

TECHO5 起源于 Yuri Gelfand 开源的 **[EchoLocal](https://github.com/ygelfand/echolocal)**（MIT 协议），该项目首次通过单个 Go 程序将 Echo Dot 2 改造为 ESPHome Home Assistant 语音卫星节点。TECHO5 的 `echod` 正是由该程序移植到 Echo Show 而来，并在此后有了长足发展。其中仍保留着 EchoLocal 的大部分原始代码，包括唤醒词引擎、音频客户端与服务框架。完整署名请见 [NOTICE](NOTICE)。

## 姊妹项目

- **[TECHO5 Dot](https://github.com/HuskerMinion/techo5-dot)**：面向 Echo Dot 系列、Echo 第 2/4 代、Echo Input 与 Echo Pop。
- **[TECHO5 Spot](https://github.com/HuskerMinion/techo5-spot)**：面向配备圆形屏幕的 Echo Spot。
- **[TECHO5 Panel](https://github.com/HuskerMinion/techo5-panel)**：面向 Meta Portal 与平板设备的 Android 应用。
- **[TECHO5 ATHENA](https://github.com/HuskerMinion/techo5-athena)**：Echo Show 8 第 2 代的移植故事（代码就位于本仓库中）。

这些项目共用同一套守护进程源码，仅按设备分别构建。

## 社区项目

社区成员基于或围绕 TECHO5 构建并在 [Show and tell](https://github.com/HuskerMinion/techo5/discussions/categories/show-and-tell) 分享的扩展项目。这些项目由各自作者独立维护，遵循其自身的许可证与支持方式。

- [techo5-openhab](https://github.com/patrik-dev/techo5-openhab)（patrik-dev，[D1112](https://github.com/HuskerMinion/techo5/discussions/1112)）：将 Echo Show 接入 openHAB 而非 Home Assistant。
- [techo5-controller](https://github.com/gsotti/techo5-controller)（gsotti，[D1108](https://github.com/HuskerMinion/techo5/discussions/1108)）：用一个仪表盘统一管理整批设备。
- [mira-app](https://github.com/miraassist/mira-app)（miraassist，[D829](https://github.com/HuskerMinion/techo5/discussions/829)）：为每台 Echo 赋予独立角色的 LLM 语音 Agent。
- [Techo5-Deck-Menu](https://github.com/aptonline/Techo5-Deck-Menu)（aptonline，[D697](https://github.com/HuskerMinion/techo5/discussions/697)）：配合 [TECHO5 Deck](docs/deck.md) 使用的 macOS 菜单栏应用。
- [WakeWordStudio_ha](https://github.com/Wadim-dev/WakeWordStudio_ha)（Wadim-dev，[D583](https://github.com/HuskerMinion/techo5/discussions/583)）：直接在 Home Assistant 中训练唤醒词。
- [house-ava](https://github.com/chaoticdopey/house-ava)（chaoticdopey，[D250](https://github.com/HuskerMinion/techo5/discussions/250)）：无需 Home Assistant 即可运行的 Alexa 替代方案。

更多插件列在每台设备设置页面的插件目录中。

## 致谢

TECHO5 的诞生离不开以下开源项目及其背后的贡献者。设备表格中的代号徽章图片取自 Wikimedia Commons，各图片的摄影师与授权协议详见 [docs/images/badges/CREDITS.md](docs/images/badges/CREDITS.md)。

**一路走来的基石**
- [EchoLocal](https://github.com/ygelfand/echolocal)（MIT，Yuri Gelfand）：TECHO5 所基于的守护进程（详见[基于 EchoLocal 构建](#built-on-echolocal)），以及所采用的 ESPHome 设备 API 库 [go-esphome-device](https://github.com/ygelfand/go-esphome-device)。
- **amonet-cronos 与 kaeru**（k4y0z、[R0rt1z2](https://github.com/R0rt1z2)）：让这一切成为可能的引导加载程序解锁与恢复环境。
- **saiyaku-athena**（[R0rt1z2](https://github.com/R0rt1z2) 与 bengris32、FieryFlames (jackmthws)；感谢 nuno407 提出的 META 模式思路）：Echo Show 8 第 2 代的解锁方案，发布于 [XDA 论坛](https://xdaforums.com/t/unlock-root-twrp-unbrick-amazon-echo-show-8-2nd-gen-2021-athena.4804958/)。
- [u-boot-amazon-echo](https://github.com/nuno407/u-boot-amazon-echo)（[@nuno407](https://github.com/nuno407)）：支撑 Echo Show 8 第 2 代可选引导层的 U-Boot A/B 分区层及其安装器支持（[#340](https://github.com/HuskerMinion/techo5/pull/340)）。
- 主线 Linux 内核以及所有为 Chromebook 将 MT8183 芯片合入主线的开发者：Echo Show 8 第 2 代的内核建立在他们的工作之上。
- [vpavlin/mt8183-camera](https://github.com/vpavlin/mt8183-camera)（Václav Pavlín）：在无 ISP 固件的 MT8183 Chromebook 上借助 BayLibre 和 MediaTek 的传感器接口与 CAMSV 驱动点亮摄像头；Echo Show 8 第 2 代的摄像头即运行在这些驱动之上，其 OV13855 寄存器表来自 Rockchip。
- [@proffalken](https://github.com/proffalken)：[Linux 逐步安装指南](https://gist.github.com/proffalken/377ae50146affe1886dddaaacb87926b)，也是[新手入门](docs/getting-started.md)与跨平台安装脚本的基础。
- **适用于 `cronos` 的 LineageOS 18.1**（非官方，R0rt1z2），基于 [Amazon GPL 内核源码](https://github.com/amazon-oss/android_kernel_amazon_mt8163)构建：TECHO5 重新编译的内核及所保留的厂商驱动来源，同时保留 [TWRP](https://twrp.me/) 作为退路。
- ShowAssist 与 [View Assist Companion App](https://github.com/msp1974/ViewAssistCompanionApp)（Mark Parker）：TECHO5 诞生前运行在 Echo Show 上的方案，也是首次验证 Echo Show 可作为 Home Assistant 语音卫星的先驱。
- [jxlarrea/lineageos-echo-show-camera](https://github.com/jxlarrea/lineageos-echo-show-camera)：OV02B10 摄像头驱动与传感器修复、隐私物理挡板开关以及 Echo Show 系列的回声消除工作。
- [bengris32/linux-mtk](https://github.com/bengris32/linux-mtk)：MT8163 主线化探索，为项目提供了宝贵的硬件映射参考。
- BQ Aquaris E10 GPL 源码发布包：提供了该代 MediaTek 芯片的 ISP 寄存器映射，使摄像头得以在用户态驱动运行。
- [@Empty2k12](https://github.com/Empty2k12)：在 [Pull Request #2](https://github.com/HuskerMinion/techo5/pull/2) 中贡献了 Echo Show 5 第 1 代（`checkers`）的首批硬件调研成果，包括让扬声器成功发声的配置方法。
- [@JonGilmore](https://github.com/JonGilmore)：在实机上连续两天测试了每一个第 1 代构建版本；麦克风、静音开关切断供电机制、摄像头与语音回复等功能均源于或经由他的测试报告确认。

**运行在设备上的组件**
- [microWakeWord](https://github.com/kahrendt/microWakeWord)（Kevin Ahrendt）、[ESPHome 唤醒词模型](https://github.com/esphome/micro-wake-word-models) 以及 Go 语言封装 [zserge/microwakeword](https://github.com/zserge/microwakeword)。
- [Home Assistant](https://www.home-assistant.io/) 与 [ESPHome](https://esphome.io/)：Assist、原生 API，以及构建这一切的初衷。
- [Music Assistant](https://www.music-assistant.io/) 与 [Sendspin](https://github.com/Sendspin/sendspin-go)。
- [Radio Browser](https://www.radio-browser.info/)：通过 Home Assistant 集成或直连方式收听本地电台。
- 降雨雷达图与天气预警：美国 [National Weather Service](https://www.weather.gov/) 提供的雷达数据与[预警信息](https://www.weather.gov/documentation/services-web-api)（公有领域），雷达地图瓦片来自爱荷华州立大学的 [Iowa Environmental Mesonet](https://mesonet.agron.iastate.edu/)；美国以外地区的雷达来自 [RainViewer](https://www.rainviewer.com/api.html)；Blue Marble 地球底图与 NOAA GOES 卫星云图来自 NASA 的 [GIBS](https://www.earthdata.nasa.gov/engage/open-data-services-software/earthdata-developer-portal/gibs-api)；城镇地名来自 [GeoNames](https://www.geonames.org/)（CC BY 4.0）；欧洲地区的天气预警及预警区域边界来自 [MeteoAlarm](https://meteoalarm.org)（EUMETNET，条款等同于 CC BY 4.0）。
- [Alpine Linux](https://alpinelinux.org/)、BusyBox、Dropbear、wpa_supplicant、[BlueZ](https://www.bluez.org/)、[bluez-alsa](https://github.com/arkq/bluez-alsa)（arkq）以及 [webrtc-audio-processing](https://gitlab.freedesktop.org/pulseaudio/webrtc-audio-processing)。
- Go 语言依赖库：go-mp3（Hajime Hoshi）、godbus、gorilla/websocket、zeroconf、mewkiz/flac、pion/opus、cobra、viper、protobuf 与 Go fonts；通话相关依赖 [diago](https://github.com/emiago/diago) 与 [sipgo](https://github.com/emiago/sipgo)（Emir Aganovic）、[Pion](https://github.com/pion) SRTP 与 RTP，以及 zaf/g711。

本仓库所含代码的完整许可声明请见 [NOTICE](NOTICE)。

## 许可证

MIT 许可证。详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。

TECHO5 与 Amazon 无任何关联。Echo 与 Alexa 为 Amazon.com, Inc. 的商标。
