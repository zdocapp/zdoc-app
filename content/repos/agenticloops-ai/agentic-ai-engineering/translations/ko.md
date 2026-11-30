<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**AI 에이전트 구축은 마법이 아니라 엔지니어링입니다. 에이전트에 대해 읽기만 하지 말고 직접 만들어 보세요.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="에이전트 루프: 프롬프트가 시스템 프롬프트 및 도구 스키마와 함께 컨텍스트에 합류하고, LLM이 추론하여 도구를 실행하며, 결과가 컨텍스트에 다시 추가되어 답할 수 있을 때까지 루프가 반복됩니다" />

이 저장소는 **Claude Code**, **Claude Cowork**, **Codex**, **GitHub Copilot** 같은 인기 에이전트 뒤에 무엇이 있는지, 그리고 직접 에이전트를 만드는 방법을 이해하고자 하는 엔지니어를 위한 곳입니다.

- 🔁 **전체 여정** — 첫 번째 LLM 호출부터 프로덕션 평가 하네스까지
- 🧱 **화려한 프레임워크 없음** — LLM API, 몇 가지 도구, 그리고 루프 하나뿐
- 🌱 **AI/ML 사전 경험 불필요** — Python 기초와 **호기심**만 있으면 충분합니다

💡 **이번 주말에 하나 만들어 보세요.** 블로그 글 100편을 읽는 것보다 에이전트를 더 잘 이해하게 됩니다.

유용하다면 ⭐️ 스타를 눌러 우리가 올바른 방향으로 가고 있는지 알려주세요. [💬 토론](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) 에 참여하거나 [🐛 이슈](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) 를 제보해 주세요 — 여러분의 의견이 다음에 만들 내용을 직접 결정합니다.

<br clear="both" />

## 🎯 왜 이 저장소인가요?

- 📦 **제1원리(First principles), 블랙박스 없음.** 단 하나의 프레임워크도 도입하기 _전에_ 에이전트 루프, 도구 실행기, 메모리 계층, 평가 하네스를 처음부터 직접 구축합니다. 추상화에 맡기기 전에 각 추상화가 무엇을 숨기고 있는지 먼저 배우세요.
- ⚡ **단 한 줄의 명령으로 실행.** `uv run --directory <tutorial> python <script>.py`. 복잡한 conda 설정도, Jupyter 커널 찾기도 필요 없습니다.
- 🔬 **프로덕션 에이전트를 분해합니다.** [_Disassembling AI Agents_](https://agenticloopsai.substack.com) Substack 시리즈는 Claude Code, GitHub Copilot, OpenCode를 리버스 엔지니어링합니다. 실제 에이전트가 어떻게 동작하는지 읽고, 여기서 그 조각들을 다시 만들어 보세요.

## ❓ 왜 이것을 배워야 하나요?
에이전트 숙련도는 새로운 자료구조 면접입니다. 우리는 이를 **제1원리부터** 가르칩니다. 프레임워크를 도입하기 전에 루프, 도구 호출, 메모리, 평가를 직접 구축해 보세요. 마법도, 블랙박스도 없습니다. 발명된 순서 그대로의 기본 원리만 다룹니다.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub><a href="https://ghuntley.com/ralph/">Ralph Wiggum</a> 제작자</sub>
</td>
<td width="78%" valign="middle">
<em>여러분 중 실제로 화이트보드를 꺼내서 에이전트를 만들어 보일 수 있는 사람이 몇 명이나 되나요? 추론 루프(inferencing loop)를 보여줄 수 있나요?</em>
<br/>
<b><em>이것을 모른다면 여러분의 커리어가 위태롭습니다.</em></b>
<br/>
<em>도구 호출(tool call)이란 무엇인가요? 모른다면 그것이 무엇인지와 이 모든 기본 원리를 배워야 합니다. 저는 도구 호출이 무엇이고 추론 루프가 어떻게 동작하는지 알며 화이트보드에 그려 보일 수 있는 지원자를 선호합니다 — 예전에 우리가 연결 리스트를 그려 보거나 이 자료구조를 뒤집어 보라고 했던 것과 똑같습니다.</em>
<br/>
<em><b>이것은 이제 기본 소양입니다.</b> 이런 질문에 답할 수 있는 지원자들이 이미 들어오고 있기 때문입니다.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ 2026년 SWE가 반드시 갖추어야 할 기본 역량과 지식</a>
</td>
</tr>
</table>

**모든 해답이 이 저장소에 있습니다.** 도구 호출이 무엇인지, 추론 루프가 어떻게 작동하는지, 컨텍스트에 무엇이 담기는지 — 답을 읽기만 하는 것이 아니라 [01 - 기초](01-foundations/README.md) 부터 직접 손으로 만들어 보게 됩니다. 다음 면접에서는 여러분이 화이트보드 앞에서 루프를 그리게 될 것입니다.

## ⚡ 60초 빠른 시작

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

이게 전부입니다. 모든 튜토리얼은 자체 완결적이며 멱등성을 갖추고 있어 어디서든 시작할 수 있습니다. 전체 설정 세부 정보는 [SETUP.md](SETUP.md) 에서 확인하세요. 또는 [Codespaces에서 열기](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) 를 선택해 로컬 설정을 완전히 건너뛸 수 있습니다.

---

### 🎓 [01 - 기초](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

첫걸음 — 단일 API 호출부터 완전 자율 에이전트 루프까지. 내부에서 실제로 무슨 일이 일어나는지 이해하기 위해 모든 것을 처음부터 구축합니다.

1. **[단순 LLM 호출](01-foundations/01-simple-llm-call/)** — 토큰 추적을 포함한 첫 API 호출
2. **[프롬프트 엔지니어링](01-foundations/02-prompt-engineering/)** — 모델 동작 제어
3. **[채팅](01-foundations/03-chat/)** — 메시지 기록이 있는 대화형 채팅
4. **[도구 사용](01-foundations/04-tool-use/)** — 함수 호출(Function calling) 활성화
5. **[에이전트 루프](01-foundations/05-agent-loop/)** — 도구를 사용하는 자율 에이전트
6. **[코드베이스 내비게이터](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — RAG, 도구, 메모리를 갖춘 확장 LLM

### 🧩 [02 - 효과적인 에이전트 패턴](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

장난감 데모와 실제 에이전트를 가르는 아키텍처 패턴. Anthropic의 "[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)" 를 기반으로 언제 체이닝, 라우팅, 병렬화 또는 위임을 해야 하는지 배웁니다.

1. **[프롬프트 체이닝](02-effective-agents/01-prompt-chaining/)** — 순차적 다단계 파이프라인
2. **[라우팅](02-effective-agents/02-routing/)** — 입력 분류 및 전문 핸들러로 전달
3. **[병렬화](02-effective-agents/03-parallelization/)** — Fan-out/Fan-in, 병렬 도구 호출
4. **[오케스트레이터-워커](02-effective-agents/04-orchestrator-workers/)** — 동적 작업 분해
5. **[평가자-최적화기](02-effective-agents/05-evaluator-optimizer/)** — 자기 비평, 반복적 개선
6. **[Human in the Loop](02-effective-agents/06-human-in-the-loop/)** — 승인 게이트, 에스컬레이션, 피드백
7. **[콘텐츠 작성기](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 모든 에이전트 워크플로우 패턴을 결합한 완전한 에이전트

### 🧬 [03 - 고급 기법](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

에이전트가 프로토타입 단계를 벗어나는 순간 마주치는 실무 엔지니어링 문제들. 컨텍스트, 비용, 메모리, 멀티모달리티, 안전성을 튜토리얼 하나씩 해결합니다.

1. **[구조화된 출력](03-advanced-techniques/01-structured-output/)** — JSON 모드, 스키마, 제약 생성
2. **[스트리밍](03-advanced-techniques/02-streaming/)** — SSE, 토큰 단위 출력, 스트리밍 도구 호출
3. **[컨텍스트 엔지니어링](03-advanced-techniques/03-context-engineering/)** — 윈도우 전략, 요약, 도구 컨텍스트
4. **[비용 최적화](03-advanced-techniques/04-cost-optimization/)** — 프롬프트 캐싱, 모델 라우팅
5. **[메모리](03-advanced-techniques/05-memory/)** — 단기, 장기, 메모리 검사
6. **[RAG 기법](03-advanced-techniques/06-rag-techniques/)** — 하이브리드 검색, 에이전트 검색
7. **[멀티모달](03-advanced-techniques/07-multimodal/)** — 비전, 이미지 생성, 오디오
8. **[가드레일](03-advanced-techniques/08-guardrails/)** — 입출력 필터링, 안전 패턴

### 🧪 [04 - 테스트 및 평가](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

에이전트는 비결정적입니다 — 테스트하려면 다른 사고방식이 필요합니다. 배포 전에 품질을 측정하고, 회귀를 잡아내며, 신뢰도를 확보하세요.

1. **[에이전트 단위 테스트](04-testing-evaluation/01-unit-testing-agents/)** — LLM 모킹, 결정적 테스트
2. **[평가(Evals)](04-testing-evaluation/02-evals/)** — 정확도, 품질, 회귀 벤치마크
3. **[추적 및 디버깅](04-testing-evaluation/03-tracing-debugging/)** — 개발 중 관측성 확보
4. **[레드 티밍 및 안전성](04-testing-evaluation/04-red-teaming-safety/)** — 적대적 테스트, 가드레일
5. **[벤치마킹](04-testing-evaluation/05-benchmarking/)** — 모델, 프롬프트, 아키텍처 직접 비교
6. **[평가 프레임워크](04-testing-evaluation/06-eval-frameworks/)** — Promptfoo, Braintrust, Langfuse 통합
7. **[평가 하네스](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 모든 기법을 결합한 완전한 평가 파이프라인

### 🔁 [05 - 루프 엔지니어링](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

날것의 에이전트 루프를 가져와 제어 가능하게 만듭니다. 스킬, 훅, 샌드박싱, MCP, 서브 에이전트, 컴팩션까지 한 번에 하나의 제어 표면씩 추가해 단순한 루프를 확장 가능한 실제 에이전트로 바꿉니다.

1. **[스킬](05-loop-engineering/01-skills/)** — 파일시스템 Agent Skills, 점진적 공개
2. **[훅 및 라이프사이클](05-loop-engineering/02-hooks-lifecycle/)** — 도구 사용 전후 및 중지 이벤트 가로채기
3. **[샌드박싱](05-loop-engineering/03-sandboxing/)** — 리소스 제한으로 에이전트 실행 코드 격리
4. **[MCP 통합](05-loop-engineering/04-mcp/)** — MCP 서버에서 도구 탐색 및 자체 도구 게시
5. **[서브 에이전트 및 위임](05-loop-engineering/05-subagents/)** — 격리된 컨텍스트로 하위 루프 생성
6. **[컨텍스트 컴팩션](05-loop-engineering/06-context-compaction/)** — 장기 실행 루프에서 기록 압축
7. **[확장 가능한 에이전트](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 훅 + 샌드박스 + MCP + 서브 에이전트 + 컴팩션 결합

### 🏗️ [06 - 프레임워크](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

하나의 에이전트, 열 가지 구현. 각 프레임워크로 동일한 시스템을 구축하고 트레이드오프를 직접 비교해 보세요.

1. **[프레임워크 없음](06-frameworks/01-no-framework/)** — 순수 SDK 기준선
2. **[Pi](06-frameworks/02-pi/)** - 최소 에이전트 하네스
3. **[LangGraph](06-frameworks/03-langgraph/)** — 그래프 기반 오케스트레이션
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — 타입 안전한 에이전트
5. **[Google ADK](06-frameworks/05-google-adk/)** — Google의 Agent Development Kit
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — AWS 에이전트 SDK
7. **[CrewAI](06-frameworks/07-crewai/)** — 역할 기반 멀티 에이전트 협업
8. **[AutoGen](06-frameworks/08-autogen/)** — 멀티 에이전트 대화
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — 데이터 중심 에이전트
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Microsoft AI 오케스트레이션

### 🏭 [07 - 프로덕션](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

"내 노트북에서는 동작함"과 "대규모로 안정적으로 실행됨" 사이의 간극. 원칙, 배포, 모니터링, 비용 제어, 보안을 다룹니다.

1. **[12-Factor Agents](07-production/01-twelve-factor-agents/)** — 프로덕션급 에이전트를 위한 원칙
2. **[배포 전략](07-production/02-deployment-strategies/)** — 컨테이너, 서버리스, 스케일링
3. **[모니터링 및 관측성](07-production/03-monitoring-observability/)** — 프로덕션 환경의 메트릭, 로깅, 추적
4. **[비용 최적화](07-production/04-cost-optimization/)** — 토큰 예산, 캐싱, 모델 라우팅
5. **[보안 및 가드레일](07-production/05-security-guardrails/)** — 인증, 샌드박싱, 인젝션 방어
6. **[오류 처리 및 복원력](07-production/06-error-handling-resilience/)** — 재시도, 폴백, 우아한 성능 저하


## 🗂️ 튜토리얼 구조

튜토리얼은 기초에서 고급 개념으로 나아가는 **모듈**(`01-foundations`, `02-effective-agents`)로 구성되어 있습니다. 각 모듈에는 이전 레슨을 바탕으로 이어지는 번호 매겨진 **튜토리얼**이 들어 있습니다. 각 튜토리얼 폴더 안에는 다음이 포함됩니다:

- **Python 스크립트** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - 핵심 개념을 시연하는 자체 완결형 실행 가능 예제
- **README.md** - 상세 설명, 코드 워크스루 및 학습 목표

개별 스크립트를 독립적으로 살펴보거나 처음부터 끝까지 전체 학습 경로를 따라갈 수 있습니다. 각 모듈은 모듈의 모든 개념을 하나의 프로덕션 스타일 에이전트로 결합한 ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) 프로젝트로 마무리됩니다.

## 📚 함께 읽을 자료

튜토리얼은 만드는 법을 가르칩니다. 우리의 [Substack](https://agenticloopsai.substack.com) 은 먼저 멘탈 모델을 제공합니다 — 에이전트가 실제로 어떻게 작동하는지에 대한 기초 입문서에 이어, 여러분이 매일 사용하는 실제 프로덕션 에이전트에 대한 분해 분석을 다룹니다. **글을 읽고, 튜토리얼을 열고, 패턴을 직접 다시 만들어 보세요.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - 제1원리에서 출발하는 핵심 에이전트 루프. 네 가지 패턴 수준(one-shot → single-tool → ReAct → planning), 행동 설계로서의 시스템 프롬프트 역할, 그리고 외부 루프로서의 Ralph Mode를 다룹니다. 저장소를 열기 전에 딱 하나만 읽는다면 이 글을 읽으세요. `01-foundations` 와 짝을 이룹니다.

## 💜 후원하기

이 프로젝트가 유용하다면 후원을 고려해 주세요:

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 FAQ

**모듈을 찾을 수 없나요?** 레슨 디렉터리에서 `uv sync` 를 실행하세요.

**API 오류 또는 인증 실패가 발생하나요?** 실행하는 예제에 따라 [Anthropic](https://console.anthropic.com/), [OpenAI](https://platform.openai.com/) 또는 둘 다의 API 키가 필요합니다. 자세한 내용은 [SETUP.md](SETUP.md) 를 참조하세요.


## ⚖️ 라이선스

이 프로젝트는 MIT 라이선스에 따라 배포됩니다 — 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.
