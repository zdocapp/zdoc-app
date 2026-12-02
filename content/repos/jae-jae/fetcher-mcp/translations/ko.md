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

Playwright 헤드리스 브라우저를 사용하여 웹 페이지 콘텐츠를 가져오는 MCP 서버입니다.

> 🌟 **추천**: [OllaMan](https://ollaman.com/) - 강력한 Ollama AI 모델 관리자.

## 스폰서

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)은 윤리적인 주거용, 모바일, ISP 및 데이터센터 프록시와 함께 스크래핑 및 AI 자동화 도구를 제공합니다.

코드 `JAEJAE` 사용 시: 주거용 프록시 10% 할인. [지금 프록시 구매하기 →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## 장점

- **JavaScript 지원**: 기존 웹 스크래퍼와 달리 Fetcher MCP는 Playwright를 사용하여 JavaScript를 실행하므로 동적 웹 콘텐츠와 최신 웹 애플리케이션을 처리할 수 있습니다.

- **지능형 콘텐츠 추출**: 내장된 Readability 알고리즘이 웹 페이지에서 광고, 내비게이션 및 기타 불필요한 요소를 제거하고 본문 콘텐츠를 자동으로 추출합니다.

- **유연한 출력 형식**: HTML과 Markdown 출력 형식을 모두 지원하여 다양한 후속 애플리케이션과 손쉽게 통합할 수 있습니다.

- **병렬 처리**: `fetch_urls` 도구를 사용하면 여러 URL을 동시에 가져올 수 있어 일괄 작업의 효율성이 크게 향상됩니다.

- **리소스 최적화**: 불필요한 리소스(이미지, 스타일시트, 글꼴, 미디어)를 자동으로 차단하여 대역폭 사용량을 줄이고 성능을 개선합니다.

- **견고한 오류 처리**: 포괄적인 오류 처리와 로깅을 통해 문제가 있는 웹 페이지를 다룰 때도 안정적인 동작을 보장합니다.

- **구성 가능한 매개변수**: 타임아웃, 콘텐츠 추출 및 출력 형식을 세밀하게 제어하여 다양한 사용 사례에 맞출 수 있습니다.

## 빠른 시작

npx로 바로 실행:

```bash
npx -y fetcher-mcp
```

최초 설정 - 터미널에서 다음 명령을 실행하여 필요한 브라우저를 설치합니다:

```bash
npx playwright install chromium
```

### HTTP 및 SSE 전송

`--transport=http` 매개변수를 사용하면 Streamable HTTP 엔드포인트와 SSE 엔드포인트 서비스를 동시에 시작할 수 있습니다:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

시작 후 서버는 다음 엔드포인트를 제공합니다:

- `/mcp` - Streamable HTTP 엔드포인트(최신 MCP 프로토콜)
- `/sse` - SSE 엔드포인트(레거시 MCP 프로토콜)
- `/openapi.json` - REST 도구 API용 OpenAPI 3.1 명세(HTTP 모드 전용)
- `POST /tools/{name}` - 각 도구용 REST 엔드포인트(`fetch_url`, `fetch_urls`, `browser_install`)

클라이언트는 필요에 따라 연결 방식을 선택할 수 있습니다. Stdio 모드는 HTTP, SSE 또는 REST 라우트를 제공하지 않습니다.

> **인증 없음.** `/openapi.json` 및 `POST /tools/{name}` 은 호출자를 인증하지 않습니다. 여기에는 호스트에 브라우저를 설치하는 `browser_install` 도 포함됩니다. 이러한 엔드포인트는 localhost 또는 신뢰할 수 있는 내부 네트워크에서만 사용하세요. 신뢰할 수 없는 네트워크에 노출하지 마세요(예: 해당 네트워크 외부에서 포트에 접근 가능한 상태로 `--host=0.0.0.0` 을 바인딩하는 경우).

### 디버그 모드

디버깅을 위해 브라우저 창을 표시하려면 `--debug` 옵션으로 실행하세요:

```bash
npx -y fetcher-mcp --debug
```

## MCP 구성

Claude Desktop에서 이 MCP 서버를 구성합니다:

macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

Windows: `%APPDATA%/Claude/claude_desktop_config.json`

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

## Docker 배포

### Docker로 실행

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Docker Compose로 배포

`docker-compose.yml` 파일을 생성합니다:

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

그런 다음 실행합니다:

```bash
docker-compose up -d
```

## 기능

- `fetch_url` - 지정한 URL에서 웹 페이지 콘텐츠 가져오기

  - Playwright 헤드리스 브라우저를 사용하여 JavaScript 파싱
  - 본문 콘텐츠의 지능형 추출 및 Markdown 변환 지원
  - 다음 매개변수 지원:
    - `url`: 가져올 웹 페이지의 URL(필수 매개변수)
    - `timeout`: 페이지 로드 타임아웃(밀리초), 기본값 30000(30초)
    - `waitUntil`: 탐색 완료로 간주할 시점 지정, 옵션: 'load', 'domcontentloaded', 'networkidle', 'commit', 기본값 'load'
    - `extractContent`: 본문 콘텐츠를 지능적으로 추출할지 여부, 기본값 true
    - `maxLength`: 반환할 콘텐츠의 최대 길이(문자 수), 기본값 제한 없음
    - `returnHtml`: Markdown 대신 HTML 콘텐츠를 반환할지 여부, 기본값 false
    - `returnText`: Markdown 대신 일반 텍스트(페이지 body의 `innerText`)를 반환할지 여부. Readability 추출 및 Markdown 변환을 건너뜁니다. 기본값은 false이며, 생략 시 기존과 동일한 Markdown 출력이 반환됩니다
    - `waitForNavigation`: 초기 페이지 로드 후 추가 탐색을 대기할지 여부(안티봇 검증이 있는 사이트에 유용), 기본값 false
    - `navigationTimeout`: 추가 탐색 대기 최대 시간(밀리초), 기본값 10000(10초)
    - `disableMedia`: 미디어 리소스(이미지, 스타일시트, 글꼴, 미디어)를 비활성화할지 여부, 기본값 true
    - `debug`: 디버그 모드(브라우저 창 표시)를 활성화할지 여부, 지정 시 명령줄 --debug 플래그를 재정의함

- `fetch_urls` - 여러 URL의 웹 페이지 콘텐츠를 병렬로 일괄 가져오기
  - 멀티 탭 병렬 가져오기를 사용하여 성능 향상
  - 웹 페이지 간 명확한 구분과 함께 통합 결과 반환
  - 다음 매개변수 지원:
    - `urls`: 가져올 URL 배열(필수 매개변수)
    - 기타 매개변수는 `fetch_url` 과 동일

- `browser_install` - Playwright Chromium 브라우저 바이너리 자동 설치

  - 사용할 수 없을 때 필요한 Chromium 브라우저 바이너리 설치
  - 브라우저 설치 오류가 발생할 때 자동으로 제안됨
  - 다음 매개변수 지원:
    - `withDeps`: Chromium 브라우저에 필요한 시스템 종속성 설치 여부, 기본값 false
    - `force`: Chromium이 이미 설치되어 있어도 강제 설치 여부, 기본값 false

## 팁

### 특수한 웹사이트 시나리오 처리

#### 안티 크롤러 메커니즘 대응

- **완전한 로딩 대기**: CAPTCHA, 리디렉션 또는 기타 검증 메커니즘을 사용하는 웹사이트의 경우 프롬프트에 다음을 포함하세요:

  ```
  Please wait for the page to fully load
  ```

  이 경우 `waitForNavigation: true` 매개변수가 사용됩니다.

- **타임아웃 시간 늘리기**: 로딩이 느린 웹사이트의 경우:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  이 경우 `timeout` 과 `navigationTimeout` 매개변수가 모두 그에 맞게 조정됩니다.

#### 콘텐츠 가져오기 조정

- **원본 HTML 구조 유지**: 콘텐츠 추출이 실패할 가능성이 있는 경우:

  ```
  Please preserve the original HTML content
  ```

  `extractContent: false` 및 `returnHtml: true` 를 설정합니다.

- **전체 페이지 콘텐츠 가져오기**: 추출된 콘텐츠가 너무 제한적인 경우:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  `extractContent: false` 를 설정합니다.

- **HTML 형식으로 콘텐츠 반환**: 기본 Markdown 대신 HTML 형식이 필요한 경우:
  ```
  Please return the content in HTML format
  ```
  `returnHtml: true` 를 설정합니다.

- **표시되는 텍스트만 반환**: Markdown 마크업이 불필요한 경우:
  ```
  Please return only the visible text
  ```
  `returnText: true` 를 설정합니다.

### 요청 대상

`fetch_url` 과 `fetch_urls` 는 `http:` 및 `https:` URL만 허용합니다. 루프백, 사설, 링크 로컬 및 클라우드 메타데이터 대상은 기본적으로 차단되며, 여기에는 숫자 IP 표기(10진수, 16진수, 8진수 및 축약형)와 `localhost`, `metadata.google.internal` 같은 이름도 포함됩니다. 차단된 호스트명을 포함해 이러한 대상을 허용하려면 `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` 를 설정하세요.

차단 목록 자체에 없는 호스트명은 브라우저가 가져오기 전에 조회되지 않으며, 리디렉션도 다시 검사되지 않습니다. 사설 주소로 확인되는 이름이나 내부 주소로의 리디렉션은 여전히 해당 주소에 도달할 수 있습니다.

### 디버깅 및 인증

#### 디버그 모드 활성화

- **동적 디버그 활성화**: 특정 가져오기 작업 중 브라우저 창을 표시하려면:
  ```
  Please enable debug mode for this fetch operation
  ```
  서버가 `--debug` 플래그 없이 시작되었더라도 `debug: true` 가 설정됩니다.

#### 인증을 위한 사용자 지정 쿠키 사용

- **수동 로그인**: 본인의 자격 증명으로 로그인하려면:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  `debug: true` 를 설정하거나 `--debug` 플래그를 사용하여 수동 로그인을 위해 브라우저 창을 열어 둡니다.

- **디버그 브라우저와 상호작용**: 디버그 모드가 활성화되면:

  1. 브라우저 창이 열린 상태로 유지됩니다
  2. 자격 증명을 사용하여 웹사이트에 수동으로 로그인할 수 있습니다
  3. 로그인을 완료하면 인증된 세션으로 콘텐츠를 가져옵니다

- **특정 요청에 대해 디버그 활성화**: 서버가 이미 실행 중이더라도 특정 요청에 대해서만 디버그 모드를 활성화할 수 있습니다:
  ```
  Please enable debug mode for this authentication step
  ```
  이 특정 요청에 대해서만 `debug: true` 를 설정하여 수동 로그인용 브라우저 창을 엽니다.

## 개발

### 종속성 설치

```bash
npm install
```

### Playwright 브라우저 설치

Playwright에 필요한 브라우저를 설치합니다:

```bash
npm run install-browser
```

### 서버 빌드

```bash
npm run build
```

## 디버깅

디버깅에는 MCP Inspector를 사용하세요:

```bash
npm run inspector
```

디버깅을 위해 표시 가능한 브라우저 모드를 활성화할 수도 있습니다:

```bash
node build/index.js --debug
```

## 관련 프로젝트

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): 여러 키워드로 동시에 병렬 검색할 수 있는 강력한 Google 검색용 MCP 서버입니다. 일괄 검색 작업 및 데이터 수집에 적합합니다.

## 라이선스

[MIT License](https://choosealicense.com/licenses/mit/) 에 따라 라이선스가 부여됩니다

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
