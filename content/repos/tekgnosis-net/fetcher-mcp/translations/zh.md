<div align="center">
  <img src="https://raw.githubusercontent.com/tekgnosis-net/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ru)

# Fetcher MCP

基于 Playwright 无头浏览器抓取网页内容及执行多关键词 Google 搜索的 MCP 服务器。

> 本项目在原版 fetcher-mcp 基础上进行了扩展，新增了 Google Search 自动化功能，并针对 Docker 部署做了多项性能与稳定性优化。

## 核心优势

- **JavaScript 支持**：与传统网页爬虫不同，Fetcher MCP 使用 Playwright 执行 JavaScript，能够处理动态网页内容和现代 Web 应用。

- **智能内容提取**：内置 Readability 算法，自动提取网页正文内容，去除广告、导航栏及其他非核心元素。

- **灵活的输出格式**：同时支持 HTML 和 Markdown 输出格式，便于与各类下游应用集成。

- **并行处理**：`fetch_urls` 工具支持并发抓取多个 URL（上限为同时 5 个页面），在吞吐量与内存占用之间取得平衡。

- **Google Search 自动化**：`search` 工具可复用隐身浏览器会话并行分发多关键词 Google 查询，并持久化指纹状态以减少验证码触发。

- **资源优化**：自动屏蔽不必要的资源（图片、样式表、字体、媒体），降低带宽消耗并提升抓取性能。

- **健壮的错误处理**：完善的错误处理与日志记录，即使面对异常网页也能稳定运行。发生导航超时时，仍会提取并返回已加载的部分页面内容。

- **可配置参数**：支持对超时时间、内容提取和输出格式进行精细控制，以适应不同使用场景。

- **防崩溃 Docker 部署**：内置加固的 Chromium 启动参数（`--disable-gpu`、`--no-zygote`、`--disable-software-rasterizer`），并要求配置 `shm_size: '2g'`，防止在重型 JavaScript 页面上发生渲染进程崩溃。

## 快速开始

使用 npx 直接运行：

```bash
npx -y fetcher-mcp
```

首次使用请先在终端运行以下命令安装所需浏览器：

```bash
npx playwright install chromium
```

### HTTP 与 SSE 传输

使用 `--transport=http` 参数可同时启动 Streamable HTTP 端点和 SSE 端点服务：

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

启动后，服务器提供以下端点：

- `/mcp` - Streamable HTTP 端点（现代 MCP 协议）
- `/sse` - SSE 端点（传统 MCP 协议）

客户端可根据自身需求选择连接方式。

### 调试模式

使用 `--debug` 选项运行以显示浏览器窗口进行调试：

```bash
npx -y fetcher-mcp --debug
```

## MCP 配置

在 Claude Desktop 中配置此 MCP 服务器：

macOS 路径：`~/Library/Application Support/Claude/claude_desktop_config.json`

Windows 路径：`%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Docker 部署

### 使用 Docker 运行

```bash
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### 使用 Docker Compose 部署

```yaml
services:
  fetcher-mcp:
    image: ghcr.io/tekgnosis-net/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "8098:3000"
    environment:
      - NODE_ENV=production
    # shm_size is REQUIRED — Docker's default 64 MB /dev/shm is too small for
    # Chromium's inter-process shared memory on heavy JS pages (SPAs, media-rich
    # sites). Without it, page.goto crashes with "Page crashed" immediately.
    shm_size: '2g'
    volumes:
      - ./playwright:/tmp
    # Using host network mode can improve browser access efficiency on Linux
    # network_mode: "host"
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

然后执行：

```bash
docker compose up -d
```

> **重要提示：** `shm_size: '2g'` 配置项为**必需项**。若省略该配置，Chromium 渲染进程在重型 JavaScript 页面上会立即崩溃，并在日志中产生 `page.goto: Page crashed` 错误。对于复杂的 SPA 和富媒体页面，仅靠 `--disable-dev-shm-usage` 参数并不足够。

## 功能工具

- `fetch_url` - 从指定 URL 获取网页内容

  - 使用 Playwright 无头浏览器解析 JavaScript
  - 支持智能提取正文内容并转换为 Markdown
  - 支持以下参数：
    - `url`：要抓取的网页 URL（必填参数）
    - `timeout`：页面加载超时时间（毫秒），默认值为 30000（30 秒）
    - `waitUntil`：指定何时认为导航完成，可选值：'load'、'domcontentloaded'、'networkidle'、'commit'，默认值为 'load'
    - `extractContent`：是否智能提取正文内容，默认值为 true
    - `maxLength`：返回内容的最大长度（字符数），默认不限制
    - `returnHtml`：是否返回 HTML 内容而非 Markdown，默认值为 false
    - `waitForNavigation`：在初始页面加载后是否等待额外导航（适用于带有反爬虫验证的站点），默认值为 false
    - `navigationTimeout`：等待额外导航的最长时间（毫秒），默认值为 10000（10 秒）
    - `disableMedia`：是否禁用媒体资源（图片、样式表、字体、媒体），默认值为 true
    - `debug`：是否启用调试模式（显示浏览器窗口），若指定则会覆盖命令行 `--debug` 标志

- `fetch_urls` - 并行批量获取多个 URL 的网页内容
  - 采用多标签页并行抓取以提升性能
  - 返回合并结果，并在不同网页之间保持清晰分隔
  - 支持以下参数：
    - `urls`：要抓取的 URL 数组（必填参数）
    - 其他参数与 `fetch_url` 相同

- `search` - 在反爬虫保护下执行一个或多个关键词的 Google 搜索
  - 在多关键词查询期间共享单个 Chromium 会话以模拟人类行为
  - 按查询保存指纹和存储状态，以减少验证码与速率限制
  - 支持以下参数：
    - `queries`：要执行的搜索关键词数组（必填参数）
    - `limit`：每次查询返回的最大结果数（默认 10）
    - `timeout`：页面加载超时时间（毫秒，默认 60000）
    - `noSaveState`：设为 true 时禁用指纹/状态文件写入
    - `locale`：用于结果个性化的区域设置提示（默认 `en-US`）
    - `debug`：启用有头 Playwright 模式以手动处理验证码

- `browser_install` - 自动安装 Playwright Chromium 浏览器二进制文件

  - 在缺失时自动安装所需的 Chromium 浏览器二进制文件
  - 发生浏览器安装错误时会自动建议调用
  - 支持以下参数：
    - `withDeps`：是否安装 Chromium 浏览器所需的系统依赖，默认值为 false
    - `force`：即使 Chromium 已安装也强制重新安装，默认值为 false

## 使用技巧

### 处理特殊网站场景

#### 应对反爬虫机制

- **等待页面完全加载**：对于使用验证码、重定向或其他验证机制的网站，请在提示词中加入：

  ```
  Please wait for the page to fully load
  ```

  这将启用 `waitForNavigation: true` 参数。

- **延长超时时间**：对于加载较慢的网站：
  ```
  Please set the page loading timeout to 60 seconds
  ```
  这将相应调整 `timeout` 和 `navigationTimeout` 参数。

#### 内容获取调整

- **保留原始 HTML 结构**：当正文提取可能失败时：

  ```
  Please preserve the original HTML content
  ```

  将设置 `extractContent: false` 和 `returnHtml: true`。

- **获取完整页面内容**：当提取到的内容过于精简时：

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  将设置 `extractContent: false`。

- **以 HTML 格式返回内容**：当需要 HTML 格式而非默认的 Markdown 时：
  ```
  Please return the content in HTML format
  ```
  将设置 `returnHtml: true`。

### 调试与身份认证

#### 启用调试模式

- **动态开启调试**：要在特定抓取操作中显示浏览器窗口：
  ```
  Please enable debug mode for this fetch operation
  ```
  即使服务器启动时未加 `--debug` 参数，也会设置 `debug: true`。

#### 使用自定义 Cookie 进行身份认证

- **手动登录**：要使用你自己的凭据登录：

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  将设置 `debug: true` 或使用 `--debug` 标志，保持浏览器窗口打开以便手动登录。

- **与调试浏览器交互**：启用调试模式后：

  1. 浏览器窗口会保持打开状态
  2. 你可以使用凭据手动登录网站
  3. 登录完成后，将使用已认证的会话抓取内容

- **为特定请求启用调试**：即使服务器已在运行，也可以为单个请求启用调试模式：
  ```
  Please enable debug mode for this authentication step
  ```
  仅对该请求设置 `debug: true`，打开浏览器窗口供手动登录。

## 开发

### 安装依赖

```bash
npm install
```

### 安装 Playwright 浏览器

安装 Playwright 所需的浏览器：

```bash
npm run install-browser
```

### 构建服务器

```bash
npm run build
```

## 调试

使用 MCP Inspector 进行调试：

```bash
npm run inspector
```

你也可以开启可见浏览器模式进行调试：

```bash
node build/index.js --debug
```

## 相关项目

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp)：一个强大的 Google 搜索 MCP 服务器，支持同时使用多个关键词并行搜索，非常适合批量搜索与数据采集。

## 许可证

基于 [MIT License](https://choosealicense.com/licenses/mit/) 开源

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
