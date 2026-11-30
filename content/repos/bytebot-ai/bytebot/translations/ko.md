<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot: 오픈소스 AI 데스크톱 에이전트

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**당신을 위해 작업을 완수할 수 있는 자신만의 컴퓨터를 가진 AI**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 웹사이트](https://bytebot.ai) • [📚 문서](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## 데스크톱 에이전트란 무엇인가요?

데스크톱 에이전트는 자신만의 컴퓨터를 가진 AI입니다. 브라우저 전용 에이전트나 기존 RPA 도구와 달리, Bytebot은 다음과 같은 작업을 수행할 수 있는 완전한 가상 데스크톱을 제공합니다:

- 모든 애플리케이션 사용(브라우저, 이메일 클라이언트, 오피스 도구, IDE)
- 자체 파일 시스템으로 파일 다운로드 및 정리
- 비밀번호 관리자를 사용하여 웹사이트 및 애플리케이션 로그인
- 문서, PDF 및 스프레드시트 읽기 및 처리
- 여러 프로그램에 걸친 복잡한 다단계 워크플로우 완료

화면을 보고, 마우스를 움직이고, 키보드로 입력하며 사람처럼 작업을 완수하는 자신만의 컴퓨터를 가진 가상 직원이라고 생각하면 됩니다.

## 왜 AI에게 자신만의 컴퓨터를 제공해야 하나요?

AI가 완전한 데스크톱 환경에 접근할 수 있게 되면, 브라우저 전용 에이전트나 API 연동으로는 불가능한 역량이 열립니다:

### 완전한 작업 자율성

Bytebot에게 "공급업체 포털에서 모든 청구서를 다운로드해 폴더에 정리해 줘" 같은 작업을 지시하면 다음과 같이 수행합니다:

- 브라우저 열기
- 각 포털로 이동
- 인증 처리(비밀번호 관리자를 통한 2FA 포함)
- 로컬 파일 시스템에 파일 다운로드
- 폴더에 파일 정리

### 문서 처리

Bytebot의 데스크톱에 파일을 직접 업로드하면 다음을 수행할 수 있습니다:

- 전체 PDF를 컨텍스트로 읽기
- 복잡한 문서에서 데이터 추출
- 여러 파일 간의 정보 교차 참조
- 분석 결과를 바탕으로 새 문서 생성
- API가 접근할 수 없는 형식 처리

### 실제 애플리케이션 사용

Bytebot은 웹 인터페이스에 국한되지 않습니다. 다음이 가능합니다:

- 텍스트 편집기, VS Code 또는 이메일 클라이언트 같은 데스크톱 애플리케이션 사용
- 스크립트 및 명령줄 도구 실행
- 필요에 따라 새 소프트웨어 설치
- 특정 워크플로우에 맞게 애플리케이션 구성

## 빠른 시작

### 2분 만에 배포하기

**옵션 1: Railway (가장 쉬움)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

클릭하고 AI 제공업체의 API 키를 추가하기만 하면 됩니다.

**옵션 2: Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[전체 배포 가이드 →](https://docs.bytebot.ai/quickstart)

## 작동 방식

Bytebot은 네 가지 통합 구성 요소로 이루어져 있습니다:

1. **가상 데스크톱**: 애플리케이션이 사전 설치된 완전한 Ubuntu Linux 환경
2. **AI 에이전트**: 작업을 이해하고 데스크톱을 제어하여 작업을 완수
3. **작업 인터페이스**: 작업을 생성하고 Bytebot의 작업을 지켜보는 웹 UI
4. **API**: 프로그래밍 방식의 작업 생성 및 데스크톱 제어를 위한 REST 엔드포인트

### 주요 기능

- **자연어 작업**: 해야 할 일을 설명하기만 하면 됩니다
- **파일 업로드**: Bytebot이 처리할 수 있도록 작업에 파일을 드롭
- **실시간 데스크톱 보기**: Bytebot이 작업하는 모습을 실시간으로 확인
- **제어권 인수(Takeover) 모드**: 도움이 필요하거나 무언가를 설정해야 할 때 제어권 인수
- **비밀번호 관리자 지원**: 자동 인증을 위해 1Password, Bitwarden 등 설치 가능
- **영구 환경**: 프로그램을 설치하면 향후 작업에서도 계속 사용 가능

## 작업 예시

### 기본 예시

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### 문서 처리

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### 다중 애플리케이션 워크플로우

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## 프로그래밍 방식 제어

### API를 통한 작업 생성

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### 직접 데스크톱 제어

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[전체 API 문서 →](https://docs.bytebot.ai/api-reference/introduction)

## 데스크톱 에이전트 설정하기

### 1. Bytebot 배포

위의 배포 방법 중 하나를 사용하여 Bytebot을 실행합니다.

### 2. 데스크톱 구성

UI의 Desktop 탭을 사용하여 다음을 수행합니다:

- 필요한 추가 프로그램 설치
- 인증을 위한 비밀번호 관리자 설정
- 선호도에 맞게 애플리케이션 구성
- Bytebot이 접근해야 하는 웹사이트에 로그인

### 3. 작업 지시 시작

자연어로 작업을 생성하고 구성된 데스크톱을 사용하여 Bytebot이 작업을 완수하는 모습을 지켜보세요.

## 활용 사례

### 비즈니스 프로세스 자동화

- 송장 처리 및 데이터 추출
- 다중 시스템 데이터 동기화
- 여러 소스를 활용한 보고서 생성
- 플랫폼 전반의 규정 준수 확인

### 개발 및 테스트

- 자동화된 UI 테스트
- 크로스 브라우저 호환성 확인
- 스크린샷이 포함된 문서 생성
- 코드 배포 검증

### 리서치 및 분석

- 웹사이트 전반의 경쟁 분석
- 여러 소스에서 데이터 수집
- 문서 분석 및 요약
- 시장 조사 자료 취합

## 아키텍처

Bytebot의 구성 요소:

- **데스크톱**: XFCE, Firefox, VS Code 및 기타 도구가 포함된 Ubuntu 22.04
- **에이전트**: AI와 데스크톱 작업을 조율하는 NestJS 서비스
- **UI**: 작업 관리를 위한 Next.js 애플리케이션
- **AI 지원**: Anthropic Claude, OpenAI GPT, Google Gemini와 호환
- **배포**: 손쉬운 셀프 호스팅을 위한 Docker 컨테이너

## 왜 셀프 호스팅인가요?

- **데이터 프라이버시**: 모든 것이 자체 인프라에서 실행됩니다
- **완전한 제어**: 필요에 맞게 데스크톱 환경을 커스터마이징
- **제한 없음**: 플랫폼 제한 없이 자체 AI API 키 사용
- **유연성**: 원하는 소프트웨어를 설치하고 모든 시스템에 접근 가능

## 고급 기능

### 다중 AI 제공업체

[LiteLLM 연동](https://docs.bytebot.ai/deployment/litellm)을 통해 모든 AI 제공업체를 사용하세요:

- Azure OpenAI
- AWS Bedrock
- Ollama를 통한 로컬 모델
- 100개 이상의 기타 제공업체

### 엔터프라이즈 배포

Helm으로 Kubernetes에 배포:

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[엔터프라이즈 배포 가이드 →](https://docs.bytebot.ai/deployment/helm)

## 커뮤니티 및 지원

- **Discord**: 도움과 토론을 위해 [커뮤니티에 참여](https://discord.com/invite/d9ewZkWPTP)하세요
- **문서**: [docs.bytebot.ai](https://docs.bytebot.ai)의 포괄적인 가이드
- **GitHub Issues**: 버그 신고 및 기능 요청

## 기여하기

기여를 환영합니다! 다음과 같은 어떤 기여든 좋습니다:

- 🐛 버그 수정
- ✨ 새로운 기능
- 📚 문서 개선
- 🌐 번역

참여 방법:

1. 먼저 기존 [이슈](https://github.com/bytebot-ai/bytebot/issues)를 확인하세요
2. 주요 변경 사항을 논의하려면 이슈를 열어주세요
3. 명확한 설명과 함께 PR을 제출하세요
4. 아이디어를 논의하려면 [Discord](https://discord.com/invite/d9ewZkWPTP)에 참여하세요

## 라이선스

Bytebot은 Apache 2.0 라이선스하에 오픈 소스로 공개되어 있습니다.

---

<div align="center">

**AI에게 자신만의 컴퓨터를 주세요. 무엇을 할 수 있는지 확인해 보세요.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>[Tantl Labs](https://tantl.com)와 오픈소스 커뮤니티가 구축</sub>

</div>
