<div align="center">

<h1>Dish AI Commit Gen</h1>

AI 기술을 활용하여 표준화된 Git/SVN 커밋 메시지를 생성하는 강력한 VSCode 확장 프로그램입니다. 지능형 코드 분석 및 시맨틱 인덱싱 기능을 통해 다양한 AI 제공업체를 지원합니다.

[버그 신고][github-issues-link] · [기능 요청][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **왜 우리를 선택해야 할까요?** 다른 AI 커밋 도구와 비교하여 가장 포괄적인 AI 제공업체 지원, 선구적인 시맨틱 코드 분석, 다차원 지능형 생성 기능을 제공하여 개발자에게 최고의 선택이 됩니다.

## 🚀 핵심 기능 개요

- **AI 기반 커밋 생성**: 컨텍스트 인식 분석을 통해 코드 변경 사항에서 지능적으로 커밋 메시지 생성
- **다중 VCS 지원**: Git 및 SVN 버전 관리 시스템 모두에서 작동
- **20개 이상의 AI 제공업체**: OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI 등 지원(무료 옵션, Ollama 로컬 배포, Azure OpenAI, Vertex AI, Cloudflare Workers AI 같은 엔터프라이즈 솔루션 포함)
- **시맨틱 코드 분석**: Tree-sitter + Qdrant 벡터 데이터베이스를 사용하여 커밋 메시지 생성을 위한 정확한 컨텍스트 제공
- **다국어 지원**: 영어, 중국어를 포함한 19개 언어 지원
- **표준화된 커밋 형식**: 지능형 이모지 매칭과 함께 Conventional Commits 사양 준수
- **PR 요약 생성**: 커밋 기록을 기반으로 PR 제목과 설명 자동 생성
- **브랜치 이름 생성**: 요구 사항 또는 코드 변경 사항에 따른 스마트 브랜치 네이밍
- **주간 보고서 생성**: AI 기반 업무 요약 및 진행 상황 추적
- **코드 리뷰**: 상세한 피드백을 제공하는 AI 지원 코드 리뷰
- **대화형 채팅 인터페이스**: 자연어를 통한 실시간 커밋 생성
- **동적 설정 UI**: 스키마 기반으로 자동 생성되는 구성 인터페이스
- **다중 저장소 지원**: 단일 워크스페이스에서 여러 저장소 처리

## 🎯 경쟁 제품 대비 고유한 장점

### 1. **가장 포괄적인 AI 제공업체 지원**
- 무료 옵션을 포함한 10개 이상의 주요 AI 서비스 지원
- 다양한 시나리오 요구를 충족하기 위해 클릭 한 번으로 서로 다른 AI 모델 간 전환 가능

### 2. **지능형 시맨틱 분석**
- tree-sitter 기반의 선구적인 코드 시맨틱 인덱싱
- 코드 변경 사항에 대한 보다 정확한 이해 및 컨텍스트 분석 제공

### 3. **다차원 지능형 생성**
- 커밋 메시지 생성뿐만 아니라 PR 요약, 브랜치 이름, 주간 보고서도 지원
- 개발자 문서화 요구를 위한 원스톱 솔루션

### 4. **엔터프라이즈급 기능**
- SVN 및 Git 버전 관리 시스템 모두 지원
- 팀 협업에 적합한 동적 구성 인터페이스
- 포괄적인 오류 처리 및 사용자 피드백 메커니즘

## ✨ 새로운 기능

- **PR 요약 생성**: Git 커밋 기록을 기반으로 PR 제목과 설명을 자동으로 생성합니다.
- **코드 시맨틱 인덱싱 및 검색**: `tree-sitter`와 벡터 데이터베이스(Qdrant)를 활용하여 코드베이스를 시맨틱하게 인덱싱하고, 커밋 메시지 생성 및 코드 리뷰를 위한 더욱 풍부한 컨텍스트를 제공합니다.
- **Function Calling 모드**: AI의 function-calling 기능을 통해 구조화된 커밋 메시지를 생성하는 실험적 기능입니다.
- **동적 설정 UI**: 플러그인의 설정 인터페이스가 이제 구성 정의에 따라 동적으로 생성되어 더욱 유연하고 상세한 옵션을 제공합니다.

## 기능

### 🤖 포괄적인 AI 제공업체 지원

본 확장 프로그램은 20개 이상의 AI 제공업체를 지원하여 가장 포괄적인 AI 기반 커밋 메시지 생성 도구로 자리매김하고 있습니다:

| 카테고리 | 제공업체 | 주요 기능 | 추천 대상 |
|----------|-----------|--------------|----------|
| **프리미엄 AI** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | 최고 품질, 최신 모델 | 프로덕션 환경, 고품질 요구 사항 |
| **로컬 배포** | Ollama, LM Studio | 100개 이상의 오픈소스 모델, 완벽한 프라이버시 | 데이터 민감 환경, 오프라인 사용 |
| **VSCode 통합** | GitHub Copilot | 내장 VSCode AI 서비스 | Copilot 구독자 |
| **중국 AI 서비스** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | 뛰어난 중국어 처리, 엔터프라이즈 지원 | 중국어 사용자, 엔터프라이즈 애플리케이션 |
| **글로벌 서비스** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | 글로벌 지원, 다양한 모델 옵션 | 글로벌 팀, 모델 유연성 |
| **엔터프라이즈 솔루션** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | 엔터프라이즈급 보안 및 규정 준수 | 대규모 조직, 규정 준수 요구 사항 |
| **오픈소스** | Together AI, X.AI (Grok), Groq, Prem AI | 비용 효율적, 커뮤니티 주도 | 예산 친화적 사용자, 오픈소스 프로젝트 |

#### 🆓 무료 AI 모델

- **Zhipu AI (GLM-4-Flash)**: 월간 고정 무료 할당량 ([API 키 받기](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI**: 일일 1,500회 무료 요청 ([API 키 받기](https://makersuite.google.com/app/apikey))
- **Ollama**: 100개 이상의 모델로 완전 무료 로컬 배포
- **LM Studio**: 무료 로컬 모델 호스팅 및 관리

### 📝 버전 관리 시스템 지원

- **Git**: 고급 기능을 포함한 Git 저장소 완벽 지원
- **SVN**: 커밋 메시지 생성을 포함한 완전한 SVN 통합
- **다중 저장소**: 단일 워크스페이스에서 여러 저장소 처리
- **혼합 환경**: Git과 SVN 프로젝트 모두에서 원활하게 작업

### 📊 주간 보고서 생성

- **AI 기반 요약**: 포괄적인 주간 업무 보고서 자동 생성
- **진행 상황 추적**: 커밋 기록과 코드 변경 사항을 분석하여 진행 상황 요약
- **사용자 정의 템플릿**: 개인화된 보고서 형식 및 구조 생성
- **다중 제공업체 지원**: 보고서 생성을 위해 지원되는 모든 AI 제공업체 사용 가능
- **내보내기 옵션**: 공유를 위한 다양한 형식으로 보고서 생성

### 🌿 브랜치 이름 생성

- **스마트 브랜치 네이밍**: 요구 사항에 따라 표준화된 브랜치 이름 자동 생성
- **다양한 입력 모드**: 기능 설명 또는 코드 변경 사항으로부터 생성
- **네이밍 규칙**: 다양한 브랜치 네이밍 패턴 및 형식 지원
- **AI 통합**: 지원되는 모든 AI 제공업체와 원활하게 통합
- **팀 일관성**: 개발 팀 전반에서 일관된 브랜치 네이밍 보장

### 🧠 고급 코드 분석 및 시맨틱 인덱싱

- **Tree-sitter 통합**: 30개 이상의 프로그래밍 언어에 대한 심층 코드 파싱 및 분석
- **벡터 데이터베이스**: 지능형 컨텍스트 이해를 위한 Qdrant 기반 시맨틱 코드 인덱싱
- **시맨틱 블록 추출**: 함수, 클래스, 인터페이스 및 메서드 식별 및 추출
- **지능형 컨텍스트 수집**: 자동 코드 변경 분석 및 컨텍스트 구축
- **다중 임베딩 지원**: OpenAI, Ollama 및 OpenAI 호환 임베딩 서비스 지원
- **증분 인덱싱**: 변경된 파일만 스마트하게 업데이트하여 성능 향상

### 🎨 모던 WebView 인터페이스

- **대화형 채팅 인터페이스**: 자연어 대화를 통한 실시간 커밋 메시지 생성
- **동적 설정 UI**: 스키마 정의 기반의 자동 생성 구성 인터페이스
- **테마 지원**: VS Code 통합을 통한 라이트/다크 테마 전환
- **반응형 디자인**: Tailwind CSS 스타일링을 적용한 모던 React 기반 UI
- **실시간 미리보기**: 실시간 커밋 메시지 미리보기 및 편집 기능
- **명령 팔레트 통합**: VSCode 명령 팔레트를 통해 모든 기능에 빠르게 접근

### ⚙️ 엔터프라이즈급 구성

- **동적 구성**: 자동 유효성 검사를 갖춘 스키마 기반 설정
- **모델 선택**: 실시간 업데이트와 함께 빠른 AI 제공업체 및 모델 전환
- **토큰 통계**: 포괄적인 사용량 추적 및 비용 모니터링
- **사용자 정의 프롬프트**: 다양한 시나리오와 사용 사례에 맞춘 개인화된 시스템 프롬프트
- **워크스페이스 통합**: 프로젝트별 구성 관리 및 상속
- **구성 유효성 검사**: 설정 및 API 키 자동 검증

### 🌍 다국어 커밋 메시지 생성

다음 19개 언어를 지원합니다:

- 중국어 간체 (简体中文)
- 중국어 번체 (繁體中文)
- 일본어 (日本語)
- 한국어 (한국어)
- 체코어 (Čeština)
- 독일어 (Deutsch)
- 프랑스어 (Français)
- 이탈리아어 (Italiano)
- 네덜란드어 (Nederlands)
- 포르투갈어 (Português)
- 베트남어 (Tiếng Việt)
- 영어 (English)
- 스페인어 (Español)
- 스웨덴어 (Svenska)
- 러시아어 (Русский)
- 인도네시아어 (Bahasa Indonesia)
- 폴란드어 (Polski)
- 터키어 (Türkçe)
- 태국어 (ไทย)

### 🎨 Conventional Commits 준수

[Conventional Commits](https://www.conventionalcommits.org/) 사양에 따라 커밋 메시지를 생성합니다:

- 커밋 메시지 형식:

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- 지원되는 커밋 유형:

  - `feat`: 새로운 기능
  - `fix`: 버그 수정
  - `docs`: 문서 변경
  - `style`: 코드 스타일 조정
  - `refactor`: 코드 리팩토링
  - `perf`: 성능 개선
  - `test`: 테스트 관련 변경
  - `build`: 빌드 관련 변경
  - `ci`: CI/CD 관련 변경
  - `chore`: 기타 변경
  - `revert`: 커밋 되돌리기

- 자동 범위 감지:

  - 수정된 파일 경로에서 자동으로 추론
  - 다중 파일 변경 사항에 대한 스마트 분류
  - 구성을 통한 사용자 정의 가능한 범위 규칙

- Breaking Changes 지원:

  - `!`로 주요 변경 사항 표시
  - 본문에 상세한 영향 설명 포함
  - 예: `feat!: Restructure authentication system`

- 지능형 설명 생성:
  - 자동 코드 변경 분석
  - 핵심 수정 사항 추출
  - 명확하고 간결한 설명 생성

### 😄 자동 이모지 추가

- 커밋 메시지에 이모지를 자동으로 추가합니다
- 구성을 통해 활성화/비활성화 가능:

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- 이모지는 커밋 유형에 자동으로 매칭됩니다:
  - ✨ feat: 새로운 기능
  - 🐛 fix: 버그 수정
  - 📝 docs: 문서
  - 💄 style: 스타일링
  - ♻️ refactor: 리팩토링
  - ⚡️ perf: 성능
  - ✅ test: 테스트
  - 🔧 chore: 기타 변경

### 📊 코드 분석 기능

- 지능형 코드 차이(diff) 분석
- 복잡한 코드 변경 사항 자동 단순화
- 핵심 컨텍스트 정보 보존

### 🔄 병합 커밋 지원

enableMergeCommit 옵션을 활성화하면 다음을 수행할 수 있습니다:

- 여러 관련 파일의 변경 사항을 단일 커밋 메시지로 병합
- 파일 연관성 자동 분석
- 더욱 간결한 커밋 기록 생성

### 📋 제목 전용 커밋 메시지

enableBody 옵션을 비활성화하면 다음을 수행할 수 있습니다:

- 본문 내용 없이 제목 줄만 포함된 커밋 메시지 생성
- 더욱 간결한 커밋 기록 작성
- 핵심 정보에 집중

구성을 통해 활성화/비활성화:

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 주간 보고서 템플릿

주간 보고서 생성은 사용자 정의 템플릿을 지원합니다:

- systemPrompt 구성을 통해 프롬프트 사용자 정의
- 프로젝트/작업별 요약
- 보고서 형식 및 주요 내용 사용자 정의

### 🚀 PR 요약 생성

- **자동 PR 요약 생성**: Git 커밋 기록을 기반으로 PR 제목과 설명을 자동으로 생성합니다.
- **다중 AI 제공업체 지원**: 요약 생성을 위해 여러 AI 제공업체를 지원합니다.
- **사용자 정의 가능**: 사용자 정의 가능한 요약 템플릿을 제공합니다.

### 🧠 코드 시맨틱 인덱싱 및 검색

- **시맨틱 인덱싱**: `tree-sitter`와 벡터 데이터베이스(Qdrant)를 활용하여 코드베이스를 시맨틱하게 인덱싱합니다.
- **컨텍스트 강화**: 커밋 메시지 생성 및 코드 리뷰를 위한 더욱 풍부한 컨텍스트를 제공합니다.
- **다중 임베딩 서비스 지원**: Ollama 및 Qdrant와 같은 여러 임베딩 서비스를 지원합니다.

### 📞 Function Calling 모드

- **구조화된 커밋**: AI의 function-calling 기능을 통해 구조화된 커밋 메시지를 생성하는 실험적 기능입니다.
- **도구 통합**: 지정된 도구를 통해 AI 모델이 구조화된 커밋 메시지 데이터를 반환할 수 있도록 합니다.

### ⚙️ 동적 설정 UI

- **동적 생성**: 플러그인의 설정 인터페이스가 이제 구성 정의에 따라 동적으로 생성됩니다.
- **유연한 구성**: 더욱 유연하고 상세한 구성 옵션을 제공합니다.

### 📢 시스템 알림

- **즉각적인 피드백**: 커밋 메시지 또는 주간 보고서가 성공적으로 생성되면 시스템 수준 알림을 받습니다.
- **크로스 플랫폼**: `node-notifier`를 활용하여 macOS, Windows 및 Linux에서 기본 알림을 지원합니다.
- **종속성**: 이 기능은 기본 시스템 라이브러리에 의존합니다. 알림이 정상적으로 작동하도록 시스템에 필요한 구성 요소(예: Windows의 `SnoreToast`, macOS의 `terminal-notifier`)가 설치되어 있는지 확인하세요.

## 구성

| 구성 항목 | 유형 | 기본값 | 설명 |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | 커밋 메시지 언어 |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | 사용자 정의 시스템 프롬프트 |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | AI 제공업체 |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | AI 모델 |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | OpenAI API 키 |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | OpenAI API 기본 URL |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Zhipu AI API 키 |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | DashScope API 키 |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Doubao API 키 |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | Ollama API 기본 URL |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Gemini AI API 키 |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Deepseek AI API 키 |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | SiliconFlow API 키 |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | OpenRouter API 키 |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | diff 내용 단순화 활성화 |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | 여러 파일 변경 사항을 하나의 커밋으로 병합 허용 |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | 커밋 메시지에 이모지 사용 |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | 커밋 메시지에 본문 내용 포함 |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | 주간 보고서용 사용자 정의 시스템 프롬프트 |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | PR 요약용 사용자 정의 시스템 프롬프트 |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | 코드 시맨틱 인덱싱 활성화 |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | 코드 인덱싱용 임베딩 제공업체 |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | 코드 인덱싱용 임베딩 모델 |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | Qdrant 벡터 데이터베이스 URL |

### 명령어

| 명령어 ID | 카테고리 | 제목 | 설명 |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | 커밋 메시지 생성을 위한 AI 모델 선택 |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | AI 기반 주간 업무 보고서 생성 |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | 요구 사항 설명을 기반으로 표준화된 브랜치 이름 생성 |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | 사양을 준수하는 커밋 메시지 생성 |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | AI 지원 코드 리뷰 |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Git 커밋 기록을 기반으로 PR 요약 생성 |

## 구성 안내

1. OpenAI 구성

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Ollama 구성

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. VSCode 구성

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Deepseek AI 구성

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. SiliconFlow 구성

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. OpenRouter 구성

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 사용 방법

- 소스 코드 관리자에서 제출할 파일을 선택합니다
- 소스 코드 관리자 제목 표시줄에서 "Dish AI Commit" 아이콘을 클릭합니다
- 또는 명령 팔레트에서 "Dish AI Commit" 명령을 실행합니다
- AI가 사양에 맞는 커밋 메시지를 자동으로 생성합니다

## 📥 설치

1. VS Code 확장 프로그램 마켓플레이스에서 "Dish AI Commit"을 검색합니다
2. 클릭하여 설치합니다
3. VS Code를 다시 시작합니다
4. 실제 필요에 따라 AI 서비스 매개변수를 구성합니다

## 📝 변경 로그

자세한 버전 기록은 [CHANGELOG.md](CHANGELOG.md)를 참조하세요.

## 📋 종속성 요구 사항

- VS Code 1.80.0+
- [SVN 명령줄 도구](http://subversion.apache.org/packages.html)
- SVN SCM (선택 사항) - VSCode의 SCM 입력 상자에 커밋 메시지를 입력해야 하는 경우 [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)를 설치하세요
  - [릴리스 페이지](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)에서 SVN SCM 확장 프로그램의 최신 버전을 다운로드하세요
- Git SCM (선택 사항) - VSCode의 SCM 입력 상자에 커밋 메시지를 입력해야 하는 경우 [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git)을 설치하세요
- 유효한 AI 서비스 구성 (OpenAI API 키 또는 Ollama 서비스)

## 💡 자주 묻는 질문

- SVN 명령줄 도구가 올바르게 설치되고 접근 가능한지 확인하세요
- SVN SCM 확장 프로그램이 올바르게 설치되고 활성화되어 있는지 확인하세요
- 올바른 AI 서비스 매개변수를 구성하세요
- 네트워크에서 선택한 AI 서비스에 접근할 수 있는지 확인하세요

## 🛠️ 개발 가이드

온라인 개발을 위해 Github Codespaces를 사용할 수 있습니다:

[![github-codespace][github-codespace-shield]][github-codespace-link]

또는 저장소를 복제하고 다음 명령을 실행하여 로컬 개발을 진행할 수 있습니다:

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

VSCode에서 프로젝트 폴더를 엽니다. F5를 눌러 프로젝트를 실행합니다. 새 Extension Development Host 창이 열리고 확장 프로그램이 시작됩니다.

## 🤝 기여 가이드라인

다음을 포함하되 이에 국한되지 않는 모든 형태의 기여를 환영합니다:

- 버그 신고를 위한 [이슈][github-issues-link] 제출
- 새로운 기능 제안
- 코드 개선을 위한 Pull Request 제출
- 문서 개선

PR을 제출하기 전에 다음 사항을 확인하세요:

1. 코드가 테스트되었는지 확인

2. 관련 문서 업데이트

3. 프로젝트 코드 규칙 준수

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 기여자분들께 감사드립니다

[![][github-contrib-shield]][github-contrib-link]

## 🙏 감사의 글

이 프로젝트는 다음 훌륭한 오픈소스 프로젝트에서 영감을 받아 참고하였습니다:

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - VSCode용 SVN 소스 제어 관리
- [vscode](https://github.com/microsoft/vscode) - Visual Studio Code 편집기
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - VSCode용 강력한 Git 확장
- [ai-commit](https://github.com/Sitoi/ai-commit) - AI 지원 Git 커밋 메시지 생성
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - Copilot 기반 AI 채팅 기능

## 📄 라이선스

이 프로젝트는 [MIT](./LICENSE) 라이선스를 따릅니다.

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
