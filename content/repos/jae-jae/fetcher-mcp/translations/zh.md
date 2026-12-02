<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

基于 Playwright 无头浏览器抓取网页内容的 MCP 服务器。

> 🌟 **推荐**：[OllaMan](https://ollaman.com/) - 强大的 Ollama AI 模型管理器。

## 赞助商

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) 提供合规的住宅、移动、ISP 和数据中心代理，以及网页抓取与 AI 自动化工具。

使用优惠码 `JAEJAE`：住宅代理立享 10% 折扣。[立即获取代理 →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## 优势

- **支持 JavaScript**：与传统网页爬虫不同，Fetcher MCP 使用 Playwright 执行 JavaScript，能够处理动态网页内容和现代 Web 应用。

- **智能内容提取**：内置 Readability 算法，自动提取网页正文内容，去除广告、导航和其他非核心元素。

- **灵活的输出格式**：同时支持 HTML 和 Markdown 输出格式，便于与各类下游应用集成。

- **并行处理**：`fetch_urls` 工具支持并发抓取多个 URL，大幅提升批量操作效率。

- **资源优化**：自动拦截不必要的资源（图片、样式表、字体、媒体文件），降低带宽消耗并提升性能。

- **健壮的错误处理**：完善的错误处理与日志记录，即使面对异常网页也能确保稳定运行。

- **可配置参数**：可精细控制超时时间、内容提取和输出格式，满足不同使用场景。

## 快速开始

使用 npx 直接运行：

```bash
npx -y fetcher-mcp
```

首次使用配置 —— 在终端运行以下命令安装所需浏览器：

```bash
npx playwright install chromium
```

### HTTP 与 SSE 传输

使用 `--transport=http` 参数可同时启动 Streamable HTTP 端点和 SSE 端点服务：

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

启动后，服务器将提供以下端点：

- `/mcp` - Streamable HTTP 端点（现代 MCP 协议）
- `/sse` - SSE 端点（旧版 MCP 协议）
- `/openapi.json` - REST 工具 API 的 OpenAPI 3.1 规范（仅限 HTTP 模式）
- `POST /tools/{name}` - 各工具对应的 REST 端点（`fetch_url`、`fetch_urls`、`browser_install`）

客户端可根据自身需求选择连接方式。Stdio 模式不提供 HTTP、SSE 或 REST 路由。

> **无身份认证。** `/openapi.json` 和 `POST /tools/{name}` 不会对调用方进行身份认证，其中包括会在宿主机安装浏览器的 `browser_install`。请仅在 localhost 或受信任的内部网络中使用这些端点。切勿将其暴露在不受信任的网络中（例如绑定 `--host=0.0.0.0` 且端口可从该网络外部访问）。

### 调试模式

使用 `--debug` 选项运行以显示浏览器窗口进行调试：

```bash
npx -y fetcher-mcp --debug
```

## MCP 配置

在 Claude Desktop 中配置此 MCP 服务器：

macOS：`~/Library/Application Support/Claude/claude_desktop_config.json`

Windows：`%APPDATA%/Claude/claude_desktop_config.json`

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
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### 使用 Docker Compose 部署

创建 `docker-compose.yml` 文件：

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

然后运行：

```bash
docker-compose up -d
```

## 功能特性

- `fetch_url` - 从指定 URL 获取网页内容

  - 使用 Playwright 无头浏览器解析 JavaScript
  - 支持智能提取正文内容并转换为 Markdown
  - 支持以下参数：
    - `url`：要抓取的网页 URL（必填参数）
    - `timeout`：页面加载超时时间（毫秒），默认为 30000（30 秒）
    - `waitUntil`：指定何时视为导航完成，可选值：'load'、'domcontentloaded'、'networkidle'、'commit'，默认为 'load'
    - `extractContent`：是否智能提取正文内容，默认为 true
    - `maxLength`：返回内容的最大长度（字符数），默认不限制
    - `returnHtml`：是否返回 HTML 内容而非 Markdown，默认为 false
    - `returnText`：是否返回纯文本（页面 body 的 `innerText`）而非 Markdown。会跳过 Readability 提取和 Markdown 转换。默认为 false。省略时返回与之前相同的 Markdown 输出
    - `waitForNavigation`：在初始页面加载后是否等待额外的页面跳转（适用于存在反爬验证的网站），默认为 false
    - `navigationTimeout`：等待额外跳转的最长时间（毫秒），默认为 10000（10 秒）
    - `disableMedia`：是否禁用媒体资源（图片、样式表、字体、媒体），默认为 true
    - `debug`：是否启用调试模式（显示浏览器窗口），若指定则会覆盖命令行 --debug 标志

- `fetch_urls` - 并行批量获取多个 URL 的网页内容
  - 使用多标签页并行抓取以提高性能
  - 返回合并结果，并在各个网页之间清晰分隔
  - 支持以下参数：
    - `urls`：要抓取的 URL 数组（必填参数）
    - 其他参数与 `fetch_url` 相同

- `browser_install` - 自动安装 Playwright Chromium 浏览器二进制文件

  - 在不可用时安装所需的 Chromium 浏览器二进制文件
  - 发生浏览器安装错误时自动建议调用
  - 支持以下参数：
    - `withDeps`：是否安装 Chromium 浏览器所需的系统依赖，默认为 false
    - `force`：即使 Chromium 已安装也强制重新安装，默认为 false

## 使用技巧

### 处理特殊网站场景

#### 应对反爬虫机制

- **等待完全加载**：对于使用验证码、重定向或其他验证机制的网站，请在提示词中加入：

  ```
  Please wait for the page to fully load
  ```

  这将使用 `waitForNavigation: true` 参数。

- **增加超时时间**：对于加载较慢的网站：
  ```
  Please set the page loading timeout to 60 seconds
  ```
  这将相应调整 `timeout` 和 `navigationTimeout` 参数。

#### 内容提取调整

- **保留原始 HTML 结构**：当内容提取可能失败时：

  ```
  Please preserve the original HTML content
  ```

  会设置 `extractContent: false` 和 `returnHtml: true`。

- **抓取完整页面内容**：当提取出的内容过于精简时：

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  会设置 `extractContent: false`。

- **以 HTML 格式返回内容**：当需要 HTML 格式而非默认 Markdown 时：
  ```
  Please return the content in HTML format
  ```
  会设置 `returnHtml: true`。

- **仅返回可见文本**：当不需要 Markdown 标记时：
  ```
  Please return only the visible text
  ```
  会设置 `returnText: true`。

### 请求目标限制

`fetch_url` 和 `fetch_urls` 仅接受 `http:` 和 `https:` URL。默认拦截回环地址、私有地址、链路本地地址和云元数据目标，包括数字 IP 写法（十进制、十六进制、八进制及简写形式）以及 `localhost`、`metadata.google.internal` 等主机名。设置 `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` 可允许这些目标（包括被拦截的主机名）。

不在拦截列表中的主机名在浏览器发起抓取前不会进行 DNS 解析，重定向也不会再次检查。解析为私有地址的域名或重定向到内部地址的请求仍可能访问到该地址。

### 调试与身份认证

#### 启用调试模式

- **动态启用调试**：在特定抓取操作期间显示浏览器窗口：
  ```
  Please enable debug mode for this fetch operation
  ```
  即使启动服务器时未加 `--debug` 标志，这也会设置 `debug: true`。

#### 使用自定义 Cookie 进行认证

- **手动登录**：使用你自己的凭据登录：

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  会设置 `debug: true` 或使用 `--debug` 标志，保持浏览器窗口打开以便手动登录。

- **与调试浏览器交互**：启用调试模式后：

  1. 浏览器窗口保持打开状态
  2. 你可以使用自己的凭据在网站上手动登录
  3. 登录完成后，将使用已认证的会话抓取内容

- **为特定请求启用调试**：即使服务器已在运行，也可以为单个请求启用调试模式：
  ```
  Please enable debug mode for this authentication step
  ```
  仅为该特定请求设置 `debug: true`，打开浏览器窗口供手动登录。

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

你也可以启用可见浏览器模式进行调试：

```bash
node build/index.js --debug
```

## 相关项目

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp)：一个强大的 Google 搜索 MCP 服务器，支持同时使用多个关键词进行并行搜索。非常适合批量搜索和数据采集。

## 许可证

基于 [MIT License](https://choosealicense.com/licenses/mit/) 许可

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
