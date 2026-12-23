<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="assets/free-claude-code-wordmark-light.svg">
    <img src="assets/free-claude-code-wordmark-dark.svg" alt="Free Claude Code" width="610">
  </picture>
</h1>

[![许可证：AGPL v3](https://img.shields.io/badge/License-AGPL_v3-2e7d32.svg?style=for-the-badge)](https://github.com/Alishahryar1/free-claude-code/blob/main/LICENSE)
[![Python 3.14](https://img.shields.io/badge/python-3.14-3776ab.svg?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/downloads/)
[![包管理器：uv](assets/package-manager-uv.svg)](https://github.com/astral-sh/uv)
[![测试：Pytest](https://img.shields.io/badge/Testing-Pytest-ad1457.svg?style=for-the-badge)](https://github.com/pytest-dev/pytest)
[![类型检查器：Pyrefly](https://img.shields.io/badge/Type%20Checker-pyrefly-fdd835.svg?style=for-the-badge)](https://github.com/pyrefly-org/pyrefly)
[![格式化工具：Ruff](https://img.shields.io/badge/Formatter-ruff-bf4b00.svg?style=for-the-badge)](https://github.com/astral-sh/ruff)
[![日志：Loguru](https://img.shields.io/badge/logging-loguru-00695c.svg?style=for-the-badge)](https://github.com/Delgan/loguru)

[快速开始](#快速开始) · [提供商](#选择提供商) · [集成](#integrations) · [API](#use-the-api-directly) · [移动端使用](#use-from-your-phone) · [管理安装](#管理安装)

</div>

<p align="center">
  <em>独立开源项目，与 Anthropic 无关联，亦未获得其认可。Claude 和 Claude Code 是 Anthropic 的商标。</em>
</p>

## 功能特性

- 将任意受支持的编程框架（harness）路由至任意受支持提供商的模型。
- 支持 12 种编程框架：[Claude Code](https://code.claude.com/docs/en/overview)、[Codex](https://github.com/openai/codex)、[Pi](https://github.com/earendil-works/pi)、[OpenCode](https://github.com/anomalyco/opencode)、[Cline](https://github.com/cline/cline)、[Hermes](https://github.com/NousResearch/hermes-agent)、[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)、[Grok Build](https://github.com/xai-org/grok-build)、[Muse Code](https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2/)、[Aider](https://aider.chat/)、[Antigravity CLI](https://antigravity.google/docs/getting-started/) 以及 [VS Code Chat](https://code.visualstudio.com/)。
  - 完整保留原生流式输出、工具调用（tool use）与交错思考（interleaved thinking），发挥最佳性能。
  - 针对 Claude Code，可将 [Fable](https://www.anthropic.com/claude/fable)、[Opus](https://www.anthropic.com/claude/opus)、[Sonnet](https://www.anthropic.com/claude/sonnet) 和 [Haiku](https://www.anthropic.com/claude/haiku) 路由至任意受支持的模型。
- 通过四种 API 中的任意一种调用任意模型：[Anthropic Messages](https://platform.claude.com/docs/en/api/messages)（`/v1/messages`）、[OpenAI Chat Completions](https://platform.openai.com/docs/api-reference/chat/create)（`/v1/chat/completions`）、[OpenAI Responses](https://platform.openai.com/docs/api-reference/responses/create)（`/v1/responses`）或 [Gemini](https://ai.google.dev/api/generate-content)（`generateContent`）。详见[直接使用 API](#use-the-api-directly)。
- 支持 61 家提供商，涵盖免费、付费、订阅制及本地提供商。
  - 每月提供超过 13 亿免费 Token。
  - FCC 严格遵守各提供商的服务条款（TOS），一旦某项集成不再被允许，FCC 将予以移除。
- 支持多种使用方式：终端、桌面应用（[Codex App](https://learn.chatgpt.com/docs/app)、[Claude Desktop](https://claude.ai/download) 和 [DeepSeek Desktop](https://github.com/deepseek-ai/deepseek-harness)）、IDE 扩展（[VS Code](https://code.visualstudio.com/) 和 [JetBrains](https://www.jetbrains.com/)）、[手机端](#use-from-your-phone)（[Discord](https://discord.com/) 和 [Telegram](https://telegram.org/)），或通过浏览器中的原生 Code 会话使用。
  - Discord 和 Telegram 支持语音消息，可使用本地 [Whisper](https://github.com/openai/whisper) 或 [NVIDIA NIM](https://docs.nvidia.com/nim/speech/latest/asr/deploy-asr-models/whisper.html) 进行转录。
- 借助 [RTK](https://github.com/rtk-ai/rtk) 和 [Headroom](https://github.com/headroomlabs-ai/headroom)，最高可减少 90% 的 Token 消耗。
- 先进的可靠性保障机制，即使遇到提供商服务中断也能持续编码：
  - 自动重试。
  - 可配置速率限制。
  - 可配置并发控制。
  - 自动模型/提供商回退（fallback）。
  - 自动多 API 密钥回退。

免费额度的可用性与限制由各提供商控制，可能会随时调整。

<div align="center">
  <img src="assets/pic.png" alt="使用 Free Claude Code 运行 Claude Code" width="700">
  <p><em>使用 FCC 运行 Claude Code。</em></p>
</div>

<div align="center">
  <img src="assets/browser-code-session.png" alt="FCC 浏览器界面中的原生 Codex 会话，展示模型控制与代码仓库探索" width="700">
  <p><em>FCC 浏览器界面中的原生 Codex 会话。</em></p>
</div>

## 快速开始

<a id="install"></a>

### 1. 安装

> [!WARNING]
> [github.com/Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) 是 FCC 唯一的官方仓库。请勿从仿冒仓库安装 FCC，也不要运行 Issue 评论中发布的命令。仅使用本 README 中的命令。

macOS/Linux：

```bash
curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh
```

Windows PowerShell：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.ps1")))
```

根据提示选择至少一个编程智能体（coding agent），并可按需为受支持的智能体启用 [RTK](https://github.com/rtk-ai/rtk) + [Headroom](https://github.com/headroomlabs-ai/headroom) Token 优化功能。

### 2. 启动 FCC

#### Windows

从桌面或“开始”菜单打开 **Free Claude Code**。

#### macOS

从桌面或“应用程序”文件夹打开 **Free Claude Code**。

#### Linux

运行：

```bash
fcc-server
```

FCC 启动后会自动打开管理界面（Admin UI）。在 Windows 和 macOS 上，可通过系统托盘或菜单栏图标打开管理界面、重启或退出。使用 `fcc-server` 时，请保持其终端窗口处于打开状态。

<a id="nvidia-nim-provider"></a>

### 3. 配置 NVIDIA NIM

1. 前往 [build.nvidia.com/settings/api-keys](https://build.nvidia.com/settings/api-keys) 创建一个 API 密钥。
2. 打开服务日志中显示的管理界面 URL。
3. 在 **Providers** 中打开 NVIDIA NIM，点击 **Add key**，粘贴密钥并点击 **Save**。
4. 将 `MODEL` 保持为默认的 `nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b`，或在模型下拉框中搜索并选择其他模型。
5. 点击 **Apply** 保存你的模型选择。

FCC 仅接受来自本机的连接。如需从其他设备使用，请参阅[允许其他设备](#allow-other-devices)。

<div align="center">
  <img src="assets/admin-page.png" alt="Free Claude Code 管理界面" width="700">
</div>

### 4. 运行你的编程智能体

Claude Code：

```bash
fcc-claude
```

Codex：

```bash
fcc-codex
```

Pi：

```bash
fcc-pi
```

OpenCode 2：

```bash
fcc-opencode
```

Cline：

```bash
fcc-cline
```

Hermes：

```bash
fcc-hermes
```

DeepSeek Harness Web：

```bash
fcc-dsh
```

Grok Build：

```bash
fcc-grok
```

Muse Code：

```bash
fcc-muse
```

Aider：

```bash
fcc-aider
```

Antigravity CLI：

```bash
fcc-agy
```

其他客户端与 SDK 也可以直接调用 FCC。详见[直接使用 API](#use-the-api-directly)。

<a id="model-picker"></a>

<div align="center">
  <img src="assets/cc-model-picker.png" alt="显示 FCC 模型的 Claude Code 模型选择器" width="700">
  <p><em>在 Claude Code 原生的 <code>/model</code> 选择器中选择一个 FCC 模型。</em></p>
</div>

## 选择提供商

1. 点击下方提供商链接获取其密钥、模型列表或配置说明。
2. 在管理界面中配置对应的设置项。如需使用 OpenAI / ChatGPT 订阅访问，请改用 **Providers → OAuth providers**。
3. 在 `MODEL` 下拉框中搜索并选择模型。如果该提供商无法自动列出模型，请手动输入 `<provider-id>/<exact-provider-model-id>`。
4. 点击 **Apply**。

可选：在 **Model Config** 下添加按顺序排列的 **Fallback Models** 列表。该配置对所有已连接的客户端生效。请求失败时，可能会在成功前触达并消耗多个提供商的用量。

提供商弹窗支持带编号的多 API 密钥。可以使用 **Add key** 添加密钥、删除行，或拖动排序手柄调整顺序。FCC 默认使用密钥 1。

如需接入其他 API 端点，请打开 **Providers → Custom providers → Add provider**，填写 API 基础 URL、可选密钥及 API 格式。将 **Model IDs** 留空可自动发现模型，也可以每行手动输入一个上游模型 ID。保存后，在 **Model Config** 中选择模型即可。

<details>
<summary><strong>提供商目录</strong></summary>

| 提供商 | 管理界面设置项 | `MODEL` 示例 |
| --- | --- | --- |
| [NVIDIA NIM](https://build.nvidia.com/settings/api-keys) | `NVIDIA_NIM_API_KEY` | `nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b` |
| [OpenRouter](https://openrouter.ai/keys) | `OPENROUTER_API_KEY` | `open_router/openrouter/free` |
| [Groq](https://console.groq.com/keys) | `GROQ_API_KEY` | `groq/llama-3.3-70b-versatile` |
| [ClinePass](https://docs.cline.bot/getting-started/clinepass) | `CLINE_API_KEY` | `cline_pass/cline-pass/kimi-k3` |
| [OpenAI / ChatGPT](https://learn.chatgpt.com/docs/auth) | 在管理界面中连接 ChatGPT | `openai/<model-id>` |
| [OpenAI API](https://platform.openai.com/api-keys) | `OPENAI_API_KEY` | `openai_api/gpt-5.6-sol` |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/authenticate) | 在管理界面中连接 GitHub Copilot | `github_copilot/<model-id>` |
| [xAI (Grok)](https://console.x.ai/team/default/api-keys) | `XAI_API_KEY` | `xai/grok-4.5` |
| [Alibaba Cloud](https://www.alibabacloud.com/help/en/model-studio/get-api-key) | `ALIBABA_CLOUD_API_KEY` | `alibaba_cloud/<model-id>` |
| [QwenCloud Token Plan](https://home.qwencloud.com/api-keys) | `QWENCLOUD_API_KEY` | `qwencloud/qwen3.7-plus` |
| [QwenCloud Coding Plan](https://home.qwencloud.com/api-keys) | `QWENCLOUD_CODING_API_KEY` | `qwencloud_coding/qwen3.7-plus` |
| [Together AI](https://api.together.ai/settings/api-keys) | `TOGETHER_API_KEY` | `together/zai-org/GLM-5.2` |
| [DeepInfra](https://deepinfra.com/dash/api_keys) | `DEEPINFRA_API_KEY` | `deepinfra/deepseek-ai/DeepSeek-V4-Flash` |
| [SiliconFlow](https://cloud.siliconflow.com/account/ak) | `SILICONFLOW_API_KEY` | `siliconflow/Qwen/Qwen3-32B` |
| [Nebius Token Factory](https://tokenfactory.nebius.com/project/api-keys) | `NEBIUS_API_KEY` | `nebius/Qwen/Qwen3-30B-A3B` |
| [Chutes](https://chutes.ai/docs/getting-started/authentication) | `CHUTES_API_KEY` | `chutes/Qwen/Qwen3-32B-TEE` |
| [Featherless AI](https://featherless.ai/account/api-keys) | `FEATHERLESS_API_KEY` | `featherless/Qwen/Qwen3-32B` |
| [Agnes AI](https://agnes-ai.com/) | `AGNES_API_KEY` | `agnes/agnes-2.0-flash` |
| [ZenMux](https://zenmux.ai/platform/pay-as-you-go) | `ZENMUX_API_KEY` | `zenmux/deepseek/deepseek-v4-flash-free` |
| [W&B Inference](https://wandb.ai/settings) | `WANDB_API_KEY` | `wandb/openai/gpt-oss-20b` |
| [Anthropic](https://platform.claude.com/settings/keys) | `ANTHROPIC_API_KEY` | `anthropic/<model-id>` |
| [Azure OpenAI](https://learn.microsoft.com/azure/foundry/openai/how-to/chatgpt) | `AZURE_OPENAI_API_KEY` 和 `AZURE_OPENAI_BASE_URL` | `azure_openai/<deployment-name>` |
| [Google AI Studio (Gemini)](https://aistudio.google.com/apikey) | `GEMINI_API_KEY` | `gemini/models/gemini-3.1-flash-lite` |
| [Google Vertex AI](https://cloud.google.com/vertex-ai/generative-ai/docs/start/openai) | `VERTEX_PROJECT_ID` + ADC | `vertex/google/gemini-3.5-flash` |
| [DeepSeek](https://platform.deepseek.com/api_keys) | `DEEPSEEK_API_KEY` | `deepseek/deepseek-chat` |
| [Mistral La Plateforme](https://console.mistral.ai/) | `MISTRAL_API_KEY` | `mistral/devstral-small-latest` |
| [Mistral Codestral](https://console.mistral.ai/) | `CODESTRAL_API_KEY` | `mistral_codestral/codestral-latest` |
| [OpenCode Zen](https://opencode.ai/auth) | `OPENCODE_API_KEY` | `opencode_zen/gpt-5.3-codex` |
| [OpenCode Go](https://opencode.ai/auth) | `OPENCODE_API_KEY` | `opencode_go/minimax-m2.7` |
| [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/models-and-providers) | `AI_GATEWAY_API_KEY` | `vercel/openai/gpt-5.5` |
| [Amazon Bedrock](https://console.aws.amazon.com/bedrock/) | `AWS_BEARER_TOKEN_BEDROCK` | `bedrock/openai.gpt-oss-120b` |
| [Hugging Face Inference Providers](https://huggingface.co/settings/tokens) | `HUGGINGFACE_API_KEY` | `huggingface/Qwen/Qwen3-Coder-480B-A35B-Instruct:fastest` |
| [Cohere](https://dashboard.cohere.com/api-keys) | `COHERE_API_KEY` | `cohere/command-a-plus-05-2026` |
| [Wafer](https://wafer.ai/) | `WAFER_API_KEY` | `wafer/DeepSeek-V4-Pro` |
| [Kimi API](https://platform.moonshot.ai/console/api-keys) | `KIMI_API_KEY` | `kimi/kimi-k2.5` |
| [Kimi Code](https://www.kimi.com/code/console) | `KIMI_CODE_API_KEY` | `kimi_code/k3` |
| [MiniMax](https://platform.minimax.io/user-center/basic-information/interface-key) | `MINIMAX_API_KEY` | `minimax/MiniMax-M3` |
| [Cerebras Inference](https://cloud.cerebras.ai/) | `CEREBRAS_API_KEY` | `cerebras/gpt-oss-120b` |
| [SambaNova](https://cloud.sambanova.ai/apis) | `SAMBANOVA_API_KEY` | `sambanova/Meta-Llama-3.3-70B-Instruct` |
| [Kilo.ai](https://kilo.ai) | `KILO_API_KEY` | `kilo/kilo-auto/free` |
| [Fireworks AI](https://fireworks.ai/account/api-keys) | `FIREWORKS_API_KEY` | `fireworks/accounts/fireworks/models/llama-v3p3-70b-instruct` |
| [Novita AI](https://novita.ai/settings/key-management) | `NOVITA_API_KEY` | `novita/deepseek/deepseek-v4-flash-0731` |
| [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) | `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID` | `cloudflare/@cf/moonshotai/kimi-k2.6` |
| [Z.ai Coding Plan](https://z.ai/manage-apikey/apikey-list) | `ZAI_API_KEY` | `zai/glm-5.2` |
| [Z.ai API（按量付费）](https://z.ai/manage-apikey/apikey-list) | `ZAI_API_KEY` | `zai_api/glm-4.7-flash` |
| [TokenRouter](https://www.tokenrouter.com/) | `TOKENROUTER_API_KEY` | `tokenrouter/moonshotai/kimi-k3-free` |
| [NaraRoute](https://router.bynara.id/) | `NARAROUTE_API_KEY` | `nararoute/kimi-k3-free` |
| [Poolside AI](https://platform.poolside.ai/) | `POOLSIDE_API_KEY` | `poolside/poolside/laguna-s-2.1` |
| [LLM7.io](https://dash.llm7.io/) | `LLM7_API_KEY` | `llm7/default` |
| [Scaleway](https://console.scaleway.com/iam/api-keys) | `SCW_SECRET_KEY` | `scaleway/deepseek/deepseek-v4-flash` |
| [Lightning AI](https://lightning.ai/) | `LIGHTNING_API_KEY` | `lightning/lightning-ai/Qwen3.8-27B` |
| [Experiential Labs](https://platform.experientiallabs.ai/) | `EXPLABS_API_KEY` | `experiential/union-alpha` |
| [Cheaper Inference](https://cheaperinference.com/signup) | `CHEAPER_INFERENCE_API_KEY` | `cheaperinference/gpt-5.4-mini` |
| [OrcaRouter](https://www.orcarouter.ai/) | `ORCAROUTER_API_KEY` | `orcarouter/deepseek/deepseek-v4-flash-free` |
| [Atlas Cloud](https://console.atlascloud.ai/api-keys) | `ATLASCLOUD_API_KEY` | `atlascloud/deepseek-ai/deepseek-v4-flash` |
| [xKiro](https://xkiro.com/) | `XKIRO_API_KEY` | `xkiro/qwen/qwen3.7-flash:free` |
| [Opper](https://platform.opper.ai/) | `OPPER_API_KEY` | `opper/claude-sonnet-4-6` |
| [Ollama Cloud](https://ollama.com/settings/keys) | `OLLAMA_API_KEY` | `ollama_cloud/qwen3-coder:480b` |
| [LM Studio](https://lmstudio.ai/) | `LM_STUDIO_BASE_URL` | `lmstudio/<model-id>` |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | `LLAMACPP_BASE_URL` | `llamacpp/<model-id>` |
| [Ollama](https://ollama.com/) | `OLLAMA_BASE_URL` | `ollama/<model-tag>` |

</details>

<details>
<summary><strong>特定提供商配置说明</strong></summary>

- OpenAI / ChatGPT 使用你的 ChatGPT 订阅而非 API 密钥。请在管理界面中进入 **Providers → OAuth providers → OpenAI / ChatGPT → Connect**，并在浏览器中完成登录。连接完成后请重启已经在运行的智能体。
- Anthropic 使用单独计费的 API 密钥。在 **Providers → Cloud providers → Anthropic → Configure** 中添加密钥，然后选择已发现的模型。多工作区密钥还需要配置 `ANTHROPIC_WORKSPACE_ID`。
- OpenAI API 使用单独的 Platform API 密钥。在 **Providers → Cloud providers → OpenAI API → Configure** 中填入密钥。模型列表中可能包含无法处理编码请求的 ID，请选择文本生成模型。
- GitHub Copilot 使用你已登录的 GitHub 账号与订阅。请先安装 [Copilot CLI 1.0.83](https://github.com/github/copilot-cli/releases/tag/v1.0.83) 并确保其已加入 PATH，然后选择 **Providers → OAuth providers → GitHub Copilot → Connect**。完成登录后，在模型选择器中选取 `github_copilot/<model-id>`。可用模型与配额取决于你的订阅方案与组织策略。连接完成后请重启已经在运行的智能体。
- Azure OpenAI 使用你资源中的部署名称（deployment name）。将 `AZURE_OPENAI_BASE_URL` 设置为其完整的 v1 端点（例如 `https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/`），并选择支持 Chat Completions 的部署。如果模型下拉框中未显示该部署名称，请将其作为自定义模型标识手动输入。
- Mistral Codestral 与 Mistral La Plateforme 使用不同的密钥。
- Kimi Code 订阅密钥使用 `kimi_code/` 前缀，Kimi API 额度密钥使用 `kimi/` 前缀。根据 [Kimi 社区指南](https://www.kimi.com/code/docs/en/kimi-code/community-guidelines.html)，Kimi Code 套餐仅限个人交互式编程智能体使用。
- Alibaba Cloud 使用 Model Studio 按量付费密钥，默认地域为新加坡。如需使用其他地域或工作区，请将 `ALIBABA_CLOUD_BASE_URL` 设置为对应地域以 `/compatible-mode/v1` 结尾的 [OpenAI 兼容端点](https://www.alibabacloud.com/help/en/model-studio/base-url)。密钥与端点必须属于同一地域。
- QwenCloud Coding Plan 密钥使用 `qwencloud_coding/` 前缀，QwenCloud Token Plan 密钥使用 `qwencloud/` 前缀，二者的密钥与端点不可互换。根据 [Coding Plan 条款](https://www.alibabacloud.com/help/en/model-studio/coding-plan)，Coding Plan 仅限本地、个人、交互式编程智能体使用。
- OpenCode Zen 与 OpenCode Go 共用 `OPENCODE_API_KEY`，但需分别使用明确的 `opencode_zen/` 和 `opencode_go/` 模型前缀。
- 使用 Amazon Bedrock 时，请将 `BEDROCK_BASE_URL` 设置为与 API 密钥相同区域的 URL，并选择列表中的某个模型。
- Vertex AI 使用 Google 应用程序默认凭据（ADC）而非 API 密钥。在本地运行一次 `gcloud auth application-default login` 即可，同样支持服务账号文件与附加的服务账号。请设置 `VERTEX_PROJECT_ID`，并可按需修改默认为 `global` 的 `VERTEX_LOCATION`。
- Cloudflare 需要同时配置 API Token 和 Account ID。
- 使用 Ollama Cloud 时，请使用模型选择器中显示的准确模型 ID。本地 Ollama 则使用独立的 `ollama/` 前缀。
- 编程智能体建议优先选用支持工具调用（tool-capable）的模型。本地模型还需要具备足够大的上下文窗口，以容纳智能体的系统提示词与工具定义。

</details>

<details>
<summary><strong>本地提供商配置</strong></summary>

FCC 会在启动时自动发现正在运行的本地服务中的模型。如果你在之后才启动本地服务，请在管理界面中点击 **Refresh models** 将其模型加入选择器。

### LM Studio

启动 LM Studio 的本地服务器，加载一个支持工具调用的模型，并在 LM Studio 显示的模型标识符前加上 `lmstudio/` 前缀。默认 URL 为 `http://localhost:1234/v1`。

### llama.cpp

启用支持 OpenAI 兼容 Chat Completions API 的 `llama-server`，并为模型分配足够的上下文长度。在本地模型 ID 前加上 `llamacpp/` 前缀。`LLAMACPP_BASE_URL` 默认为 `http://localhost:8080/v1`。

### Ollama

```bash
ollama pull llama3.1
ollama serve
```

在 `ollama list` 显示的标签前加上 `ollama/` 前缀。`OLLAMA_BASE_URL` 默认为 `http://localhost:11434`。

提供商卡片会显示已检测的端点和响应时间，本地服务不可用时会给出清晰的提示信息。启动服务或修正设置后，点击 **Test** 即可刷新模型列表。

</details>

<details>
<summary><strong>可选的模型分层路由</strong></summary>

`MODEL` 是所有请求的默认回退模型。你可以为 `MODEL_FABLE`、`MODEL_OPUS`、`MODEL_SONNET` 或 `MODEL_HAIKU` 单独指定模型，以覆盖对应的 Claude Code 层级。选择 **None** 则继续使用 `MODEL`。

在 **Admin UI → Model Config** 中，按期望的尝试顺序添加 **Fallback Models**，当所选模型失败时 FCC 会依次回退。每个回退项都可以独立设置推理强度（reasoning effort）：**Inherit**、**Off**、**From client**、**Low**、**Medium**、**High**、**X-High** 或 **Max**。

在最底行选择模型、推理强度和 API 密钥编号，然后点击 **+**。**Key 1**、**Key 2** 等对应提供商设置中当前带编号的密钥。你可以就地修改配置、拖动排序手柄调整顺序，或点击红色垃圾桶按钮删除该回退项。

**Inherit** 会沿用原始请求解析出的推理设置；**From client** 会使用编程智能体发送的推理强度或 Token 预算，绕过全局或层级设置。你也可以选择同一个模型并搭配另一个密钥编号。

</details>

<details>
<summary><strong>推理控制</strong></summary>

打开 **Admin UI → Model Config → Model Routing**，在每个模型旁选择推理强度。**Default Effort** 默认为 **From client**；Fable、Opus、Sonnet 和 Haiku 默认为 **Inherit**。

| 选项 | 行为说明 |
| --- | --- |
| **From client** | 使用编程智能体发送的推理强度；若未发送，则保持提供商默认设置。 |
| **Off** | 请求关闭推理功能。 |
| **Low**、**Medium**、**High**、**X-High** 或 **Max** | 以所选的推理等级覆盖客户端设置。 |
| **Inherit** | 层级覆盖项使用 Default Effort；回退模型沿用原始请求解析出的推理强度。 |

</details>

<a id="integrations"></a>
<a id="connect-your-client"></a>

## 集成

FCC 启动器会自动启动服务器。

如需配置编辑器与应用集成，请先安装对应客户端并启动 FCC，然后打开 **Admin UI → Integrations**，点击对应卡片上的 **Connect**。

- **Claude Code in VS Code**：安装 [Claude Code 扩展](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)。
- **VS Code Chat**：安装最新版 [VS Code](https://code.visualstudio.com/)，连接后在其内置 Chat 模型选择器中选择 FCC 模型。
- **Claude Desktop**：安装 [Claude Desktop](https://claude.ai/download)。在连接或断开前请先彻底退出该应用，操作完成后再重新打开。点击断开连接可恢复为正常的 Claude 登录方式。
- **Codex in VS Code and App**：安装 [Codex 扩展](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt)或 Codex App。
- **DeepSeek Harness Desktop**：在连接前请先安装并打开一次该应用，随后新建会话即可使用 FCC 模型。
- **Claude Code in JetBrains ACP**：在 JetBrains AI Assistant 中安装 Claude Agent 并启动一次，然后在 FCC 中点击 **Connect**。重新打开 IDE，选择 **Claude Code (FCC)** 并开始新对话。JetBrains 更新该智能体后，请先重启 FCC 再开启新对话。需要本地 IDE 安装在标准路径下。

连接完成后，请重新加载 VS Code 或重启对应应用/IDE。在 Codex 和 Claude Desktop 中，从模型选择器中选取 FCC 模型。当 FCC 提示配置已更新时，请重新加载或重启客户端。如需移除集成，点击同一卡片上的 **Disconnect** 即可。

如需单独完成 Claude Code 引导流程（onboarding），请打开 **Admin UI → Integrations → Claude Code onboarding** 并点击 **Complete onboarding**。在 VS Code 中连接 Claude Code 也会同时完成该引导。

请确保 FCC 与待配置的客户端运行在同一台计算机及同一用户环境中。

<a id="allow-other-devices"></a>

## 允许其他设备

FCC 仅接受来自其运行所在计算机的连接。如需从其他设备、虚拟机或容器中使用，请在该计算机上打开 **Admin UI → Providers → Runtime**：

1. 开启 **Require API Authentication**，并设置你自己的 **API/CLI Auth Token**。
2. 将 **Server Host** 设置为 `0.0.0.0`，然后点击 **Apply**。

如果该计算机上没有浏览器，请先启动一次 `fcc-server` 再将其停止。将以下内容添加到 `~/.fcc/.env`（替换其中已有的对应行），然后再次启动 `fcc-server`：

```dotenv
HOST=0.0.0.0
PROXY_AUTH_ENABLED=true
ANTHROPIC_AUTH_TOKEN=<your own token>
```

任何能够访问该端口并持有该 Token 的人都可以使用你的提供商密钥。管理界面仍仅可在运行 FCC 的计算机上访问。

<a id="use-the-api-directly"></a>

## 直接使用 API

支持以下 API 协议的任意客户端或 SDK 均可直接调用 FCC。OpenAI 客户端请将基础 URL 设置为 `http://127.0.0.1:8082/v1`，Anthropic 和 Gemini 客户端请设置为 `http://127.0.0.1:8082`。所有 FCC 模型均可在任意端点上使用。如果启用了 Proxy Authentication，请将该 Token 作为客户端的 API 密钥，或在每条 `curl` 请求中添加 `-H "Authorization: Bearer <token>"`。运行 `curl "http://127.0.0.1:8082/v1/models?view=messages"` 可列出所有可用模型。

[`POST /v1/messages`](https://platform.claude.com/docs/en/api/messages)：

```bash
curl http://127.0.0.1:8082/v1/messages \
  -H "Content-Type: application/json" \
  -d '{
    "model": "nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

[`POST /v1/chat/completions`](https://platform.openai.com/docs/api-reference/chat/create)：

```bash
curl http://127.0.0.1:8082/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

[`POST /v1/responses`](https://platform.openai.com/docs/api-reference/responses/create)：

```bash
curl http://127.0.0.1:8082/v1/responses \
  -H "Content-Type: application/json" \
  -d '{
    "model": "nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b",
    "input": "Hello!"
  }'
```

[`POST /v1/models/{model}:generateContent`](https://ai.google.dev/api/generate-content)：

```bash
curl http://127.0.0.1:8082/v1/models/nvidia_nim/nvidia/nemotron-3.5-super-vl-120b-a12b:generateContent \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"role": "user", "parts": [{"text": "Hello!"}]}]}'
```

Responses 接口的响应始终为流式输出。如需以流式方式获取 Messages 或 Chat Completions 响应，请添加 `"stream": true`。对于 Gemini，请改用 `:streamGenerateContent?alt=sse` 替代 `:generateContent`。

<a id="use-from-your-phone"></a>
<a id="optional-integrations"></a>

## 移动端使用

通过 Discord 或 Telegram 运行编程任务，并支持发送语音消息。在 **Admin UI → Messaging** 中完成配置后点击 **Apply**。

<details>
<summary><strong>Discord 机器人</strong></summary>

1. 在 [Discord 开发者门户](https://discord.com/developers/applications)中创建一个机器人。
2. 启用 **Message Content Intent**，并在邀请机器人时授予读取、发送、查看消息历史记录以及 **Manage Messages** 权限，以便 `/clear` 命令能够删除用户提示消息。
3. 将 **Messaging Platform** 设置为 **discord**。
4. 填写 **Discord Bot Token**、**Allowed Discord Channels** 以及绝对路径格式的 **Allowed Directory**。
5. 应用设置，如系统提示则重启服务器。

</details>

<details>
<summary><strong>Telegram 机器人</strong></summary>

1. 通过 [@BotFather](https://t.me/BotFather) 创建一个机器人。
2. 通过 [@userinfobot](https://t.me/userinfobot) 获取你的数字用户 ID。在群组中，请授予机器人删除消息的权限。
3. 将 **Messaging Platform** 设置为 **telegram**。
4. 填写 **Telegram Bot Token**、**Allowed Telegram User ID** 以及绝对路径格式的 **Allowed Directory**。在设置用户 ID 之前，机器人会忽略所有人的消息。
5. 应用设置，如系统提示则重启服务器。

</details>

### 消息命令

| 用法 | 行为说明 |
| --- | --- |
| `/stats` | 显示当前会话状态。 |
| 单独发送 `/stop` | 取消所有正在进行的任务。 |
| 回复消息并发送 `/stop` | 仅取消所选请求，其他排队中的请求继续执行。 |
| 单独发送 `/clear` | 清除此聊天中的所有 FCC 对话及其消息。 |
| 回复消息并发送 `/clear` | 删除所选消息及其对应的回复链，保留其他对话。 |

<details>
<summary><strong>语音消息</strong></summary>

所有安装均默认内置 NVIDIA NIM 语音转录支持。在 **Admin UI → Messaging → Voice** 中启用语音消息，选择 `nvidia_nim` 并挑选受支持的模型，然后在 Providers 页面配置你的 **NVIDIA NIM API key**。

如需在 CPU 或 CUDA 上使用本地 Whisper，请携带本地语音选项重新运行安装脚本：

macOS/Linux：

CPU 或 CUDA 本地 Whisper：

```bash
curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh -s -- --voice-local
```

CUDA 13.0 本地 Whisper：

```bash
curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh -s -- --voice-local --torch-backend cu130
```

Windows PowerShell：

CPU 或 CUDA 本地 Whisper：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.ps1"))) -VoiceLocal
```

CUDA 13.0 本地 Whisper：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.ps1"))) -VoiceLocal -TorchBackend cu130
```

安装本地语音支持后，请重启 `fcc-server`。在 **Admin UI → Messaging → Voice** 中启用语音消息，选择 `cpu` 或 `cuda`，然后选择 Whisper 模型。本地受限（gated）模型需要配置 `HUGGINGFACE_API_KEY`。

</details>

## 管理安装

运行 `fcc-server --version` 可在不启动 FCC 的情况下查看当前已安装的版本。

### 更新

停止所有正在运行的 FCC 命令，然后运行：

```sh
fcc-update
```

如果当前并非最新版本，`fcc-update` 会自动安装最新发布的 FCC 版本。

若 `fcc-update` 不可用或执行失败，请尝试重新运行[安装命令](#install)。

若当前已是最新版本但需要重新安装 FCC 或更改可选组件，请直接运行[安装程序](#install)。

如需保留本地语音支持，请附带 `--voice-local`（macOS/Linux）或 `-VoiceLocal`（Windows），如曾指定后端，也请一并附带 `--torch-backend` 或 `-TorchBackend` 选项。

### 故障排查

如果安装后遇到问题，请运行以下命令并将输出结果粘贴到你的 [Issue](https://github.com/Alishahryar1/free-claude-code/issues) 中。

```sh
fcc-doctor
```

### 原生 Windows 上的 Muse Code

仅安装或更新 Muse Code：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install-muse.ps1")))
```

移除由 FCC 安装的 Muse Code 副本（保留其数据）：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/uninstall-muse.ps1")))
```

卸载 FCC 不会移除已安装的 Muse Code。

### 卸载

卸载前请先停止所有正在运行的 FCC 命令，并退出所有已连接的桌面/编辑器应用。

**将被移除**

- Free Claude Code，包括其桌面启动器和命令
- `~/.fcc/`

**将被保留**

- uv 和 Python
- 你的编程智能体、RTK 和 Headroom

macOS/Linux：

```bash
curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/uninstall.sh" | sh
```

Windows PowerShell：

```powershell
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/uninstall.ps1")))
```

## 项目链接

- [反馈问题或提出功能建议](https://github.com/Alishahryar1/free-claude-code/issues)
- [贡献指南](CONTRIBUTING.md)

## 维护者

请参阅 [MAINTAINERS.md](MAINTAINERS.md) 了解项目维护者及其各自负责的领域。

## 许可证

仅采用 GNU Affero 通用公共许可证第 3 版（`AGPL-3.0-only`）。详情请参阅 [LICENSE](LICENSE)。
