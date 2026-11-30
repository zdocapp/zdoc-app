[中文](https://zdoc.app/zh/jae-jae/traefik-route-manager) | 
[Deutsch](https://zdoc.app/de/jae-jae/traefik-route-manager) | 
[English](https://zdoc.app/en/jae-jae/traefik-route-manager) | 
[Español](https://zdoc.app/es/jae-jae/traefik-route-manager) | 
[français](https://zdoc.app/fr/jae-jae/traefik-route-manager) | 
[日本語](https://zdoc.app/ja/jae-jae/traefik-route-manager) | 
[한국어](https://zdoc.app/ko/jae-jae/traefik-route-manager) | 
[Português](https://zdoc.app/pt/jae-jae/traefik-route-manager) | 
[Русский](https://zdoc.app/ru/jae-jae/traefik-route-manager)


# Traefik Route Manager

一个轻量级、无需数据库的 Web 界面，用于管理 Traefik File Provider 路由。可以将其视为适用于 Traefik 的极简版 Nginx Proxy Manager。

> 🌟 **推荐**: [OllaMan](https://ollaman.com/) - 强大的 Ollama AI 模型管理器。

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## 开发背景

Traefik 的 File Provider 功能强大，但手动编辑 YAML 文件十分繁琐。像 Nginx Proxy Manager 这样的现有方案虽然优秀，但需要依赖数据库且专为 Nginx 设计。

**Traefik Route Manager** 填补了这一空白：
- **零依赖** - 无需数据库、无需 Redis、无需外部服务
- **基于文件** - 每条路由对应一个独立的 YAML 文件，人类可读且易于版本控制
- **Traefik 原生** - 输出标准的 Traefik 动态配置

## 功能特性

- 🗂️ **一域名一文件** - 路由以 `trm-{domain}.yml` 形式存储在您的配置目录中
- 🔐 **HTTPS 与重定向** - 支持为每条路由切换 HTTPS 及 HTTP→HTTPS 重定向
- 🤖 **AI 智能体就绪** - 内置 Skill，支持 AI 助手通过自然语言管理路由
- 🪶 **单二进制文件** - Go 后端 + 内嵌 React 前端，镜像体积约 15MB
- 🔑 **Token 认证** - 简单的共享 Token 身份验证
- 📱 **移动端友好** - 响应式 UI，在手机上也能流畅使用

## AI 智能体集成

让 AI 助手通过自然语言命令管理您的路由，例如 "Add a route for my Plex server"。

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

完整 API 文档请参阅 [SKILL.md](SKILL.md)。

## 快速开始

### Docker

```bash
docker run -d \
  --name traefik-route-manager \
  -p 8892:8892 \
  -v /path/to/traefik/dynamic:/data \
  -e AUTH_TOKEN=your-secret-token \
  -e CONFIG_DIR=/data \
  ghcr.io/jae-jae/traefik-route-manager:main
```

### Docker Compose

```yaml
services:
  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    ports:
      - "8892:8892"
    volumes:
      - ./data:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

### 配合 Traefik 使用

配置 Traefik 监听同一个目录：

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

在两个容器中挂载同一个卷：

```yaml
services:
  traefik:
    image: traefik
    volumes:
      - ./dynamic:/etc/traefik/dynamic

  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    volumes:
      - ./dynamic:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

## 配置项

| 变量 | 必填 | 默认值 | 说明 |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | 是 | - | 用于登录和 API 认证的 Token |
| `CONFIG_DIR` | 是 | - | 存储路由 YAML 文件的目录 |
| `ADDR` | 否 | `:8892` | 服务监听地址 |

## 生成的 YAML

每条路由会生成一个类似 `trm-plex.example.com.yml` 的文件：

```yaml
http:
  routers:
    plex-example-com:
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - websecure
      tls: {}
    plex-example-com-redirect:  # If redirectHttps is enabled
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - web
      middlewares:
        - plex-example-com-redirect-https
  services:
    plex-example-com-service:
      loadBalancer:
        servers:
          - url: http://192.168.1.100:32400
  middlewares:  # Only if redirectHttps is enabled
    plex-example-com-redirect-https:
      redirectScheme:
        scheme: https
        permanent: true
```

## 本地开发

```bash
# Backend
export AUTH_TOKEN=dev-token
export CONFIG_DIR=$(pwd)/data
go run .

# Frontend (in another terminal)
cd web
bun install
bun run dev
```

## 技术栈

- **后端**：Go、Gin 兼容 API
- **前端**：React 18、TypeScript、Vite、Tailwind CSS
- **部署**：Docker 多阶段构建

## 许可证

MIT
