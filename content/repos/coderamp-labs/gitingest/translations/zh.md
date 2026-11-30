# Gitingest

[![Gitingest 首页截图](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

将任意 Git 仓库转换为对 LLM 提示词友好的文本摘要（ingest）。

你也可以直接将任意 GitHub URL 中的 `hub` 替换为 `ingest`，即可访问对应的代码摘要。

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Chrome 扩展](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Firefox 附加组件](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 功能特性

- **轻松获取代码上下文**：从 Git 仓库 URL 或本地目录获取文本摘要
- **智能格式化**：专为 LLM 提示词优化的输出格式
- **统计信息**：
  - 文件与目录结构
  - 提取内容大小
  - Token 数量
- **CLI 工具**：作为 Shell 命令运行
- **Python 包**：直接在你的代码中导入使用

## 📚 环境要求

- Python 3.8+
- 如需访问私有仓库：需要 GitHub 个人访问令牌（PAT）。[点击**这里**生成你的令牌！](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 安装

Gitingest 已发布在 [PyPI](https://pypi.org/project/gitingest/)。
你可以使用 `pip` 进行安装：

```bash
pip install gitingest
```

或者安装包含自托管服务端依赖的版本：

```bash
pip install gitingest[server]
```

不过，使用 `pipx` 来安装可能是更好的选择。
你可以使用你喜欢的包管理器安装 `pipx`。

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

如果你是第一次使用 pipx，请先运行：

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 浏览器扩展使用

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="从 Chrome 应用商店获取 Gitingest 扩展"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="在 Chrome 应用商店中提供" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="从 Firefox 附加组件获取 Gitingest 扩展"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="获取 Firefox 附加组件" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="从 Microsoft Edge 加载项获取 Gitingest 扩展"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="从 Edge 加载项获取" /></a>
<!-- markdownlint-enable MD033 -->

该扩展在 [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension) 开源。

欢迎向该仓库提交 Issue 和功能请求。

## 💡 命令行用法

`gitingest` 命令行工具允许你分析代码库并生成其内容的文本导出文件。

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

对于私有仓库，请使用 `--token/-t` 选项。

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

默认情况下会跳过 `.gitignore` 中列出的文件。如果需要在摘要中包含这些文件，请使用 `--include-gitignored`。

默认情况下，摘要会写入当前工作目录下的文本文件（`digest.txt`）。你可以通过两种方式自定义输出：

- 使用 `--output/-o <filename>` 写入指定文件。
- 使用 `--output/-o -` 直接输出到 `STDOUT`（适合通过管道传递给其他工具）。

使用以下命令查看更多选项和用法详情：

```bash
gitingest --help
```

## 🐍 Python 包用法

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

对于私有仓库，你可以传入令牌：

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

默认不会写入文件，但可以通过 `output` 参数开启。

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Jupyter Notebook 用法

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

这是因为 Jupyter Notebook 默认处于异步环境中。

## 🐳 自托管部署

### 使用 Docker

1. 构建镜像：

   ``` bash
   docker build -t gitingest .
   ```

2. 运行容器：

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

应用将在 `http://localhost:8000` 上可用。

如果你将其托管在域名上，可以通过环境变量 `ALLOWED_HOSTS` 指定允许的主机名。

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### 环境变量

可以使用以下环境变量配置应用：

- **ALLOWED_HOSTS**：以逗号分隔的允许主机名列表（默认值："gitingest.com, *.gitingest.com, localhost, 127.0.0.1"）
- **GITINGEST_METRICS_ENABLED**：启用 Prometheus 指标服务器（设置为任意值即可启用）
- **GITINGEST_METRICS_HOST**：指标服务器的主机地址（默认值："127.0.0.1"）
- **GITINGEST_METRICS_PORT**：指标服务器的端口（默认值："9090"）
- **GITINGEST_SENTRY_ENABLED**：启用 Sentry 错误追踪（设置为任意值即可启用）
- **GITINGEST_SENTRY_DSN**：Sentry DSN（启用 Sentry 时必填）
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**：性能数据采样率（默认值："1.0"，范围：0.0-1.0）
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**：性能分析会话采样率（默认值："1.0"，范围：0.0-1.0）
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**：性能分析生命周期模式（默认值："trace"）
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**：是否默认发送个人身份信息（默认值："true"）
- **S3_ALIAS_HOST**：用于访问 S3 资源的公共 URL/CDN（默认值："127.0.0.1:9000/gitingest-bucket"）
- **S3_DIRECTORY_PREFIX**：S3 文件路径的可选前缀（如设置，所有 S3 路径都会加上此前缀）

### 使用 Docker Compose

项目包含一个 `compose.yml` 文件，可让你在开发环境和生产环境中轻松运行应用。

#### Compose 文件结构

`compose.yml` 文件使用 `&app-base` 和 `<<: *app-base` 的 YAML 锚点语法来定义各服务共享的通用配置：

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### 服务说明

该文件定义了三个服务：

1. **app**：生产服务配置
   - 使用 `prod` profile
   - 将 Sentry 环境设为 "production"
   - 配置 `restart: unless-stopped` 以保证稳定运行

2. **app-dev**：开发服务配置
   - 使用 `dev` profile
   - 启用调试模式
   - 挂载源码以支持实时开发
   - 使用热重载以加快开发速度

3. **minio**：用于开发的 S3 兼容对象存储
   - 使用 `dev` profile（仅在开发模式下可用）
   - 为本地开发提供 S3 兼容存储
   - 访问方式：
     - API：端口 9000（[localhost:9000](http://localhost:9000)）
     - Web 控制台：端口 9001（[localhost:9001](http://localhost:9001)）
   - 默认管理员凭据：
     - 用户名：`minioadmin`
     - 密码：`minioadmin`
   - 可通过环境变量配置：
     - `MINIO_ROOT_USER`：自定义管理员用户名（默认：minioadmin）
     - `MINIO_ROOT_PASSWORD`：自定义管理员密码（默认：minioadmin）
   - 包含通过 Docker 卷实现的持久化存储
   - 自动创建存储桶与应用专用凭据：
     - 存储桶名称：`gitingest-bucket`（可通过 `S3_BUCKET_NAME` 配置）
     - Access Key：`gitingest`（可通过 `S3_ACCESS_KEY` 配置）
     - Secret Key：`gitingest123`（可通过 `S3_SECRET_KEY` 配置）
   - 这些凭据会通过环境变量自动传递给 app-dev 服务：
     - `S3_ENDPOINT`：MinIO 服务器 URL
     - `S3_ACCESS_KEY`：S3 存储桶的 Access Key
     - `S3_SECRET_KEY`：S3 存储桶的 Secret Key
     - `S3_BUCKET_NAME`：S3 存储桶名称
     - `S3_REGION`：S3 存储桶区域（默认：us-east-1）
     - `S3_ALIAS_HOST`：用于访问 S3 资源的公共 URL/CDN（默认："127.0.0.1:9000/gitingest-bucket"）

#### 使用示例

在开发模式下运行应用：

```bash
docker compose --profile dev up
```

在生产模式下运行应用：

```bash
docker compose --profile prod up -d
```

构建并运行应用：

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 参与贡献

### 非技术方式的贡献

- **创建 Issue**：如果你发现了 Bug 或有新功能想法，请在 GitHub 上[创建 Issue](https://github.com/coderamp-labs/gitingest/issues/new)。这有助于我们追踪并排定需求优先级。
- **分享传播**：如果你喜欢 Gitingest，请分享给你的朋友、同事或发到社交媒体上，这将帮助我们壮大社区并让 Gitingest 变得更好。
- **使用 Gitingest**：最好的反馈来自真实使用！如果你遇到任何问题或有改进建议，欢迎在 GitHub 上[创建 Issue](https://github.com/coderamp-labs/gitingest/issues/new) 或在 [Discord](https://discord.com/invite/zerRaGK9EC) 上联系我们。

### 技术方式的贡献

Gitingest 致力于对首次贡献者保持友好，采用简洁的 Python 和 HTML 代码库。如果你在编写代码时需要任何帮助，请在 [Discord](https://discord.com/invite/zerRaGK9EC) 上联系我们。关于如何提交 Pull Request 的详细说明，请参阅 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 🛠️ 技术栈

- [Tailwind CSS](https://tailwindcss.com) - 前端
- [FastAPI](https://github.com/fastapi/fastapi) - 后端框架
- [Jinja2](https://jinja.palletsprojects.com) - HTML 模板
- [tiktoken](https://github.com/openai/tiktoken) - Token 数量估算
- [posthog](https://github.com/PostHog/posthog) - 强大的数据分析
- [Sentry](https://sentry.io) - 错误追踪与性能监控

### 在寻找 JavaScript/FileSystemNode 包吗？

可以看看 NPM 替代方案 📦 Repomix：<https://github.com/yamadashy/repomix>

## 🚀 项目增长

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
