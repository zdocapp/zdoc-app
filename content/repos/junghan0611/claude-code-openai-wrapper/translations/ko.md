# Claude Code OpenAI API Wrapper

모든 OpenAI 클라이언트 라이브러리에서 Claude Code를 사용할 수 있게 해주는 OpenAI API 호환 래퍼입니다. **이제 공식 Claude Agent SDK v0.1.36을 기반으로** 향상된 인증과 기능을 제공합니다.

---

## ko 브랜치: Doom Emacs + gptel 연동

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **이 섹션은 `ko` 브랜치 포크 전용입니다. 업스트림 기능은 아래를 참조하세요.**

이 포크는 OpenAI 호환 API를 통해 Claude Code의 정액 구독을 사용하려는 **Doom Emacs + gptel** 사용자에게 최적화되어 있습니다.

### 빠른 시작 (gptel 사용자)

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### gptel 설정 (Emacs)

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### 성능 최적화 (ko 브랜치 전용)

두 개의 환경 변수를 통해 **약 57% 더 빠른 응답**을 제공합니다 (10초 → 4.3초):

| 변수 | 기본값 | 효과 |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | MCP/플러그인 비활성화 (-31%) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | 핵심 도구 8개만 사용 (-39%) |

**유지되는 핵심 도구:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### ko 브랜치 기능

- `flake.nix`를 통한 **NixOS 지원**
- **성능 최적화** (Independent Mode, Minimal Tools)
- 모드 표시가 포함된 **깔끔한 시작 배너**
- 개발용 **bd (beads) 이슈 트래킹**

### 관련 파일

- gptel 설정: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Docker 러너: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- 아키텍처: `docs/ARCHITECTURE_ANALYSIS.md`
- 변경 로그: `CHANGELOG.md`

---

## 버전

**현재 버전:** 2.2.0
- **대화형 랜딩 페이지:** 루트 URL에서 실시간 엔드포인트 테스트를 지원하는 API 탐색기
- **Anthropic Messages API:** OpenAI 형식과 함께 제공되는 네이티브 `/v1/messages` 엔드포인트
- **명시적 인증 선택:** 인증 제어를 위한 새로운 `CLAUDE_AUTH_METHOD` 환경 변수
- **도구 실행 수정:** 이제 `enable_tools: true`가 Claude Code 도구를 올바르게 활성화합니다

**v1.x에서 업그레이드하시나요?**
1. 최신 코드 받기: `git pull origin main`
2. 종속성 업데이트: `poetry install`
3. 서버 재시작 — 끝입니다!

**마이그레이션 리소스:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - 상세 v2.0.0 마이그레이션 상태
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - 종합 마이그레이션 전략 및 기술 세부 정보

## 상태

🎉 **프로덕션 준비 완료** - 모든 핵심 기능이 작동하며 테스트되었습니다:
- ✅ **공식 Claude Agent SDK v0.1.36** 기반 채팅 완료 엔드포인트
- ✅ 네이티브 호환성을 위한 **Anthropic Messages API** (`/v1/messages`)
- ✅ 스트리밍 및 비스트리밍 응답
- ✅ 완전한 OpenAI SDK 호환성
- ✅ API 탐색기가 포함된 **대화형 랜딩 페이지**
- ✅ **다중 공급자 인증** (API 키, Bedrock, Vertex AI, CLI 인증)
- ✅ SDK 옵션을 통한 **시스템 프롬프트 지원**
- ✅ 유효성 검사가 포함된 모델 선택 지원
- ✅ **기본적으로 빠름** - OpenAI 호환성을 위해 도구 비활성화 (5~10배 더 빠름)
- ✅ 명시적으로 활성화 시 선택적 도구 사용 (Read, Write, Bash 등)
- ✅ SDK에서 제공하는 **실시간 비용 및 토큰 추적**
- ✅ 요청 간 대화 기록을 유지하는 **세션 연속성**
- ✅ 전체 세션 제어를 위한 **세션 관리 엔드포인트**
- ✅ 상태, 인증 상태 및 모델 엔드포인트
- ✅ 자동 리로드가 포함된 **개발 모드**

## 기능

### 🔥 **핵심 API 호환성**
- OpenAI 호환 `/v1/chat/completions` 엔드포인트
- Anthropic 호환 `/v1/messages` 엔드포인트
- 스트리밍 및 비스트리밍 응답 모두 지원
- OpenAI Python SDK 및 모든 OpenAI 클라이언트 라이브러리와 호환
- 자동 모델 유효성 검사 및 선택

### 🛠 **Claude Agent SDK 통합**
- **공식 Claude Agent SDK** 통합 (v0.1.18) 🆕
- **실시간 비용 추적** - SDK 메타데이터의 실제 비용
- **정확한 토큰 계산** - SDK의 입력/출력 토큰
- **세션 관리** - 적절한 세션 ID 및 연속성
- **향상된 오류 처리** 및 상세한 인증 진단
- **최신 SDK 기능** - 최신 기능 및 개선 사항

### 🔐 **다중 공급자 인증**
- 인증 방식 **자동 감지**
- **Claude CLI 인증** - 기존 `claude auth` 설정과 함께 작동
- **직접 API 키** - `ANTHROPIC_API_KEY` 환경 변수
- **AWS Bedrock** - AWS 자격 증명을 사용한 엔터프라이즈 인증
- **Google Vertex AI** - GCP 인증 지원

### ⚡ **고급 기능**
- SDK 옵션을 통한 **시스템 프롬프트 지원**
- **선택적 도구 사용** - 필요할 때 Claude Code 도구 (Read, Write, Bash 등) 활성화
- **빠른 기본 모드** - OpenAI API 호환성을 위해 기본적으로 도구 비활성화
- 자동 리로드가 포함된 **개발 모드** (`uvicorn --reload`)
- **대화형 API 키 보호** - 자동 생성 토큰을 사용한 선택적 보안
- **포괄적인 로깅** 및 디버깅 기능

### 🌐 **대화형 랜딩 페이지**
- 루트 URL(`http://localhost:8000/`)의 **API 탐색기**
- **실시간 엔드포인트 테스트** - 확장 가능한 아코디언으로 실시간 데이터 가져오기
- **라이트/다크 테마 전환** - localStorage에 기본 설정 저장
- **클립보드에 복사** - 빠른 시작 명령어 원클릭 복사
- **버전 배지** 및 GitHub 링크

## 빠른 시작

2분 이내에 시작하세요:

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **완료되었습니다!** OpenAI 호환 Claude Code API가 `http://localhost:8000` 에서 실행 중입니다

## 사전 요구 사항

1. **Python 3.10+**: 서버 실행에 필요 (Python 3.10, 3.11, 3.12, 3.13 지원)

2. **Poetry**: 종속성 관리용
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **인증**: 한 가지 방법을 선택하세요:
   - **옵션 A**: 환경 변수 설정 (권장)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **옵션 B**: CLI를 통해 인증
     ```bash
     claude auth login
     ```
   - **옵션 C**: AWS Bedrock 또는 Google Vertex AI 사용 (설정 섹션 참조)

> **참고:** Claude Code CLI는 SDK(v0.1.36+)에 번들로 포함되어 있습니다. 별도의 Node.js나 npm 설치가 필요하지 않습니다!

## 설치

1. 저장소 클론:
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Poetry로 종속성 설치:
   ```bash
   poetry install
   ```

   가상 환경이 생성되고 모든 종속성이 설치됩니다.

3. 환경 설정:
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## 설정

`.env` 파일을 편집하세요:

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **작업 디렉터리 설정**

기본적으로 Claude Code는 래퍼의 소스 코드에 접근하지 못하도록 **격리된 임시 디렉터리**에서 실행됩니다. 이를 통해 Claude Code가 의도한 작업 공간에만 접근하도록 보안을 강화합니다.

**설정 옵션:**

1. **기본값 (권장)**: 임시 격리 작업 공간을 자동으로 생성합니다
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **사용자 지정 디렉터리**: 특정 작업 공간 디렉터리를 지정합니다
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **.env 파일을 통한 설정**: `.env` 파일에 추가하세요
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**중요 참고 사항:**
- 임시 디렉터리는 서버가 중지되면 자동으로 정리됩니다
- 이를 통해 Claude Code가 실수로 래퍼 자체 코드를 수정하는 것을 방지합니다
- 크로스 플랫폼 호환 (Windows, macOS, Linux)

### 🔐 **API 보안 설정**

서버는 안전한 원격 액세스를 위해 **대화형 API 키 보호**를 지원합니다:

1. **API 키가 설정되지 않은 경우**: 서버 시작 시 "Enable API key protection? (y/N)"를 묻습니다
   - **No** 선택 (기본값): 인증 없이 서버 실행
   - **Yes** 선택: 안전한 API 키를 생성하고 표시

2. **환경 변수 API 키가 설정된 경우**: 프롬프트 없이 설정된 `API_KEY`를 사용합니다

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**적합한 환경:**
- 🏠 **로컬 개발** - 인증 불필요
- 🌐 **원격 액세스** - 생성된 토큰으로 보안 유지
- 🔒 **VPN/Tailscale** - 원격 엔드포인트에 보안 계층 추가

### 🛡️ **속도 제한 (Rate Limiting)**

내장된 속도 제한이 남용을 방지하고 공정한 사용을 보장합니다:

- **Chat Completions** (`/v1/chat/completions`): 분당 10회 요청
- **디버그 요청** (`/v1/debug/request`): 분당 2회 요청
- **인증 상태** (`/v1/auth/status`): 분당 10회 요청
- **상태 확인** (`/health`): 분당 30회 요청

속도 제한은 고정 윈도우 알고리즘을 사용하여 IP 주소별로 적용됩니다. 제한을 초과하면 API는 구조화된 오류 응답과 함께 HTTP 429를 반환합니다:

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

환경 변수를 통해 속도 제한을 설정하세요:

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## 서버 실행

1. Claude Code가 설치되어 작동하는지 확인합니다:
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. 서버를 시작합니다:

   **개발 모드 (권장 - 변경 시 자동 리로드):**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **프로덕션 모드:**
   ```bash
   poetry run python main.py
   ```

   **프로덕션 모드 포트 옵션:**
   - 기본값: 포트 8000 (또는 `.env`의 `PORT`) 사용
   - 포트가 사용 중인 경우 다음 사용 가능한 포트를 자동으로 찾음
   - 사용자 지정 포트 지정: `poetry run python main.py 9000`
   - 환경 변수로 설정: `PORT=9000 poetry run python main.py`

## Docker

Docker 컨테이너에서 래퍼를 빌드하고 실행합니다.

### 빌드

```bash
docker build -t claude-wrapper:latest .
```

### 실행

**프로덕션:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**사용자 지정 작업 공간 사용:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**개발 (핫 리로드):**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

실행: `docker-compose up -d` | 중지: `docker-compose down`

### 환경 변수

| 변수 | 설명 | 기본값 |
|----------|-------------|---------|
| `PORT` | 서버 포트 | `8000` |
| `MAX_TIMEOUT` | 요청 타임아웃 (초) | `300` |
| `CLAUDE_CWD` | 작업 디렉터리 | temp dir |
| `CLAUDE_AUTH_METHOD` | 인증 방식: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | 직접 API 키 | - |
| `API_KEYS` | 쉼표로 구분된 클라이언트 API 키 | - |

### 관리

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### 테스트

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## 사용 예시

### curl 사용

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### OpenAI Python SDK 사용

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## 지원 모델

2026년 2월까지의 모든 Claude 모델이 지원됩니다:

### Claude 4.6 (최신 - 2026년 2월)
- **`claude-sonnet-4-6`** ⭐ 최고 가성비 - 빠름 + 지능적, 에이전트 검색, 1M 토큰당 $3/$15
- **`claude-opus-4-6`** 🎯 최고 지능 - 200K/1M 컨텍스트, 128K 출력, 적응형 사고

### Claude 4.5 제품군 (2025년 가을)
- **`claude-sonnet-4-5-20250929`** - 강력한 코딩 모델, 빠름
- **`claude-haiku-4-5-20251001`** ⚡ 가장 빠름 - 최저 비용으로 프런티어급 지능 제공

### 레거시 모델
- `claude-opus-4-5-20251101` - Opus 4.5 (2025년 11월)
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - 초기 4.0 제품군

**참고:** `model` 매개변수는 SDK의 모델 선택 기능을 통해 Claude Code로 전달됩니다.

## 세션 연속성 🆕

래퍼는 이제 **세션 연속성**을 지원하여 여러 요청에 걸쳐 대화 컨텍스트를 유지할 수 있습니다. 이는 표준 OpenAI API를 넘어서는 강력한 기능입니다.

### 작동 방식

- **무상태 모드** (기본값): 표준 OpenAI API와 마찬가지로 각 요청이 독립적입니다
- **세션 모드**: `session_id`를 포함하여 요청 간 대화 기록을 유지합니다

### OpenAI SDK에서 세션 사용

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### curl에서 세션 사용

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### 세션 관리

래퍼는 활성 세션을 관리하기 위한 엔드포인트를 제공합니다:

- `GET /v1/sessions` - 모든 활성 세션 나열
- `GET /v1/sessions/{session_id}` - 세션 세부 정보 가져오기
- `DELETE /v1/sessions/{session_id}` - 세션 삭제
- `GET /v1/sessions/stats` - 세션 통계 가져오기

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### 세션 기능

- **자동 만료**: 1시간 동안 활동이 없으면 세션이 만료됩니다
- **스트리밍 지원**: 스트리밍 및 비스트리밍 요청 모두에서 세션 연속성이 작동합니다
- **메모리 유지**: 세션 내에서 전체 대화 기록이 유지됩니다
- **효율적인 저장**: 활성 세션만 메모리에 유지됩니다

### 예시

자세한 Python 예시는 `examples/session_continuity.py`를, curl 예시는 `examples/session_curl_example.sh`를 참조하세요.

## API 엔드포인트

### 핵심 엔드포인트
- `GET /` - API 탐색기가 포함된 대화형 랜딩 페이지
- `POST /v1/chat/completions` - OpenAI 호환 채팅 완료 (`session_id` 지원)
- `POST /v1/messages` - Anthropic 호환 메시지 엔드포인트
- `GET /v1/models` - 사용 가능한 모델 나열
- `GET /v1/auth/status` - 인증 상태 및 설정 확인
- `GET /version` - API 버전 가져오기
- `GET /health` - 상태 확인 엔드포인트

### 세션 관리 엔드포인트 🆕
- `GET /v1/sessions` - 모든 활성 세션 나열
- `GET /v1/sessions/{session_id}` - 상세 세션 정보 가져오기
- `DELETE /v1/sessions/{session_id}` - 특정 세션 삭제
- `GET /v1/sessions/stats` - 세션 관리자 통계 가져오기

## 제한 사항 및 로드맵

### 🚫 **현재 제한 사항**
- **메시지 내 이미지**는 텍스트 자리 표시자로 변환됩니다
- **Function calling** 미지원 (프롬프트에 따라 도구가 자동으로 작동함)
- **OpenAI 매개변수** 미매핑: `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **다중 응답** (`n > 1`) 미지원

### 🛣 **예정된 개선 사항** 
- [ ] **도구 구성** - 허용/비허용 도구 엔드포인트  
- [ ] **OpenAI 매개변수 매핑** - `temperature`, `top_p`, `max_tokens` 지원
- [ ] **향상된 스트리밍** - 더 나은 청크 처리
- [ ] **MCP 통합** - Model Context Protocol 서버 지원

### ✅ **최근 개선 사항 (v2.2.0)**
- **대화형 랜딩 페이지**: 실시간 엔드포인트 테스트를 갖춘 API 탐색기
- **Anthropic Messages API**: 네이티브 `/v1/messages` 엔드포인트
- **명시적 인증 선택**: `CLAUDE_AUTH_METHOD` 환경 변수
- **도구 실행 수정**: 이제 `enable_tools: true`가 올바르게 작동합니다

### ✅ **v2.0.0 - v2.1.0 기능**
- 번들 CLI가 포함된 Claude Agent SDK v0.1.36
- 다중 공급자 인증 (CLI, API 키, Bedrock, Vertex AI)
- 세션 연속성 및 관리
- 실시간 비용 및 토큰 추적
- 시스템 프롬프트 지원

## 문제 해결

1. **Claude CLI를 찾을 수 없음**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **인증 오류**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **타임아웃 오류**:
   - `.env`에서 `MAX_TIMEOUT`을 늘리세요
   - 참고: 복잡한 요청에는 Claude Code가 시간이 걸릴 수 있습니다

## 테스트

### 🧪 **빠른 테스트 스위트**
간단한 스크립트로 모든 엔드포인트를 테스트하세요:
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **기본 테스트 스위트**
종합 테스트 스위트를 실행하세요:
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

테스트 스위트는 API 키 보호가 활성화되어 있는지 자동으로 감지하고 필요한 인증을 제공하는 데 유용한 안내를 제공합니다.

### 🔍 **인증 테스트**
인증 상태 확인:
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **개발 도구**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **예상 결과**
모든 테스트는 다음을 표시해야 합니다:
- **4/4 엔드포인트 테스트 통과**
- **4/4 기본 테스트 통과** 
- **인증 방식 감지됨** (claude_cli, anthropic, bedrock 또는 vertex)
- **실제 비용 추적** (예: 테스트 호출당 $0.001-0.005)
- **SDK 메타데이터의 정확한 토큰 수**

## 약관 준수

이 래퍼는 [Anthropic 서비스 약관](https://www.anthropic.com/legal)을 준수하도록 설계되었습니다.

### 사용자 요구 사항

> **중요:** 이 래퍼를 사용하려면 유효한 개인 Claude 구독 또는 API 액세스 권한이 있어야 합니다.

- **Claude Pro 또는 Max 구독** - CLI 인증용 (`claude auth login`)
- **Anthropic API 키** - [platform.claude.com](https://platform.claude.com)에서 발급 가능
- **AWS Bedrock 또는 Google Vertex AI** - 엔터프라이즈 클라우드 인증용

이 래퍼는 Claude 액세스를 제공하지 않으며, 이미 액세스 권한이 있는 Claude 서비스에 대해 OpenAI 호환 인터페이스를 제공합니다.

### 이 래퍼의 작동 방식

- **공식 Claude Agent SDK 사용** - Anthropic이 개발자에게 제공하는 동일한 SDK
- **각 사용자가 개별적으로 인증** - 자격 증명 공유 또는 풀링 없음
- **형식 변환만 수행** - OpenAI 형식 요청을 Claude SDK 호출로 변환
- **재판매 없음** - 사용자는 자신의 구독/API 키를 통해 Claude에 액세스

### 개인용 vs 상업용 사용

| 사용 사례 | 권장 인증 | 참고 사항 |
|----------|---------------------------|-------|
| 개인 프로젝트 | CLI 인증 (Pro/Max) 또는 API 키 | 적당한 규모에서 허용됨 |
| 비즈니스/상업용 | API 키, Bedrock 또는 Vertex AI | [platform.claude.com](https://platform.claude.com) 사용 |
| 대규모 애플리케이션 | Bedrock 또는 Vertex AI | 엔터프라이즈 인증 권장 |

**소비자 플랜 참고:** Claude Pro 및 Max 구독은 주로 개인의 대화형 사용을 위해 설계되었습니다. 래퍼나 자동화된 구현을 통해 사용하는 것은 적당한 규모의 개인 프로젝트에서는 허용됩니다. 비즈니스 용도나 크게 확장되는 애플리케이션에는 [platform.claude.com](https://platform.claude.com)의 Anthropic 상업용 API 제품이 더 적합합니다.

### 인증 방식

| 방식 | 약관 | 준수 여부 |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | 프로그래밍 방식 액세스가 명시적으로 허용됨 |
| AWS Bedrock | Commercial Terms | 프로그래밍 방식 액세스가 명시적으로 허용됨 |
| Google Vertex AI | Commercial Terms | 프로그래밍 방식 액세스가 명시적으로 허용됨 |
| CLI Auth (Pro/Max) | Consumer Terms | 공식 인증 방식을 갖춘 공식 SDK 사용 |

### CLI 인증 참고 사항

이 래퍼에서 CLI 인증(`claude auth login`)을 사용하는 것은 기능적으로 Claude Code를 직접 사용하는 것과 동일합니다. 둘 다 개인 구독으로 Claude Agent SDK를 사용합니다. Anthropic은 CLI 인증 지원이 포함된 SDK를 제공하며, 이 래퍼는 단순히 대체 인터페이스 형식을 제공합니다.

### 이 래퍼가 하지 않는 일

- 사용자 간 자격 증명을 공유하거나 풀링하지 않음
- API 키나 자격 증명을 포함하거나 노출하지 않음
- API 액세스를 재판매하지 않음
- 경쟁 AI 모델을 학습시키지 않음
- 데이터를 스크래핑하거나 수집하지 않음
- 인증이나 속도 제한을 우회하지 않음

### 사용자 책임

이 래퍼를 사용함으로써 귀하는 다음에 동의합니다:
- [Anthropic 서비스 약관](https://www.anthropic.com/legal/consumer-terms) 준수
- [Anthropic 사용 정책](https://www.anthropic.com/legal/aup) 준수
- 유효한 본인의 Claude 구독 또는 API 액세스 사용
- 타인과 자격 증명 공유 금지
- 비즈니스 애플리케이션에 상업용 API 액세스 사용

### 면책 조항

이 프로젝트는 독립적인 오픈 소스 프로젝트이며 Anthropic과 제휴하거나 Anthropic의 보증을 받지 않았습니다. 사용자는 자신의 사용이 Anthropic의 약관을 준수하는지 확인할 책임이 있습니다. Anthropic은 언제든지 서비스 약관을 수정할 권리를 보유합니다.

확실하지 않은 경우 Commercial Terms에 따라 프로그래밍 방식 액세스가 명시적으로 허용되는 `ANTHROPIC_API_KEY` 인증을 사용하세요.

Anthropic의 공식 약관은 다음을 참조하세요:
- [사용 정책 (Usage Policy)](https://www.anthropic.com/legal/aup)
- [소비자 약관 (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [상업용 약관 (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## 라이선스

MIT 라이선스

## 기여

기여를 환영합니다! 이슈를 열거나 풀 리퀘스트를 제출해 주세요.
