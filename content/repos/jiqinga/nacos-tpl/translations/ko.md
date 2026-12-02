# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


Nacos 설정 템플릿화 및 가져오기를 위한 CLI입니다. 현재 지원되는 기능:
- 설정 검색/병합(사용자/프로젝트/명시적) 및 일부 환경 변수 재정의
- `render` 렌더링(Tera + `${VAR}` 구문 호환)
- `--stdout` + `--print` 단일 파일 직접 출력 또는 `-o` 디렉터리 출력
- `init`(디렉터리/zip 입력) 규칙 기반 치환 및 `variables.example.yaml` 생성
- `apply`(OpenAPI 게시) 및 `package`(zip 패키징) 기본 워크플로
- `diff-remote`(원격 비교 `same`/`changed`/`added` + 선택적 unified diff)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## 설치 및 다운로드(GitHub Release) 📦

[Release](https://github.com/jiqinga/nacos-tpl/releases) 페이지에서 각 플랫폼용 사전 빌드된 바이너리를 직접 다운로드할 수 있습니다:


빠른 설치 예시:
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### 소스에서 빌드(선택 사항) 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Diff 스타일 및 색상 강조 🌈
- 통합 diff(기본값, 삭제=빨강, 추가=초록, 변경 없음=회색):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- 좌우 비교(side-by-side, 왼쪽=원격, 오른쪽=로컬, 모두 색상 표시):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- 컨텍스트 제어: `--context 5`(기본값 3)
- 목록만 출력(차이점 미표시): `--no-show-changed`

팁: `-s`는 프로토콜 없는 주소(예: `127.0.0.1:8848`)를 지원하며 자동으로 `http://...`를 보완합니다. 도구가 자동으로 로그인하여 `accessToken`을 받아 이후 요청에 첨부합니다. 🔐

## Validate 규칙 파일(-r/--rules) 🧭
`--rules`는 "변수에 반드시 명시적으로 제공해야 하는 키"를 선언하여 렌더링 전에 필수 항목을 검증하는 데 사용됩니다(`--strict`와 상호 보완).

`rules.yaml` 예시:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

변수 키 이름 생성 방식(평탄화 규칙):
- YAML의 계층 경로를 밑줄로 연결하고 대문자로 변환합니다: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- 배열은 JSON 문자열로 변환되어 저장되며, 키 이름은 위 규칙에 따라 동일하게 생성됩니다.
- 동일한 이름의 환경 변수(대문자)는 변수 파일의 동일 이름 키를 덮어씁니다. ✅

자주 사용하는 명령:
- 기본 검증 + 규칙: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- 엄격 검증 + JSON 보고서: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## 자주 묻는 질문(FAQ) ❓
- `diff-remote`가 403을 반환하는 이유는 무엇인가요?
  - 대부분 `accessToken`이 포함되지 않았기 때문입니다. 이 도구는 먼저 로그인하여 토큰을 획득한 뒤 요청에 자동으로 추가합니다. `-u/-p`가 올바른지 확인하거나 설정에 `token`을 제공하세요.
- "same/changed/added"만 표시되고 변경 내용이 보이지 않는 이유는 무엇인가요?
  - 기본적으로 변경 차이 표시(`--show-changed`)가 활성화되어 있습니다. 끄려면 `--no-show-changed`를 추가하세요. `--diff-style side-by-side`를 사용하여 좌우 비교로 전환할 수도 있습니다.
- 색상 표시가 비정상적인 경우?
  - 일부 터미널에서는 ANSI 지원을 활성화해야 하며, 로그 리디렉션 시 터미널에 의해 색상이 제거될 수 있습니다. `--no-color` 제공이 고려될 수 있습니다(향후 버전).
- `--help` 실행 시 "인수 오류"가 발생하는 경우?
  - 수정되었습니다. 이제 clap 내장 `Cli::parse()`로 처리되어 `--help/--version`이 정상적으로 0으로 종료됩니다. ✅

설계 및 계획 문서는 `plan/` 디렉터리를 참조하세요. 📂

## 최소 실행 예시(로컬 빠른 시작) 🚀

아래 예시는 저장소 내 샘플 템플릿과 변수 파일을 사용하며 출력 및 로그는 중국어입니다:

1) 디렉터리로 렌더링(`manifest.yaml` 생성 포함)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) 단일 파일을 표준 출력으로 렌더링(상대 경로에서 선택)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) 엄격 검증(자리 표시자가 남아 있으면 실패)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) 가져오기 가능한 zip으로 패키징(`manifest.yaml` 포함)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) 원격 비교(로컬/원격 Nacos 사용 가능 필요)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) 원격에 게시(유효한 Nacos 및 네임스페이스 필요)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

팁:
- 다중 서버 장애 허용: `--server`는 쉼표로 구분된 여러 주소를 지원하며 자동으로 라운드 로빈 폴백을 수행합니다. 🧩
- 종료 코드: 인수=1, 렌더링/검증=2, IO/파싱=3, 네트워크/인증=4. 🧭
- 전체 중국어: 로그, 오류 및 비 JSON 출력은 모두 중국어로 표시됩니다. 🈶️
- 품질 옵션: `--normalize-lf` 줄 바꿈 통일, `--max-bytes` 단일 항목 크기(바이트) 제한. 📏
- 보고서 강화: `--include-md5`는 JSON 보고서 항목에 `localMd5`와 `sizeBytes`를 포함합니다. 🧮


## 환경 변수(재정의 우선순위 안내) 🔧
- 재정의 체인: 명령줄 > 환경 변수(본 절) > 프로젝트 설정 > 사용자 설정 > 내장 기본값
- 주요 변수:
  - `NACOS_TPL_PROFILE`: 활성화된 프로필 이름(설정의 `active_profile` 재정의).
  - `NACOS_TPL_SERVER`: 단일 서버 주소, 예: `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: 장애 허용을 위한 쉼표로 구분된 여러 서버 주소, 예: `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: 네임스페이스(tenant) ID.
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: 로그인 사용자 이름/비밀번호(`accessToken` 발급용).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: 선택적 자격 증명 세트(서버 기능에 따라 다름).
  - `NACOS_TPL_TIMEOUT_MS`: 요청 타임아웃(밀리초).
  - `NACOS_TPL_TLS_INSECURE`: TLS 검증 건너뛰기 여부(`true|false`).
  - `NACOS_TPL_TLS_CA_CERT`: 사용자 지정 CA 인증서 경로.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: `render`의 기본 변수 파일 경로.
  - `NACOS_TPL_RENDER_STDOUT`: 단일 파일 렌더링 시 기본 stdout 출력 여부(`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: `init`으로 생성되는 예시 변수 파일 이름.

## 로컬 업로드/비교 필터링 규칙(`.metadata.yml`) 🧩
- 위치: 렌더링 출력 디렉터리 루트(예: `build/dev/.metadata.yml`).
- 적용 범위: `apply`와 `diff-remote`가 동일한 "업로드 필터링" 모듈을 공유하여 동일한 파일 세트에 동일한 선택 로직을 적용합니다.
- 기본 구조(예시):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- 동작 설명:
  - `.metadata.yml`이 감지되고 `metadata` 목록이 포함된 경우, 목록에 나열된 `(group, dataId)` 항목만 처리합니다(화이트리스트). ✅
  - 제어 파일은 항상 건너뜁니다: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - `diff-remote`는 위 화이트리스트를 따르는 것 외에도 `--include/--exclude`를 추가로 중첩하여 2차 필터링(디렉터리 기준 상대 glob)을 수행할 수 있습니다. 🎯
