<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>에이전트 하네스와 이를 자동화하는 연구에 관한 읽기 목록입니다.</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**에이전트 하네스(Agent Harness)**는 언어 모델을 둘러싼 런타임 스캐폴드입니다: 프롬프트 조립, 도구 인터페이스, 컨텍스트 관리, 제어 루프, 서브 에이전트 오케스트레이션, 메모리, 출력 파싱을 포함합니다. 고정된 모델에 대해 종단간 에이전트 성능에 더 큰 레버로 작용하는 경우가 많으며, [변수로서의 하네스](#the-harness-as-a-variable)는 모델을 고정하고 하네스를 변화시키는 벤치마크들을 모았습니다. 2025년까지는 거의 전적으로 수작업으로 엔지니어링되었습니다.

---

## 연구 타임라인

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="2022년부터 2026년 9월까지 엄선된 하네스 진화 연구(최초 제출 시기 및 연구 방향별 분류)" width="100%"></a>
</p>

<p align="center"><em>하네스 진화 연구 타임라인: 위쪽은 기초·학습·평가, 아래쪽은 하네스 진화 방법론입니다.</em></p>

<details>
<summary>기관 로고 및 출처 안내</summary>

[논문 소속 기관 출처](assets/timeline-affiliations.json) · [로고 출처](assets/institutions.json). 로고의 소유권은 각 해당 소유자에게 있습니다.

</details>

---

## 목차

- [🗺️ 연구 타임라인](#research-timeline)
- [🏛️ 기초 이론](#foundations)
  - [♾️ 자기참조 계보](#self-referential-lineage)
- [🧬 하네스 진화](#harness-evolution)
  - [🔍 사전 탐색 및 최적화](#ahead-of-time-search--optimization)
  - [🔄 테스트 타임 및 온라인 진화](#test-time--online-evolution)
  - [🌀 메타 하네스 및 재귀적 진화](#meta-harness--recursive-evolution)
  - [🛠️ 복구, 진단 및 귀인](#repair-diagnosis--attribution)
- [🔗 모델–하네스 공진화](#modelharness-co-evolution)
- [🎓 하네스 엔지니어링을 위한 모델 학습](#training-models-for-harness-engineering)
  - [✏️ 하네스 편집 정책](#harness-editing-policies)
  - [🛠️ 하네스 네이티브 RL 인프라](#harness-native-rl-infrastructure)
  - [⚖️ 하네스–가중치 공동 최적화](#joint-harnessweight-optimization)
  - [🧭 학습된 오케스트레이션 및 토폴로지](#learned-orchestration--topology)
  - [🏗️ 자동화된 에이전트 설계 및 스캐폴드 재작성](#automated-agent-design--scaffold-rewriting)
- [🧩 하네스 프리미티브](#harness-primitives)
  - [🔄 에이전트 루프 및 제어](#agent-loop--control)
  - [📦 컨텍스트 전달 및 압축](#context-delivery--compaction)
  - [🧠 메모리 및 상태](#memory--state)
  - [🔧 도구 인터페이스](#tool-interfaces)
  - [🔌 스킬(Skills)](#skills)
  - [⚙️ 오케스트레이션 및 서브 에이전트](#orchestration--sub-agents)
- [📐 아키텍처 및 실증 연구](#architecture--empirical-studies)
- [📊 벤치마크 및 평가](#benchmarks--evaluation)
  - [🔬 변수로서의 하네스](#the-harness-as-a-variable)
  - [🛠️ 하네스 엔지니어링 역량](#harness-engineering-capability)
  - [🧪 에이전트 태스크 벤치마크](#agentic-task-benchmarks)
- [⚖️ 근거 및 비평](#evidence--critique)
- [🌍 환경 및 환경 진화](#environments--environment-evolution)
- [🏭 실제 하네스 및 인프라](#real-world-harnesses--infrastructure)
- [🔭 서베이](#surveys)
- [✍️ 입장 논문 및 기술 블로그](#position-papers--technical-blogs)
  - [📜 기틀이 된 텍스트](#founding-texts)
  - [🔧 실전에서의 하네스 진화](#harness-evolution-in-practice)
  - [🧱 컨텍스트 및 도구 엔지니어링](#context-and-tool-engineering)
  - [📄 입장 논문](#position-papers)
- [📚 관련 Awesome 목록](#related-awesome-lists)
- [🤝 기여하기](#contributing)
- [📄 라이선스](#license)

---

## 기초 이론

정의적·계보적 연구: 하네스가 *무엇인지*, 그리고 최초로 자기 자신의 스캐폴드를 개선한 프로그램들을 다룹니다.

1. What makes a harness a harness: necessary and sufficient conditions for an agent harness. [[Paper]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems. [[Paper]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct: Synergizing Reasoning and Acting in Language Models. [[Paper]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation. [[Paper]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. [[Paper]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering. [[Paper]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. Code as Agent Harness. [[Paper]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. Natural-Language Agent Harnesses. [[Paper]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics. [[Paper]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. "harness"라는 용어가 다의적으로 쓰이고 있음(때로는 출시된 제품을, 때로는 평가 스캐폴드를 지칭)을 지적하며 Claude Code, Codex CLI, Aider, Cline, OpenHands, SWE-agent에 대조 검증한 네 가지 필요충분 요소를 제안합니다. 현재 이용 가능한 가장 직접적인 포함 판별 기준입니다.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. 11개의 프로덕션 코딩 에이전트를 리버스 엔지니어링하여 공통 하네스 해부학(루프, 도구, 컨텍스트 관리, 안전 제어, 오케스트레이션, 확장 표면)으로 정리합니다. 모든 진화 기법이 작동해야 하는 *편집 가능한 표면*이 실제로 무엇인지에 대한 가장 탄탄한 실증적 토대를 제공합니다.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. 거의 모든 하네스가 구현하는 Thought/Action/Observation 루프입니다. 역사적 위상으로 보면, 이 루프가 바로 오늘날 하네스 진화가 편집하는 고정 기반입니다.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. 자기 자신의 스캐폴드를 개선하는 스캐폴딩 프로그램으로, 이 전체 연구 계보의 가장 이른 직접적 선행 연구입니다.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. 모델을 동결한 채 하네스를 자기 편집하는 아카이브 기반 개방형 자기 수정 방식입니다. 하네스 진화에서 가장 많이 인용되는 시조이자, 자기 수정되는 산출물이 가중치가 아니라 스캐폴드임을 가장 명확히 밝힌 연구입니다.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. 에이전트의 발전을 "가중치에서 컨텍스트로, 다시 하네스로"의 이동으로 프레이밍하며, 하네스 엔지니어링을 메모리, 스킬, 프로토콜과 나란히 외재화 축으로 위치시킵니다.
- **Code as Agent Harness** — Ning et al., 2026-05. 코드를 단순한 출력물이 아니라 에이전트 추론·행동·검증을 위한 운영 기판으로 자리매김하며, 공유 코드 산출물 위에서 인터페이스 → 메커니즘 → 스케일링으로 구조화합니다. 실행 가능한 하네스가 프롬프트 전용 스캐폴드와 달리 *왜* 진화 가능한지에 대한 가장 명쾌한 논증입니다.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. 제어 로직을 공유 런타임이 실행하는 이식 가능한 자연어 산출물로 외재화하여, 하네스 설계가 맞춤형 컨트롤러 코드에 파묻히지 않고 검사·버전 관리·이전될 수 있도록 합니다.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. 인터프리터 상태 지속성을 분리해 검증한 통제 실험입니다. 배포 시 지속성이 모델의 학습 시점 시맨틱과 불일치하면 약 80%의 누락 변수 오류 또는 약 3.5×의 토큰 오버헤드가 발생합니다. 일부 하네스 선택은 자유 파라미터가 아니라 존중해야 할 학습된 시맨틱이라는 근거를 제시합니다.

</details>

### 자기참조 계보

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm은 에이전트를 계산 그래프로 모델링하고 노드 프롬프트*와* 그래프 연결성을 함께 최적화하여, 토폴로지를 탐색 가능한 객체로 다루는 출발점을 열었습니다.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. 사전 정의된 최적화 루틴 없이 고수준 프롬프팅만으로 유도되어 에이전트가 스스로의 로직을 변경합니다.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. 괴델 머신의 형식 증명을 신뢰도 검정과 전역 오류 예산으로 대체하여, 우월성이 인증된 경우에만 자기 편집을 허용합니다. "언제 자기 편집을 유지해도 안전한가"에 대한 형식적 해답입니다.
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. 다른 모든 자기 개선 루프가 의존하는 고정 검증기 가정을, 평가자를 에이전트와 공진화시킴으로써 정면으로 반박합니다. 고정 리뷰어가 과도하게 승인한다는 직접적인 근거를 포함합니다.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. 클론형 자기 수정에 다중 태스크 변이와 계보 간 교배를 추가하고, 가산 적합도 지형 하에서의 수렴 증명을 제시합니다.

</details>

---

## 하네스 진화

### 사전 탐색 및 최적화

배포 전에 탐색이나 외부 최적화 루프를 통해 하네스를 찾습니다.

1. JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness: End-to-End Optimization of Model Harnesses. [[Paper]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness: improving LLM agents by automatically synthesizing a code harness. [[Paper]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR: Automated Harness Optimization. [[Paper]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments. [[Paper]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX: Evolving Agent Harnesses Through Natural Selection. [[Paper]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces. [[Paper]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents. [[Paper]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry. [[Paper]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation. [[Paper]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. Scaling Laws for Agent Harnesses via Effective Feedback Compute. [[Paper]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification. [[Paper]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation. [[Paper]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. 고정된 4모듈 프로토콜 아래 하네스를 기계 생성 가능한 산출물로 정식화하여, 임의의 기성 에이전트 LLM을 위해 태스크 적응형 하네스를 즉석에서 합성하는 하네스 모델을 학습시킵니다. DeepSearchQA, PinchBench, OdysseyBench에서의 성능 향상과 성숙한 런타임에 필적하는 하네스를 보고합니다.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. 기존 텍스트 최적화기들이 이 설정에서 피드백을 지나치게 공격적으로 압축한다는 관찰에서 출발하여, 무엇을 저장하고 검색하며 모델에 제시할지를 결정하는 코드에 대한 외부 루프 최적화기를 제안합니다.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. 구체적인 실패 데이터(Kaggle GameArena 체스 대회에서 Gemini-2.5-Flash 패배의 78%가 불법 수에서 발생)를 동기로 하여, 도구 스키마와 태스크 명세로부터 런타임 제약 코드를 합성합니다. 제약 적용을 정적 스키마 검증에서 합성 코드 가드로 옮겼습니다.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. 코딩 에이전트 하네스를 진화시키는 폐루프(closed loop)로, 자동화를 어렵게 만드는 세 가지 장애물(편집 가능한 컴포넌트 간 이질적 행동 공간, 책임 귀속을 하기엔 지나치게 방대한 궤적, 효과를 분리하기 어려운 편집)을 지목합니다. 관측 가능성(Observability)이 그 해법으로 제시됩니다.
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. 장기 호라이즌 에이전트에서 코드 라인 수와 운영 복잡도 면에서 하네스가 지배적이므로, 하네스 설계(컨텍스트 압축, 도구 캐싱, 시맨틱 메모리, 궤적 재사용, 투기적 도구 예측)가 일급 머신러닝 문제라고 주장합니다.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. 기존 자동 하네스 진화의 두 가지 실패 모드(진화 태스크에 대한 과적합, 궤적 파생 신호에만 전적으로 의존함)를 규명하고 이를 상쇄하는 가이던스를 추가합니다.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. 베이스라인 실패 모드별로 탐색을 층화하고, 모델 가중치를 고정한 채 제안자 가시(proposer-visible), 제안자 비가시(proposer-invisible), 홀드아웃 태스크 세트를 엄격히 분리합니다. 이 계보에서 가장 엄격한 학습/홀드아웃 분리입니다.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. 단일 계보가 아닌 집단 기반 하네스 탐색으로, 보존-확장(preserve-and-extend) 계약과 재조합 아카이브를 갖춥니다. 루프 내 대리 점수와 홀드아웃 성능 간의 격차에서 명시적으로 동기를 얻었습니다.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. 매 라운드 새로 제안하는 대신, 게이트 검증을 거친 재사용 가능한 하네스 편집 뱅크를 활용한 검색-결합-검증으로 하네스 진화를 다룹니다.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. 업데이트가 반응적이지 않고 지속 가능하도록, 하네스 개선을 실패 미니배치에 대한 오프라인 학습(트레이스 진단, 구조화된 코드 패치, 검증 게이트 선택)으로 정식화합니다.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. 인스턴스 간 실패의 배치 수준 집계를 사용하여 모델 고유 결함과 하네스 수준 결함을 분리하며, 이는 모든 하네스 학습자가 직면하는 귀인 문제입니다.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. 단일 기법이라기보다 파운드리로, 새로운 모델이나 태스크마다 여전히 맞춤형 스캐폴딩이 필요하고 실행 트레이스가 개선으로 거의 정제되지 않는 상황을 겨냥해 합성+적응+진화를 결합합니다.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. 실패 모드를 하네스 적응 전략에 매핑하고 최고 정확도 대신 비용을 목표로 합니다. 하네스 선택이 모델 규모를 부분적으로 대체할 수 있음을 보여주는 가장 강력한 비용 측 근거입니다.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. 원시 테스트 타임 지출만으로는 유용한 피드백과 중복 상호작용을 구분할 수 없다고 주장하며, 측정 가능한 양으로 유효 피드백 연산량(effective feedback compute)을 제안합니다.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. 이 분야의 주요 연산 병목인 후보 하네스 편집 검증 비용을 겨냥합니다.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. 이미지 생성기를 재학습하는 대신 그 주변의 에이전트 하네스를 자동으로 최적화합니다. 프롬프팅, 다양한 초안 작성, 실패 진단, 수정, 선택을 개선하여 동결된 모델로도 다중 참조 이미지 생성을 크게 끌어올립니다.
</details>

### 테스트 타임 및 온라인 진화

1. TTHE: Test-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams. [[Paper]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness: Harnesses That Improve Themselves. [[Paper]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference. [[Paper]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. Continual Harness: Online Adaptation for Self-Improving Foundation Agents. [[Paper]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents. [[Paper]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness Continual Learning: Continual Adaptation Beyond Model Parameters. [[Paper]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness Is an Interactive-Agent Evolver. [[Paper]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations. [[Paper]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution. [[Paper]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO: Search-Space Control for Agent Harness Evolution. [[Paper]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis. [[Paper]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. 배포 전에 하네스를 최적화하고 동결하면 적응이 제한된다고 주장하며, 테스트 타임에 실행 가능한 하네스를 진화시킵니다. AOT 대 테스트 타임 구분을 가장 깔끔하게 제시한 논문 중 하나입니다.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. A-Evolve, GEPA, Meta-Harness 같은 자동 하네스 시스템이 고정 오프라인 벤치마크에서 평가되는 반면, 실제 배포는 이력이 계속 늘어나고 요구사항이 이질적인 개방형 태스크 스트림을 마주한다는 점을 지적합니다.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. 효과적인 하네스 설계는 모델 특화적이므로 수작업으로 확장되지 않는다는 점에 착안하여, 인간 엔지니어나 더 강력한 감독 에이전트 없이 약점 발굴 → 하네스 제안 → 제안 검증 루프를 반복 실행합니다.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. 거의 모든 하네스 최적화 기법이 가정하는 정답 검증 세트를 제거하고, 대신 회고적 궤적에 대한 자기 선호(self-preference)를 사용합니다. 대상 태스크의 레이블 데이터가 없는 모든 경우에 유용합니다.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. 모든 실행 경험이 단일 최적화기로 라우팅되어야 한다는 가정에 도전하며, 대신 하네스 네트워크를 협력적으로 진화시킵니다.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. 모델을 내내 동결한 채, 각 태스크 패밀리에 고정 주입 이음새(injection seam)를 통해 핫스왑되고 환경 피드백으로부터 재작성되는 전용 하네스를 부여합니다.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. 장기 부분 관측 가능성에 직면한 체화 에이전트를 위해 *단일 에피소드 내에서* 리셋 없는 온라인 하네스 적응을 수행합니다. "실행 사이가 아니라 실행 중에 적응한다"를 가장 분명하게 보여주는 논문입니다.
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. 런타임 인터페이스 적응을 모델 중심 에이전트 학습에 대한 더 저렴한 보완책으로 자리매김합니다.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. 하네스 운영을 유한 호라이즌 Harness MDP로 정식화하여, LLM은 동결된 상태로 두고 경량 컨트롤러가 구조적 실행 액션을 선택합니다. 하네스 운영에 대한 가장 명시적인 제어이론적 프레임입니다.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. 에피소드가 끝난 뒤에만이 아니라 실행 도중의 경험으로부터 개선합니다.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. 이력이 길어지면서 태스크 상태가 불분명해지고 스킬 호출이 어긋나는 문제를 동기로 하여, 특히 메모리와 컨텍스트 관리 컴포넌트를 겨냥합니다.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. 연속 학습을 가중치가 아닌 하네스에서 일어나는 것으로 재정의합니다. 전체 목록에 유용한 개념적 닻 역할을 합니다.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. 경험이 하네스로 환류되지 않아 에피소드 후 실패가 재발한다는 관찰에 대응하여, 진화를 라운드 기반이 아닌 연속적인 것으로 만듭니다.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. 해로운 하네스 편집을 되돌릴 수 있도록 복구 가능성 제약을 추가한, 동일 루프의 안전성 측면 프레이밍입니다.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. 하네스 진화를 샘플 효율적인 빠른 적응으로 연구하며, 희소한 스칼라 피드백을 다루기 위해 시연(demonstration)을 주입합니다.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. 모든 트레이스를 파일시스템에 날것으로 보관하는 기본값에 대한 반론으로, 과거 경험을 압축하고 재보정합니다.
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. 자기 진화 루프를 괴롭히는 신뢰성 없고 근거 없는 편집을 겨냥해 하네스 편집을 참조 궤적에 기반합니다.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. 제안 정책이 아니라 *탐색 공간*을 제약하여, 편집 범위와 연산 선택을 시맨틱 그래디언트 최적화보다 덜 무제한적으로 만듭니다.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. 프로덕션 도메인 버티컬 사례: 근본 원인 분석을 위한 자기 진화 하네스로, 가중치가 아니라 하네스를 진화시켜 범용 에이전트를 전문화합니다.

</details>

### 메타 하네스 및 재귀적 진화

진화 루프 자체가 최적화의 대상이 됩니다.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. 내부 하네스 진화 루프를 외부 메타 진화 루프 안에 중첩시킵니다. 재귀적 프레이밍의 가장 명쾌한 진술이자, "이것이 실제로 복리로 누적되는가?"라는 비평을 가장 직접적으로 부르는 논문입니다.
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. 하네스 엔지니어링을 여러 편집 에이전트에 걸친 스킬 혼합을 활용한 테스트 타임 스케일링 문제로 정식화합니다.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. 자동 편집의 병목으로 하네스 *가독성*을 다루며 관측 가능성 접근법을 보완합니다.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. 메타 하네스 최적화를 코딩과 QA를 넘어 장기 호라이즌 멀티모달 설계 태스크로 확장합니다.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. 배포된 에이전트 시스템은 그렇지 않으면 정적이며 반복되는 실패가 사람이 업데이트를 배포할 때까지 지속된다는 근거로 전체 에이전트 시스템을 소스 수준에서 재작성합니다.

</details>

### 복구, 진단 및 귀인

진화한 하네스는 망가집니다. 고치기 전에 무엇이 망가졌는지 알아야 합니다.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. 런타임 단계를 이를 형성한 산출물에 연결하는 하네스 인식 트레이스 표현을 구축한 뒤, 회귀 인식 검증과 함께 범위가 제한된 복구 연산자를 적용합니다. 기존 기법들이 어느 컴포넌트가 문제인지 먼저 진단하지 않고 하네스를 수정한다고 지적합니다.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. 실패 조건부·생애주기 인식 하네스 편집: 모델이 자신이 만든 실패로부터 실행 가능한 하네스를 편집하도록 학습합니다. 하네스 엔지니어를 프롬프팅이 아니라 *학습*시킨 가장 뚜렷한 사례입니다.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. 실패가 모델에 속하는지 하네스에 속하는지 판별하기 위한 귀인 분류 체계로, 전체 진화 루프가 의존하는 진단 계층입니다.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. 코딩 에이전트 품질 분산 중 얼마나 많은 부분이 모델이 아닌 하네스에 의해 주도되는지 정량화한 실증 연구입니다. 비평 섹션과 함께 읽기를 권합니다.

</details>

---

## 모델–하네스 공진화

모델을 고정하기를 거부하는 연구들입니다. 하네스는 모델이 어떤 궤적으로부터 학습하는지를 결정하기 때문에 학습 시점의 객체가 됩니다.

1. Recursive Harness Self-Improvement. [[Paper]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE: A Simple Recipe for Joint Harness-Weight Optimization. [[Paper]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX: Model-Harness Co-evolution for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails. [[Paper]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment. [[Paper]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. Harnesses for Inference-Time Alignment over Execution Trajectories. [[Paper]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding. [[Blog]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5: From Self-Scaffolding to Self-Improvement. [[Blog]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. harness-in-the-loop 학습을 도입합니다. 하네스는 미래의 파운데이션 모델을 형성하는 트레이스를 생성하는 컴포넌트이므로 즉각적인 성능뿐 아니라 트레이스 품질에 대해서도 최적화되어야 합니다.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. 어느 한쪽만 고립적으로 최적화하면 성능을 놓치게 된다고 주장하며 하네스와 모델 가중치를 공동 최적화합니다. Meta-Harness와 저자를 공유하며 그 후속 방향으로 자리매김합니다.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. 하네스와 정책을 공동으로 진화시켜 하네스 단독 및 정책 단독 베이스라인 대비 향상을 보고하며, 하네스–정책 호환성 자체가 필수적이라고 논증합니다.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. 공진화를 명시적으로 재귀적 자기 개선으로 정식화합니다.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. 하네스 공진화에서 온폴리시 교정이 약한 모델에 불균형적으로 큰 도움을 준다는 사실을 발견했으며, 하네스 축에 대한 스케일링 법칙 성격을 띤 결과입니다.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. 안전성 정렬 목표를 둔 공진화로, 공진화가 모델과 하네스 양쪽에서 새로운 위험을 노출한다는 점을 지적합니다.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. 하네스 설계를 실행 궤적 위의 추론 타임 정렬과 연결하여, 하네스를 장기 호라이즌 행동을 정렬 상태로 유지하는 메커니즘으로 다룹니다.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. 스캐폴드를 정책과 공진화하는 학습 가능한 객체로 다루는 오픈 웨이트 에이전틱 코딩 모델(9B/31B dense, 35B/397B MoE)입니다. 각 RL 스텝은 태스크와 이전에 사용된 스캐폴드를 조건으로 개선된 스캐폴드를 제안하고, 그 스캐폴드 아래에서 해답을 생성하며, 롤아웃 보상을 두 단계 모두로 역전파합니다. 비동기 파이프라인 롤아웃 위에서 staleness-weighted 토큰 수준 GRPO로 학습되며, 스캐폴드 수준 보상 해킹은 3개 계층으로 차단됩니다: 환경·도구 표면·테스트 격리를 덮는 불변의 외부 신뢰 경계, 경계 위반을 0으로 만들고 어드밴티지에서 제외하는 결정론적 모니터, 그리고 검증기 위에서 거부권을 행사하는 동결 LLM 심사자입니다. 출시 시 벤더 보고 수치: 397B가 Terminal-Bench 2.1에서 77.5, SWE-bench Verified에서 82.4.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. 학습 태스크까지 함께 생성하여 Ornith-1.0을 확장합니다. 각 사이클은 현재 프론티어를 넘어서는 태스크를 제안하고, 태스크 특화 스캐폴드를 구축하며, 해답을 롤아웃하고, 세 단계 모두를 별도 보상 하에서 GRPO로 최적화합니다. 태스크 보상은 유효성(하드 게이트 — 유효하지 않은 태스크는 0점), 프론티어 난이도(롤아웃 성공률에 대한 가우시안, 목표 0.2), 이전 태스크 버퍼 대비 참신성을 곱하며, 하네스 보상은 태스크 정렬, 보상 충실도, 해킹 저항성을 곱합니다. 벤더 보고 수치: 397B가 Terminal-Bench 2.1에서 86.1, DeepSWE에서 56.0(동일 크기 1.0 모델은 DeepSWE에서 8.0).

</details>

---
## 하네스 엔지니어링을 위한 모델 학습

### 하네스 편집 정책

모델의 행동 공간 자체가 하네스 수정입니다.

1. **Harness-R1** — Shao et al., 2026-08. [복구, 진단 및 귀인](#repair-diagnosis--attribution)에 전체 목록 수록; 자신의 실패로부터 실행 가능한 하네스를 편집하도록 학습된 모델의 가장 명확한 사례입니다.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. 두 단계로 구성됩니다: 지도 하네스 파인튜닝으로 하네스 행동 공간을 가르친 뒤, 비용 인식 GRPO가 에이전트 상태를 *언제* 읽고, 업데이트하고, 통합할지 학습합니다. 반복되는 하네스 패턴이 가중치로 다시 흡수되는 "하네스 어닐링(harness annealing)"을 기록하여 공진화 논증에 구체적인 메커니즘을 제공합니다.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. 단일 모델이 하나의 멀티턴 행동 공간 안에서 태스크를 해결하거나 하네스 컴포넌트를 편집하는 에이전트 RL입니다. 하네스 편집을 별도 파이프라인이 아닌 RL 액션으로 만들려는 가장 직접적인 시도입니다.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. 런타임 구성 변경(서브 목표, 도구함, 컨텍스트 관리 모드)을 정책 자체의 행동 공간 내 도구로 추상화하며, 거절 샘플링 SFT 후 궤적 수준 RL로 학습합니다.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. 태스크 해결과 스킬 *편집* 결정에 대해 별도의 어드밴티지 추정치를 사용하여, 에이전트가 스스로 스킬을 생성·정제·선택하도록 학습합니다.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. *학습* 스캐폴드가 정책 성공 통계로부터 온라인으로 적응하며, 미분 가능한 목적 함수 바깥에 의도적으로 유지됩니다. 배포 중이 아니라 학습 중에 스캐폴드가 진화하는 드문 사례입니다.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. 두 스캐폴드 역할(리포지토리 네이티브 테스트를 작성하는 Test 에이전트와 코드를 편집하는 Repair 에이전트)을 분리해 학습하며, 에이전트가 자신의 검증을 약화시키지 못하도록 테스트를 동결하는 fail-closed 하네스를 둡니다.

</details>

### 하네스 네이티브 RL 인프라

에이전트와 아무것도 공유하지 않는 맞춤형 환경이 아니라, 실제로 배포될 하네스 *내부*에서 학습합니다.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. "harnessed agentic RL"을 명명하고 정식화합니다: 배포 시점 하네스가 상호작용 루프를 소유하고 LLM 요청–응답 쌍만 트레이너에 도달합니다.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. RL을 위해 임의의 하네스를 임의의 환경과 결합하며, 하네스 선택이 *학습 가능성*을 크게 좌우한다는 점(일부 하네스는 다른 하네스보다 학습하기가 훨씬 어렵다는 점)을 보고합니다.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. 인프로세스 LLM 프록시와 샌드박스 오케스트레이션을 결합해 네이티브 코딩 하네스 내부에서 직접 학습합니다.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. 프로덕션 하네스가 폐쇄형이라는 현실을 우회하기 위해, 접두사 트리 궤적 재구성을 활용해 수정 불가능한 하네스 위에서 블랙박스 RL을 수행합니다.

</details>

### 하네스–가중치 공동 최적화

어느 한쪽도 고정하기를 거부합니다.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. [모델–하네스 공진화](#modelharness-co-evolution)에 전체 목록 수록.
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. 두 사일로를 명시적으로 연결합니다: 피드백 에이전트가 스캐폴드를 재작성*하고* 가중치를 업데이트할 RL 기법을 선택하며, 결합된 루프가 스캐폴드 단독 방식을 능가합니다. 결합된 공진화적 굿하트(Goodharting) 위험을 경고합니다.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. 외부 교사 없이 대상 모델이 모든 역할을 맡아 단일 루프에서 세 가지 타입의 연산자(데이터, 하네스, 모델)를 스케줄링합니다.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. 4모듈 시스템에서 플래너만 학습시키며 단일 궤적 수준 결과를 모든 턴에 브로드캐스트합니다. 주목할 만한 부정적 결과: 인더플로우 RL이 개선한 지점에서 오프라인 SFT는 붕괴했습니다.

</details>

### 학습된 오케스트레이션 및 토폴로지

오케스트레이터 자체가 독립적인 컴포넌트로 최적화됩니다.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. RL로 최적화된 오케스트레이터가 고정 스캐폴드를 실행하는 대신 태스크에 적응한 계층형 DAG 토폴로지를 생성합니다.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. 각 실행기의 역량과 비용 프로필을 인식하며 성공률*과* 비용을 공동 최적화하는 RL 학습 오케스트레이터입니다.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. 메타 에이전트 모드가 도구 코드, 프롬프트, 설정을 자동 생성하며, 하이브리드 루프가 비모수적 경험과 RL 모듈을 결합합니다.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. 서로 다른 제공자의 LLM 팀 위에서 에이전트 스캐폴드를 동적으로 고안하는 오케스트레이터 모델들입니다.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. 진화 에이전트와 긴 진화 궤적을 스텝 중심 지도 신호로 변환하는 사후 학습을 결합합니다(단순히 탐색을 실행하는 것이 아니라 *탐색 과정* 자체를 학습). 하네스 진화로 이식 가능한 레시피입니다.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. 이중 레벨 구조: 내부 루프가 낮은 충실도로 가중치를 학습하는 동안 외부 LLM 설계 에이전트가 실행 가능한 아키텍처 프로그램을 변이시킵니다.

</details>

### 자동화된 에이전트 설계 및 스캐폴드 재작성

하네스 진화가 성장해 나온 계보입니다.

1. TodoEvolve: Learning to Architect Agent Planning Systems. [[Paper]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly? [[Paper]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX: Meta-Evolution for Automated Discovery. [[Paper]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution. [[Paper]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. Automated Design of Agentic Systems. [[Paper]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow: Automating Agentic Workflow Generation. [[Paper]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare: Automatic LLM Agent Search in Modular Design Space. [[Paper]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms. [[Paper]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. Multi-agent Architecture Search via Agentic Supernet. [[Paper]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement. [[Paper]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search. [[Paper]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX: An Automated Framework for Evolving Agentic Workflows. [[Paper]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad: Automatic "Differentiation" via Text. [[Paper]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines. [[Paper]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. 고정된 수작업 구조에 의존하지 않고 계획 구조를 합성·수정하는 메타 계획 패러다임입니다.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. 최소한의 bash 전용 스캐폴드에서 시작해 런타임에 자신의 스캐폴드 구현을 재작성합니다.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. 자체 진화 과정을 최적화하여 후보 해*와* 이를 생성하는 탐색 전략을 공동 진화시킵니다.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. 각 분기가 태스크 스킬과 메타 스킬을 함께 지니며, 하나의 동결된 백본 위에서 태스크 스킬은 빠르게, 메타 스킬은 느리게 진화합니다.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. 생태학적 효용 모델 아래 스킬*과* 도구를 공동 수정함으로써 고정 도구 계층 가정을 깹니다.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. 출발점: 새로운 에이전트 시스템을 코드로 프로그래밍하고 반복 개선하는 메타 에이전트입니다. 하네스 진화는 이 아이디어를 런타임 스캐폴드에 특화한 것입니다.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. 코드로 표현된 에이전트 워크플로우 위에서 몬테카를로 트리 탐색으로 워크플로우 공간을 탐색합니다.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. 모듈형 에이전트 설계 공간을 정의하고 탐색하여, 수작업 일회성 에이전트를 명시적으로 넘어섭니다.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. 에이전트 집단에 대한 진화 탐색을 통해 단일 에이전트를 멀티 에이전트 시스템으로 확장합니다.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. 획일적인 멀티 에이전트 파이프라인을 쿼리별로 샘플링되는 아키텍처 분포로 대체합니다.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. 사후 고려가 아니라 안전성을 명시적 목적으로 삼은 멀티 에이전트 스캐폴드상의 품질-다양성 진화입니다.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. 에이전트 아키텍처 탐색의 평가 비용을 줄이기 위한 가치 유도 계층적 선택입니다.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. 멀티 에이전트 워크플로우 진화를 위한 엔드투엔드 프레임워크입니다.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. 복합 시스템을 통해 자연어 그래디언트를 역전파하며, 대부분의 하네스 최적화기가 실행 피드백을 편집으로 바꾸는 데 사용하는 메커니즘입니다.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. LM 파이프라인을 선언적 모듈에서 컴파일되는 프로그램으로 재구성합니다. "스캐폴드가 곧 산출물이다"라는 개념이 가장 먼저 널리 채택된 형태입니다.

</details>

---

## 하네스 프리미티브

진화 기법들이 편집하는 컴포넌트들입니다.

### 에이전트 루프 및 제어

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. 원시 모델 역량이 아니라 에이전트–컴퓨터 인터페이스가 소프트웨어 공학 성능을 지배함을 보여준 정전적 실증입니다.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. 프로덕션 에이전트의 아키텍처를 리버스 엔지니어링해 독립 오픈소스 시스템과 비교하며, 외부에서는 보통 보이지 않는 설계 결정을 기록합니다.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. 터미널 네이티브 하네스 설계에 대한 실무자 기록: 즉시 구축(eager-construction) 스캐폴딩, 복합 멀티모델 라우팅, 런타임 대신 도구 스키마를 통해 제약을 강제하는 스키마 필터링 계획 서브에이전트.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. 에이전트 신뢰성 부족의 지배적 원인이 런타임 기판의 부재라고 주장하며 그 규격을 제시합니다.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. 주로 실증적인 이 연구 계보에서 드물게 하네스를 프롬프트, 도구, 메모리, 오케스트레이션 로직으로 형식화한 논문입니다.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. 2–3B 모델에서 하네스 엔지니어링 수준이 운영 안정성에 미치는 영향을 실험합니다. 역량 스케일링 중심 설명에 대한 유용한 균형추입니다.
- **Recursive Language Models** — Zhang et al., 2025-12. 모델이 임의로 긴 프롬프트를 재귀적으로 분해하고 위임하여 처리하게 함으로써, 분해 정책 자체를 하네스로 만듭니다.

</details>

### 컨텍스트 전달 및 압축

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. 웹 에이전트의 핵심 갈등(유한한 컨텍스트 아래에서의 무한 탐색)을 짚고, 재시작된 컨텍스트로의 주기적 요약을 해법으로 제시합니다.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. 추가 전용 ReAct 로그 대신 컨텍스트 관리를 명시적 에이전트 행동으로 만들어 에이전트가 무엇을 접을지 결정하게 합니다.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. 작업 기억이 커질수록 어텐션이 희석된다는 문제의식에서 출발해, 하네스 강제 정책에서 모델 제어 행동으로 동일한 전환을 수행합니다.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. 전체 이력 프롬프팅을 하위 목표 범위의 작업 기억으로 대체한, 압축 문제의 초기이면서 널리 인용되는 정식화입니다.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. 압축이 조용히 탈락시키는 사용자 지시 부류(지나가듯 언급되어 다시 나타나지 않는 제약)를 규명합니다. 압축이 에이전트가 탐지할 수 없는 방식으로 손실을 유발한다는 가장 명확한 서술입니다.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. 안전성 측면에서의 동일한 실패 모드: 압축이 관측 가능한 신호 없이 거버넌스 제약을 지워버립니다. 압축하는 하네스를 진화시키는 누구든 두 논문을 함께 읽어야 합니다.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. 요약된 손실 뷰 대신 컨텍스트 윈도우를 프로그래밍 가능한 환경으로 에이전트에게 제공하여 압축을 대체해야 한다고 주장합니다.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. 압축을 고정된 전처리 단계로 다루지 않고 압축 *하에서* 학습시켜, 정책이 실제로 마주할 정보 손실 속에서 작동하도록 만듭니다.

</details>

### 메모리 및 상태

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. 프로덕션 지향 장기 메모리 계층이자 하네스 연구에서 메모리 베이스라인으로 가장 자주 쓰이는 시스템입니다.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. 수작업 설계 대신 메모리 시스템 자체를 진화시킵니다. 하네스 진화의 메모리 대응물이며, 다른 컴포넌트에 대해 동일한 논증을 구성하는 템플릿이 됩니다.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. 컨텍스트, 도구, 오케스트레이션, 메모리, 출력 처리를 아우르며 경험으로부터 학습하는 계층으로 하네스를 다룹니다.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. 메모리를 자기 조직화 구조를 갖춘 운영체제로 다루며, 단일 컨텍스트 윈도우 내부가 아닌 장기 상호작용 전반의 일관성을 겨냥합니다.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. 실행 메모리를 작업 컨텍스트로부터 분리하여, 제한된 작업 기억을 압박하는 추론 궤적과 일시적 도구 산출물의 누적을 해결합니다.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. 정적으로 사전 구축된 메모리는 심각한 정보 손실을 겪는다고 주장하며, 메모리 구축 자체를 에이전트 연구 과정으로 만듭니다.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. 에이전트 메모리 서베이이자 일화적/의미적/절차적 메모리 구분의 표준 인용 문헌입니다.

</details>

### 도구 인터페이스

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. 하네스의 도구 인터페이스 절반을 루프의 부산물이 아니라 독립적인 설계 표면으로 다룹니다.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. 대규모 실제 API 컬렉션으로 도구 사용 학습을 확장했으며, 이것이 "수천 개의 도구"가 도구 선택 하네스의 설계 제약이 된 이유입니다.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. 지도 파인튜닝이 실패하는 낯설고 복잡한 도구 사용 환경으로 강화학습이 일반화됨을 보입니다.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. 도구 통합 추론에서 도구 호출 경제성을 겨냥하며, 하네스 비용에 대한 직접적인 레버입니다. *(시드 참고문헌에는 "OTC: Optimal Tool Calls"로 수록되어 있으며, arXiv 레코드는 위 제목을 사용합니다.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. 선택을 다루기 쉽게 유지하면서 도구 세트를 확장하여, 하네스가 많은 도구를 노출할 때 반복되는 병목을 해결합니다.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. 스킬을 프롬프트 조각이 아니라 고유한 아키텍처와 위협 모델을 가진 배포 가능한 산출물 클래스로 다룹니다.

</details>

### 스킬(Skills)

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. 발견되고 재사용 가능한 스킬을 통한 자기 개선으로, 이후의 하네스 진화 연구가 이를 명시적 편집 행동으로 끌어올렸습니다.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. 스킬 계보의 체계화(SoK)로, 하네스 컴포넌트로서의 스킬에 대한 최적의 입문서입니다.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. 스킬이 증식한 이후에 벌어지는 문제, 즉 소수가 아니라 생태계 규모의 스킬을 어떻게 조직·라우팅·벤치마킹할지를 다룹니다.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. 유발 입력이 사라진 뒤 안전하지 않은 성공이 재사용 가능한 정책으로 굳어지는 자기 개선 루프의 안전성 저하를 기록합니다. 스킬 진화를 배포하는 누구나 가장 먼저 읽어야 할 실패 모드입니다.

</details>

### 오케스트레이션 및 서브 에이전트

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. 위임 명단을 미리 고정하지 않고 서브 에이전트 생성을 자동화합니다.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. 깊은 단계에서의 순차적 오케스트레이션 취약성을 프레임워크 설계 탓으로 돌리고 재귀적 분해로 대체합니다.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. 병렬 롤아웃을 어떻게 집계할지 연구하며, 집계 정책 자체를 하네스의 일부로 다룹니다.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. 순차적 도구 호출을 DAG 스케줄링 기반 병렬 실행으로 대체한, 프롬프팅이 아닌 루프의 구조적 변경입니다.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. 단계 간 외부 메모리 저장소를 두어 계획과 실행을 분리합니다.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. 하네스를 플래너와 실행기로 분할하여 계층별로 서로 다른 모델 크기, 도구 접근 권한, 추론 예산을 독립적으로 특화할 수 있게 합니다.

</details>

---

## 아키텍처 및 실증 연구

하네스가 실제로 무엇을 담고 있으며, 하네스 간에 무엇이 다른가.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. 70개의 공개 에이전트 시스템을 다섯 가지 반복 차원(서브에이전트 아키텍처, 컨텍스트 관리, 도구 시스템, 안전 메커니즘, 오케스트레이션)에 걸쳐 소스 기반으로 분석하고 다섯 가지 아키텍처 패턴을 종합합니다. 하네스 설계를 비교하기 위한 최선의 참조 클래스입니다.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. 현재 에이전트 연구에 표준화와 엄밀성이 부족하다고 주장하며 통제된 비교 아래 핵심 컴포넌트를 재구축합니다. 지나치게 좋아 보이는 하네스 어블레이션과 함께 읽어야 합니다.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. 세 컴포넌트를 효율성 관점에서 조망하며, 이는 하네스 진화가 정확도를 건드리지 않고도 가장 자주 개선하는 축입니다.

</details>

---
## 벤치마크 및 평가

### 변수로서의 하네스

모델을 고정하고 하네스를 변화시키는 벤치마크들입니다.

1. Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows. [[Paper]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation. [[Paper]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation. [[Paper]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. Same Model, Different Harness: Different Coding-Agent Results. [[Paper]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean. [[Paper]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. Agent psychometrics: Task-level performance prediction in agentic coding benchmarks. [[Paper]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints. [[Paper]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. Failure as a Process: An Anatomy of CLI Coding Agent Trajectories. [[Paper]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds. [[Paper]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. 각 하네스 고유의 실행 동작을 유지한 채 공유 환경과 예산 하에서 대표 하네스 구성 × 다수 모델 백엔드에 걸쳐 실행되는 106개의 샌드박스형 오라클 검증 가능 태스크로 이루어진 진단 벤치마크입니다. 5,194개 궤적에 걸쳐 모델–하네스 조합에 따라 완료율, 프로세스 품질, 효율성, 실패 양상에 상당한 변동이 있음을 발견하고, 에이전트 역량은 베이스 모델 단독이 아니라 구성 수준에서 보고되어야 한다고 주장합니다. 또한 그럴듯한 추론이 도구 피드백이나 검증 가능한 출력 계약과 분리되는 *실행 정렬 실패(execution-alignment failures)*를 명명합니다.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. 수백 대의 VM에서 병렬 실행을 오케스트레이션하는 표준화 평가 하네스로, 9개 모델 × 9개 벤치마크에 걸친 21,730회 롤아웃(약 $40,000)으로 검증되었으며 2.5B 토큰의 로그를 공개했습니다. 모델, 스캐폴드, 벤치마크를 함께 아우르는 3차원 분석은 스캐폴드 통제 비교의 레퍼런스 구현입니다. 주목할 만한 부정적 발견: 더 높은 추론 노력(reasoning effort)이 대다수 실행에서 정확도를 떨어뜨렸습니다.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Terminal-Bench Pro 서브셋에서 2개 모델 × 3개 오픈 하네스를 비교하여, 해결된 태스크당 토큰 수의 큰 편차와 모델 속성이 아닌 스캐폴드 속성인 재현 가능한 실패 지문을 발견합니다.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. 단일 변수 하네스 어블레이션: 처치군은 컨텍스트가 차오름에 따라 오래된 도구 결과를 기계적으로 축약하고 정체된 작업에 대응합니다. 좁은 윈도우(169개 SWE-bench Verified 태스크, 20,480 토큰 컨텍스트)에서 태스크당 평균 fail-to-pass 비율이 28%에서 49%로, 완전 해결 수가 43에서 72로 상승하며, 동결된 처치는 재튜닝 없이 추가 3개 모델로 전이됩니다. 넓은 윈도우 비교에서는 두 군이 비슷하게 나타나 실재하지만 조건부인 효과의 깔끔한 사례를 보여줍니다. 모델과 하네스를 함께 테스트된 솔버로 다뤄야 한다고 결론짓습니다.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. 스캐폴드 평균 점수가 이중으로 교란되어 있다고 주장하며, 평균을 넘어선 신뢰도 보고와 함께 탈스캐폴드(de-scaffolded) 채점을 제안합니다.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. 에이전트 역량을 가산적 모델 성분과 스캐폴드 성분으로 분해하여 미지의 모델–스캐폴드 쌍에 대한 예측을 가능하게 하는 문항반응이론 확장입니다.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. 비용 및 API 호출 정규화 비교를 통해 강한 모델에 맞춘 스캐폴드가 약한 모델에서는 자원을 낭비함을 보입니다.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Terminal-Bench에서 7개 모델 × 3개 스캐폴드의 주석 달린 1,794개 궤적을 바탕으로 한 스캐폴드 의존적 실패 분류 체계입니다.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. API 트래픽을 가로채 임의의 CLI 스캐폴드를 임의의 백엔드와 짝짓고 스캐폴드 과적합을 직접 정량화합니다.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. 고정 모델 하에서 도구 에이전트용 하네스 수준 조절 노브의 측정 및 최적화입니다.

</details>

### 하네스 엔지니어링 역량

하네스 엔지니어로서의 *모델*을 측정하는 벤치마크: 모델이 하네스를 생성하고 진화시킬 수 있는지, 그리고 얼마나 잘하는지를 평가합니다. 이를 통해 하네스 엔지니어링이 장인적 영역이 아닌 채점 가능한 역량이 됩니다.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. 평가 단위를 태스크 출력에서 *실행 가능한 인프라*로 옮겨 두 단계로 구성합니다: 최소 시드와 소수 사례로부터 완전한 실행 시스템을 구축하는 Creation과, 다운스트림 실행 피드백을 사용해 자신의 하네스를 반복 개정하는 Evolution입니다. 6개 생성 LLM, 4개 도메인, 총 2,207개 인스턴스의 5개 다운스트림 벤치마크에 걸쳐 역량(홀드아웃 태스크 성공률)과 효율성(실행 토큰 비용)으로 채점합니다. 생성된 하네스는 코드와 검색·연구에서는 성숙한 인간 설계 레퍼런스에 크게 뒤처지는 반면 작문과 ML 실험에서는 대등하거나 능가하며, 진화 이득은 불안정하고 홀드아웃 태스크로 부분적으로만 전이되며 하네스를 실행하는 모델에 크게 의존합니다.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. 최적화기 모델이 시드 하네스, 등급별 피드백, 고정된 타깃 평가 예산을 받아 편집하고 최종 후보를 지명하는, 비용이 크고 확률적인 평가 하에서의 하네스 최적화 태스크 최초의 공통 프로토콜입니다.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. Search, Office, General 도메인에서 하네스 유도 태스크 구성을 사용하여 하네스 이득을 베이스 모델 강도로부터 분리하고 태스크 특화 과적합을 방지하는 *내재적* 하네스 진화 역량 최초의 벤치마크입니다.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. 비정상성(non-stationarity)을 태스크 스트림이 아니라 *하네스*에 두는, 에이전트용 표준 연속 학습 벤치마크의 역발상입니다. 도구·스킬·에이전트에 걸쳐 확장되는 17개 다단계 하네스 스트림(802개 태스크, 520개 도구, 42개 스킬, 62개 에이전트)으로 구축되었으며 배포 설정과 자기 진화 적응 설정을 분리합니다. 세 가지 지속적 격차를 보고합니다: 하네스 확장만으로도 이전에 해결한 태스크가 저하되며(*하네스 유발 망각*), 적응 이득은 단계와 역량 축에 걸쳐 일관되지 않고, 유지와 적응이 서로 상충합니다.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. 모델을 에이전트 루프의 런타임 컨트롤러로 다루고 그 역할에서 벤치마킹합니다.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. 지속적 개발을 수행하는 코딩 에이전트를 위해 하네스 엔지니어링 상위의 평가 단위로 "루프 엔지니어링"을 제안합니다.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. 대부분의 하네스 진화 논문에 빠져 있는 검증, 분포 내(ID), 분포 외(OOD) 전이를 분리하는 평가 프로토콜입니다.

</details>

### 에이전트 태스크 벤치마크

하네스 논문들이 결과를 보고하는 기반 벤치마크입니다.

1. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. [[Paper]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations. [[Paper]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios. [[Paper]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. [[Paper]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent. [[Paper]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows. [[Paper]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation. [[Paper]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints. [[Paper]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker: Benchmarking LLMs in Web Traversal. [[Paper]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR. [[Paper]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft: Automated Generation of Agentic Tasks. [[Paper]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. 터미널 태스크로, 고정 백본 아래에서의 하네스 연구에서 가장 흔한 비교 기준점입니다.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. 벤치마크 포화가 아니라 생산성 추적을 위해 구축된 직무 정렬 평가입니다.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. 장기 호라이즌 일상 시나리오를 위한 태스크 수준 지시 이행 벤치마크입니다.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 단일 정답 검색이 아니라 포괄성을 겨냥한 17개 분야 900개 프롬프트의 다단계 정보 탐색 벤치마크입니다.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. 검색 코퍼스를 통제함으로써 브라우징 평가의 투명성과 공정성 문제를 해결합니다.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. 여러 애플리케이션에 걸친 장기 오피스 워크플로우입니다.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. OdysseyBench가 확장한 초기 다중 애플리케이션 오피스 벤치마크입니다.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. 단계별 정확성이 아니라 하네스 품질이 드러나는 전역 제약 최적화(시간 및 예산)를 테스트합니다.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. 검색 폭이 아니라 탐색 깊이를 측정하여 얕은 RAG가 도달할 수 없는 영역을 분리합니다.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. 최종 답만 아니라 탐색 과정을 검증 가능 보상 RL로 감독하는 과학 문헌 탐색입니다.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. 부족한 다단계 도구 사용 데이터를 해결하기 위한 에이전트 평가용 자동 태스크 생성입니다.

</details>

---

## 근거 및 비평

하네스 진화가 실제로 작동하는지 검증하는 논문들입니다.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. [스킬(Skills)](#skills)에 전체 목록 수록; 모든 자기 개선 루프의 안전성 측 실패 모드입니다.


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **핵심적인 회의론적 반론.** 두 가지 논지를 제시합니다: 하네스 진화 자체가 반복적 탐색이므로 맞춘 피드백과 추론 예산 하에서 단순한 태스크 수준 탐색 베이스라인과 비교해야 한다는 점, 그리고 탐색과 최종 평가가 같은 벤치마크를 공유하기 때문에 보고된 이득이 해당 태스크 세트에 과적합될 위험이 있다는 점입니다. Terminal-Bench 2.1에서 GPT-5.4와 Claude Opus 4.6을 사용해 테스트 타임 스케일링 및 발견 베이스라인과 비교한 결과, 하네스 진화가 이들을 일관되게 능가하지 못하며 홀드아웃 태스크로의 일반화도 제한적이었습니다. 이 섹션에서 가장 중요한 단일 논문입니다.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. 하네스 *업데이트* 역량과 하네스 *이득* 역량을 분리하고 둘이 실증적으로 비결합되어 있음을 보이며, 이득 게이트 없이는 많은 자동 업데이트가 조용히 성능을 저하시킨다는 점을 발견합니다. AHE와 Adaptive-Auto-Harness의 결과를 직접적으로 제약합니다.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. 이득이 국소적이며 단계 간에 평가 예산을 나누는 것이 함정이라고 주장하는, 표준 루프에 대한 예산 배분 비평입니다.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. 보고된 이득의 대부분은 고정 벤치마크에 맞춘 일회성(one-shot) 최적화입니다. 연속 라운드가 실제로 복리로 누적되는지 테스트하여 재귀적 진화의 전제에 도전합니다.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. 하네스 자기 진화가 언제 실현 가능하고 어디서 증명 가능하게 붕괴하는지에 대한 형식적 이론 분석입니다.

</details>

---

## 환경 및 환경 진화

환경은 하네스와 공진화하며, 그렇지 않으면 하네스가 맞서 개선할 대상이 없어집니다.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. 정적인 수작업 환경은 에이전트의 약점에 눈이 멀고 금방 시시해지므로, 대신 환경을 적응적으로 만듭니다.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. 처음부터 합성한 환경이 프론티어 모델이 발전함에 따라 쓸모없어진다는 근거로, 에이전트와 함께 환경을 공진화시킵니다.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. 동일한 데이터 부족 문제의 환경 측 해법인 도구 상호작용 샌드박스의 프로그래밍적 합성입니다.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. 로컬 파일, 도구, 영구 워크스페이스 상태 위의 다단계 워크플로우를 위한 프레임워크로, 검증 가능한 학습 데이터 합성과 진단 평가를 갖추고 있습니다.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. 하네스 아이디어를 로보틱스로 확장: VLA가 학습하지 않은 배포 섭동을 겨냥해 동결된 비전-언어-행동 모델 주위에 메모리 유도 에이전트 계층을 둡니다.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. 체화 시스템에서는 로봇 미들웨어가 *곧* 하네스 계층이라고 주장합니다. 도구 루프 기반 하네스 정의에 대한 유용한 반례입니다.

</details>

---

## 실제 하네스 및 인프라

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. 사실상의 오픈 베이스라인 하네스(샌드박스 실행, 생명주기 제어, 멀티 LLM 라우팅)이자 하네스 통제 평가에서 가장 흔히 교체되는 스캐폴드입니다.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. 임의의 실제 하네스 위에서 직접 수행하는 RL 학습; 배포된 하네스 시스템과 사후 학습 사이의 다리입니다.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. 2,853개 리포지토리에 걸쳐 Claude Code, Copilot, Cursor CLI, Gemini CLI, Codex CLI의 여덟 가지 설정 메커니즘(컨텍스트 파일, 스킬, 서브에이전트, 명령어, 규칙, 설정, 훅, MCP)을 기록합니다. *실무자들이 실제로 사용하는 편집 가능 표면*에 대한 가장 좋은 지도입니다.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. 8개 코딩 에이전트 레이아웃에서 하네스 컴포넌트를 탐지·분류하고 결함을 찾아내는 정적 분석입니다. 위 항목의 보안 측 대응 연구입니다.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. 프로덕션 코딩 에이전트의 격리, 접근 제어, TOCTOU 취약점에 관한 39편의 논문을 체계화한 연구입니다.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. 제어 루프 자체를 정식화하여 실행 패턴을 통합 스케줄러 모델로 매핑함으로써 제어 가능성/표현력 트레이드오프를 명시적으로 드러냅니다.

</details>

---

## 서베이

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. 에이전트 메모리 서베이. [메모리 및 상태](#memory--state)에 전체 목록 수록.
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. 네 가지 패러다임(프롬프트 엔지니어링 → 워크플로우와 컨텍스트 엔지니어링 → 하네스 엔지니어링 → 공진화를 동반한 에이전트 네이티브 학습)을 추적하고 런타임을 관측, 컨텍스트, 제어, 행동, 상태, 검증의 여섯 가지 책무로 분해합니다.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. 에이전트를 파운데이션 모델 + 스캐폴드(프롬프트, 메모리, 도구, 제어 로직)로 프레이밍하고, 자기 개선을 파라미터 또는 스캐폴드상의 자기 유도 업데이트 연산자로 정식화합니다. 이 목록에 대한 기존의 가장 깔끔한 분류 체계이자 자연스러운 동반서입니다.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. 대부분의 하네스 비교가 이루어지는 환경인 CLI 하네스 설정과 벤치마크에 대한 서베이입니다.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. 폭넓은 방법론 서베이로, 에이전트 아키텍처 전반에 관한 유용한 표준 참고문헌입니다.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. 하네스 최적화기가 가장 자주 편집하는 컴포넌트를 다루는 계획(Planning) 특화 서베이입니다.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. 하네스 인프라에 적합한 관점인 고전 소프트웨어 디자인 패턴을 통해 에이전트–도구 통신을 해석합니다.

</details>

---
## 입장 논문 및 기술 블로그

### 기틀이 된 텍스트

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. 용어가 처음 등장한 글입니다. 5단계 "Engineer the Harness"에서는 이 실무를 "에이전트가 실수할 때마다 암묵적 프롬프트나 프로그래밍적 도구로 해결책을 만들어 다시는 같은 실수를 하지 않도록 하는 것"으로 정의합니다. 연구 계보보다 몇 달 앞선, *실천*으로서의 하네스 진화의 기틀이 된 글입니다.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. 2026년 담론을 촉발한 글로, 수작업 코드가 전혀 없는 대규모 코드베이스를 구축한 팀과 이를 가능하게 한 하네스 실무를 다룹니다: 기록 시스템(system of record)으로서의 저장소, 매뉴얼이 아닌 인덱스 역할의 약 100줄짜리 `AGENTS.md`, 커스텀 린트와 구조 테스트로 기계적으로 강제되는 아키텍처, 에이전트가 읽을 수 있는 관측 가능성, 문서 드리프트를 처리하는 백그라운드 에이전트.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. OpenAI 글이 나온 지 며칠 만에 발표된 초기 제3자 독해입니다. 해당 글에 "harness"라는 단어가 단 한 번 등장함을 짚고, 실무를 컨텍스트 엔지니어링·아키텍처 제약·정리 에이전트로 분류한 뒤 기능 검증이 빠져 있음을 비판합니다.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. 하네스를 코드베이스의 사이버네틱 제어기(governor)로 프레이밍합니다: *가이드*(피드포워드) 대 *센서*(피드백), 각각 *계산적(computational)* 또는 *추론적(inferential)*으로 나뉘며 유지보수성, 아키텍처 적합성, 동작에 걸쳐 배치됩니다. 기술 선택 기준으로 "harnessability"를, 서비스 템플릿의 후계자로 "하네스 템플릿"을 도입합니다.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. 이 입장을 가장 잘 종합한 서술: "Agent = Model + Harness. 모델이 아니라면 당신이 바로 하네스다." **래칫(ratchet)**(좋은 `AGENTS.md`의 모든 줄은 실제로 잘못되었던 구체적 사안으로 거슬러 올라갈 수 있어야 함)을 도입하고, 모델이 개선되더라도 하네스는 축소되기보다 *재배치(relocate)*된다고 주장합니다. 벤치마크 수치는 2차 인용이므로 수치를 근거가 아닌 포인터로 다뤄야 합니다.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. 하네스 엔지니어링을 재귀적 자기 개선 전통(Good 1965, Yudkowsky 2008)과 연결하며, 현재 자기 개선이 실제로 다룰 수 있는 계층이 하네스라고 논증합니다. 공간을 설계 패턴(워크플로우 자동화, 영구 메모리로서의 파일시스템, 서브 에이전트 및 백그라운드 작업), 하네스 계층 대 핵심 지능 문제, 네 가지 최적화 경로(컨텍스트 엔지니어링, 워크플로우 설계, 자기 개선 하네스, 진화 탐색)로 정리하고 모델 가중치와의 공동 최적화로 마무리합니다. 벤치마크 부록 자체가 유용한 인덱스입니다.

</details>

### 실전에서의 하네스 진화

1. Improving Deep Agents with harness engineering. [[Blog]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. Harness design for long-running application development. [[Blog]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. The Anatomy of an Agent Harness. [[Blog]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. We removed 80% of our agent's tools. [[Blog]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. Context Engineering for AI Agents: Lessons from Building Manus. [[Blog]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. Ralph Wiggum as a "software engineer". [[Blog]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. Vibe engineering. [[Blog]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. How StrongDM's AI team build serious software without even looking at the code. [[Blog]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. Multi-Agents: What's Actually Working. [[Blog]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. 공개된 가장 강력한 하네스 단독 결과: 모델을 `gpt-5.2-codex`로 고정하고 프롬프트, 도구, 미들웨어만 변경하여 Terminal Bench 2.0이 52.8% → 63.6% → 66.5%로 상승했습니다. 명시된 개입에는 종료 전 검증을 강제하는 완료 전 체크리스트, 루프 탐지 미들웨어, 컨텍스트 주입, 계획과 검증에 노력을 집중시키는 "추론 샌드위치(reasoning sandwich)"가 포함됩니다. 또한 실행 트레이스를 마이닝해 하네스 편집을 제안하는 트레이스 분석기 스킬(프로덕션에서의 하네스 자기 개선)을 설명합니다.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. 스프린트 계약과 브라우저 기반 사용자 수준 평가를 갖춘 플래너/생성기/평가기 하네스입니다. 하네스가 적용된 버전만 플레이 가능한 결과를 낸 레트로 게임 메이커와 브라우저 DAW에서의 $124.70 항목별 실행 사례를 보고합니다. 핵심 논지는 이 목록의 토대이기도 합니다: 하네스 컴포넌트는 만료되는 모델 한계에 대한 가정을 인코딩하므로, 모델이 발전함에 따라 흥미로운 하네스의 공간은 축소되기보다 재배치됩니다.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. 분류학 글: 파일시스템, 범용 도구로서의 bash, 샌드박스, 컨텍스트 부패(context-rot) 완화책, Ralph 루프, 서브 에이전트 등 각 하네스 컴포넌트를 특정 모델 한계에서 도출합니다. "if you're not the model, you're the harness"라는 표현과 모델이 특정 하네스에 결합되어 사후 학습된다는 관찰의 출처입니다.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. 맞춤형 text-to-SQL 도구들을 시맨틱 레이어 위의 bash + 파일시스템 접근으로 대체하여 도구 두 개만 남겼습니다. "하네스 단순화가 하네스 정교화를 이긴다"의 대표적 데이터포인트입니다. 널리 인용되는 수치는 2차 요약본마다 다르므로 방향성 지표로 참고해야 합니다.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. 반복해서 재구축된 프로덕션 하네스에 대한 1차 기록으로, 저자는 이 과정을 "Stochastic Graduate Descent"라 부릅니다. KV-캐시 적중률이 가장 중요한 프로덕션 지표라고 주장하며, 도구를 제거하기보다 마스킹하고, 파일시스템을 컨텍스트로 쓰며, 실패한 행동을 컨텍스트에 남길 것을 권합니다.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. "Ralph 루프"의 기원: 매 반복마다 새 컨텍스트 윈도우에서 에이전트를 실행하고 모든 상태를 파일과 git으로 밀어 넣습니다. 결정론이 배압(backpressure)으로 작동하는 컴파일러, 테스트, 린터에서 나온다고 프레이밍합니다. 후속 하네스 연구에서 가장 많이 인용되는 프리미티브입니다.
- **Vibe engineering** — Simon Willison, 2025-10. "harness" 라벨보다 앞서 실무자 관점에서 같은 주장을 펼칩니다: LLM이 보상하는 실무 관행(테스트 우선, 계획, 문서화, 버전 관리, CI, 리뷰 문화)이 바로 하네스가 제도화하는 것입니다.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. 인간이 코드를 전혀 읽거나 리뷰하지 않는 하네스를 기록합니다: 검증이 "테스트 통과"에서 확률적 시나리오로 이동하며, 복제된 API 디지털 트윈을 테스트 기판으로 삼습니다. 달러 단위의 하네스 지표와 경제성에 대한 Willison 자신의 회의론으로 주목받습니다.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. 멀티 에이전트 흐름에 대한 균형추: 에이전트 수가 아니라 컨텍스트 엔지니어링이 신뢰성을 좌우한다고 주장하며, 전체 트레이스 공유와 행동을 암묵적 결정의 전달자로 취급하는 두 원칙을 제시합니다. 컨텍스트 부패로 인해 깨끗한 컨텍스트의 리뷰 에이전트가 원래 코더보다 리뷰에서 더 나은 성능을 냈음을 보고합니다.

</details>

### 컨텍스트 및 도구 엔지니어링

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. 기틀이 된 신중론: 가장 성공적인 배포 사례들은 프레임워크가 아니라 단순하고 조합 가능한 패턴을 사용했으며, 복잡성은 입증 가능하게 도움이 될 때만 추가해야 한다고 강조합니다.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. "context rot"과 "attention budget" 어휘의 출처이며, 이후 하네스 연구가 컴포넌트로 다루는 세 가지 장기 기법(압축, 구조화된 메모 작성, 서브 에이전트 아키텍처)을 제시합니다.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. 도구 인터페이스를 하네스의 가장 레버리지가 큰 표면으로 다루고, 에이전트가 홀드아웃 세트에 맞춰 스스로의 도구 설명을 최적화하게 함으로써 루프를 닫는 초기 하네스 진화 루프입니다.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. MCP 서버를 컨텍스트를 소모하는 도구 정의 대신 에이전트가 코드에서 호출하는 디스크상의 파일로 제시합니다. 큰 중간 결과를 다루는 워크플로우에서 토큰 사용량이 약 150,000에서 2,000으로 감소했음을 보고합니다.
- **How we built our multi-agent research system** — Anthropic, 2025-06. 격리된 서브 에이전트 컨텍스트를 갖춘 오케스트레이터-워커 구조; 토큰 사용량만으로 성능 분산의 대부분이 설명됨을 보고하며, MCP 설명을 재작성해 후속 태스크 완료 시간을 단축한 도구 테스트 에이전트(또 하나의 초기 하네스 최적화 결과)를 소개합니다.

</details>

### 입장 논문

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>읽기 노트 — 저자, 메커니즘 및 근거</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(출판사가 자동 검증을 차단하여 프리프린트 랜딩 페이지 기준 메타데이터입니다.)* 가장 형식화된 비-arXiv 논문: 하네스를 제어(control), 행위주체성(agency), 런타임(runtime)의 삼중쌍으로 정의하고, 숨겨진 구현 잔여물이 아니라 일급 객체로 보고되어야 한다고 주장합니다. 하네스 효과와 모델 효과를 분리하기 위한 보고 산출물 **HarnessCard**를 제안하며, 이는 [변수로서의 하네스](#the-harness-as-a-variable)의 측정 문제에 대한 비-arXiv 대응물입니다.
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. 자기 개선 시스템에 대한 강제 제약(LLM 심사자는 다른 모델 패밀리여야 함, 홀드아웃 승인 게이트, 필수 위험 보고)을 제안하고, 자기 심사 최적화기가 독립 오라클이 0으로 측정한 홀드아웃 이득을 인증해 버리는 **Goodhart 격차**를 보고합니다. [근거 및 비평](#evidence--critique)의 평가 우려와 직접 연결됩니다.

</details>

---
## 관련 Awesome 목록

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — 실무자 지향: 기초 에세이, 설계 프리미티브, 레퍼런스 구현, 보안, 하네스 구축용 템플릿. 이 목록의 레이아웃은 해당 프로젝트를 따릅니다. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — 워크플로우, 메모리, 스킬 라이브러리, 오케스트레이션 전반의 하네스 설계를 매핑한 RUCAIBox의 서베이 동반 목록(500편 이상의 참고문헌 수록). ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — *Code as Agent Harness* 서베이의 동반 목록으로, 인터페이스, 메커니즘, 스케일링별로 구성되어 있습니다. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — 모델, 체화 시스템, 안전성과 함께 전용 하네스 및 스캐폴드 진화 섹션을 갖춘 재귀적 자기 개선 지도. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — 프롬프트, 메모리, 워크플로우, 코드 또는 가중치에 걸친 변화 루프로 정립된 에이전트 자기 진화 근거 지도. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — 경험 시대의 에이전트, 메타 에이전트 및 진화 오케스트레이션 섹션 포함. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — 에이전트 시스템 및 하네스 설계 서베이의 동반 컬렉션. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## 기여하기

[CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

---

## 라이선스

[CC0](LICENSE)
