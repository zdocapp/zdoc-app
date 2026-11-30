[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

用于集成 SearXNG 元搜索引擎的 Model Context Protocol (MCP) 服务器，支持通过 stdio 和 HTTP 传输协议进行多查询并行搜索。

> 🌟 **推荐**: [OllaMan](https://ollaman.com/) - 强大的 Ollama AI 模型管理器。

## 功能特性

- ✅ **多查询并行搜索**：同时执行多个搜索查询以提升效率
- ✅ **双传输协议支持**：同时兼容 stdio 和 HTTP MCP 传输协议
- ✅ **SearXNG API 集成**：无需浏览器自动化，直接集成 SearXNG REST API
- ✅ **基本认证**：支持带有 Basic Auth 保护的 SearXNG 服务器
- ✅ **Docker 部署**：提供完整的 Docker 和 Docker Compose 容器化方案
- ✅ **环境变量配置**：通过环境变量进行灵活的配置管理

## 快速开始

### NPM 使用方式

#### Stdio 模式（默认）

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### HTTP 模式

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### 环境变量

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## 配置说明

### Claude Desktop 配置

将以下配置添加到您的 Claude Desktop `claude_desktop_config.json` 文件中：

stdio 模式：

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### SearXNG 服务器设置

此 MCP 服务器需要访问一个 SearXNG 实例。您可以：

1. 使用公共 SearXNG 实例（例如 `https://your.searxng.com`）
2. 部署您自己的 SearXNG 服务器
3. 使用带有 Basic Auth 的私有 SearXNG 实例

### 基本认证（Basic Authentication）

如果您的 SearXNG 服务器需要 Basic Auth：

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### 传输协议

#### Stdio 传输

- MCP 客户端集成的默认模式
- 使用标准输入/输出进行通信
- 适用于直接的 MCP 客户端连接

#### HTTP 传输

- 提供 StreamableHTTP JSON-RPC 接口（协议版本 2025-03-26）
- 在 `/health` 提供健康检查端点
- 在 `/mcp` 提供用于客户端通信的 MCP 端点
- 支持带自动清理功能的会话管理
- 完整支持跨域请求的 CORS
- 适用于基于 Web 的集成和现代 MCP 客户端

## 安装

### 从源码安装

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Docker 部署

创建 `docker-compose.yml` 文件：

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

使用以下命令运行：

```bash
docker-compose up -d
```

## MCP 工具用法

服务器提供一个 `search` 工具，接受以下参数：

#### 参数

- **queries**（必填）：要并行执行的搜索查询字符串数组
- **engines**（可选）：要使用的特定搜索引擎（例如 "google"、"bing"、"duckduckgo"）
- **categories**（可选）：用于过滤结果的搜索类别（例如 "general"、"images"、"news"）
- **safesearch**（可选）：安全搜索级别（0=关闭，1=适度，2=严格）
- **language**（可选）：搜索语言代码（例如 "en"、"zh"、"es"）

## 开发

### 前置条件

- Node.js 18 或更高版本
- npm 或 yarn
- TypeScript

### 构建命令

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### 项目结构

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## API 参考

### SearXNG API 集成

本服务器与 SearXNG 搜索 API 集成。有关 SearXNG API 功能的更多信息，请参阅： https://docs.searxng.org/dev/search_api.html

### 错误处理

服务器实现了完善的错误处理机制：

- **网络错误**：自动重试机制（最多 3 次尝试）
- **认证错误**：认证失败时提供清晰的错误消息
- **API 速率限制**：优雅降级与错误报告
- **超时处理**：可配置的请求超时时间（默认：30 秒）

## 监控

### 健康检查

HTTP 模式提供健康检查端点：

```bash
curl http://localhost:3000/health
```

响应示例：

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### 日志记录

服务器提供具有可配置级别的结构化日志记录：

- **ERROR**：严重错误和故障
- **WARN**：警告信息和功能降级
- **INFO**：常规运行信息
- **DEBUG**：详细调试信息（通过 `DEBUG=true` 启用）

## 故障排除

### 常见问题

1. **连接失败**：检查您的 `SEARXNG_URL` 和网络连接
2. **认证错误**：验证 Basic Auth 的 `USERNAME` 和 `PASSWORD`
3. **端口已被占用**：为 HTTP 模式更改 `PORT` 环境变量
4. **搜索超时**：增加超时时间或检查 SearXNG 服务器性能

### 调试模式

启用调试日志以进行详细的故障排除：

```bash
DEBUG=true npx searxng-mul-mcp
```

## 许可证

MIT 许可证 - 详情请参阅 LICENSE 文件。

## 贡献

1. Fork 本仓库
2. 创建特性分支
3. 提交您的修改
4. 如有需要，添加测试
5. 提交 Pull Request

## 支持

如有问题或疑问：

1. 查看故障排除部分
2. 查阅 SearXNG 文档
3. 在 GitHub 上提交 Issue
