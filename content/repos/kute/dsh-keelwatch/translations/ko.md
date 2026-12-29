<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![대시보드](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> 위 이미지는 레이아웃을 보여주기 위해 대시보드의 샘플 데이터 모드(`?demo=1`)를 사용했습니다. 실제 페이지에서는 사용자의 세션이 표시됩니다.

Keelwatch는 DeepSeek Harness(DSH)를 업그레이드하기 전에 실질적인 질문에 답할 수 있도록 돕습니다. **내 세션이 의존하는 도구들이 업그레이드 후에도 계속 작동할까?** 버전 2는 실시간 플러그인 모니터링과 점검·업그레이드 리허설·복구를 위한 로컬 CLI를 결합했습니다.

| 문제 | 사용자가 겪는 현상 | Keelwatch의 역할 |
|:---|:---|:---|
| 플러그인이 조용히 작동을 멈춤 | DSH는 정상 시작되지만 특정 기능이 사라짐 | 모든 bundle의 로드 결과를 읽어 실패한 패키지를 정확히 보고 |
| 업그레이드 후 세션에서 도구가 사라짐 | 이전에 성공하던 호출이 사라지거나 형태가 바뀜 | 이전 직접 호출 기록을 최신 요청 헤더의 도구 이름 및 입력 스키마와 비교 |
| DSH가 시작되지 않음 | GUI와 채팅 보고서를 사용할 수 없음 | 로컬 매니페스트와 패치를 점검하고 체크포인트와 비교하며, 관리되는 Keelwatch 설정을 복원 가능 |
| 업스트림이 변경되어 다음 재설치 시 깨짐 | 오늘은 작동하지만 업그레이드 후 실패 | 선언된 의존성 범위를 레지스트리와 비교해 드리프트 등급을 분류(major / minor / patch) |
| 망가진 도구 하나가 무한 재시도됨 | 토큰이 소모되고 응답 턴이 느려짐 | 세션 및 도구별로 선택적 쿨다운 적용. 사용자 취소와 브레이크 차단은 제외 |
| 토큰 비용의 원인을 알 수 없음 | 비용은 큰데 원인 파악이 안 됨 | 소스별(`user` / `model` / `tool` / `plugin:xxx`)로 표면 토큰을 귀속시키고 비용이 가장 큰 개별 메시지를 나열 |

## 먼저, bundle이란 무엇인가요?

DSH **프로필(profile)**(`~/.dsh/profiles/<name>/`)은 여러 플러그인의 조합입니다. 설치 단위는 **bundle**로, 하나의 npm 패키지와 프로필에 여러 플러그인 *행(row)*을 삽입하는 설정 패치(`cordis.patch.yml`)로 구성됩니다. 따라서 "플러그인이 깨졌다"는 것은 패키지 로드 실패일 수도, 특정 행의 설정 오류일 수도 있습니다. 보고서의 `bundles:` 줄은 패키지 계층이고, `row`는 설정 계층입니다.

## 설치

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**DSH 플러그인 마켓에서**: 중앙 인덱스가 없으므로 Plugins → Discover → Add index source에서 다음 URL을 추가하세요:

```
https://kute.github.io/dsh-keelwatch/index.json
```

지원되는 DSH 범위: `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. 이 패키지는 Node `>=22.19`가 필요합니다. CI에서 사용하는 DSH 런처는 `^24.22.3 || >=26.13.1`이 필요합니다. DSH 0.2.x에는 Keelwatch 0.4.3을 사용하세요.

## CLI: 업그레이드 점검

체크아웃한 소스에서 실행할 때는 아래의 `keelwatch` 대신 `node lib/cli.js`를 사용하세요. 패키지가 설치된 npm 프로젝트에서는 `./node_modules/.bin/keelwatch`를 사용합니다. 기본 프로필은 `web`이며, 다른 프로필을 다루려면 `--profile`을 명시하세요. 출력은 JSON 형식입니다. `--out file.json`은 새 파일을 생성하며 기존 파일 덮어쓰기를 거부합니다.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor`(별칭 `inspect`)와 `preflight`는 후보 코드를 임포트하지 않고 파일만 검사합니다. 대상 버전 점검은 엔진 범위, 의존성, 패치 행 및 주요 호환성 힌트를 다룹니다. `preflight`는 정적 검사에서 이상이 없으면 **0**, 차단 수준의 비호환성이 있으면 **1**, 위험·증거 부족 또는 잘못된 입력이면 **2**로 종료합니다. `doctor` 역시 비차단 발견 사항을 JSON으로 보고하며 종료 코드 0을 반환합니다.
- 나머지 명령은 저장된 관측 데이터가 필요합니다. `sessions --from-profile old --profile new`는 프로필 간에 동일한 세션 가명을 매칭합니다. `missing`과 `changed`는 이전의 성공한 직접 호출과 비교하며, `unknown`은 현재 사용 가능한 증거가 없음을 뜻합니다. 존재 여부만으로는 실행을 보장할 수 없습니다. `impact`는 관측된 프리셋과 명시적인 `toolToBundle` 매핑에 의존합니다.
- `simulate`는 지정한 연속 오류 임계값(2–100)으로 기본 정책에 대해 기록된 결과를 재생합니다. `successes`는 해당 정책이 차단했을 성공 호출 수를 집계합니다.

### 로컬 리허설 실행

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

신뢰할 수 있는 DSH `lib/bin.js` 파일과 의존성이 설치된 로컬 bundle의 절대 경로를 사용하세요. 각 시도는 루프백 모의 모델이 연결된 임시 헤드리스 프로필에서 코드를 실행합니다. **OS 수준의 샌드박스는 제공하지 않습니다.** 모의 모델은 `keelwatch_report` 상태만 요청합니다. `--tool`은 선언만 확인하며 캡처된 도구 호출을 재실행하지 않습니다. `--profile`은 관측된 요구 사항을 헤드리스 헤더와 비교하므로 Web 프리셋과 다를 수 있습니다. 기준선 비교는 제거되거나 변경된 도구를 표시합니다. `isolate`는 통과하는 기본 구성과 재현 가능한 실패 조합이 필요하며, 선언된 의존성은 함께 유지합니다.

### 기준선 저장 및 복구

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

변경을 적용하기 **전에**, 현재 실행에서 활성 행과 성공한 직접 호출을 관측한 뒤 체크포인트를 생성하세요. 프로필당 체크포인트는 하나입니다. `verify`는 최신 세션 또는 `--session <pseudonym>`에서 시작 이후 일치하는 스키마와 성공한 직접 호출 결과를 확인합니다. 증거가 없거나 검증에 실패하면 종료 코드 1을 반환합니다.

`configChanges`와 `canRestoreRow`를 검토하세요. 미리 보기를 적용하려면 **현재** `patch` 식별자로 `keelwatch recover --profile keelwatch-verify --confirm <patch>`를 실행합니다. 복구는 패치를 백업하고 Keelwatch가 관리하는 `config`만 변경합니다. 패키지 버전, 다른 행, 직접 작성한 YAML은 그대로 유지됩니다. 재시작 후 다시 검증하세요.

## 설정

프로필 오버라이드 관리 방식을 선택하세요:

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. 저장 시 값을 검증하고 백업을 만든 뒤 해당 행의 `config`를 한 줄 JSON 매핑으로 교체합니다.
2. **YAML** — `~/.dsh/profiles/<profile>/cordis.patch.yml`을 직접 편집합니다. GUI는 수동으로 작성된 블록 매핑을 읽기 전용으로 취급합니다.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## 대시보드(선택 기능, 기본 비활성화)

플러그인 설정 페이지 또는 YAML에서 활성화하세요:

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

설정 페이지에서 **打开仪表盘 ↗**을 열거나 동일한 DSH 오리진의 `/keelwatch/dashboard`에 접속하세요. 가상 데이터는 `?demo=1`, 영어 UI는 `?lang=en`을 사용합니다.

8개 탭은 기능, 세션, 트레이스, 사용량, 인시던트, 변경 사항, 보호, 업그레이드/복구를 다룹니다. 세션이나 도구별로 필터링하고 타임스탬프·횟수·이벤트 유형·코드·소요 시간이 포함된 인시던트 요약을 내보낼 수 있습니다. 탭 아래에는 bundle 상태, 드리프트, 브레이크 상태, 도구 소요 시간, 토큰 출처, 고비용 메시지, 7일 추이 및 최근 기록이 표시됩니다.

DSH는 루프백에 바인딩된 상태를 유지하세요. 호스트가 GUI 토큰을 제공하는 경우 대시보드·상태·설정·기록 라우트에는 해당 토큰이 필요합니다. 그렇지 않으면 `Origin`이 있을 때 호스트를 `Host`와 비교하며, `Origin`이 없는 요청은 통과할 수 있습니다. 대시보드를 끄면 대시보드와 상태 라우트만 제거됩니다.

## 탐지 동작 방식

| 점검 항목 | 시점 |
|:---|:---|
| Bundle 상태(로드 실패 여부) | 시작 5초 후, 활성화 시 레이더 일정에 따라 주기적 실행 |
| 의존성 드리프트 | 시작 시, 이후 `checkIntervalHours`마다 실행 |
| 실패 브레이크 | 실시간: 각 호출 후 집계, 다음 호출 전 적용 |
| 토큰 / 지연 시간 | 실시간 누적, 요청 시 요약 |

`checkIntervalHours`(기본값 24, `0` = 시작 시에만 스캔)는 주기적 점검 간격을 설정합니다. 보고서와 대시보드 요청은 단기 스캔 캐시를 공유하며 필요 시 새 스캔을 트리거할 수 있습니다.

## 알림 수신 방식

1. **로그** — 심각한 발견 사항은 `stderr`(예: `~/Library/Logs/dsh-web.err.log`)에도 기록되므로 세션을 열지 않아도 보존됩니다.
2. **플러그인 페이지** — 시각, 수준, 항목별 이중 언어 요약이 포함된 *recent detections* 목록을 제공합니다.
3. **채팅** — `keelwatch_report`로 전체 보고서와 결론을 조회합니다.

대화에 모니터링 노이즈를 자동으로 주입하지 않습니다. 푸시는 컨텍스트를 소모하지만 풀 방식은 깔끔합니다.

## 기록 저장 위치

| 위치 | 내용 |
|:---|:---|
| 플러그인 페이지 → recent detections | 최근 20개 항목: 시각, 수준, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | 원본 레코드(`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | 동일한 데이터를 HTTP로 조회 |

`DSH_HOME`의 기본값은 `~/.dsh`입니다. 2.0에서는 프로필마다 별도 디렉터리를 사용하며 이전의 공유 기록 및 브레이크 파일은 무시됩니다. 기록은 500개 항목 및 `retentionDays`(기본 7일) 기준으로 압축됩니다. `runtime.json`은 최대 64개 세션과 최근 512개 이벤트를 보관합니다. 런타임 및 브레이크 상태(`brake.json`)는 30초마다 및 정상 언로드 시 플러시됩니다. 명시적인 `checkpoint.json`은 교체되거나 삭제될 때까지 유지됩니다.

레코더는 세션 및 호출 가명, 이름, 스키마 지문, 사용량 및 결과만 저장하며 프롬프트, 도구 인수 및 결과 본문은 제외합니다. 런타임 스냅샷 기록을 중지하려면 `captureRuntime: false`로 설정하세요. 레이더나 대시보드가 켜져 있으면 비용 귀속만 꺼도 기록이 계속될 수 있습니다. 기존 파일은 유지됩니다. `previews: true`는 실시간 보고서와 대시보드에 메시지 발췌를 노출할 수 있습니다. 체크포인트, 설정 백업 및 내보내기 파일은 민감한 데이터로 취급하세요.

## 보고서

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

모든 섹션에는 `EN:` 및 `ZH:` 항목이 함께 표시되며, 보고서 끝에는 조치가 필요한지 알려주는 단일 `Conclusion`이 포함됩니다:

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

읽을 때 참고 사항:

- `bundles`는 패키지 계층(포함되었지만 비활성화된 bundle 포함)이고, `drift`는 실제로 디스크에 `package.json`이 있는 패키지만 스캔하므로 개수가 다릅니다.
- `alertLevel: major`에서 `no findings`는 메이저 버전 경계를 넘은 항목이 없다는 뜻일 뿐입니다. 마이너 변경을 보려면 `all`로 설정하세요.
- `unattributed`는 시작 이전 메시지이거나 기록이 만료되어 출처를 확인할 수 없음을 뜻합니다.

## 의도적으로 수행하지 않는 작업

타임아웃, 취소 및 반복 호출 알림은 호스트가 담당합니다. Keelwatch는 진행 중인 호출이나 플러그인 소스 코드를 건드리지 않습니다.

## 귀속 정확도

| 항목 | 정확도 |
|:---|:---|
| 세션 합계, 컨텍스트 압박도 | 정확(호스트 `ctx.tokenMeter`) |
| 메시지 출처 유형별 토큰 | Keelwatch 로드 이후 관측된 이벤트에 대해 정확 |
| 도구별 지연 시간 및 오류율 | 실행과 최종 결과가 매칭된 호출 기준. p95는 도구당 최근 200개 샘플 사용 |
| npm 패키지 귀속 | 명시적 도구 매핑 또는 플러그인이 제공한 출처 레이블 기준 |

## 개발

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

개발에는 pnpm 11을 사용하세요. `test/e2e-cordis.test.mjs`는 실제 Cordis에 플러그인을 마운트합니다. `tools`만 정적으로 주입됩니다. 타이머는 `std:timer`, 레거시 `timer` 서비스 또는 수명 주기 범위의 Node 타이머를 통해 해결됩니다.

검증 및 롤백: [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## 라이선스

[MITNC-1.1](LICENSE) (MIT + No Capture License) — 소스 공개, OSI 오픈 소스 아님.
