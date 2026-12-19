<p align="center">
  <img src="logo.svg" alt="DwarfStar Logo" width="220">
</p>

**DwarfStar** 旨在成为在消费级硬件（即普通人真正能够拥有的硬件）上运行少数顶尖大语言模型的最佳方案。为实现这一目标，我们正在打造一款小巧的原生推理引擎，首先针对 **DeepSeek V4 Flash**（含实验性视觉模型）、**DeepSeek V4.1 Flash**（Metal，以及 CUDA 文本推理）、**[Mistral 5 Nano 与 Flash](docs/MODELS.md#mistral-5)**（Metal、CUDA 与 ROCm 文本及视觉推理）进行优化，此外还支持 **GLM 5.2 与 5.3**、**GLM 5.3 Flash**、**DeepSeek V4 PRO** 以及 **Qwen3.8 Flash Next**（Metal、CUDA 以及 Strix Halo 上的 ROCm）。如果你需要响应更快的较小模型，我们还支持在 Metal、CUDA 与 ROCm 上运行 **Qwen4-35B-A3B** 的文本与图像推理。本项目代码自包含且刻意保持精简专注，并非通用的 GGUF 运行器：你必须使用本项目自行产出的 GGUF 文件，它们本身就是项目的一部分。

我们以集成方式进行测试：模型加载、提示词渲染、工具调用、KV 状态、HTTP 服务器以及编程代理均一同构建并联合测试。仓库中还包含用于 GGUF、imatrix 以及质量与速度评测的工具和数据。

## 支持的硬件

* **Metal**（主要目标平台）：配备 64 GB（适用于 Qwen Flash Next）及 96 GB 或以上内存（适用于 DeepSeek 与 GLM）的 Mac。内存较小的机器可使用 SSD 流式加载；在 128 GB 系统上运行超大型模型（如完整版非 Flash 的 GLM 5.x）时，同样需要 SSD 流式加载。
* **NVIDIA CUDA**：DGX Spark 是我们的主要目标设备。DwarfStar 同样支持其他后端未覆盖的多 GPU 系统，例如可在 Ada Lovelace 架构显卡上运行 DeepSeek V4 Flash。
* **ROCm**：运行于 Strix Halo 系统，例如 Framework Desktop。

没有 **llama.cpp 与 GGML**，本项目无从诞生。请务必阅读下方的致谢部分，谨向 Georgi Gerganov 以及所有其他贡献者致以诚挚谢意。

**模型支持策略刻意保持灵活择优**。本项目紧跟适合常见本地机器规格（尤其是 128 GB 笔记本与 256/512 GB 工作站）的最佳开源权重。一旦出现更优的替代模型，旧模型可能会被移除。

# 那么，这款软件能用来做什么？

* 你可以在自己的消费级硬件（例如 MacBook、DGX Spark 或 Strix Halo）上运行能力极强的模型。即使内存不足，借助 SSD 流式加载也能以相当不错的速度运行。
* 你可以将多张 CUDA 显卡组合成多用户 LLM 服务器。支持包括 L40S 在内的 Ada Lovelace 显卡：即便某些新模型的其他推理实现要求更新架构的 GPU，这里依然可以运行。我们的八卡 L40S Flash 配置在 16 个并发会话下，总生成吞吐量已达到约 126 t/s。
* 使用两台通过 RDMA 互联的 128 GB Mac，可以通过张量并行运行 4-bit DeepSeek Flash 或 GLM 5.3 Flash。更大体积的 GLM 5.2 量化版本则需要更大内存的设备，例如 Mac Studio。
* 你还可以使用流水线并行将多台机器连接起来，合并它们的内存以运行更大的模型。

## 动机

* 能力出色的开源权重模型如今已能装入高端个人设备。
* DeepSeek V4 Flash 与 PRO、GLM 5.2 能够耐受激进的路由专家量化。
* 压缩 KV 缓存与高速本地 SSD 使长上下文变得切实可行。
* 打造一套专为少数模型量身定制的推理系统。

# AI 使用情况完全披露

* 本软件在 **AI 编程代理的大力协助**下开发完成，由人类主导构想、测试与调试。我们坦诚公开这一点，因为这深刻塑造了项目的构建方式。如果你无法接受由 AI 参与开发的代码，那么本软件并不适合你。下方的致谢同样至关重要：若没有主要由手工编写的 `llama.cpp` 与 GGML，本项目将无从谈起。

## 致谢 llama.cpp 与 GGML

`ds4.c` 并未链接 GGML，但它的**诞生得益于 llama.cpp 项目所开辟的道路，以及其中积累的内核、量化格式、GGUF 生态与来之不易的工程经验**。我们由衷感谢并受惠于 [`llama.cpp`](https://github.com/ggml-org/llama.cpp) 及其贡献者。在构建这条专为 DeepSeek V4 设计的推理路径时，他们的实现、内核、测试与设计抉择都是不可或缺的参考。本项目在 MIT 许可证下保留或改编了部分源码级组件：GGUF 量化布局与查找表、CPU 量化/点积逻辑以及部分内核。出于这一原因，也出于真挚的感激，我们在 `LICENSE` 文件中保留了 GGML 作者的版权声明。

## 项目状态

本软件目前正处于极速演进阶段，请将其视为 Beta 质量。每次发布前都会执行大规模 QA 测试，但仍难免出现不稳定与回归问题。

# 如何使用本项目？

我（Salvatore）认为，AI 已经改变了软件项目的交付与使用方式。如今最主要的变化在于：

1. 借助 AI，用户只需极低的投入与成本，就能对软件做出大幅修改，甚至无需在目标任务上具备深厚的领域知识。例如，拥有特定硬件配置的 DwarfStar 用户可以让编程代理针对该硬件环境优化本软件的推理速度，要求模型在不影响正确性的前提下将预填充和生成速度推至极限，同时执行深度的 QA 审查。
2. 同样地，正因为第 1 点，软件的交付形态也可以不同于以往。它更应该成为面向核心主流场景的可运行模板，而不必试图囊括每一种可能的配置。只要 DwarfStar 展示了若干优秀的张量并行执行实现，这些代码就能充当范例与轨道，帮助你在特定条件下或为新模型实现同类功能，以此类推。

因此，尽管本项目力求在主打模型和最常见的硬件配置上开箱即用，但如果你能使用编程代理，我仍建议将编程代理作为探索本项目、进行定制修改、搭建个性化配置的入口。通过这种方式，你往往能做到比我们默认提供的更多，而许多尚未写入文档或尚未实现、但你恰好需要的功能，实现起来可能也远比想象中容易。

## 快速开始

```sh
git clone https://github.com/antirez/ds4.git
cd ds4
```

选择适合你的构建方式。各平台指南涵盖了前置依赖、内存规划与特定硬件配置：

| 平台指南 | 构建命令 |
| --- | --- |
| [Apple Silicon 上的 Metal](docs/METAL.md) | `make` |
| [DGX Spark](docs/DGX_SPARK.md) | `make cuda-spark` |
| [Strix Halo / Framework Desktop](docs/STRIX_HALO.md) | `make strix-halo` |
| [单卡或多卡 CUDA（含 Ada/L40S）](docs/CUDA_MULTI_GPU.md) | `make cuda-generic` |

在 96 GB 或 128 GB 机器上首次运行，请下载 DeepSeek V4 Flash Q2：

```sh
./download_model.sh ds4f-q2
```

下载的文件保存在 `gguf/` 目录中。如果下载中断，重复执行该命令即可断点续传。除模型本身外，请为上下文和运行时缓冲区预留足够内存。更多模型请参阅[其他模型](docs/MODELS.md)，内存较小的 Mac 可使用 [SSD 流式加载](docs/SSD_STREAMING.md)。

## 日常使用

构建完成并下载模型后：

```sh
./ds4
./ds4 -p "Explain Redis streams in one paragraph."
./ds4-agent
./ds4-server --ctx 32768
```

默认模型为 `ds4flash.gguf`，这是一个会在下载主模型时自动更新的符号链接。传入 `-m FILE` 可显式指定模型文件。命令通常在仓库根目录运行；从其他目录启动时请使用 `--chdir /path/to/ds4`。

服务器默认监听在 `http://127.0.0.1:8000`；有关 API 调用与多会话支持，请参阅[服务部署指南](docs/SERVER.md)。

交互式 CLI 支持多轮对话，可使用 `/help`、`/read FILE`、`/ctx N` 与 `/quit`。按 Ctrl+C 可中断生成并返回提示符。为各可执行文件传入 `--help` 即可查看完整选项。

### 原生编程代理

`ds4-agent` 直接执行本地推理，无需单独启动 HTTP 服务器。它将 token 历史记录与实时模型状态统一管理，显示预填充进度，并采用模型的原生工具调用格式。DeepSeek 与 GLM 各自拥有独立的模板。

使用 `/hints on` 可在操作过程中偶尔获得关于编程决策的简短说明，使用 `/hints off` 则可关闭。设置变更将在下一轮对话边界生效，不会重建已缓存的上下文。新建与恢复的会话默认关闭提示。

代理可以通过常规 Shell 命令检索早前的对话记录。例如，执行 `grep -nF 'build failed' "$DS4_CHAT_LOG"` 即使在上下文压缩之后也能找回原始行。日志文件位于 `~/.ds4/chatlogs/` 下，逐行记录你的消息与代理的回复，并附带轮次编号与发言者标识。工具调用条目会记录工具名称、相关路径（如有）以及执行结果。日志中不会包含内部推理过程与工具输出。

每次新对话都会生成独立日志文件。当你恢复已保存的会话时，新日志会以截至该存档点的历史记录开头。对于旧版本保存的会话，代理仅能恢复仍保留在已保存上下文中的消息。日志文件在退出后仍保留在磁盘上，默认仅对当前用户可读。

会话保存在 `~/.ds4/kvcache` 目录中：

| 命令 | 操作 |
| --- | --- |
| `/save` | 保存当前会话 |
| `/list` | 列出已保存的会话 |
| `/switch <sha>` | 恢复指定会话 |
| `/del <sha>` | 删除已保存的会话 |
| `/strip <sha>` | 保留文本与标题，移除庞大的 KV 缓存数据 |

兼容的本地 KV 快照可避免重新预填充提示词。经过精简（strip）的会话以及网络张量并行（TP）恢复仍需要重新预填充。包含图像的会话暂不支持保存。已保存的对话与追踪记录可能包含敏感信息。

如需搭配 Pi、OpenCode、Codex CLI 或 Claude Code 使用，请改用 `ds4-server` 并遵循[客户端配置指南](docs/CLIENTS.md)。

### 模型、图像与推测解码

[模型与视觉指南](docs/MODELS.md)列出了支持的下载目标与内存要求。DeepSeek Vision Experimental 使用与 Flash 0731 不同的权重检查点；而 GLM 5.3 Flash 与 Qwen3.8 Flash Next 则通过独立的视觉编码器为同一文本模型扩展视觉能力。

DeepSeek V4.1 Flash 的文本与视觉推理均可在 Metal 上运行，文本推理亦可在 DGX Spark 上运行。Q2 版本可在单台 128 GB Mac 或 Spark 上配合 SSD 流式加载运行，或通过 RDMA 在两台 Mac 或两台 Spark 上常驻内存运行。Q4 版本需要 SSD 流式加载或一台 512 GB Mac。在任何模式下，Engram 表均驻留在磁盘上，因此请使用高速本地 SSD。下载与配置详情请参阅[模型指南](docs/MODELS.md#deepseek-v41-flash)。

通过 `--vision FILE` 传入匹配的视觉编码器后，即可在 CLI 中使用 `/read image.png`，或在原生代理中使用 `view_image`。

对于 [Mistral 5](docs/MODELS.md#mistral-5)，可先运行 `./download_model.sh mistral5` 对比各个文件再决定下载。在 128 GB 机器上，我推荐从 `./download_model.sh mistral5-nano-best` 开始；在 64 GB Mac 上，我会选择 `mistral5-nano-balanced`。这两个版本均已内置图像编码器。

Qwen3.8 较小的 Q2 版本包含 **41.73 GiB** 的主权重与 MTP 权重，采用 imatrix IQ2_XXS 门控/上投影（gate/up）专家与填充版 Q2_K 下投影（down projection），是 64 GB Mac 的入门首选。该 GGUF 文件还包含 95.37 GiB 的原始 BF16 n-gram 表，运行时直接从磁盘读取而无需加载到内存，请将其存放在高速 SSD 上。建议从 8K 上下文开始体验：

```sh
./download_model.sh qwen38-q2
./ds4 --ctx 8192 --prefill-chunk 1024
```

该命令将下载一个 137.10 GiB 的文件并更新 `ds4flash.gguf`。添加 `--mtp` 可启用推测解码。此外还提供更大的 `qwen38-q4k` 目标。如需视觉能力，可通过 `./download_model.sh qwen38-vision` 下载可选的视觉编码器，并通过 `--vision` 参数传入。详情请参阅 [Qwen 配置指南](docs/QWEN38_FLASH_NEXT.md)。

在 **Qwen4-35B-A3B** 的 Q4 版本中，仅对路由专家进行了量化。在 62 GiB 的 GGUF 文件中，n-gram 表占 38 GiB，但你可以将其保留在 SSD 上。我们在用于开发的三台机器上正是这样运行 Q4 版本的：向模型输入《约婚夫妇》（*I promessi sposi*）的前 8,192 个 token，并让其续写 96 个 token，采用贪婪解码与热磁盘缓存。速度单位为 tokens/s。

| 设备 | 提示词读取 | 生成 | 启用 `--mtp` 生成 |
| --- | ---: | ---: | ---: |
| M5 Max（40 GPU 核心，Metal） | 1,832 | 69.2 | 79.3 |
| DGX Spark（CUDA） | 2,300 | 35.7 | 40.5 |
| Gorgon Halo（Radeon 8065S，ROCm） | 1,445 | 25.5 | 30.1 |

```sh
./download_model.sh qwen4-35b-q4k
./ds4 -m gguf/Qwen4-35B-A3B-Q4_K-Routed-BF16.gguf
```

`--mtp` 带来的加速幅度取决于具体文本内容。在我们测试 Redis 的 1,024 个 C 语言代码 token 时，Mac 从 71 提升至 105 tokens/s，Spark 从 36 提升至 50 tokens/s，Gorgon 则从 26 提升至 38 tokens/s。

如果你希望路由专家也保持 BF16 精度，可下载未量化版本（105.91 GiB），同样可以将 n-gram 表保留在 SSD 上。

```sh
./download_model.sh qwen4-35b-bf16
./ds4 -m gguf/Qwen4-35B-A3B-BF16.gguf
```

上述两个文件均内置 Qwen 的 BF16 视觉编码器。进入提示符后，不妨试试 `/read image.png`。如果你之前已下载过纯文本版本，再次运行相同的下载命令即可：脚本会校验文件并仅补充下载额外的 861 MiB。

有关内存需求、更多基准测试以及两个版本的对比，请参阅 [Qwen4 指南](docs/QWEN4_35B.md)。

推测解码为可选启用功能。GLM 与 Qwen 使用 `--mtp`，V4 Flash DSpark 则需要配套的辅助 GGUF 文件。Qwen4-35B 会自动启用精确采样。关于配置方法以及其他模型何时应使用 `--mtp-exact-sampling`，请参阅[推测解码指南](docs/SPECULATIVE_DECODING.md)。

### 输出与功耗

思考模式（Thinking）默认开启。使用 `--nothink` 或 `/nothink` 可直接输出答案，使用 `--think` 或 `/think` 可重新开启。对于 V4.1，`ds4` 与 `ds4-agent` 还支持 `--think-level 25` 或 `/think 25`：1 到 100 用于设定推理力度，0 表示关闭思考。`--think` 对应 75，`--think-max` 对应 100。在对话中途调整力度会重建已缓存的前缀。常规采样默认参数为 temperature 1、top-p 1 与 min-p 0.05；传入 `--temp 0` 可切换为贪婪输出。

对于 DeepSeek V4，`--power N` 可通过适度降低吞吐量来换取更低的持续 GPU 负载。默认值为 100。V4.1 与 GLM 目前要求 `--power 100`。

你可以使用 `--dir-steering-file FILE` 对 DeepSeek V4 Flash、V4.1 Flash、GLM 5.3 Flash 以及 Qwen3.8 Flash Next 进行方向引导（steering）。在 CLI 与本地代理中，`/steer F` 可在不重建 KV 缓存的情况下调整后续 token 的引导强度。CLI 也支持自动衰减，例如 `--dir-steering-fade 32` 会在每次回复的前 32 个 token 内将 FFN 引导强度平滑降至零。[方向引导指南](dir-steering/README.md)中提供了适用于直接回复与思考模式的 [V4.1 Flash 1214 向量及示例](dir-steering/README.md#deepseek-v41-flash)。

`--prefix-file FILE` 可在实时对话开始前预加载完整的 `USER:` / `ASSISTANT:` 对话对。轮次标记必须位于行首，角色必须交替出现，且最后一轮必须为 `ASSISTANT:`。若只想为每条回复指定开头几个词，可尝试 `./ds4 --nothink --inject "Once upon a time" -p "Tell me a story."`。开启思考模式时，`--inject` 会作为推理过程的开头。

### 困惑度

一段代码对模型来说有多“出乎意料”？你可以直接拿 DwarfStar 自身来测试，并对比同一模型的两种量化版本。

```sh
./ds4 -m gguf/Qwen4-35B-A3B-Q4_K-Routed-BF16.gguf --perplexity-file ds4.c -n 1000
```

DwarfStar 会读取前 32 个 token 作为上下文，随后对接下来 1,000 个 token 逐一测量模型赋予文件中实际下一个 token 的概率。文本按原样输入，不套用任何对话模板。`avg_nll` 是以每 token 奈特数（nats）表示的对数困惑度，`ppl` 则是其指数值；数值越低，说明模型认为该文本越容易预测。对比测试时请确保两次运行使用相同的文件、分词器及计分 token 数量，且前缀与计分 token 总数必须落在 `--ctx` 范围内。

## 能力评估

`ds4-eval` 会针对真实 GGUF 模型运行内置的能力回归测试。这些测试属于 DwarfStar 的集成检查，而非官方排行榜分数。

```sh
./ds4-eval -m ds4flash.gguf --trace /tmp/ds4-eval.txt
./ds4-eval -m ds4flash.gguf --suite hard-smoke
./ds4-eval -m ds4flash.gguf --suite hard --retry-incomplete
```

默认测试套件为 `core`；`--suite all` 将同时运行 `core` 与 `hard` 用例。`--list-cases` 可在不加载模型的情况下列出测试用例。`--plain` 用于选择非交互式输出，`--regrade-trace FILE` 则可在不重新生成的情况下对已有追踪记录重新评分。数据来源与许可信息见 [EVAL_DATA.md](EVAL_DATA.md)。有关推理正确性与发布检查，请参阅[测试指南](docs/TESTING.md)。

## 速度

下方记录的 DeepSeek V4 Flash Q2 扫描测试使用配备 128 GB 内存的 M5 Max，以 2048 token 为间隔进行连续预填充，并在每个上下文节点生成 128 个贪婪解码 token。这仅作为基线参考，而非针对每次提交的实时基准。

![M5 Max Flash Q2 吞吐量](speed-bench/m5_max_ts.svg)

完整数据、DGX Spark 测试结果、对比条件及基准测试命令请参阅[性能与基准测试](docs/PERFORMANCE.md)。

## 详细指南

- [模型与视觉](docs/MODELS.md)：Flash、PRO、GLM、Qwen 及配套视觉编码器。
- [Qwen3.8 Flash Next](docs/QWEN38_FLASH_NEXT.md)：模型配置、MTP、视觉与验证。
- [Qwen4-35B-A3B](docs/QWEN4_35B.md)：涵盖原始 BF16 模型、校准 Q4 专家权重及 n-gram 内存选项。
- [SSD 流式加载](docs/SSD_STREAMING.md)：突破内存上限运行模型及缓存大小配置。
- [跨机推理](docs/DISTRIBUTED.md)：双 Mac 张量并行/RDMA 与分层流水线。
- [推测解码](docs/SPECULATIVE_DECODING.md)：DSpark、GLM 与 Qwen 的 MTP 以及采样策略。
- [服务部署](docs/SERVER.md)：API、图像、批处理与磁盘 KV 缓存。
- [编程代理客户端](docs/CLIENTS.md)：Pi、OpenCode、Codex CLI 与 Claude Code。
- [性能](docs/PERFORMANCE.md)：可复现的测量方法与记录基线。
- [测试与开发](docs/TESTING.md)：回归测试、调试与模型构建工具。

提交 Pull Request 前请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## Logo

DwarfStar Logo 由 Salvatore Sanfilippo 手绘设计，经 AI 进一步图形化处理，最终由 Ben Gnomino 手工重绘润色——他的人工巧思让整个标志大放异彩。
