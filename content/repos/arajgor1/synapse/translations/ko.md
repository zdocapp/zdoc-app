<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**감사 · 관측 가능성 · 충돌 · 의도 · 추론 — 여러 벤더를 아우르는 에이전트 팀을 위한 미들웨어.**
하나의 Synapse 세션, 열 개의 서로 다른 프레임워크 SDK, 하나의 통합 엔벨로프 로그.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **무엇을 했는지 감사하고, 실시간으로 관측하며, 충돌을 포착하고, 모든 의도를 영속화하며, 추론 과정을 기록하세요. 어떤 벤더 SDK에서든.** Synapse는 AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes 위에 자리하며 에이전트가 어떤 프레임워크에서 실행되든 하나의 통합 엔벨로프 로그를 출력합니다.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## 문제점

오늘날의 AI 에이전트 팀은 여러 벤더 SDK에 걸쳐 동작합니다. 이를 모두 가로지르는 감사 레이어는 존재하지 않습니다.

- ❌ **벤더별 추적** — LangSmith는 LangChain을 기록하고, Phoenix는 OpenInference를 기록하며, Helicone은 OpenAI를 기록합니다. 단일 세션에서 열 개의 SDK를 모두 아우르는 도구는 없습니다.
- ❌ **통합된 `who did what` 부재** — AutoGen 에이전트와 CrewAI 에이전트가 같은 작업에서 협업할 때, 두 에이전트의 행동을 하나의 로그로 보여주는 도구가 없습니다.
- ❌ **조용한 충돌** — 두 에이전트가 동일한 스코프에 쓰고, 마지막에 쓴 쪽이 덮어쓰며, 프로덕션이 깨질 때까지 아무도 알아차리지 못합니다.
- ❌ **규정 준수 증적 부재** — 규제 당국이 “에이전트 팀이 무엇을 했는가?”라고 물었을 때 단일 진실 공급원(single source of truth)을 제출할 수 없습니다.
- ❌ **추론 캡처 부재** — 모델이 사고 블록(Anthropic 확장 사고, o 시리즈 추론)을 방출하더라도 대부분의 파이프라인은 이를 버립니다.

## 해결책

Synapse는 기존 프레임워크 SDK **위**에 추가하는 얇은 조정 + 감사 프로토콜입니다.

- ✅ **벤더를 넘나드는 하나의 엔벨로프 로그** — 모든 어댑터의 INTENTION, THOUGHT, RESOLUTION, CONFLICT, PIVOT, BELIEF, COST_REPORT 엔벨로프가 하나의 Postgres + Redis 쌍에 기록됩니다.
- ✅ **10개 벤더 SDK의 협업 입증** — 10개의 프레임워크 에이전트가 협업하여 실제로 동작하는 Flask 앱을 구축한 [v32 협업 빌드 번들](bench/results/v32_app_bundle/)을 확인하세요.
- ✅ **네이티브 LLM 추론 캡처** — Anthropic 확장 사고 + o 시리즈 추론 + 일반 텍스트 모델용 PSEUDO_THOUGHT 폴백. 셀프 호스팅을 위한 HuggingFace logits/attention/hidden-states 지원.
- ✅ **충돌 감지 + 자동 병합** — L2 라우터가 출력을 손상시키기 전에 충돌을 잡아냅니다. `MergePolicy.auto_merge`는 사용자의 LLM을 사용해 조율합니다.
- ✅ **기존 트레이스도 감사** — `synapse audit ./traces.json`은 OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL을 읽습니다.

> 이미 사용 중인 관측 가능성 도구와 대립하지 않고 나란히 동작합니다. 기존 도구들이 호출 단위 트레이스 레이어라면, 우리는 벤더 횡단 엔벨로프 레이어(감사 · 관측 가능성 · 충돌 · 의도 · 추론)입니다. 서로 보완적입니다.

---

## 방금 출시된 내용 (v0.2.8)

**열 개의 서로 다른 프레임워크 SDK에서 온 열 개의 에이전트가 하나의 Synapse 세션에서 협업하여
Flask Todo 앱을 구축했으며, 그 앱은 실제로 실행됩니다.**

생성된 [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)는
`GET /todos → 200`을 응답합니다. [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)에는
`autogen_default`, `backend_engineer`(crewai), `tools`(langgraph), `agent`(pydantic_ai) 등의
INTENTION 엔벨로프가 담겨 있으며, 벤더를 아우르는 단일 통합 감사 로그를 이룹니다. 전체 타임라인은
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12)에서 확인할 수 있습니다.

| | 결과 |
|---|---|
| 협업한 벤더 SDK | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| 생성된 파일 | **10/10** (직접 생성 8 + 폴백 2) |
| 영속화된 Synapse INTENTION | Postgres에 **8건**, 모두 벤더 태그 포함 |
| 앱 실행 (Flask test_client) | ✅ `GET /todos → 200` |
| 수렴 벤치마크 (v26 ↔ v27) | **10/10 V1_PASS 결정론적, 바이트 단위 재현 가능** |

로컬에서 약 10초 만에 재현할 수 있습니다:

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## 60초 만에 체험하기 — 인프라 없음, 환경 변수 없음

```bash
pip install synapse-protocol-py

# Terminal 1: live coordination dashboard, browser auto-opens
synapse watch --session demo

# Terminal 2: run any agent code in the same project tree
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

이게 전부입니다. **Redis도, Postgres도, 환경 변수도 필요 없습니다.** 제로 인프라 모드(인메모리 버스 + `~/.synapse/state.db`의 자동 SQLite + 자동 실행되는 인프로세스 L2 라우터) 덕분에 신규 사용자도 터미널 명령 두 줄만으로 실제 조정 가치를 확인할 수 있습니다.

대시보드는 실시간으로 갱신됩니다: 모든 `synapse.intend()` 호출이 나타나고, 인프로세스 라우터가 포착한 모든 에이전트 간 충돌이 전체 귀속 및 스코프 정보와 함께 표시됩니다.

멀티 프로세스 조정을 위해서는 `SYNAPSE_REDIS_URL`과 `SYNAPSE_POSTGRES_DSN`을 설정하면 라이브 모드로 동작합니다. 코드는 동일합니다.

### 또는: 기존 트레이스 내보내기 감사하기

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · 일반 JSONL 지원 — 자동 감지.

트레이스가 없나요? [호스트형 감사 도구](launch/hosted-audit/)를 사용해 보세요 (브라우저에서 트레이스 JSON을 드래그 앤 드롭하면 설치 없이 바로 실행됩니다).

### 내 코드에서 실제 충돌 포착하기 (60초 데모)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: silently loses one writer's text
python crew.py               # with synapse: BOTH writers' work survives
```

`crew.py`는 공유 `drafts/` 디렉터리에서 세 에이전트(Researcher → Writer → Editor)를 실행합니다. Synapse가 없으면 Editor가 Writer의 작업을 조용히 덮어씁니다. Synapse를 사용하면 인프로세스 라우터가 파일 충돌을 감지하고 두 번째 작성자의 `IntentionHandle.has_conflicts`가 True가 되며, 데모는 `MergePolicy.work_on_different_scope`를 통해 에이전트별 변형으로 전환합니다.

---

## 선행 연구 및 Synapse의 차별점

**Synapse는 Vivek Acharya가 최근 정형화한 *semantic-consensus* 범주의 오픈소스 프로덕션급 구현체입니다** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, 2026년 3월).

충돌 분류 체계와 SCF 정렬 메트릭을 공유합니다:
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ BELIEF 분기 경로
- 여기에 모든 감사마다 SCF 해결 계층 힌트(policy / capability / temporal)와 SAS 드리프트 점수를 제공합니다.

세 가지 점에서 차별화됩니다:
1. **기존 트레이스 내보내기 기반 감사**로 미들웨어 배포, 에이전트 런타임 패치, 수동 프로세스 모델 작성이 필요 없습니다. SCF는 인라인 블로킹을 요구하지만, Synapse는 에이전트가 이미 방출한 데이터에 대해 사후 실행됩니다.
2. **IDE/CLI 에이전트를 위한 FS 워처 경로** (라이브 조정 훅을 노출하지 않는 Claude Code, Cursor, Codex CLI, Aider 지원).
3. **실제 배포된 SDK 기반의 실세계 증거.** 11개 프레임워크 어댑터(Python 10 + Node 1) 모두 Modal 샌드박스에서 실제 LLM 기반 디스패치와 엔드투엔드 INTENTION 영속화를 통해 검증되었습니다 — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/)의 벤더 횡단 협업 빌드 증명은 10개의 Python 어댑터가 하나의 Synapse 세션에서 협업해 실행 가능한 Flask 앱을 만들어내며 실행 간 바이트 단위 재현성(v26 ↔ v27)을 보임을 입증합니다. 전체 이력은 [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)에 있습니다. 반면 SCF의 평가는 시뮬레이션된 에이전트를 사용합니다.

### 프레임워크 지원 범위 (Python 10 + Node 1)

| 프레임워크 | Synapse v0.2.8 | 훅 포인트 |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ 출시됨 | `FunctionTool.run` |
| **CrewAI** | ✅ 출시됨 | `Task.execute` |
| **LangGraph** (LangChain) | ✅ 출시됨 | `register_configure_hook` + `Runnable.ainvoke` 패치 |
| **smolagents** (HuggingFace) | ✅ 출시됨 | `Tool.__call__` |
| **Agno** | ✅ 출시됨 | `FunctionCall.execute` |
| **LlamaIndex** | ✅ 출시됨 | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ 출시됨 | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ 출시됨 | `function_tool` (`tool_choice="required"` 포함) |
| **Google ADK** | ✅ 출시됨 | `BaseTool.run_async` |
| **Hermes Agent** | ✅ 출시됨 | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ 출시됨 | Node SDK 훅 |

10개의 Python 어댑터 모두 실행 간 바이트 단위 재현성과 함께 **10/10 V1_PASS 결정론적** 결과를 달성했습니다
(v26 ↔ v27 확인됨). 어댑터별 의도 횟수도 정확히 일치합니다: `autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — 총 23건, Anthropic 경로에서 9개의 THOUGHT
엔벨로프 캡처. 전체 벤치마크 이력:
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

또한 **AgenticFlict** 데이터셋(Allamanis et al., arXiv 2604.03551 — 실제 AI 코딩 에이전트 PR 142,652건, 충돌 29,609건)에서도 벤치마크를 수행했습니다. 5,408쌍의 PR에서 Synapse는 구조적 스코프 중첩 하위 작업에서 **F1 = 0.865, recall = 1.000, precision = 0.763**을 기록했습니다. 에이전트별: Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. 전체 결과: [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## 실증 사례 (멀티 오케스트레이터)

같은 저장소에서 각자의 AI 에이전트를 실행하는 두 엔지니어는 서로의 작업을 조용히 덮어쓰고 스키마에 대해 모른 채 의견이 갈립니다. **어떤 대안도 이를 잡아내지 못합니다. Synapse는 잡아냅니다.**

에이전트 동작은 동일하게 유지하고(실제 LangGraph 멀티 오케스트레이터 실행, 2026년 5월 8일), 조정 전략만 변경했습니다.

| 전략 | 조용한 파일 손실 | 명시적 충돌 | 포착된 신념(Belief) 분기 |
|---|---|---|---|
| 조정 없음 | **8개 파일 중 4개** | 0 | 3건 중 0건 |
| Git 브랜치 + 단순 병합 | 0 | 4 (명시적) | **3건 중 0건** |
| PR + 루프 내 pytest 포함 CI | 3 | 1 | **3건 중 1건** (스키마 형태만) |
| 공유 coordination.md | 2 | 0 | 3건 중 0건 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4건 자동 병합** | **3건 중 3건** |

원본 데이터 + 채점 오라클: [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). 모든 주장에 대한 솔직한 실환경 신뢰도 검증: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## Synapse의 용도

AI 에이전트들이 같은 저장소, 같은 데이터베이스, 같은 고객과 같은 상태를 공유하면 충돌이 발생합니다. 두 에이전트가 서로 다른 아이디어로 같은 파일을 다시 씁니다. 세 에이전트가 독립적으로 세 가지 다른 매출 공식을 결정합니다. 마지막으로 쓴 쪽이 이기고, 다른 기여는 조용히 사라지며, 프로덕션이 무너질 때까지 아무도 알아차리지 못합니다.

Synapse는 출력을 손상시키기 전에 **이러한 충돌을 감지, 감사 및 해결하는** 오픈소스 프로토콜 + 라이브러리입니다.

이미 사용 중인 관측 가능성 도구와 대립하지 않고 나란히 동작합니다. LangSmith / Arize Phoenix / Langfuse가 기록하는 충돌을 Synapse가 포착해 해결합니다.

## Synapse가 아닌 것

- 또 하나의 LLM 호출 관측 가능성 도구가 아닙니다. 트레이스와 평가는 [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com)를 사용하세요. 우리는 그 위에 자리합니다.
- 지식 그래프 / GraphRAG / 온톨로지 프레임워크가 아닙니다. 그 용도로는 [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/)를 사용하세요 — Synapse는 그래프 자체가 아니라 그 그래프를 질의하는 *에이전트*를 조정합니다. 서로 보완적인 레이어입니다.
- 벤더 간 에이전트 상호운용 표준이 아닙니다. 이는 [A2A](https://github.com/a2aproject/A2A)가 다룹니다.
- 도구 접근 표준이 아닙니다. 이는 [MCP](https://modelcontextprotocol.io)가 다룹니다.
- 새로운 에이전트 프레임워크가 아닙니다. 이미 사용 중인 프레임워크([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) 외 7종)를 감쌉니다.

## 세 개의 레이어, 하나의 제품

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## 60초 Hello World

### 1. 기존 로그 감사하기 (인프라 불필요)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

감사 CLI는 OpenInference OTel JSON, LangSmith 내보내기 JSON 또는 일반 JSONL을 읽습니다. **Redis 없음. Postgres 없음. 라이브 통합 없음.** 이미 가지고 있는 트레이스 데이터만 지정하면 됩니다.

### 2. 라이브 스택에 연결하기 (3줄)

문제를 확인했다면 라이브 런타임을 설치하고 기존 에이전트 코드에 3줄을 추가하세요:

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. 중요한 경우를 위한 자동 병합 활성화

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

이것이 전체 API 표면입니다. **자체 LLM 지참(BYO-LLM)**, 설계부터 셀프 호스팅이며 계정에 자동으로 비용을 청구하지 않습니다.

## Synapse가 도움이 되는 곳 (그리고 그렇지 않은 곳)

다섯 가지 기능, 하나의 프레임워크 비종속 기반. v0.2.8 벤치마크 기반의 솔직한 적용 범위:

### Synapse가 제공하는 것

| 기능 | 제공하는 가치 | 저장소 내 입증 자료 |
|---|---|---|
| 🔎 **감사** | 기존 OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL 트레이스를 읽어 조용한 충돌을 드러냅니다. 인프라 제로. | `synapse audit ./traces.json` — [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) 참조 (5,408쌍 PR에서 F1 = 0.865) |
| 📡 **관측 가능성** | 모든 벤더 SDK를 아우르는 하나의 통합 엔벨로프 로그. 라이브 대시보드 + REST + WebSocket + MCP. | [`/builds/v32`](ui/src/app/builds/v32/) 페이지가 정적 엔벨로프 로그로부터 10개 벤더 협업 빌드를 렌더링 |
| ⚠️ **충돌 감지** | L1(규칙) + L2(라우터) + L3(시맨틱)가 출력을 손상시키기 전에 스코프 중첩, 오래된 베이스 덮어쓰기, BELIEF 분기를 잡아냅니다. | 10개 프레임워크 어댑터 전체에서 결정론적 10/10 V1_PASS (v26 ↔ v27 바이트 단위 재현 — 의도 23건, THOUGHT 9건) |
| 🎯 **의도 캡처** | 각 에이전트의 INTENTION 엔벨로프가 스코프, 액션, 기대 결과와 함께 벤더 태그로 영속화됩니다. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 단일 세션에서 4개의 서로 다른 벤더 SDK로부터 8건의 INTENTION |
| 🧠 **NLA / 추론 캡처** | Anthropic 확장 사고 + o 시리즈 추론 + 일반 모델용 PSEUDO_THOUGHT 폴백 + 셀프 호스팅용 HuggingFace logits/attention/hidden-states. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### 스택에서의 적합성

| 패턴 | Synapse 가치 |
|---|---|
| **벤더 횡단 에이전트 팀** (단일 세션에서 10개의 서로 다른 SDK) | ✅ **대표적인 핵심 사례.** [v32 번들](bench/results/v32_app_bundle/)이 존재 증명입니다. |
| **멀티 팀 / 멀티 오케스트레이터** 코드베이스 공유 | ✅ **실질적인 안전성.** SDLC 벤치마크: `auto_merge`로 일관성 0.33 → 0.93. |
| **서브 에이전트 스포닝** (Hermes 스타일, 스웜 패턴) | ✅ **실질적인 안전성 + 감사.** 자식 에이전트들은 서로를 알지 못하며, Synapse가 부모와 각 자식에게 하나의 로그를 제공합니다. |
| **기존 트레이스 데이터 감사**를 통한 과거 충돌 탐색 | ✅ **실질적인 감사.** 오탐 없음, 인프라 없이 실행. |
| **계층형 오케스트레이터 + 워커** (LangGraph supervisor, CrewAI 계층) | ✅ **관측 가능성 + 의도 + NLA.** 유능한 오케스트레이터가 대부분의 충돌 해소를 처리하며, Synapse는 워커가 실행되는 모든 벤더 SDK에 걸쳐 통합 엔벨로프 로그, 의도 영속화, 추론 캡처를 추가합니다. |
| **단일 에이전트** | ❌ **설치하지 마세요.** Synapse는 단일 에이전트 흐름에서는 올바르게 아무 동작도 하지 않습니다. ≥2개의 에이전트가 상태를 공유할 때 사용하세요. |

작동하지 않았던 모든 반복과 이를 작동하게 만든 수정 사항을 포함한 전체 벤치마크 이력은 [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)에 있습니다.

## 설치

| 설치 | 제공 항목 | 무거운 의존성 |
|---|---|---|
| `pip install synapse-protocol-py` | `synapse audit` CLI + 읽기 전용 감사 파이프라인 | 없음 (pydantic + jsonschema만 포함) |
| `pip install 'synapse-protocol-py[live]'` | 위 항목 + Bus + StateGraph + 프레임워크 어댑터 + 대시보드 | Redis 클라이언트, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | 위 항목 + Anthropic / OpenAI / Gemini 브리지 | + 제공자 SDK |
| `pip install 'synapse-protocol-py[all]'` | 전체 | 위 모든 항목 |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## 지원 프레임워크 (Python + TypeScript 11개 어댑터)

| 프레임워크 | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

사용 중인 프레임워크가 없나요? `synapse.intend()`(Python)와 `synapse.intendWith()`(TypeScript)는 *어떤* 코드베이스에서든 동작하는 범용 컨텍스트 매니저 API입니다.

## 상태

**v0.2.9 — PyPI + npm에 현재 배포된 버전.**

v0.2.8 릴리스에서는 벤더 횡단 협업 빌드 증명([v32 번들](bench/results/v32_app_bundle/) 참조)을 제공했습니다.
v0.2.9는 첫 번째 패치로, `python-ulid`를 `[live]` extra에서 기본 의존성으로 이동하여
`[live]` extra 없이 기본 `pip install synapse-protocol-py`만으로도 제로 인프라 모드
(인메모리 버스 + 자동 SQLite)가 실제로 동작하도록 합니다.

- 프로토콜 사양: [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (v1.0 동결)
- Python SDK: 374개 테스트 통과
- 11개 프레임워크 어댑터 엔드투엔드 검증 완료 (Python 10 + Node 1)
- 벤더 횡단 협업 빌드 증명: [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10개 벤더 에이전트 → 1개의 실행 가능한 Flask 앱
- 공개 벤치마크 이력: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- 아키텍처 결정 기록: [`spec/adr/`](spec/adr/)
- 로드맵: [`docs/roadmap/`](docs/roadmap/)

## 테스트

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

`cd sdk-python && python -m pytest -q`로 실행하세요.

## 라이브 벤치마크 (실제 LLM 호출, 실제 Modal 샌드박스)

| # | 데모 | 핵심 요약 |
|---|---|---|
| 1 | **벤더 횡단 협업 앱 빌드 (v32)** | **10개 벤더 SDK → 1개 Flask 앱, `GET /todos → 200`** |
| 2 | **10개 어댑터 수렴 벤치마크 (v26 ↔ v27)** | **10/10 V1_PASS 결정론적, 바이트 단위 재현 가능** |
| 3 | Instagram 클론 백엔드 (엔지니어 4명) | 오래된 베이스 덮어쓰기 3건 포착 |
| 4 | 데이터 분석 파이프라인 (에이전트 3개, 비겹침 파일) | BELIEF 분기 2건 포착 (스코프 중첩으로는 보이지 않는 시맨틱 충돌) |
| 5 | 자동 병합 데모 (엔지니어 3명 + 동일 파일) | 3/3 필드 보존 (기준선 2/3 대비) |
| 6 | 프레임워크 횡단 테스트 (단일 세션에서 LangGraph + CrewAI) | 프레임워크 횡단 2건을 포함한 충돌 3건 |
| 7 | **SDLC 벤치마크 — 멀티 테넌트 SaaS 과금 플랫폼 (에이전트 6개, 4단계)** | **일관성 0.33 → 0.93** (2.8배 향상) |
| 8 | AgenticFlict 벤치마크 (실제 AI 코딩 에이전트 PR 5,408건) | 구조적 스코프 중첩 **F1 = 0.865, recall = 1.000** |

전체 수치 + 캡처 아티팩트: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md), [`bench/results/`](bench/results/).

## 설계부터 셀프 호스팅

Synapse는 명시적인 `set_llm()` 설정 없이는 유료 LLM 호출을 절대 수행하지 않습니다. Synapse SaaS는 존재하지 않습니다. `synapse up`으로 자체 인프라에서 실행하세요.

## 라이선스

Apache 2.0 — [`LICENSE`](LICENSE)를 참조하세요.

## 기여하기

이슈 + PR을 환영합니다. [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)를 참조하세요. 프로토콜 사양 변경은 [`spec/adr/`](spec/adr/)을 통해 진행됩니다 — 호환성을 깨는 변경을 제안하기 전에 ADR을 먼저 열어주세요.

보안 문제는 [`SECURITY.md`](SECURITY.md)를 참조하세요. 도움이 필요하면 [`SUPPORT.md`](SUPPORT.md)를 참조하세요.

---

Aadit Rajgor 제작 · v0.2.9 · 2026
