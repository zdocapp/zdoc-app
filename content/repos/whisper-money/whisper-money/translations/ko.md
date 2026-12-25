<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**개인 재무를 이해하는 가장 안전한 방법.**

Whisper Money는 지출을 추적하고, 분류하고, 이해하는 데 도움이 되는 프라이버시 우선 개인 금융 앱입니다. 데이터를 판매하지 않으며 광고를 위한 프로파일링을 하지 않습니다. 전체 코드베이스가 공개되어 있으므로 데이터가 정확히 어디로 가는지 직접 확인할 수 있습니다.

> 💬 **커뮤니티에 참여하세요:** 도움을 찾는 사용자이든 기여하고 싶은 개발자이든 [Discord 서버](https://discord.gg/m8hUhx6D9D)에서 만나요! 피드백을 공유하고, 질문하고, 새로운 기능을 논의하거나, 같은 프라이버시 애호가들과 어울리세요.

## 기능

- 🔐 **프라이버시 우선** — 데이터는 당신의 것이며 절대 판매하지 않습니다. 직접 호스팅하고 AI를 [로컬 모델](#ai-provider)로 지정하여 모든 것을 완전히 자체 인프라에 유지하세요
- 🏦 **은행 계좌 관리** — 여러 계좌를 한곳에서 추적: 수동 입력, 가져오기, 또는 [오픈 뱅킹](#bank-connections-open-banking)을 통한 은행 직접 동기화
- 📊 **거래 분류** — 자동 및 수동 분류
- 🤖 **자동화 규칙** — 거래를 자동으로 분류하는 규칙 설정
- 📈 **재무 인사이트** — 소비 패턴 이해

## 기술 스택

- **백엔드:** Laravel 13, PHP 8.5
- **프론트엔드:** React 19, Inertia.js v3, TypeScript
- **스타일링:** Tailwind CSS v4
- **데이터베이스:** MySQL
- **캐시/큐:** Redis
- **테스트:** Pest v4

## 디자인 시스템

인터페이스는 shadcn/ui와 Tailwind 토큰 위에 구축된 작은 디자인 시스템을 따릅니다:

- [`docs/design-system.md`](docs/design-system.md): 규칙(토큰, 컴포넌트, 금액, 차트, 페이지 패턴)과 알려진 격차 카탈로그.
- [whisper.money/design-system](https://whisper.money/design-system): 실제 컴포넌트의 라이브 미리보기, 라이트/다크, 프라이버시 모드, 차트 테마 전환 제공.

## 로컬에서 실행

### 빠른 시작(권장)

가장 쉬운 시작 방법은 자동화된 설정 스크립트를 사용하는 것입니다:

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

설치 후 브라우저에서 **<https://whisper.money.localhost>**를 방문하세요.

### 수동 설정

직접 설정하려는 경우:

1. **저장소 복제:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **설정 스크립트 실행:**

```bash
whispermoney install
```

### 사용 가능한 명령

> **중요:** 다른 명령을 사용하기 전에 반드시 `whispermoney install`을 실행해야 합니다. 설치 단계를 건너뛰면 `start` 같은 명령이 작동하지 않습니다.

설치 후 `whispermoney` 명령으로 일반적인 작업을 수행할 수 있습니다:

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### 개발 서버

핫 리로딩을 통한 활발한 개발용:

```bash
composer run dev
```

다음이 동시에 시작됩니다:

- PHP 개발 서버([Portless](https://portless.sh) HTTPS 프록시 경유)
- 큐 워커
- 로그 뷰어(Pail)
- Vite 개발 서버

앱은 **<https://dev.whisper.money.localhost>**에서 사용할 수 있습니다. git worktree에서는 브랜치 이름이 자동으로 접두사로 붙습니다(예: `https://fix-ui.dev.whisper.money.localhost`).

## Docker로 실행(프로덕션 이미지)

로컬에서 프로덕션 Docker 이미지를 테스트하려면:

1. **프로덕션 환경 파일 복사:**

```bash
cp .env.production.example .env
```

1. **서비스 시작:**

```bash
docker compose -f docker-compose.production.yml up -d
```

앱은 `http://localhost:8080` 에서 사용할 수 있습니다.

다른 포트를 사용하려면 `APP_PORT`를 설정하세요:

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Coolify에 배포

Whisper Money는 Docker Compose 템플릿을 사용하여 [Coolify](https://coolify.io)에 쉽게 배포할 수 있습니다.

### 빠른 배포

1. Coolify에서 새 리소스를 만들고 **Docker Compose**를 선택
2. 소스로 **Empty Compose File**을 선택
3. 템플릿 내용을 붙여넣기:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. 배포!

템플릿에는 다음이 포함됩니다:

- Whisper Money 앱 컨테이너
- 헬스 체크가 있는 MySQL 8.0 데이터베이스
- 데이터 및 스토리지를 위한 영구 볼륨
- 자동 생성된 데이터베이스 자격 증명

### 필수 환경 변수

| 변수               | 설명                                                         |
| ------------------ | ------------------------------------------------------------ |
| `RESEND_API_KEY`   | 이메일 서비스 API 키(비밀번호 재설정, 알림용)                 |

> **참고**: `APP_KEY`와 `APP_URL`은 자동으로 구성됩니다. 첫 시작 시 `APP_KEY`가 제공되지 않으면 컨테이너가 자동으로 생성합니다.

### 선택적 환경 변수

| 변수                    | 기본값  | 설명                                                                                                                              |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | 드립 이메일 활성화(환영, 온보딩, 피드백)                                                                                           |
| `REGISTRATION_ENABLED`  | `true`  | `false`로 설정하면 공개 가입을 닫고(`/register` 라우트는 403을 반환하고 모든 등록 CTA가 숨겨짐) `/login`은 열어둡니다              |
| `SUBSCRIPTIONS_ENABLED` | `false` | Stripe 구독 활성화                                                                                                                |
| `STRIPE_KEY`            | -       | Stripe 공개 키                                                                                                                    |
| `STRIPE_SECRET`         | -       | Stripe 비밀 키                                                                                                                    |
| `STRIPE_WEBHOOK_SECRET` | -       | Stripe 웹훅 서명 비밀                                                                                                              |
| `AI_PROVIDER`           | `gemini`| 모든 AI 기능의 AI 제공자(`gemini`, `ollama`, `openai`, ...)                                                                      |
| `ENABLEBANKING_APP_ID`  | -       | [은행 연결](#bank-connections-open-banking)을 활성화; 비워두면 꺼짐                                                              |
| `RUN_SCHEDULER`         | `true`  | 이 컨테이너에서 스케줄러를 중지된 상태로 유지하려면 `false`로 설정합니다(큐 워커는 계속 실행됩니다). `true` 또는 `false`만 가능 |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 서명 키. 비워두면 컨테이너가 생성한 키 쌍을 `storage/keys/oauth-*.key`에 보관하고 매 배포마다 재사용합니다. 키를 교체하려면 `storage/keys/oauth-*.key`와 `storage/oauth-*.key`를 삭제한 후 재시작하세요 |

## 은행 연결(오픈 뱅킹)

은행 연결 — 1년치 거래 내역을 가져와 스스로 최신 상태를 유지하는 흐름 —은 라이선스를 받은 오픈 뱅킹 집계업체
[EnableBanking](https://enablebanking.com)을 통해 이루어집니다. 이것은 **선택 사항**이며 유료 제3자 서비스이므로 자체 호스팅 설치에는 기본적으로 꺼져 있습니다.

이것이 없어도 앱은 완벽하게 작동합니다: 계좌는 수동으로 생성하거나 CSV 가져오기로 채우고, 브로커와 거래소(Indexa Capital, Coinbase,
Binance, Bitpanda, Wise, Interactive Brokers)는 자체 API 키로 연결하며 EnableBanking에 전혀 접촉하지 않습니다. 은행 연결은 UI 어디에도 제공되지 않습니다.

활성화하려면 EnableBanking에서 두 가지를 받아야 합니다: **애플리케이션 ID**와 공개 키 부분이 해당 애플리케이션에 등록된 **RSA 키 쌍**
— 모든 API 호출은 개인 키 부분으로 서명된 JWT입니다(`RS256`, 애플리케이션 ID를 `kid`로 사용). 애플리케이션의 리디렉션 URL은
`<APP_URL>/open-banking/callback`이어야 하며, 은행이 사용자를 다시 보내는 곳입니다.

| 변수                             | 기본값 | 설명                                                                                          |
| -------------------------------- | ------ | --------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -      | 애플리케이션 ID                                                                               |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | RSA 개인 키 경로, 프로젝트 루트 기준 상대 경로(예: `storage/keys/enablebanking.pem`)           |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                            |

세 가지 모두 함께 필요합니다. 하나라도 누락되면 오픈 뱅킹은 꺼진 상태로 유지되고 다른 기능에는 영향이 없습니다.

## AI 제공자

Whisper Money의 AI 기능(거래 분류 및 자동화 규칙 제안)은 [`laravel/ai`](https://github.com/laravel/ai)에서 실행되며 기본적으로 Google
**Gemini**를 사용합니다. 제공자는 모델과 독립적으로 구성할 수 있으므로 앱을 **`laravel/ai`가 지원하는 모든 텍스트 제공자**로 지정할 수 있습니다
— `gemini`, `openai`, `anthropic`, `azure`, `groq`, `xai`, `deepseek`, `mistral`, 자체 호스팅
**[Ollama](https://ollama.com)** 서버, 또는 OpenAI API를 말하는 모든 엔드포인트용 `openai-compatible`. Ollama는 AI 처리를 완전히 로컬이고 비공개로 유지하는 대표적인 사례입니다
— 데이터가 인프라를 떠나지 않습니다 — 하지만 이 전환은 일반적입니다.

각 제공자는 `laravel/ai`에 대해 자체 자격 증명을 구성해야 합니다(예:
`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `OLLAMA_URL`). 알 수 없거나 텍스트가 아닌 제공자는 AI 기능이 실행될 때 빠르게 실패합니다.

| 변수                        | 기본값               | 설명                                                                 |
| --------------------------- | -------------------- | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`             | 모든 AI 기능의 제공자. 한 번 설정하면 모두 전환됩니다.               |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`        | 규칙 제안에만 제공자를 재정의.                                       |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`        | 거래 분류에만 제공자를 재정의.                                       |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`        | 통계 보고서 요약에만 제공자를 재정의.                                 |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`| 규칙 제안에 사용되는 모델.                                           |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`| 거래 분류에 사용되는 모델.                                           |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`| 통계 보고서 요약에 사용되는 모델.                                     |
| `AI_REPORTS_TIMEOUT`        | `30`                 | AI 요약 없이 보고서가 게시되기까지의 초.                              |
| `GEMINI_API_KEY`            | -                    | 제공자가 `gemini`일 때 필수.                                         |
| `OLLAMA_URL`                | `http://localhost:11434` | Ollama 서버 URL(제공자가 `ollama`일 때 사용).                    |
| `OLLAMA_API_KEY`            | -                    | 선택 사항; 인증 프록시 뒤에서만 필요.                                 |
| `OPENAI_COMPATIBLE_URL`     | -                    | OpenAI 호환 엔드포인트의 기본 URL(제공자가 `openai-compatible`일 때 필수). |
| `OPENAI_COMPATIBLE_API_KEY` | -                    | 선택 사항; 설정 시 bearer 토큰으로 전송.                             |

### 예시: Ollama로 완전 로컬 AI

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
```

먼저 Ollama 서버에서 모델을 풀(pull)했는지 확인하세요(`ollama pull gemma3:12b`).
다른 모든 제공자도 동일한 패턴을 따릅니다: `AI_PROVIDER`, 해당 제공자의 자격 증명, `*_MODEL` 변수를 해당 모델 중 하나로 설정합니다. Gemini가 기본값으로 유지되므로 기존 배포는 영향을 받지 않습니다.

### 모든 OpenAI 호환 엔드포인트

많은 서비스와 로컬 서버가 OpenAI가 아니어도 OpenAI Chat Completions API를 말합니다
: [OrcaRouter](https://www.orcarouter.ai/) 같은 라우터/게이트웨이 서비스, LM Studio나
vLLM 같은 로컬 런타임, Together나 Fireworks 같은 호스팅 추론, LiteLLM 인스턴스, 또는 자체 기업 프록시. `AI_PROVIDER=openai-compatible`을 설정하고 앱을 그중 하나로 지정하세요.

- `OPENAI_COMPATIBLE_URL`은 **필수**입니다 — 앱이 `chat/completions`를 추가하는 기본 URL이므로 버전이 포함된 루트(예: `.../v1`)를 제공하세요. 비워두면 AI 기능 실행 시 실패합니다.
- `OPENAI_COMPATIBLE_API_KEY`는 **선택 사항**입니다 — 설정하면 `Authorization: Bearer <key>`로 전송됩니다. 인증하지 않는 로컬 서버는 비워두세요.
- `*_MODEL` 변수는 해당 엔드포인트가 **제공하는** 모델 이름을 지정해야 합니다. 기본값은 없으며 Gemini 기본값은 이것에 의미가 없습니다.
- `openai-compatible` 슬롯은 **하나**뿐이므로 한 번에 하나의 엔드포인트만 구성할 수 있습니다. 두 개에 연결하려면 앞에 라우터를 두세요.

OrcaRouter 예시:

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
```

`orcarouter/auto`는 OrcaRouter가 모델을 선택하도록 합니다. 모델을 직접 지정하는 것(`provider/model-name`)도 작동합니다. 다른 모든 OpenAI 호환 엔드포인트도 동일한 형태를 따릅니다 — URL과 모델 이름만 바뀝니다.

## 라이선스

이 작품은
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc]에 따라 라이선스가 부여됩니다.

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
