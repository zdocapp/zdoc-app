![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## 엔지니어링 모범 사례를 자동화되고 예측 가능한 코드 리뷰로 전환

코드 생성은 빠릅니다. 이제 코드 리뷰가 새로운 병목 지점입니다. LLM은 몇 분 만에 풀 리퀘스트를 만들어 내지만, 이를 철저히 리뷰하는 데는 여전히 몇 시간이 걸립니다. 팀은 리뷰에 파묻히거나 YOLO 모드로 전환하게 되며, 기존 도구들은 이 격차를 메우지 못합니다. 린터는 문법을 잡고, 단위 테스트는 동작을 확인합니다. OpenShrike의 목표는 변경 사항이 팀에서 정한 아키텍처 결정, 보안 관행, 엔지니어링 표준을 따르는지 체계적으로 검증하는 것입니다.

OpenShrike는 이러한 격차를 메우는 보안 우선 자체 호스팅 코드 리뷰 도구입니다. 팀의 표준은 [best_practices/](best_practices/) 아래에 버전 관리되는 Markdown 검사 및 정책으로 저장소에 보관됩니다. `shrike init`은 선택한 정책을 `.openshrike/checks/` 아래의 저장소 로컬 Markdown으로 배치하므로, 실제로 실행되는 검사 항목을 코드 리뷰에서 검토하고 메인테이너가 수정하거나 확장할 수 있습니다. 그런 다음 OpenShrike는 이러한 프로젝트 로컬 검사를 [OpenCode](https://github.com/sst/opencode)로 실행하여 로컬 또는 CI에서 원하는 LLM 공급자를 통해 근거, 이유, 해결 방안이 포함된 결과를 생성합니다.

> **작동 방식:** OpenShrike는 모델 런타임이 아니라 정책 계층입니다. [OpenCode](https://github.com/sst/opencode)를 오케스트레이션하여 저장소 로컬 검사를 diff에 대해 실행하고, 결과를 구조화된 보고서로 정규화합니다. 모델은 사용자가 직접 제공합니다([보안 및 개인정보 보호](#보안-및-개인정보-보호) 참조).

### VS Code 확장 프로그램 — [마켓플레이스에서 설치](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### 터미널 앱 — 아래 설치 안내 참조
![scan screenshot](docs/scan-screenshot.png)

## 왜 OpenShrike인가

- **예측 가능한 검사.** 자유 형식의 `/review` 프롬프트가 그날 임의로 살펴보는 것이 아니라, 모든 PR에서 무엇이 검증되는지 정확히 알 수 있습니다.
- **Markdown 기반 요구사항.** 표준이 저장소에 버전 관리되고 리뷰 가능한 형태로 유지됩니다. 독점 DSL이나 외부 대시보드가 필요 없습니다.
- **린터와 테스트를 넘어.** 아키텍처 경계, 테스트 규율, 경계 검증, 시크릿 위생, 타임아웃 및 취소, 관측 가능성, API 안전성을 강제합니다.
- **에이전트를 통한 자동 수정.** `shrike fix`는 PR이 사람 리뷰어에게 도달하기 전에 실패한 검사를 수정하는 에이전트를 실행합니다.
- **BYOK.** OpenAI, Anthropic, Bedrock, Azure, Ollama, LMStudio 등 OpenCode가 지원하는 모든 모델과 본인의 API 키를 사용할 수 있습니다.
- **자체 호스팅.** `native` 및 `docker` 런타임으로 로컬이나 CI에서 실행됩니다. 로컬 모델을 사용하면 어떤 데이터도 머신 밖으로 나가지 않으며, 호스팅 공급자를 사용하는 경우에도 전송하기로 선택한 diff와 검사 정의만 본인 키로 해당 공급자에게 전달됩니다. [보안 및 개인정보 보호](#보안-및-개인정보-보호)를 참조하세요.

## 설치

사전 요구사항: [Node.js 22+](https://nodejs.org/en/download).

npm에서 CLI 설치:

```bash
npm install -g @networkperspective/openshrike
```

VS Code 확장 프로그램 설치:

```bash
code --install-extension networkperspective.openshrike
```

또는 최신 GitHub 릴리스 번들 설치:

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

Windows PowerShell에서:

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> 설치 스크립트를 셸로 파이프하면 원격 코드가 실행됩니다. 환경상 허용되지 않는 경우 위의 npm 설치를 사용하거나 파일 트리를 검토한 뒤 [소스에서 빌드](#소스에서-빌드)하세요.

## 간단한 워크플로

`shrike`가 `PATH`에 있다고 가정합니다. 이 저장소에서 직접 실행하는 경우 대신 `./shrike`를 사용하세요.

```bash
shrike init
shrike scan
```

- `shrike init`은 대화형으로 동작합니다. 프로젝트를 감지하고 AI 공급자 접근 설정을 도우며 기본값을 선택하게 한 뒤 `.openshrike/project.json`, `.openshrike/opencode.json`을 작성하고 `.openshrike/checks/`를 초기화합니다.
- `shrike scan`은 저장된 기본값을 자동으로 사용하여 `.openshrike/checks/`에서 Markdown 검사를 읽습니다. 기본적으로 현재 저장소의 커밋되지 않은 변경 사항을 스캔합니다. 커밋되지 않은 변경 사항이 없으면 옵션 없는 `shrike scan`은 대신 전체 저장소 스캔을 실행할지 묻습니다.
- 다른 정책의 검사를 시드하거나 저장된 모델, 런타임 모드 또는 병렬 처리 기본값을 변경하려면 `shrike init`을 다시 실행하세요.

## 검사 대상

OpenShrike 정책은 다음과 같은 항목에 대한 검사 묶음입니다:

- 아키텍처 및 의존성 경계,
- 동작을 포괄하고 결정론적인 테스트,
- 경계 검증 및 시크릿 위생,
- 시간 예산, 재시도 및 취소,
- 배포 가능성, 상태 신호 및 관측 가능성,
- API 및 데이터 정형 안전성.

기본 제공 라이브러리는 [best_practices/README.md](best_practices/README.md)에 문서화되어 있습니다. 목표는 린터를 중복하는 것이 아니라 시스템을 실제로 안전하고 유지보수 가능하며 관측 가능하고 신뢰할 수 있게 유지하는 관행을 강제하는 것입니다.

## 정책 예시: baseline shared foundation

정책은 단순히 검사들의 묶음입니다. [baseline shared foundation](best_practices/policies/baseline-shared-foundation.md)은 `shrike init`이 기본적으로 시드하는 언어 횡단 스타터 패키지로, 전체 라이브러리를 한꺼번에 도입하지 않고도 새 저장소에 의미 있는 커버리지를 제공하는 19개의 고신호·언어 무관 검사로 구성됩니다:

**보안**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — 보호된 작업은 경계에서 인증, 인가 및 주체 범위 지정을 강제합니다.
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — 외부 입력은 신뢰 경계에서 검증됩니다.
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — 민감한 데이터는 로그나 트레이스로 출력되지 않습니다.
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — 클라이언트 측 오류, URL 및 공개 응답은 시크릿이나 내부 정보를 유출하지 않습니다.

**신뢰성**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — 외부 의존성에는 명시적인 시간 예산이 있습니다.
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — 재시도는 제한적이며 의도적이고 작업에 안전합니다.
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — 재시도되거나 재전달된 작업은 멱등적이거나 중복 제거됩니다.
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — 부수 효과와 후속 작업은 영구 커밋 이후에만 실행됩니다.
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — 과부하를 유발하는 작업과 리소스 소비는 제한됩니다.

**아키텍처**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — 모듈은 명시적이고 리뷰 가능한 경계를 통해 의존합니다.
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — 의존성 방향은 아키텍처를 우회하지 않고 따릅니다.

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — 재시도되는 변경 작업은 종단 간 멱등성을 유지합니다.
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — 공개된 API 계약은 동일 버전 내에서 하위 호환성을 유지합니다.
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — 외부 API는 기계가 읽을 수 있는 오류 계약을 반환합니다.

**데이터**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — 영구 상태 변경은 원자적이며 롤백에 안전하고 동시성 측면에서 올바릅니다.

**운영**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — 구성은 적용 전에 의미적으로 검증됩니다.
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — 서비스는 의미 있는 상태 신호를 노출합니다.
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — 단위별 프로덕션 텔레메트리는 구조화되고 완전합니다.
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — 경계를 넘는 작업은 상관관계와 의존성 귀속을 유지합니다.

이것은 여러 정책 중 하나일 뿐입니다. 언어별 베이스라인을 포함한 전체 검사 및 정책 목록은 **[모범 사례 라이브러리](https://openshrike.networkperspective.ai/library/)**에서 살펴보세요.

### 검사 결과 형태

실행된 모든 검사는 구조화된 결과를 출력합니다. 실패한 검사는 대략 다음과 같이 표시됩니다(예시):

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

검사는 `pass`, `fail` 또는 `unknown`으로 판정됩니다. `unknown`은 규칙이 diff에 적용되지 않거나 `fail`을 정당화하기에 근거가 너무 약할 때 사용되며, OpenShrike는 오탐보다 `unknown`을 선호합니다.

## 명령어 참조

각 명령어에는 전체 옵션 목록을 보여 주는 `--help` 플래그가 있습니다. 아래 예시는 일반적인 사용 사례를 다룹니다.

### `shrike init`

로컬 `.openshrike` 디렉터리에 Shrike 기본값을 대화형으로 초기화합니다.

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

저장소에 대해 검사 또는 정책 번들을 실행합니다. `shrike init` 이후 옵션 없는 `shrike scan`은 `.openshrike/project.json`에 저장된 기본값을 사용하여 `.openshrike/checks/`의 Markdown 검사를 실행합니다.

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

실패한 검사를 하나씩 수정하고 다시 검사합니다. 사람이 리뷰하기 전에 기계적인 위반 사항들을 정리하는 데 유용합니다.

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## 출력 및 종료 코드

- `--output markdown`이 기본값이며 사람이 읽을 수 있는 보고서와 오류 메시지를 출력합니다.
- `--output json`은 기계가 읽을 수 있는 보고서와 오류 엔벨로프를 출력합니다.

헤드리스 스캔(`shrike scan --no-ui`)은 `.openshrike/review.md`와 `.openshrike/review.json`에 PR 리뷰도 저장합니다. Markdown 출력에는 리뷰가 포함되며, JSON stdout은 원래의 스캔 보고서로 유지됩니다. 검사가 실패한 네이티브 스캔은 저장된 스캔 Markdown을 사용하여 구성된 모델에 추가 요청을 보냅니다. Docker 스캔, 실패가 없는 스캔, 합성 실패의 경우에는 대신 로컬 요약을 사용합니다. `--last-scan`은 모델을 호출하지 않고 저장된 출력을 재생합니다.
- 종료 코드 `0`: 실패한 검사 없음.
- 종료 코드 `1`: 명령어 또는 런타임 오류.
- 종료 코드 `2`: 하나 이상의 검사 실패.

## 보안 및 개인정보 보호

OpenShrike는 자체 호스팅되며 구성과 검사를 저장소의 `.openshrike/` 아래에 저장합니다. 두 가지 사실을 명확히 밝혀 둡니다:

- **모델 공급자는 사용자가 보낸 내용을 볼 수 있습니다.** OpenShrike는 BYOK 방식입니다. 호스팅 공급자(OpenAI, Anthropic, Bedrock, Azure 등)를 구성하면 리뷰 중인 diff와 관련 검사 정의가 본인 키를 통해 해당 공급자의 API로 전송되며 해당 공급자의 데이터 정책을 따릅니다. 머신 밖으로 아무것도 나가지 않는 완전한 로컬 리뷰를 원한다면 Ollama 또는 LMStudio와 같은 로컬 모델을 구성하세요.
- **`docker` 런타임은 실행을 격리할 뿐 네트워크 송신을 차단하지는 않습니다.** 일회성 컨테이너에서 검사를 실행하지만, 그 자체로 모델 호출이 호스팅 공급자에 도달하는 것을 막지는 않습니다.

보안 문제를 신고하려면 [SECURITY.md](SECURITY.md)를 참조하세요. <!-- TODO: add SECURITY.md with a contact/process -->

## 소스에서 빌드

사전 요구사항: [Node.js 22+](https://nodejs.org/en/download).

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

`~/.local/bin`이 `PATH`에 없다면 셸 프로필에 추가하세요. `shrike init`은 대화형 터미널을 필요로 합니다.

### 개발

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

`./shrike` 런처는 가능한 경우 `tsx src/cli.ts`를 사용하고, 그렇지 않으면 `dist/cli.js`로 폴백합니다.

공유 스캔, 수정 및 구성 로직은 `src/lib`에 두세요. CLI는 `src/commands`를 `src/ui`의 Ink 인터페이스에 연결하며, 헤드리스 워커는 UI를 건너뜁니다. `src/vscode`의 VS Code 확장 프로그램은 CLI가 아니라 라이브러리를 직접 사용합니다. `npx vitest run tests/architecture.test.ts`를 실행하여 임포트와 순환을 확인하세요.

### 번들 게시

로컬 프레임워크 번들 생성:

```bash
scripts/publish.sh
```

게시된 프레임워크 번들에서 설치:

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## 기여

이슈와 풀 리퀘스트를 환영합니다. 검사를 추가하거나 수정하는 경우 [best_practices/README.md](best_practices/README.md)의 작성 규칙을 참조하세요.

## 라이선스

[MIT 라이선스](LICENSE)로 배포됩니다.
