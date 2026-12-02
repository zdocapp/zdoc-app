# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry는 단일 셸 스크립트 `smartentry.sh`로 구현된 범용 올인원 Docker 엔트리포인트입니다. 템플릿 처리, 패치 적용, 볼륨 초기화 및 권한 조정을 포함하여 런타임에 "assets" 디렉터리로부터 컨테이너를 구성합니다.

- 라이선스: MIT(`LICENSE` 참조)
- 메인 프로그램: `smartentry.sh`
- 메인테이너용 선택적 CI 도우미: `smartentry-build`(`.github/workflows/build.yml`에서 사용)

---

## Smartentry의 역할

컨테이너 시작 시 Smartentry는 다음을 수행할 수 있습니다:
- `env` 파일에서 환경 변수를 로드(선택적 덮어쓰기 가능)하고 필수 변수를 검증합니다.
- 환경 변수의 값으로 `{{VARNAME}}`을 치환하면서 `rootfs/` 템플릿을 `/`에 반영합니다.
- 빌드 타임 또는 런타임에 `patch/`의 `patch`/diff 파일을 적용합니다.
- 첫 실행 시 아카이브에서 영구 볼륨을 초기화하고 선택적으로 소유권을 수정합니다.
- 기록된 `chmod.list`를 기반으로 파일 모드와 소유권을 조정합니다.
- 템플릿 처리 전과 메인 프로세스 실행 전에 선택적 훅을 실행합니다.
- 지정된 사용자 또는 UID/GID로 메인 프로그램을 실행합니다.

이 모든 동작은 환경 변수(아래 참조)와 에셋 디렉터리(기본값 `/opt/smartentry/HEAD`)를 통해 제어됩니다.

## 빠른 시작

최소 Dockerfile:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

이미지에 마운트하거나 구워 넣는 에셋 예시:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

실행:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## 사전 빌드된 이미지

이 저장소는 GitHub Actions를 통해 사전 빌드된 이미지를 게시합니다(`.github/workflows/build.yml` 참조). 이미지는 `smartentry/<base>:<tag>`(예: `smartentry/debian:bookworm`) 형식으로 태깅되며 업스트림 태그가 업데이트되면 다시 빌드됩니다. 이 이미지들에는 `smartentry.sh`가 엔트리포인트로 포함되어 있어 `ASSETS_DIR` 볼륨과 함께 바로 사용할 수 있습니다.

## 에셋 디렉터리 구조

- `env`: 환경 설정(다음 섹션 참조)
- `rootfs/`: `/`로 복사되는 템플릿 트리(템플릿 치환 포함)
- `patch/`: `/` 위에 적용되는 unified diff 파일(빌드 타임 또는 런타임)
- `pre-entry.sh`: 템플릿 처리 전에 `source`로 로드됨
- `pre-run`: 메인 프로그램 직전에 실행됨
- `run`: `CMD ["run"]`으로 호출되는 메인 프로그램
- `volumes.list`: 아카이브/복원할 경로의 줄바꿈 구분 목록
- 빌드 타임에 생성됨(선택 사항):
  - `checklist.md5`: 사용자 수정 사항을 보존하기 위한 체크섬 목록
  - `chmod.list`: 캡처된 파일 모드 및 소유권 데이터
  - `volumes.tar`: 나열된 볼륨의 아카이브

기본 경로는 `ASSETS_DIR=/opt/smartentry/HEAD`입니다(설정 가능).

## 런타임 흐름 (build 모드 vs run 모드)

Smartentry는 두 가지 진입 모드를 지원합니다:

- Build 모드: `smartentry.sh build`
  - 사용자 수정 사항을 보존하기 위해 기존 대상 파일로부터 선택적으로 `checklist.md5` 생성
  - `ENABLE_CHMOD_AUTO_FIX=true`일 때 `chmod.list` 캡처
  - 빌드 타임 패치 적용(`PATCH_MODE=buildtime`)
  - `volumes.list`의 경로를 `volumes.tar`에 추가

- Run 모드(기본값): `smartentry.sh run [args...]` 또는 `smartentry.sh <command>`
  - `INITIALIZED_FLAG`를 통해 첫 실행 감지
  - `pre-entry.sh`를 `source`로 로드
  - `env` 로드/검증, 템플릿(`rootfs/`) 및 런타임 패치 적용
  - 활성화된 경우 볼륨 초기화 및 소유권 수정
  - `chmod.list`의 `chmod`/`chown` 수정 사항 적용
  - `pre-run` 실행(활성화된 경우) 후 메인 프로그램 또는 지정된 명령을 `exec`

## 훅 및 스크립트

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): 빌드 모드에서 다른 단계보다 먼저 실행되는 선택적 스크립트입니다.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): 런타임에 템플릿 처리 전에 `source`됩니다.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): 메인 프로그램 직전에 실행됩니다.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): `CMD ["run"]` 사용 시의 메인 프로그램입니다.

`ENABLE_PRE_RUN_SCRIPT` 등으로 활성화/비활성화할 수 있습니다(아래 토글 참조).

---

## 환경 로드 및 필수 변수

- `ENV_FILE`의 기본값은 `$ASSETS_DIR/env`입니다.
- `KEY=VALUE` 형식의 줄은 변수를 내보냅니다(`ENABLE_OVERRIDE_ENV=false`이고 환경에 이미 변수가 설정된 경우 제외).
- `KEY`만 있는 줄은 필수 변수를 선언합니다. `ENABLE_MANDATORY_CHECK_ENV=true`이면 필수 변수가 누락될 경우 Smartentry가 종료됩니다.

팁: `$ASSETS_DIR/env`에 바인드 마운트를 통해 `.env` 스타일 파일을 제공할 수 있습니다.

---

## 템플릿 처리 (`{{VAR}}`) 및 변수 탐색

- `rootfs/`에서 `/`로 복사되는 파일은 문자열 치환을 거치며, 각 `{{VARNAME}}`이 `$VARNAME` 값으로 바뀝니다.
- 경로가 깨지지 않도록 `/`에 대해서는 리터럴로 치환됩니다.
- 값이 없는 변수는 빈 문자열로 치환됩니다.
- 템플릿에서 참조되는 변수를 나열하는 도우미 스크립트가 제공됩니다:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## 패치 적용 (빌드 타임 vs 런타임)

- `/` 기준의 대상 경로를 사용하여 GNU `patch` 호환 diff를 `patch/` 아래에 저장하세요. Smartentry는 각 파일에 대해 `patch <destination> <diff-file>`을 실행하므로 diff는 기존 대상 파일을 어떻게 변환할지 설명해야 합니다.
- `PATCH_MODE`로 적용 시점을 선택합니다:
  - `buildtime`: `smartentry.sh build`에서 적용
  - `runtime`: 컨테이너가 시작될 때마다 적용
- 구조 예시:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- 수정된 파일에서 diff 생성하기:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## 사용자 수정 사항 보존 (체크섬)

- `ENABLE_KEEP_USER_MODIFICATION=true`이고 `checklist.md5`가 존재할 때, Smartentry는 대상 파일의 체크섬이 기록된 값과 여전히 일치하는 경우(즉, 사용자가 수정하지 않은 경우)에만 덮어씁니다. 새 파일은 항상 생성됩니다.
- 빌드 모드에서 `checklist.md5` 생성: `rootfs/` 아래 각 파일에 대해 대상 경로가 존재하면 체크섬을 기록합니다.

## 볼륨 초기화 및 권한

- 영구 보존할 경로를 `volumes.list`에 나열하세요. 빌드 모드에서 각 경로가 `volumes.tar`에 추가됩니다.
- 첫 실행 시 나열된 경로가 비어 있거나 없는 경우(또는 `ENABLE_FORCE_INIT_VOLUMES_DATA=true`인 경우) `volumes.tar`에서 압축을 해제합니다.
- 비루트 사용자를 위한 소유권 수정:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true`: 최상위 경로 소유자 변경
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true`: 소유권을 재귀적으로 변경

## 파일 모드 및 소유권 조정

- 빌드 모드 중 `ENABLE_CHMOD_AUTO_FIX=true`이면 Smartentry는 대상에 존재하는 `rootfs/` 아래 모든 파일/디렉터리의 파일 모드, 소유자, 그룹을 `chmod.list`에 기록합니다.
- 런타임에 `ENABLE_CHMOD_FIX=true`이면 경로가 존재하는 곳에 기록된 모드와 소유권을 적용합니다.

## 사용자 및 홈 디렉터리 매핑

다음 권한으로 메인 프로그램을 실행할 수 있습니다:
- 특정 UID (`DOCKER_UID`): Smartentry가 `passwd` 항목을 매핑하거나 생성합니다.
- 특정 사용자 이름 (`DOCKER_USER`): Smartentry가 UID/GID를 확인합니다.
- 기본값: root (UID/GID 0).

`DOCKER_HOME`을 재정의할 수 있으며, Smartentry는 선택한 사용자의 새 홈 디렉터리를 반영하도록 `/etc/passwd`를 업데이트합니다.

## 환경 강화 (선택적 unset)

메인 프로그램을 실행하기 전에 환경을 비우고 `TERM`, `PATH`, `HOME`, `SHLVL`만 유지하려면 `ENABLE_UNSET_ENV_VARIBLES=true`로 설정하세요.

빌드 타임 시크릿이 런타임으로 실수로 유출되는 것을 줄이는 데 사용합니다.

## 설정 참조 (표)

### 기본 경로 및 파일

| 변수 | 기본값 |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (또는 `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### 기능 토글

| 변수 | 기본값 |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### 사용자 선택

| 변수 |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## 예제 프로젝트

- Smartentry 이미지의 실제 사용 사례 살펴보기: [GitHub 검색](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## 유지보수 참고: CI 도우미

저장소 메인테이너를 위해 작은 Python 도우미(`smartentry-build`)가 CI에서 차분 멀티 아키텍처 빌드를 오케스트레이션합니다. `.github/workflows/build.yml`에 정의된 GitHub Action에서 사용되며, `smartentry.sh` 최종 사용자에게는 필요하지 않습니다.

## 라이선스

MIT 라이선스. `LICENSE`를 참조하세요.
