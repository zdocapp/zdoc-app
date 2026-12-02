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

A cross-platform lightweight task scheduler with advanced features.

> 🌟 **Recommended**: [OllaMan](https://ollaman.com/) - Powerful Ollama AI Model Manager.

## Introduction

Cronx is a cross-platform, lightweight task scheduler designed to simplify the management of scheduled tasks. Built with Go, it provides a modern and efficient solution for task automation with enterprise-grade features.

### Key Features

- **🚀 Cross-Platform Support**: Runs seamlessly on Linux, macOS, Windows, and Docker environments
- **📝 Simple Configuration**: YAML-based configuration files for easy task definition and management
- **⏰ Flexible Scheduling**: Support for standard cron expressions, predefined schedules (@daily, @hourly), and interval-based scheduling (@every 30s)
- **🔄 Smart Concurrency Control**: Three concurrency policies - allow multiple instances, skip if running, or queue executions
- **⚡ Retry Mechanism**: Automatic retry with configurable attempts and delays for failed tasks
- **⏱️ Timeout Management**: Set maximum execution time for tasks to prevent runaway processes
- **📊 Real-time Monitoring**: Built-in HTTP API server for live status monitoring and health checks
- **📁 Output Management**: Redirect task output to specific log files for better organization
- **🌍 Timezone Support**: Configure tasks to run in specific timezones
- **🔧 Environment Variables**: Global and task-specific environment variable support
- **🏃 One-time Execution**: Run tasks immediately for testing purposes without scheduling
- **📋 Task Validation**: Built-in configuration validation to catch errors before deployment
- **🐳 Docker Ready**: Official Docker images with Docker Compose support for easy deployment
- **🔍 Version Management**: Automatic version detection from Git tags with development build support

## Installation

You can install Cronx using one of the following methods:

### Using `go install`

Ensure you have Golang installed, then run the following command:

```shell
go install github.com/jae-jae/cronx@latest
```

### Downloading from GitHub Releases

Alternatively, you can download the pre-built binary from the [releases page](https://github.com/jae-jae/cronx/releases) on GitHub. Choose the appropriate version for your operating system, download the binary, and add it to your system's PATH.

### Using Docker

You can run Cronx using Docker with the official image from GitHub Container Registry:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Using Docker Compose

For easier deployment, you can use Docker Compose. Create a `docker-compose.yml` file:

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

Then run:

```shell
docker-compose up -d
```

After running the container, you can access the HTTP API for status monitoring:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Usage

Run a cron task:

```shell
cronx
```

Specify the configuration file path:

```shell
cronx -c cronx.yaml
```

Run tasks once, typically for testing purposes:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

List all configured tasks with their schedules:

```shell
cronx list
```

Check the status of running and queued tasks (requires cronx daemon to be running):

```shell
cronx status
```

Validate your configuration file:

```shell
cronx validate
```

Show version information:

```shell
cronx version
```

### PM2 Background Running

For production environments, you can use PM2 to run Cronx as a background service:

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

## Configuration

The configuration file `cronx.yaml` is used to define tasks and their schedules. By default, Cronx looks for this file in the current directory.

### Basic Configuration

Below is an example of a basic configuration:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Complete Configuration

Here is an example of a more complete configuration:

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

### Configuration Instructions

The following table describes the fields used in the `cronx.yaml` configuration file:

| Field                                 | Default                     | Description                                   |
| ------------------------------------- | --------------------------- | --------------------------------------------- |
| settings                              |                             | Global settings                               |
| settings.timezone                     | (current server time zone)  | Set the cron job time zone                    |
| settings.log_path                     |                             | Optional log file path for cronx output       |
| settings.api_port                     | 8665                        | HTTP API server port for status monitoring    |
| env                                   |                             | Global environment variables                  |
| tasks                                 |                             | Scheduled task list                           |
| tasks.[taskID]                        |                             | Unique task ID                                |
| tasks.[taskID].schedule               |                             | Cron expression                               |
| tasks.[taskID].dir                    | (current working directory) | Directory for command execution               |
| tasks.[taskID].commands               |                             | List of commands                              |
| tasks.[taskID].env                    |                             | Environment variables for the current command |
| tasks.[taskID].output                 |                             | Redirect task output to a file                |
| tasks.[taskID].timeout                |                             | Task timeout duration (e.g., "1h", "30m")     |
| tasks.[taskID].concurrency            | "allow"                     | Concurrency policy: "allow", "skip", "queue"  |
| tasks.[taskID].on_failure             |                             | Failure handling configuration                |
| tasks.[taskID].on_failure.retries     | 0                           | Number of retry attempts on failure           |
| tasks.[taskID].on_failure.retry_delay | "1s"                        | Delay between retry attempts                  |

### Concurrency Policies

- **allow**: Allow multiple instances of the same task to run concurrently (default)
- **skip**: Skip execution if the task is already running
- **queue**: Queue the new execution until the current one finishes

### Advanced Task Control

- **Timeout Support**: Set maximum execution time for tasks
- **Retry Mechanism**: Automatically retry failed tasks with configurable delays
- **Output Redirection**: Redirect task output to specific log files
- **Concurrency Management**: Control how concurrent executions are handled

## Status Monitoring

cronx provides real-time status monitoring through an HTTP API server that starts automatically with the daemon.

### Configuration

Add the API port to your configuration file:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Usage

1. **Start the cronx daemon** (this also starts the API server):
   ```shell
   cronx -c cronx.yaml
   ```

2. **Check status from another terminal**:
   ```shell
   cronx status -c cronx.yaml
   ```

### API Endpoints

The HTTP API provides the following endpoints:

- `GET /status` - Get detailed task status information
- `GET /health` - Health check endpoint

Example API usage:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Status Information

The status command shows:
- **Running Tasks**: Currently executing tasks with instance IDs, start times, and durations
- **Queued Tasks**: Tasks waiting in queue with wait times (when using `concurrency: "queue"`)
- **Real-time Updates**: Live data from the running cronx daemon

## Cron Expressions

For detailed documentation, refer to the [robfig/cron documentation](https://pkg.go.dev/github.com/robfig/cron) .

A cron expression consists of six space-separated fields:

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

### Predefined Schedules

You can use predefined schedules instead of a cron expression:

| Entry                  | Description                                | Equivalent To   |
| ---------------------- | ------------------------------------------ | --------------- |
| @yearly (or @annually) | Run once a year, midnight, Jan. 1st        | 0 0 0 1 1 \*    |
| @monthly               | Run once a month, midnight, first of month | 0 0 0 1 \* \*   |
| @weekly                | Run once a week, midnight between Sat/Sun  | 0 0 0 \* \* 0   |
| @daily (or @midnight)  | Run once a day, midnight                   | 0 0 0 \* \* \*  |
| @hourly                | Run once an hour, beginning of hour        | 0 0 \* \* \* \* |

### Intervals

You can also schedule jobs to execute at fixed intervals:

```shell
@every <duration>
```

where "duration" is a string accepted by `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration).

For example, `@every 1h30m10s` schedules a job to run every 1 hour, 30 minutes, and 10 seconds.

Note: The interval does not account for the job runtime. If a job takes 3 minutes to run and is scheduled to run every 5 minutes, there will be 2 minutes of idle time between runs.

## Building from Source

### Prerequisites

- Go 1.24 or later
- Make (optional)

### Build Commands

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

## Related Projects

- [robfig/cron](https://github.com/robfig/cron)
