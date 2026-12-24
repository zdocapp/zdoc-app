# π RuView

<p align="center">
  <a href="https://cognitum.one/seed">
    <img src="assets/ruview-hero-h3-v3.gif" alt="RuView - WiFi DensePose — 通过 WiFi 进行实时姿态估计、呼吸和心率感知的动画可视化" width="100%">
  </a>
</p>

[![RuView：空间化为信号，附带动态概念射频场](assets/readme/hero-spatial-v6.svg)](docs/user-guide.md)

<table>
<tr>
<td align="center" width="33%"><a href="docs/user-guide.md"><img src="assets/readme/nav-start-spatial-v4.svg" width="180" alt="从此开始" /></a><br/><a href="docs/user-guide.md">从此开始</a></td>
<td align="center" width="33%"><a href="firmware/esp32-csi-node/README.md"><img src="assets/readme/nav-hardware-spatial-v4.svg" width="180" alt="硬件" /></a><br/><a href="firmware/esp32-csi-node/README.md">硬件</a></td>
<td align="center" width="33%"><a href="https://huggingface.co/ruvnet/wifi-densepose-pretrained"><img src="assets/readme/nav-models-spatial-v4.svg" width="180" alt="模型" /></a><br/><a href="https://huggingface.co/ruvnet/wifi-densepose-pretrained">模型</a></td>
</tr>
<tr>
<td align="center" width="33%"><a href="harness/ruview/README.md"><img src="assets/readme/nav-agents-spatial-v4.svg" width="180" alt="AI 工具包" /></a><br/><a href="harness/ruview/README.md">AI 工具包</a></td>
<td align="center" width="33%"><a href="docs/integrations/home-assistant.md"><img src="assets/readme/nav-home-spatial-v4.svg" width="180" alt="智能家居" /></a><br/><a href="docs/integrations/home-assistant.md">智能家居</a></td>
<td align="center" width="33%"><a href="https://cognitum.one/seed"><img src="assets/readme/nav-seed-spatial-v4.svg" width="180" alt="Cognitum Seed" /></a><br/><a href="https://cognitum.one/seed">Cognitum Seed</a></td>
</tr>
</table>

<p align="center">
  <a href="https://ruos.cognitum.one">
    <img src="assets/ruos-animated.svg" alt="RuView — WiFi 化为空间感知，配备 Ruflo 协同与 ruOS 感知工作区" width="100%">
  </a>
</p>


## **用 WiFi 穿墙感知** ##

**将普通 WiFi 转化为空间智能 / 感知系统。** 无需摄像头或穿戴设备，在黑暗中即可穿墙检测人员、测量呼吸与心率、追踪移动并监控房间状态。一切仅靠物理学原理。

原生兼容四大主流智能家居生态：通过 HA-DISCO MQTT 发布器接入 **[Home Assistant](docs/integrations/home-assistant.md)**，作为可发现的 HAP-1.1 桥接器接入 **[Apple Home & HomePod](docs/user-guide-apple-homepod.md)**，通过同一 HA 桥接器或 [Matter](docs/adr/ADR-122-bfld-ruview-ha-matter-exposure.md) 端点接入 **[Google Home](docs/integrations/home-assistant.md)** + **[Amazon Alexa](docs/integrations/home-assistant.md)**。无需任何自定义技能，Siri、Google Assistant 和 Alexa 即可按房间语音播报人员存在状态与生命体征。

[![支持 Home Assistant](https://img.shields.io/badge/Works%20with-Home%20Assistant-blue?logo=home-assistant&logoColor=white&labelColor=41BDF5)](docs/integrations/home-assistant.md) [![支持 Matter](https://img.shields.io/badge/Works%20with-Matter-blue?labelColor=4285F4)](docs/adr/ADR-122-bfld-ruview-ha-matter-exposure.md) [![支持 Apple Home](https://img.shields.io/badge/Works%20with-Apple%20Home-black?logo=apple)](docs/user-guide-apple-homepod.md) [![支持 Google Home](https://img.shields.io/badge/Works%20with-Google%20Home-blue?logo=googlehome)](docs/integrations/home-assistant.md) [![支持 Alexa](https://img.shields.io/badge/Works%20with-Alexa-blue?logo=amazon&logoColor=white&labelColor=00CAFF)](docs/integrations/home-assistant.md)

> 只需一个 `--mqtt` 参数即可接入任意 **Home Assistant** 实例，或者作为 Matter Bridge 配对至 **Apple Home / Google Home / Alexa / SmartThings**。每个节点自带 21 个实体（11 个原始信号 + 10 个推断语义状态：有人熟睡、可能遇险、房间活跃、老人无活动异常、会议进行中、浴室有人、跌倒风险升高、离床、无移动、跨房间转移）以及 3 个入门级 HA 蓝图（Blueprints）。请参阅 [`docs/integrations/home-assistant.md`](docs/integrations/home-assistant.md) · [ADR-115](docs/adr/ADR-115-home-assistant-integration.md)。

### π RuView 是一个将无线电信号转化为空间智能的 WiFi 感知平台。

每台 WiFi 路由器都已经在你的空间中充满了无线电波。当人移动、呼吸甚至静坐时，都会以可测量的方式扰动这些电波。RuView 利用低成本 ESP32 传感器的信道状态信息（CSI）捕获这些扰动，并将其转化为可操作的数据：那里有谁、他们在做什么、以及他们是否安好。

[![探索 RuView 感知、模型与自动化](assets/readme/header-features-spatial-v4.svg)](docs/user-guide.md)

**感知能力：**
- **存在与占用检测** — 穿墙检测人员、统计人数、追踪进出
- **生命体征** — 在睡眠或静坐时无接触测量呼吸率与心率
- **活动识别** — 基于时序 CSI 模式识别行走、就座、手势与跌倒
- **环境建图** — RF 指纹识别房间、检测家具移动、发现新物体
- **睡眠质量** — 夜间监测，提供睡眠分期分类与呼吸暂停筛查

**同时包含：**

- **无摄像头姿态估计** — 从 WiFi CSI 估计 17 个人体关键点
- **内置模型工作流** — 录制 CSI、训练模型、加载 RVF 文件以及切换 LoRA 配置
- **本地自动化** — HOMECORE 提供状态管理、历史记录、自动化规则、签名 Wasm 插件、语音钩子与 HomeKit 支持
- **统一射频世界模型** — 在一个受隐私边界约束的场景模型中融合 WiFi CSI、雷达、UWB 和蜂窝感知；在完成真实数据验证前，精度仍基于合成数据
- **受治理的证据链** — 为感知事件附加隐私策略、不确定度、数据溯源与见证记录
- **RuView MetaHarness** — 使用 AI 操作员进行新手引导、校准、训练、验证与感知声明核查

<!-- ruview-capability-cards -->
<table>
<tr>
<td width="50%"><a href="docs/user-guide.md"><img src="assets/readme/feature-presence-spatial-v4.svg" width="580" alt="存在与运动：打开文档与当前局限说明" /></a><br/><a href="docs/user-guide.md">存在与运动</a></td>
<td width="50%"><a href="v2/crates/wifi-densepose-signal/README.md"><img src="assets/readme/feature-vitals-spatial-v4.svg" width="580" alt="呼吸与生命体征信号：打开文档与当前局限说明" /></a><br/><a href="v2/crates/wifi-densepose-signal/README.md">呼吸与生命体征信号</a></td>
</tr>
<tr>
<td width="50%"><a href="docs/benchmarks/pose-estimation-cog.md"><img src="assets/readme/feature-pose-spatial-v6.svg" width="580" alt="姿态研究与局限：打开文档与当前局限说明" /></a><br/><a href="docs/benchmarks/pose-estimation-cog.md">姿态研究与局限</a></td>
<td width="50%"><a href="firmware/esp32-csi-node/README.md"><img src="assets/readme/feature-edge-spatial-v4.svg" width="580" alt="边缘传感器网格：打开文档与当前局限说明" /></a><br/><a href="firmware/esp32-csi-node/README.md">边缘传感器网格</a></td>
</tr>
<tr>
<td width="50%"><a href="docs/integrations/home-assistant.md"><img src="assets/readme/feature-automation-spatial-v4.svg" width="580" alt="本地自动化：打开文档与当前局限说明" /></a><br/><a href="docs/integrations/home-assistant.md">本地自动化</a></td>
<td width="50%"><a href="harness/ruview/README.md"><img src="assets/readme/feature-agents-spatial-v4.svg" width="580" alt="引导式 AI 操作员：打开文档与当前局限说明" /></a><br/><a href="harness/ruview/README.md">引导式 AI 操作员</a></td>
</tr>
</table>

<details>
<summary><strong>RuView MetaHarness</strong> — 面向人类与 AI 智能体的引导式操作工具</summary>

我们创建的 RuView 专用 MetaHarness 以 [`@ruvnet/ruview`](harness/ruview/README.md) 发布，提供以下能力：
- 附带源码引用的操作指导；
- CSI 节点、雷达与 LiDAR 的设备访问；
- 带启动证据的固件烧录；
- 统一的 MCP 服务器，支持通过 stdio 或面向 ChatGPT 的 HTTP 运行，并附带实时控制台小部件；
- Claude Code 模块（mod）；
- 受安全守卫保护的 Claude Code/Codex 智能体；
- 确定性验证；
- 面向精度声明的诚实性核查。

配套软件包：[`homecore`](harness/homecore/README.md)（Homecore 开发者 MetaHarness）和 [`@ruvnet/ruview-kernel`](harness/ruview-kernel/README.md)（WASM 版生命体征处理流水线）。

```bash
# Check the local setup and get source-cited guidance
npx @ruvnet/ruview@0.9.1 doctor
npx @ruvnet/ruview@0.9.1 guidance --topic sensing --query "model loading"

# Hardware: what is plugged in, live CSI from your nodes, a 60 GHz radar kit
npx @ruvnet/ruview@0.9.1 devices
npx @ruvnet/ruview@0.9.1 esp32 --watch                       # ESP32 + Realtek RAC1 nodes, live view
npx @ruvnet/ruview@0.9.1 esp32 --seconds 45 --analyze        # live CSI through the vitals kernel
npx @ruvnet/ruview@0.9.1 mmwave --source esphome --host <kit-ip>

# Agents: MCP over stdio, or over HTTP for ChatGPT (token-protected, read tools only)
npx @ruvnet/ruview@0.9.1 mcp start
RUVIEW_MCP_GRANTS=device-access npx @ruvnet/ruview@0.9.1 mcp start --http

# Claude Code: a live sensing pane (/ruview), shipped in the package
npx @ruvnet/ruview@0.9.1 mod

# Run a read-only RuView agent through Codex
npx @ruvnet/ruview@0.9.1 agent run --host codex --repo . \
  --prompt "Find the nearest tests and cite the source files"

# Check claims, replay the deterministic proof, search the reviewed brain
npx @ruvnet/ruview@0.9.1 claim-check --file REPORT.md
npx @ruvnet/ruview@0.9.1 verify
npx @ruvnet/ruview@0.9.1 brain search --query "calibration"
```

**安全性：**
- 智能体运行默认只读；写入工作区必须同时指定 `--allow-write` 和 `--confirm`。
- 硬件读取需要 `device-access` 授权。
- 固件烧录与校准绝不会通过 HTTP 传输运行。
- 设备上报的生命体征会被标记为“未经验证”。
- 检索到的知识库内容仅作为证据，不具权威效力。

打包了上述全部内容的统一 `npx ruview` 软件包已准备就绪（ADR-376），目前正在等待 npm 释放无作用域包名。

完整演练：[用户指南 → RuView npm 工具包](docs/user-guide.md#ruview-npm-toolkit-ruvnetruview)。

</details>

基于 [RuVector](https://github.com/ruvnet/ruvector/) 与 [Cognitum Seed](https://cognitum.one) 构建，RuView 完全运行在边缘硬件上——一个 ESP32 网格网络（每个节点低至 9 美元）搭配一个用于持久化内存、密码学证明和 AI 集成的 Cognitum Seed。无需云端，无需摄像头，无需联网。

系统使用脉冲神经网络（SNN）在本地学习每个环境，可在 30 秒内完成自适应；并通过跨 6 个 WiFi 信道的扫频网格扫描，将邻居的路由器作为免费的雷达照明源。每一次测量都通过 Ed25519 见证链进行密码学证明。

RuView 将普通 WiFi 变成无接触传感器。一块 9 美元的 ESP32 开发板读取房间内人体的无线电反射，再由发布在 Hugging Face [`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained) 上的小型预训练模型判断那里有谁、他们的呼吸情况以及心率趋势。该模型体积仅 8 KB（4 位量化），可在 Raspberry Pi 上以微秒级速度运行。（[v2 编码器](https://huggingface.co/ruvnet/wifi-densepose-pretrained)报告了诚实的、无标签留出集 **82.3% 时序三元组准确率**——较原始数据的 66.4% 有所提升；早期“100% 存在检测”数据是在单一类别录制上测得的，现已撤回并由本指标取代。）无需摄像头、无需穿戴设备，也无需在用户手机上安装任何 App。

### 专为低功耗边缘应用打造

[边缘模块](#edge-intelligence-adr-041)是直接运行在 ESP32 传感器上的小型程序——无需联网、无云端费用、即时响应。

[![Rust 1.85+](https://img.shields.io/badge/rust-1.85+-orange.svg)](https://www.rust-lang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tests: 1463](https://img.shields.io/badge/tests-1463%20passed-brightgreen.svg)](https://github.com/ruvnet/RuView)
[![Docker: multi-arch](https://img.shields.io/badge/docker-amd64%20%2B%20arm64-blue.svg)](https://hub.docker.com/r/ruvnet/wifi-densepose)
[![Vital Signs](https://img.shields.io/badge/vital%20signs-breathing%20%2B%20heartbeat-red.svg)](#vital-sign-detection)
[![ESP32 Ready](https://img.shields.io/badge/ESP32--S3-CSI%20streaming-purple.svg)](#esp32-s3-hardware-pipeline)
[![crates.io](https://img.shields.io/crates/v/wifi-densepose-ruvector.svg)](https://crates.io/crates/wifi-densepose-ruvector)
[![Downloads](https://img.shields.io/badge/downloads-10M%2B-brightgreen.svg)](#-edge-module-catalog)

 
> | 功能 | 实现方式 | 速度 / 规模 |
> |------|-----|---------------|
> | 🫁 **呼吸频率** | 包裹相位上的 0.1–0.5 Hz 带通滤波、圆方差、过零点 BPM 计算（[#593](https://github.com/ruvnet/RuView/issues/593)） | 6–30 BPM，实时 |
> | 💓 **心率** | 0.8–2.0 Hz 带通滤波、过零点 BPM 计算 | 40–120 BPM，实时 |
> | 👤 **存在检测** | Hugging Face 上的已训练检测头（[`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained)；v2 编码器 = 82.3% 留出集时序三元组准确率，已如实重新基准测试）+ 无需模型的相位方差回退方案 | < 1 ms，约 30 秒环境校准 |
> | 🧬 **CSI 嵌入向量** | 在 Hugging Face 上发布的 128 维对比学习编码器，4 位量化变体仅占 8 KB | M4 Pro 上达 **164,183 emb/s** |
> | 🦴 **17 关键点姿态估计** | `cog-pose-estimation` Cog v0.0.1 — GCS 上提供已签名的 aarch64 + x86_64 二进制文件，通过 Candle 加载 `pose_v1.safetensors`（已提交的 `pose_v1` 是**初版**端侧模型：PCK@20 = 3.0%，低于 ADR-079 的 ≥35% 目标，且其运行时路径仍是返回 `confidence=0` 的占位桩 — 见[模型权重：哪些是真实的，哪些不是](#model-weights-whats-real-whats-not)；下方 **82.69%** 的数据为独立发布的 MM-Fi 基准成绩，而非该实时 cog）。在 RTX 5080 上仅需 2.1 秒即可基于配对数据训练你自己的模型（[ADR-101](docs/adr/ADR-101-pose-estimation-cog.md)、[基准测试](docs/benchmarks/pose-estimation-cog.md)）。**MM-Fi 上的 SOTA：[`ruvnet/wifi-densepose-mmfi-pose`](https://huggingface.co/ruvnet/wifi-densepose-mmfi-pose)** 达到 **82.69% torso-PCK@20**（集成 83.59%），在匹配的 MM-Fi `random_split` 协议下击败了 MultiFormer（72.25%）和 CSI2Pose（68.41%）—— 在 [AetherArena](https://huggingface.co/spaces/ruvnet/aether-arena) 上可自校正且可审计 | Pi 5 冷启动 8.4 ms |
> | 🚶 **运动 / 活动** | 运动频段功率 + 相位加速度 | 实时 |
> | 🤸 **跌倒检测** | 相位加速度阈值 + 3 帧防抖 + 5 秒冷却（[#263](https://github.com/ruvnet/RuView/issues/263)） | < 200 ms |
> | 🧮 **多人计数** | 自适应 P95 归一化 + 运行时可调去重因子（`/api/v1/config/dedup-factor`，[#491](https://github.com/ruvnet/RuView/pull/491)）。另有 6 个专用学习型计数器以 Cog 形式提供：`occupancy-zones`、`elevator-count`、`queue-length`、`customer-flow`、`clean-room`、`person-matching` | 实时、自校准 |
> | 🌍 **世界模型预测** | OccWorld TransVQVAE — 未来 15 帧占用预测，RTX 5080 上推理耗时 209 ms、显存占用 3.4 GB；可使用 `occworld_retrain.py` 针对你的空间微调（[ADR-147](docs/adr/ADR-147-nvidia-cosmos-world-foundation-model-integration.md)） | 15 帧 × 200×200×16 体素 |
> | 🧱 **穿墙感知** | 菲涅耳区几何模型 + 多径建模 | 最远约 5 m，取决于信号条件 |
> | 🧠 **边缘智能** | **105 个 cog 目录**（[ADR-102](docs/adr/ADR-102-edge-module-registry.md)）实时来自 `app-registry.json` — 涵盖健康、安全、楼宇、零售、工业、科研、AI、集群、信号、网络和开发者模块。可选配 Cognitum Seed 以增加持久化向量存储 + kNN + 见证链 | 总 BOM 成本 $140 |
> | 🎯 **无摄像头预训练** | 自监督对比学习编码器，在 60K 帧上训练 12.2M 步，发布于 Hugging Face | M4 Pro 上 84 秒/轮重训 |
> | 📷 **摄像头监督微调** | MediaPipe + ESP32 CSI 配对训练，RTX 5080 上的端到端 Candle 流水线（[ADR-079](docs/adr/ADR-079-camera-ground-truth-training.md)） | 400 轮耗时 2.1 秒（约 5 ms/轮） |
> | 📡 **多频网格网络** | 跨 6 个频段跳频，TDM 时隙调度（[ADR-029](docs/adr/ADR-029-ruvsense-multistatic-sensing-mode.md)） | 3× 感知带宽 |
> | 🌐 **3D 点云融合** | 摄像头深度（MiDaS）+ WiFi CSI + 毫米波雷达 → 统一空间模型 | 22 ms 流水线 · 19K+ 点/帧 |
>
> 在下方的 [🧩 边缘模块目录](#-edge-module-catalog)中浏览完整的 105 个模块目录（含实用说明、大小与难度），或访问 [seed.cognitum.one/store](https://seed.cognitum.one/store)。
>
> 🤗 **预训练权重**：从 [`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained) 下载 — 查看下方[加载预训练模型](#loading-the-pretrained-model)获取一键配置方法。

<details>
<summary><strong>快速开始选项</strong> — Docker、ESP32-S3/C6、Cognitum Seed 与 Python</summary>

```bash
# Option 1: Docker (simulated data, no hardware needed)
docker pull ruvnet/wifi-densepose:latest
export RUVIEW_API_TOKEN=$(openssl rand -hex 32)   # required; the container exits 64 without it
docker run -p 127.0.0.1:3000:3000 -e RUVIEW_API_TOKEN ruvnet/wifi-densepose:latest
# Open http://localhost:3000
# ESP32 nodes in Docker also need a UDP source guard (RUVIEW_UDP_ALLOW);
# see docs/user-guide.md "Receiving ESP32 frames in Docker".

# Option 2a: Live sensing with ESP32-S3 hardware ($9)
# Flash firmware, provision WiFi, and start sensing:
python -m esptool --chip esp32s3 --port COM9 --baud 460800 \
  write_flash 0x0 bootloader.bin 0x8000 partition-table.bin \
  0xf000 ota_data_initial.bin 0x20000 esp32-csi-node.bin
python firmware/esp32-csi-node/provision.py --port COM9 \
  --ssid "YourWiFi" --password "secret" --target-ip 192.168.1.20

# Option 2b: WiFi 6 + 802.15.4 research sensing with ESP32-C6 ($6-10, ADR-110)
# Same csi-node firmware compiled for the C6 target — picks up the C6
# overlay (sdkconfig.defaults.esp32c6) automatically.
cd firmware/esp32-csi-node
idf.py set-target esp32c6 && idf.py build
idf.py -p COM6 flash
# C6 boot extras (vs S3): HE-LTF subcarrier tagging in ADR-018 bytes 18-19,
#   802.15.4 mesh time-sync on channel 15, TWT setup when the AP supports it,
#   opt-in LP-core wake-on-motion for ~5 µA battery seed nodes.
# v0.6.7 adds: real LP-core RISC-V motion-gate program (debounce + motion
#   counter) and a Wi-Fi 6 soft-AP with TWT Responder so two C6 boards can
#   benchmark real iTWT without buying an 11ax router. Both default off,
#   flip CONFIG_C6_{LP_CORE,SOFTAP_HE}_ENABLE to turn them on.

# Option 3: Full system with Cognitum Seed ($140)
# ESP32 streams CSI → bridge forwards to Seed for persistent storage + kNN + witness chain
node scripts/rf-scan.js --port 5006           # Live RF room scan
node scripts/snn-csi-processor.js --port 5006  # SNN real-time learning
node scripts/mincut-person-counter.js --port 5006  # Correct person counting

# Option 4: Python — live on PyPI (ADR-117)
pip install ruview                        # or: pip install wifi-densepose
# Both ship the same compiled PyO3 wheel (~250 KB, abi3-py310, Linux/macOS/Windows).
# Add [client] for the asyncio WebSocket + paho-mqtt clients:
pip install "ruview[client]"              # or: pip install "wifi-densepose[client]"

# from ruview import BreathingExtractor, HeartRateExtractor   # equivalent to:
# from wifi_densepose import BreathingExtractor, HeartRateExtractor
# from ruview.client import SensingClient, RuViewMqttClient
```

</details>

[![PyPI ruview](https://img.shields.io/pypi/v/ruview?label=ruview)](https://pypi.org/project/ruview/) [![PyPI wifi-densepose](https://img.shields.io/pypi/v/wifi-densepose?label=wifi-densepose)](https://pypi.org/project/wifi-densepose/)

> [!NOTE]
> **推荐使用支持 CSI 的硬件。**存在检测、生命体征、穿墙感知及所有高级功能都需要来自 ESP32-S3（$9）或研究级网卡的信道状态信息（CSI）。Docker 镜像默认使用模拟数据进行评估。普通消费级 WiFi 笔记本仅提供基于 RSSI 的存在检测。

> 实时 CSI 采集的**硬件选项**：
>
> | 选项 | 硬件 | 成本 | 完整 CSI | 能力 |
> |------|------|------|----------|------|
> | **ESP32 + Cognitum Seed**（推荐） | ESP32-S3 + [Cognitum Seed](https://cognitum.one) | 约 $140 | 是 | 存在检测、运动、呼吸、心率、跌倒检测、多人计数、17 关键点姿态（已签名 Cog 二进制文件 — 初版端侧模型，见[模型权重：哪些是真实的，哪些不是](#model-weights-whats-real-whats-not)）、105 个 cog 目录、持久化向量存储、kNN 搜索、见证链、MCP 代理 |
> | **ESP32 Mesh** | 3-6× ESP32-S3 + WiFi 路由器 | 约 $54 | 是 | 与上述相同，但不包含持久化记忆功能 |
> | **ESP32-C6 研究节点**（[ADR-110](docs/adr/ADR-110-esp32-c6-firmware-extension.md)、[见证记录](docs/WITNESS-LOG-110.md)、[审阅指南](docs/ADR-110-REVIEW-GUIDE.md)、[固件 v0.7.0](https://github.com/ruvnet/RuView/releases/tag/v0.7.0-esp32)） | ESP32-C6-DevKit（$6–10） | 约 $10 | 是（支持 Wi-Fi 6） | 双目标 CSI，在 IDF 5.5.2 上实现 **99.56% 实测 ESP-NOW 同步匹配率**和实测 HE-LTF 捕获。TWT 与约 5 µA 运行仍需硬件验证。 |
> | **研究级网卡** | Intel 5300 / Atheros AR9580 | 约 $50-100 | 是 | 支持 3x3 MIMO 的完整 CSI |
> | **Qualcomm CSI 测试版**（[ADR-268](docs/adr/ADR-268-qualcomm-atheros-csi-platform.md)） | 现支持 QCA9300；QCN9074/QCN9274 实验性支持 | 约 $30-200 | 当前为模拟器；硬件适配器受控 | Rust `QCS1` 编解码器、确定性重放、UDP/API 集成；现代 ath11k/ath12k 配置不声称支持公开 CSI 导出 |
> | **厂商适配器测试版**（[ADR-270](docs/adr/ADR-270-vendor-rf-sensing-integration-program.md)） | Origin、Plume、Mist、NETGEAR、Electric Imp、RF Solutions、Luma、Nest、Linksys、Wifigarden | 不等 | 视能力而定 | 受限 Rust 适配器与确定性测试夹具；遥测/仅网络/不支持状态不可伪装为 CSI |
> | **任意 WiFi 设备** | Windows、macOS 或 Linux 笔记本 | $0 | 否 | 仅 RSSI：粗粒度存在检测与运动检测（见[教程 #36](https://github.com/ruvnet/RuView/issues/36)） |
>
> 没有硬件？使用确定性参考信号验证信号处理流水线：`python archive/v1/data/proof/verify.py`
>
---


  <a href="https://ruvnet.github.io/RuView/">
    <img src="assets/v2-screen.png" alt="WiFi DensePose — 实时姿态检测与配置指南" width="800">
  </a>
  <br>
  <em>基于 WiFi CSI 信号的实时姿态骨架 — 无需摄像头、无需穿戴设备（演示可视化；纯 CSI 单 ESP32 17 关键点模型仍为初版 — 见 <a href="#model-weights-whats-real-whats-not">模型权重：哪些是真实的，哪些不是</a>）</em>
  <br><br>
  <a href="https://ruvnet.github.io/RuView/"><strong>▶ 实时观测台演示</strong></a>
  &nbsp;|&nbsp;
  <a href="https://ruvnet.github.io/RuView/pose-fusion.html"><strong>▶ 双模态姿态融合演示</strong></a>
  &nbsp;|&nbsp;
  <a href="https://ruvnet.github.io/RuView/pointcloud/"><strong>▶ 实时 3D 点云</strong></a>
  &nbsp;|&nbsp;
  <a href="https://ruvnet.github.io/RuView/three.js/"><strong>▶ three.js 演示 (5)</strong></a>

> [服务器](#-quick-start)仅在可视化和聚合时可选 — ESP32 可[独立运行](#esp32-s3-hardware-pipeline)存在检测、生命体征和跌倒告警。
>
> **实时 ESP32 流水线**：连接 ESP32-S3 节点 → 运行[感知服务器](#sensing-server) → 打开[姿态融合演示](https://ruvnet.github.io/RuView/pose-fusion.html)以体验实时双模态姿态估计（网络摄像头 + WiFi CSI）。请参阅 [ADR-059](docs/adr/ADR-059-live-esp32-csi-pipeline.md)。（在此双模态演示中，网络摄像头提供真实姿态标注；纯 CSI 端侧 17 关键点模型仍为初版 — 见[模型权重：哪些是真实的，哪些不是](#model-weights-whats-real-whats-not)。）
>
> **three.js 场景画廊**位于 [`/three.js/`](https://ruvnet.github.io/RuView/three.js/) — 包含五个逐步增强的 ADR-097 演示：helpers、cinematic、GLTF 蒙皮、FBX 蒙皮，以及由 ESP32 CSI 驱动的实时 MediaPipe→Mixamo 重定向流。演示 04 和 05 需要本地 Mixamo `X Bot.fbx` 文件（因许可证限制不随仓库分发）。

## 🤗 Hugging Face 上的预训练模型

预训练 CSI 权重发布于 [`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained) —— 在 60K 帧 / 610K 对比三元组上训练了 12.2M 步，**留出集时序三元组准确率达 82.3%**（较原始数据的 66.4% 有所提升；早期“100% 存在检测”数据是在单一类别录制上测得的，现已撤回），4 位量化变体仅占 8 KB。本次发布包含一个生成 128 维嵌入向量（在 M4 Pro 上达 164,183 emb/s）的对比 **CSI 编码器**和一个**存在检测头**，并附带用于针对特定环境微调的逐节点 LoRA 适配器。

```bash
# Download the model bundle
pip install huggingface_hub
huggingface-cli download ruvnet/wifi-densepose-pretrained --local-dir models/wifi-densepose-pretrained
```

**当前可用项与待接线项：**

| 使用方 | 所用格式 | 状态 |
|----------|-------------|--------|
| Python 训练 / 评估 / 嵌入提取 | `model.safetensors` | ⚠️ 已发布的文件头采用 NUL 填充，会被参考实现 `safetensors.torch.load_file` 拒绝（Issue [#1522](https://github.com/ruvnet/RuView/issues/1522)）——等待修正后重新上传。同一仓库中的 `csi-embed-v2.safetensors` 不受影响，可正常加载。 |
| 检查 / 重新导出模型包 | `model.rvf.jsonl`（逐行 JSON） | ✅ 可用 —— 纯 JSONL 格式 |
| 感知服务器 `--model <PATH>` 参数 | 原生 RVF、`model.safetensors` 或 `model.rvf.jsonl` | ✅ 原生 RVF 直接加载；safetensors 与 JSONL 在内存中自动转换 |

**加载器范围：** `--model` 现已接受原生 RVF，并自动转换已发布的 safetensors 或 JSONL 文件。量化文件 `model-q*.bin` 仍需要兼容的读取器，且加载权重并不会自动提供对应的姿态解码器架构，也不代表确立了端到端姿态精度。

**量化选项**（均位于 HF 仓库中）：`model-q2.bin`（4 KB）· `model-q4.bin` ⭐ 推荐（8 KB）· `model-q8.bin`（16 KB）· `model.safetensors` 完整版（48 KB）

独立的 **17 关键点姿态估计模型**现已发布于 [`ruvnet/wifi-densepose-mmfi-pose`](https://huggingface.co/ruvnet/wifi-densepose-mmfi-pose) —— 在 MM-Fi 上取得 **82.69% torso-PCK@20**（单模型）/ **83.59%**（3 模型集成 + TTA），在匹配的 `random_split` 协议上击败了此前公开的 SOTA 模型 MultiFormer（72.25%）与 CSI2Pose（68.41%）。详见下方**结果与证明**。

### 结果与证明

[![RuView 可视化指南：header-evidence](assets/readme/header-evidence-spatial-v4.svg)](docs/benchmarks/pose-estimation-cog.md)

查看实测基准测试、见证记录以及一键可复现性检查。

<details>
<summary><strong>查看基准测试与证明详情</strong></summary>

| 项目 | 位置 | 数据 |
|------|-------|---------|
| **MM-Fi 姿态模型（SOTA）** | [`ruvnet/wifi-densepose-mmfi-pose`](https://huggingface.co/ruvnet/wifi-densepose-mmfi-pose) | 82.69% torso-PCK@20（单模型）· 83.59%（集成+TTA）· 75K 参数微型变体 74.30% |
| **AetherArena 基准测试 Space** | [`ruvnet/aether-arena`](https://huggingface.co/spaces/ruvnet/aether-arena) | 可自我修正、可审计的 MM-Fi 排行榜 |
| **完整 MM-Fi 研究（诚实全景）** | [`docs/benchmarks/mmfi-wifi-sensing-study.md`](docs/benchmarks/mmfi-wifi-sensing-study.md) | 姿态 + 动作；零样本跨受试者约 64%，室内带标签校准 → 72.2% |
| **效率前沿** | [`docs/benchmarks/wifi-pose-efficiency-frontier.md`](docs/benchmarks/wifi-pose-efficiency-frontier.md) | 在约 37 KB 的 int4 模型中实现超越 SOTA 的 MM-Fi 姿态估计；实时 ESP32 兼容性尚未确立 |
| **预训练编码器** | [`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained) | 82.3% 留出集时序三元组准确率，8 KB int4 |
| **可复现证明（Trust Kill Switch）** | [`archive/v1/data/proof/verify.py`](archive/v1/data/proof/verify.py) + [`expected_features.sha256`](archive/v1/data/proof/expected_features.sha256) | 一键确定性流水线重放（输出 SHA-256 与发布哈希比对） |
| **基准证明 ADR** | [ADR-168](docs/adr/ADR-168-benchmark-proof.md) | 指标数据的生成与验证方式 |
| **见证证明** | [`docs/WITNESS-LOG-028.md`](docs/WITNESS-LOG-028.md) | 包含 33 行能力证明矩阵及逐项声明证据 |

```bash
# Reproduce the deterministic pipeline proof yourself (must print VERDICT: PASS):
python archive/v1/data/proof/verify.py
```

相关进展在 [#509](https://github.com/ruvnet/RuView/issues/509) 中追踪；摄像头监督微调路径请参阅 [ADR-079](docs/adr/ADR-079-camera-ground-truth-training.md) 第 P7–P9 阶段。

</details>

<a id="model-weights-whats-real-whats-not"></a>
### 模型权重：哪些是真实的，哪些不是

查看哪些检查点已经过验证、哪些处于实验阶段，以及哪些仅包含架构定义。

<details>
<summary><strong>查看模型成熟度详情</strong></summary>

“WiFi → 姿态”在本仓库中指代三种不同成熟度的内容。请看清标签，而非仅看标题（[ADR-187](docs/adr/ADR-187-archive-v1-deprecation-honest-labeling.md)）：

| 层级 | 检查点 | 诚实状态 |
|------|---------------|---------------|
| **真实且已验证** | [`ruvnet/wifi-densepose-pretrained`](https://huggingface.co/ruvnet/wifi-densepose-pretrained)（CSI 编码器 + 存在检测头）· [`ruvnet/wifi-densepose-mmfi-pose`](https://huggingface.co/ruvnet/wifi-densepose-mmfi-pose)（17 关键点姿态）· `cog-person-count/count_v1` | **已实测 / 已发布。** 存在检测 = 82.3% 留出集时序三元组准确率（旧的“100% 存在检测”数据已撤回）；MM-Fi 姿态 = 在 `random_split` 协议上达到 82.69% torso-PCK@20。这些是项目目前背书的姿态/存在检测指标。 |
| **真实但较弱（诚实标注）** | 已提交的 `v2/crates/cog-pose-estimation/cog/artifacts/pose_v1.safetensors` | 端侧初版模型。在 217 个样本的留出集上 **PCK@20 = 3.0% / PCK@50 = 18.5%** —— **低于 ADR-079 ≥ 35% 的目标。** 可学习到粗粒度结构（`r_hip` PCK@50 为 77%），但远端/面部关节接近随机猜测。其在 `cog-pose-estimation/src/inference.rs` 中的运行时路径目前仍是返回 `confidence=0` 的居中骨架**桩实现**——权重尚未接入。完整披露请参阅 [cog README](v2/crates/cog-pose-estimation/cog/README.md)。 |
| **仅架构，无权重** | `archive/v1` `DensePoseHead` | 随机 `kaiming_normal_` 初始化，**没有任何检查点**（`archive/v1/` 下 `.pth`/`.onnx`/`.safetensors` 文件均为零）。已弃用并被取代 —— 详见 [`archive/v1/DEPRECATED.md`](archive/v1/DEPRECATED.md)。请勿期待它输出真实姿态。 |

**关于 ESP32-SISO 问题（[#509](https://github.com/ruvnet/RuView/issues/509)）：** 20 帧窗口下的单天线、56 子载波 CSI 流*不*携带多天线网卡研究中所依赖的细粒度空间信息 —— 上述 cog 实测表明远端/面部关节接近随机猜测。项目目前能够背书的可交付姿态精度是 **MM-Fi 基准指标**，而非单块 ESP32 的实时指标。通向首个*可复现*端侧基线（PCK@20 ≥ 35%）的路径正在 [ADR-079](docs/adr/ADR-079-camera-ground-truth-training.md) / [#645](https://github.com/ruvnet/RuView/issues/645) 中追踪 —— 在测得该基线之前，切勿在不附带“初版、低于目标、运行时桩实现”警示的情况下宣传单 ESP32 实时 17 关键点功能。

</details>


<a id="-edge-module-catalog"></a>
## 🧩 边缘模块目录

[![RuView 可视化指南：header-edge](assets/readme/header-edge-spatial-v4.svg)](firmware/esp32-csi-node/README.md)

添加面向健康、安防、楼宇、工业、科研、AI 等领域的签名模块。

<details>
<summary><strong>浏览完整边缘模块目录</strong></summary>

在 [seed.cognitum.one/store](https://seed.cognitum.one/store) 或你的设备端 `http://<appliance>:9000/cogs` 上浏览并安装模块。每个模块都是运行在感知栈旁的小型签名二进制文件。设备会通过空中升级（OTA）更新目录，并在安装前验证每一个模块（[ADR-100](docs/adr/ADR-100-cog-packaging-specification.md)、[ADR-102](docs/adr/ADR-102-edge-module-registry.md)）。

### 🫀 健康 &mdash; <sub>14 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `air-quality-index` | 通过 CO2 和颗粒物传感器追踪室内空气质量 | 8 KB | 简单 |
| `baby-cry` | 面向婴儿房/婴幼儿监测的持续中频段能量检测器。仅使用音频，无摄像头。 | 451 KB | 简单 |
| `breathing-sync` | 检测两人何时同步呼吸 | 10 KB | 困难 |
| `cardiac-arrhythmia` | 识别不规则心跳和异常心律 | 8 KB | 困难 |
| `cough-detect` | 带 30 秒聚类聚合的声学瞬态 + 频谱咳嗽检测器，作为呼吸道疾病的早期预警信号。 | 451 KB | 简单 |
| `dream-stage` | 追踪睡眠阶段——浅睡、深睡和做梦 | 14 KB | 困难 |
| `fall-detect` | 基于环境特征流（ESP32 运动/麦克风）的两阶段撞击 + 静止跌倒检测器。可选 ruview 模式用于基于 CSI 的姿态增强。 | 402 KB | 简单 |
| `gait-analysis` | 检测步态异常并评估跌倒风险 | 12 KB | 困难 |
| `health-monitor` | 非接触式心率、呼吸、睡眠及跌倒告警 | 30 KB | 中等 |
| `respiratory-distress` | 当呼吸变得费力或危险性过快时发出告警 | 10 KB | 困难 |
| `seizure-detect` | 识别癫痫发作并立即发送告警 | 10 KB | 困难 |
| `sleep-apnea` | 检测睡眠期间是否出现呼吸暂停 | 4 KB | 简单 |
| `snore-monitor` | 用于睡眠质量/呼吸暂停风险趋势分析的周期性低频段能量追踪器，是 sleep-apnea cog 的配套模块。 | 451 KB | 简单 |
| `vital-trend` | 按周追踪呼吸与心率变化趋势 | 6 KB | 中等 |

### 🔒 安全 &mdash; <sub>14 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `audit-logger` | 记录每项操作以满足合规要求——防篡改日志 | 8 KB | 简单 |
| `behavioral-profiler` | 学习正常行为模式并标记任何异常情况 | 12 KB | 困难 |
| `fleet-auth` | 跨所有 seed 管理设备证书和访问权限 | 12 KB | 中等 |
| `glass-break` | 两阶段撞击声 + 碎裂声声学检测器，可区分玻璃破碎与普通脉冲噪声。 | 451 KB | 简单 |
| `gunshot-detect` | 饱和峰值 + 指数衰减声学检测器，支持可选的 ruview CSI 运动骤降增强。 | 451 KB | 简单 |
| `intrusion` | 当未经授权的人员进入房间时发出告警 | 6 KB | 中等 |
| `intrusion-detect-ml` | 使用机器学习检测网络攻击 | 14 KB | 困难 |
| `loitering` | 当有人在同一地点徘徊过久时发出告警 | 3 KB | 简单 |
| `network-firewall` | 按 cog 阻止未经授权的网络访问 | 6 KB | 简单 |
| `panic-motion` | 检测突发的恐慌或异常剧烈移动 | 6 KB | 中等 |
| `perimeter-breach` | 防护多个区域并显示侵入方向 | 10 KB | 中等 |
| `prompt-shield` | 阻止针对 seed 的信号重放和注入攻击 | 10 KB | 中等 |
| `tailgating` | 捕获尾随持卡人潜入的行为 | 6 KB | 中等 |
| `weapon-detect` | 检测人员身上隐藏的金属物品 | 8 KB | 困难 |

### 🏢 楼宇 &mdash; <sub>11 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `beehive-monitor` | 声学蜂箱状态分类器。通过嗡鸣频段能量 + 混沌度 + 鸣管自相关检测健康 / 混乱 / 无王 / 分蜂 / 盗蜜状态。 | 451 KB | 简单 |
| `elevator-count` | 统计电梯内的人数 | 8 KB | 中等 |
| `energy-audit` | 学习你的作息规律并减少能源浪费 | 6 KB | 中等 |
| `frost-warning` | 通过温度趋势 + 露点差门控提前 6 小时预测霜冻，适用于大田/果园农业。 | 451 KB | 简单 |
| `hvac-presence` | 当你到达时自动开启暖气和空调 | 3 KB | 简单 |
| `lighting-zones` | 随人员在房间间移动自动开关灯 | 4 KB | 简单 |
| `meeting-room` | 显示会议室当前是空闲还是占用 | 5 KB | 简单 |
| `occupancy-zones` | 隔墙统计每个房间内的人数 | 8 KB | 中等 |
| `predictive-maintenance` | 旋转设备的振动谐波分析器。追踪 F1 / 2×F1 / 高阶 / 边带能量以评估劣化严重程度。 | 451 KB | 简单 |
| `smoke-fire` | 多信号烟雾与火灾检测器。融合声学爆裂声、热漂移代理指标和可选的 ruview CSI 羽流特征。不可作为规范要求的 UL 认证烟雾报警器的替代品。 | 451 KB | 简单 |
| `water-leak` | 带多分钟持续性门控的持续低幅嘶嘶声 + 周期性滴水声学检测器，采用“疑似 → 确认”两阶段判定。 | 451 KB | 简单 |

### 🛍️ 零售 &mdash; <sub>7 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `customer-flow` | 统计每个出入口的客流量 | 8 KB | 中等 |
| `dwell-heatmap` | 展示顾客停留时间最长的区域 | 6 KB | 中等 |
| `package-detect` | 面向门廊/装卸区的持续 CSI 偏移检测器，用于检测包裹到达与离开。需要 ESP32 CSI ruview 输入。 | 451 KB | 简单 |
| `parking-occupancy` | 通过 ESP32 CSI 子载波幅度偏移检测分区域停车位占用情况，追踪使用率与每小时周转率。需要 ruview。 | 451 KB | 简单 |
| `queue-length` | 估算排队长度和等待时间 | 6 KB | 中等 |
| `shelf-engagement` | 检测顾客何时与商品产生互动 | 6 KB | 中等 |
| `table-turnover` | 追踪餐厅餐桌的空闲与占用状态 | 4 KB | 简单 |

### 🏭 工业 &mdash; <sub>7 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `clean-room` | 在受控环境中强制执行最大人数限制 | 4 KB | 简单 |
| `confined-space` | 监测受限空间内作业人员的安全状况 | 5 KB | 中等 |
| `forklift-proximity` | 当叉车过于靠近工人时发出警告 | 10 KB | 困难 |
| `livestock-monitor` | 监测动物是否出现应激、逃逸或患病 | 6 KB | 中等 |
| `ppe-compliance` | Cog 组合层：当 ruview-densepose 在受限区域内检测到人员存在但缺少相应的 PPE 摄像头 cog 确认向量时发出告警。 | 387 KB | 简单 |
| `slip-fall-zone` | 跌倒前风险检测器。当运动方差下降、溅水音频和可选的谨慎步态 CSI 均提示滑倒风险升高时触发。 | 451 KB | 简单 |
| `structural-vibration` | 检测建筑物或机器中的危险振动 | 8 KB | 困难 |

### 🔬 科研 &mdash; <sub>12 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `emotion-detect` | 通过肢体语言与呼吸识别压力与平静状态 | 10 KB | 困难 |
| `energy-harvester` | 为离网部署的 Seed 节点优化太阳能与电池供电 | 6 KB | 中等 |
| `gesture-language` | 实时识别手语手势 | 12 KB | 困难 |
| `ghost-hunter` | 发现无法解释的环境异常——仅供娱乐 | 10 KB | 困难 |
| `happiness-score` | 根据运动与情绪信号评估幸福感 | 8 KB | 中等 |
| `hyperbolic-space` | 将数据映射至双曲空间以处理树状结构 | 12 KB | 困难 |
| `music-conductor` | 识别指挥家的手势以判断节奏与力度变化 | 12 KB | 困难 |
| `plant-growth` | 追踪植物生长速率与昼夜周期 | 8 KB | 中等 |
| `rain-detect` | 检测何时开始下雨、何时停雨以及雨量大小 | 6 KB | 中等 |
| `ruview-densepose` | 基于 WiFi 的全身姿态追踪——无需摄像头 | 50 KB | 困难 |
| `sound-classifier` | 识别玻璃破碎、警报或婴儿啼哭等声音 | 16 KB | 困难 |
| `time-crystal` | 重复时间模式对称性实验 | 12 KB | 困难 |

### 🤖 AI &mdash; <sub>15 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `anomaly-attractor` | 学习正常行为模式并捕获异常事件 | 10 KB | 困难 |
| `cognitive-pipeline` | 结合 FastGRNN 异常门控与 SmolLM2 稀疏 LLM 推理，支持 Pi Zero 2W 端侧认知事件处理 | 320 KB | 困难 |
| `dtw-gesture-learn` | 通过展示示例来教授自定义手势 | 14 KB | 中等 |
| `ewc-lifelong` | 学习新知识的同时避免遗忘旧经验 | 8 KB | 困难 |
| `federated-learning` | 跨多个 Seed 协同训练 AI，无需共享原始数据 | 18 KB | 困难 |
| `goap-autonomy` | 自主规划并执行目标 | 14 KB | 困难 |
| `meta-adapt` | 自动调优自身以达到最佳性能 | 10 KB | 困难 |
| `micro-hnsw` | 快速的端侧指纹识别与分类 | 12 KB | 中等 |
| `neural-trader` | 从实时数据中发现市场模式与趋势 | 20 KB | 困难 |
| `pagerank-influence` | 找出群体中最具影响力的人员 | 12 KB | 中等 |
| `pattern-sequence` | 检测日常生活规律与重复习惯 | 10 KB | 中等 |
| `rag-local` | 使用 AI 检索本地文档——完全运行在 Seed 上 | 14 KB | 中等 |
| `spiking-tracker` | 脑启发脉冲神经网络追踪器，可运行于微型硬件 | 16 KB | 困难 |
| `temporal-logic` | 对实时事件流强制执行安全规则 | 12 KB | 困难 |
| `time-series-forecast` | 利用历史模式预测传感器趋势 | 12 KB | 中等 |

### 🐝 集群 &mdash; <sub>11 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `swarm-backup-restore` | 自动将数据备份至其他 Seed —— 一键恢复 | 8 KB | 简单 |
| `swarm-cluster-monitor` | 实时监控每个 Seed 的健康状况与状态仪表盘 | 6 KB | 简单 |
| `swarm-consensus` | Seed 节点在共同做出关键变更前进行投票 | 16 KB | 困难 |
| `swarm-delta-sync` | 在 Seed 节点间自动同步数据——仅发送增量变更 | 8 KB | 中等 |
| `swarm-deploy` | 一键在所有 Seed 节点上安装或移除模块 | 10 KB | 中等 |
| `swarm-distributed-store` | 将数据分散存储到多个 Seed 并支持统一检索 | 14 KB | 困难 |
| `swarm-edge-orchestrator` | 在统一位置管理所有 ESP32 传感器节点 | 14 KB | 困难 |
| `swarm-load-balancer` | 在多个 Seed 间分发查询，避免单节点过载 | 10 KB | 中等 |
| `swarm-mesh-manager` | 发现、连接并监控网络中的所有 Seed 节点 | 12 KB | 简单 |
| `swarm-mqtt-bridge` | 通过 MQTT 消息在 Seed 节点间共享事件 | 6 KB | 简单 |
| `swarm-witness-federation` | 在 Seed 节点间共享防篡改审计追踪记录 | 12 KB | 困难 |

### 📡 信号 &mdash; <sub>6 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `coherence-gate` | 过滤噪声信号并保留纯净信号 | 8 KB | 中等 |
| `flash-attention` | 将感知聚焦于特定区域以提升精度 | 12 KB | 中等 |
| `optimal-transport` | 使用感知形状的信号比较方法来度量运动 | 12 KB | 困难 |
| `person-matching` | 区分同一房间内的多名人员 | 18 KB | 困难 |
| `sparse-recovery` | 从部分读数中恢复缺失的信号数据 | 16 KB | 困难 |
| `temporal-compress` | 压缩历史数据以节省内存而不丢失语义 | 14 KB | 中等 |

### 🌐 网络 &mdash; <sub>1 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `tailscale` | 通过私有 WireGuard 网格网络（Tailscale）从任意位置访问 Seed。用户态模式——无需 root 权限。 | 700 KB | 中等 |

### 🛠️ 开发者 &mdash; <sub>7 个模块</sub>

| ID | 功能说明 | 大小 | 难度 |
|----|----------|-----:|:----:|
| `adversarial` | 检测被篡改或伪造的传感器信号 | 4 KB | 简单 |
| `coherence` | 监控多信道信号质量 | 4 KB | 简单 |
| `gesture` | 供其他模块使用的核心手势识别构建块 | 6 KB | 中等 |
| `interference-search` | 同时搜索多种可能性以快速给出答案 | 14 KB | 困难 |
| `psycho-symbolic` | 以多种风格在知识图谱上进行推理 | 16 KB | 困难 |
| `quantum-coherence` | 面向高级信号状态的量子启发模型 | 16 KB | 困难 |
| `self-healing-mesh` | 即使有节点掉线也能保持传感器网格持续运行 | 14 KB | 困难 |

> ℹ️ 构建你自己的模块（cog）：打包规范请参阅 [ADR-100](docs/adr/ADR-100-cog-packaging-specification.md)。本仓库向目录发布的首个模块位于 [v2/crates/cog-pose-estimation/](v2/crates/cog-pose-estimation/)（17 关键点 WiFi 姿态估计，[ADR-101](docs/adr/ADR-101-pose-estimation-cog.md)）。

</details>


## 🔬 工作原理

[![RuView 可视化指南：overview](assets/readme/overview-spatial-v4.svg)](docs/user-guide.md)

WiFi 路由器让无线电波充满每个房间。当人移动甚至呼吸时，这些电波的散射模式就会发生变化。WiFi DensePose 会读取该散射模式并还原发生了什么：

```
WiFi Router → radio waves pass through room → hit human body → scatter
    ↓
ESP32 mesh (4-6 nodes) captures CSI on channels 1/6/11 via TDM protocol
    ↓
Multi-Band Fusion: 3 channels × 56 subcarriers = 168 virtual subcarriers per link
    ↓
Multistatic Fusion: N×(N-1) links → attention-weighted cross-viewpoint embedding
    ↓
Coherence Gate: accept/reject measurements → stable for days without tuning
    ↓
Signal Processing: Hampel, SpotFi, Fresnel, BVP, spectrogram → clean features
    ↓
AI Backbone (RuVector): attention, graph algorithms, compression, field model
    ↓
Signal-Line Protocol (CRV): 6-stage gestalt → sensory → topology → coherence → search → model
    ↓
Neural Network: processed signals → 17 body keypoints + vital signs + room model
    ↓
Output: real-time pose, breathing, heart rate, room fingerprint, drift alerts
```

[自学习系统（ADR-024）](docs/adr/ADR-024-contrastive-csi-embedding-model.md)提供了无需摄像头的表征学习组件。跨房间姿态估计仍是一个独立且受数据门控限制的问题：[MERIDIAN（ADR-027）](docs/adr/ADR-027-cross-environment-domain-generalization.md)目前处于**提议（Proposed）**状态，而实测校准参考需要带标签的 CSI/关键点配对数据及特定模型适配器。请参阅[模型兼容性边界](docs/user-guide.md#model-and-capture-compatibility)。

---

## 🏢 应用场景

> **安全边界：**这些属于研究与原型应用，并非医疗设备、应急系统或安全认证控制装置。生命体征与姿态输出在投入实际使用前，必须在确切的硬件、房间、受试对象及故障条件下经过独立验证。

WiFi 感知可在任何覆盖 WiFi 的场所运行。绝大多数情况下无需新增硬件——只需在现有接入点上运行软件，或加装一块 $8 的 ESP32 模块即可。由于不使用摄像头，此类部署从设计上即规避了隐私法规（如 GDPR 视频条款、HIPAA 影像条款）的限制。

**扩展性：**每个 AP 可区分约 3–5 人（56 个子载波）。多 AP 可线性叠加——一个由 4 个 AP 组成的零售网格网络可覆盖约 15–20 人。软件层面无硬性上限，实际瓶颈在于信号物理特性。

| | WiFi 感知的优势 | 传统替代方案 |
|---|-----------------|--------------|
| 🔒 | **无视频，不受 GDPR/HIPAA 影像规则约束** | 摄像头需要知情同意、警示标识及数据留存策略 |
| 🧱 | **可穿透墙壁、货架和废墟** | 摄像头在每个房间都需要无遮挡视线 |
| 🌙 | **在完全黑暗中正常工作** | 摄像头需要红外或可见光照明 |
| 💰 | **每区域 $0–$8**（现有 WiFi 或 ESP32） | 摄像头系统：每区域 $200–$2,000 |
| 🔌 | **WiFi 已随处部署** | PIR/雷达传感器需要在每个房间重新布线 |

<details>
<summary><strong>🏥 日常场景</strong> — 医疗、零售、办公、酒店（普通商用 WiFi）</summary>

| 应用场景 | 功能说明 | 硬件 | 关键指标 | 边缘模块 |
|----------|----------|------|----------|----------|
| **养老照护 / 辅助生活** | 跌倒检测、夜间活动监测、睡眠呼吸频率监测——无需用户配合佩戴设备 | 每房间 1 块 ESP32-S3（$8） | 跌倒告警 <2s | [Sleep Apnea](docs/edge-modules/medical.md), [Gait Analysis](docs/edge-modules/medical.md) |
| **医院患者监测** | 在不使用有线传感器的情况下持续监测非重症病床的呼吸与心率；异常时通知护士 | 每病房 1–2 个 AP | 呼吸：6–30 BPM | [Respiratory Distress](docs/edge-modules/medical.md), [Cardiac Arrhythmia](docs/edge-modules/medical.md) |
| **急诊分诊** | 自动统计人数与估算等待时间；检测候诊区患者异常状况（呼吸异常） | 现有医院 WiFi | 人数统计准确率 >95% | [Queue Length](docs/edge-modules/retail.md), [Panic Motion](docs/edge-modules/security.md) |
| **零售客流与停留** | 实时统计客流、分区域停留时长与排队长度——无摄像头、无需授权、符合 GDPR | 现有门店 WiFi + 1 块 ESP32 | 停留分辨率约 1m | [Customer Flow](docs/edge-modules/retail.md), [Dwell Heatmap](docs/edge-modules/retail.md) |
| **办公空间利用率** | 掌握哪些工位/会议室实际有人、识别会议室空订、基于真实存在状态优化暖通空调 | 现有企业 WiFi | 存在检测延迟 <1s | [Meeting Room](docs/edge-modules/building.md), [HVAC Presence](docs/edge-modules/building.md) |
| **酒店与住宿业** | 无需门磁传感器即可掌握客房占用、迷你吧/浴室使用规律，对空房实施节能控制 | 现有酒店 WiFi | 暖通空调节能 15–30% | [Energy Audit](docs/edge-modules/building.md), [Lighting Zones](docs/edge-modules/building.md) |
| **餐饮服务业** | 追踪餐桌翻台率、厨房人员在岗情况与洗手间占用显示——就餐区无摄像头 | 现有 WiFi | 排队等待误差 ±30s | [Table Turnover](docs/edge-modules/retail.md), [Queue Length](docs/edge-modules/retail.md) |
| **停车场** | 在摄像头存在盲区的楼梯间和电梯内检测行人存在；若有人长时间逗留则触发安防告警 | 现有 WiFi | 可穿透混凝土墙 | [Loitering](docs/edge-modules/security.md), [Elevator Count](docs/edge-modules/building.md) |

</details>

<details>
<summary><strong>🏟️ 专业场景</strong> — 活动、健身、教育、市政（支持 CSI 的硬件）</summary>

| 应用场景 | 功能说明 | 硬件 | 关键指标 | 边缘模块 |
|----------|----------|------|----------|----------|
| **智能家居自动化** | 穿墙工作的房间级存在触发（灯光、暖通空调、音乐）——无盲区，无红外传感器超时关灯问题 | 2–3 个 ESP32-S3 节点（$24） | 穿墙范围约 5m | [HVAC Presence](docs/edge-modules/building.md), [Lighting Zones](docs/edge-modules/building.md) |
| **健身与体育研究** | 无需穿戴设备或摄像头即可探索动作与呼吸节奏；可靠的姿态纠正需要经过验证的兼容姿态模型 | 3+ ESP32-S3 网格 + 边缘主机 | 原型阶段；不声明实时 S3 姿态精度 | [Breathing Sync](docs/edge-modules/exotic.md), [Gait Analysis](docs/edge-modules/medical.md) |
| **托育与学校** | 午睡呼吸监测、操场人数清点、受限区域告警——对未成年人隐私友好 | 每区域 2–4 个 ESP32-S3 | 呼吸：±1 BPM | [Sleep Apnea](docs/edge-modules/medical.md), [Perimeter Breach](docs/edge-modules/security.md) |
| **活动场馆与演唱会** | 人群密度映射、通过呼吸压迫识别踩踏风险、应急疏散客流追踪 | 多 AP 网格（4–8 个 AP） | 每平方米密度 | [Customer Flow](docs/edge-modules/retail.md), [Panic Motion](docs/edge-modules/security.md) |
| **体育场与竞技馆** | 分看台占用统计以支持动态定价、特许经营人员调配及应急疏散流建模 | 企业级 AP 网格 | 每 AP 网格 15–20 人 | [Dwell Heatmap](docs/edge-modules/retail.md), [Queue Length](docs/edge-modules/retail.md) |
| **宗教场所** | 无需人脸识别即可统计出席人数——保护隐私敏感信众，支持多房间园区追踪 | 现有 WiFi | 区域级精度 | [Elevator Count](docs/edge-modules/building.md), [Energy Audit](docs/edge-modules/building.md) |
| **仓储与物流** | 工人安全区域、叉车接近告警、危险区域人数监控——可穿透货架和托盘 | 工业级 AP 网格 | 告警延迟 <500ms | [Forklift Proximity](docs/edge-modules/industrial.md), [Confined Space](docs/edge-modules/industrial.md) |
| **市政基础设施** | 公共卫生间占用状态（无法安装摄像头）、地铁站台拥挤度、应急避难所人数统计 | 市政 WiFi + ESP32 | 实时人数统计 | [Customer Flow](docs/edge-modules/retail.md), [Loitering](docs/edge-modules/security.md) |
| **博物馆与美术馆** | 参观者动线热力图、展品停留时长、人群瓶颈告警——避免在艺术品附近安装摄像头（防闪光/防盗风险） | 现有 WiFi | 区域停留误差 ±5s | [Dwell Heatmap](docs/edge-modules/retail.md), [Shelf Engagement](docs/edge-modules/retail.md) |

</details>

<details>
<summary><strong>🤖 机器人与工业</strong> — 自主系统、智能制造、仿生人空间感知</summary>

WiFi 感知为机器人和自主系统提供了一层在激光雷达（LIDAR）与摄像头失效时依然可用的空间感知能力——可穿透粉尘、烟雾、大雾并感知拐角后方。CSI 信号场犹如“第六感”，无需视线即可检测环境中的人员。

| 应用场景 | 功能说明 | 硬件 | 关键指标 | 边缘模块 |
|----------|----------|------|----------|----------|
| **协作机器人安全区** | 检测协作机器人附近的人员存在——即使在遮挡物后方也能在接触前自动减速或停机 | 每单元 2–3 个 ESP32-S3 | 存在检测延迟 <100ms | [Forklift Proximity](docs/edge-modules/industrial.md), [Perimeter Breach](docs/edge-modules/security.md) |
| **仓储 AMR 导航** | 自主移动机器人可透过货架并在视线盲区拐角处感知人员——无激光雷达遮挡问题 | 沿通道部署的 ESP32 网格 | 穿货架检测 | [Forklift Proximity](docs/edge-modules/industrial.md), [Loitering](docs/edge-modules/security.md) |
| **仿生人 / 人形机器人空间感知** | 为社交机器人提供环境人体姿态感知——无需常开摄像头即可检测手势、接近方向与个人空间 | 板载 ESP32-S3 模块 | 17 关键点姿态 | [Gesture Language](docs/edge-modules/exotic.md), [Emotion Detection](docs/edge-modules/exotic.md) |
| **产线监测** | 各工位工人到岗情况、人体工学姿态告警、班次合规人数统计——可穿透设备遮挡 | 每区域工业级 AP | 姿态 + 呼吸 | [Confined Space](docs/edge-modules/industrial.md), [Gait Analysis](docs/edge-modules/medical.md) |
| **施工现场安全** | 重型机械周边禁区管控、脚手架坠落检测、人员清点 | 加固型 ESP32 网格 | 告警 <2s，穿透粉尘 | [Panic Motion](docs/edge-modules/security.md), [Structural Vibration](docs/edge-modules/industrial.md) |
| **农业机器人** | 在摄像头不可靠的多尘/多雾农田环境中检测自主收割机附近的农工 | 防风雨 ESP32 节点 | 开阔地范围约 10m | [Forklift Proximity](docs/edge-modules/industrial.md), [Rain Detection](docs/edge-modules/exotic.md) |
| **无人机起降区** | 确认起降区无人员逗留——WiFi 感知可在下视摄像头失效的雨天、粉尘与低光照条件下正常工作 | 地面 ESP32 节点 | 存在检测准确率 >95% | [Perimeter Breach](docs/edge-modules/security.md), [Tailgating](docs/edge-modules/security.md) |
| **洁净室监测** | 无摄像头人员追踪（避免摄像头风扇带来颗粒污染风险）——通过姿态检测着装合规性 | 现有洁净室 WiFi | 零颗粒物排放 | [Clean Room](docs/edge-modules/industrial.md), [Livestock Monitor](docs/edge-modules/industrial.md) |

</details>

<details>
<summary><strong>🔥 极端场景</strong> — 穿墙、灾害救援、国防、地下作业</summary>

这些场景利用了 WiFi 穿透固体材料（混凝土、废墟、土层）的能力——这是任何光学或红外传感器都无法企及的领域。WiFi-Mat 灾害救援模块（ADR-001）正是为此层级专门设计的。

| 应用场景 | 功能说明 | 硬件 | 关键指标 | 边缘模块 |
|----------|----------|------|----------|----------|
| **搜索与救援（WiFi-Mat）** | 通过呼吸特征穿透废墟/瓦砾探测幸存者，支持 START 检伤分类颜色分级与 3D 定位 | 便携式 ESP32 网格 + 笔记本电脑 | 穿透 30cm 混凝土 | [Respiratory Distress](docs/edge-modules/medical.md), [Seizure Detection](docs/edge-modules/medical.md) |
| **消防救援** | 在进入火场前穿透烟雾与墙壁定位被困人员；通过呼吸检测远程确认生命体征 | 随车便携式网格 | 零能见度下正常工作 | [Sleep Apnea](docs/edge-modules/medical.md), [Panic Motion](docs/edge-modules/security.md) |
| **监狱与高安全设施** | 监舍占用核查、异常求助检测（生命体征异常）、周界感知——无摄像头盲区 | 专用 AP 基础设施 | 24/7 生命体征监测 | [Cardiac Arrhythmia](docs/edge-modules/medical.md), [Loitering](docs/edge-modules/security.md) |
| **军事 / 战术** | 穿墙人员探测、室内清理确认、在安全距离外监测人质生命体征 | 定向 WiFi + 定制固件 | 穿墙范围：5m | [Perimeter Breach](docs/edge-modules/security.md), [Weapon Detection](docs/edge-modules/security.md) |
| **边境与周界安防** | 检测隧道内、围栏后及车辆内的人员存在——被动式感知，无主动发光暴露位置 | 隐蔽式 ESP32 网格 | 被动 / 隐蔽 | [Perimeter Breach](docs/edge-modules/security.md), [Tailgating](docs/edge-modules/security.md) |
| **采矿与地下作业** | 在 GPS 与摄像头失效的巷道内追踪工人存在、坍塌后检测呼吸、在安全点清点人数 | 加固型 ESP32 网格 | 穿透岩石/土层 | [Confined Space](docs/edge-modules/industrial.md), [Respiratory Distress](docs/edge-modules/medical.md) |
| **海事与舰船** | 穿透钢质舱壁追踪甲板下人员（距离有限，需要调优）、人员落水检测 | 船载 WiFi + ESP32 | 穿透 1–2 层舱壁 | [Structural Vibration](docs/edge-modules/industrial.md), [Panic Motion](docs/edge-modules/security.md) |
| **野生动物研究** | 在围栏或洞穴中开展非侵入式动物活动监测——无光污染、无视觉干扰 | 防风雨 ESP32 节点 | 零光线发射 | [Livestock Monitor](docs/edge-modules/industrial.md), [Dream Stage](docs/edge-modules/exotic.md) |

</details>


---

## 🧠 自学习 WiFi AI

[![RuView 可视化指南：header-learning](assets/readme/header-learning-spatial-v4.svg)](docs/user-guide.md)

从原始 CSI 中学习紧凑的房间指纹，并让模型自适应每个新环境。

<details>
<summary><strong>查看自学习架构与命令</strong></summary>

穿过房间的每一条 WiFi 信号都会形成该空间独一无二的指纹。WiFi-DensePose 已经在读取这些指纹来追踪人员，但此前它在每次读取后都会丢弃内部的“理解”。自学习 WiFi AI 将这种理解捕获并保存为紧凑、可复用的向量，并针对每个新环境持续自我优化。

**通俗地说，它能做什么：**
- 将任意 WiFi 信号转化为一个由 128 个数字组成的“指纹”，唯一描述房间内正在发生的事情
- 完全从原始 WiFi 数据中自主学习——无需摄像头、无需标注、无需人工监督
- 仅凭 WiFi 即可识别房间、检测入侵者并分类活动（具名人员身份识别是一项受数据门控限制的实验性研究能力——见下文，并非已发布功能）
- 可运行在 $8 的 ESP32 芯片上（整个模型仅占 55 KB 内存）
- 在单次计算中同时产出人体姿态追踪与环境指纹

**核心能力**

| 能力 | 工作原理 | 意义 |
|------|-------------|----------------|
| **自监督学习** | 模型观察 WiFi 信号，在没有任何人工标注数据的情况下自主学习什么是“相似”和“不同” | 随处部署——只需插上 WiFi 传感器并等待 10 分钟 |
| **房间识别** | 每个房间都会产生独特的 WiFi 指纹模式 | 无需 GPS 或信标即可知道人员所在房间 |
| **异常检测** | 意外进入的人员或突发事件会产生与以往都不匹配的指纹 | 自动附带入侵检测与跌倒检测功能 |
| **人员重识别** *（实验性，研究阶段）* | 真实的逐通道相似度匹配器（Soul Signature §3.6，`wifi-densepose-bfld`）；**实测**结果：仅凭纯 WiFi 心肺通道无法区分两个人（差距约 0.0005） | 诚实的研究能力——**不声称支持具名身份识别**，且受制于决定性 AETHER/人体共振通道的注册数据门控。详见 [#1021](https://github.com/ruvnet/RuView/issues/1021) |
| **环境自适应** | MicroLoRA 适配器（每个房间 1,792 个参数）针对每个新空间微调模型 | 仅需极少数据即可适应新房间——较从头重训减少 93% |
| **记忆保持** | EWC++ 正则化记住预训练期间学到的知识 | 切换新任务时不会抹除先验知识 |
| **难负样本挖掘** | 训练聚焦于最易混淆的样本以加速收敛 | 在相同训练数据量下获得更高精度 |

**架构**

```
WiFi Signal [56 channels] → Transformer + Graph Neural Network
                                  ├→ 128-dim environment fingerprint (for search + identification)
                                  └→ 17-joint body pose (for human tracking)
```

**快速开始**

```bash
# Step 1: Learn from raw WiFi data (no labels needed)
cargo run -p wifi-densepose-sensing-server -- --pretrain --dataset data/csi/ --pretrain-epochs 50

# Step 2: Fine-tune with pose labels for full capability
cargo run -p wifi-densepose-sensing-server -- --train --dataset data/mmfi/ --epochs 100 --save-rvf model.rvf

# Step 3: Use the model — extract fingerprints from live WiFi
cargo run -p wifi-densepose-sensing-server -- --model model.rvf --embed

# Step 4: Search — find similar environments or detect anomalies
cargo run -p wifi-densepose-sensing-server -- --model model.rvf --build-index env
```

**训练模式**

| 模式 | 所需数据 | 产出结果 |
|------|--------------|-------------|
| 自监督（Self-Supervised） | 仅需原始 WiFi 数据 | 理解 WiFi 信号结构的模型 |
| 监督（Supervised） | WiFi 数据 + 人体姿态标注 | 完整姿态追踪 + 环境指纹 |
| 跨模态（Cross-Modal） | WiFi 数据 + 摄像头画面 | 与视觉理解对齐的指纹 |

**指纹索引类型**

| 索引 | 存储内容 | 实际用途 |
|-------|---------------|----------------|
| `env_fingerprint` | 平均房间指纹 | “这里是厨房还是卧室？” |
| `activity_pattern` | 活动边界 | “有人在做饭、睡觉还是运动？” |
| `temporal_baseline` | 正常基线状态 | “这个房间刚刚发生了异常情况” |
| `person_track` | 个体运动特征 | “A 刚刚进入了客厅” |

**模型体积**

| 组件 | 参数量 | 内存（ESP32 上） |
|-----------|-----------|-------------------|
| Transformer 骨干网络 | ~28,000 | 28 KB |
| 嵌入投影头 | ~25,000 | 25 KB |
| 逐房间 MicroLoRA 适配器 | ~1,800 | 2 KB |
| **总计** | **~55,000** | **55 KB**（总可用 520 KB） |

该自学习系统构建在 [AI 骨干（RuVector）](#ai-backbone-ruvector) 信号处理层（注意力机制、图算法与压缩）之上，并在其顶部叠加了对比学习。

完整架构详情请参阅 [`docs/adr/ADR-024-contrastive-csi-embedding-model.md`](docs/adr/ADR-024-contrastive-csi-embedding-model.md)。

</details>

---

## 🧩 Claude Code 与 Codex 插件

使用仓库内插件在 Claude Code 或 Codex 中进行引导式配置、感知、训练和验证。

<details>
<summary><strong>查看插件安装与命令</strong></summary>

RuView 的 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 插件和 Codex 提示词镜像涵盖入门指引、ESP32 配置、感知应用、模型训练、高级感知、CLI/API/WASM、毫米波雷达以及见证验证。源码位于 [`plugins/ruview/`](plugins/ruview/README.md)；插件市场清单为 [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)。

```bash
# In Claude Code — add this repo as a plugin marketplace, then install:
/plugin marketplace add ruvnet/RuView
/plugin install ruview@ruview

# Or try it for one session without installing (from a local clone of the repo):
claude --plugin-dir ./plugins/ruview

# Then, in Claude Code:
#   /ruview-start      → onboarding (Docker demo / repo build / live ESP32)
#   /ruview-flash      → build + flash ESP32 firmware
#   /ruview-provision  → provision WiFi creds, sink IP, channel/MAC, mesh slots
#   /ruview-app        → run a sensing application (presence / vitals / pose / sleep / MAT / point cloud)
#   /ruview-train      → train / evaluate / publish a model (incl. GPU on GCloud)
#   /ruview-advanced   → multistatic / tomography / cross-viewpoint / mesh-security
#   /ruview-verify     → tests + deterministic proof + witness bundle
```

**Codex（OpenAI CLI）：**`cp plugins/ruview/codex/prompts/*.md ~/.codex/prompts/` — 七个 `/ruview-*` 命令已镜像为 Codex 提示词；[`plugins/ruview/codex/AGENTS.md`](plugins/ruview/codex/AGENTS.md) 包含项目规则。详见 [`plugins/ruview/codex/README.md`](plugins/ruview/codex/README.md)。

验证插件结构：`bash plugins/ruview/scripts/smoke.sh`。完整详情：[`plugins/ruview/README.md`](plugins/ruview/README.md)。

**实时感知窗格（Claude Code mod）：**同一市场中还列出了 Claude Code mod `ruview-live`。
- 使用 `/plugin install ruview-live@ruview` 安装，或运行 `npx @ruvnet/ruview@0.9.1 mod` 获取其在 npm 包中的路径。
- `/ruview` 会在对话记录旁打开一个窗格，定时刷新显示你的 CSI 节点与雷达状态，以及一行摘要状态。
- 该窗格为只读模式。
- Mods 处于抢先体验阶段；如果缺少 `/ruview`，请使用 `CLAUDE_CODE_ENABLE_FUNCTION_HOOKS=1` 启动 Claude Code。见 [ADR-377](docs/adr/ADR-377-ruview-live-claude-code-mod.md)。

对于可移植的 RuView MetaHarness，请使用 `npx @ruvnet/ruview@0.9.1`。快捷命令及更完整的说明位于本 README 顶部折叠的 MetaHarness 章节、[`harness/ruview/`](harness/ruview/README.md) 以及[用户指南](docs/user-guide.md#ruview-npm-toolkit-ruvnetruview)中。

</details>

---

## 📖 文档

[![RuView 可视化指南：header-docs](assets/readme/header-docs-spatial-v4.svg)](docs/user-guide.md)

从用户指南、构建指南和校准指南开始；展开以浏览完整参考索引。

<details>
<summary><strong>浏览所有文档</strong></summary>

| 文档 | 说明 |
|------|------|
| [用户指南](docs/user-guide.md) | 分步指南：安装、首次运行、API 使用、硬件配置、训练 |
| [构建指南](docs/build-guide.md) | 从源码构建（Rust 与 Python） |
| [校准与房间训练指南](docs/calibration-guide.md) | `calibrate`/`enroll`/`train-room` 实际强制执行的规则：最小帧数、单锚点质量门控、宠物/微动存在检测注意事项以及空房间基线条件——基于真实代码，而不仅仅是 ADR-135/151 |
| [信任状态与引擎错误](docs/trust-and-engine-errors.md) | `/api/v1/status` 上 `engine_error_count` 和 `demoted` 的含义、精确触发条件、当前诊断缺口（无逐原因细分）、`WDP_GUARD_INTERVAL_US` 恢复路径，以及为何代码中未表明转换后的 Hugging Face 模型是原因所在 |
| [**Home Assistant + Matter 集成**](docs/integrations/home-assistant.md) | 通过 MQTT 自动发现**兼容 Home Assistant** + **兼容 Matter**（Apple Home / Google Home / Alexa / SmartThings）——完整实体目录、3 个入门蓝图、Lovelace 仪表盘、隐私模式与阈值调优（[ADR-115](docs/adr/ADR-115-home-assistant-integration.md)）。 |
| [**BFLD — 检测用波束成形反馈层**](v2/crates/wifi-densepose-bfld/README.md) | 全新的隐私门控 WiFi 感知层，用于度量并从结构上防止 802.11ac/ax 波束成形反馈信息（BFI）泄露身份。三大类型强制不变式（原始 BFI 永不出节点、身份嵌入仅驻留内存、通过每站点 BLAKE3 密钥哈希 + 每日轮换在密码学上杜绝跨站点关联）。提供完整操作接口（`BfldPipeline`、`BfldPipelineHandle`、Soul Signature §3.6 分通道匹配器 `EnrolledMatcher`/`SoulMatchOracle`——实验性；具名身份受数据门控，**实测**仅凭 WiFi 通道不可分）、MQTT 主题路由器 + HA-DISCO + 可用性 + LWT、3 个操作员 HA 蓝图、2 个可运行示例、eclipse-mosquitto:2 CI 服务容器。327+ 项测试。[ADR-118](docs/adr/ADR-118-bfld-beamforming-feedback-layer-for-detection.md) 总纲及子 ADR [119](docs/adr/ADR-119-bfld-frame-format-and-wire-protocol.md)/[120](docs/adr/ADR-120-bfld-privacy-class-and-hash-rotation.md)/[121](docs/adr/ADR-121-bfld-identity-risk-scoring.md)/[122](docs/adr/ADR-122-bfld-ruview-ha-matter-exposure.md)/[123](docs/adr/ADR-123-bfld-capture-path-nexmon-and-esp32.md)。研究档案：[`docs/research/BFLD/`](docs/research/BFLD/)（11 个文件，13,544 词）。 |
| [**SENSE-BRIDGE — rvagent MCP 服务器**](tools/ruview-mcp/README.md) | 双传输 MCP 服务器（`@ruvnet/rvagent`），将 RuView 感知栈桥接到 AI 智能体（Claude Code、Cursor、ruflo 集群）。已接入 6 个工具：`ruview.presence.now`、`ruview.vitals.get_{breathing,heart_rate,all}`、`ruview.bfld.last_scan`、`ruview.bfld.subscribe`。支持 stdio + Streamable HTTP（`POST /mcp`、Origin 校验、Bearer 令牌鉴权、`127.0.0.1` 绑定）。完整 20 工具 Zod schema 汇总包 + 5 个 RUVIEW-POLICY 治理工具。93 项测试。[ADR-124](docs/adr/ADR-124-rvagent-mcp-ruvector-npm-integration.md)。试用：`npx @ruvnet/rvagent stdio`。 |
| [语义原语 — 精确率/召回率](docs/integrations/semantic-primitives-metrics.md) | 留出配对采集集上的各原语 F1：someone-sleeping、possible-distress、room-active、elderly-inactivity-anomaly、meeting、bathroom、fall-risk、bed-exit、no-movement、multi-room。 |
| [Claude Code / Codex 插件](plugins/ruview/README.md) | `ruview` 插件与市场——技能、`/ruview-*` 命令、智能体以及 Codex 提示词镜像 |
| [可移植 harness — `npx @ruvnet/ruview`](harness/ruview/README.md) | 基于 MetaHarness 生成、可跨宿主移植的 RuView 操作 harness——提供 `ruview.*` MCP 工具及代码强制执行的 MEASURED-vs-CLAIMED 诚信护栏（[ADR-182](docs/adr/ADR-182-npx-ruview-harness-via-metaharness.md)）。相比仓库内插件更轻量、支持多宿主。 |
| [CSI 帧选择 — 实测结果](docs/csi-frame-selection-measured.md) | 在九节点 ESP32-C6 集群上以三个拉丁方区组中的 2×2 析因设计实测哪种速率门控真正提升跨节点配对率。按 802.11 `rx_seq` 选择帧使配对率约翻倍（+31.7 个百分点），而网格时间对齐仅带来 +0.5 个百分点，处于噪声范围内。文中包含权衡分析、一项事后证明错误的预测、测量局限性以及可复现对比的 `run_arms.py`。 |
| [ESP32-C6 固件运行手册](firmware/esp32-csi-node/RUNBOOK.md) | 运行步骤、顺序及检查项：保留 OTA 回滚能力的三文件构建、五键刷写前门控、OTA 可达与不可达的 Flash 分区、带回退路径的单板诊断刷写，以及其合理取值取决于房屋环境而非芯片本身的可调参数。 |
| [架构决策记录](docs/adr/README.md) | 205 份 ADR——按领域（硬件、信号处理、机器学习、平台、基础设施）整理各项技术选型的原因 |
| [领域模型](docs/ddd/README.md) | 8 个 DDD 模型（RuvSense、信号处理、训练流水线、硬件平台、感知服务器、WiFi-Mat、CHCI、rvCSI）——限界上下文、聚合、领域事件及通用语言 |
| [rvCSI — 边缘射频感知运行时](https://github.com/ruvnet/rvcsi) | Rust 优先 / TypeScript 可访问 / 硬件抽象的 CSI 运行时：多源接入（含来自 **Raspberry Pi 5** / Pi 4 / Pi 3B+ — CYW43455 / BCM43455c0 的真实 nexmon_csi `.pcap`）→ 校验 → DSP → 类型化事件 → RuVector 射频记忆（[ADR-095](docs/adr/ADR-095-rvcsi-edge-rf-sensing-platform.md)、[ADR-096](docs/adr/ADR-096-rvcsi-ffi-crate-layout.md)、[领域模型](docs/ddd/rvcsi-domain-model.md)）。现已独立为仓库 [`ruvnet/rvcsi`](https://github.com/ruvnet/rvcsi) 并作为 vendored 子目录置于 `vendor/rvcsi`；crates.io 上有 9 个 `rvcsi-*` crate，npm 上有 `@ruv/rvcsi`，并附带 Claude Code 插件。 |
| [桌面应用](v2/crates/wifi-densepose-desktop/README.md) | **开发中** — 基于 Tauri v2 的桌面应用，支持节点管理、OTA 更新、WASM 部署和网格可视化 |
| `ruview-swarm` | 无人机集群控制系统（ADR-148）——分层网格拓扑、Raft 共识、MARL、CSI 感知载荷、MAVLink/PX4/ArduPilot 兼容性、Ruflo AI 智能体集成 |
| `ruview-unified` | 统一射频空间世界模型（[ADR-273](docs/adr/ADR-273-unified-rf-spatial-world-model.md)..[277](docs/adr/ADR-277-edge-sensing-control-plane.md)）——标准射频张量 + 硬件适配器（WiFi CSI / FMCW 雷达 / UWB / 5G SRS）、带 ≤1% 任务适配器的通用射频基础编码器、支持信道增益查询与逆向更新的射频感知高斯空间记忆、物理引导合成射频世界，以及与 802.11bf/ETSI-ISAC 对齐的感知策略平面（原始射频从结构上不可导出）。在真实数据验证前，所有精度指标均为合成数据。 |
| [医疗示例](examples/medical/README.md) | 基于 60 GHz 毫米波雷达的非接触式血压、心率、呼吸频率测量——$15 硬件，无需穿戴设备 |
| [扩展文档](docs/readme-details.md) | 最新进展、核心功能、安装、快速开始、信号处理、训练、CLI、测试、部署与更新日志 |

</details>

---

## 🚧 测试版软件

> **测试版软件** — 正处于积极开发中，API 和固件可能发生变更。已知局限性：
> - 不支持 ESP32-C3 和初代 ESP32（单核，算力不足以运行 CSI DSP）
> - 单节点 ESP32 部署的空间分辨率有限 — 建议使用 2+ 个节点或添加 [Cognitum Seed](https://cognitum.one) 以获得最佳效果
> - 无摄像头姿态精度有限（使用代理标签时 PCK@20 ≈ 2.5%）— [摄像头真值训练](docs/adr/ADR-079-camera-ground-truth-training.md)的目标为 **35%+ PCK@20**；流水线已实现，但数据采集与评估阶段（ADR-079 P7–P9）仍待完成。
>
> 欢迎在 [Issues](https://github.com/ruvnet/RuView/issues) 中提交贡献与 bug 报告。

[![Cognitum One：物理世界边缘的环境智能](assets/readme/cognitum-spatial-v4.svg)](https://cognitum.one)

## 📄 许可证

MIT License — 详见 [LICENSE](LICENSE)。

## 🤝 创作者联盟计划

**面向 TikTok · Instagram · YouTube 创作者** — 每成功推荐一笔 Cognitum 销售即可赚取 **25% 佣金**。你已经在制作的 RuFlo、RuView 和 RuVector 视频带来了数百万次观看，现在可以通过它们带来的订单获得收益。点击追踪即时生效；佣金将在快速人工审核后启用（通常在 24 小时内）。

[立即申请 → cognitum.one/affiliate](https://cognitum.one/affiliate)

## 📞 支持

[GitHub Issues](https://github.com/ruvnet/RuView/issues) | [Discussions](https://github.com/ruvnet/RuView/discussions) | [PyPI](https://pypi.org/project/wifi-densepose/)

---

**WiFi DensePose** — 基于 WiFi 信号的隐私保护人体姿态估计。
