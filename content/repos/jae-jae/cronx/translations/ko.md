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

고급 기능을 갖춘 크로스 플랫폼 경량 작업 스케줄러입니다.

> 🌟 **추천**: [OllaMan](https://ollaman.com/) - 강력한 Ollama AI 모델 관리자.

## 소개

Cronx는 예약된 작업의 관리를 단순화하도록 설계된 크로스 플랫폼 경량 작업 스케줄러입니다. Go로 개발되었으며, 엔터프라이즈급 기능을 갖춘 현대적이고 효율적인 작업 자동화 솔루션을 제공합니다.

### 주요 기능

- **🚀 크로스 플랫폼 지원**: Linux, macOS, Windows 및 Docker 환경에서 원활하게 실행
- **📝 간단한 설정**: 손쉬운 작업 정의 및 관리를 위한 YAML 기반 설정 파일
- **⏰ 유연한 스케줄링**: 표준 cron 표현식, 사전 정의된 스케줄(`@daily`, `@hourly`) 및 간격 기반 스케줄링(`@every 30s`) 지원
- **🔄 스마트 동시성 제어**: 세 가지 동시성 정책 — 다중 인스턴스 허용, 실행 중이면 건너뛰기, 또는 실행 대기열에 추가
- **⚡ 재시도 메커니즘**: 실패한 작업에 대해 재시도 횟수와 지연 시간을 설정할 수 있는 자동 재시도
- **⏱️ 타임아웃 관리**: 작업의 최대 실행 시간을 설정하여 폭주 프로세스 방지
- **📊 실시간 모니터링**: 실시간 상태 모니터링 및 상태 확인을 위한 내장 HTTP API 서버
- **📁 출력 관리**: 작업 출력을 특정 로그 파일로 리디렉션하여 체계적으로 관리
- **🌍 시간대 지원**: 특정 시간대에서 작업이 실행되도록 구성
- **🔧 환경 변수**: 전역 및 작업별 환경 변수 지원
- **🏃 일회성 실행**: 스케줄링 없이 테스트 목적으로 즉시 작업 실행
- **📋 작업 검증**: 배포 전 오류를 잡아내는 내장 설정 검증
- **🐳 Docker 지원**: 손쉬운 배포를 위한 공식 Docker 이미지 및 Docker Compose 지원
- **🔍 버전 관리**: 개발 빌드 지원이 포함된 Git 태그 기반 자동 버전 감지

## 설치

다음 방법 중 하나를 사용하여 Cronx를 설치할 수 있습니다:

### `go install` 사용

Go가 설치되어 있는지 확인한 후 다음 명령을 실행하세요:

```shell
go install github.com/jae-jae/cronx@latest
```

### GitHub Releases에서 다운로드

또는 GitHub의 [릴리스 페이지](https://github.com/jae-jae/cronx/releases)에서 사전 빌드된 바이너리를 다운로드할 수 있습니다. 운영체제에 맞는 버전을 선택하여 바이너리를 다운로드한 뒤 시스템 `PATH`에 추가하세요.

### Docker 사용

GitHub Container Registry의 공식 이미지를 사용하여 Docker로 Cronx를 실행할 수 있습니다:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Docker Compose 사용

더 쉽게 배포하려면 Docker Compose를 사용할 수 있습니다. `docker-compose.yml` 파일을 생성하세요:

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

그런 다음 실행하세요:

```shell
docker-compose up -d
```

컨테이너를 실행한 후 상태 모니터링을 위해 HTTP API에 접근할 수 있습니다:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## 사용 방법

cron 작업 실행:

```shell
cronx
```

설정 파일 경로 지정:

```shell
cronx -c cronx.yaml
```

일반적으로 테스트 목적으로 작업을 한 번만 실행:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

스케줄과 함께 설정된 모든 작업 나열:

```shell
cronx list
```

실행 중이거나 대기 중인 작업의 상태 확인(`cronx` 데몬이 실행 중이어야 함):

```shell
cronx status
```

설정 파일 검증:

```shell
cronx validate
```

버전 정보 표시:

```shell
cronx version
```

### PM2 백그라운드 실행

프로덕션 환경에서는 PM2를 사용하여 Cronx를 백그라운드 서비스로 실행할 수 있습니다:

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

## 설정

설정 파일 `cronx.yaml`은 작업과 스케줄을 정의하는 데 사용됩니다. 기본적으로 Cronx는 현재 디렉터리에서 이 파일을 찾습니다.

### 기본 설정

아래는 기본 설정의 예시입니다:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### 전체 설정

아래는 보다 완전한 설정의 예시입니다:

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

### 설정 안내

다음 표는 `cronx.yaml` 설정 파일에서 사용되는 필드를 설명합니다:

| 필드                                  | 기본값                      | 설명                                          |
| ------------------------------------- | --------------------------- | --------------------------------------------- |
| settings                              |                             | 전역 설정                                     |
| settings.timezone                     | (현재 서버 시간대)          | cron 작업 시간대 설정                         |
| settings.log_path                     |                             | cronx 출력용 선택적 로그 파일 경로            |
| settings.api_port                     | 8665                        | 상태 모니터링용 HTTP API 서버 포트            |
| env                                   |                             | 전역 환경 변수                                |
| tasks                                 |                             | 예약된 작업 목록                              |
| tasks.[taskID]                        |                             | 고유한 작업 ID                                |
| tasks.[taskID].schedule               |                             | cron 표현식                                   |
| tasks.[taskID].dir                    | (현재 작업 디렉터리)        | 명령 실행 디렉터리                            |
| tasks.[taskID].commands               |                             | 명령 목록                                     |
| tasks.[taskID].env                    |                             | 현재 명령용 환경 변수                         |
| tasks.[taskID].output                 |                             | 작업 출력을 파일로 리디렉션                   |
| tasks.[taskID].timeout                |                             | 작업 타임아웃 기간(예: `"1h"`, `"30m"`)       |
| tasks.[taskID].concurrency            | `"allow"`                   | 동시성 정책: `"allow"`, `"skip"`, `"queue"`   |
| tasks.[taskID].on_failure             |                             | 실패 처리 설정                                |
| tasks.[taskID].on_failure.retries     | 0                           | 실패 시 재시도 횟수                           |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                      | 재시도 간 지연 시간                           |

### 동시성 정책

- **allow**: 동일한 작업의 여러 인스턴스가 동시에 실행되도록 허용(기본값)
- **skip**: 작업이 이미 실행 중인 경우 실행 건너뛰기
- **queue**: 현재 실행이 끝날 때까지 새 실행을 대기열에 추가

### 고급 작업 제어

- **타임아웃 지원**: 작업의 최대 실행 시간 설정
- **재시도 메커니즘**: 실패한 작업을 설정 가능한 지연 시간으로 자동 재시도
- **출력 리디렉션**: 작업 출력을 특정 로그 파일로 리디렉션
- **동시성 관리**: 동시 실행 처리 방식 제어

## 상태 모니터링

cronx는 데몬과 함께 자동으로 시작되는 HTTP API 서버를 통해 실시간 상태 모니터링을 제공합니다.

### 설정

설정 파일에 API 포트를 추가하세요:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### 사용 방법

1. **`cronx` 데몬 시작** (API 서버도 함께 시작됩니다):
   ```shell
   cronx -c cronx.yaml
   ```

2. **다른 터미널에서 상태 확인**:
   ```shell
   cronx status -c cronx.yaml
   ```

### API 엔드포인트

HTTP API는 다음 엔드포인트를 제공합니다:

- `GET /status` - 상세한 작업 상태 정보 조회
- `GET /health` - 헬스 체크 엔드포인트

API 사용 예:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### 상태 정보

`status` 명령은 다음을 표시합니다:
- **실행 중인 작업**: 인스턴스 ID, 시작 시간 및 지속 시간이 포함된 현재 실행 중인 작업
- **대기 중인 작업**: 대기 시간이 포함된 대기열의 작업(`concurrency: "queue"` 사용 시)
- **실시간 업데이트**: 실행 중인 `cronx` 데몬의 실시간 데이터

## Cron 표현식

자세한 문서는 [robfig/cron 문서](https://pkg.go.dev/github.com/robfig/cron)를 참조하세요.

cron 표현식은 공백으로 구분된 6개의 필드로 구성됩니다:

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

### 사전 정의된 스케줄

cron 표현식 대신 사전 정의된 스케줄을 사용할 수 있습니다:

| 항목                   | 설명                                      | 동일한 표현식   |
| ---------------------- | ----------------------------------------- | --------------- |
| @yearly (또는 @annually) | 매년 1회 실행, 자정, 1월 1일            | 0 0 0 1 1 \*    |
| @monthly               | 매월 1회 실행, 자정, 매월 1일             | 0 0 0 1 \* \*   |
| @weekly                | 매주 1회 실행, 토/일요일 자정             | 0 0 0 \* \* 0   |
| @daily (또는 @midnight) | 매일 1회 실행, 자정                      | 0 0 0 \* \* \*  |
| @hourly                | 매시간 1회 실행, 매시 정각                | 0 0 \* \* \* \* |

### 간격

고정 간격으로 작업이 실행되도록 스케줄링할 수도 있습니다:

```shell
@every <duration>
```

여기서 "duration"은 `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration)에서 허용하는 문자열입니다.

예를 들어 `@every 1h30m10s`는 1시간 30분 10초마다 실행되도록 작업을 예약합니다.

참고: 이 간격에는 작업 실행 시간이 포함되지 않습니다. 작업 실행에 3분이 걸리고 5분마다 실행되도록 예약된 경우 실행 사이에 2분의 유휴 시간이 발생합니다.

## 소스에서 빌드

### 사전 요구사항

- Go 1.24 이상
- Make (선택 사항)

### 빌드 명령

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

## 관련 프로젝트

- [robfig/cron](https://github.com/robfig/cron)
