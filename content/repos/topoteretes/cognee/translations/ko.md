<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Cognee 로고" width="260">
  </a>

  <br />

  <p>Cognee — 에이전트를 위한 무료 오픈소스 AI 메모리 플랫폼</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">데모</a>
  .
  <a href="https://docs.cognee.ai/">문서</a>
  .
  <a href="https://cognee.ai">자세히 보기</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Discord 참여</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">r/AIMemory 참여</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">커뮤니티 플러그인 및 애드온</a>
  </p>

  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="GitHub 포크 수"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="GitHub 스타 수"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="GitHub 커밋 수"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="GitHub 태그"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="다운로드 수"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="라이선스"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="기여자"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="후원"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee는 AI 에이전트에 세션 간 지속되는 장기 메모리를 제공하는 무료 오픈소스 AI 메모리 플랫폼입니다. 문서, 코드, 대화를 자체 호스팅 지식 그래프로 변환하여 에이전트가 검색하고 재사용할 수 있게 합니다.</p>

  <p><strong>전체 기능을 사용하려면 LLM API 키를 준비하세요.</strong><br />
  키가 없어도 CPU에서 작은 로컬 모델로 무료로 실행됩니다.</p>

  <p align="center">
  🌐 이 README는 다음 언어로도 제공됩니다:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-memory-demo.gif" alt="Cognee 플러그인이 동료의 충돌하는 변경과 온톨로지의 Queue 규칙을 드러내고, 이어서 온톨로지 편집기가 플러그인이 제안한 변경을 적용하는 Claude Code 세션" width="100%" />
</p>
</div>

**Cognee 뒤의 연구**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Cognee를 사용해야 할 때

- **회사 두뇌(Company Brain)를 구축하세요.** 문서, 대화, 티켓, 코드, 에이전트 작업을 공유 메모리로 가져오세요. 팀과 에이전트가 결정을 그 배후의 토론과 구현에 연결하도록 돕습니다. [Company Brain 둘러보기](https://www.cognee.ai/company-brain).
- **에이전트에 실행 간 메모리를 부여하세요.** 프로젝트 컨텍스트, 과거 결정, 수정 사항, 학습된 규칙을 유지합니다. 유용한 세션 교훈을 다른 세션이 검색할 수 있는 내구성 있는 지식으로 증류합니다. [에이전트 연결하기](#connect-your-agent).
- **에이전트를 귀하의 도메인에 근거하게 하세요.** 맞춤 데이터 모델과 온톨로지를 사용해 애플리케이션에 필요한 엔티티와 관계를 중심으로 메모리를 구조화합니다. [온톨로지 둘러보기](https://docs.cognee.ai/guides/ontology-support).

## 빠른 시작

몇 줄의 코드로 Cognee를 사용해 보세요. **Python 3.10–3.14**가 필요합니다.

### 1단계: Cognee 설치

**pip**, **uv** 또는 선호하는 Python 패키지 관리자를 사용하세요:

```bash
uv pip install cognee
```

### 2단계: LLM API 키 추가

실행하는 디렉터리에 `.env` 파일을 만들고 키를 넣습니다. 기본값은 OpenAI입니다:

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee는 임포트 시 `.env`를 읽으며 작업 디렉터리나 상위 디렉터리에서 찾습니다. 셸에서 `LLM_API_KEY`를 내보내도 됩니다.

어떤 제공자든 사용할 수 있습니다: Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter 및 기타 OpenAI 호환 엔드포인트. [LLM 제공자](https://docs.cognee.ai/setup-configuration/llm-providers)와 전체 [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template)을 참고하세요.

### 3단계: 파이프라인 실행

Cognee API는 네 가지 작업을 제공합니다 — `remember`, `recall`, `forget`, `improve`:

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

동일한 워크플로를 CLI에서도 사용할 수 있습니다:

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

로컬 UI를 열려면 `cognee-cli -ui`를 실행하세요. UI 런처에는 Node.js/npm이, MCP 서비스에는 Docker가 필요합니다. [로컬 UI 설정](https://docs.cognee.ai/cognee-cli/overview)을 참고하세요.

### 무료 대안: API 키 없이 실행

LLM 키가 없어도 Cognee는 CPU에서 실행되는 작은 모델로 기억을 구축하고 검색합니다. `gliner` extra를 설치하세요:

```bash
uv pip install "cognee[gliner]"
```

그런 다음 2단계를 건너뛰고 3단계 코드를 그대로 실행하세요. `LLM_API_KEY`가 없으면 동일한 `remember`와 `recall` 호출이 로컬 GLiNER 모델로 그래프를 추출하고 로컬 임베딩 모델로 임베딩합니다(둘 다 첫 사용 시 다운로드). 눈에 띄는 차이는 `recall`이 생성된 답변 대신 일치하는 구절을 반환한다는 점입니다.

키 없이 얻는 것: 텍스트 수집, 그래프 추출, 일치 구절 검색, 세션 저장. LLM에 의존하는 개선 단계는 자동으로 건너뜁니다. 키가 필요한 것: 생성된 답변과 비전·전사 모델이 필요한 미디어. 언제든 `LLM_API_KEY`를 추가하면 전체 파이프라인으로 전환됩니다.

번들된 GLiNER 추출기는 Cognee 소형 모델 파이프라인의 데모입니다. 더 높은 정확도와 넓은 레이블 범위를 갖춘 프로덕션 버전은 [문의해 주세요](mailto:social@cognee.ai).

### 번들 데모 살펴보기

모델을 내려받거나 키를 설정하지 않고 미리 구축된 그래프를 보려면:

```bash
cognee-cli demo
```

이 명령은 기본 `pip install cognee` 패키지로 동작합니다. 번들된 샘플 데이터를 불러와 키워드 검색을 실행합니다. 자신의 텍스트로 그래프를 만들려면 위의 빠른 시작을 사용하세요.

## Cognee 작동 방식

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="데이터 소스가 영구 메모리로 수집되고, 에이전트가 그로부터 검색하며, 각 세션의 기억은 세션 종료 시 영구 메모리로 다시 증류됩니다" width="100%">
</p>

에이전트는 배운 것을 Cognee에 저장하고, Cognee는 이를 처리·증류해 다음에 필요한 것을 돌려줍니다.

1. **저장.** `remember`는 문서, 대화, 코드, 데이터베이스 레코드와 에이전트가 작업 중 얻은 모든 것을 받습니다. `session_id`를 주면 먼저 빠른 세션 메모리에 기록됩니다.
2. **처리.** 수집 단계에서 텍스트는 엔티티·관계·검색 가능한 청크로, 코드는 심볼과 의존성 그래프로 바뀌어 데이터셋마다 하나의 영구 메모리에 담깁니다.
3. **증류.** 세션이 끝나면 `improve`가 그 안에서 일어난 일(질문, 답변, 교정)을 읽고 교훈을 영구 메모리에 기록하여, 다음 세션이 지난 세션에서 배운 것에서 시작하게 합니다.
4. **이해.** `recall`은 질문에 맞는 검색 전략을 골라 관련 그래프·벡터·코드 컨텍스트를 가져와 그대로 또는 생성된 답변으로 에이전트에 반환합니다.

Claude Code와 Codex 플러그인이 이 루프를 대신 수행합니다. 각 턴이 세션 메모리로 들어가고, 거기서 교훈이 증류되어 다음 세션 시작 시점과 일치하는 프롬프트에 다시 제공됩니다.

| 작업 | 하는 일 | 자세히 보기 |
| --- | --- | --- |
| `remember` | 콘텐츠나 코드를 영구 메모리에 저장하거나, 세션 ID가 제공되면 세션에 저장합니다. | [메모리 저장](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | 자동 라우팅 또는 선택한 검색 전략으로 컨텍스트와 답변을 검색합니다. | [메모리 쿼리](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | 메모리를 풍부하게 하고 피드백을 적용하며 세션 지식을 그래프로 연결합니다. | [메모리 개선](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | 특정 항목이나 데이터세트를 제거합니다. | [메모리 삭제](https://docs.cognee.ai/core-concepts/main-operations/forget) |

[아키텍처](https://docs.cognee.ai/core-concepts/architecture)와 [세션 수명 주기](https://docs.cognee.ai/core-concepts/sessions-and-caching)를 탐색하세요.

## 에이전트 연결하기

Claude Code 플러그인을 설치하세요:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

또는 Codex 플러그인을 설치하세요. 먼저 hooks를 활성화합니다. CLI로:

```bash
codex features enable hooks
```

또는 `~/.codex/config.toml`에서:

```toml
[features]
hooks = true
```

그런 다음 marketplace과 플러그인을 추가하세요:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

로컬 또는 원격 메모리를 구성하려면 [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) 또는 [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) 설정 가이드를 따르세요.

| 인터페이스 | 여기서 시작 |
| --- | --- |
| Claude Code 메모리 플러그인 | [플러그인 설치 및 구성](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Codex 메모리 플러그인 | [플러그인 설치 및 구성](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| OpenClaw 메모리 플러그인 | [`@cognee/cognee-openclaw` 설치](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline 및 기타 MCP 클라이언트 | [Cognee MCP 가이드](https://docs.cognee.ai/cognee-mcp/mcp-overview) 및 [서버 README](cognee-mcp/README.md) |
| Python 애플리케이션 | [Python API 참조](https://docs.cognee.ai/python-api) |
| TypeScript 애플리케이션 | [TypeScript SDK](https://docs.cognee.ai/typescript/getting-started) |
| Rust 애플리케이션 | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| HTTP를 사용하는 애플리케이션 | [REST API 참조](https://docs.cognee.ai/api-reference/introduction) |

에이전트 프레임워크, 플러그인, 소스 커넥터는 [통합 저장소](https://github.com/topoteretes/cognee-integrations)를 둘러보세요. 각 가이드는 설정과 메모리 캡처 동작을 설명합니다.

## 예제 탐색

- 텍스트, 코드, 세션 교훈으로 작은 Company Brain 구축: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- 데이터베이스, 티켓 내보내기, 문서로 Company Brain 구축(또는 샘플 회사 사용), UI에서 탐색하고 Claude Code 또는 Codex에서 쿼리: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- COGX 교환 형식으로 Mem0, Letta, Zep, Graphiti에서 [메모리 가져오기](https://docs.cognee.ai/examples/migrate-memory-systems).
- [로컬 Ollama 모델](https://docs.cognee.ai/guides/local-ollama)(로컬 임베딩 모델 포함)로 실행.
- [지식 그래프 시각화](https://docs.cognee.ai/guides/graph-visualization) 및 연결 검사.
- 수집, 세션, 피드백, 맞춤 파이프라인에 대한 실행 가능한 예제: [examples/README.md](examples/README.md).
- Docker Compose로 사전 구축 API 실행: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) 또는 [배포 템플릿](distributed/deploy/README.md) 사용.
- [커뮤니티 어댑터와 애드온 탐색](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Cognee 배포

사전 구축 이미지를 사용한 로컬 API 데모는 [최소 Docker Compose 가이드](docs/minimal-docker-compose.md)를 따르세요. 영구 볼륨 구성이 포함되어 있고 단일 사용자 데모 설정을 설명합니다. 또는 이미지를 직접 실행하세요:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false`는 단일 사용자/로컬 상태입니다. 이것이 없으면 API는 기본적으로 다중 테넌트 모드이며 모든 `/api/v1` 호출에 인증된 사용자가 필요합니다. 인증을 유지하려면 `DEFAULT_USER_PASSWORD`를 설정해 기본 계정이 로그인할 수 있게 하세요([compose 가이드](docs/minimal-docker-compose.md) 참조). `--rm`은 종료 시 컨테이너 로컬 데이터를 삭제한다는 점에 유의하세요. 명명 볼륨 `-v cognee_storage:/cognee-storage`는 실행 간 메모리를 유지합니다.

소스 체크아웃에서 API, UI, MCP 서버를 실행하려면 이 저장소를 클론하고 디렉터리로 이동한 뒤 [`.env.template`](.env.template)을 `.env`로 복사하고 제공업체를 구성하세요. 그런 다음 실행:

```bash
docker compose --profile ui --profile mcp up
```

기본 포트는 API **8000**, UI **3000**, MCP **8001**입니다. 로컬 데모를 넘어서는 배포에서는 [권한 가이드](https://docs.cognee.ai/setup-configuration/permissions)와 [배포 템플릿](distributed/deploy/README.md)을 사용해 인증, 영구 스토리지, 호환 백엔드를 구성하세요. [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview)는 관리형 옵션을 제공합니다.

`cognee/cognee` 이미지에는 GLiNER 런타임이 포함되어 있어 [무료 로컬 대안](#free-alternative-run-without-an-api-key)이 Docker에서도 동작합니다. `LLM_API_KEY`를 설정하지 않으면 로컬 추출·임베딩 모델이 첫 사용 시 다운로드됩니다.

## 전체 메모리 레이어를 Postgres에서 실행

그래프 메모리는 전통적으로 스택 운영을 의미합니다. 관계용 그래프 데이터베이스, 임베딩용 벡터 데이터베이스, 세션용 Redis, 메타데이터용 관계형 데이터베이스를 에이전트가 무언가를 기억하기 전에 모두 배포하고 보안을 설정하고 비용을 지불해야 합니다. cognee 1.0부터 전체 메모리 레이어를 단일 Postgres 인스턴스에서 실행할 수 있습니다.

> **⚠️ 경고:** Postgres를 그래프 스토어로 사용하는 것은 현재 데모 기능으로 출시되었습니다. 프로덕션 준비 버전은 라이선스 제품으로 제공됩니다. 데모를 사용해 관계형 메타데이터, PGVector, 그래프 상태를 하나의 Postgres 서비스에서 함께 유지하세요.

<a id="benchmarks"></a>

## 벤치마크 및 연구

[BEAM 평가](cognee/eval_framework/beam/REPORT.md)는 합성된 긴 컨텍스트 대화와 LLM 심사관을 사용해 대화 메모리를 측정합니다. 보고된 실행은 벤치마크별 데이터 형식, 프롬프트, 검색 구성으로 Cognee의 메모리 구성 요소를 사용합니다.

| BEAM 컨텍스트 | 보고 점수(0–1) | 범위 |
| --- | --- | --- |
| 100K 토큰 | **0.79** | 고정 하이브리드 검색; 보류된 하나의 대화에서 20개 질문에 대해 4라운드 평가. |
| 10M 토큰 | **0.67** | 탐색적 결과; 질문 유형 라우팅을 동일한 질문 세트에서 선택하고 채점했으며 5라운드 평균. |

두 설정은 서로 다른 대화, 수집 모델, 검색 선택 절차를 사용합니다. 이 점수를 다른 시스템과 비교하기 전에 [방법론, 모델, 한계, 재현 지침](cognee/eval_framework/beam/REPORT.md)을 읽으세요. 보고서는 분산 10M 수집에 남아 있는 재현 격차도 문서화합니다.

Cognee 검색의 연구 배경은 [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410)(Santi 등, 2026)를 참고하세요. 그래프 구조를 오프라인에서 임베딩에 녹여, 쿼리 시점에 그래프를 건드리지 않고도 중간 엔티티를 거쳐 연결된 증거를 벡터 검색으로 찾아냅니다. 그래프/LLM 인터페이스에 대해서는 [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)(Markovic 등, 2025)을 보세요.

## 최신 소식

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — 스토리지 백엔드 및 통합 안정성](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)**(2026년 12월 4일): Azure Blob Storage 백엔드, 더 안전한 Postgres 그래프 마이그레이션, 더 안정적인 Slack·Asana 커넥터. **호환성 깨짐:** 객체 스토리지에 호스팅된 데이터베이스는 LanceDB와 서버형 데이터베이스로 제한됩니다.
- **[v1.6.11 — 검색 및 커넥터 개선](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)**(2026년 11월 26일): Granola 커넥터, 이벤트 루프 밖으로 분리된 BROAD 검색, 로컬 임베딩 기본값 `pplx-embed-v1-0.6b`, 견고해진 텍스트 인코딩 처리, 워커 프로세스 간 파이프라인 샤딩.
- **[v1.6.10 — 안정성과 관측성](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)**(2026년 11월 18일): 데이터셋별 Postgres 연결 풀 상한, 호출자 메타데이터를 포함한 중첩 LLM 호출 기록, 더 엄격한 청크 검증.
- **[v1.6.0 — 키 없는 워크플로](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**(2026년 9월 18일): 클라우드 LLM 키 없이 로컬 모델로 텍스트 기억을 구축하고 검색. LLM이 구성되지 않으면 LLM 의존 개선 단계는 자동으로 건너뜁니다.

## 커뮤니티 및 지원

### 기여
커뮤니티 기여를 환영합니다! 여러분의 의견은 Cognee를 모두에게 더 좋게 만듭니다. 시작하려면 [`CONTRIBUTING.md`](CONTRIBUTING.md)를 참조하세요.

### 행동 강령

포용적이고 존중하는 커뮤니티를 육성하기 위해 노력합니다. 가이드라인은 [행동 강령](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)을 읽어보세요.

## 연구 및 인용

Cognee 뒤의 연구를 다룬 두 편의 논문이 있습니다. 첫 번째는 그래프 구조를 임베딩에 녹여 일반 벡터 검색으로 중간 엔티티를 거친 증거를 찾게 합니다:

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

두 번째는 LLM 추론을 위한 지식 그래프 최적화에 관한 것입니다:

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
