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
  <a href="https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google의 Notebook LM을 대체하는 오픈소스 프라이버시 중심 대안!
    <br /><strong>도움을 받거나 워크플로우 아이디어를 공유하고 기능을 제안하려면 <a href="https://discord.gg/37XJPXfz2w">Discord 서버</a>에 참여하세요!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>웹사이트 방문하기 »</strong></a>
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
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="myhearwillgoon/Open-notebook-Knowledge-Base | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/myhearwillgoon/Open-notebook-Knowledge-Base">Deutsch</a> | 
  <a href="https://zdoc.app/es/myhearwillgoon/Open-notebook-Knowledge-Base">Español</a> | 
  <a href="https://zdoc.app/fr/myhearwillgoon/Open-notebook-Knowledge-Base">français</a> | 
  <a href="https://zdoc.app/ja/myhearwillgoon/Open-notebook-Knowledge-Base">日本語</a> | 
  <a href="https://zdoc.app/ko/myhearwillgoon/Open-notebook-Knowledge-Base">한국어</a> | 
  <a href="https://zdoc.app/pt/myhearwillgoon/Open-notebook-Knowledge-Base">Português</a> | 
  <a href="https://zdoc.app/ru/myhearwillgoon/Open-notebook-Knowledge-Base">Русский</a> | 
  <a href="https://zdoc.app/zh/myhearwillgoon/Open-notebook-Knowledge-Base">中文</a>
</div>

## 프라이빗하고, 멀티 모델을 지원하며, 100% 로컬에서 실행되는 완전한 기능의 Notebook LM 대안

![New Notebook](docs/assets/asset_list.png)

인공지능이 지배하는 세상에서, 스스로 생각하고 🧠 새로운 지식을 습득할 수 있는 능력 💡은 소수만의 특권이어서는 안 되며 단일 공급업체에 종속되어서도 안 됩니다.

**Open Notebook이 제공하는 기능:**
- 🔒 **데이터 통제권 확보** - 리서치 자료를 프라이빗하고 안전하게 유지
- 🤖 **AI 모델 자유 선택** - OpenAI, Anthropic, Ollama, LM Studio 등 16개 이상의 제공업체 지원
- 📚 **멀티모달 콘텐츠 정리** - PDF, 동영상, 오디오, 웹페이지 등 다양한 자료 통합 관리
- 🎙️ **전문적인 팟캐스트 생성** - 고급 멀티 스피커 팟캐스트 생성 기능
- 🔍 **지능형 검색** - 모든 콘텐츠에 대한 전문(full-text) 검색 및 벡터 검색
- 💬 **컨텍스트 기반 채팅** - 내 리서치 자료를 바탕으로 한 AI 대화
- 🌐 **다국어 UI** - 영어, 포르투갈어, 중국어(간체 및 번체), 일본어, 러시아어 지원

프로젝트에 대한 자세한 내용은 [https://www.open-notebook.ai](https://www.open-notebook.ai)에서 확인하세요.

---

## 🆚 Open Notebook vs Google Notebook LM

| 기능 | Open Notebook | Google Notebook LM | 장점 |
|------|---------------|--------------------|------|
| **프라이버시 및 제어** | 셀프 호스팅, 내 데이터 | Google 클라우드 전용 | 완전한 데이터 주권 |
| **AI 제공업체 선택** | 16개 이상 제공업체 (OpenAI, Anthropic, Ollama, LM Studio 등) | Google 모델만 지원 | 유연성 및 비용 최적화 |
| **팟캐스트 화자** | 커스텀 프로필을 갖춘 1~4명 화자 | 2명 화자만 지원 | 극대화된 유연성 |
| **콘텐츠 변환** | 사용자 지정 및 기본 제공 | 제한된 옵션 | 무제한 처리 역량 |
| **API 접근** | 완전한 REST API | API 없음 | 완전한 자동화 |
| **배포** | Docker, 클라우드 또는 로컬 | Google 호스팅 전용 | 어디서나 배포 가능 |
| **인용(Citations)** | 기본 참조 (개선 예정) | 출처 포함 포괄적 인용 | 리서치 무결성 |
| **커스터마이징** | 오픈소스, 완전한 커스터마이징 | 폐쇄형 시스템 | 무제한 확장성 |
| **비용** | AI 사용량에 대해서만 지불 | 무료 티어 + 월간 구독 | 투명하고 통제 가능한 비용 |

**왜 Open Notebook을 선택해야 할까요?**
- 🔒 **프라이버시 최우선**: 민감한 리서치 자료가 완전히 비공개로 유지됩니다
- 💰 **비용 절감**: 더 저렴한 AI 제공업체를 선택하거나 Ollama로 로컬 실행할 수 있습니다
- 🎙️ **더 나은 팟캐스트**: 제한적인 2인 심층 분석 형식 대신 스크립트를 완전히 제어하고 다중 화자를 유연하게 구성할 수 있습니다
- 🔧 **무제한 커스터마이징**: 필요에 따라 수정, 확장 및 통합할 수 있습니다
- 🌐 **벤더 종속 없음**: 제공업체를 자유롭게 전환하고 어디에나 배포하며 데이터 소유권을 유지하세요

### 기술 스택

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 빠른 시작 (2분)

### 사전 요구사항
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) 설치
- 이게 전부입니다! (API 키는 나중에 UI에서 설정합니다)

### 1단계: docker-compose.yml 받기

**옵션 A:** 직접 다운로드
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/myhearwillgoon/Open-notebook-Knowledge-Base/main/docker-compose.yml
```

**옵션 B:** 수동으로 파일 생성
아래 내용을 `docker-compose.yml`이라는 새 파일에 복사하세요:

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    command: start --log info --user root --pass root rocksdb:/mydata/mydatabase.db
    user: root
    ports:
      - "8000:8000"
    volumes:
      - ./surreal_data:/mydata
    restart: always

  open_notebook:
    image: lfnovo/open_notebook:v1-latest
    ports:
      - "8502:8502"
      - "5055:5055"
    environment:
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=root
      - SURREAL_PASSWORD=root
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
```

### 2단계: 암호화 키 설정
`docker-compose.yml`을 편집하여 다음 줄을 변경하세요:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
원하는 비밀 값으로 변경합니다(예: `my-super-secret-key-123`).

### 3단계: 서비스 시작
```bash
docker compose up -d
```

15~20초 기다린 후 브라우저에서 여세요: **http://localhost:8502**

> **연결 URL:**
> - **Web UI**: http://localhost:8502 (메인 애플리케이션 인터페이스)
> - **REST API**: http://localhost:5055 (프로그래밍 방식 접근 및 API 문서)

### 4단계: AI 제공업체 구성
1. **Settings** → **API Keys**로 이동합니다
2. **Add Credential**을 클릭합니다
3. 제공업체(OpenAI, Anthropic, Google 등)를 선택합니다
4. API 키를 붙여넣고 **Save**를 클릭합니다
5. **Test Connection** → **Discover Models** → **Register Models**를 클릭합니다

완료되었습니다! 이제 첫 번째 노트북을 만들 준비가 되었습니다.

> **API 키가 필요하신가요?** 다음에서 발급받을 수 있습니다:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (무료 티어 제공)

> **무료 로컬 AI를 원하시나요?** Ollama 설정은 [examples/docker-compose-ollama.yml](examples/)을 참고하세요

---

### 📚 추가 설치 옵션

- **[다른 컴퓨터에서 실행하기](docs/1-INSTALLATION/run-from-zero.md)** - 새 머신을 위한 처음부터 시작 스크립트
- **[Ollama와 함께 사용하기 (무료 로컬 AI)](examples/docker-compose-ollama.yml)** - API 비용 없이 로컬에서 모델 실행
- **[소스 코드에서 실행 (개발자용)](docs/1-INSTALLATION/from-source.md)** - 개발 및 기여용
- **[전체 설치 가이드](docs/1-INSTALLATION/index.md)** - 모든 배포 시나리오 안내

---

### 📖 도움이 필요하신가요?

- **🤖 AI 설치 도우미**: [설치를 도와주는 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 문제 해결**: [5분 문제 해결 가이드](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 커뮤니티 지원**: [Discord 서버](https://discord.gg/37XJPXfz2w)
- **🐛 이슈 제보**: [GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)](https://www.star-history.com/#myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)


## 제공업체 지원 매트릭스

[Esperanto](https://github.com/lfnovo/esperanto) 라이브러리 덕분에 다음 제공업체들을 즉시 지원합니다!

| 제공업체     | LLM 지원 | 임베딩 지원 | 음성-텍스트 (STT) | 텍스트-음성 (TTS) |
|--------------|----------|-------------|-------------------|-------------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ❌             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ❌             | ❌             |
| Mistral      | ✅          | ✅               | ❌             | ❌             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ❌             |
| OpenRouter   | ✅          | ❌               | ❌             | ❌             |
| OpenAI 호환* | ✅          | ❌               | ❌             | ❌             |

*LM Studio 및 모든 OpenAI 호환 엔드포인트 지원

## ✨ 주요 기능

### 핵심 역량
- **🔒 프라이버시 최우선**: 클라우드 의존 없이 데이터가 내 통제하에 유지됩니다
- **🎯 멀티 노트북 구성**: 여러 리서치 프로젝트를 매끄럽게 관리
- **📚 범용 콘텐츠 지원**: PDF, 동영상, 오디오, 웹페이지, Office 문서 등
- **🤖 멀티 모델 AI 지원**: OpenAI, Anthropic, Ollama, Google, LM Studio 등 16개 이상의 제공업체
- **🎙️ 전문적인 팟캐스트 생성**: Episode Profiles를 활용한 고급 멀티 스피커 팟캐스트
- **🔍 지능형 검색**: 모든 콘텐츠에 대한 전문 검색 및 벡터 검색
- **💬 컨텍스트 인식 채팅**: 리서치 자료를 기반으로 한 AI 대화
- **📝 AI 보조 노트**: 인사이트를 자동 생성하거나 직접 노트를 작성

### 고급 기능
- **⚡ 추론 모델 지원**: DeepSeek-R1 및 Qwen3와 같은 사고(thinking) 모델 완벽 지원
- **🔧 콘텐츠 변환**: 요약 및 인사이트 추출을 위한 강력한 사용자 지정 작업
- **🌐 포괄적인 REST API**: 커스텀 통합을 위한 완전한 프로그래밍 접근 지원 [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 선택적 비밀번호 보호**: 인증을 통해 공개 배포 환경 보호
- **📊 세밀한 컨텍스트 제어**: AI 모델과 공유할 내용을 정확하게 선택
- **📎 인용**: 적절한 출처 인용이 포함된 답변 제공


## 팟캐스트 기능

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 문서

### 시작하기
- **[📖 소개](docs/0-START-HERE/index.md)** - Open Notebook이 제공하는 기능 알아보기
- **[⚡ 빠른 시작](docs/0-START-HERE/quick-start.md)** - 5분 만에 시작하기
- **[🔧 설치](docs/1-INSTALLATION/index.md)** - 종합 설정 가이드
- **[🎯 첫 번째 노트북](docs/0-START-HERE/first-notebook.md)** - 단계별 튜토리얼

### 사용자 가이드
- **[📱 인터페이스 개요](docs/3-USER-GUIDE/interface-overview.md)** - 화면 레이아웃 이해하기
- **[📚 노트북](docs/3-USER-GUIDE/notebooks.md)** - 리서치 정리하기
- **[📄 소스](docs/3-USER-GUIDE/sources.md)** - 콘텐츠 유형 관리하기
- **[📝 노트](docs/3-USER-GUIDE/notes.md)** - 노트 생성 및 관리
- **[💬 채팅](docs/3-USER-GUIDE/chat.md)** - AI와 대화하기
- **[🔍 검색](docs/3-USER-GUIDE/search.md)** - 정보 찾기

### 고급 주제
- **[🎙️ 팟캐스트 생성](docs/2-CORE-CONCEPTS/podcasts.md)** - 전문적인 팟캐스트 제작하기
- **[🔧 콘텐츠 변환](docs/2-CORE-CONCEPTS/transformations.md)** - 콘텐츠 처리 방식 커스터마이징
- **[🤖 AI 모델](docs/4-AI-PROVIDERS/index.md)** - AI 모델 설정
- **[🔌 MCP 통합](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop, VS Code 및 기타 MCP 클라이언트와 연결
- **[🔧 REST API 레퍼런스](docs/7-DEVELOPMENT/api-reference.md)** - 전체 API 문서
- **[🔐 보안](docs/5-CONFIGURATION/security.md)** - 비밀번호 보호 및 프라이버시
- **[🚀 배포](docs/1-INSTALLATION/index.md)** - 모든 시나리오를 위한 전체 배포 가이드

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>

## 🗺️ 로드맵

### 향후 기능
- **실시간 프론트엔드 업데이트**: 더욱 부드러운 경험을 위한 실시간 UI 업데이트
- **비동기 처리**: 비동기 콘텐츠 처리를 통한 더 빠른 UI
- **노트북 간 소스 공유**: 프로젝트 간 리서치 자료 재사용
- **북마크 통합**: 즐겨 쓰는 북마크 앱과 연동

### 최근 완료됨 ✅
- **Next.js 프론트엔드**: 향상된 성능을 갖춘 최신 React 기반 프론트엔드
- **포괄적인 REST API**: 모든 기능에 대한 완전한 프로그래밍 방식 접근
- **멀티 모델 지원**: OpenAI, Anthropic, Ollama, LM Studio 등 16개 이상의 AI 제공업체
- **고급 팟캐스트 생성기**: Episode Profiles를 갖춘 전문 멀티 스피커 팟캐스트
- **콘텐츠 변환**: 콘텐츠 처리를 위한 강력한 사용자 지정 가능 작업
- **향상된 인용 기능**: 개선된 레이아웃 및 출처 인용에 대한 세밀한 제어
- **다중 채팅 세션**: 노트북 내에서 여러 대화 관리

제안된 기능과 알려진 문제의 전체 목록은 [열린 이슈](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)에서 확인하세요.

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


## 📖 도움이 필요하신가요?
- **🤖 AI 설치 도우미**: [Open Notebook 설치를 돕기 위해 제작된 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)가 각 단계를 안내해 드립니다!
- **Open Notebook이 처음이신가요?** [시작 가이드](docs/0-START-HERE/index.md)로 시작하세요
- **설치에 도움이 필요하신가요?** [설치 가이드](docs/1-INSTALLATION/index.md)를 확인하세요
- **실제로 동작하는 모습을 보고 싶으신가요?** [빠른 시작 튜토리얼](docs/0-START-HERE/quick-start.md)을 따라 해보세요

## 🤝 커뮤니티 및 기여

### 커뮤니티 참여
- 💬 **[Discord 서버](https://discord.gg/37XJPXfz2w)** - 도움을 받고 아이디어를 공유하며 다른 사용자와 소통하세요
- 🐛 **[GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)** - 버그 제보 및 기능 요청
- ⭐ **저장소에 Star 누르기** - 응원을 표현하고 다른 사람들이 Open Notebook을 발견할 수 있도록 도와주세요

### 기여하기
기여를 환영합니다! 특히 다음 분야에서의 도움을 기다리고 있습니다:
- **프론트엔드 개발**: 최신 Next.js/React UI 개선 지원
- **테스트 및 버그 수정**: Open Notebook을 더욱 견고하게 만들기
- **기능 개발**: 가장 멋진 리서치 도구를 함께 구축하기
- **문서화**: 가이드 및 튜토리얼 개선

**현재 기술 스택**: Python, FastAPI, Next.js, React, SurrealDB
**향후 로드맵**: 실시간 업데이트, 향상된 비동기 처리

시작하는 방법에 대한 자세한 내용은 [기여 가이드](CONTRIBUTING.md)를 참조하세요.

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


## 📄 라이선스

Open Notebook은 MIT 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.


**커뮤니티 지원**:
- 💬 [Discord 서버](https://discord.gg/37XJPXfz2w) - 도움을 받고 아이디어를 공유하며 사용자들과 소통하세요
- 🐛 [GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues) - 버그 제보 및 기능 요청
- 🌐 [웹사이트](https://www.open-notebook.ai) - 프로젝트에 대해 더 알아보기

<p align="right">(<a href="#readme-top">맨 위로</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[contributors-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[forks-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/network/members
[stars-shield]: https://img.shields.io/github/stars/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[stars-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/stargazers
[issues-shield]: https://img.shields.io/github/issues/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[issues-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues
[license-shield]: https://img.shields.io/github/license/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[license-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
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
