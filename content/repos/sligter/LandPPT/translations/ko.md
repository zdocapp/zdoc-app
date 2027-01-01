<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="LandPPT Logo" />

# LandPPT

대규모 언어 모델(LLM) 기반 프레젠테이션 생성 플랫폼: 주제를 입력하거나 문서를 업로드하면 편집 가능한 HTML / SVG 슬라이드를 생성하며, 발표 대본, 슬라이드별 음성 더빙, 해설 영상 및 다중 포맷 내보내기를 지원합니다.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**중국어 간체** · [English](README_EN.md) · 현재 버전 `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[문서](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [배포 가이드](deploy/README.md)

</div>

## ❤️ 스폰서

본 프로젝트는 <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API(A6 Token 거래소)</a>의 후원을 받고 있습니다 · **[여기에 노출하고 싶으신가요?](mailto:ai@yydsapp.com)**

<details open>
<summary>클릭하여 접기</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API(A6 Token 거래소)" width="280"></a></td>
    <td>
      <strong>AI Token 거래 플랫폼 · 초가성비 토큰 마켓</strong><br>
      🛒 <strong>수많은 공급자 경매, 원스톱 가격 비교</strong>: GPT 요율 최저 0.01배, 스마트 라우팅이 빠르고 저렴한 채널을 자동 선택하며 키 하나로 모든 모델 이용 가능<br>
      🛡 <strong>정품 채널 보장, 허위 시 10배 보상</strong>: 품질 저하, 가짜 모델 및 토큰 과다 청구를 엄격히 차단해 저렴하면서도 품질을 유지<br>
      🎁 <strong>매일 1,000만 토큰 무료</strong>: 매일 자동 초기화되어 매일 사용 가능하며, 친구 1명 초대 가입 시 1,000만 토큰 추가 지급(유효기간 없음)
    </td>
  </tr>
</table>

</details>

## 화면 미리보기

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="제품 소개 페이지" />
      <br /><sub>제품 소개 페이지</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="제작 홈 및 최근 프로젝트" />
      <br /><sub>제작 홈 및 최근 프로젝트</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="편집 워크스페이스: 고대 로마 테마" />
      <br /><sub>편집 워크스페이스와 AI 어시스턴트(예시 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="편집 워크스페이스: 재킷 테마" />
      <br /><sub>편집 워크스페이스와 AI 어시스턴트(예시 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>더 많은 예시 보기(발표 대본 생성 / 내보내기 결과)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="발표 대본 생성 예시" />
  <br /><sub>발표 대본 생성</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="내보내기 결과 예시" />
  <br /><sub>내보내기 결과</sub>
</p>

</details>

## 주요 기능

- **다중 포맷 문서 파싱 및 리서치**: `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg`, `.png`를 지원합니다(Office 파일은 MarkItDown 기반으로 파싱되며 편집 가능한 텍스트가 포함되어 있어야 합니다. `.doc` / `.xls` / `.ppt` 미지원). Tavily 및 SearXNG를 통한 웹 검색 및 요약도 지원합니다.
- **듀얼 모드 슬라이드 생성**:
  - *표준 모드(HTML)*: 요구사항 확인 → 개요 편집 → 작업 추적 → HTML 슬라이드 병렬 생성. 전역 마스터 템플릿, 씬 템플릿 및 AI 사이드바 대화형 편집을 지원합니다.
  - *고속 모드(SVG 템플릿 팩)*: AI가 구조화된 콘텐츠를 생성한 뒤 재사용 가능한 템플릿 팩 레이아웃을 매칭하여 SVG 컴포넌트를 채워 넣습니다. 내장 팩, 가져오기 팩, `.pptx` / `.potx` / `.ppsx`에서 생성('비주얼 복제' 또는 '원본 배경 유지', 단일 파일 최대 50 MB / 40페이지) 및 AI 생성을 지원합니다.
- **다중 모델 및 역할별 라우팅**: OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama 및 OpenAI 호환 API(DeepSeek, Moonshot, Qwen 등)를 지원합니다. 개요, 슬라이드, 편집, 템플릿, 대본별로 각기 다른 모델을 지정할 수 있습니다.
- **다중 소스 이미지 삽입**: 로컬 이미지 라이브러리, Pixabay / Unsplash 및 AI 이미지 생성(OpenAI DALL·E, Gemini, SiliconFlow, Pollinations)을 통합하며 기본값은 비활성화입니다(`ENABLE_IMAGE_SERVICE=true`로 활성화).
- **발표 대본, 음성 더빙 및 해설 영상**: DOCX / Markdown / PPT 발표자 노트 대본을 생성합니다. Edge-TTS, Fish Audio, ComfyUI Qwen3-TD를 통한 슬라이드별 음성 더빙을 지원하며 `ffmpeg`로 1080p(30/60fps) MP4 영상과 자막을 내보낼 수 있습니다. 공개 공유 페이지에서도 오디오와 자막 재생을 지원합니다.
- **계정 및 멀티 테넌트 배포**: 사용자명/이메일 로그인, GitHub / Linux Do OAuth, 이메일 인증, 가입 속도 제한, Cloudflare Turnstile 및 선택적 크레딧 시스템을 지원합니다. 백그라운드 작업(PDF / PPTX / 영상)은 Worker를 통한 비동기 실행을 지원합니다.
- **자동화 연동**: Streamable HTTP MCP 서버, OpenAI 호환 인터페이스(`/v1/chat/completions`, `/v1/completions`, `/v1/models`) 및 API Key 인증 기반 REST API를 내장하고 있습니다.

### PPTX 및 기타 내보내기 방식

PDF, HTML, 이미지, DOCX, Markdown 외에도 PPTX는 다음 5가지 내보내기 방식을 지원합니다.

| 내보내기 방식 | 적용 페이지 | 특징 | 추가 의존성 |
| :--- | :--- | :--- | :--- |
| 클라이언트 측 PPTX(Beta) | HTML 페이지 | 브라우저 내에서 변환하며 텍스트 및 지원 도형 편집 가능 | 없음 |
| SVG 네이티브 객체 PPTX | SVG 페이지 | 텍스트와 도형을 PowerPoint 네이티브 객체로 변환 | 없음 |
| SVG 벡터 충실도 PPTX | SVG 페이지 | 페이지당 하나의 완전한 SVG 레이어로 출력하여 높은 재현도 제공 | 없음 |
| 이미지형 PPTX | 전체 | 서버 측 스크린샷 방식으로 복잡한 레이아웃 재현도가 가장 높으나 페이지 내 편집 불가 | 없음 |
| 표준 PPTX(구버전 방식) | HTML 페이지 | 관리자가 활성화하고 라이선스를 설정한 경우에만 표시 | `APRYSE_LICENSE_KEY` |

## 빠른 시작

### 환경 요구사항

- Python 3.11+(로컬 소스 실행)
- Node.js 22.12+(로컬 소스에서 프론트엔드 리소스 빌드 시 필수)
- SQLite 3(로컬 기본값, 외부 데이터베이스 불필요)
- `ffmpeg`(해설 영상 내보내기 시 필수)
- Docker & Docker Compose(컨테이너 배포 시 선택)

### 방법 1: 로컬 실행(uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# Ant Design 프론트엔드 리소스 빌드
npm ci --prefix frontend
npm run build --prefix frontend

# Python 의존성 설치
uv sync --extra dev

# 설정 초기화(최소 1개 AI 공급자의 API Key 입력)
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>pip으로 설치(uv 없이 사용)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### 방법 2: Docker Compose(프로덕션 권장)

`docker-compose.yml`은 `landppt`(Web), `worker`, PostgreSQL, Valkey, RustFS(자동 버킷 생성 `rustfs-init` 포함) 및 `pptx-renderer`를 함께 오케스트레이션합니다.

```bash
cp .env.example .env
# 프로덕션 시작 전 최소 변경 항목: AI API Key, SECRET_KEY, POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- 웹 인터페이스: `http://localhost:8000`(`LANDPPT_PORT`로 변경 가능)
- API 문서: `http://localhost:8000/docs`
- 헬스 체크: `http://localhost:8000/health`
- RustFS 콘솔: `http://localhost:9001`(구 변수 `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` 호환)

> 프로덕션 Compose는 관리자 자동 초기화가 기본적으로 꺼져 있습니다. 최초 배포 시 `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true`와 해당 계정/비밀번호를 설정하고, 로그인 후 즉시 변경하거나 비활성화하세요.

### 방법 3: Docker 단일 컨테이너

```bash
# 먼저 현재 디렉터리에 .env 준비(최소 AI API Key 포함)
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### 방법 4: Railway 원클릭 배포

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

공식 `bradleylzh/landppt` 이미지와 PostgreSQL 단일 노드로 배포되며, 파일은 `/app/data` 영구 볼륨에 저장됩니다. 매 배포 시 임의의 `SECRET_KEY`와 관리자 비밀번호가 자동 생성됩니다(환경 변수 `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD` 참조).

<details>
<summary>개발용 핫 리로드, 프론트엔드 디버깅 및 UI 회귀 테스트</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- 개발용 Compose는 로컬 소스를 마운트하고 핫 리로드를 활성화하며, 기본 초기 계정 `admin` / `admin123`을 생성합니다(로컬 전용).
- 프론트엔드 소스는 `frontend/`에 있으며 빌드 결과는 `src/landppt/web/static/antd/`로 출력됩니다. 개발 중에는 `npm run dev --prefix frontend`로 감시 빌드를 실행할 수 있습니다.
- 격리된 UI 회귀 테스트를 실행하기 전에 먼저 Chromium을 설치하세요.

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### 데이터베이스 마이그레이션

기본적으로 시작 시 마이그레이션을 자동 감지해 실행합니다(`LANDPPT_AUTO_MIGRATE_ON_STARTUP=false`로 비활성화 가능). 다중 노드에서 데이터베이스를 공유하거나 구버전에서 템플릿 팩 기능으로 업그레이드할 때(마이그레이션 `019`는 기존 템플릿에 `template_kind` 등의 필드를 추가하고 버전 테이블을 새로 생성함)는 새 버전을 시작하기 전에 마이그레이션을 단독 실행하는 것을 권장합니다.

```bash
uv run python -m landppt.cli migrate
# Compose 환경:
# docker compose exec landppt python -m landppt.cli migrate
```

Helm 및 Argo CD의 공유 스토리지, 렌더러 격리 및 마이그레이션 Job 안내는 [deploy/README.md](deploy/README.md#helm-and-argo-cd)를 참고하세요.

## 설정 안내

전체 환경 변수는 [`.env.example`](.env.example), 소스 코드 정의는 `src/landppt/core/config.py`를 참고하세요.

### 최소 설정(로컬)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# ANTHROPIC_API_KEY / GOOGLE_API_KEY / 로컬 Ollama로도 변경 가능

HOST=0.0.0.0
PORT=8000
```

### 프로덕션 필수 변경 항목

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 최초 배포 시 임시로 true로 설정하고 관리자 계정/비밀번호 지정 가능
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 다중 키 형식: LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 프로덕션 데이터베이스 및 캐시
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### 주요 선택 설정

```env
# 역할별 모델 할당
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# 딥 리서치
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 이미지 서비스(기본 비활성화)
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 음성 더빙(선택)
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# 계정 / OAuth / 크레딧 / 구버전 PPTX 내보내기
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## 의존성 및 기능 범위

| 기능 | 필수 의존성 | 비고 |
| :--- | :--- | :--- |
| 기본 생성(개요 / HTML PPT) | 최소 1개 AI Provider Key | 로컬 Ollama 오프라인 추론 연동 가능 |
| 딥 리서치 | `TAVILY_API_KEY` 또는 SearXNG | 선택 |
| 웹 / AI 이미지 삽입 | `ENABLE_IMAGE_SERVICE=true` + 해당 Key | 기본 비활성화 |
| PPTX에서 템플릿 팩 생성 | LibreOffice `pptx-renderer` + 템플릿 모델 | Compose에 내장됨. 비주얼 복제 시 멀티모달 이미지 입력 모델 필요 |
| 해설 영상 내보내기(MP4) | `ffmpeg` | ComfyUI / Fish Audio TTS 선택 |
| 구버전 표준 PPTX 내보내기 | `APRYSE_LICENSE_KEY`(상용 라이선스) | 기본 비활성화, 클라이언트 측 내보내기는 이에 의존하지 않음 |
| 프로덕션 다중 사용자 및 비동기 작업 | PostgreSQL + Valkey + RustFS + Worker | `docker-compose.yml` 사용 권장 |

## MCP 및 자동화 연동

LandPPT에 로그인한 뒤 `프로필 → API Key`(`/auth/profile#apikeys`)에서 새 키를 생성하고, `프로필 → MCP 설정`(`/auth/profile#mcp`)에서 `Bearer ` 접두사가 포함된 헤더 값을 복사하세요. Streamable HTTP를 지원하는 에이전트에 다음과 같이 입력합니다.

| 필드 | 값 |
| :--- | :--- |
| 서버 이름 | `LandPPT` |
| 유형 | Streamable HTTP(URL에 연결) |
| URL | `http://127.0.0.1:8000/mcp` |
| 요청 헤더 | `Authorization: Bearer <API Key>`(또는 `X-API-Key: <API Key>`) |

주요 도구 및 동작 방식:

- **생성 흐름**: `landppt_create_project` → `landppt_generate`(`outline`, `free_template`, `slides` 순서로 실행. 템플릿 팩이 선택된 프로젝트는 `free_template` 생략) → `landppt_confirm_template` → `landppt_get_task`.
- **파일 내보내기**: `project_id`와 `format`을 전달해 `landppt_export`를 호출합니다. `pptx_client`는 서버 측 Chromium에서 편집기의 변환 엔진을 실행해 Apryse 없이 저장된 HTML 슬라이드를 편집 가능한 PPTX로 내보내며, `html`은 HTML ZIP을 내보냅니다. `pdf`와 구버전 표준 `pptx` 사용법은 기존과 동일합니다.
- **파일 다운로드**: `landppt_get_task(task_id)`로 진행 상황을 조회합니다. 작업 완료 후 `download_url`은 동일 계정의 API Key 또는 브라우저 로그인 세션으로 다운로드할 수 있습니다. 로그인 없이 다운로드해야 하는 경우 `html` 또는 `pptx_client` 작업에 대해 `landppt_get_download(task_id, confirm=true)`를 호출하세요. 링크는 15분간 유효하며 링크를 보유한 누구나 해당 파일 하나를 다운로드할 수 있습니다. 재발급 시 이전 링크는 만료됩니다.
- **기타 작업 검색 및 호출**: `landppt_search` / `landppt_describe` / `landppt_call`로 편집, 이미지 삽입, 대본, 음성 더빙 등의 엔드포인트를 호출할 수 있습니다(MCP 단일 요청 상한 4 MiB, 대용량 파일은 웹 또는 REST로 업로드).
- **권한 및 보안**: 키는 계정 권한을 상속합니다(MP4 내보내기 및 무인 자동화 흐름은 관리자 권한 필요). 프로젝트 삭제, 버전 복원, 공개 공유 링크 생성 시 `confirm=true`를 전달해야 합니다.
- **원격 접속 및 Helm**: 기본적으로 로컬 호스트만 허용합니다. 원격 배포 시 HTTPS를 설정하고 `LANDPPT_MCP_HOSTS=ppt.example.com`을 지정하세요(다중 도메인은 쉼표로 구분, 비표준 포트는 포트 번호 포함). `LANDPPT_ENABLE_MCP=false`로 MCP를 끌 수 있으며 Helm에서는 기본적으로 비활성화되어 있습니다.

## 프로젝트 구조

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI 메인 앱(api / web / services / database / core)
│   └── summeryanyfile/   # 문서 파싱 및 요약 워크플로
├── frontend/             # Ant Design + Vite 프론트엔드 소스
├── assets/screenshots/   # README 미리보기 스크린샷
├── deploy/               # 배포 가이드 및 운영 설정
├── helm/                 # Helm Chart
├── docs/                 # 세부 기능 설정 문서
├── tests/                # 단위 테스트 및 UI 회귀 테스트
├── docker-compose.yml    # 프로덕션 Compose(Web + Worker + PG + Valkey + RustFS + Renderer)
└── docker-compose-dev.yaml
```

## 자주 묻는 질문

**리버스 프록시 적용 후에도 이미지 링크가 여전히 `localhost:8000`을 가리키나요?**  
`https://your-domain.com/ai-config`를 열고 '앱 설정 → 기본 URL (`BASE_URL`)'에 외부 도메인을 입력한 뒤 저장하세요. 자세한 내용은 [docs/base_url_configuration.md](docs/base_url_configuration.md)를 참고하세요.

**업그레이드 후 템플릿 목록이나 템플릿 팩 API에서 500 오류가 발생하나요?**  
애플리케이션 로그와 마이그레이션 Job 로그를 확인하여 마이그레이션 `019`가 완료되었는지 점검하세요. 완료되지 않았다면 [데이터베이스 마이그레이션](#数据库迁移)에 따라 수동으로 실행하세요.

**고속 모드에서 Jev를 별도로 설정해야 하나요?**  
아니요. 기본적으로 기존 AI 모델이나 규칙을 사용해 레이아웃을 선택합니다. 별도의 의사결정 모델이 필요하다면 '시스템 설정 → 의사결정 모델 설정'에서 프로토콜, 엔드포인트 URL, 모델, 키를 입력하고 연결을 테스트할 수 있습니다.

**소스 코드 또는 단일 컨테이너 배포에서 PPTX 템플릿 팩 렌더링을 어떻게 활성화하나요?**  
별도로 [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml)을 실행하고, 앱의 `LANDPPT_PPTX_RENDER_SPOOL`이 렌더러와 동일한 공유 디렉터리를 가리키도록 설정한 뒤 컨테이너 사용자 읽기/쓰기 권한을 맞추세요. 렌더러는 HTTP 포트를 노출할 필요가 없습니다.

**Fish Audio 해설 오디오는 어떻게 설정하나요?**  
'생성 파라미터 → TTS 음성 합성 → Fish Audio'에 API Key를 입력한 뒤, 편집기 해설 도구 또는 무인 실행 설정에서 Fish Audio를 선택하세요(기본 모델 `s2.1-pro-free`, 음성 ID는 비워 둘 수 있음).

## 기여 및 후원

[Issues](https://github.com/sligter/LandPPT/issues)를 통한 버그 제보나 Pull Request 제출을 환영합니다(`feat(outline): ...` / `fix(web): ...` 같은 Conventional Commits 규칙을 따라 주세요).

1. 이 저장소를 Fork하고 브랜치를 생성(`git checkout -b feat/your-feature`)
2. 변경 사항을 커밋하고 관련 pytest 테스트 실행
3. 검증 명령어를 포함해 Pull Request 제출(UI 또는 템플릿 변경 시 스크린샷 첨부)

후원 문의는 [ai@yydsapp.com](mailto:ai@yydsapp.com)으로 연락하거나 [Discussions](https://github.com/sligter/LandPPT/discussions)에서 논의해 주세요.

[Linux Do](https://linux.do/) — 개발자가 만들고 개발자를 위한 커뮤니티.

## 라이선스

본 프로젝트는 [Apache License 2.0](LICENSE) 하에 오픈소스로 공개됩니다. 선택 기능인 Apryse 표준 PPTX 내보내기는 별도의 상용 라이선스 약관을 따르므로 활성화 전에 직접 준수 여부를 확인하세요.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
