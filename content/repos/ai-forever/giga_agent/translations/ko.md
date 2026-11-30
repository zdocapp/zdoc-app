<h1 align="center">범용 AI 에이전트</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent는 30개 이상의 내장 도구와 서브 에이전트를 활용하여 다양한 작업을 해결할 수 있습니다.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

예를 들어, 코드를 통해 대용량 파일을 처리하거나(수만 행의 Excel 파일), [밈을 만들고](docs/examples/memes/chat.pdf), [스타트업의 비즈니스 모델을 작성](docs/examples/lean_canvas/lean_canvas.pdf) 하거나 [랜딩 페이지를 제작](docs/examples/changelog_landing/changelog_landing.pdf) 할 수 있습니다.
이를 위해 GigaAgent는 서브 에이전트, 코드 실행용 REPL 환경 및 외부 서비스를 사용합니다.

GigaAgent는 LLM 애플리케이션과 멀티 에이전트 시스템 개발을 위한 오픈 소스 툴킷인 [GigaChain](https://github.com/ai-forever/gigachain) 프로젝트의 일환으로 개발되었습니다.

GigaAgent가 지원하는 기능:

- [LangChain에서 제공하는](https://python.langchain.com/docs/integrations/chat/#all-chat-models) 다양한 모델(GigaChat, ChatGPT, Anthropic 등) 연동
- [Jupyter 노트북](https://jupyter.org/) 과 유사한 REPL 환경을 통한 채팅 내 코드 실행
- 커넥터 카탈로그를 통한 외부 서비스 연결: Yandex 메일, 캘린더 및 디스크, VK, GitHub 및 기타 MCP 서버
- 데이터 분석, 이미지 생성, 프레젠테이션 및 랜딩 페이지 제작 도구 활용
- 다양한 제공자(GigaChat, FusionBrain, OpenAI)를 이용한 이미지 생성
- 채팅 내 대화형 위젯으로 결과 표시: 이메일, 캘린더, 파일
- 예약된 작업 실행 및 채널을 통한 Telegram 응답
- Docker를 이용한 로컬 또는 클라우드 실행
- RAG를 활용하여 문서 내 지식 적용

## 데모

<img src="docs/images/demo.gif" width=500>

PDF 형식의 GigaAgent 활용 예시:

- [VK 댓글 클러스터링](docs/examples/cluster_comments/clusters_ru.pdf)
- [VK 댓글 감성 분석 및 주요 불만 사항 도출](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [최근 종료된 PR 기반 변경 이력 웹사이트 구축](docs/examples/changelog_landing/changelog_landing.pdf)

서브 에이전트 동작 예시와 자세한 내용은 [서브 에이전트](SUBAGENTS.md) 섹션에서 확인할 수 있습니다.
사용 가능한 도구 목록과 새 도구 생성 방법은 [GigaAgent의 도구](TOOLS.md) 섹션을 참조하세요

## 빠른 시작

1. 패키지를 설치합니다:
  ```bash
   uv add giga_agent
  ```
  Jupyter를 통한 로컬 격리 환경을 사용하려면 추가 옵션을 설치하세요:
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. 개발 서버를 시작합니다:
  ```bash
   uv run giga_agent dev
  ```
3. 브라우저에서 엽니다:
  ```text
   http://localhost:9090
  ```

최초 초기화 시(DB에 사용자가 없을 때) 기본 로그인 정보:

- `admin@example.com`
- `giga_agent_admin`

에이전트의 첫 응답을 받으려면 설정을 열고 모델 제공자 연결("Connections" 탭)을 추가한 뒤 언어 모델을 추가하세요. 문서 및 메모리 작업에는 Embeddings가, 코드 실행에는 Sandbox가 필요합니다. 단계별 안내: [첫 번째 채팅](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Docker로 실행

Standalone 이미지는 포트 `9090` 에서 단일 프로세스로 UI와 API를 실행하고, SQLite를 사용하며 `/data/.giga_agent` 에 데이터를 저장합니다:

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose는 셀프 호스팅을 위해 개별 서비스(nginx, PostgreSQL, Redis, Qdrant)를 실행합니다:

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

세부 사항 및 환경 변수: [Docker로 실행](https://agent.giga.chat/docs/next/quickstart/docker) 및 [env 레퍼런스](docs/configuration/env.md).

## 문서

전체 문서는 전용 웹사이트 — <https://agent.giga.chat/docs/> — 에서 두 가지 버전(안정화 PyPI 패키지 및 현재 `main` 브랜치)과 두 언어로 제공됩니다:

- [빠른 시작](https://agent.giga.chat/docs/next/quickstart/local) — 설치, 첫 번째 채팅, Docker
- [사용자 가이드](https://agent.giga.chat/docs/next/user-guide/chat) — 채팅, 프로젝트, 커넥터, Yandex 서비스, 위젯, 예약 작업, 채널
- [기능 및 요구 사항](https://agent.giga.chat/docs/next/user-guide/capabilities) — 기본 동작 기능 및 설정 필요 항목
- [개발자용](https://agent.giga.chat/docs/next/developer/architecture) — 아키텍처, 모듈, 통합, GenUI
- [운영](https://agent.giga.chat/docs/next/operations/configuration) — 구성, 격리 환경, 공유 서버, 문제 해결

## 기술 스택

### 백엔드

- **Python 3.11+** — async/await를 지원하는 최신 Python
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — LangChain의 AI 에이전트용 상태 머신
- **[FastAPI](https://fastapi.tiangolo.com/)** — 고성능 웹 프레임워크
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — SQLite 및 PostgreSQL을 지원하는 비동기 ORM
- **[Alembic](https://alembic.sqlalchemy.org/)** — 멀티 스코프를 지원하는 마이그레이션 시스템
- **Redis** — 캐싱 및 분산 락([cashews](https://github.com/Krukov/cashews) 기반)
- **[Qdrant](https://qdrant.tech/)** — RAG 및 메모리용 벡터 저장소
- **[E2B](https://e2b.dev/)** — 안전한 코드 실행을 위한 클라우드 샌드박스
- **Docker SDK** — 로컬 샌드박스 컨테이너 관리
- **Jupyter Server** — 에이전트당 하나의 싱글톤 프로세스로 동작하는 관리자 전용 `local_jupyter` 샌드박스용 선택적 extra `giga-agent[jupyter]`

### 프론트엔드

- **[React 19](https://react.dev/)** — 최신 버전의 React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — 정적 타이핑
- **[Vite 8](https://vitejs.dev/)** — 빠른 빌드 및 개발 서버
- **[Tailwind CSS 4](https://tailwindcss.com/)** — 유틸리티 우선 CSS 프레임워크
- **[Radix UI](https://www.radix-ui.com/)** — 헤드리스 UI 컴포넌트
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — 스트리밍을 위한 LangGraph 통합
- **[Framer Motion](https://www.framer.com/motion/)** — 애니메이션

### 인프라

- **Docker & Docker Compose** — 컨테이너화
- **Nginx** — 프로덕션용 리버스 프록시
- **PostgreSQL** — 프로덕션 데이터베이스(이중 데이터베이스: LangGraph + app)
- **SQLite** — 개발용 데이터베이스

## 개발자용

주요 CLI 명령:

- 마이그레이션 상태 확인:
  ```bash
  giga_agent check
  ```
- 마이그레이션 적용:
  ```bash
  giga_agent migrate
  ```
- 마이그레이션 생성:
  ```bash
  giga_agent makemigrations
  ```
- Alembic 명령 프록시:
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- LangGraph 구성 내보내기:
  ```bash
  giga_agent export-langgraph-json
  ```

모듈 구조, 도구 및 확장 지점에 대해서는 [개발자 섹션](https://agent.giga.chat/docs/next/developer/architecture) 을 참조하세요.

## 추가 자료

- 📖 전체 문서: <https://agent.giga.chat/docs/>
- 서브 에이전트: [SUBAGENTS.md](SUBAGENTS.md)
- 도구: [TOOLS.md](TOOLS.md)
- Env 레퍼런스: [docs/configuration/env.md](docs/configuration/env.md)
- 로컬 실행 관측성: [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## 기여하기

PR과 이슈를 환영합니다. 큰 변경 사항의 경우 예상 효과와 검증 계획을 포함한 제안을 이슈로 먼저 작성하는 것이 좋습니다.

## 라이선스

이 프로젝트는 MIT 라이선스에 따라 배포됩니다. [LICENSE](LICENSE) 파일을 참조하세요.
