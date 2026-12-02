[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

一款具备高级特性的跨平台轻量级任务调度器。

> 🌟 **推荐**：[OllaMan](https://ollaman.com/) - 强大的 Ollama AI 模型管理器。

## 简介

Cronx 是一款跨平台、轻量级的任务调度器，旨在简化定时任务的管理。它使用 Go 语言构建，提供具备企业级特性的现代化高效任务自动化方案。

### 核心特性

- **🚀 跨平台支持**：在 Linux、macOS、Windows 和 Docker 环境中无缝运行
- **📝 配置简单**：基于 YAML 的配置文件，轻松定义与管理任务
- **⏰ 灵活调度**：支持标准 cron 表达式、预定义调度（`@daily`、`@hourly`）以及基于间隔的调度（`@every 30s`）
- **🔄 智能并发控制**：提供三种并发策略——允许多个实例、正在运行时跳过，或将执行任务排队
- **⚡ 重试机制**：支持任务失败自动重试，可配置重试次数与重试延迟
- **⏱️ 超时管理**：为任务设置最大执行时间，防止进程失控
- **📊 实时监控**：内置 HTTP API 服务器，用于实时状态监控与健康检查
- **📁 输出管理**：将任务输出重定向到指定日志文件，便于统一整理
- **🌍 时区支持**：可配置任务在指定时区中运行
- **🔧 环境变量**：支持全局及单任务级别的环境变量配置
- **🏃 单次执行**：无需调度即可立即运行任务，方便测试验证
- **📋 任务校验**：内置配置校验功能，在部署前提前发现错误
- **🐳 Docker 就绪**：提供官方 Docker 镜像并支持 Docker Compose，便于快速部署
- **🔍 版本管理**：自动从 Git 标签识别版本，并支持开发构建版本

## 安装

你可以通过以下任一方式安装 Cronx：

### 使用 `go install`

确保已安装 Go，然后运行以下命令：

```shell
go install github.com/jae-jae/cronx@latest
```

### 从 GitHub Releases 下载

你也可以从 GitHub 的[发布页面](https://github.com/jae-jae/cronx/releases)下载预编译二进制文件。选择适合你操作系统的版本，下载二进制文件并将其添加到系统的 `PATH` 中。

### 使用 Docker

你可以使用 GitHub Container Registry 上的官方镜像通过 Docker 运行 Cronx：

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### 使用 Docker Compose

为了更方便地部署，可以使用 Docker Compose。创建一个 `docker-compose.yml` 文件：

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

然后运行：

```shell
docker-compose up -d
```

容器启动后，你可以访问 HTTP API 进行状态监控：

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## 使用方法

运行定时任务：

```shell
cronx
```

指定配置文件路径：

```shell
cronx -c cronx.yaml
```

单次运行任务，通常用于测试：

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

列出所有已配置的任务及其调度计划：

```shell
cronx list
```

查看正在运行与排队中的任务状态（需要 `cronx` 守护进程正在运行）：

```shell
cronx status
```

校验配置文件：

```shell
cronx validate
```

显示版本信息：

```shell
cronx version
```

### 使用 PM2 后台运行

在生产环境中，你可以使用 PM2 将 Cronx 作为后台服务运行：

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## 配置说明

配置文件 `cronx.yaml` 用于定义任务及其调度计划。默认情况下，Cronx 会在当前目录中查找该文件。

### 基础配置

以下是一个基础配置示例：

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### 完整配置

以下是一个更完整的配置示例：

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### 配置字段说明

下表说明了 `cronx.yaml` 配置文件中使用的各个字段：

| 字段                                  | 默认值              | 说明                                    |
| ------------------------------------- | ------------------- | --------------------------------------- |
| settings                              |                     | 全局设置                                |
| settings.timezone                     | （当前服务器时区）  | 设置定时任务时区                        |
| settings.log_path                     |                     | 可选的 cronx 输出日志文件路径           |
| settings.api_port                     | 8665                | 用于状态监控的 HTTP API 服务器端口      |
| env                                   |                     | 全局环境变量                            |
| tasks                                 |                     | 定时任务列表                            |
| tasks.[taskID]                        |                     | 唯一任务 ID                             |
| tasks.[taskID].schedule               |                     | Cron 表达式                             |
| tasks.[taskID].dir                    | （当前工作目录）    | 命令执行目录                            |
| tasks.[taskID].commands               |                     | 命令列表                                |
| tasks.[taskID].env                    |                     | 当前命令的环境变量                      |
| tasks.[taskID].output                 |                     | 将任务输出重定向到文件                  |
| tasks.[taskID].timeout                |                     | 任务超时时长（例如 `"1h"`、`"30m"`）    |
| tasks.[taskID].concurrency            | `"allow"`           | 并发策略：`"allow"`、`"skip"`、`"queue"` |
| tasks.[taskID].on_failure             |                     | 失败处理配置                            |
| tasks.[taskID].on_failure.retries     | 0                   | 失败时的重试次数                        |
| tasks.[taskID].on_failure.retry_delay | `"1s"`              | 重试间隔延迟                            |

### 并发策略

- **allow**：允许同一任务的多个实例并发运行（默认）
- **skip**：若任务已在运行，则跳过本次执行
- **queue**：将新执行放入队列，直到当前执行完成

### 高级任务控制

- **超时支持**：设置任务的最大执行时间
- **重试机制**：按可配置延迟自动重试失败任务
- **输出重定向**：将任务输出重定向至指定日志文件
- **并发管理**：控制并发执行的处理方式

## 状态监控

cronx 通过随守护进程自动启动的 HTTP API 服务器提供实时状态监控。

### 配置

在配置文件中添加 API 端口：

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### 使用方法

1. **启动 `cronx` 守护进程**（这也会同时启动 API 服务器）：
   ```shell
   cronx -c cronx.yaml
   ```

2. **从另一个终端查看状态**：
   ```shell
   cronx status -c cronx.yaml
   ```

### API 接口

HTTP API 提供以下接口：

- `GET /status` - 获取详细的任务状态信息
- `GET /health` - 健康检查接口

API 使用示例：
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### 状态信息

`status` 命令会显示：
- **运行中任务（Running Tasks）**：当前正在执行的任务及其实例 ID、开始时间和运行时长
- **排队中任务（Queued Tasks）**：在队列中等待的任务及其等待时间（使用 `concurrency: "queue"` 时）
- **实时更新（Real-time Updates）**：来自正在运行的 `cronx` 守护进程的实时数据

## Cron 表达式

详细文档请参阅 [robfig/cron 文档](https://pkg.go.dev/github.com/robfig/cron)。

一个 cron 表达式由六个以空格分隔的字段组成：

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### 预定义调度

你可以使用预定义调度代替 cron 表达式：

| 写法                     | 说明                         | 等价于          |
| ------------------------ | ---------------------------- | --------------- |
| @yearly（或 @annually）  | 每年运行一次，1 月 1 日零点  | 0 0 0 1 1 \*    |
| @monthly                 | 每月运行一次，每月 1 日零点  | 0 0 0 1 \* \*   |
| @weekly                  | 每周运行一次，周六/周日零点  | 0 0 0 \* \* 0   |
| @daily（或 @midnight）   | 每天运行一次，零点           | 0 0 0 \* \* \*  |
| @hourly                  | 每小时运行一次，整点开始     | 0 0 \* \* \* \* |

### 间隔调度

你也可以按固定时间间隔调度任务执行：

```shell
@every <duration>
```

其中 "duration" 是 `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration) 可接受的字符串。

例如，`@every 1h30m10s` 表示每 1 小时 30 分钟 10 秒执行一次任务。

注意：时间间隔不计入任务本身的运行时间。如果某个任务执行耗时 3 分钟，而调度周期为每 5 分钟一次，那么两次执行之间会有 2 分钟的空闲时间。

## 从源码构建

### 前置条件

- Go 1.24 或更高版本
- Make（可选）

### 构建命令

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## 相关项目

- [robfig/cron](https://github.com/robfig/cron)
