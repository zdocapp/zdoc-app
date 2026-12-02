# LangMap

LangMap은 전 세계 언어의 구문과 표현을 수집하고, 언어 간 차이를 보여주며, 언어 애호가들에게 가치 있는 학습 자료를 제공하는 오픈소스 커뮤니티 기반 언어 지도 플랫폼입니다.

**[→ langmap.io 시작하기](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## 주요 기능

- **언어 지도** — 홈페이지 히트맵을 통해 전 세계 각 언어의 분포와 코퍼스 풍부도를 시각화 (Leaflet + OpenStreetMap)
- **표현 검색** — 키워드, 언어, 지역 등 다차원 검색 및 필터링을 지원하여 표현 그룹(Expression Group) 내 다양한 언어의 번역 비교 가능
- **표현 기여** — 사용자가 새 표현을 제출하거나 동일한 의미의 다국어 표현을 일괄 제출하면 시스템이 자동으로 표현 그룹으로 분류
- **학습 핸드북(Handbook)** — Markdown 기반의 구조화된 학습 노트로, 표현 그룹을 삽입한 후 대상 언어를 동적으로 전환하고 번역을 실시간 렌더링 가능
- **컬렉션** — 공개 또는 비공개 표현 컬렉션을 만들어 손쉽게 정리하고 공유
- **언어 목록** — 언어별로 모든 항목을 탐색하고 각 언어의 코퍼스 통계 확인
- **다국어 인터페이스** — UI 언어의 동적 전환을 지원하며 커뮤니티가 온라인으로 번역에 기여 가능

> 자세한 기능 계획은 [PRD](./docs/specs/PRD.md), 기술 아키텍처는 [시스템 아키텍처 설계](./docs/design/system/architecture.md)를 참조하세요.

## 기술 스택

| 계층 | 기술 |
|------|------|
| 프론트엔드 | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| 백엔드 | Hono + TypeScript + Cloudflare Workers |
| 데이터베이스 | PostgreSQL + R2 (객체 스토리지) |
| 배포 | Cloudflare Workers + Assets |

## 개발 참여

### 환경 준비

- Node.js >= 22
- npm

### 프론트엔드 개발

```bash
cd web
npm install
npm run dev
```

### 백엔드 개발

```bash
cd backend
npm install
npm run dev
```

백엔드는 로컬 Wrangler로 실행되며 `DATABASE_URL`을 통해 로컬 또는 테스트 PostgreSQL에 연결합니다. R2는 로컬 에뮬레이션을 사용합니다. 번역은 Worker 서버 측의 공식 `openai` SDK를 통해 Cloudflare Workers AI OpenAI 호환 API를 호출합니다.

### 로컬 풀스택 개발

```bash
./dev.sh
```

`./dev.sh`는 프론트엔드와 Worker를 실행하고 `backend/.dev.vars` 또는 환경 변수의 `DATABASE_URL`을 확인합니다. 데이터베이스 스키마/마이그레이션은 `scripts/postgres/manage.py`에서 관리하며 dev 스크립트에서는 데이터를 재구축하거나 삭제하지 않습니다.

- `./dev.sh`: 로컬 풀스택 서비스를 시작합니다.
- `./dev.sh --port=8790`: 로컬 API를 지정된 포트에 바인딩하며, 프론트엔드는 해당 포트로 프록시합니다.
- macOS에서는 Homebrew로 PostgreSQL을 설치할 수 있으며, 애플리케이션과 임포터는 Homebrew나 `psql`에 의존하지 않습니다.

번역 기능을 사용하려면 `backend/.dev.vars`에 Cloudflare 자격 증명을 구성해야 합니다(이 파일은 커밋되지 않음):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

로컬 Wrangler는 `.dev.vars`를 Worker에 자동으로 로드하며, `VITE_` 접두사가 없는 토큰은 Vite의 `import.meta.env`를 통해 브라우저에 노출되지 않습니다. Cloudflare에 배포할 때 계정 ID는 이미 `backend/wrangler.jsonc`에 구성되어 있으므로 API 토큰을 Worker 시크릿으로 설정하세요:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### 전체 빌드

```bash
./build.sh
```

이 스크립트는 프론트엔드 종속성을 설치하고 프론트엔드 앱을 빌드한 뒤 결과물을 `backend/public` 디렉터리에 복사합니다.

### 데이터베이스 구성

빈 PostgreSQL 데이터베이스를 생성한 후 `DATABASE_URL`로 베이스라인을 초기화하세요:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

macOS에서는 Homebrew로 로컬 PostgreSQL을 설치하고 시작할 수 있습니다:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

로컬 `.dev.vars`에는 최소한 다음이 필요합니다:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

사전 canonical CSV는 먼저 `--check`로 검증한 다음 동일한 `DATABASE_URL`로 `--apply`를 실행합니다. 진입점과 필드 계약은 [scripts inventory](./docs/runbooks/scripts-inventory.md)에 기록되어 있습니다.

### 기여 가이드

1. 이 저장소를 포크합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feat/your-feature`)
3. 변경 사항을 커밋합니다 (`git commit -m 'feat: add your feature'`)
4. 브랜치에 푸시합니다 (`git push origin feat/your-feature`)
5. Pull Request를 생성합니다

## 배포

코드를 `main` 브랜치에 푸시하면 Cloudflare가 수동 작업 없이 자동으로 빌드 및 배포합니다.

수동 배포가 필요한 경우:

```bash
./deploy.sh
```

이 명령은 먼저 프론트엔드를 빌드한 다음 Wrangler를 사용하여 프론트엔드 정적 리소스(Cloudflare Assets)와 백엔드 API(Cloudflare Workers)를 Cloudflare 엣지 네트워크에 함께 배포합니다.

실제 서비스에 반영하지 않고 배포 내용만 검증하려면:

```bash
./deploy.sh --dry-run
```

백엔드 변경이 없는 경우 프론트엔드 빌드를 건너뛸 수 있습니다:

```bash
./deploy.sh --skip-build
```

## 문서

- [비즈니스 요구사항 문서 (BRD)](./docs/specs/BRD.md)
- [제품 요구사항 문서 (PRD)](./docs/specs/PRD.md)
- [시스템 아키텍처 설계](./docs/design/system/architecture.md)
- [API 문서](./docs/api/)
- [기능 모듈 설계](./docs/design/features/)

## 라이선스

[Apache-2.0](./LICENSE)
