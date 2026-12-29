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

## 이제 Rust로

v1.0.0부터 백엔드는 [Laravel Rust](https://laravel.com/rust/docs/0.x)에서 실행됩니다. 이는 시작했던 Laravel(PHP) 앱을 1:1로 대체한 것입니다. 동일한 서버, 데이터베이스, 계정으로 프로덕션에서 측정한 결과, 주요 페이지의 응답은 31 % 빨라지고 로딩은 32 % 더 빨리 끝납니다: [페이지별 수치](rust/README.md#performance-php-vs-rust).

이미 0.x 버전을 자체 호스팅하고 계신가요? 새 이미지를 받기 전에 [0.x에서 업그레이드](#upgrading-from-0x)를 확인하세요.

## 기능

- 🔐 **프라이버시 우선** — 데이터는 당신의 것이며 절대 판매하지 않습니다. 직접 호스팅하고, AI를 [로컬 모델](#ai-provider)로 지정하고, [텔레메트리를 끄면](#telemetry) 모든 것을 완전히 자체 인프라에 유지할 수 있습니다
- 🏦 **은행 계좌 관리** — 여러 계좌를 한곳에서 추적: 수동 입력, 가져오기, 또는 [오픈 뱅킹](#bank-connections-open-banking)을 통한 은행 직접 동기화
- 📊 **거래 분류** — 자동 및 수동 분류
- 🤖 **자동화 규칙** — 거래를 자동으로 분류하는 규칙 설정
- 📈 **재무 인사이트** — 소비 패턴 이해

## 기술 스택

- **백엔드:** [Laravel Rust](https://laravel.com/rust/docs/0.x)(Axum 및 Tokio), [`rust/`](rust/README.md)에 위치
- **프론트엔드:** React 19, Inertia.js v3, TypeScript
- **스타일링:** Tailwind CSS v4
- **데이터베이스:** MySQL 8, 큐, 캐시, 그리고 기본적으로 세션도 함께 보관
- **Redis:** 선택 사항, 세션용
- **테스트:** `cargo test` 및 Vitest

## 디자인 시스템

인터페이스는 shadcn/ui와 Tailwind 토큰 위에 구축된 작은 디자인 시스템을 따릅니다:

- [`docs/design-system.md`](docs/design-system.md): 규칙(토큰, 컴포넌트, 금액, 차트, 페이지 패턴)과 알려진 격차 카탈로그.
- [whisper.money/design-system](https://whisper.money/design-system): 실제 컴포넌트의 라이브 미리보기, 라이트/다크, 프라이버시 모드, 차트 테마 전환 제공.

## 로컬에서 실행

앱을 사용해 보려면 [Docker 이미지를 실행하세요](#running-with-docker-production-image). 개발하려면 [Rust](https://rustup.rs)(rustup이 고정된 툴체인을 설치합니다), [Bun](https://bun.sh), npm이 있는 Node.js(설치 스크립트가 이를 호출합니다), 데이터베이스용 Docker, 그리고 스키마를 로드하는 `mysql` 클라이언트가 필요합니다.

1. **저장소를 복제하고 MySQL을 시작합니다:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **백엔드를 시작합니다:**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Vite를 시작합니다**, 저장소 루트의 다른 터미널에서 핫 리로딩이 적용된 프론트엔드를 위해:

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

앱은 **<http://localhost:8000>**에 있습니다. 새 계정을 인증하는 메일 같은 메일은 백엔드의 출력에 기록됩니다. 테스트, 워커와 스케줄러, 데이터베이스 스키마 등 나머지는 [`rust/README.md`](rust/README.md)에 있습니다.

## Docker로 실행(프로덕션 이미지)

`ghcr.io/whisper-money/whisper-money`에는 웹 서버, 큐 워커, 스케줄러가 모두 하나의 컨테이너에 들어 있습니다. `latest`는 최신 빌드이며, 특정 버전에 머무르려면 해당 태그(`1.0.0`, `1.0` 또는 `1`)를 사용하세요.

1. **저장소를 가져오고**, Compose 파일을 위해, 프로덕션 환경 파일을 복사합니다:

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **암호화 키를 생성**하고 `.env`의 `APP_KEY`로 설정합니다. 이 키는 보관하세요: 은행 자격 증명과 2단계 인증 비밀은 이 키 없이는 읽을 수 없습니다.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. `.env`에 **`DB_PASSWORD`**를 설정하고, `APP_URL`을 앱을 열 주소로 설정합니다. `localhost` 대신 `127.0.0.1`처럼 다른 값은 `400 Bad request`를 표시합니다.

4. **서비스를 시작합니다:**

```bash
docker compose -f docker-compose.production.yml up -d
```

앱은 `http://localhost:8080`에서 사용할 수 있습니다. 메일 제공자를 구성하기 전까지 메일은 컨테이너의 로그로 갑니다. 새 계정을 인증하는 링크도 포함됩니다:

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

다른 포트를 사용하려면 `.env`에 `APP_PORT`(`APP_PORT=3000`)로 설정하고 `APP_URL`에도 반영한 뒤 `up -d`를 다시 실행하세요.

세션을 MySQL 대신 Redis에 보관하려면 `.env`에 `SESSION_DRIVER=redis`와 `REDIS_HOST=redis`를 설정하고, 선택적 서비스도 함께 시작하세요:

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Coolify에 배포

Whisper Money는 Docker Compose 템플릿을 사용하여 [Coolify](https://coolify.io)에 쉽게 배포할 수 있습니다.

### 빠른 배포

1. Coolify에서 새 리소스를 만들고 **Docker Compose**를 선택
2. 소스로 **Empty Compose File**을 선택
3. 템플릿 내용을 붙여넣기:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Docker가 있는 아무 머신에서 `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show`를 실행하고, 출력된 값을 Coolify의 **Environment Variables**에 `APP_KEY`로 저장한 뒤 배포하세요!
5. 앱을 열고 가입하세요. `MAIL_MAILER`와 그 자격 증명을 설정하기 전까지는 메일이 전송되지 않습니다: 계정을 인증하는 링크는 `whisper-money` 컨테이너의 로그에 있습니다(`verify-email` 검색)

템플릿에는 다음이 포함됩니다:

- Whisper Money 앱 컨테이너
- 헬스 체크가 있는 MySQL 8.0 데이터베이스
- 데이터 및 스토리지를 위한 영구 볼륨
- 자동 생성된 데이터베이스 자격 증명

## 구성

### 필수 환경 변수

Coolify 템플릿과 `.env.production.example`은 ✓ 표시된 항목을 이미 설정합니다.

| 변수               | 값 | |
| ------------------ | ----- | - |
| `APP_KEY`          | 위 단계대로 실행한 `whisper-money key:generate --show`가 출력하는 값. 비워두면 시작할 때마다 새 키가 만들어지고, 마지막 키로 암호화한 내용은 잃게 됩니다 | |
| `APP_URL`          | 앱이 제공되는 주소. 다른 호스트는 서브도메인을 제외하고 `400`을 받습니다 | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | MySQL 데이터베이스 | ✓ |
| `CACHE_STORE`      | `database`: 다른 값으로는 컨테이너가 시작되지 않습니다 | ✓ |
| `QUEUE_CONNECTION` | `database`: 다른 값으로는 컨테이너가 시작되지 않습니다 | ✓ |
| `MAIL_MAILER`      | `resend`(`RESEND_API_KEY`와 함께), `smtp`(`MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`와 함께), `ses`(`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DEFAULT_REGION`과 함께), 또는 메일을 컨테이너 로그에만 기록하는 `log` | ✓ |

### 선택적 환경 변수

| 변수                    | 기본값  | 설명                                                                                                                              |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | 드립 이메일 활성화(환영, 온보딩, 피드백)                                                                                           |
| `REGISTRATION_ENABLED`  | `true`  | `false`로 설정하면 공개 가입을 닫고(`/register` 라우트는 403을 반환하고 모든 등록 CTA가 숨겨짐) `/login`은 열어둡니다              |
| `SUBSCRIPTIONS_ENABLED` | `false` | Stripe 구독 활성화                                                                                                                |
| `STRIPE_KEY`            | -       | Stripe 공개 키                                                                                                                    |
| `STRIPE_SECRET`         | -       | Stripe 비밀 키                                                                                                                    |
| `STRIPE_WEBHOOK_SECRET` | -       | Stripe 웹훅 서명 비밀                                                                                                              |
| `AI_PROVIDER`           | `gemini`| 모든 AI 기능의 AI 제공자(`gemini`, `ollama` 또는 `openai-compatible`)                                                             |
| `ENABLEBANKING_APP_ID`  | -       | [은행 연결](#bank-connections-open-banking)을 활성화; 비워두면 꺼짐                                                              |
| `TELEMETRY_ENABLED`     | `true`  | `false`로 설정하면 Whisper Money에 사용 이벤트를 보내지 않습니다([텔레메트리](#telemetry))                                        |
| `EMAIL_VERIFICATION_ENABLED` | `true` | `false`로 설정하면 이메일 인증 없이 새 사용자를 들입니다                                                                          |
| `SESSION_DRIVER`        | `database` | 세션 저장 위치: `database`, `redis`, `file` 또는 `cookie`                                                                     |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | `SESSION_DRIVER=redis`용 Redis; 이미지에는 포함되지 않습니다. `REDIS_URL`이 이들을 모두 대체합니다 |
| `LOG_CHANNEL`           | `stderr` | `stderr`(`docker logs`) 또는 `daily`(`storage/logs`의 파일)                                                                       |
| `TRUSTED_PROXIES`       | all     | `X-Forwarded-*` 헤더를 신뢰할 프록시의 IP 또는 CIDR 목록(쉼표로 구분). 공개 서버에서는 설정하세요                                  |
| `RUN_MIGRATIONS`        | `true`  | `false`로 설정하면 시작 시 마이그레이션 없이 스키마만 확인합니다                                                                   |
| `RUN_WORKERS`           | `true`  | `false`로 설정하면 이 컨테이너에서 큐 워커를 실행하지 않습니다                                                                     |
| `RUN_SCHEDULER`         | `true`  | `false`로 설정하면 이 컨테이너에서 스케줄러를 실행하지 않습니다. 스케줄러는 하나의 컨테이너에서만 실행할 수 있습니다                |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 서명 키. 비워두면 컨테이너가 `storage/keys/oauth-*.key`의 키 쌍을 사용하고, 없으면 `storage/oauth-*.key`에 생성하여 매 배포마다 재사용합니다. 키를 교체하려면 둘 다 삭제한 후 재시작하세요 |

[`docker/rust/README.md`](docker/rust/README.md)에서 이미지를 더 자세히 설명합니다.

### 텔레메트리

텔레메트리는 기본적으로 켜져 있습니다. 게시된 이미지는 사용 이벤트(페이지 조회, 클릭한 텍스트를 제외한 클릭, 앱에서 수행한 작업)를 도메인 태그와 함께 Whisper Money의 PostHog로 보내고, 로그인한 사용자의 이메일과 이름에 연결합니다. 끄려면 아래를 설정하고 `up -d`를 다시 실행하세요(Coolify에서는 재배포). 그러면 PostHog는 시작되지 않습니다. 이전에 앱을 사용한 브라우저는 서버로 다음 요청을 보내기 전까지 저장된 페이지를 한 번 더 텔레메트리가 켜진 상태로 열 수 있습니다:

```dotenv
TELEMETRY_ENABLED=false
```

### 0.x에서 업그레이드

이 단계는 Docker 이미지와 Coolify용입니다. `setup.sh`로 설치한 경우 저장소의 PHP 코드를 실행하는데, 1.0.1에서 스크립트와 함께 제거되었고 아직 업그레이드 경로가 없습니다: 그 위에서 `whispermoney upgrade`를 실행하지 마세요. 제거를 가져와 중간에 멈추게 됩니다. 대신 마지막 0.x 릴리스에 고정하세요. 그러면 업그레이드를 요청하는 것도 멈춥니다(이미 받았다면 같은 명령으로 코드가 되돌아오며, 데이터베이스 볼륨은 그대로입니다):

```bash
git checkout v0.2.16
```

데이터베이스, 스토리지 볼륨, `APP_KEY`는 그대로 이어집니다: 셋 다 보관하세요. 이 이미지의 새로운 점: [텔레메트리](#telemetry)는 끄지 않는 한 켜져 있습니다. 0.x 이미지는 Redis가 포함된 PHP를 실행했고, 새 이미지는 그 설정 중 일부와 함께 시작을 거부합니다:

1. `APP_KEY`를 저장하세요. 설정한 적이 없다면 0.x가 시작 시 로그에 사용 중인 키를 출력했습니다: 컨테이너를 다시 만들기 전에 복사한 뒤 설정하세요.
2. 데이터베이스를 백업하세요.
3. 마지막 0.x 이미지인 `ghcr.io/whisper-money/whisper-money:v0.2.16-production`을 한 번 시작하세요. 이미 0.2.16을 실행 중이더라도 마찬가지입니다: Compose에서는 `.env`에 `WHISPER_IMAGE`를 그것으로 설정하고 `up -d`를 실행하고, Coolify에서는 `image:` 줄을 바꾸고 재배포하세요. 이 이미지는 새 이미지가 실행할 수 없는 마지막 PHP 마이그레이션을 적용합니다: 새 이미지는 그것 없이는 시작을 거부합니다.
4. 이 개수가 줄어들지 않을 때까지 실행해 두세요. 새 이미지는 0.x가 큐에 넣은 작업을 실행할 수 없으므로 `failed_jobs`로 옮깁니다.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. `.env`에서 다음 변수를 변경하세요. Coolify에서는 템플릿을 다시 붙여넣거나 compose 파일에서 이 줄들을 편집하세요:

| 변수                   | 0.x             | 지금                                          |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`, 또는 삭제                       |
| `LOG_LEVEL`                | `error`         | `info`, `MAIL_MAILER=log`인 경우, 또는 메일이 보이지 않을 때 |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`, 또는 자체 Redis가 있다면 `redis` |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Redis를 실행하지 않는다면 삭제          |
| `APP_URL`                  | 아무 값이나 작동 | 앱을 여는 주소. 다른 호스트는 `400`을 받습니다 |
| `APP_KEY`                  | 비어 있을 수 있음  | 저장해 둔 키                            |
| `AI_PROVIDER`              | 모든 `laravel/ai` 제공자 | `gemini`, `ollama` 또는 `openai-compatible`([AI 제공자](#ai-provider)) |

6. 이미지를 `ghcr.io/whisper-money/whisper-money:latest`로 되돌리고(Compose에서는 `WHISPER_IMAGE` 삭제), 받아서 시작하세요. "remember me"를 체크하지 않은 사용자는 한 번 다시 로그인합니다.

PHP에 머무르려면 마지막 0.x 이미지에 고정하세요: `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | RSA 개인 키 경로, 컨테이너의 `/app` 기준 상대 경로(예: `storage/keys/enablebanking.pem`)           |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                            |

키를 스토리지 볼륨에 넣어 앱의 사용자가 읽을 수 있게 하세요:

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

세 가지 모두 함께 필요합니다. 하나라도 누락되면 오픈 뱅킹은 꺼진 상태로 유지되고 다른 기능에는 영향이 없습니다.

## AI 제공자

Whisper Money의 AI 기능(거래 분류, 자동화 규칙 제안, 요약)은 기본적으로 Google **Gemini**를 사용합니다. 제공자는 모델과 독립적으로 구성할 수 있습니다:

- `gemini`, 기본값;
- `ollama`, 자체 호스팅 **[Ollama](https://ollama.com)** 서버로, AI 처리를 완전히 로컬이고 비공개로 유지합니다: 데이터가 인프라를 떠나지 않습니다;
- `openai-compatible`, [OpenAI API를 말하는 모든 엔드포인트](#any-openai-compatible-endpoint)용.

다른 이름은 AI 기능이 실행될 때 실패합니다.

| 변수                        | 기본값               | 설명                                                                 |
| --------------------------- | -------------------- | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`             | 모든 AI 기능의 제공자. 한 번 설정하면 모두 전환됩니다.               |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`        | 규칙 제안에만 제공자를 재정의.                                       |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`        | 거래 분류에만 제공자를 재정의.                                       |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`        | 통계 보고서 요약에만 제공자를 재정의.                                 |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`        | 월간 요약에만 제공자를 재정의.                   |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`| 규칙 제안에 사용되는 모델.                                           |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`| 거래 분류에 사용되는 모델.                                           |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`| 통계 보고서 요약에 사용되는 모델.                                     |
| `AI_MONTHLY_SUMMARY_MODEL`   | `gemini-flash-latest`| 월간 요약에 사용되는 모델.                                   |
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
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

먼저 Ollama 서버에서 모델을 풀(pull)했는지 확인하세요(`ollama pull gemma3:12b`).
모든 `*_MODEL` 변수를 해당 서버가 가진 모델로 설정하세요.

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
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto`는 OrcaRouter가 모델을 선택하도록 합니다. 모델을 직접 지정하는 것(`provider/model-name`)도 작동합니다. 다른 모든 OpenAI 호환 엔드포인트도 동일한 형태를 따릅니다 — URL과 모델 이름만 바뀝니다.

## 라이선스

이 작품은
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc]에 따라 라이선스가 부여됩니다.

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
