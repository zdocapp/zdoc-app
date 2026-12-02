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

Playwright 헤드리스 브라우저를 사용하여 웹 페이지 콘텐츠를 가져오고 다중 쿼리 Google 검색을 수행하는 MCP 서버입니다.

> 이 프로젝트는 기존 fetcher-mcp를 확장하여 Google Search 자동화와 Docker 배포를 위한 다양한 성능 및 안정성 개선 사항을 제공합니다.

## 장점

- **JavaScript 지원**: 기존 웹 스크래퍼와 달리 Fetcher MCP는 Playwright를 사용하여 JavaScript를 실행하므로 동적 웹 콘텐츠와 최신 웹 애플리케이션을 처리할 수 있습니다.

- **지능형 콘텐츠 추출**: 내장된 Readability 알고리즘이 웹 페이지에서 광고, 내비게이션 등 불필요한 요소를 제거하고 핵심 콘텐츠를 자동으로 추출합니다.

- **유연한 출력 형식**: HTML과 Markdown 출력 형식을 모두 지원하여 다양한 후속 애플리케이션과 손쉽게 통합할 수 있습니다.

- **병렬 처리**: `fetch_urls` 도구는 여러 URL을 동시에 가져와(동시 실행 최대 5개 페이지로 제한) 처리량과 메모리 사용량 간의 균형을 맞춥니다.

- **Google Search 자동화**: `search` 도구는 스텔스 브라우저 세션을 재사용하여 여러 키워드의 Google 쿼리를 분산 실행하고 지문 상태를 유지하여 CAPTCHA 발생을 줄입니다.

- **리소스 최적화**: 불필요한 리소스(이미지, 스타일시트, 글꼴, 미디어)를 자동으로 차단하여 대역폭 사용량을 줄이고 성능을 향상시킵니다.

- **견고한 오류 처리**: 포괄적인 오류 처리와 로깅을 통해 문제가 있는 웹 페이지에서도 안정적으로 동작합니다. 탐색 시간 초과가 발생하더라도 부분 페이지 콘텐츠를 추출하여 반환합니다.

- **구성 가능한 매개변수**: 타임아웃, 콘텐츠 추출 및 출력 형식을 세밀하게 제어하여 다양한 사용 사례에 맞출 수 있습니다.

- **충돌 방지 Docker 배포**: 강화된 Chromium 실행 플래그(`--disable-gpu`, `--no-zygote`, `--disable-software-rasterizer`)가 기본 포함되어 있으며, JavaScript가 무거운 페이지에서 렌더러 충돌을 방지하기 위해 `shm_size: '2g'`가 필요합니다.

## 빠른 시작

npx로 바로 실행하세요:

```bash
npx -y fetcher-mcp
```

초기 설정 - 터미널에서 다음 명령을 실행하여 필요한 브라우저를 설치하세요:

```bash
npx playwright install chromium
```

### HTTP 및 SSE 전송

`--transport=http` 매개변수를 사용하여 Streamable HTTP 엔드포인트와 SSE 엔드포인트 서비스를 동시에 시작할 수 있습니다:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

시작 후 서버는 다음 엔드포인트를 제공합니다:

- `/mcp` - Streamable HTTP 엔드포인트(최신 MCP 프로토콜)
- `/sse` - SSE 엔드포인트(레거시 MCP 프로토콜)

클라이언트는 필요에 따라 연결 방식을 선택할 수 있습니다.

### 디버그 모드

디버깅을 위해 브라우저 창을 표시하려면 `--debug` 옵션으로 실행하세요:

```bash
npx -y fetcher-mcp --debug
```

## MCP 구성

Claude Desktop에서 이 MCP 서버를 구성하세요:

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
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Docker Compose로 배포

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

그런 다음 실행합니다:

```bash
docker compose up -d
```

> **중요:** `shm_size: '2g'` 키는 **필수**입니다. 이를 생략하면 JavaScript가 무거운 페이지에서 Chromium 렌더러 프로세스가 즉시 충돌하여 로그에 `page.goto: Page crashed` 오류가 발생합니다. 복잡한 SPA 및 미디어가 많은 페이지에서는 `--disable-dev-shm-usage` Chromium 플래그만으로는 충분하지 않습니다.

## 기능

- `fetch_url` - 지정한 URL에서 웹 페이지 콘텐츠 가져오기

  - Playwright 헤드리스 브라우저를 사용하여 JavaScript 파싱
  - 주요 콘텐츠의 지능형 추출 및 Markdown 변환 지원
  - 다음 매개변수 지원:
    - `url`: 가져올 웹 페이지의 URL(필수 매개변수)
    - `timeout`: 페이지 로드 타임아웃(밀리초), 기본값은 30000(30초)
    - `waitUntil`: 탐색 완료 기준 지정, 옵션: 'load', 'domcontentloaded', 'networkidle', 'commit', 기본값은 'load'
    - `extractContent`: 주요 콘텐츠를 지능적으로 추출할지 여부, 기본값은 true
    - `maxLength`: 반환되는 콘텐츠의 최대 길이(문자 수), 기본값은 제한 없음
    - `returnHtml`: Markdown 대신 HTML 콘텐츠를 반환할지 여부, 기본값은 false
    - `waitForNavigation`: 초기 페이지 로드 후 추가 탐색을 대기할지 여부(안티봇 검증이 있는 사이트에 유용), 기본값은 false
    - `navigationTimeout`: 추가 탐색을 대기하는 최대 시간(밀리초), 기본값은 10000(10초)
    - `disableMedia`: 미디어 리소스(이미지, 스타일시트, 글꼴, 미디어) 비활성화 여부, 기본값은 true
    - `debug`: 디버그 모드(브라우저 창 표시) 활성화 여부, 지정 시 --debug 명령줄 플래그를 재정의함

- `fetch_urls` - 여러 URL에서 웹 페이지 콘텐츠를 병렬로 일괄 가져오기
  - 성능 향상을 위해 멀티 탭 병렬 가져오기 사용
  - 웹 페이지 간 명확한 구분과 함께 결합된 결과 반환
  - 다음 매개변수 지원:
    - `urls`: 가져올 URL 배열(필수 매개변수)
    - 기타 매개변수는 `fetch_url`과 동일

- `search` - 안티봇 보호 기능이 적용된 하나 이상의 쿼리에 대해 Google 검색 수행
  - 다중 쿼리 실행 시 단일 Chromium 세션을 공유하여 사람과 유사한 동작 모방
  - CAPTCHA 및 속도 제한을 줄이기 위해 쿼리별 지문 및 스토리지 상태 저장
  - 다음 매개변수 지원:
    - `queries`: 실행할 검색 키워드 배열(필수 매개변수)
    - `limit`: 쿼리당 최대 결과 수(기본값 10)
    - `timeout`: 페이지 로드 타임아웃(밀리초, 기본값 60000)
    - `noSaveState`: true로 설정 시 지문/상태 파일 쓰기 비활성화
    - `locale`: 결과 개인화를 위한 로캘 힌트(기본값 `en-US`)
    - `debug`: 수동 CAPTCHA 처리를 위한 헤드풀 Playwright 모드 활성화

- `browser_install` - Playwright Chromium 브라우저 바이너리 자동 설치

  - 사용 가능한 브라우저가 없을 때 필요한 Chromium 브라우저 바이너리 설치
  - 브라우저 설치 오류가 발생할 때 자동으로 제안됨
  - 다음 매개변수 지원:
    - `withDeps`: Chromium 브라우저에 필요한 시스템 종속성 설치 여부, 기본값은 false
    - `force`: Chromium이 이미 설치되어 있더라도 강제로 설치할지 여부, 기본값은 false

## 팁

### 특수 웹 사이트 시나리오 처리

#### 안티 크롤러 메커니즘 대응

- **완전한 로드 대기**: CAPTCHA, 리디렉션 또는 기타 검증 메커니즘을 사용하는 웹 사이트의 경우 프롬프트에 다음을 포함하세요:

  ```
  Please wait for the page to fully load
  ```

  이 경우 `waitForNavigation: true` 매개변수가 사용됩니다.

- **타임아웃 시간 늘리기**: 로드가 느린 웹 사이트의 경우:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  이에 따라 `timeout` 및 `navigationTimeout` 매개변수가 모두 조정됩니다.

#### 콘텐츠 가져오기 조정

- **원본 HTML 구조 유지**: 콘텐츠 추출이 실패할 수 있는 경우:

  ```
  Please preserve the original HTML content
  ```

  `extractContent: false` 및 `returnHtml: true`를 설정합니다.

- **전체 페이지 콘텐츠 가져오기**: 추출된 콘텐츠가 너무 제한적인 경우:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  `extractContent: false`를 설정합니다.

- **HTML 형식으로 콘텐츠 반환**: 기본 Markdown 대신 HTML 형식이 필요한 경우:
  ```
  Please return the content in HTML format
  ```
  `returnHtml: true`를 설정합니다.

### 디버깅 및 인증

#### 디버그 모드 활성화

- **동적 디버그 활성화**: 특정 가져오기 작업 중 브라우저 창을 표시하려면:
  ```
  Please enable debug mode for this fetch operation
  ```
  서버가 `--debug` 플래그 없이 시작되었더라도 `debug: true`가 설정됩니다.

#### 인증에 사용자 지정 쿠키 사용

- **수동 로그인**: 본인의 자격 증명으로 로그인하려면:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  `debug: true`를 설정하거나 `--debug` 플래그를 사용하여 수동 로그인을 위해 브라우저 창을 열어 둡니다.

- **디버그 브라우저와 상호 작용**: 디버그 모드가 활성화되면:

  1. 브라우저 창이 열린 상태로 유지됩니다
  2. 자격 증명을 사용하여 웹 사이트에 수동으로 로그인할 수 있습니다
  3. 로그인이 완료되면 인증된 세션으로 콘텐츠를 가져옵니다

- **특정 요청에 대해서만 디버그 활성화**: 서버가 이미 실행 중이더라도 특정 요청에 대해 디버그 모드를 활성화할 수 있습니다:
  ```
  Please enable debug mode for this authentication step
  ```
  이 특정 요청에 대해서만 `debug: true`를 설정하여 수동 로그인용 브라우저 창을 엽니다.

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

디버깅을 위해 화면 표시 브라우저 모드를 활성화할 수도 있습니다:

```bash
node build/index.js --debug
```

## 관련 프로젝트

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp): 여러 키워드로 동시에 병렬 검색할 수 있는 강력한 Google 검색용 MCP 서버입니다. 일괄 검색 작업 및 데이터 수집에 적합합니다.

## 라이선스

[MIT License](https://choosealicense.com/licenses/mit/)에 따라 라이선스가 부여됩니다

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
