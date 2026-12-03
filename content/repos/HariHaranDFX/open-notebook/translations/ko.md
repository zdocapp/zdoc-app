<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/HariHaranDFX/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google Notebook LM의 오픈 소스, 프라이버시 중심 대안입니다!
    <br /><strong>도움을 받고, 워크플로 아이디어를 공유하며 기능을 제안하려면 <a href="https://discord.gg/37XJPXfz2w">Discord 서버</a>에 참여하세요!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>웹사이트 방문하기 »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 시작하기</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 사용자 가이드</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 주요 기능</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 배포하기</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="Open Notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/HariHaranDFX/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/HariHaranDFX/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/HariHaranDFX/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/HariHaranDFX/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/HariHaranDFX/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/HariHaranDFX/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/HariHaranDFX/open-notebook">Русский</a> | 
  <a href="https://zdoc.app/zh/HariHaranDFX/open-notebook">中文</a>
</div>

## Notebook LM의 프라이버시 보장형, 멀티 모델, 100% 로컬, 모든 기능을 갖춘 대안

![New Notebook](docs/assets/asset_list.png)

인공지능이 지배하는 세상에서 생각하고 🧠 새로운 지식을 습득하는 능력 💡은 소수의 특권이 되거나 단일 공급자에 국한되어서는 안 되는 기술입니다.

**open-notebook이 제공하는 기능:**
- 🔒 **데이터 제어** - 연구 데이터를 비공개로 안전하게 유지
- 🤖 **AI 모델 선택** - OpenAI, Anthropic, Ollama, LM Studio 등 18개 이상의 공급자 지원
- 📚 **멀티모달 콘텐츠 구성** - PDF, 동영상, 오디오, 웹페이지 등
- 🎙️ **전문적인 팟캐스트 생성** - 고급 다중 화자 팟캐스트 생성
- 🔍 **지능형 검색** - 모든 콘텐츠에 대한 전문(Full-text) 및 벡터 검색
- 💬 **컨텍스트 기반 채팅** - 연구 자료를 기반으로 한 AI 대화
- 🌐 **다국어 UI** - 영어, 포르투갈어, 중국어(간체 및 번체), 일본어, 러시아어, 뱅글라어 지원

프로젝트에 대한 자세한 내용은 [https://www.open-notebook.ai](https://www.open-notebook.ai)에서 확인하세요.

---

## 🆚 Open Notebook vs Google Notebook LM

| 기능 | open-notebook | Google Notebook LM | 장점 |
|------|---------------|--------------------|------|
| **프라이버시 및 제어** | 자체 호스팅, 사용자 데이터 | Google 클라우드 전용 | 완전한 데이터 주권 |
| **AI 공급자 선택** | 18개 이상 공급자 (OpenAI, Anthropic, Ollama, LM Studio 등) | Google 모델 전용 | 유연성 및 비용 최적화 |
| **팟캐스트 화자** | 사용자 정의 프로필이 있는 1~4명의 화자 | 화자 2명만 지원 | 극대화된 유연성 |
| **콘텐츠 변환** | 사용자 정의 및 내장 기능 | 제한된 옵션 | 무제한 처리 성능 |
| **API 액세스** | 완전한 REST API | API 없음 | 완전한 자동화 |
| **배포** | Docker, 클라우드 또는 로컬 | Google 호스팅 전용 | 어디에나 배포 가능 |
| **출처 표기** | 기본 레퍼런스 (개선 예정) | 소스별 포괄적 표기 | 연구 무결성 |
| **사용자 정의** | 오픈 소스, 완전한 사용자 정의 가능 | 폐쇄형 시스템 | 무한한 확장성 |
| **비용** | AI 사용량에만 비용 지불 | 무료 티어 + 월간 구독 | 투명하고 제어 가능 |

**open-notebook을 선택해야 하는 이유?**
- 🔒 **프라이버시 최우선**: 민감한 연구 데이터가 완전히 비공개로 유지됩니다.
- 💰 **비용 제어**: 저렴한 AI 공급자를 선택하거나 Ollama로 로컬에서 실행할 수 있습니다.
- 🎙️ **더 나은 팟캐스트**: 제한된 2인 심층 분석 형식과 비교하여 완벽한 스크립트 제어 및 다중 화자 유연성을 제공합니다.
- 🔧 **무제한 사용자 정의**: 필요에 따라 수정, 확장 및 통합할 수 있습니다.
- 🌐 **벤더 종속성 없음**: 공급자 전환, 어디에나 배포, 데이터 소유가 가능합니다.

### 사용 기술

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 빠른 시작 (2분)

### 사전 요구 사항
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) 설치됨
- 이게 전부입니다! (API 키는 나중에 UI에서 설정)

### 단계 1: docker-compose.yml 가져오기

**옵션 A:** 직접 다운로드
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/HariHaranDFX/open-notebook/main/docker-compose.yml
```

**옵션 B:** 파일을 수동으로 생성
새 파일 `docker-compose.yml`에 아래 내용을 복사합니다:

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    # Credentials default to root:root for a zero-config local setup. Before
    # exposing this instance to a network, set SURREAL_USER / SURREAL_PASSWORD
    # in a .env file (see .env.example) — they are applied here and to the
    # open_notebook service below, so the two always stay in sync.
    # List (exec) form so each interpolated value stays a single argument —
    # a password containing spaces would otherwise be split into several.
    command: ["start", "--log", "info", "--user", "${SURREAL_USER:-root}", "--pass", "${SURREAL_PASSWORD:-root}", "rocksdb:/mydata/mydatabase.db"]
    user: root  # Required for bind mounts on Linux
    ports:
      # Bound to localhost only: the open_notebook service reaches this over
      # the internal compose network regardless, so the host port is purely
      # for local debugging (e.g. Surrealist, `surreal sql`). Exposing this
      # on 0.0.0.0 would let anyone who can reach the host connect with the
      # default root:root credentials.
      - "127.0.0.1:8000:8000"
    volumes:
      - ./surreal_data:/mydata
    environment:
      - SURREAL_EXPERIMENTAL_GRAPHQL=true
    restart: always
    pull_policy: always

  open_notebook:
    image: haribabudfx/open-notebook-commercial:latest
    ports:
      - "8502:8502"  # Web UI
      - "5055:5055"  # REST API
    environment:
      # REQUIRED: Change this to your own secret string
      # This encrypts your API keys in the database
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string

      # Database connection. SURREAL_USER / SURREAL_PASSWORD default to root:root
      # for local use; override them in a .env file before exposing the instance
      # (the same values configure the surrealdb service above).
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=${SURREAL_USER:-root}
      - SURREAL_PASSWORD=${SURREAL_PASSWORD:-root}
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
    pull_policy: always
```

### 단계 2: 암호화 키 설정
`docker-compose.yml`을 편집하여 다음 줄을 변경합니다:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
원하는 비밀 값(예: `my-super-secret-key-123`)으로 변경합니다.

### 단계 3: 서비스 시작
```bash
docker compose up -d
```

15~20초 동안 기다린 후 **http://localhost:8502** 를 엽니다.

### 단계 4: AI 공급자 설정
1. **Models**(모델)로 이동하여 공급자(OpenAI, Anthropic, Google 등)를 선택합니다.
2. **+ Add Configuration**(설정 추가)을 클릭합니다.
3. 필요에 따라 API 키 및 기타 정보를 붙여넣고 **Add Configuration**을 클릭합니다.
4. 연결을 테스트하려면 **Test**를 클릭합니다.
5. **Sync Models**(모델 동기화)를 클릭하고 포함할 모델을 선택합니다.
6. **Default Model Assignments**(기본 모델 할당)에서 **Auto-Assign Defaults**(기본값 자동 할당)를 클릭하거나 용도에 맞게 사용할 모델을 수동으로 지정합니다.

완료되었습니다! 이제 첫 번째 노트북을 만들 준비가 되었습니다.

> **API 키가 필요하신가요?** 다음에서 발급받으세요:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (무료 티어)

> **무료로 로컬 AI를 사용하고 싶으신가요?** Ollama 설정은 [examples/docker-compose-ollama.yml](examples/)을 참고하세요.

---

### 📚 추가 설치 옵션

- **[Ollama 사용 (무료 로컬 AI)](examples/docker-compose-ollama.yml)** - API 비용 없이 로컬에서 모델 실행
- **[소스에서 빌드 (개발자용)](docs/1-INSTALLATION/from-source.md)** - 개발 및 기여용
- **[전체 설치 가이드](docs/1-INSTALLATION/index.md)** - 모든 배포 시나리오

---

### 📖 도움이 필요하신가요?

- **🤖 AI 설치 어시스턴트**: [설치를 돕는 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 문제 해결**: [5분 문제 해결 가이드](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 커뮤니티 지원**: [Discord 서버](https://discord.gg/37XJPXfz2w)
- **🐛 문제 신고**: [GitHub 이슈](https://github.com/HariHaranDFX/open-notebook/issues)

---

## 스타 히스토리

[![Star History Chart](https://api.star-history.com/svg?repos=HariHaranDFX/open-notebook&type=date&legend=top-left)](https://www.star-history.com/#HariHaranDFX/open-notebook&type=date&legend=top-left)


## 공급자 지원 매트릭스

[Esperanto](https://github.com/lfnovo/esperanto) 라이브러리 덕분에 다양한 공급자를 기본으로 지원합니다!

| 공급자     | LLM 지원 | 임베딩 지원 | 음성 인식 (STT) | 음성 합성 (TTS) |
|------------|----------|-------------|-----------------|-----------------|
| OpenAI     | ✅       | ✅          | ✅              | ✅              |
| Anthropic  | ✅       | ❌          | ❌              | ❌              |
| Groq       | ✅       | ❌          | ✅              | ❌              |
| Google (GenAI) | ✅   | ✅          | ✅              | ✅              |
| Vertex AI  | ✅       | ✅          | ❌              | ✅              |
| Ollama     | ✅       | ✅          | ❌              | ❌              |
| oMLX       | ✅       | ✅          | ❌              | ❌              |
| Perplexity | ✅       | ❌          | ❌              | ❌              |
| ElevenLabs | ❌       | ❌          | ✅              | ✅              |
| Deepgram   | ❌       | ❌          | ✅              | ❌              |
| Azure OpenAI | ✅     | ✅          | ✅              | ✅              |
| Mistral    | ✅       | ✅          | ✅              | ✅              |
| DeepSeek   | ✅       | ❌          | ❌              | ❌              |
| Cohere     | ✅       | ✅          | ❌              | ❌              |
| Voyage     | ❌       | ✅          | ❌              | ❌              |
| xAI        | ✅       | ❌          | ❌              | ✅              |
| OpenRouter | ✅       | ✅          | ✅              | ✅              |
| DashScope (Qwen) | ✅ | ❌          | ❌              | ❌              |
| MiniMax    | ✅       | ❌          | ❌              | ❌              |
| Novita     | ✅       | ❌          | ❌              | ❌              |
| PayPerQ (PPQ) | ✅    | ✅          | ✅              | ✅              |
| OpenAI 호환* | ✅     | ✅          | ✅              | ✅              |

\*LM Studio 및 모든 OpenAI 호환 엔드포인트를 지원합니다. [oMLX](https://omlx.ai/)(Apple Silicon)의 경우 기본 **oMLX** 공급자를 사용하는 것을 권장합니다([docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md) 참고).

## ✨ 주요 기능

### 핵심 기능
- **🔒 프라이버시 최우선**: 클라우드 종속성 없이 사용자가 직접 데이터를 제어합니다.
- **🎯 멀티 노트북 관리**: 여러 연구 프로젝트를 원활하게 관리합니다.
- **📚 범용 콘텐츠 지원**: PDF, 동영상, 오디오, 웹페이지, Office 문서 등을 지원합니다.
- **🤖 멀티 모델 AI 지원**: OpenAI, Anthropic, Ollama, Google, LM Studio 등 18개 이상의 공급자를 지원합니다.
- **🎙️ 전문적인 팟캐스트 생성**: 에피소드 프로필을 갖춘 고급 다중 화자 팟캐스트를 생성합니다.
- **🔍 지능형 검색**: 모든 콘텐츠에 대한 전문 및 벡터 검색을 지원합니다.
- **💬 컨텍스트 기반 채팅**: 연구 자료를 기반으로 한 AI 대화를 제공합니다.
- **📝 AI 지원 노트**: 인사이트를 생성하거나 노트를 직접 작성합니다.

### 고급 기능
- **⚡ 추론 모델 지원**: DeepSeek-R1 및 Qwen3 같은 사고(Thinking) 모델을 완벽하게 지원합니다.
- **🔧 콘텐츠 변환**: 요약 및 인사이트 추출을 위한 강력하고 사용자 정의 가능한 작업 기능입니다.
- **🌐 종합 REST API**: 사용자 정의 통합을 위한 완전한 프로그래밍 방식 액세스 [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 선택적 비밀번호 보호**: 인증을 통해 공개 배포 환경을 안전하게 보호합니다.
- **📊 세밀한 컨텍스트 제어**: AI 모델과 공유할 내용을 정확하게 선택합니다.
- **📎 출처 표기**: 올바른 출처 표기와 함께 답변을 제공받습니다.


## 팟캐스트 기능

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 문서

### 시작하기
- **[📖 소개](docs/0-START-HERE/index.md)** - open-notebook이 제공하는 기능 알아보기
- **[⚡ OpenAI로 빠르게 시작하기](docs/0-START-HERE/quick-start-openai.md)** - 5분 만에 시작하고 실행하기
- **[🔧 설치](docs/1-INSTALLATION/index.md)** - 종합 설정 가이드
- **[🎯 완전한 로컬에서 실행하기](docs/0-START-HERE/quick-start-local.md)** - Ollama/LM Studio를 통한 완전한 프라이버시 보장

### 사용자 가이드
- **[📱 인터페이스 개요](docs/3-USER-GUIDE/interface-overview.md)** - 레이아웃 이해하기
- **[📚 노트북, 소스 및 노트](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - 연구 자료 체계화하기
- **[📄 소스 추가](docs/3-USER-GUIDE/adding-sources.md)** - 콘텐츠 유형 관리하기
- **[📝 노트 작업](docs/3-USER-GUIDE/working-with-notes.md)** - 노트 생성 및 관리하기
- **[💬 효과적인 채팅 방법](docs/3-USER-GUIDE/chat-effectively.md)** - AI와의 대화
- **[🔍 검색](docs/3-USER-GUIDE/search.md)** - 정보 찾기

### 고급 주제
- **[🎙️ 팟캐스트 생성](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - 전문적인 팟캐스트 만들기
- **[🔧 콘텐츠 변환](docs/3-USER-GUIDE/transformations.md)** - 콘텐츠 처리 사용자 정의하기
- **[🤖 AI 모델](docs/4-AI-PROVIDERS/index.md)** - AI 모델 설정
- **[🔌 MCP 통합](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop, VS Code 및 기타 MCP 클라이언트와 연결
- **[🔧 REST API 레퍼런스](docs/7-DEVELOPMENT/api-reference.md)** - 전체 API 문서
- **[🔐 보안](docs/5-CONFIGURATION/security.md)** - 비밀번호 보호 및 프라이버시
- **[🚀 배포](docs/1-INSTALLATION/index.md)** - 모든 시나리오를 위한 전체 배포 가이드
- **[🧭 비전 및 원칙](VISION.md)** - open-notebook의 정체성과 향후 방향성
- **[🛠️ 개발자 문서](docs/7-DEVELOPMENT/index.md)** - 아키텍처, 설정, 기여, 결정 기록

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🗺️ 로드맵

### 예정된 기능
- **실시간 프론트엔드 업데이트**: 더욱 부드러운 사용자 경험을 위한 실시간 UI 업데이트
- **비동기 처리**: 비동기 콘텐츠 처리를 통한 더 빠른 UI
- **노트북 간 소스 공유**: 프로젝트 간 연구 자료 재사용
- **북마크 통합**: 선호하는 북마크 앱과 연결

### 최근 완료된 항목 ✅
- **Next.js 프론트엔드**: 향상된 성능을 갖춘 모던 React 기반 프론트엔드
- **종합 REST API**: 모든 기능에 대한 완전한 프로그래밍 방식 액세스
- **멀티 모델 지원**: OpenAI, Anthropic, Ollama, LM Studio 등 18개 이상의 AI 공급자 지원
- **고급 팟캐스트 생성기**: 에피소드 프로필을 지원하는 전문적인 다중 화자 팟캐스트
- **콘텐츠 변환**: 콘텐츠 처리를 위한 강력하고 사용자 정의 가능한 작업
- **향상된 출처 표기**: 소스 인용을 위한 개선된 레이아웃 및 세밀한 제어
- **다중 채팅 세션**: 노트북 내에서 여러 대화 관리

제안된 기능 및 알려진 문제의 전체 목록은 [열린 이슈(Open Issues)](https://github.com/HariHaranDFX/open-notebook/issues)를 참고하세요.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📖 도움이 필요하신가요?
- **🤖 AI 설치 어시스턴트**: [open-notebook 설치를 돕기 위해 구축된 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)가 각 단계를 안내해 드립니다!
- **open-notebook이 처음이신가요?** [시작하기 가이드](docs/0-START-HERE/index.md)부터 시작하세요.
- **설치 도움이 필요하신가요?** [설치 가이드](docs/1-INSTALLATION/index.md)를 확인하세요.
- **실제 동작 모습을 보고 싶으신가요?** [빠른 시작 튜토리얼](docs/0-START-HERE/index.md)을 시도해 보세요.

## 🤝 커뮤니티 및 기여

### 커뮤니티 참여
- 💬 **[Discord 서버](https://discord.gg/37XJPXfz2w)** - 도움을 받고, 아이디어를 공유하며, 다른 사용자들과 소통하세요.
- 🐛 **[GitHub 이슈](https://github.com/HariHaranDFX/open-notebook/issues)** - 버그 신고 및 기능 요청
- ⭐ **저장소 스타(Star) 누르기** - 지지를 표하고 다른 사람들이 open-notebook을 발견할 수 있도록 도와주세요.

### 기여하기
기여를 환영합니다! 특히 다음 분야에서 도움을 찾고 있습니다:
- **프론트엔드 개발**: 모던 Next.js/React UI 개선 도움
- **테스트 및 버그 수정**: open-notebook을 더욱 안정적으로 만들기
- **기능 개발**: 가장 멋진 연구 도구를 함께 구축하기
- **문서화**: 가이드 및 튜토리얼 개선

**현재 기술 스택**: Python, FastAPI, Next.js, React, SurrealDB
**향후 로드맵**: 실시간 업데이트, 향상된 비동기 처리

[AI 지원 기여 가이드라인](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs)을 포함하여 [기여 가이드(Contributing Guide)](CONTRIBUTING.md)에서 시작 방법에 대한 자세한 정보를 확인하세요. 우리가 구축하는 것(그리고 거부하는 것)을 이해하려면 [VISION.md](VISION.md)를 읽어보세요.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📄 라이선스

open-notebook은 MIT 라이선스에 따라 라이선스가 부여됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.


**커뮤니티 지원**:
- 💬 [Discord 서버](https://discord.gg/37XJPXfz2w) - 도움을 받고, 아이디어를 공유하며, 사용들과 소통하세요.
- 🐛 [GitHub Issues](https://github.com/HariHaranDFX/open-notebook/issues) - 버그 신고 및 기능 요청
- 🌐 [Website](https://www.open-notebook.ai) - 프로젝트에 대해 자세히 알아보기

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/HariHaranDFX/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/HariHaranDFX/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HariHaranDFX/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/HariHaranDFX/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/HariHaranDFX/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/HariHaranDFX/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/HariHaranDFX/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/HariHaranDFX/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/HariHaranDFX/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/HariHaranDFX/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[product-screenshot]: images/screenshot.png
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
