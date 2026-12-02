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

GitHub RepoVault는 로컬 우선(local-first) GitHub 리소스 지식 저장소 도구입니다. GitHub 저장소, 아티클 및 동영상 링크를 수집하고 메타데이터를 자동으로 가져와 분류 및 정리하며, 저장소 README를 Obsidian에서 바로 열 수 있는 Markdown 지식 저장소로 동기화합니다.

오픈 소스 프로젝트를 자주 즐겨찾기하고 Star / Watching / Fork의 리소스를 로컬 자료실로 축적하려는 사용자에게 적합합니다. 모든 실행 데이터는 기본적으로 로컬에 저장되며, API 키와 GitHub 토큰은 환경 변수 또는 `.env`에서만 읽고 데이터베이스에는 기록되지 않습니다.

## 인터페이스 미리보기

![RepoVault 홈 미리보기](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## 주요 기능

- 일괄 링크 가져오기: 여러 URL을 수동으로 붙여넣기 지원.
- GitHub 계정 가져오기: Star, Watching, Fork한 저장소 가져오기 지원.
- 브라우저 기록 가져오기: 로컬 브라우저 기록에서 방문한 GitHub 저장소 추출.
- README 동기화: 업스트림 저장소의 원본 `README.md`를 우선 저장.
- 중국어 README: 기본 중국어 README를 발견하면 `README_ZH.md`로 저장하며, zdoc을 통해 동기화된 중국어 버전도 가져올 수 있음.
- AI 기반 분류: DeepSeek 또는 OpenAI를 사용하여 분류, 요약, 태그 및 저장 사유를 생성할 수 있으며, 키가 없는 경우 오프라인 폴백 분류를 사용함.
- Obsidian 친화적: `분류/하위분류/리소스명` 구조로 Markdown 디렉터리와 인덱스 생성.
- 로컬 Git 유지 관리: 저장된 GitHub 저장소를 로컬 `repos/`로 clone / pull 가능.
- 로컬 웹 인터페이스: FastAPI + Jinja2 템플릿 + 순수 JavaScript로 구성되어 프론트엔드 빌드 과정이 없음.

## 기술 스택

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- 순수 JavaScript / CSS
- pytest
- Docker / Docker Compose

## 빠른 시작

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

브라우저에서 열기:

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

브라우저에서 열기:

```text
http://127.0.0.1:8011
```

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
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

이 디렉터리들은 모두 로컬 실행 산출물이므로 공개 저장소에 커밋하지 않는 것이 좋습니다.

## 구성 안내

`.env.example`을 `.env`로 복사한 뒤 필요에 따라 입력하세요:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

주요 설정 항목:

| 설정 항목 | 설명 |
| --- | --- |
| `DEEPSEEK_API_KEY` | AI 분류 또는 번역 폴백에 사용되는 DeepSeek API 키 |
| `OPENAI_API_KEY` | AI 분류 또는 번역 폴백에 사용되는 OpenAI API 키 |
| `GITHUB_TOKEN` | API 속도 제한을 높이기 위한 GitHub Personal Access Token |
| `GITHUB_API_BASE_URL` | GitHub API 주소, 기본값 `https://api.github.com` |
| `TRANSLATION_PROVIDER` | 중국어 README 출처, `zdoc`, `api`, `disabled` 중 선택 |

AI 키를 구성하지 않아도 프로젝트는 정상 실행되며, 분류와 요약에는 오프라인 규칙이 폴백으로 사용됩니다.

## 워크플로

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

핵심 디렉터리 구성:

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## API 개요

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `POST` | `/api/links` | 하나 이상의 링크 제출 |
| `GET` | `/api/items` | 리소스 목록 조회 |
| `PATCH` | `/api/items/{id}` | 리소스 정보 수정 |
| `DELETE` | `/api/items/{id}` | 휴지통으로 이동 |
| `POST` | `/api/items/{id}/restore` | 휴지통에서 복원 |
| `DELETE` | `/api/items/{id}/permanent` | 인덱스 레코드 영구 삭제 |
| `POST` | `/api/items/{id}/reclassify` | 재분류 |
| `POST` | `/api/import/browser-history` | 브라우저 기록에서 GitHub 저장소 가져오기 |
| `POST` | `/api/import/github` | GitHub Star / Watching / Fork에서 가져오기 |
| `POST` | `/api/git/update/{id}` | 단일 저장소 업데이트 및 README 동기화 |
| `POST` | `/api/git/update-all` | 모든 GitHub 저장소 업데이트 |
| `POST` | `/api/readme/backfill` | README 일괄 보완 동기화 |
| `GET` | `/api/settings` | 공개 설정 보기 |
| `PUT` | `/api/settings` | 로컬 설정 업데이트 |
| `POST` | `/api/github/token` | 현재 프로세스 내 GitHub 토큰 설정 |
| `DELETE` | `/api/github/token` | 현재 프로세스 내 GitHub 토큰 지우기 |

가져오기 API는 `?wait=1`을 지원하여 스크립트가 작업 완료를 기다리기 쉽도록 합니다.

## 개발 및 테스트

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

프로젝트 규칙:

- 백엔드는 FastAPI 서비스와 로컬 파일 시스템 우선을 유지합니다.
- 프론트엔드는 Node 빌드 체인을 도입하지 않고 순수 JavaScript를 사용합니다.
- 새 설정 추가 시 `.env.example`과 README를 함께 업데이트합니다.
- 새 엔드포인트나 핵심 동작 추가 시 pytest를 보완합니다.
- `.env`, 데이터베이스, 개인 지식 저장소, 복제된 저장소, 캐시 디렉터리는 저장소에 커밋하지 않습니다.

## 보안 안내

다음 내용은 커밋하지 마세요:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- 모든 API 키, GitHub 토큰, 개인 키, 쿠키, 브라우저 기록 데이터베이스

저장소의 `.env.example`에는 빈 필드만 남겨 두고, 실제 비밀 값은 로컬 `.env` 또는 시스템 환경 변수에만 보관하세요.

GitHub 토큰은 최소 권한으로 사용하는 것을 권장합니다. 공개 저장소 README 동기화는 일반적으로 공개 콘텐츠 읽기 권한만 필요하며, 비공개 저장소에 접근하는 경우 필요에 따라 읽기 전용 권한만 부여하세요.

## 자주 묻는 질문

### GitHub API 403 또는 속도 제한 부족

`.env`에 `GITHUB_TOKEN`을 설정하거나, 설정 페이지에 임시로 GitHub Personal Access Token을 붙여넣은 후 다시 시도하세요.

### 중국어 README가 생성되지 않음

`TRANSLATION_PROVIDER`를 확인하세요:

- `zdoc`: zdoc에서 중국어 README 가져오기를 시도합니다.
- `api`: 설정된 DeepSeek 또는 OpenAI를 사용하여 번역합니다.
- `disabled`: 업스트림 원본 README와 저장소 내 기존 중국어 README만 저장합니다.

## 라이선스

이 프로젝트는 [MIT License](LICENSE)에 따라 오픈 소스로 공개됩니다. 원본 저작권 고지와 라이선스 전문을 유지하는 조건으로 본 프로젝트의 코드를 자유롭게 사용, 복사, 수정 및 배포할 수 있습니다.
