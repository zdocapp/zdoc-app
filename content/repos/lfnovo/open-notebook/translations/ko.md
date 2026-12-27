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
  <a href="https://github.com/lfnovo/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google의 Notebook LM을 대체하는 오픈소스·프라이버시 중심 대안!
    <br /><strong>도움 요청, 워크플로 아이디어 공유, 기능 제안을 위해 <a href="https://discord.gg/37XJPXfz2w">Discord 서버</a>에 참여하세요!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>웹사이트 살펴보기 »</strong></a>
    <br />
    최신 소식은 <a href="https://x.com/lfnovo">X에서 @lfnovo</a>를 팔로우하세요
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 시작하기</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 사용자 가이드</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 기능</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 배포</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="lfnovo%2Fopen-notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations come from zdoc.app, which follows the current README automatically. Arabic and Turkish are hand-maintained under docs/i18n/ only because zdoc.app does not serve them; new languages are not added by hand (#1550). -->
  <a href="docs/i18n/ar/README.md" dir="rtl">العربية</a> |
  <a href="https://zdoc.app/de/lfnovo/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/lfnovo/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/lfnovo/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/lfnovo/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/lfnovo/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/lfnovo/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/lfnovo/open-notebook">Русский</a> | 
  <a href="docs/i18n/tr/README.md">Türkçe</a> |
  <a href="https://zdoc.app/zh/lfnovo/open-notebook">中文</a>
</div>

## 프라이빗하고 멀티 모델이며 100% 로컬 실행이 가능한 완전한 Notebook LM 대안

![새 노트북](docs/assets/asset_list.png)

인공지능이 주도하는 세상에서 스스로 사고하고 🧠 새로운 지식을 습득하는 능력 💡 은 소수의 특권이거나 단일 공급업체에 종속되어서는 안 됩니다.

**Open Notebook으로 할 수 있는 일:**
- 🔒 **데이터 통제권 확보** - 리서치 자료를 프라이빗하고 안전하게 보관
- 🤖 **AI 모델 자유 선택** - OpenAI, Anthropic, Google, Mistral, Ollama 및 모든 OpenAI 호환 서버(LM Studio, vLLM) 포함 20개 이상의 프로바이더 지원
- 📚 **멀티모달 콘텐츠 정리** - PDF, 동영상, 오디오, 웹페이지 등 다양한 자료 통합 관리
- 🎙️ **전문적인 팟캐스트 생성** - 고급 멀티 화자 팟캐스트 생성 지원
- 🔍 **지능형 검색** - 모든 콘텐츠에 걸친 전문 검색과 벡터 검색
- 💬 **컨텍스트 기반 채팅** - 내 리서치 자료를 바탕으로 한 AI 대화
- 🌐 **다국어 UI** - 영어, 아랍어, 벵골어, 카탈루냐어, 중국어(간체·번체), 프랑스어, 독일어, 히브리어, 인도네시아어, 이탈리아어, 일본어, 페르시아어, 폴란드어, 포르투갈어, 러시아어, 스페인어, 스웨덴어, 튀르키예어 지원

프로젝트에 대한 자세한 내용은 [https://www.open-notebook.ai](https://www.open-notebook.ai)에서 확인하세요.

---

## 🆚 Open Notebook vs Google Notebook LM

| 기능 | Open Notebook | Google Notebook LM | 장점 |
|---------|---------------|--------------------|-----------|
| **프라이버시 및 제어** | 셀프 호스팅, 내 데이터 | Google 클라우드 전용 | 완전한 데이터 주권 |
| **AI 프로바이더 선택** | 20개 이상 프로바이더, 클라우드 또는 로컬(OpenAI, Anthropic, Google, Ollama, LM Studio 등) | Google 모델 전용 | 유연성과 비용 최적화 |
| **팟캐스트 화자** | 커스텀 프로필을 갖춘 1~4명 | 2명 고정 | 압도적인 유연성 |
| **콘텐츠 변환** | 커스텀 및 내장 변환 | 제한된 옵션 | 무제한 처리 능력 |
| **API 접근** | 완전한 REST API | API 없음 | 완벽한 자동화 |
| **배포** | Docker, 클라우드 또는 로컬 | Google 호스팅 전용 | 어디서나 배포 가능 |
| **출처 인용** | 답변에 사용된 소스, 노트, 인사이트를 인용 | 출처 포함 종합 지원 | 리서치 신뢰성 확보 |
| **커스터마이징** | 오픈소스, 완전한 커스터마이징 | 폐쇄형 시스템 | 무제한 확장성 |
| **비용** | 사용한 AI 비용만 지불 | 무료 티어 + 월간 구독 | 투명하고 통제 가능한 비용 |

**왜 Open Notebook을 선택해야 할까요?**
- 🔒 **프라이버시 최우선**: 민감한 리서치 자료가 완전히 비공개로 유지됩니다
- 💰 **비용 통제**: 더 저렴한 AI 프로바이더를 선택하거나 Ollama로 로컬에서 실행할 수 있습니다
- 🎙️ **더 뛰어난 팟캐스트**: 2인 고정 심층 대담 형식을 넘어 완전한 대본 제어와 멀티 화자 유연성을 제공합니다
- 🔧 **무제한 커스터마이징**: 필요에 맞게 수정, 확장, 연동할 수 있습니다
- 🌐 **벤더 종속 없음**: 프로바이더를 자유롭게 전환하고 어디에나 배포하며 데이터를 직접 소유하세요

### 사용 기술

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 빠른 시작

### 사전 요구 사항
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS, Windows) 또는 Compose 플러그인이 포함된 Docker Engine (Linux)
- AI 프로바이더 API 키 또는 Ollama 같은 로컬 모델 서버. 설정 파일이 아니라 UI에서 직접 추가합니다.

### 1단계: docker-compose.yml 다운로드
```bash
mkdir open-notebook && cd open-notebook
curl -o docker-compose.yml https://raw.githubusercontent.com/lfnovo/open-notebook/main/docker-compose.yml
```

이 저장소의 공식 [docker-compose.yml](docker-compose.yml) 파일입니다. `surrealdb`(데이터베이스)와 `open_notebook`(UI, API 및 백그라운드 워커) 두 가지 서비스를 실행합니다.

### 2단계: 암호화 키 설정
`docker-compose.yml` 옆에 `.env` 파일을 만들고 `OPEN_NOTEBOOK_ENCRYPTION_KEY`에 직접 생성한 긴 무작위 비밀 값을 설정하세요(예: `openssl rand -hex 32`; [기타 방법](docs/1-INSTALLATION/docker-compose.md#step-2-set-your-encryption-key)). 제공되는 compose 파일은 `.env`에서 이 값을 읽어옵니다. `docker-compose.yml`의 해당 줄을 직접 수정하는 방법도 유효합니다. 이 키는 저장한 API 키를 암호화하므로 잘 보관하세요. 둘 다 설정하지 않으면 기존에 해당 플레이스홀더를 쓰던 설치 환경에 한해 `change-me-to-a-secret-string`으로 폴백됩니다. 기존 설치 환경의 이전 compose 파일에 사용자 지정 키가 있다면 파일을 교체하기 전에 그 키를 그대로 `.env`에 복사하고 새로 생성하지 마세요. 기본 폴백 값은 공개되어 있으므로 프로바이더 키를 저장하기 전에 반드시 교체하세요.

> **공유 네트워크나 서버인가요?** 기본 설정에서는 UI(`8502`)와 API(`5055`)가 모든 네트워크 인터페이스에 노출되며 비밀번호가 없습니다. 다른 기기에서 이 머신에 접근할 수 있다면 시작 전에 두 포트 줄을 `"127.0.0.1:8502:8502"`와 `"127.0.0.1:5055:5055"`로 변경하거나 같은 `.env` 파일에 `OPEN_NOTEBOOK_PASSWORD`를 설정하세요.

### 3단계: 서비스 시작
```bash
docker compose up -d
```

약 30초 기다린 후 **http://localhost:8502** 를 여세요.

### 4단계: AI 프로바이더 연결
1. 사이드바의 Manage 아래에서 **Models**를 엽니다.
2. 사용할 프로바이더(OpenAI, Anthropic, Google 등)를 찾아 **Add Configuration**을 클릭합니다.
3. 이름과 API 키를 입력한 뒤(Ollama 같은 로컬 프로바이더는 대신 **Base URL** 입력) **Add Configuration**을 클릭합니다.
4. 새 구성에서 **Test**를 클릭해 연결을 확인합니다.
5. **Models**를 클릭하고 **Model Type**을 선택한 뒤 추가할 모델을 체크하고 **Add**를 클릭합니다. 최소 1개의 **Language** 모델과 1개의 **Embedding** 모델을 추가하세요.
6. **Default Model Assignments** 아래에서 **Auto-assign Defaults**를 클릭합니다(또는 직접 모델을 선택합니다).

완료되었습니다! 노트북을 만들고 소스를 추가해 바로 대화를 시작해 보세요. 전체 안내: [프로바이더 연결하기](docs/4-AI-PROVIDERS/index.md#connect-a-provider).

> **API 키가 필요하신가요?** 다음에서 발급받을 수 있습니다:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/settings/keys) · [Google](https://aistudio.google.com/app/apikey) · [Groq](https://console.groq.com/keys)
>
> Anthropic과 Groq는 임베딩 모델을 제공하지 않으므로, 임베딩을 지원하는 프로바이더와 함께 구성하세요([지원 매트릭스](#provider-support-matrix) 참고).

> **무료 로컬 AI를 원하시나요?** [로컬 빠른 시작](docs/0-START-HERE/quick-start-local.md)(Docker의 Ollama)을 참고하세요.

---

### 📚 추가 설치 옵션

- **[Ollama로 로컬 AI 실행](docs/0-START-HERE/quick-start-local.md)** - API 비용 없이 로컬에서 모델 실행
- **[Docker Compose 가이드](docs/1-INSTALLATION/docker-compose.md)** - 설정, 백업, 업데이트, 원격 접속
- **[소스에서 실행 (개발자용)](docs/1-INSTALLATION/from-source.md)** - 개발 및 기여를 위한 구성
- **[전체 설치 가이드](docs/1-INSTALLATION/index.md)** - 모든 배포 시나리오 안내

---

### 📖 도움이 필요하신가요?

- **🤖 AI 설치 어시스턴트**: [설치를 도와주는 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 문제 해결**: [5분 문제 해결 가이드](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 커뮤니티 지원**: [Discord 서버](https://discord.gg/37XJPXfz2w)
- **🐛 이슈 제보**: [GitHub Issues](https://github.com/lfnovo/open-notebook/issues)

---

## 스타 히스토리

[![Star History Chart](https://star-history.dera.page/svg?repos=lfnovo/open-notebook&type=date&legend=top-left)](https://star-history.dera.page/#lfnovo/open-notebook&type=date&legend=top-left)


## 프로바이더 지원 매트릭스

[Esperanto](https://github.com/lfnovo/esperanto) 라이브러리 덕분에 아래 프로바이더들을 기본 지원합니다. 각 열은 프로바이더가 제공하는 모델 유형을 나타내며, 실제 사용 가능 여부는 계정에 따라 다릅니다.

| 프로바이더     | LLM 지원 | Embedding 지원 | Speech-to-Text | Text-to-Speech |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ✅             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| SiliconFlow  | ✅          | ❌               | ❌             | ❌             |
| Z.ai         | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |
| Anthropic Compatible | ✅          | ❌               | ❌             | ❌             |

*LM Studio 및 모든 OpenAI 호환 엔드포인트를 지원합니다. [oMLX](https://omlx.ai/)(Apple Silicon)는 네이티브 **oMLX** 프로바이더 사용을 권장합니다. 자세한 내용은 [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md)를 참고하세요.

## ✨ 주요 기능

### 핵심 기능
- **🔒 프라이버시 우선**: 셀프 호스팅이며, 로컬 모델 사용 시 어떤 데이터도 기기 밖으로 나가지 않습니다
- **🎯 멀티 노트북 구성**: 여러 리서치 프로젝트를 매끄럽게 관리
- **📚 범용 콘텐츠 지원**: PDF, 동영상, 오디오, 웹페이지, Office 문서 등
- **🤖 멀티 모델 AI 지원**: OpenAI, Anthropic, Ollama, Google, LM Studio 등 20개 이상의 프로바이더
- **🎙️ 전문 팟캐스트 생성**: Episode Profiles를 활용한 고급 멀티 화자 팟캐스트
- **🔍 지능형 검색**: 모든 콘텐츠에 대한 전문 검색 및 벡터 검색
- **💬 컨텍스트 인식 채팅**: 리서치 자료를 기반으로 한 AI 대화
- **📝 AI 보조 노트**: 인사이트를 자동 생성하거나 직접 노트를 작성

### 고급 기능
- **⚡ 추론 모델 지원**: DeepSeek-R1, Qwen3 같은 사고(thinking) 모델 완전 지원
- **🔧 콘텐츠 변환**: 요약 및 인사이트 추출을 위한 강력한 사용자 정의 액션
- **🌐 포괄적인 REST API**: 맞춤형 연동을 위한 완전한 프로그래밍 인터페이스 [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 선택적 비밀번호 보호**: 인증으로 공개 배포 환경 보호
- **📊 세밀한 컨텍스트 제어**: AI 모델과 공유할 내용을 정확히 선택
- **📎 출처 인용**: 정확한 출처가 표시된 답변 제공


## 팟캐스트 기능

[![팟캐스트 샘플 들어보기](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 문서

### 시작하기
- **[📖 소개](docs/0-START-HERE/index.md)** - Open Notebook이 제공하는 기능 살펴보기
- **[⚡ 클라우드 프로바이더 빠른 시작](docs/0-START-HERE/quick-start-cloud.md)** - 5분 만에 OpenAI, Anthropic, Google 등 연동
- **[🔧 설치](docs/1-INSTALLATION/index.md)** - 상세 설치 가이드
- **[🎯 완전 로컬 실행](docs/0-START-HERE/quick-start-local.md)** - Ollama/LM Studio로 완전 비공개 실행

### 사용자 가이드
- **[📱 인터페이스 개요](docs/3-USER-GUIDE/interface-overview.md)** - 화면 레이아웃 이해하기
- **[📚 노트북, 소스 및 노트](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - 리서치 체계적으로 정리하기
- **[📄 소스 추가](docs/3-USER-GUIDE/adding-sources.md)** - 콘텐츠 유형 관리
- **[📝 노트 활용](docs/3-USER-GUIDE/working-with-notes.md)** - 노트 작성 및 관리
- **[💬 효과적인 채팅](docs/3-USER-GUIDE/chat-effectively.md)** - AI와 효율적으로 대화하기
- **[🔍 검색](docs/3-USER-GUIDE/search.md)** - 정보 빠르게 찾기

### 고급 주제
- **[🎙️ 팟캐스트 생성](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - 전문 팟캐스트 제작하기
- **[🔧 콘텐츠 변환](docs/3-USER-GUIDE/transformations.md)** - 콘텐츠 처리 파이프라인 커스터마이징
- **[🤖 AI 프로바이더](docs/4-AI-PROVIDERS/index.md)** - 프로바이더 연결 및 기본 모델 설정
- **[🔌 MCP 연동](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop, VS Code 및 기타 MCP 클라이언트 연결
- **[🔧 REST API 레퍼런스](docs/7-DEVELOPMENT/api-reference.md)** - 전체 API 문서
- **[🔐 보안](docs/5-CONFIGURATION/security.md)** - 비밀번호 보호 및 프라이버시
- **[🚀 배포](docs/1-INSTALLATION/index.md)** - 모든 환경에 대한 배포 가이드
- **[🧭 비전 및 원칙](VISION.md)** - Open Notebook의 정체성과 나아갈 방향
- **[🛠️ 개발자 문서](docs/7-DEVELOPMENT/index.md)** - 아키텍처, 개발 환경 설정, 기여 방법, 의사결정 기록

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>

## 🗺️ 향후 방향

현재는 새로운 제품 영역을 확장하기 전에 모든 프로바이더와 배포 환경에서 핵심 경험(소스, 채팅, 검색, 노트, 팟캐스트)을 탄탄하게 다지는 데 집중하고 있습니다. 다중 사용자 지원, 새로운 출력 형식, MCP를 통해 Open Notebook을 조작하는 에이전트 등 더 큰 방향성은 [VISION.md](VISION.md#horizon)의 **Horizon** 섹션에 정리되어 있습니다. 이는 방향성이며 일정이 확정된 약속은 아닙니다.

제안된 기능과 제품 아이디어는 [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions/categories/ideas)에서, 알려진 버그와 승인된 작업은 [open Issues](https://github.com/lfnovo/open-notebook/issues)에서 확인할 수 있습니다. 최근 변경 사항은 [CHANGELOG](CHANGELOG.md)에 기록되어 있습니다.

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


## 📖 도움이 필요하신가요?
- **🤖 AI 설치 어시스턴트**: [Open Notebook 설치를 도와주는 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)가 각 단계를 친절히 안내해 드립니다!
- **Open Notebook이 처음이신가요?** [시작 가이드](docs/0-START-HERE/index.md)부터 읽어보세요
- **설치에 도움이 필요하신가요?** [설치 가이드](docs/1-INSTALLATION/index.md)를 확인하세요
- **직접 동작을 보고 싶으신가요?** [빠른 시작 튜토리얼](docs/0-START-HERE/index.md)을 따라 해보세요

## 🤝 커뮤니티 및 기여

### 커뮤니티 참여
- 💬 **[Discord 서버](https://discord.gg/37XJPXfz2w)** - 도움을 받고 아이디어를 공유하며 다른 사용자와 교류하세요
- 𝕏 **[X에서 @lfnovo 팔로우](https://x.com/lfnovo)** - 메인테이너가 전하는 프로젝트 업데이트와 소식
- 💡 **[GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions)** - 질문하고 기능, 제품 방향, 디자인, 아키텍처 논의에 참여하세요
- 🐛 **[GitHub Issues](https://github.com/lfnovo/open-notebook/issues)** - 재현 가능한 버그를 제보하고 승인된 작업을 찾아보세요
- ⭐ **이 저장소에 스타 남기기** - 프로젝트에 응원을 보내고 더 많은 사람들이 Open Notebook을 발견할 수 있게 도와주세요

### 기여하기
기여를 언제나 환영합니다! 특히 다음 분야에서 도움을 기다리고 있습니다:
- **프론트엔드 개발**: 최신 Next.js/React UI 개선
- **테스트 및 버그 수정**: Open Notebook의 안정성 강화
- **기능 개발**: 최고의 리서치 도구를 함께 만들기
- **문서화**: 가이드 및 튜토리얼 개선

**현재 기술 스택**: Python, FastAPI, Next.js, React, SurrealDB

시작하는 자세한 방법은 [Contributing Guide](CONTRIBUTING.md)와 [AI 보조 기여 가이드라인](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs)을 참고하세요. 우리가 무엇을 만들고 무엇을 만들지 않는지 이해하려면 [VISION.md](VISION.md)를 읽어보세요.

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


## 📄 라이선스

Open Notebook은 MIT 라이선스로 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.


**커뮤니티 지원**:
- 💬 [Discord 서버](https://discord.gg/37XJPXfz2w) - 도움 요청, 아이디어 공유, 사용자 교류
- 𝕏 [X에서 @lfnovo 팔로우](https://x.com/lfnovo) - 메인테이너의 프로젝트 업데이트 및 소식
- 💡 [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions) - 질문 및 아이디어 구체화
- 🐛 [GitHub Issues](https://github.com/lfnovo/open-notebook/issues) - 재현 가능한 버그 제보 및 승인된 작업 확인
- 🌐 [웹사이트](https://www.open-notebook.ai) - 프로젝트 자세히 알아보기

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/lfnovo/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/lfnovo/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/lfnovo/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/lfnovo/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/lfnovo/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/lfnovo/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/lfnovo/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/lfnovo/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/lfnovo/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/lfnovo/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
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
