# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

RepoVault는 로컬에서 실행되는 오픈소스 프로젝트 북마크 보관함입니다. GitHub 링크를 붙여 넣어 저장하거나 본인의 Star 목록을 동기화할 수 있습니다. 저장소 이름이 기억나지 않을 때는 용도, 태그, 개인 메모로 검색할 수 있으며, 프로젝트 삭제가 걱정된다면 소스 백업을 켜서 로컬에 ZIP 사본을 보관할 수 있습니다.

![샘플 데이터를 사용한 RepoVault 데스크톱 컬렉션](docs/images/home.png)

## 일상 사용법

1. **저장** — 홈 입력창에 저장소·파일·README·Issue 링크를 한 줄에 하나씩 붙여 넣습니다. 링크 저장은 Star를 누르지 않아도 됩니다. 서로 다른 경로로 수집된 같은 저장소는 하나로 병합 표시되며, 세부 페이지 링크는 상세 화면에 유지됩니다.
2. **정리** — 카테고리와 태그로 용도를 설명합니다. 자주 찾는 프로젝트는 즐겨찾기로 고정하고 본인만의 사용 시나리오를 한 줄 남겨 두세요. Watching, Fork, 브라우저 방문 기록에서 수동으로 가져올 수도 있습니다.
3. **찾기** — "화면 녹화 GIF"처럼 검색해 보세요. 여러 검색어가 서로 다른 필드에 나뉘어 있어도 일치합니다. 카테고리·출처·저장 시점으로 필터링하거나 로컬 README 내부를 검색할 수도 있습니다.
4. **소스 보호** — 중요한 프로젝트에 소스 백업을 켜고, 첫 다운로드가 성공한 뒤 로컬 파일을 확인하세요. 자주 쓰는 표시와 소스 백업은 독립적으로 설정할 수 있습니다.

## 동기화 및 업데이트

| 작업 | 기본 주기 | 동작 |
| --- | --- | --- |
| 내 Stars 동기화 | 기본 꺼짐. 켜면 시작 시 확인, 매시간 신규 확인, 매일 전체 대조 | 본인 Stars를 읽을 수 있는 GitHub Token 필요. 최초 동기화는 분할 조회하며 전체 확인 성공 후에만 Star 해제 표시를 갱신 |
| 저장된 자료 업데이트 | 매일(매주로 변경 가능) | 링크만 붙여 넣은 항목을 포함해 유효한 모든 GitHub 저장 항목의 설명과 README를 확인 |
| 중요 프로젝트 백업 | 켜는 즉시 다운로드, 이후 자료 확인 주기에 연동 | 기본 브랜치 커밋이 바뀌면 새 ZIP을 다운로드·검증하며 성공한 경우에만 로컬 파일 교체 |

서비스가 중지된 동안에는 예약 작업이 실행되지 않으며, 재시작 후 기한이 지난 항목을 보충 확인합니다. 백그라운드 작업 충돌을 피하려면 서비스 프로세스를 하나만 실행하세요. Star를 해제해도 로컬 저장 항목은 삭제되지 않으며, 휴지통으로 옮기면 업데이트가 일시 중지됩니다.

**각 중요 프로젝트는 가장 최근에 성공한 소스 백업 1건만 보관합니다.** 업스트림 저장소에 접근할 수 없거나 다운로드 검증에 실패하면 기존 로컬 파일이 유지됩니다. 백업을 끄면 이후 업데이트만 중단됩니다. 영구 삭제 시 ZIP 파일도 함께 삭제할지 확인하세요. 백업에는 전체 Git 히스토리, 다른 브랜치, 서브모듈, Release 첨부 파일이 포함되지 않습니다. Git LFS 대용량 파일이나 외부 의존성 보관 용도로 의존하지 마세요. 이전 버전 복구나 로컬 디스크 장애 대비가 필요하면 별도 백업을 유지하세요.

## 빠른 시작

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

브라우저에서 [로컬 컬렉션](http://127.0.0.1:8011)을 엽니다.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

브라우저에서 [로컬 컬렉션](http://127.0.0.1:8011)을 엽니다.

## Docker 실행

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

기본 서비스 주소:

```text
http://127.0.0.1:8011
```

Docker는 실행 데이터를 호스트에 마운트합니다:

```text
./.env   本地配置和密钥
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

이 디렉터리들은 로컬 실행 산출물이므로 공개 저장소에 커밋하지 않는 것을 권장합니다.

## 설정 안내

`.env.example`을 `.env`로 복사한 뒤 필요에 맞게 작성하세요:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

주요 설정 항목:

| 설정 항목 | 설명 |
| --- | --- |
| `DEEPSEEK_API_KEY` | AI 분류 또는 번역 폴백용 DeepSeek API 키 |
| `OPENAI_API_KEY` | AI 분류 또는 번역 폴백용 OpenAI API 키 |
| `GITHUB_TOKEN` | API 호출 한도를 높이기 위한 GitHub Personal Access Token |
| `GITHUB_API_BASE_URL` | GitHub API 기본 주소(기본값: `https://api.github.com`) |
| `TRANSLATION_PROVIDER` | 중국어 README 출처(`zdoc`, `api`, `disabled`) |

신규 설치 시 기본으로 로컬 규칙 기반 분류를 사용하며 외부 번역은 비활성화되어 있습니다. 공개 프로젝트를 저장하는 데 AI 키가 필요하지 않습니다. 온라인 분류나 번역을 켜면 처리에 필요한 내용이 선택한 서비스로 전송됩니다. 기존 인스턴스를 업그레이드할 때는 의도치 않은 외부 호출을 막기 위해 기존 설정과 `.env`를 점검하세요. GitHub 요청에는 인터넷이 필요하지만 저장된 콘텐츠는 오프라인으로 볼 수 있습니다.

## 로컬 저장소

업그레이드 전에 기존 데이터를 백업하고 본인의 `.env`를 유지하세요. 시작 시 누락된 데이터베이스 컬럼이 자동으로 추가됩니다. 기본 경로는 다음과 같습니다.

| 경로 | 내용 |
| --- | --- |
| `data/knowledge.db` | SQLite 저장 기록, 카테고리, 태그, 개인 메모 및 설정 |
| `data/backups/<id>.zip` | 중요 프로젝트당 1개만 유지되는 자동 소스 백업 |
| `data/backups/<id>.md`, `<id>.json` | 최근 가져온 README 및 확인 상태 |
| `vault/` | Obsidian에서 바로 열 수 있는 프로젝트 노트 및 인덱스 |
| `repos/` | 수동 Git 클론/업데이트용 작업 디렉터리(정기 ZIP 백업과 독립) |

## API 개요

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `POST` | `/api/links` | 하나 이상의 링크 제출 |
| `POST` | `/api/stars` | 본인 Stars 전체 동기화 및 출처별 병합 |
| `POST` | `/api/check` | 유효한 모든 GitHub 저장 항목 즉시 확인 |
| `POST` | `/api/items/{id}/check` | 단일 저장소 확인 |
| `GET` | `/api/items/{id}/zip` | 저장된 소스 아카이브 다운로드 |
| `POST` | `/api/categories` | 카테고리 생성 또는 수정 |
| `GET` | `/api/items` | 리소스 목록 조회 |
| `PATCH` | `/api/items/{id}` | 리소스 정보 수정 |
| `DELETE` | `/api/items/{id}` | 휴지통으로 이동 |
| `POST` | `/api/items/{id}/restore` | 휴지통에서 복원 |
| `DELETE` | `/api/items/{id}/permanent` | 휴지통 항목 영구 삭제(`?delete_zip=true`를 명시한 경우에만 소스 ZIP 삭제) |
| `POST` | `/api/items/{id}/reclassify` | 재분류 실행 |
| `POST` | `/api/import/browser-history` | 브라우저 방문 기록에서 GitHub 저장소 가져오기 |
| `POST` | `/api/import/github` | GitHub Star / Watching / Fork에서 가져오기 |
| `POST` | `/api/git/update/{id}` | 단일 저장소 업데이트 및 README 동기화 |
| `POST` | `/api/git/update-all` | 모든 GitHub 저장소 업데이트 |
| `POST` | `/api/readme/backfill` | README 일괄 보충 동기화 |
| `GET` | `/api/settings` | 공개 설정 조회 |
| `PUT` | `/api/settings` | 로컬 설정 업데이트 |
| `POST` | `/api/github/token` | 현재 프로세스용 GitHub Token 설정 |
| `DELETE` | `/api/github/token` | 현재 프로세스용 GitHub Token 제거 |

브라우저 방문 기록 및 GitHub 일괄 가져오기 API는 `?wait=1`을 지원합니다. `PATCH /api/items/{id}`에 `{"backup_enabled":true}`를 보내 소스 백업을 켤 수 있습니다. `PUT /api/settings`에 `{"refresh_days":"7","sync_stars":"1"}`을 보내 주간 확인으로 전환하고 Star 동기화를 활성화할 수 있습니다.

## 개발 및 테스트

이 앱은 Python 3.10+, FastAPI, SQLite, Jinja2 및 순수 JavaScript/CSS를 사용하며 프런트엔드 빌드가 필요 없습니다.

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

프로젝트 규칙:

- 백엔드는 FastAPI 서비스와 로컬 파일 시스템 우선 원칙을 유지합니다.
- 프런트엔드는 순수 JavaScript를 사용하며 Node 빌드 체인을 도입하지 않습니다.
- 새 설정을 추가할 때 `.env.example`과 README를 함께 업데이트합니다.
- 새 엔드포인트나 핵심 동작을 추가할 때 pytest를 보강합니다.
- `.env`, 데이터베이스, 개인 지식 보관함, 클론된 저장소, 캐시 디렉터리를 커밋하지 않습니다.

## 보안 안내

다음 항목은 커밋하지 마세요:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- 모든 API 키, GitHub Token, 개인 키, 쿠키, 브라우저 방문 기록 데이터베이스

저장소의 `.env.example`에는 빈 항목만 남기고, 실제 시크릿은 로컬 `.env` 또는 시스템 환경 변수에만 보관하세요.

GitHub Token에는 최소 권한 부여를 권장합니다. 공개 저장소 README 동기화는 보통 공개 콘텐츠 읽기 권한만으로 충분하며, 비공개 저장소에 접근할 경우 필요한 범위의 읽기 전용 권한만 부여하세요.

## 자주 묻는 질문

### GitHub API 403 또는 호출 한도 초과

`.env`에 `GITHUB_TOKEN`을 설정하거나 설정 페이지에서 GitHub Personal Access Token을 임시로 붙여 넣은 뒤 다시 시도하세요.

### 중국어 README가 생성되지 않음

`TRANSLATION_PROVIDER`를 확인하세요:

- `zdoc`: 색인된 공개 저장소 페이지에서 번역본을 가져옵니다. "설정 → 분류 및 번역 → README 번역"에서 `zdoc`을 선택해 저장한 뒤 프로젝트 상세 페이지에서 "지금 확인"을 클릭하세요. 정기 확인 시에도 번역본이 갱신됩니다. 중국어 파일 `README_ZH.md`는 로컬 프로젝트 노트 옆에 저장되며 상세 페이지에서 열람 및 다운로드할 수 있습니다. 업스트림 저장소에 푸시되거나 소스 ZIP을 수정하지 않습니다. 미색인 또는 가져오기 실패 시 기존 파일이 유지됩니다.
- `api`: 설정된 DeepSeek 또는 OpenAI를 사용해 번역합니다.
- `disabled`: 업스트림 원본 README와 저장소에 이미 포함된 중국어 README만 저장합니다.

## 라이선스

이 프로젝트는 [MIT License](LICENSE)로 오픈소스 공개되어 있습니다. 원본 저작권 표시와 라이선스 전문을 유지하는 한 자유롭게 사용, 복사, 수정 및 배포할 수 있습니다.
