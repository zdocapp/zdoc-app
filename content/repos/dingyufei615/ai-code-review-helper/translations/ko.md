<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

LLM 기반 자동 코드 리뷰 도우미입니다. GitHub/GitLab Webhook을 통해 PR/MR 변경 사항을 수신하고, AI를 호출해 코드를 분석하며, 리뷰 의견을 PR/MR에 자동으로 댓글로 작성하고 다양한 알림 채널을 지원합니다.

[클릭하여 Bilibili 데모 영상 보기](https://www.bilibili.com/video/BV1TF7ozaEPv)
> GitHub의 제한으로 인해 동영상 플레이어를 직접 삽입할 수 없습니다.

## 주요 기능

- **멀티 플랫폼 지원**: GitHub 및 GitLab Webhook을 통합하여 Pull Request / Merge Request 이벤트를 수신합니다.
- **스마트 리뷰 모드**:
    - **상세 리뷰 (`/github_webhook`, `/gitlab_webhook`)**: AI가 변경된 각 파일을 분석하여 구체적인 문제를 찾아냅니다. 리뷰 의견은 구조화된 형식(예: 특정 코드 라인 지정, 문제 분류, 심각도, 분석 및 제안)으로 PR/MR에 하나씩 댓글로 달립니다. AI 모델은 JSON 형식의 분석 결과를 출력하며, 시스템이 이를 여러 개의 독립적인 댓글로 변환합니다.
    - **일반 리뷰 (`/github_webhook_general`, `/gitlab_webhook_general`)**: AI가 변경된 각 파일을 전반적으로 분석하고, 파일마다 Markdown 형식의 요약 댓글을 하나 생성합니다.
- **자동화 프로세스**:
    - AI 리뷰 의견(상세 모드에서는 여러 개, 일반 모드에서는 파일당 한 개)을 PR/MR에 자동으로 게시합니다.
    - 모든 파일 리뷰가 완료되면 PR/MR에 요약 댓글을 자동으로 게시합니다.
    - AI가 보고할 만한 문제를 발견하지 못한 경우에도 적절한 안내 메시지와 요약 댓글을 게시합니다.
    - 리뷰 작업을 비동기로 처리하여 Webhook에 빠르게 응답합니다.
    - Redis를 통해 동일한 Commit에 대한 중복 리뷰를 방지합니다.
- **유연한 구성**:
    - 환경 변수를 통해 기본 구성을 설정합니다.
    - 다음 항목을 관리할 수 있는 웹 관리 패널(`/admin`)과 API(`/config/*`)를 제공합니다:
        - GitHub/GitLab 저장소/프로젝트의 Webhook Secret 및 Access Token.
        - LLM 매개변수(API Key, Base URL, Model).
        - 알림 Webhook URL(WeCom, 사용자 정의 Webhook).
        - AI 리뷰 기록 조회.
    - Redis를 사용하여 구성과 리뷰 결과를 영구 저장합니다.
- **알림 및 기록**:
    - 리뷰 요약(PR/MR 링크, 브랜치 정보, 리뷰 결과 개요 포함)을 WeCom 및 사용자 정의 Webhook으로 전송합니다.
    - 리뷰 결과를 Redis에 저장하며(기본 만료 7일), 관리 패널을 통한 조회와 닫힘/병합된 PR/MR 기록의 자동 정리를 지원합니다.
- **배포**: Docker 배포 또는 Python 애플리케이션 직접 실행을 지원합니다.

## 🚀 빠른 시작

### 🐳 빠른 시작 배포
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 필수 환경 변수:
> - `ADMIN_API_KEY` - 관리 백엔드 비밀번호. 기본값: `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - AI 서비스 키  
> - `REDIS_HOST` - Redis 주소

## 구성

### 1. 환경 변수 (주요 항목)
-   `ADMIN_API_KEY`: **필수**. 관리 인터페이스를 보호하는 비밀 키이며 기본값은 `change_this_unified_secret_key` 이므로 반드시 변경하세요.
-   `OPENAI_API_KEY`: **필수**. OpenAI API 키.
-   `OPENAI_MODEL`: (기본값: `gpt-4o`) 사용할 OpenAI 모델.
-   `OPENAI_API_BASE_URL`: (선택) OpenAI API 기본 URL, 형식: `http(s)://xxxx/v1`. 기본값: https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`: (선택) WeCom 봇 Webhook URL.
-   `REDIS_HOST`: **필수**. Redis 서버 주소. 구성되지 않았거나 연결할 수 없으면 서비스가 시작되지 않습니다.
-   `REDIS_PORT`: (기본값: `6379`) Redis 서버 포트.
-   `REDIS_PASSWORD`: (선택) Redis 비밀번호.
-   `REDIS_DB`: (기본값: `0`) Redis 데이터베이스 번호.
-   `REDIS_SSL_ENABLED`: (기본값: `true`) Redis 연결에 SSL을 사용할지 여부. SSL을 비활성화하려면 `false` 로 설정하세요.
-   (`SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL` 등 추가 변수는 시작 로그나 소스 코드를 참조하세요.)

### 2. 관리 패널 및 API
- **관리 패널 (`/admin`)**: 다음 작업을 위한 웹 인터페이스를 제공합니다:
    - GitHub 저장소 및 GitLab 프로젝트의 Webhook Secret과 Access Token 구성.
    - 전역 LLM 매개변수(OpenAI API Key, Base URL, Model) 관리.
    - 전역 알림 Webhook URL(WeCom 봇, 사용자 정의 Webhook) 설정.
    - 과거 AI 리뷰 기록 조회 및 관리.
    - 모든 관리 작업은 환경 변수 `ADMIN_API_KEY` 로 설정한 키를 통해 인증해야 합니다.
- **구성 API**: 위 구성을 프로그래밍 방식으로 관리할 수 있는 RESTful API(`/config/*`)를 제공하며, 마찬가지로 인증을 위해 `X-Admin-API-Key` 요청 헤더가 필요합니다.

**구성 영속성**:
- **Redis (필수)**: 저장소/프로젝트 구성, 처리된 Commit SHA, AI 리뷰 결과(기본 만료 7일, PR/MR이 닫히거나 병합되면 관련 기록도 정리됨)를 저장합니다. 서비스는 Redis에 강하게 의존합니다.
- **환경 변수**: 주로 전역 구성(LLM Key/URL, Redis 연결 정보, Admin API Key 등)을 불러오는 데 사용됩니다. 관리 패널을 통해 이러한 전역 구성을 수정하면 런타임에 즉시 적용되지만, 서비스가 재시작되면 환경 변수에서 다시 불러옵니다. 따라서 영구 유지가 필요한 전역 구성은 환경 변수로 관리하는 것이 좋습니다.

## 사용 방법

1.  **서비스 시작**: Docker 또는 Python 애플리케이션 직접 실행을 사용하며, 필요한 환경 변수(`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST` 등)가 구성되어 있는지 확인합니다.
2.  **저장소/프로젝트 구성**: 관리 패널(`/admin`) 또는 API를 통해 대상 GitHub 저장소나 GitLab 프로젝트 구성을 추가합니다(Webhook Secret 및 PR/MR 댓글 읽기/쓰기 권한이 있는 Access Token 포함).
3.  **Webhook 설정**: GitHub/GitLab의 저장소/프로젝트 설정에서 Webhook을 추가합니다:
    - **Payload URL**: 서비스 주소와 해당하는 Webhook 엔드포인트(아래 참조)를 가리킵니다.
    - **Content type**: `application/json`.
    - **Secret**: 이전 단계에서 관리 패널에 구성한 Webhook Secret을 입력합니다.
    - **Events**: GitHub에서는 "Pull requests"를 선택하고, GitLab에서는 "Merge request events"를 체크합니다.
4.  **리뷰 트리거**: PR/MR을 생성하거나 업데이트하면 서비스가 자동으로 코드 리뷰를 수행합니다.

### 리뷰 모드 선택
- **상세 리뷰** (엔드포인트: `/github_webhook`, `/gitlab_webhook`):
    - AI가 각 파일의 변경 사항을 세밀하게 분석하여 구체적인 코드 라인(AI가 위치를 파악할 수 있는 경우)에 대한 구조화된 리뷰 의견을 생성하려 시도합니다.
    - 각 문제는 PR/MR의 해당 코드 라인에 대한 개별 댓글(가능한 경우) 또는 전체 댓글의 일부로 게시됩니다.
    - 이 모드에서 AI 모델은 JSON 형식의 분석 결과를 출력하도록 지시받으며, 시스템은 이를 파싱하여 PR/MR의 댓글로 변환합니다.
    - 지시 이행 능력이 뛰어나고 안정적인 JSON을 출력할 수 있는 모델(예: GPT-4 시리즈)에 적합합니다. 댓글이 만족스럽지 않거나 누락된 경우, 애플리케이션 로그에서 LLM의 원시 출력이 예상 JSON 형식과 일치하는지 확인하세요.
- **일반 리뷰** (엔드포인트: `/github_webhook_general`, `/gitlab_webhook_general`):
    - AI가 변경된 각 파일의 전체 내용을 분석하고 해당 파일에 대해 단일 Markdown 형식의 리뷰 댓글을 생성합니다.
    - 이 모드는 파일 변경 사항에 대한 거시적 평가가 필요하거나 상세 리뷰 모드의 모델 출력이 불안정할 때 적합합니다.

### 개발 모드
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## 주의 사항
- **보안**: 반드시 강력한 `ADMIN_API_KEY` 를 사용하고, 모든 Token과 Secret을 안전하게 보관하세요.
- **비용**: 사용하는 LLM 서비스의 API 호출 비용에 유의하세요.
- **로그**: 문제 해결을 돕기 위해 서비스가 콘솔에 상세한 실행 로그를 출력합니다.
- **Redis 의존성**: 서비스는 구성 및 결과 저장을 위해 Redis에 강하게 의존합니다.

## 기여
이 코드의 90%는 [Aider](https://github.com/Aider-AI/aider) + Gemini의 협업으로 작성되었습니다.
Pull Request 또는 Issue 제출을 환영합니다.
