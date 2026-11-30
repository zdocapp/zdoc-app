# 🍲 O-ALL-WANT (OAW) 프레임워크

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> 모두 가질 수 있는데 왜 선택해야 하죠?
> 아이들은 선택합니다. 빌더는 전체 스택을 원합니다.

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="하네스 엔지니어링: 전부 원해요">
</p>

> **v2.0.1은 V2 라인의 첫 번째 릴리스이며, 2.0.0은 릴리스되지 않았습니다.** [업그레이드 가이드](docs/UPGRADING.md) · [CLI 참조](docs/CLI_Reference.md) · [실행 계획](docs/plans/v2.0.1-release-path.md)

**OAW v2에는 EGM**, 프로젝트 증거, 선택적 위키, 개선 게이트가 포함됩니다.
기본 레시피는 고정된 7개의 EGM 스킬과 함께 `oaw-add`, `oaw-codemap`, `oaw-evidence`, `oaw-review`를 노출합니다.
사용자는 자신만의 레시피를 선택할 수 있습니다. EGM은 업스트림 사양에 따라 명시적으로 호출됩니다. 워크플로를 번들링한다고 해서 품질이나 토큰 이점이 증명되는 것은 아닙니다.
[Codex 결과와 제한](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[공유 Codex/Claude 인수 프로토콜](docs/SHARED_ACCEPTANCE_PROTOCOL.md).

M1(세션 종료 시 저장), M2(빈 리콜 호스트 가이던스), R2(심층 코드 리뷰 1라운드)는 구현되었으나, 단 한 번의 FIXCHECK 검사에서 사전 등록된 회귀 임계값을 통과하지 못해 되돌려졌습니다. M3(권한 전용 보류 메모리), R1(명시적 교차 패밀리 명령을 갖춘 네이티브 동일 패밀리 Codex 리뷰), #18 리터럴 경로 감사 수정이 출하됩니다.

FIXCHECK는 동결된 H1 진단 작업, O 암, 작업당 하나의 카운트 답변을 사용합니다. 24개 행이 모두 카운트되고 동결된 계산기는 `fail`을 보고합니다. 두 개의 소규모 변경 토큰 한도(`codex/t01`, `claude/t12`)와 두 셀의 메모리 임계값입니다. 작업당 하나의 답변으로는 이러한 실패와 반대 방향에서 측정된 차이를 실행 간 변동과 분리할 수 없습니다. 이는 효과성 판정이 아니라 회귀 게이트입니다.
[결과 기록](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[처분과 검증](docs/validation/v2.0.1-final.md).

## 20초 피치

OAW는 코딩 에이전트가 코드만으로 재구성할 수 없는 것을 추가하고, 나머지는 모두 에이전트에 맡깁니다.

- **프로젝트 증거**: 결정, 외부 제약, 실험을 작업에 필요할 때 출처와 함께 리콜합니다.
- **네이티브 스킬**: Claude Code와 Codex용 표준 `SKILL.md` 패키지를 단일 소스에서 설치합니다.
- **선택적 위키**: 원시 메모를 검색 가능한 지식 페이지로 렌더링합니다.
- **증거 게이트 개선**: 규칙이나 스킬 변경에는 구체적인 diff와 일치된 A/B 증거가 필요하며, 그 후에 사용자가 수락합니다.

Claude Code 또는 Codex가 에이전트 루프, 세션, 압축, 개인 메모리, 권한, 스킬 발견을 계속 담당합니다.

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## 왜 여기 계신가요?

이것은 거리낌 없이 탐욕스러운 에이전트 코더를 위한 하네스입니다.

AI 코딩 플랫폼을 오가며 토큰 효율성을 경쟁 스포츠처럼 여긴다면, 그 마음의 아픔을 아실 것입니다. 채팅은 길어지고, 에이전트는 멍청해지고, 세션이 리셋되어, 실제 작업이 시작되기도 전에 저장소를 다시 설명하기 위해 프리미엄 토큰을 지불하게 됩니다. 어려운 부분에 도달하기도 전에 `You have hit your limit`을 보게 되기도 합니다.

OAW는 그러한 낭비에 대한 제 답입니다.

Claude Code와 Codex를 합리적인 동료라면 견디지 못할 만큼 늦은 밤까지 몰아붙이고, 다른 사람들의 공개 작업에서 가장 날카로운 부분——Context Hub, MemPalace, Karpathy 스타일 LLM Wiki 패턴, Garry Tan의 thin-harness / fat-skills 프레이밍——을 가져와 거리낌 없이 과부하된 냄비에 끓인 것에서 비롯되었습니다.

**v2는 깊은 청소를 마친 같은 냄비입니다.** Claude Code와 Codex가 기본 육수를 직접 끓입니다. 세션, 압축, 메모리, 스킬 발견이 네이티브입니다. 그래서 OAW는 이를 다시 끓이지 않고 호스트가 알 수 없는 것——프로젝트가 왜 현재 모습인지, 그리고 어떤 "개선"이 고착되기 전의 증거——만 추가합니다.

목표는 단순합니다. **값비싼 토큰을 진짜 추론과 진짜 출력에 쓰는 것**입니다. 완료된 작업을 재생하거나 세션이 죽을 때마다 프로젝트를 다시 가르치는 것이 아닙니다.

> **한 조각만 원하시나요?** 그 한 가지를 가장 잘 하는 원래 프로젝트를 포크하세요(아래 출처 계보 참조). 이 저장소는 온전한 냄비를 원하는 사람들을 위한 것입니다. 빠른 포지셔닝 지도는 [OAW의 차이점](docs/COMPARISON.md)을 보세요.

---

## 🍲 냄비 안에는 무엇이 있나요? (v2.0.1)

| | 재료 | v2에서 하는 일 | 얻는 방법 |
|---|---|---|---|
| 🧭 | **네이티브 우선 코어** | 자명하지 않은 제약과 실제 검증 명령을 위한 짧은 `AGENTS.md`; `CLAUDE.md`는 이를 가져오기만 합니다. 라우터나 필수 시작 읽기 없음 | 기본 |
| 🧾 | **증거 리콜(Context Hub)** | `context_hub.py memory recall`은 소스 위치, 잘림, 이어받기 커서를 갖춘 제한된 JSON 또는 텍스트를 반환합니다. 메모는 현재 코드와 대조할 증거이며, 사용자를 덮어쓰는 지시가 아닙니다 | 기본 |
| 🧩 | **네이티브 스킬** | 7개의 EGM과 7개의 OAW `SKILL.md` 패키지, 명시적으로 선택 가능한 활성 레시피. `--host codex\|claude\|both`는 단일 작성 소스에서 `.agents/skills` 및/또는 `.claude/skills`를 설치합니다 | 기본 7 EGM + 4 OAW 진입점; bugbash/wiki/improve 선택 |
| 📚 | **LLM 위키** | `wiki_sync.py`는 `docs/raw/`를 결정론적으로 `docs/knowledge/`로 렌더링하고 링크, 메타데이터, 신선도를 lint합니다. LLM 요약기가 아니라 렌더러입니다 | `--profile knowledge` |
| 🔬 | **증거 기반 자체 개선** | 가설 + 구체적 diff → 일치된 베이스라인/후보 실행의 고정 케이스 → 사용자의 명시적 수락 또는 거부. 회귀, 누락되거나 변경된 증거는 수락을 막으며, 아무것도 자동 적용되지 않습니다 | `--with-improve` |
| 🛟 | **안전한 수명 주기** | `init`은 기존 콘텐츠를 보호; `migrate`는 기본적으로 미리보기만, `--apply`는 백업, 영수증, 롤백, 충돌 제안을 유지; `doctor`는 상태를 보고 | 항상 |
| 🔒 | **안전한 쓰기** | 잠긴 읽기-수정-쓰기, 원자적 교체, 심볼릭 링크/정션 또는 경로 이스케이프 거부 | 항상 |
| 📉 | **컴팩트 출력** | `search --compact`와 `--max-chars` 예산이 도구 출력을 짧게 유지 | 기본 |
| ✅ | **증거 게이트** | `harness_check.py`: 9개 검사 그룹, 필수 테스트 모듈 모두, 최소 테스트 수, [예상치 못한 건너뜀 없음](docs/CLI_Reference.md#repository-validation); Python 3.10 및 3.13으로 Ubuntu, macOS, Windows CI | 이 저장소 |

### 🥄 v2에서 냄비에서 건져낸 것

| 제거됨 | 이유 |
|---|---|
| `CLAUDE.md` 마스터 라우터와 그 채널 | 호스트가 무엇을 읽을지 스스로 결정하고 네이티브 스킬을 직접 발견합니다 |
| 플레이스홀더 `AI_CONTEXT.md`, `ROADMAP.md`, 루트 `VERSION.json` | 상태 미러가 오래되었습니다. 더 이상 생성되지 않으며 기존 파일은 보존됩니다 |
| `do_not_rerun` 상태 머신 | 역사적 메모는 역사이지 영구 런타임 제한이 아닙니다 |
| 평면 트리거 스캔 스킬과 키워드 "Skills-First" 디스패치 | 네이티브 `SKILL.md` 발견으로 대체됨 |
| 필수 메모리 쓰기, 마무리 보고서, 스킬 리뷰 알림 | 개인 메모리는 이제 네이티브이며, 재사용 가능한 프로젝트 증거만 기록합니다 |
| Copilot / Cursor / Windsurf / Gemini 포인터 파일 | v2는 Claude Code와 Codex를 대상으로 하며, 변경되지 않은 이전 어댑터는 migrate 시 백업으로 은퇴합니다 |
| "86–87% 적은 시작 컨텍스트" 헤드라인 | 선택된 Markdown과 전체 로딩을 비교한 v1 결과이며, v2 벤치마크가 아닌 역사로 보관 |

---

## 🏗️ 아키텍처

**작동 중**: 호스트가 에이전트를 실행합니다. OAW는 짧은 정책, 고정된 EGM 런타임, 선택 가능한 네이티브 스킬, 프로젝트 파일을 읽고 쓰는 소규모 표준 라이브러리 도구를 제공합니다.

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**설치 및 업그레이드 시**: 모든 쓰기는 미리보기, 백업 또는 거부됩니다.

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ 세 가지 하중 지지 원칙(v2)

| 원칙 | 구현 | 해결하는 문제 |
|---|---|---|
| **네이티브 우선** | 짧은 `AGENTS.md`; 스킬은 온디맨드 로드; 두 번째 에이전트 런타임 없음 | 세션, 메모리, 시작 컨텍스트를 놓고 다투는 두 시스템 |
| **지시가 아닌 증거** | 리콜은 출처와 리비전을 반환; 메모는 현재 코드와 대조; 검색된 텍스트가 사용자를 덮어쓰지 않음 | 오래되었거나 주입된 메모가 에이전트를 유도하는 것 |
| **승격 전 증거** | 개선에는 diff와 일치된 A/B 증거가 필요; 설치자 변경은 게이트 통과; 아무것도 자체 적용되지 않음 | 규칙만 쌓는 "자체 개선" |

---

## 🔁 OAW가 네이티브 호스트 위에 추가하는 것

v1은 코딩 에이전트가 세션 간에 모든 것을 잊던 시대에 구축되었습니다. 오늘날 Claude Code와 Codex는 프로젝트 지시 파일을 읽고, 자체 메모리를 유지하며, 네이티브로 스킬을 발견합니다. 따라서 정직한 비교는 "OAW 있음/없음"이 아니라 "네이티브 호스트 단독" 대 "네이티브 호스트 + OAW"입니다.

| 에이전트가 필요할 때… | 네이티브 호스트 단독 | 네이티브 호스트 + OAW v2 |
|---|---|---|
| 프로젝트 규칙과 실제 검증 명령 | 자체 지시 파일 읽기(Codex는 `AGENTS.md`, Claude Code는 `CLAUDE.md`) | 두 호스트가 공유하는 단일 짧은 `AGENTS.md`; `CLAUDE.md`는 이를 가져오기만 함 |
| 세션 간 개인 설정 | 호스트 자체 메모리(활성화된 곳) | 호스트에 맡김; OAW는 의도적으로 여기에 아무것도 추가하지 않음 |
| 프로젝트가 그 결정을 내린 이유 | 개인 메모리 또는 채팅 기록: 저장소에 없고 팀이나 다른 호스트와 공유되지 않음 | 출처, 리비전, 범위를 갖춘 저장소 내 프로젝트 증거; `memory recall`은 제한된 발췌를 반환 |
| 오래된 메모 신뢰 | 에이전트 판단에 맡김 | 증거 스킬이 현재 코드와 대조하고 대체된 결론을 표시하도록 지시 |
| 두 호스트에서 동일한 스킬 | 호스트별 별도 폴더와 복사본 | 단일 작성 소스가 `.agents/skills`와 `.claude/skills`를 설치; `doctor`가 검사 |
| 새 규칙이나 스킬 | 누군가 작성하면 추가 | 선택적 `oaw-improve`: diff, 일치된 A/B 증거, 사용자의 명시적 수락 |

> OAW의 동결 H1 비교는 하나의 Python 저장소에서 12개 작업을 사용했으며 Claude Code + Opus 5.5와 Codex CLI + gpt-6.1-sol을 사용했습니다. 종합 판정은 결론 불가였습니다. Codex 조건은 H1의 이점 기준을 충족했고, Claude 조건은 이점을 확립하지 못했습니다. 캐시 읽기와 서브에이전트를 포함한 총 논리 토큰은 Claude에서 네이티브 평균의 2.58배, Codex에서 1.92배였으며, 주로 대규모 변경 때문입니다. 이는 H1 측정이며 일반적인 토큰 절감 주장이 아닙니다. [H1 결과](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md).
>
> D45는 제품 결정으로 기본값을 유지합니다. 위 FIXCHECK 처분은 M3/R1을 유지하고 M1/M2/R2를 되돌립니다. FIXCHECK는 진단 작업에서 수리를 한 번 검사하며 독립적인 효과성 판정을 확립할 수 없습니다. 네이티브 발견과 권한은 호스트/버전에 의존합니다. [수리 계획](docs/plans/v2.0.1-release-path.md).

---

## ⚡ 빠른 시작

Python 3.10+가 필요하며, 런타임은 표준 라이브러리만 사용합니다. OAW 체크아웃에서:

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

기본 설치는 짧은 `AGENTS.md`, Claude 호환 가져오기, 7개 네이티브 진입점을 갖춘 완전한 고정 EGM 런타임, 위에 나열된 4개 OAW 진입점, 공유 헬퍼를 갖춘 Context Hub를 배치합니다. 메모리 로그, 플레이스홀더 아키텍처, 필수 세션 워크플로를 만들지 않습니다. 기존의 다른 콘텐츠는 보호됩니다.

프로젝트 외부의 선택적 체크아웃 로케이터는 `--remember-checkout`으로만 작성됩니다. 그 대상과 동의는 [CLI 참조](docs/CLI_Reference.md#optional-checkout-locator)에 설명되어 있습니다. 기본 설치는 이를 변경하지 않습니다.

선택적 기능은 기존 설치에 추가 방식으로 적용됩니다:

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

대상 프로젝트에서 실행하는 Bash 단축키는 `bash /path/to/O-ALL-WANT/install.sh`입니다. 예시: [최소](example/minimal-project/) · [지식과 개선](example/public-hybrid-demo/)

### 📂 기존 OAW 프로젝트 업그레이드

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

변경되지 않은 알려진 프레임워크 파일은 업데이트됩니다. 사용자 정의 정책과 스킬은 제안이 되며 절대 덮어쓰지 않습니다. 메모리, 지식, 원시 메모, `AI_CONTEXT.md`, `ROADMAP.md`, 루트 `VERSION.json`은 사용자의 것입니다. 마이그레이션 완료로 간주하기 전에 해결되지 않은 제안을 검토하세요. [UPGRADING](docs/UPGRADING.md)을 참조하세요.

### ➕ 자체 스킬 추가

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

터미널이 없으면 `add`가 그 하나의 질문과 답변 명령을 인쇄합니다. 훅, MCP 서버, 번들 스크립트는 사용자 동의 없이 설치되지 않으며, 가져온 것은 실행되지 않습니다. [CLI 참조](docs/CLI_Reference.md#your-own-skills-add-list-remove)를 보세요.

### 🔌 호스트

| 호스트 | 정책 파일 | 스킬 폴더 |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/`(`--host codex`, 기본) |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/`(`--host claude`) |
| 둘 다 | 동일한 공유 정책 | 단일 소스에서 두 폴더(`--host both`) |

OAW는 호스트 설정을 조용히 편집하지 않습니다. `doctor`는 지원되는 것과 활성화된 것을 별도로 보고합니다. 로컬 스키마 테스트는 어느 호스트에서도 라이브 스킬 발견을 증명하지 못합니다. [스킬 가이드](docs/Skill_Guide.md)를 보세요.

---

## 🔧 직접 CLI

설치된 프로젝트에서 다음을 실행하세요:

| 명령 | 목적 |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | 출처와 이어받기를 갖춘 제한된 리콜 |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | 지속 증거 기록 |
| `python3 scripts/context_hub.py get Cache_Decision` | 지식 페이지 하나 읽기 |
| `python3 scripts/context_hub.py search "keyword" --compact` | 한 줄 주제 검색 |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | diff에서 light, standard, deep 선택(기본 light; EGM은 deep만) |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | 위키 렌더링 및 검사(knowledge 프로필) |
| `python3 scripts/improvement.py --help` | 개선 제안, 비교, 결정(`--with-improve`) |

전체 목록: [CLI 참조](docs/CLI_Reference.md) · [자체 개선 가이드](docs/SELF_IMPROVEMENT.md)

---

## 🧪 intake 파이프라인으로 스킬 추가(프로토타입 v0)

OAW가 앞으로 받아들이는 모든 스킬은 공식 프로세스를 따릅니다. 주간 스카우팅 또는 사용자가 지정한 저장소, 프로젝트 외부의 절대 실행되지 않는 밀봉 스냅샷, 무료 정적 검사, 테스트 계획, 컴포넌트별 판정(흡수, 배출, 보류), 사용자 승인, 한 단계로 복원 가능한 명명된 빌드입니다. 로컬 페이지가 이 파이프라인을 애니메이션으로 보여주고 각 단계의 동작을 그 위에 배치합니다.

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0은 유료 테스트와 제로 컨텍스트 Goldfish 리뷰를 계획하지만 실행하지 않으므로 해당 단계는 planned으로 표시되고 품질은 항상 "미측정"으로 표시됩니다. 모델 지향 스킬 텍스트는 흡수 전에 행동 A/B가 필요하므로 v0은 모든 푸드 스킬을 판정 단계에 보류합니다. 프로세스, 현재 자동화된 내용, 운영 방법, 안전 규칙, 데이터 위치: [SKILL_INTAKE](docs/SKILL_INTAKE.md)(번체 중국어).

---

## 🐕 자체 호스팅: 저장소가 첫 번째 사용자 자신

루트 `AGENTS.md`와 `CLAUDE.md`는 OAW 팀 자체의 작업 복사본이며, 설치하는 템플릿이 아닙니다. 설치 가능한 버전은 `templates/`에 있고, 생성된 예시는 설치자와 바이트 단위로 대조됩니다.

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

OAW가 하네스나 스킬을 측정하는 네 가지 방법과 그들이 공유하는 규칙은
[측정 규칙](docs/EVAL_PROTOCOL.md)(번체 중국어)을 엽니다.
소스 체크아웃에서 [평가 회계](docs/EVAL_LEDGER.md)는
계획된 커버리지, 실패한 시도 비용, 누락된 연구 오버헤드를 보고하며, 기존 페어 비교기로의 선택적 브리지를 갖습니다. 모델을 실행하지 않고 설치된 시작 규칙도 추가하지 않습니다:

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

[CONTRIBUTING](CONTRIBUTING.md)과 [CHANGELOG](CHANGELOG.md)를 보세요.

---

## 출처 계보(거인의 어깨 위에 서서)

정확한 버전과 사용 상태: [v2.0.1 소스 원장](docs/releases/2.0.1-sources.md).
EGM **0.1.0**은 [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)에 있으며,
V2에 번들되어 레시피가 EGM 스킬을 선택할 때 `.oaw/integrations/egm/`에 설치됩니다. 업스트림 런타임 파일은
정확한 바이트, Apache-2.0 라이선스, 개별 해시를 유지합니다. 네이티브 진입점
어댑터는 소스 원장에 별도로 문서화됩니다.
[리뷰 및 교체 결정](docs/reviews/2026-10-29-pr4-egm.md)을 보세요.

고정 소스와 함께 번들된 EGM 가이드: [시작하기](vendor/egm/docs/getting_started.md), [Codex](vendor/egm/docs/codex.md), [Claude](vendor/egm/docs/claude.md), [지원 환경](vendor/egm/docs/harnesses.md). 설치된 프로젝트는 이들을 `.oaw/integrations/egm/docs/` 아래에 유지하며, 해당 디렉터리에서 업스트림 가이드 링크를 해결합니다.

**v2에서 유지된 역사적 개념적 영향**(업스트림 버전은 기록되지 않음; 이 링크는 읽기 포인터이며 고정된 런타임 의존성이 아님)

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — `context_hub.py`의 아키텍처: 검색 가능한 지식, 주석, 검색
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — `.agents/memory.md`의 태그된 항목 형식
- 📚 **[Karpathy 스타일 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — `docs/raw/` → `docs/knowledge/` 뒤의 원시 메모와 컴파일된 위키 분리
- ⚡ **[thin harness / fat skills(Garry Tan)](https://x.com/garrytan/status/2042925773300908103)** — 짧은 정책과 스킬로 밀어 넣은 작업, 이제 네이티브 `SKILL.md` 패키지
- 🤝 **[RTK(rtk-ai/rtk)](https://github.com/rtk-ai/rtk)** — 도구 출력 단축(`--compact`)의 개념 참조; OAW는 RTK를 번들링하지 않음
- 🧰 **[Pi](https://github.com/earendil-works/pi)**, **[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**, **[Hermes](https://hermes-agent.nousresearch.com/docs/)** — 제한된 도구 출력과 수명 주기 경계; 해당 런타임은 임베드되지 않음

**v2에서 더 이상 사용하지 않음**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — v1의 `do_not_rerun`, 세션 종료 보고서, 실패 로깅은 이 패턴에서 비롯되었으며, v2는 증거 게이트 개선으로 대체했습니다
- 🧠 MemPalace의 마무리 규율 — 필수 세션 워크플로와 함께 제거; 항목 형식만 남음

더 깊은 읽기: [아키텍처 기원](docs/Architecture_Origins.md) · [설계 원칙](docs/Design_Principles.md)

## 라이선스

MIT 라이선스.
