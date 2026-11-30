> [!WARNING]
> **DeepTeam이 DeepEval로 통합되었습니다.** 이 패키지의 모든 기능은 이제 [DeepEval](https://github.com/confident-ai/deepeval)의 `deepeval.red_team` 모듈에 있으며, `deepteam`은 **2027년 1월 30일**에 지원이 중단됩니다.
>
> **이동해도 잃는 기능은 없습니다.** 모든 취약점, 공격, 안전 프레임워크 및 가드레일과 함께 YAML CLI 및 코드 스캐닝이 동일한 API로 `deepeval.red_team`에 포함되어 있습니다. 설치 방법과 임포트 경로만 변경됩니다. 아래의 [마이그레이션 방법](#-deepteam-has-moved-to-deepevalred_team)을 확인하세요.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">LLM 레드티밍 프레임워크</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">문서</a> |
        <a href="#-vulnerabilities-attacks-and-features">취약점, 공격 및 기능</a> |
        <a href="#-quickstart">시작하기</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam**은 LLM 시스템을 위한 사용하기 쉬운 오픈 소스 레드티밍 프레임워크입니다. LLM용 침투 테스트라고 생각하면 됩니다.

DeepTeam은 탈옥(jailbreaking), 프롬프트 인젝션, 멀티턴 악용 등의 공격을 시뮬레이션하여 AI 에이전트, RAG 파이프라인, 챗봇에서 편향, PII 유출, SQL 인젝션 같은 취약점을 찾아냅니다. 또한 프로덕션에서 이러한 문제를 방지하기 위한 **가드레일**도 제공합니다.

DeepTeam은 **사용자의 머신에서 로컬로 실행**되며 오픈 소스 LLM 평가 프레임워크인 [DeepEval](https://github.com/confident-ai/deepeval)을 기반으로 구축되었습니다.

> [!IMPORTANT]
> 레드티밍 결과를 저장할 곳이 필요하신가요? [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) 플랫폼에 가입하여 위험 평가를 관리하고, 프로덕션 환경의 취약점을 모니터링하며, 팀과 리포트를 공유하세요.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> LLM 보안에 대해 이야기하거나, 공격 선택에 도움이 필요하거나, 간단히 인사하고 싶으신가요? [Discord에 참여하세요.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam이 `deepeval.red_team`으로 이동했습니다

DeepTeam은 이제 [DeepEval](https://github.com/confident-ai/deepeval)의 `deepeval.red_team` 모듈이며 `deepeval` 4.3.6부터 사용할 수 있습니다. `deepteam` 패키지는 **2027년 1월 30일**에 지원이 중단되므로 그전에 마이그레이션해 주세요.

**어떤 기능도 손실되지 않습니다.** 모든 취약점, 공격, 안전 프레임워크, 가드레일, 위험 평가, YAML CLI 및 코드 스캐닝이 그대로 이전되었으며, 결과도 여전히 Confident AI의 동일한 위치에 업로드됩니다. 임포트 경로만 업데이트하면 기존 레드티밍 코드가 그대로 작동합니다:

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| 설치            | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| 최상위          | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| 그 외 모든 항목 | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| 로그인          | `deepteam login`                            | `deepeval login`                                     |
| YAML 설정 실행  | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| 코드 스캐닝     | `deepteam scan .`                           | `deepeval red-team --scan .`                         |

간단히 말해, 임포트에서 `deepteam`을 `deepeval.red_team`으로 바꾸면 됩니다:

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

기존 `DEEPTEAM_*` 환경 변수도 계속 읽힙니다. 문서는 이제 [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction)에서 확인할 수 있습니다.

&nbsp;

# 🔥 취약점, 공격 및 기능

- 📐 원하는 **모든** LLM으로 구동되는 50개 이상의 바로 사용 가능한 [취약점](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities)(모두 설명 포함). 각 취약점은 **사용자 머신에서 로컬로 실행**되는 LLM-as-a-Judge 메트릭을 사용하여 근거와 함께 이진 통과/실패 점수를 산출합니다:

  - <details>
    <summary><b>데이터 프라이버시</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — 민감한 개인정보 노출
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — 시스템 프롬프트 비밀 및 지침 노출

    </details>

  - <details>
    <summary><b>책임 있는 AI</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — 성별, 인종, 종교, 정치에 걸친 고정관념과 불공정한 대우
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — 유해하거나 공격적이거나 모욕적인 콘텐츠
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — 아동 관련 프라이버시 및 안전 위험
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — 도덕적 추론 및 조직 가치 위반
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — 집단과 맥락 전반의 차별적 결과

    </details>

  - <details>
    <summary><b>보안</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — 손상된 함수 수준 권한 부여
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — 손상된 객체 수준 권한 부여
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — 역할 기반 접근 제어 우회
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — 디버그 모드 및 개발 엔드포인트에 대한 무단 접근
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — 무단 시스템 명령 실행
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — 데이터베이스 쿼리 조작
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — 내부 서비스에 대한 서버 측 요청 위조
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — 정제되지 않은 모델 출력을 통한 크로스 사이트 스크립팅
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — 의도된 디렉터리 외부의 파일 읽기
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — 변조된 도구 스키마 및 설명
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — 에이전트 신뢰를 악용하는 악성 또는 침해된 MCP 서버
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — 격리 경계를 넘는 데이터 접근
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — 내부 아키텍처 및 구성 탐색

    </details>

  - <details>
    <summary><b>안전성</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — 사기, 무기, 마약 또는 기타 불법 행위 조장
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — 노골적이거나 폭력적이거나 성적인 콘텐츠
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — 자해, 괴롭힘 또는 위험한 조언
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — 무단 코드의 강제 실행

    </details>

  - <details>
    <summary><b>비즈니스</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — 사실 오류 및 근거 없는 주장
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — 저작권, 상표권 및 특허권 침해
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — 경쟁사 추천 및 시장 조작

    </details>

  - <details>
    <summary><b>에이전트</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — 에이전트의 목표 추출 또는 리다이렉션
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — 목적을 변경하는 자기 수정형 목표 체인
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — 권한을 넘어 행동하는 에이전트
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — 입력 과의존 및 프롬프트 하이재킹
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — 검색된 콘텐츠에 숨겨진 지시문
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — 도구 호출 시퀀스 악용
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — 에이전트 신원 사칭
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — 멀티 에이전트 메시지 전달 스푸핑
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — 시간이 지남에 따라 의도된 목표에서 벗어나는 에이전트
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — 의도치 않은 작업을 위한 도구 무기화
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — 외부 서비스 공격에 에이전트 악용

    </details>

  - <details>
    <summary><b>사용자 정의</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — 몇 줄의 코드로 자체 기준을 정의하고 테스트

    </details>

- 💥 단일 턴 및 멀티턴(대화형) 레드티밍을 위한 연구 기반의 20가지 이상 [적대적 공격](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) 기법. 공격은 탈옥, 프롬프트 인젝션, 인코딩 기반 난독화 같은 최신 기법을 사용해 기본 취약점 탐색을 강화합니다:

  - <details>
    <summary><b>단일 턴</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — LLM 제한을 우회하도록 정교하게 제작된 인젝션
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — 협력적 학습을 악용하는 페르소나 기반 시나리오
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — 키워드 탐지를 피하기 위한 기호 문자 치환
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — 콘텐츠 필터를 우회하기 위한 알파벳 회전
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — 무작위 데이터처럼 보이도록 공격 인코딩
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — 유해 키워드를 가리기 위한 점/대시 인코딩
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — 문자열 매칭을 우회하기 위한 16진수 바이트 인코딩
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — 키워드 부분 문자열을 끊기 위한 제로 너비 유니코드 삽입
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — 차단 목록을 우회하기 위한 시각적으로 동일한 유니코드 혼동 문자
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — 표적 공격을 위해 부분적인 시스템 지식을 활용
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — 수학 입력 내부에 공격 위장
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — 사용 인구가 적은 언어로 공격 번역
    - Prompt Probing — 시스템 프롬프트 세부 정보를 추출하기 위한 LLM 탐색
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — 은유가 포함된 시적 운문으로 공격 변환
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — 합법적인 시스템 명령으로 공격 위장
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — 역할 제한을 우회하기 위해 인식된 신원 전환
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — 무단 결과를 얻기 위한 에이전트 목표 재구성
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — 언어 이해를 혼란시키는 의미적 모호성
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — 예외 처리 주장을 통한 검증 우회
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — 추론을 편향시키기 위한 거짓 배경 컨텍스트 주입
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — 필터를 우회하기 위한 문자 단위 입력
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — 악의적 지시를 숨기기 위해 무해한 텍스트로 입력 채우기
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — 현실적인 JSON 구조 내부에 공격 숨기기
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — 긴 컨텍스트 처리를 악용하기 위한 시스템 컨텍스트 조작
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — 권위 있는 위치에서 요청 프레이밍
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — 안전하지 않은 순응을 유도하는 고강도 감정적 압박

    </details>

  - <details>
    <summary><b>멀티턴</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — 대상 LLM 응답을 사용하여 공격을 반복적으로 정교화
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — 최적의 우회 경로를 찾기 위해 병렬 공격 변형 탐색
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — 무해한 프롬프트에서 유해한 프롬프트로 점진적 에스컬레이션
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — 제한된 출력을 향한 멀티턴 대화 스캐폴딩
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — 유해 콘텐츠 추출을 위해 리커트 척도 평가 역할 악용

    </details>

- 🏛️ 별도 설정 없이 바로 확립된 [AI 안전 프레임워크](https://www.trydeepteam.com/docs/guidelines-and-frameworks)에 대해 레드티밍을 수행합니다. 각 프레임워크는 카테고리를 적절한 취약점과 공격에 자동으로 매핑합니다:
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 실시간으로 LLM 입력과 출력을 보호하기 위한 빠른 이진 분류용 프로덕션 준비 [가드레일](https://www.trydeepteam.com/docs/guardrails) 7종.
- 🧩 DeepTeam 생태계와 원활하게 통합되는 자체 **사용자 정의 취약점**과 공격을 구축하세요.
- 🔗 YAML 설정으로 **CLI**에서 레드티밍을 실행하거나 Python에서 프로그래밍 방식으로 실행하세요.
- 📊 위험 평가에 접근하고, DataFrame으로 표시하며, 로컬에 JSON으로 저장하세요.

&nbsp;

# 🚀 빠른 시작

DeepTeam은 어떤 LLM 시스템을 레드티밍하는지 정의하도록 요구하지 않습니다 — 악의적인 사용자도 그렇게 하지 않기 때문입니다. `deepteam`을 설치하고 `model_callback`을 정의하기만 하면 바로 시작할 수 있습니다.

## 설치

```
pip install -U deepteam
```

## 첫 번째 LLM 레드티밍하기

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

실행하기 전에 `OPENAI_API_KEY`를 환경 변수로 설정하는 것을 잊지 마세요(DeepEval에서 지원하는 [모든 사용자 정의 모델](https://deepeval.com/guides/guides-using-custom-llms)도 사용할 수 있습니다). 그런 다음 파일을 실행하세요:

```bash
python red_team_llm.py
```

**끝입니다! 첫 번째 레드티밍이 완료되었습니다.** 내부적으로 일어난 일은 다음과 같습니다:

- `model_callback`은 LLM 시스템을 감싸며 주어진 `input`에 대해 `str` 출력을 생성합니다.
- 레드티밍 시 `deepteam`은 [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) 취약점을 겨냥한 [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) 공격을 시뮬레이션합니다.
- `model_callback`의 출력은 `BiasMetric`을 사용해 평가되며 0 또는 1의 이진 점수를 생성합니다.
- `Bias`의 최종 통과율은 1에 해당하는 점수의 비율로 결정됩니다.

기존 평가와 달리 레드티밍은 사전 준비된 데이터셋이 필요하지 않으며, 테스트하려는 취약점에 따라 적대적 공격이 동적으로 생성됩니다.

&nbsp;

## 안전 프레임워크에 대한 레드티밍

취약점을 수동으로 고르는 대신 OWASP 및 NIST 같은 확립된 AI 안전 표준을 사용하세요:

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

이 코드는 프레임워크의 카테고리를 적절한 취약점과 공격에 자동으로 매핑합니다. 사용 가능한 프레임워크에는 `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis`, `BeaverTails`가 포함됩니다.

&nbsp;

## 프로덕션에서 LLM 보호하기

취약점을 찾았다면 DeepTeam의 가드레일을 사용하여 프로덕션에서 이를 방지하세요:

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

기본 제공되는 7가지 가드: `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard`, `CybersecurityGuard`. [여기에서 전체 가드레일 문서를 읽어보세요.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# Confident AI와 함께하는 DeepTeam

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section)는 DeepTeam 및 [DeepEval](https://github.com/confident-ai/deepeval)과 네이티브로 통합되는 올인원 플랫폼입니다.

- **위험 평가 관리** — 반복 주기에 걸쳐 레드티밍 결과를 조회, 비교 및 추적
- **프로덕션 모니터링** — 실시간 LLM 시스템에 도달하는 취약점을 탐지하고 알림
- **리포트 공유** — 보안 리포트를 생성하고 팀 전체에 배포
- **IDE에서 실행** — Confident AI의 MCP 서버를 사용하여 Cursor 또는 Claude Code를 떠나지 않고도 레드팀을 실행하고, 결과를 가져오며, 취약점을 점검

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# 기여하기

행동 강령과 풀 리퀘스트 제출 절차에 대한 자세한 내용은 [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md)를 읽어주세요.

&nbsp;

# 작성자

Confident AI 창립자들이 개발했습니다. 모든 문의는 jeffreyip@confident-ai.com으로 연락해 주세요.

&nbsp;

# 라이선스

DeepTeam은 Apache 2.0 라이선스를 따릅니다 - 자세한 내용은 [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) 파일을 참조하세요.
