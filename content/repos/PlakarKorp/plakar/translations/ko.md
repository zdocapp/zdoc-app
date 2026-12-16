<div align="center">

<img src="./docs/banner.png" alt="Plakar: 오픈 소스 백업 엔진" />

# Plakar: 오픈 소스 백업 엔진

**암호화, 중복 제거, 검증 가능 및 확장 가능.**

제로 트러스트 암호화와 벤더 종속성 없이 무엇이든 백업하고, 어디에나 저장하며, 어디서든 복원하세요.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## Plakar란 무엇인가요?

Plakar는 [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store)과 [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/)로 구동되는 오픈 소스 백업 솔루션입니다. 데이터의 스냅샷을 생성하여 암호화되고 중복이 제거된 저장소에 보관하며, 나중에 이를 검사, 검증 및 복원할 수 있습니다.

Plakar는 2021년 3월부터 공개적으로 개발되어 왔습니다. 릴리스 목록은 [릴리스 페이지](https://github.com/PlakarKorp/plakar/releases)에서 확인할 수 있으며, 변경 노트는 [CHANGELOG.md](./CHANGELOG.md)에 정리되어 있습니다.

Plakar는 고급 데이터 보호 시나리오를 구현할 수 있게 해주는 오픈 소스 불변 데이터 저장소인 [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store)에 백업을 저장합니다.

[통합(integrations)](https://www.plakar.io/integrations)을 통해 Plakar는 일반 파일과 함께 데이터베이스, Kubernetes 워크로드, 오브젝트 스토리지 및 기타 소스도 백업하고 복원할 수 있습니다.

Plakar의 차별점:

- 스냅샷을 탐색할 수 있습니다: 내용을 검사하거나, 두 스냅샷을 비교하거나, 나머지를 건드리지 않고 단일 파일만 복원할 수 있습니다.
- 모든 스냅샷은 아무것도 복원하지 않고도 독립적으로 검증할 수 있습니다.
- 백업은 중복 제거 및 압축되므로 많은 스냅샷을 보관해도 스토리지 비용이 배로 늘어나지 않습니다.
- [감사된 암호화 구현](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/)을 통해 데이터와 메타데이터를 모두 암호화합니다.
- Plakar는 추가 소스, 스토리지 백엔드 및 대상을 위한 통합을 통해 확장할 수 있습니다.

Plakar는 명령줄 또는 내장 웹 UI를 통해 사용할 수 있습니다.

## 빠른 시작

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

사전 빌드된 바이너리와 Debian/Ubuntu apt 저장소도 제공됩니다: [설치](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/)를 참조하세요. 전체 단계별 안내는 [빠른 시작 가이드](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)를 참조하세요.

## S3에 백업하기

저장소는 모든 S3 호환 버킷에 직접 둘 수 있습니다:

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

사전 빌드된 패키지를 사용하려면 `plakar login`이 필요합니다. 계정이 없는 경우 `plakar pkg build s3`로 오픈 소스 통합을 소스에서 직접 빌드할 수 있습니다. [S3 통합 페이지](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/)를 참조하세요.

## 설치

### Homebrew

```sh
brew install plakar
```

### Debian 및 Ubuntu

Plakar는 apt 저장소를 제공합니다. 설정 명령은 [설치 가이드](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/)를 참조하세요.

### 사전 빌드된 바이너리

플랫폼에 맞는 바이너리를 다운로드하세요: https://www.plakar.io/download

### 소스에서 빌드

Plakar는 Go 1.23.3 이상이 필요합니다.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest`는 웹 UI가 포함된 최신 릴리스를 설치합니다. `main` 브랜치 빌드에는 포함되지 않습니다: `go install github.com/PlakarKorp/plakar@main`이나 클론에서 `make`를 실행하면 `plakar ui`는 API와 UI를 얻는 방법을 설명하는 페이지를 제공합니다. 클론에서 UI를 빌드하려면 `make` 전에 `make ui`를 실행하세요. Node.js와 pnpm이 필요합니다.

## Plakar 더 활용하기

**아카이브.** `plakar ptar`를 사용해 하나 이상의 스냅샷을 `.ptar` 아카이브로 내보낼 수 있습니다. `.ptar` 파일은 자체 포함형이며 중복 제거, 압축 및 암호화된 아카이브입니다.

**통합.** Plakar는 패키지 관리자를 통해 추가 백업 소스와 스토리지 백엔드를 지원합니다. 사용 가능한 통합에는 PostgreSQL, MySQL, etcd, Kubernetes, S3 호환 오브젝트 스토리지 등이 포함됩니다.

```sh
plakar pkg add <integration>
```

**분산 저장소.** Kloset 저장소는 여러 위치 간에 동기화하여 3-2-1 백업 전략이나 이기종 환경 전반의 고급 푸시, 풀 및 동기화 워크플로를 구현할 수 있습니다.

```sh
plakar at /var/backups sync to @s3
```

**보존 정책.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1`은 일주일 동안 하루에 스냅샷 1개, 1년 동안 한 달에 스냅샷 1개를 유지합니다. `-apply`를 추가하기 전까지는 삭제 대상만 출력합니다. 이후 `plakar maintenance`가 7일의 유예 기간을 거쳐 공간을 회수합니다.

**예약 백업.** Plakar는 데몬으로 실행되지 않습니다. 일정에 따라 백업하려면 systemd 타이머나 cron에서 `plakar backup`을 실행하세요. [백업 예약](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/)을 참조하세요.

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**복원된 파일이 저장되는 위치.** `restore -to`는 백업된 경로의 내용을 대상 디렉터리에 직접 기록합니다. 스냅샷을 `/etc`에서 찍었다면 `plakar at /var/backups restore -to /tmp/restore <id>`는 `/tmp/restore/etc/hosts`가 아니라 `/tmp/restore/hosts`를 생성합니다. 단일 디렉터리나 파일을 복원하려면 스냅샷 ID에 해당 경로를 추가하세요: `<id>:/etc/ssh`.

지원되는 워크플로의 전체 목록은 [문서](https://www.plakar.io/docs/community)를 참조하세요.

## 문서

https://www.plakar.io/docs/community

문서는 마이너 릴리스 단위로 버전이 관리됩니다. `v1.1.0` 하위 페이지는 최신 버전을 포함한 모든 1.1.x 릴리스를 다룹니다.

- [빠른 시작](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [명령 참조](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [통합](https://www.plakar.io/integrations)

## 기여 및 이슈 제보

풀 리퀘스트를 열기 전에 [기여 가이드라인](./CONTRIBUTING.md)과 [행동 강령](./CODE_OF_CONDUCT.md)을 읽어주세요.

버그를 발견했거나 변경을 요청하려면 이슈를 열어주세요:

https://github.com/PlakarKorp/plakar/issues

## 릴리스

릴리스 태그에는 빌드된 웹 UI가 포함되며 `main`에는 포함되지 않습니다. 릴리스는 `release/vX.Y` 브랜치에서 분기됩니다: 새 마이너 버전을 위해 `main`에서 생성하고 패치 릴리스에 재사용하세요. `vX.Y.Z`를 릴리스하려면:

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

패치 릴리스를 포함한 모든 릴리스에서 `make release-ui`를 실행하세요: 브랜치에는 이미 이전 릴리스의 UI가 들어 있으며, 릴리스 워크플로는 자체 `ui/web/src`에서 빌드되지 않은 UI가 포함된 태그를 거부합니다.

## 커뮤니티

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## 변경 로그

릴리스 노트와 버전 기록은 [CHANGELOG.md](./CHANGELOG.md)를 참조하세요.
