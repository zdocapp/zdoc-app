# Gitingest

[![Gitingest 첫 화면 스크린샷](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

모든 Git 저장소를 LLM 프롬프트에 친화적인 텍스트 인제스트(ingest)로 변환합니다.

모든 GitHub URL에서 `hub`를 `ingest`로 바꾸기만 해도 해당 다이제스트에 접근할 수 있습니다.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Chrome 확장 프로그램](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Firefox 부가 기능](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 주요 기능

- **간편한 코드 컨텍스트**: Git 저장소 URL이나 디렉토리에서 텍스트 다이제스트 추출
- **스마트 포매팅**: LLM 프롬프트에 최적화된 출력 형식
- **제공되는 통계**:
  - 파일 및 디렉토리 구조
  - 추출 크기
  - 토큰 수
- **CLI 도구**: 셸 명령어로 실행
- **Python 패키지**: 코드에서 직접 임포트하여 사용

## 📚 요구 사항

- Python 3.8+
- 비공개 저장소용: GitHub 개인용 액세스 토큰(PAT). [**여기**에서 토큰을 생성하세요!](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 설치

Gitingest는 [PyPI](https://pypi.org/project/gitingest/)에서 이용할 수 있습니다.
`pip`을 사용하여 설치할 수 있습니다:

```bash
pip install gitingest
```

또는 셀프 호스팅용 서버 종속성을 포함하려면 다음을 실행하세요:

```bash
pip install gitingest[server]
```

하지만 `pipx`를 사용하여 설치하는 것도 좋은 방법입니다.
선호하는 패키지 관리자를 사용하여 `pipx`를 설치할 수 있습니다.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

pipx를 처음 사용하는 경우 다음을 실행하세요:

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 브라우저 확장 프로그램 사용법

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Chrome 웹 스토어에서 Gitingest 확장 프로그램 받기"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Chrome 웹 스토어에서 이용 가능" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Firefox 부가 기능에서 Gitingest 확장 프로그램 받기"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Firefox용 부가 기능 받기" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Microsoft Edge 추가 기능에서 Gitingest 확장 프로그램 받기"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Edge 추가 기능에서 받기" /></a>
<!-- markdownlint-enable MD033 -->

이 확장 프로그램은 [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension)에서 오픈 소스로 공개되어 있습니다.

저장소에 이슈나 기능 요청을 자유롭게 남겨주세요.

## 💡 명령줄 사용법

`gitingest` 명령줄 도구를 사용하면 코드베이스를 분석하고 내용의 텍스트 덤프를 생성할 수 있습니다.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

비공개 저장소의 경우 `--token/-t` 옵션을 사용하세요.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

기본적으로 `.gitignore`에 나열된 파일은 건너뜁니다. 다이제스트에 해당 파일들을 포함해야 한다면 `--include-gitignored`를 사용하세요.

기본적으로 다이제스트는 현재 작업 디렉토리의 텍스트 파일(`digest.txt`)에 기록됩니다. 출력은 두 가지 방식으로 사용자 지정할 수 있습니다:

- `--output/-o <filename>`을 사용하여 특정 파일에 쓰기.
- `--output/-o -`를 사용하여 `STDOUT`으로 직접 출력(다른 도구로 파이핑할 때 유용함).

다음 명령어로 더 많은 옵션과 사용 세부 정보를 확인하세요:

```bash
gitingest --help
```

## 🐍 Python 패키지 사용법

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

비공개 저장소의 경우 토큰을 전달할 수 있습니다:

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

기본적으로 파일에 쓰지 않지만 `output` 인자를 사용하여 활성화할 수 있습니다.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Jupyter Notebook 사용법

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Jupyter Notebook은 기본적으로 비동기로 동작하기 때문입니다.

## 🐳 셀프 호스팅

### Docker 사용

1. 이미지 빌드:

   ``` bash
   docker build -t gitingest .
   ```

2. 컨테이너 실행:

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

애플리케이션은 `http://localhost:8000` 주소에서 사용할 수 있습니다.

도메인에서 호스팅하는 경우 `ALLOWED_HOSTS` 환경 변수를 통해 허용된 호스트 이름을 지정할 수 있습니다.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### 환경 변수

애플리케이션은 다음 환경 변수를 사용하여 구성할 수 있습니다:

- **ALLOWED_HOSTS**: 쉼표로 구분된 허용 호스트 이름 목록(기본값: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1")
- **GITINGEST_METRICS_ENABLED**: Prometheus 메트릭 서버 활성화(활성화하려면 아무 값이나 설정)
- **GITINGEST_METRICS_HOST**: 메트릭 서버의 호스트(기본값: "127.0.0.1")
- **GITINGEST_METRICS_PORT**: 메트릭 서버의 포트(기본값: "9090")
- **GITINGEST_SENTRY_ENABLED**: Sentry 오류 추적 활성화(활성화하려면 아무 값이나 설정)
- **GITINGEST_SENTRY_DSN**: Sentry DSN(Sentry가 활성화된 경우 필수)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**: 성능 데이터 샘플링 비율(기본값: "1.0", 범위: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**: 프로파일 세션 샘플링 비율(기본값: "1.0", 범위: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**: 프로파일 수명 주기 모드(기본값: "trace")
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**: 기본 개인 식별 정보 전송 여부(기본값: "true")
- **S3_ALIAS_HOST**: S3 리소스에 액세스하기 위한 공개 URL/CDN(기본값: "127.0.0.1:9000/gitingest-bucket")
- **S3_DIRECTORY_PREFIX**: S3 파일 경로의 선택적 접두사(설정 시 모든 S3 경로 앞에 이 값이 붙음)

### Docker Compose 사용

이 프로젝트에는 개발 및 프로덕션 환경 모두에서 애플리케이션을 쉽게 실행할 수 있는 `compose.yml` 파일이 포함되어 있습니다.

#### Compose 파일 구조

`compose.yml` 파일은 `&app-base`와 `<<: *app-base`를 사용하는 YAML 앵커를 통해 서비스 간에 공유되는 공통 구성을 정의합니다:

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### 서비스

이 파일은 세 가지 서비스를 정의합니다:

1. **app**: 프로덕션 서비스 구성
   - `prod` 프로필 사용
   - Sentry 환경을 "production"으로 설정
   - `restart: unless-stopped`로 안정적인 운영을 위해 구성

2. **app-dev**: 개발 서비스 구성
   - `dev` 프로필 사용
   - 디버그 모드 활성화
   - 실시간 개발을 위해 소스 코드 마운트
   - 더 빠른 개발을 위해 핫 리로딩 사용

3. **minio**: 개발용 S3 호환 객체 스토리지
   - `dev` 프로필 사용(개발 모드에서만 사용 가능)
   - 로컬 개발용 S3 호환 스토리지 제공
   - 접속 방법:
     - API: 포트 9000 ([localhost:9000](http://localhost:9000))
     - 웹 콘솔: 포트 9001 ([localhost:9001](http://localhost:9001))
   - 기본 관리자 자격 증명:
     - 사용자 이름: `minioadmin`
     - 비밀번호: `minioadmin`
   - 환경 변수로 구성 가능:
     - `MINIO_ROOT_USER`: 사용자 지정 관리자 사용자 이름(기본값: minioadmin)
     - `MINIO_ROOT_PASSWORD`: 사용자 지정 관리자 비밀번호(기본값: minioadmin)
   - Docker 볼륨을 통한 영구 스토리지 포함
   - 버킷과 애플리케이션 전용 자격 증명을 자동 생성:
     - 버킷 이름: `gitingest-bucket` (`S3_BUCKET_NAME`으로 구성 가능)
     - 액세스 키: `gitingest` (`S3_ACCESS_KEY`로 구성 가능)
     - 시크릿 키: `gitingest123` (`S3_SECRET_KEY`로 구성 가능)
   - 이 자격 증명은 환경 변수를 통해 app-dev 서비스에 자동으로 전달됩니다:
     - `S3_ENDPOINT`: MinIO 서버 URL
     - `S3_ACCESS_KEY`: S3 버킷용 액세스 키
     - `S3_SECRET_KEY`: S3 버킷용 시크릿 키
     - `S3_BUCKET_NAME`: S3 버킷 이름
     - `S3_REGION`: S3 버킷 리전(기본값: us-east-1)
     - `S3_ALIAS_HOST`: S3 리소스에 액세스하기 위한 공개 URL/CDN(기본값: "127.0.0.1:9000/gitingest-bucket")

#### 사용 예시

개발 모드에서 애플리케이션을 실행하려면:

```bash
docker compose --profile dev up
```

프로덕션 모드에서 애플리케이션을 실행하려면:

```bash
docker compose --profile prod up -d
```

애플리케이션을 빌드하고 실행하려면:

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 기여하기

### 비기술적 기여 방법

- **이슈 생성**: 버그를 발견했거나 새로운 기능에 대한 아이디어가 있다면 GitHub에서 [이슈를 생성](https://github.com/coderamp-labs/gitingest/issues/new)해 주세요. 요청을 추적하고 우선순위를 정하는 데 도움이 됩니다.
- **널리 알리기**: Gitingest가 마음에 드신다면 친구, 동료 및 소셜 미디어에 공유해 주세요. 커뮤니티를 키우고 Gitingest를 더욱 발전시키는 데 큰 도움이 됩니다.
- **Gitingest 사용하기**: 최고의 피드백은 실제 사용에서 나옵니다! 문제를 겪거나 개선 아이디어가 있다면 GitHub에서 [이슈를 생성](https://github.com/coderamp-labs/gitingest/issues/new)하거나 [Discord](https://discord.com/invite/zerRaGK9EC)로 연락해 알려주세요.

### 기술적 기여 방법

Gitingest는 간단한 Python 및 HTML 코드베이스로 첫 기여자도 쉽게 참여할 수 있도록 지향합니다. 코드 작업 중 도움이 필요하면 [Discord](https://discord.com/invite/zerRaGK9EC)로 문의해 주세요. Pull Request를 만드는 자세한 방법은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 참조하세요.

## 🛠️ 기술 스택

- [Tailwind CSS](https://tailwindcss.com) - 프론트엔드
- [FastAPI](https://github.com/fastapi/fastapi) - 백엔드 프레임워크
- [Jinja2](https://jinja.palletsprojects.com) - HTML 템플릿
- [tiktoken](https://github.com/openai/tiktoken) - 토큰 수 추정
- [posthog](https://github.com/PostHog/posthog) - 뛰어난 분석 도구
- [Sentry](https://sentry.io) - 오류 추적 및 성능 모니터링

### JavaScript/FileSystemNode 패키지를 찾고 계신가요?

NPM 대안인 📦 Repomix를 확인해 보세요: <https://github.com/yamadashy/repomix>

## 🚀 프로젝트 성장

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
