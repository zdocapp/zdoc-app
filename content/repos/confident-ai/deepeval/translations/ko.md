<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">LLM 평가 프레임워크</h1>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/5917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/5917" alt="confident-ai%2Fdeepeval | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://www.reddit.com/r/deepeval/">
        <img alt="reddit-community" src="https://img.shields.io/badge/Reddit-r%2Fdeepeval-FF4500?logo=reddit&logoColor=white">
    </a>
</p>

<h4 align="center">
    <p>
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">문서</a> |
        <a href="#-metrics-and-features">메트릭 및 기능</a> |
        <a href="#-quickstart">시작하기</a> |
        <a href="#-integrations">연동</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Colab에서 빠른 시작 체험하기" src="https://colab.research.google.com/assets/colab-badge.svg">
    </a>
    <a href="https://github.com/confident-ai/deepeval/blob/master/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepeval.svg?color=yellow">
    </a>
    <a href="https://x.com/deepeval">
        <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/deepeval?style=social&logo=x">
    </a>
</p>

<p align="center">
    <!-- Keep these links. Translations will automatically update with the README. -->
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=zh">中文</a>
</p>

**DeepEval**은 대규모 언어 모델(LLM) 시스템을 평가하기 위한 사용하기 쉬운 오픈소스 LLM 평가 프레임워크입니다. Pytest와 유사하지만 LLM 앱의 단위 테스트에 특화되어 있습니다. DeepEval은 최신 연구를 반영하여 G-Eval, task completion, answer relevancy, hallucination 등의 메트릭으로 평가를 실행하며, 이러한 메트릭은 **로컬 머신에서 실행되는** LLM-as-a-judge 및 기타 NLP 모델을 사용합니다.

LangChain이나 OpenAI로 구현된 AI 에이전트, 음성 에이전트, 멀티턴 챗봇, RAG 파이프라인 등 무엇을 구축하든 DeepEval이 지원합니다. 이를 통해 다음을 손쉽게 평가할 수 있습니다:

- 블랙박스 형태의 **엔드투엔드 LLM 앱**
- 모든 의사결정과 동작에 걸친 **전체 AI 에이전트 궤적(Trajectory)**
- LLM 호출, 도구 사용, 검색(Retrieval), 서브 에이전트 핸드오프 등 **개별 AI 에이전트 단계**

이러한 평가를 통해 AI 품질을 높이는 최적의 모델, 프롬프트, 아키텍처를 결정하고, 프롬프트 드리프트를 방지하며, OpenAI에서 Claude로의 전환도 자신 있게 진행할 수 있습니다.

> 이제 DeepEval에서 기존 메트릭과 최신 [JevEval.](https://deepeval.com/docs/metrics-jev-eval) 모두에서 Jev를 사용할 수 있습니다.

> [!IMPORTANT]
> 이미 프로덕션 환경에 있다면, [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme)는 누군가 평가를 작성하기도 전에 실패한 트레이스를 찾아내고, 실패 모드로 클러스터링하여, 다음 평가 항목으로 전환해 줍니다.
>
> ![데모 GIF](assets/demo.gif)

<br />

# 🔥 메트릭 및 기능

- 📐 원하는 **모든** LLM, 통계적 방법 또는 **로컬 머신에서 실행되는** NLP 모델을 기반으로 모든 사용 사례를 포괄하는 다양한 즉시 사용 가능한 LLM 평가 메트릭(모두 설명 포함):

  - **사용자 정의 범용 메트릭:**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — 생성된 텍스트 대신 보정된 확률로 질문에 답하는 System One 모델인 Jev가 점수를 매기는 사용자 정의 메트릭
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — 인간에 가까운 정확도로 모든 사용자 정의 기준을 평가할 수 있는 연구 기반 LLM-as-a-judge 메트릭
    - [DAG](https://deepeval.com/docs/metrics-dag) — DeepEval의 그래프 기반 결정론적 LLM-as-a-judge 메트릭 빌더

  - <details>
    <summary><b>AI 에이전트 메트릭</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — AI 에이전트가 목표를 달성했는지 평가
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — 올바른 도구가 올바른 인자로 호출되었는지 확인
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — 에이전트가 의도한 목표를 얼마나 정확하게 달성했는지 측정
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — 에이전트가 불필요한 단계를 수행했는지 평가
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — 에이전트가 예상된 계획을 따랐는지 확인
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — 에이전트 계획의 품질을 평가
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — 도구 사용 품질을 측정
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — 도구 호출 인자를 검증

    </details>

  - <details>
    <summary><b>음성 에이전트 메트릭</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — 말을 걸었을 때 음성 에이전트가 응답했는지 확인
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — 통화 전반의 응답 지연 시간과 끼어들기를 측정
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — 음성 에이전트가 얼마나 자연스럽게 들리는지 평가
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — 음성 에이전트의 음성-텍스트 변환이 발신자의 말을 정확히 인식했는지 확인
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — 음성 에이전트 발화의 오디오 결함(아티팩트)을 감지

    </details>

  - <details>
    <summary><b>멀티턴 메트릭</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — 챗봇이 대화 전반에 걸쳐 사실 정보를 유지하는지 평가
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — 챗봇이 대화 전반에 걸쳐 사용자 요구를 충족하는지 측정
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — 챗봇이 대화 내내 일관되게 관련성 높은 응답을 생성하는지 평가
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — 여러 턴에 걸쳐 챗봇 응답이 검색 컨텍스트에 사실적으로 기반하는지 확인
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — 챗봇이 대화 내내 할당된 역할을 준수하는지 평가

    </details>

  - <details>
    <summary><b>RAG 메트릭</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — 출력이 입력과 얼마나 관련이 있는지 측정
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — RAG 파이프라인의 출력이 검색 컨텍스트와 사실적으로 일치하는지 평가
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — RAG 파이프라인의 검색 컨텍스트가 예상 출력과 얼마나 잘 일치하는지 측정
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — RAG 파이프라인의 검색 컨텍스트에서 관련 노드가 더 높은 순위에 있는지 평가
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — 입력에 대한 RAG 파이프라인 검색 컨텍스트의 전반적인 관련성을 측정
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — Answer Relevancy, Faithfulness, Contextual Precision, Contextual Recall의 평균

    </details>

  - <details>
    <summary><b>MCP 메트릭</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — MCP 기반 에이전트가 작업을 얼마나 효과적으로 완수하는지 평가
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — 에이전트가 사용 가능한 MCP 서버를 얼마나 효과적으로 활용하는지 측정
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — 대화 턴 전반에 걸친 MCP 서버 사용을 평가

    </details>

  - <details>
    <summary><b>멀티모달 메트릭</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — 의미적 일관성과 지각적 품질을 기반으로 이미지 생성 품질을 평가
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — 의미적 일관성과 지각적 품질을 기반으로 이미지 편집 품질을 평가
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — 이미지가 함께 제공된 텍스트와 얼마나 잘 일치하는지 측정
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — 이미지가 사용자의 텍스트 이해에 얼마나 효과적으로 기여하는지 평가
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — 함께 제공된 텍스트가 이미지를 얼마나 정확하게 참조하거나 설명하는지 평가

    </details>

  - <details>
    <summary><b>기타 메트릭</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — LLM이 제공된 컨텍스트에 대해 사실적으로 올바른 정보를 생성하는지 확인
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — 요약이 사실적으로 정확하고 필요한 세부 정보를 포함하는지 평가
    - [Bias](https://deepeval.com/docs/metrics-bias) — LLM 출력에서 성별, 인종 또는 정치적 편향을 감지
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — LLM 출력의 유해성(Toxicity)을 평가
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — 출력이 예상되는 JSON 스키마와 일치하는지 확인
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — 출력이 프롬프트 템플릿의 지침과 일치하는지 측정

    </details>

- 🎯 엔드투엔드 및 컴포넌트 수준 LLM 평가를 모두 지원합니다.
- 🧩 DeepEval 생태계와 자동으로 통합되는 자체 사용자 정의 메트릭을 구축하세요.
- 🔮 싱글턴 및 멀티턴 합성 데이터셋을 생성하고, 음성 에이전트에 대한 실시간 음성 통화를 시뮬레이션하세요.
- 🔗 **모든** CI/CD 환경과 원활하게 통합됩니다.
- 🧬 평가 결과를 기반으로 프롬프트를 자동으로 최적화합니다.
- 🏆 MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval, GSM8K 등 인기 있는 LLM 벤치마크에서 **모든** LLM을 [10줄 미만의 코드](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub)로 손쉽게 벤치마킹하세요.

<br />

# 🔌 연동

DeepEval은 OpenAI Agents, LangChain, CrewAI 등 모든 LLM 프레임워크와 Vapi, ElevenLabs, LiveKit, Pipecat 같은 음성 스택에 연결됩니다. 서비스가 라이브되면 동일한 트레이스를 **Confident AI**로 전송하여 모든 프로덕션 트레이스에서 평가를 실행할 수 있습니다.

## 프레임워크

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — 콜백 핸들러로 LangChain 애플리케이션 평가
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — 콜백 핸들러로 LangGraph 에이전트 평가
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — 타입 안전한 검증으로 Pydantic AI 에이전트 평가
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — CrewAI 멀티 에이전트 시스템 평가
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — 클라이언트 래퍼를 통해 Claude 애플리케이션 평가 및 트레이싱
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — Amazon AgentCore에 배포된 에이전트 평가
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — Google ADK 에이전트 및 멀티 에이전트 워크플로우 평가
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — AI SDK 생성 결과 및 도구 루프 궤적 평가
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — 네이티브 트레이싱으로 Mastra 에이전트 및 워크플로우 평가
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — 클라이언트 래퍼를 통해 OpenAI 애플리케이션 평가 및 트레이싱
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — 1분 이내에 OpenAI Agents 엔드투엔드 평가
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — LlamaIndex로 구축된 AI 에이전트 및 RAG 애플리케이션 평가

## 음성 에이전트 커넥터

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — WebSocket 전송을 통해 Vapi 어시스턴트와의 통화 시뮬레이션
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — ElevenLabs 대화형 에이전트와의 통화 시뮬레이션
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — 에이전트의 LiveKit 룸에 참여하여 WebRTC로 오디오 교환
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — WebSocket 전송을 통해 Pipecat 파이프라인에 연결

## ☁️ 플랫폼 + 생태계

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme)는 프로덕션 애플리케이션을 위한 AI 모니터링입니다. DeepEval은 출시 전에 테스트해야 할 것을 테스트하고, Confident AI는 미처 예상하지 못한 것을 찾아내며, 모델과 프레임워크에 구애받지 않습니다.

- 누군가 평가를 작성하기도 전에 실패한 트레이스를 찾아내고, 트레이스 전반의 사용자 감정 및 행동과 함께 실패 모드로 클러스터링합니다.
- 실패한 트레이스는 적절한 어노테이터에게 라우팅되어 골든 데이터로 전환되므로 프로덕션 문제가 다음 평가가 됩니다.
- 엔터프라이즈 팀을 위해 평가, 모니터링, 휴먼 어노테이션, 음성 네이티브 관측성, 그리고 릴리스 게이트로서의 거버넌스까지 하나의 AI 품질 시스템으로 제공합니다.
- 에디터에 머무는 것을 선호하시나요? Confident AI의 [MCP 서버](https://github.com/confident-ai/confident-mcp-server)를 통해 Claude Code나 Cursor에서 실패한 트레이스를 검사하고 그로부터 구축된 데이터셋을 가져올 수 있습니다.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP 아키텍처" width="500">
</p>

<br />

# 🤖 Vibe-Coder 빠른 시작

코딩 에이전트가 평가를 추가하고 실패를 수정해 주길 원하시나요? DeepEval 스킬을 설치하고 AI 에이전트, 음성 에이전트, 멀티턴 챗봇, RAG 파이프라인 또는 기타 LLM 앱을 지정한 다음, 데이터셋 생성, 평가 스위트 작성, `deepeval test run` 실행 및 실패한 메트릭 반복 개선을 요청해 보세요.

[5분 vibe-coder 가이드로 시작하기](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Human 빠른 시작

여러분의 LLM 애플리케이션이 고객 지원 AI 에이전트라고 가정하고, DeepEval이 구축한 내용을 테스트하는 데 어떻게 도움을 주는지 살펴보겠습니다.

## 설치

DeepEval은 **Python>=3.10+**에서 동작합니다.

```
pip install -U deepeval
```

## 계정 만들기 (강력 권장)

`deepeval` 플랫폼을 사용하면 클라우드에서 공유 가능한 테스트 리포트를 생성할 수 있습니다. 무료이며 설정에 추가 코드가 필요하지 않으므로 꼭 사용해 보시길 권장합니다.

로그인하려면 다음을 실행하세요:

```
deepeval login
```

CLI의 안내에 따라 계정을 만들고 API 키를 복사하여 CLI에 붙여넣으세요. 모든 테스트 케이스가 자동으로 기록됩니다(데이터 개인정보 보호에 대한 자세한 내용은 [여기](https://deepeval.com/docs/data-privacy?utm_source=GitHub)를 참조하세요).

## 첫 번째 테스트 케이스 작성

테스트 파일을 생성합니다:

```bash
touch test_ai_agent.py
```

`test_ai_agent.py`를 열고 LLM 앱을 블랙박스로 취급하는 DeepEval을 사용하여 **엔드투엔드** 평가를 실행할 첫 번째 테스트 케이스를 작성하세요:

```python
import pytest
from deepeval import assert_test
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCase, SingleTurnParams

def test_case():
    correctness_metric = GEval(
        name="Correctness",
        criteria="Determine if the 'actual output' is correct based on the 'expected output'.",
        evaluation_params=[SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.EXPECTED_OUTPUT],
        threshold=0.5
    )
    test_case = LLMTestCase(
        input="What if these shoes don't fit?",
        # Replace this with the actual output from your LLM application
        actual_output="You have 30 days to get a full refund at no extra cost.",
        expected_output="We offer a 30-day full refund at no extra costs.",
    )
    assert_test(test_case, [correctness_metric])
```

`OPENAI_API_KEY`를 환경 변수로 설정하세요(자체 커스텀 모델을 사용하여 평가할 수도 있습니다. 자세한 내용은 [문서의 이 부분](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)을 참조하세요):

```
export OPENAI_API_KEY="..."
```

마지막으로 CLI에서 `test_ai_agent.py`를 실행합니다:

```
deepeval test run test_ai_agent.py
```

**축하합니다! 테스트 케이스가 통과했을 것입니다 ✅** 무슨 일이 일어났는지 살펴보겠습니다.

- `input` 변수는 사용자 입력을 모방하며, `actual_output`은 이 입력을 기반으로 애플리케이션이 출력해야 하는 결과의 플레이스홀더입니다.
- `expected_output` 변수는 주어진 `input`에 대한 이상적인 답변을 나타내며, [`GEval`](https://deepeval.com/docs/metrics-llm-evals)은 인간에 가까운 정확도로 모든 사용자 정의 기준에 따라 LLM 출력을 평가할 수 있도록 `deepeval`이 제공하는 연구 기반 메트릭입니다.
- 이 예시에서 메트릭 `criteria`는 제공된 `expected_output`을 기준으로 한 `actual_output`의 정확성입니다.
- 모든 메트릭 점수는 0에서 1 사이의 값을 가지며, `threshold=0.5`가 최종적으로 테스트 통과 여부를 결정합니다.

자세한 내용은 [문서](https://deepeval.com/docs/getting-started?utm_source=GitHub)를 읽어보세요!

<br />

## 완전한 추적성을 갖춘 평가

수동으로 계측하든 DeepEval의 프레임워크 연동 중 하나를 사용하든 `evals_iterator()`를 사용하여 동일한 데이터셋을 앱에 통과시킬 수 있습니다. 트레이싱은 모델 결정, 도구 호출 및 중간 단계의 정렬된 시퀀스를 캡처하므로 AI 에이전트가 거치는 전체 경로에 대해 [궤적 기반 평가(trajectory-based evaluations)](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub)를 실행할 수 있습니다.

다음은 수동 계측 예시입니다:

```python
from deepeval.tracing import observe, update_current_span
from deepeval.test_case import LLMTestCase
from deepeval.metrics import TaskCompletionMetric

@observe()
def inner_component(input: str):
    output = "result"
    update_current_span(test_case=LLMTestCase(input=input, actual_output=output))
    return output

@observe()
def app(input: str):
    return inner_component(input)

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    app(golden.input)
```

<details>
<summary><b>OpenAI</b></summary>

```python
from deepeval.openai import OpenAI
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = OpenAI()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>OpenAI Agents</b></summary>

```python
from agents import Runner
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    Runner.run_sync(agent, golden.input)
```

</details>

<details>
<summary><b>AI SDK (TypeScript)</b></summary>

```typescript
import { generateText } from "ai";
import { configureAiSdkTracing } from "deepeval/integrations/ai-sdk";
import { TaskCompletionMetric } from "deepeval/metrics";

const tracer = configureAiSdkTracing({ name: "my-agent" });

const ask = (input: string) =>
  generateText({
    model,
    prompt: input,
    experimental_telemetry: { isEnabled: true, tracer },
  });

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await ask(golden.input);
}
```

</details>

<details>
<summary><b>Mastra (TypeScript)</b></summary>

```typescript
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { DeepEvalExporter } from "deepeval/integrations/mastra";
import { TaskCompletionMetric } from "deepeval/metrics";

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      deepeval: { exporters: [new DeepEvalExporter()] },
    },
  }),
});

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await mastra.getAgent("agent").generate(golden.input);
}
```

</details>

<details>
<summary><b>Anthropic</b></summary>

```python
from deepeval.anthropic import Anthropic
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = Anthropic()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=1024,
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>LangChain</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    llm.invoke(
        golden.input,
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>LangGraph</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    agent.invoke(
        {"messages": [{"role": "user", "content": golden.input}]},
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>Pydantic AI</b></summary>

```python
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent.run_sync(golden.input)
```

</details>

<details>
<summary><b>CrewAI</b></summary>

```python
from deepeval.integrations.crewai import instrument_crewai
from deepeval.metrics import TaskCompletionMetric

instrument_crewai()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    crew.kickoff({"input": golden.input})
```

</details>

<details>
<summary><b>AWS AgentCore</b></summary>

```python
from deepeval.integrations.agentcore import instrument_agentcore
from deepeval.metrics import TaskCompletionMetric

instrument_agentcore()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    invoke({"prompt": golden.input})
```

</details>

<details>
<summary><b>LlamaIndex</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(agent.run(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Google ADK</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.integrations.google_adk import instrument_google_adk
from deepeval.metrics import TaskCompletionMetric

instrument_google_adk()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(run_agent(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Strands</b></summary>

```python
from deepeval.integrations.strands import instrument_strands
from deepeval.metrics import TaskCompletionMetric

instrument_strands()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent(golden.input)
```

</details>

컴포넌트 수준 평가에 대한 자세한 내용은 [여기](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)에서 확인하세요.

<br />

## Pytest 연동 없이 평가하기

또는 노트북 환경에 더 적합한 Pytest 없이 평가하는 방법을 사용할 수도 있습니다.

```python
from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)
evaluate([test_case], [answer_relevancy_metric])
```

## 독립 실행형 메트릭 사용하기

DeepEval은 매우 모듈화되어 있어 누구나 원하는 메트릭을 손쉽게 사용할 수 있습니다. 앞선 예시에서 이어서:

```python
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)

answer_relevancy_metric.measure(test_case)
print(answer_relevancy_metric.score)
# All metrics also offer an explanation
print(answer_relevancy_metric.reason)
```

일부 메트릭은 AI 에이전트, 음성 에이전트, 멀티턴 챗봇, RAG 등 특정 사용 사례에 맞게 설계되었습니다. 문서를 참고하여 사용 사례에 맞는 메트릭을 선택하세요.

## 환경 변수 참고 사항 (.env / .env.local)

DeepEval은 **임포트 시점**에 현재 작업 디렉토리에서 `.env.local`을 먼저 로드한 다음 `.env`를 자동으로 로드합니다.
**우선순위:** 프로세스 환경 변수 -> `.env.local` -> `.env`.
`DEEPEVAL_DISABLE_DOTENV=1`로 비활성화할 수 있습니다.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# Confident AI와 함께하는 DeepEval

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme)는 프로덕션 환경의 AI 애플리케이션을 모니터링합니다. 모든 프로덕션 트레이스에서 평가가 실행되고, 실패한 트레이스는 실패 모드로 클러스터링되며, 각 트레이스는 엔지니어, QA, 도메인 전문가 또는 PM 등 적절한 어노테이터에게 라우팅되어 다음 평가의 골든 데이터로 전환될 수 있습니다. 이미 DeepEval로 앱이 생성하는 트레이스는 코드 변경 없이 그대로 스트리밍됩니다.

연결하려면 CLI에서 로그인하세요:

```bash
deepeval login
```

로그인하면 테스트 실행 결과도 플랫폼에 표시됩니다.

![데모 GIF](assets/demo.gif)

IDE에 머무는 것을 선호하시나요? 에디터를 떠나지 않고 [Confident AI의 MCP 서버](https://github.com/confident-ai/confident-mcp-server)를 통해 실패한 트레이스를 검사하고 그로부터 구축된 데이터셋을 가져올 수 있습니다.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP 아키텍처" width="500">
</p>

[Confident AI 문서](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme)에서 자세히 알아보세요.

<br />

# 기여하기

행동 강령 및 Pull Request 제출 절차에 대한 자세한 내용은 [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md)를 읽어주세요.

<br />

# 로드맵

기능:

- [x] Confident AI 연동
- [x] G-Eval 구현
- [x] RAG 메트릭 구현
- [x] 대화형 메트릭 구현
- [x] 평가 데이터셋 생성
- [x] Red-Teaming
- [ ] DAG 사용자 정의 메트릭
- [ ] Guardrails

<br />

# 작성자

Confident AI 창립자들이 제작했습니다. 모든 문의는 jeffreyip@confident-ai.com으로 연락해 주세요.

<br />

# 라이선스

DeepEval은 Apache 2.0 라이선스하에 배포됩니다. 자세한 내용은 [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) 파일을 참조하세요.
