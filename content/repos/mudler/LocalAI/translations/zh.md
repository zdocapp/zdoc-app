<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI：运行在你自己硬件上的专属 AI。为你和团队提供智能体、文档与各类模型。佩戴墨镜的 LocalAI 羊驼吉祥物。" width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="最新版本"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT 许可证"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="加入 LocalAI Discord"></a>
</p>

<p align="center">
<a href="https://localai.io/">文档</a> |
<a href="#quick-start">快速开始</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">常见问题</a> |
<a href="https://localai.io/blog/">博客</a>
</p>

**LocalAI** 可在你自己的机器上运行用于对话、图像、语音和视频的开源模型。其 API 兼容 OpenAI 和 Anthropic 格式。在此之上，你的团队还能使用对话、文件和文档功能，助手也可以编写并执行代码。它可运行在笔记本电脑、服务器、容器或 Kubernetes 上，并支持分布式模式将模型分散到多台机器运行。无需 GPU 即可运行，配备 GPU 则速度更快。

- **对话、智能体、Projects 与团队**：支持调用工具、[MCP](https://localai.io/docs/features/mcp/) 服务器、文件、知识库集合与技能的对话和已保存智能体。[Projects](https://localai.io/docs/features/projects/) 将围绕同一项工作的对话、文件、笔记和智能体归类组织。面向团队提供用户、角色、配额与共享文件夹（开发版本）。
- **插件（Add-ons）**：管理员可从插件库安装扩展：Office、Sandbox、Tables、聊天应用、邮件、日历等。
- **单一 API 覆盖各类模型**：支持文本、视觉、语音转文字、文字转语音、图像、视频、音乐与音效、向量嵌入和重排，兼容 OpenAI 与 Anthropic 格式（并包含兼容 ElevenLabs 的文字转语音与音效生成），内置 80 多个后端。每个后端都是独立镜像，仅在模型需要时拉取。
- **完全掌控你的硬件**：支持 NVIDIA、AMD、Intel、Apple Silicon、Vulkan、NVIDIA Jetson 或纯 CPU。服务器、模型与你的文件全部留在你自己的机器上。

![LocalAI 是一个精简核心，内置 API、对话与智能体、文件、知识集合、团队共享、模型库以及面向智能体工具的 MCP 客户端与服务端。一侧接入 llama.cpp、vLLM、MLX、whisper.cpp 等后端，另一侧接入 Office、Sandbox、Tables 与聊天应用等插件，支持在 CPU、NVIDIA、AMD、Intel、Apple Silicon 和 Vulkan 上运行。](docs/static/images/diagrams/composable-core.png)

由 [Ettore Di Giacinto](https://github.com/mudler) 创建，由 [LocalAI 团队](#team)维护。

## 快速开始

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="下载 macOS 版（DMG，Apple Silicon）"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="下载 Linux 版（AppImage，x86-64）"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="下载 Linux 版（AppImage，ARM64）"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="下载 Windows 版（安装程序，x64，实验性）"></a>
</p>

点击上方按钮即可下载最新版本的桌面应用。其他安装方式请参见 [安装 LocalAI](https://localai.io/docs/start/install/)。

**脚本安装**（Linux 以及 Apple Silicon Mac）：自动下载适配本机的发行版二进制文件，并校验发行版校验和。

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

该脚本只负责安装程序，不会自动启动；执行 `local-ai` 即可启动服务器。如需直接运行模型，指定模型名称即可，例如 `local-ai run gemma-4-e2b-it-qat-q4_0`——这是一个适合 CPU 运行的小型 Google Gemma 4 模型（需下载 4.3 GB：模型 3.35 GB + 图像投影器 0.99 GB）。

**容器部署**（Docker Compose）：compose 文件会将模型、后端、配置和数据保存在命名卷中。

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**桌面应用**：支持 macOS 与 Linux（Windows 为实验性支持），自动为你安装、更新、启动和停止服务，并在独立窗口中展示 Web 界面。请使用上方下载按钮。详见 [桌面应用指南](https://localai.io/docs/start/install/desktop/)。

安装脚本与 `latest` 镜像对应 5.0.0 版本。

随后打开 `http://localhost:8080`。升级容器请运行 `docker compose pull && docker compose up -d`。更多安装方式以及 `docker run` 和 Podman 命令请查看 [容器文档](https://localai.io/docs/start/install/containers/)。

<details>
<summary>GPU 镜像（NVIDIA、AMD、Intel、Vulkan）</summary>

在 `docker-compose.yaml` 中将 `image` 改为以下标签之一，并取消对应 GPU 配置块的 `#` 注释。如果使用 `docker run`，请搭配以下参数，并按 [容器文档](https://localai.io/docs/start/install/containers/#quick-start)添加 `-v` 挂载选项以持久化数据：

```bash
# NVIDIA, CUDA 13
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-gpu-nvidia-cuda-13

# NVIDIA, CUDA 12
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-gpu-nvidia-cuda-12

# NVIDIA Jetson ARM64 (CUDA 12, for AGX Orin and similar)
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-nvidia-l4t-arm64

# NVIDIA Jetson ARM64 (CUDA 13, for DGX Spark)
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-nvidia-l4t-arm64-cuda-13

# AMD (ROCm)
docker run -ti --name local-ai -p 8080:8080 --device=/dev/kfd --device=/dev/dri localai/localai:latest-gpu-hipblas

# Intel (oneAPI)
docker run -ti --name local-ai -p 8080:8080 --device=/dev/dri/card1 --device=/dev/dri/renderD128 localai/localai:latest-gpu-intel

# Vulkan
docker run -ti --name local-ai -p 8080:8080 --device=/dev/dri localai/localai:latest-gpu-vulkan
```

LocalAI 会自动检测你的 GPU 并下载匹配的后端。详见 [GPU 加速](https://localai.io/docs/models/gpu-acceleration/)。

</details>

加载模型：

```bash
# From the model gallery (list it with `local-ai models list` or on the Models page of the web UI)
local-ai run gemma-4-e2b-it-qat-q4_0
# From Hugging Face
local-ai run huggingface://TheBloke/phi-2-GGUF/phi-2.Q8_0.gguf
# From the Ollama OCI registry
local-ai run ollama://gemma:2b
# From a standard OCI registry (for example Docker Hub)
local-ai run oci://localai/phi-2:latest
```

如需在终端中与运行中的服务器交互，可在另一个终端启动内置智能体。任何会改变状态的操作都会先征求你的确认。参见 [终端智能体](https://localai.io/docs/features/terminal-agent/)文档。

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

更多内容请参见 [快速入门](https://localai.io/docs/start/quickstart/)。

## 核心能力

| 领域 | 提供功能 |
|---|---|
| [对话](https://localai.io/docs/features/chats/) | 服务端持久化会话，支持调用工具、[MCP](https://localai.io/docs/features/mcp/)、技能与文件的已保存智能体、触发器及聊天应用 |
| [插件](https://localai.io/docs/addons/) | 从插件库安装 Office、Sandbox、Tables、聊天应用、邮件、日历等扩展，并与服务端并行运行 |
| [文本生成](https://localai.io/docs/models/capabilities/text/text-generation/) | 支持 `llama.cpp`、`transformers`、`vllm` 等[更多后端](https://localai.io/docs/models/compatibility-table/)，提供[兼容 OpenAI 的工具调用 API](https://localai.io/docs/api/openai-functions/) 和[受限语法（constrained grammars）](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| 音乐与音效 | 通过 `/v1/sound-generation` 根据文本提示词生成音乐与音效。详见[文本转音频](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| 语音 | [文本转音频](https://localai.io/docs/models/capabilities/audio/text-to-audio/)、[音频转文本](https://localai.io/docs/models/capabilities/audio/audio-to-text/)、语音活动检测（Silero-VAD）以及支持端到端语音交互的 [Realtime API](https://localai.io/docs/api/openai-realtime/) |
| 图像、视频与视觉 | [图像生成](https://localai.io/docs/models/capabilities/vision/image-generation/)、[视频生成](https://localai.io/docs/models/capabilities/vision/video-generation/)、[Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/) 与[目标检测](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| 检索 | [向量嵌入（Embeddings）](https://localai.io/docs/models/capabilities/text/embeddings/)与[重排器（Reranker）](https://localai.io/docs/models/capabilities/text/reranker/) |
| 运维管理 | API 密钥认证、用户配额与角色、[分布式模式](https://localai.io/docs/administration/distributed-mode/)（PostgreSQL + NATS）以及 [P2P](https://localai.io/docs/administration/p2p/) |
| 模型与后端 | 支持 [Hugging Face 模型](https://localai.io/docs/models/)与可即时安装/卸载后端的[后端库](https://localai.io/docs/models/backends/)，并内置集成 Web UI |

LocalAI 内置 80 多个后端。硬件加速覆盖 NVIDIA（CUDA 12 与 13）、AMD（ROCm）、Intel（oneAPI/SYCL）、Apple Silicon（Metal）、Vulkan 与 NVIDIA Jetson（L4T）。详见 [后端与模型兼容性表](https://localai.io/docs/models/compatibility-table/)。

## 我们自研的后端

大多数后端封装了 llama.cpp 或 vLLM 等上游引擎。其中有 18 个后端由我们独立编写：推理时无需 Python 的原生 C、C++ 与 GGML 引擎。

| 后端 | 功能说明 |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | 从零编写的 C++20 版 vLLM 文本生成引擎：支持 paged KV cache、continuous batching、prefix caching、safetensors + GGUF 加载、引擎级结构化输出，支持 CPU、CUDA、Metal 与 Vulkan；同时支持 MiniMax-H3 音视频联合生成 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | NVIDIA NeMo Parakeet ASR（tdt/ctc/rnnt/hybrid）的 C++/GGML 移植版，支持缓存感知的流式转写 |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | OpenMOSS MOSS-Transcribe-Diarize 的 C++/GGML 移植版：单次推理同时完成长音频转写、说话人分离与时间戳标注 |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | OpenMOSS MOSS-TTS 系列的 C++/GGML 移植版：基于 MOSS-Audio-Tokenizer 神经编解码器，支持参考音频声音克隆的文本转语音（MOSS-TTS-Local v1.5，48 kHz 立体声） |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | NVIDIA Magpie TTS Multilingual 357M 的 C++/GGML 移植版：支持 5 种音色与 9 种以上语言的 22.05 kHz 单声道语音合成，单个 GGUF 内嵌 NanoCodec 神经编解码器与分词器/G2P |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | CED 音频标注模型的 C++/GGML 移植版：通过 REST 与 Realtime API 实现声音事件分类（527 类 AudioSet）与实时识别 |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | 说话人识别与语音分析（ECAPA-TDNN、WeSpeaker、ERes2Net、CAM++、wav2vec2 年龄/性别/情绪），替代 Python 版说话人识别后端 |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Microsoft VibeVoice 原生移植版，支持 TTS（声音克隆）及带说话人分离的长音频 ASR |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | 原生 RF-DETR 目标检测与实例分割 |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | 开放词表目标检测与视觉定位（LocateAnything-3B） |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Depth Anything 3 单目度量深度估计与相机位姿估计 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | 人脸检测、识别、属性分析与防伪（SCRFD/ArcFace、YuNet/SFace），替代 Python insightface 后端 |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Mistral Timestral 时间序列预测：在 CPU 上执行带协变量的分位数预测 |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Microsoft TRELLIS.2 的 C++/GGML 移植版：单图生成带纹理 3D 网格（含 PBR 材质的 GLB） |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | 基于 SOMA 与 SMPL 姿态流的实时人体动作捕捉（CPU/Vulkan） |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | 运行于 CPU 与 Vulkan 的 C++/GGML 文本生成动作引擎，可导出骨骼动画 GLB |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | 独立 GGML PII/NER Token 分类引擎，驱动 LocalAI 的敏感信息脱敏层 |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | 联合声学回声消除、降噪与去混响 |

团队还在主代码库中内置了向量数据库 `local-store`，并维护 [apex-quant](https://github.com/localai-org/apex-quant)——一套面向 Mixture-of-Experts 模型的逐张量、逐层量化方案，利用其结构稀疏性生成画质/精度媲美甚至超越 Q8_0 的 GGUF 模型，可直接在标准 llama.cpp 上开箱即用。

## 最新动态

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **2026 年 11 月**：**LocalAI 5.0**：推出 Projects、macOS 与 Linux 桌面应用、Office 和 Sandbox 插件、Files 页面、团队共享与 Pages。[发布博文](https://localai.io/blog/localai-5-0/) · [发行说明](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **2026 年 10 月**：**LocalAI 4.12.1**：修复用户提供 URL 的安全策略问题，现已在每一跳重定向时校验目标地址。[发行说明](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **2026 年 10 月**：**LocalAI 4.12.0**：全新设计的 Web UI、流式语音回复、基于 `/v1/decisions` API 的决策路由、Studio 图像超分以及 Qdrant 存储支持。[发行说明](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **2026 年 10 月**：**LocalAI 4.11.0**：支持包含转写、说话人标签与声音检测的音频场景；新增 Decisions API（`/v1/systemone`）、模型故障转移链、签名 OCI 镜像库以及 Kimodo 文本生成动画。[发行说明](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **2026 年 9 月**：**LocalAI 4.10.0**：集群运维仪表盘、用于私有模型源的统一凭据文件，以及用于测量模型延迟和吞吐量的 `local-ai benchmark`。[发行说明](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **2026 年 8 月**：**LocalAI 4.9.0**：默认拒绝（deny-by-default）鉴权、可选的对话上下文压缩、统一的模型与后端管理，以及带音频的 MiniMax-H3 视频生成。[发行说明](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

更早动态与完整发行说明请查看 [GitHub Releases](https://github.com/mudler/LocalAI/releases) 和[官方博客](https://localai.io/blog/)。

## 相关资源

- [官方文档](https://localai.io/)与[快速入门](https://localai.io/docs/start/quickstart/)
- [LLM 微调指南](https://localai.io/docs/models/training/fine-tuning/)、[从源码构建](https://localai.io/docs/contributing/build-from-source/)与 [Kubernetes 安装](https://localai.io/docs/start/install/kubernetes/)
- [生态集成与社区项目](https://localai.io/docs/api/integrations/)
- [示例项目](https://github.com/mudler/LocalAI-examples)，包含[实时语音助手演示](https://github.com/localai-org/localai-realtime-demo)
- [贡献指南](CONTRIBUTING.md)与[安全策略](SECURITY.md)

## 维护团队

LocalAI 由一支精干的团队与广大社区贡献者共同维护。

- **[Ettore Di Giacinto](https://github.com/mudler)**：原创作者与项目负责人
- **[Richard Palethorpe](https://github.com/richiejp)**：维护者

衷心感谢每一位提交代码、评审 PR、反馈 Issue 并在 [Discord](https://discord.gg/uJAeKSAGDy) 中热心帮助他人的朋友。查看完整[贡献者名单](https://github.com/mudler/LocalAI/graphs/contributors)。

## 赞助商

欢迎成为[支持者或赞助商](https://github.com/sponsors/mudler)来支持本项目。非常感谢承担 CI 开销的企业赞助商，以及列在 [GitHub](https://github.com/sponsors/mudler) 和 [buymeacoffee](https://buymeacoffee.com/mudler) 上的个人赞助者。特别鸣谢 [drikster80](https://github.com/drikster80)。

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## 许可证

MIT。LocalAI 由 [Ettore Di Giacinto](https://github.com/mudler/) 创建，由 [LocalAI 团队](#team)维护。LocalAI 名称、徽标与吉祥物形象不受 MIT 许可证覆盖，保留所有权利。使用规范详见 [BRAND-USAGE.md](BRAND-USAGE.md)。

<details>
<summary>引用与致谢</summary>

```
@misc{localai,
  author = {Ettore Di Giacinto},
  title = {LocalAI: the open source AI engine},
  year = {2026},
  publisher = {GitHub},
  journal = {GitHub repository},
  howpublished = {\url{https://github.com/mudler/LocalAI}},
}
```

LocalAI 的诞生离不开社区中诸多优秀开源软件的助力：[llama.cpp](https://github.com/ggerganov/llama.cpp)、[stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca)、[llama-go](https://github.com/cornelk/llama-go)、[alpaca.cpp](https://github.com/antimatter15/alpaca.cpp)、[Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN)、[whisper.cpp](https://github.com/ggerganov/whisper.cpp)、[piper](https://github.com/rhasspy/piper) 以及 [exo](https://github.com/exo-explore/exo)（MLX 分布式自动并行分片）。

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="贡献者" />
</a>
