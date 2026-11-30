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

SearXNG 메타검색 엔진 연동을 위한 Model Context Protocol (MCP) 서버로, stdio 및 HTTP 전송 프로토콜 모두를 통해 다중 쿼리 병렬 검색을 지원합니다.

> 🌟 **추천**: [OllaMan](https://ollaman.com/) - 강력한 Ollama AI 모델 관리자.

## 주요 기능

- ✅ **다중 쿼리 병렬 검색**: 효율성 향상을 위해 여러 검색 쿼리를 동시에 실행
- ✅ **이중 전송 지원**: stdio 및 HTTP MCP 전송 프로토콜 모두와 호환
- ✅ **SearXNG API 통합**: 브라우저 자동화 없이 SearXNG REST API와 직접 통합
- ✅ **기본 인증(Basic Auth)**: Basic Auth로 보호되는 SearXNG 서버 지원
- ✅ **Docker 배포**: Docker 및 Docker Compose를 통한 완전한 컨테이너화
- ✅ **환경 설정**: 환경 변수를 통한 유연한 구성 관리

## 빠른 시작

### NPM 사용

#### Stdio 모드(기본값)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### HTTP 모드

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### 환경 변수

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

## 구성

### Claude Desktop 구성

Claude Desktop의 `claude_desktop_config.json` 파일에 다음 구성을 추가하세요:

stdio 모드:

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

### SearXNG 서버 설정

이 MCP 서버는 SearXNG 인스턴스에 대한 액세스가 필요합니다. 다음 방법 중 하나를 사용할 수 있습니다:

1. 공개 SearXNG 인스턴스 사용(예: `https://your.searxng.com`)
2. 자체 SearXNG 서버 배포
3. Basic Auth가 적용된 비공개 SearXNG 인스턴스 사용

### 기본 인증(Basic Authentication)

SearXNG 서버에 Basic Auth가 필요한 경우:

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### 전송 프로토콜

#### Stdio 전송

- MCP 클라이언트 통합을 위한 기본 모드
- 통신에 표준 입출력을 사용
- 직접적인 MCP 클라이언트 연결에 적합

#### HTTP 전송

- StreamableHTTP JSON-RPC 인터페이스 제공(프로토콜 버전 2025-03-26)
- `/health` 에 상태 확인 엔드포인트 포함
- 클라이언트 통신을 위한 `/mcp` MCP 엔드포인트 제공
- 자동 정리 기능이 포함된 세션 관리 지원
- 교차 출처 요청을 위한 완전한 CORS 지원
- 웹 기반 통합 및 최신 MCP 클라이언트에 적합

## 설치

### 소스에서 설치

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Docker 배포

`docker-compose.yml` 파일을 생성합니다:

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

다음 명령으로 실행:

```bash
docker-compose up -d
```

## MCP 도구 사용법

서버는 다음 매개변수를 허용하는 단일 `search` 도구를 제공합니다:

#### 매개변수

- **queries** (필수): 병렬로 실행할 검색 쿼리 문자열 배열
- **engines** (선택): 사용할 특정 검색 엔진(예: "google", "bing", "duckduckgo")
- **categories** (선택): 결과를 필터링할 검색 카테고리(예: "general", "images", "news")
- **safesearch** (선택): 세이프서치 수준(0=끔, 1=보통, 2=엄격)
- **language** (선택): 검색 언어 코드(예: "en", "zh", "es")

## 개발

### 사전 요구 사항

- Node.js 18 이상
- npm 또는 yarn
- TypeScript

### 빌드 명령어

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

### 프로젝트 구조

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

## API 참조

### SearXNG API 통합

이 서버는 SearXNG 검색 API와 통합됩니다. SearXNG API 기능에 대한 자세한 내용은 다음을 참조하세요: https://docs.searxng.org/dev/search_api.html

### 오류 처리

서버는 포괄적인 오류 처리를 구현합니다:

- **네트워크 오류**: 자동 재시도 메커니즘(최대 3회 시도)
- **인증 오류**: 인증 실패 시 명확한 오류 메시지 제공
- **API 속도 제한**: 우아한 성능 저하 및 오류 보고
- **시간 초과 처리**: 구성 가능한 요청 시간 초과(기본값: 30초)

## 모니터링

### 상태 확인

HTTP 모드는 상태 확인 엔드포인트를 제공합니다:

```bash
curl http://localhost:3000/health
```

응답:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### 로깅

서버는 구성 가능한 수준의 구조화된 로깅을 제공합니다:

- **ERROR**: 심각한 오류 및 장애
- **WARN**: 경고 메시지 및 기능 저하
- **INFO**: 일반 운영 정보
- **DEBUG**: 상세 디버깅 정보(`DEBUG=true` 로 활성화)

## 문제 해결

### 일반적인 문제

1. **연결 실패**: `SEARXNG_URL` 및 네트워크 연결을 확인하세요
2. **인증 오류**: Basic Auth의 `USERNAME` 및 `PASSWORD` 를 확인하세요
3. **포트가 이미 사용 중**: HTTP 모드의 `PORT` 환경 변수를 변경하세요
4. **검색 시간 초과**: 시간 초과를 늘리거나 SearXNG 서버 성능을 확인하세요

### 디버그 모드

자세한 문제 해결을 위해 디버그 로깅을 활성화하세요:

```bash
DEBUG=true npx searxng-mul-mcp
```

## 라이선스

MIT 라이선스 - 자세한 내용은 LICENSE 파일을 참조하세요.

## 기여

1. 저장소 포크
2. 기능 브랜치 생성
3. 변경 사항 적용
4. 해당하는 경우 테스트 추가
5. Pull Request 제출

## 지원

문제 및 질문이 있는 경우:

1. 문제 해결 섹션 확인
2. SearXNG 문서 검토
3. GitHub에 이슈 등록
