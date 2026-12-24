<!-- markdownlint-disable MD001 MD041 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vllm-project/vllm/main/docs/assets/logos/vllm-logo-text-dark.png">
    <img alt="vLLM" src="https://raw.githubusercontent.com/vllm-project/vllm/main/docs/assets/logos/vllm-logo-text-light.png" width=55%>
  </picture>
</p>

<h3 align="center">
面向所有人的简单、快速、低成本 LLM 服务框架
</h3>

<p align="center">
| <a href="https://docs.vllm.ai"><b>文档</b></a> | <a href="https://blog.vllm.ai/"><b>博客</b></a> | <a href="https://arxiv.org/abs/2309.06180"><b>论文</b></a> | <a href="https://x.com/vllm_project"><b>Twitter/X</b></a> | <a href="https://discuss.vllm.ai"><b>用户论坛</b></a> | <a href="https://slack.vllm.ai"><b>开发者 Slack</b></a> |
</p>

🔥 我们已搭建 vLLM 官网，帮助你快速上手 vLLM。请访问 [vllm.ai](https://vllm.ai) 了解更多信息。如需参加活动，请访问 [vllm.ai/events](https://vllm.ai/events) 加入我们。

---

## 关于

vLLM 是一个快速且易用的 LLM 推理与服务库。

vLLM 最初由 UC Berkeley 的 [Sky Computing Lab](https://sky.cs.berkeley.edu) 开发，如今已成长为最活跃的开源 AI 项目之一，由来自数十家学术机构和企业的 2000 多名贡献者组成的多元化社区共同构建与维护。

vLLM 速度极快，具备以下特性：

- 业界领先的服务吞吐量
- 借助 [**PagedAttention**](https://blog.vllm.ai/2023/06/20/vllm.html) 高效管理注意力机制的键（Key）和值（Value）显存
- 传入请求的连续批处理（continuous batching）、分块预填充（chunked prefill）和前缀缓存（prefix caching）
- 利用分段及完整 CUDA/HIP 图实现快速且灵活的模型执行
- 量化支持：FP8、MXFP8/MXFP4、NVFP4、INT8、INT4、GPTQ/AWQ、GGUF、compressed-tensors、ModelOpt、TorchAO 及[更多格式](https://docs.vllm.ai/en/latest/features/quantization/index.html)
- 优化的注意力算子，包括 FlashAttention、FlashInfer、TRTLLM-GEN、FlashMLA 和 Triton
- 使用 CUTLASS、TRTLLM-GEN、CuTeDSL 实现的多种精度优化 GEMM/MoE 算子
- 投机解码（speculative decoding），包括 n-gram、suffix、EAGLE、DFlash
- 利用 torch.compile 实现自动算子生成和图级变换
- 分离式预填充（prefill）、解码（decode）与编码（encode）

vLLM 灵活易用，具备以下特性：

- 与主流 Hugging Face 模型无缝集成
- 支持多种解码算法的高吞吐量服务，包括*并行采样（parallel sampling）*、*束搜索（beam search）*等
- 支持分布式推理所需的张量并行、流水线并行、数据并行、专家并行和上下文并行
- 流式输出
- 使用 xgrammar 或 guidance 生成结构化输出
- 工具调用与推理过程解析器
- 兼容 OpenAI 的 API 服务器，同时支持 Anthropic Messages API 和 gRPC
- 针对稠密层和 MoE 层的高效 multi-LoRA 支持
- 支持 NVIDIA GPU、AMD GPU、Intel GPU 以及 x86/ARM/PowerPC CPU；此外还支持多种硬件插件，例如 Google TPU、Intel Gaudi、IBM Spyre、Huawei Ascend、Rebellions NPU、Apple Silicon、MetaX GPU、Iluvatar CoreX GPU 等。

vLLM 无缝支持 Hugging Face 上的 200+ 种模型架构，包括：

- 仅解码器（Decoder-only）LLM（例如 Llama、Qwen、Gemma）
- 混合专家（Mixture-of-Expert）LLM（例如 Mixtral、DeepSeek-V3、Qwen-MoE、GPT-OSS）
- 混合注意力与状态空间模型（例如 Mamba、Qwen3.5）
- 多模态模型（例如 LLaVA、Qwen-VL、Pixtral）
- 嵌入与检索模型（例如 E5-Mistral、GTE、ColBERT）
- 奖励与分类模型（例如 Qwen-Math）

可在[此处](https://docs.vllm.ai/en/latest/models/supported_models.html)查看完整支持模型列表。

## 快速开始

使用 [`uv`](https://docs.astral.sh/uv/)（推荐）或 `pip` 安装 vLLM：

```bash
uv pip install vllm
vllm download-kernels  # 下载预编译算子以加快启动速度
```

或者[从源码构建](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html#build-wheel-from-source)用于开发。

访问我们的[文档](https://docs.vllm.ai/en/latest/)了解更多信息。

- [安装指南](https://docs.vllm.ai/en/latest/getting_started/installation.html)
- [快速上手](https://docs.vllm.ai/en/latest/getting_started/quickstart.html)
- [支持模型列表](https://docs.vllm.ai/en/latest/models/supported_models.html)

## 参与贡献

我们欢迎并珍视任何形式的贡献与合作。请查看[为 vLLM 做出贡献](https://docs.vllm.ai/en/latest/contributing/index.html)，了解如何参与其中。

## 引用

如果你在研究中使用了 vLLM，请引用我们的[论文](https://arxiv.org/abs/2309.06180)：

```bibtex
@inproceedings{kwon2023efficient,
  title={Efficient Memory Management for Large Language Model Serving with PagedAttention},
  author={Woosuk Kwon and Zhuohan Li and Siyuan Zhuang and Ying Sheng and Lianmin Zheng and Cody Hao Yu and Joseph E. Gonzalez and Hao Zhang and Ion Stoica},
  booktitle={Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles},
  year={2023}
}
```

## 联系我们

<!-- --8<-- [start:contact-us] -->
- 如有技术问题或功能请求，请使用 GitHub [Issues](https://github.com/vllm-project/vllm/issues)
- 如需与其他用户交流，请访问 [vLLM 论坛](https://discuss.vllm.ai)
- 如需协调贡献与开发工作，请加入 [Slack](https://slack.vllm.ai)
- 如需报告安全漏洞，请使用 GitHub 的 [Security Advisories](https://github.com/vllm-project/vllm/security/advisories) 功能
- 如有合作与伙伴关系需求，请通过 [collaboration@vllm.ai](mailto:collaboration@vllm.ai) 联系我们
<!-- --8<-- [end:contact-us] -->

## 媒体素材包

- 如果你希望使用 vLLM 的徽标，请参阅[我们的媒体素材包仓库](https://github.com/vllm-project/media-kit)
