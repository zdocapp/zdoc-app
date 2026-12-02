<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Claude 중국어판 빠른 시작 키트

Claude 중국어판 입문 설정 키트로, Claude 전역 설정 템플릿, 프로젝트 수준 설정 템플릿, `.claude` 설정 템플릿(hooks, rules, skills 등)을 포함하여 프로젝트의 Claude 규칙을 처음부터 빠르게 구성할 수 있도록 도와줍니다.

## 설치 방법

1. **전역 규칙**: `global-CLAUDE.md` 내용을 전역 설정 디렉터리로 복사하고 `~/.claude/CLAUDE.md`로 이름을 변경합니다 [선택 사항]
2. **프로젝트 규칙**: 전체 `.claude/` 폴더를 프로젝트 루트 디렉터리로 그대로 복사합니다
3. **프로젝트 규칙**: `CLAUDE.md`를 프로젝트 루트 디렉터리로 복사합니다
4. [**Superpowers 설치**](https://github.com/obra/superpowers): Superpowers에는 브레인스토밍, 코드 리뷰, TDD, 디버깅 등 일련의 스킬과 지침이 포함되어 있어 Claude Code의 기능과 효율성을 크게 높여 줍니다 [권장]
5. [**planning-with-files 설치**](https://github.com/OthmanAdi/planning-with-files): planning-with-files는 파일 기반 프로젝트 계획 도구로, 프로젝트 계획을 더욱 편리하게 관리할 수 있도록 도와줍니다 [권장]
> 이 도구는 Manus의 핵심 기술 축적을 기반으로 만들어졌으며 사용해 볼 가치가 있습니다
6. 설치 완료

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. 자신의 프로젝트 상황에 맞게 각 설정 파일(특히 `CLAUDE.md`의 "기술 스택" 부분)을 수정합니다
7. Claude Code를 실행하면 규칙이 자동으로 적용됩니다

## 각 파일의 역할 설명

| 파일 | 역할 | 설명 |
|------|------|------|
| `global-CLAUDE.md` | 전역 설정 | 프로젝트 이름, 프로젝트 설명, 프로젝트 기술 스택 등 전역 규칙 포함 |
| `CLAUDE.md` | 프로젝트 수준 설정 | 프로젝트 언어, 기술 스택, 품질, 보안, 아키텍처 등 8대 영역 규칙 포함 |
| `settings.json` | 훅 설정 | PRD 키워드 자동 감지 기능 구성 |
| `prd-detector.py` | PRD 감지 훅 | 사용자 입력에서 PRD 관련 키워드를 식별하고 사용 안내를 제공 |
| `SKILL.md` | PRD 생성 스킬 | `/prd-create`를 입력하면 5단계 PRD 문서 작성 흐름을 즉시 트리거 |
| `coding-style.md` | 코드 작성 규칙 | 명명 규칙, 상수 정의, 타입 제약, 오류 처리 등 8가지 규칙 |
| `project-rules.md` | 개발 프로세스 규칙 | TDD, 사전 위험 검증, 커밋 규칙, 오류 처리 등 10가지 규칙 |
| `date-rules.md` | 날짜 계산 규칙 | 날짜 계산은 반드시 코드로 구현해야 하며 LLM의 암산 추론 금지 (총 4개 규칙) |
| `execution-rules.md` | 실행 무결성 규칙 | 수정 후 검증, 전역 검색, 변형 검색 등 4가지 실행 규칙 |
| `security-rules.md` | 보안 규칙 | 인증 및 인가, OWASP 10대 취약점, 키 관리 등 6대 영역 |
| `prd-guide.md` | PRD 작성 참고서 | 제품 아이디어를 표준 PRD 문서로 구체화하는 5단계 참고 가이드 |

## PRD 제품 요구사항 문서 기능 사용 방법

「이런 앱을 만들고 싶어요」와 같은 문장을 그대로 입력하면 시스템이 자동으로 PRD 작성 흐름으로 안내합니다.

### 방법 1: 자동 감지 (훅 트리거)

일상 대화처럼 그대로 입력하면 됩니다:
- "운동 추천 앱 만드는 것 좀 도와줘"
- "요구사항 문서 작성하는 것 좀 도와줘"
- "서비스 기획안 하나 생성해 줘"

PRD 관련 키워드가 감지되면 자동으로 `/prd-create` 명령어 사용을 안내합니다.

### 방법 2: 수동 호출 (스킬 명령어)

Claude Code에서 `/prd-create`를 직접 입력하면 5단계 표준 PRD 작성 흐름이 즉시 시작됩니다.

### 5단계 프로세스

| 단계 | 주제 | 구체적 역할 |
|------|------|--------|
| 1단계 | 아이디어 구체화 | 4가지 핵심 질문을 통해 모호한 아이디어를 명확한 요구사항으로 정리 |
| 2단계 | 사업성 평가 | 5개 항목 점수로 프로젝트 추진 판단 + 3개 경쟁사 분해 분석 |
| 3단계 | 기술 조사 | 기술 스택 확정 + 참고 자료 및 구현 방안 수집 |
| 4단계 | PRD 문서 생성 | 10개 표준 섹션에 따라 완전한 PRD 문서 자동 생성 |
| 5단계 | 후속 작업 | `docs/PRD.md`에 저장, 문서 수정, 또는 바로 개발 시작 선택 |

## 훅(Hook) 시스템 설명

### 훅이란 무엇인가요?
훅은 Claude Code에서 특정 이벤트가 발생할 때 자동으로 실행되는 스크립트입니다.
이 프로젝트에는 **사용자가 메시지를 보낼 때** PRD 관련 키워드를 자동으로 감지하는 훅이 포함되어 있습니다.

### 작동 원리
1. Claude Code에 메시지를 보냅니다
2. `prd-detector.py`가 메시지에서 PRD 키워드를 찾습니다
3. 키워드가 일치하면 자동으로 `/prd-create` 사용을 권장하는 안내를 표시합니다
4. 일치하는 키워드가 없으면 조용히 실행되어 일반 대화에 영향을 주지 않습니다

### 키워드 사용자 정의
`.claude/hooks/prd-detector.py` 파일을 열어 `POSITIVE_KEYWORDS`와 `NEGATIVE_KEYWORDS`를 직접 수정하면 됩니다.

## 이 설정이 해결하는 5대 개발 페인포인트

| 페인포인트 | 원인 | 설정 해결 방안 | 심화 최적화 방향 |
|------|------|----------------|---------------|
| 한 곳 고치면 여러 곳 망가짐 | 동일한 설정이 여러 곳에 흩어져 있음 | SSOT 단일 진실 공급원 원칙을 따라 한 곳에만 정의 | 자동 검증으로 수정 누락 방지 |
| AI 코딩 스타일이 매번 달라짐 | 통일된 규칙 없이 AI가 임의로 판단 | `CLAUDE.md`가 통일된 강제 규칙 제공 | 프로젝트별로 세밀한 규칙 맞춤 설정 가능 |
| 같은 유형의 오류가 반복 발생 | AI가 과거 실수를 기억하지 못함 | 오류 처리 및 보안 규칙을 통해 사전에 예방 | 오류 지식 베이스 자동 축적 |
| 코드가 점점 비대해지고 혼란스러워짐 | 파일이 너무 크고 책임이 뒤섞임 | SRP 단일 책임 원칙 + 파일 줄 수 제한 준수 | 자동 리팩토링 및 코드 분할 도구 지원 |
| 어디서부터 수정하고 유지보수할지 모름 | 프로젝트 전체 구조가 한눈에 안 보임 | 수정 전 검증 및 TDD 프로세스 규칙 강제 | AI 자동 프로젝트 구조 분석 + 고급 워크플로 |

## 설정 적용 확인 방법
1. Claude Code에 `告诉我这个项目的所有规则` 입력
2. 답변이 중국어 간체로 나오는지 확인
3. 프로젝트 기술 스택(Next.js, TypeScript 등)을 정확히 인식하는지 확인
4. `写代码需要遵守哪些规范？` 입력 시 SSOT, SRP 등의 원칙을 언급하면 설정이 정상 적용된 것입니다

## 자주 묻는 질문 (FAQ)

**Q: 기술 스택은 어떻게 수정하나요?**
A: 본인의 프로젝트에 맞게 `CLAUDE.md`의 "技术栈" 부분을 수정하세요. React, Vue, Python 등 어떤 기술이든 사용할 수 있습니다.

**Q: Cursor 에디터에서도 쓸 수 있나요?**
A: Cursor는 `.cursorrules` 파일을 사용합니다. `CLAUDE.md` 내용을 `.cursorrules`에 복사하면 비슷한 효과를 얻을 수 있습니다.

**Q: 설정 후에도 바뀐 느낌이 없어요**
A: Claude Code를 재시작한 뒤 다시 「告诉我项目规则」을 입력해 보세요. 여전히 인식되지 않으면 폴더 경로가 올바른 위치에 있는지 확인하세요.

**Q: `/prd-create` 명령어가 반응하지 않아요**
A: `.claude/skills/prd-create/SKILL.md` 파일이 존재하는지 확인하세요. Claude Code를 재시작하면 스킬을 인식합니다. 스킬은 Claude Code에서만 작동합니다(Cursor 등 다른 에디터에서는 미지원).

**Q: 훅이 동작하지 않으면 어떻게 하나요?**
A: 다음 순서대로 확인하세요:
1. `.claude/settings.json` 파일이 존재하는지 확인
2. Python 3가 설치되어 있는지 확인 (`python3 --version`)
3. 테스트 명령어 실행: `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. 출력이 있으면 정상, 출력이 없으면 키워드가 일치하지 않는 것입니다

**Q: 훅을 끄고 싶어요**
A: `.claude/settings.json`에서 `"hooks"` 부분만 삭제하면 됩니다. 규칙 파일(`rules/`)과 스킬(`/prd-create`)은 훅 없이도 독립적으로 작동합니다.

**Q: 테스트는 통과했는데도 여전히 버그가 발생해요**
A: 테스트는 작성한 시나리오만 커버하므로 null 값, 네트워크 단절, 대용량 데이터 등 경계 예외 시나리오를 보완해야 합니다. `project-rules.md`의 사전 위험 검증 규칙이 바로 이러한 누락을 방지하기 위한 것입니다.

## 이 키트의 한계

이 키트는 **정적 규칙 기본 설정**에 해당하며 다음과 같은 고차원 기능은 포함하지 않습니다:

- **규칙을 위반해도 팝업 경고가 뜨지 않음** — AI가 규칙을 무시하고 코드를 작성하더라도 자동 감지하거나 롤백하지 않습니다
- **AI가 위험한 작업(파일 삭제, 강제 푸시 등)을 작성해도 자동 롤백 및 차단이 불가함** — 위험한 명령 실행 전에 자동으로 막아 주는 메커니즘이 없습니다
- **한 줄 명령어로 복잡한 반복 작업을 자동화하는 기능 미지원** — 컴포넌트 생성, 페이지 구성 등 반복 작업을 자동화하는 워크플로가 없습니다
- **다중 AI 역할 분담 협업 구성 불가** — 설계, 개발, 검증을 각각 맡는 AI 팀을 구성할 수 없습니다
