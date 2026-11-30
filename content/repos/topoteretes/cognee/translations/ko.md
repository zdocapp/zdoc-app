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

  <p><strong>로컬에서 무료로 실행 — API 키가 필요 없습니다.</strong><br />
  CPU를 사용하는 무료 소형 모델에 의존합니다.</p>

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
  <img src="assets/cognee-demo.gif" alt="Cognee 데모" width="80%" />
</p>
</div>

📄 연구 논문 읽기: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic et al., 2025

## Cognee를 사용해야 할 때

- **회사 두뇌(Company Brain)를 구축하세요.** 문서, 대화, 티켓, 코드, 에이전트 작업을 공유 메모리로 가져오세요. 팀과 에이전트가 결정을 그 배후의 토론과 구현에 연결하도록 돕습니다. [Company Brain 둘러보기](https://www.cognee.ai/company-brain).
- **에이전트에 실행 간 메모리를 부여하세요.** 프로젝트 컨텍스트, 과거 결정, 수정 사항, 학습된 규칙을 유지합니다. 유용한 세션 교훈을 다른 세션이 검색할 수 있는 내구성 있는 지식으로 증류합니다. [에이전트 연결하기](#connect-your-agent).
- **에이전트를 귀하의 도메인에 근거하게 하세요.** 맞춤 데이터 모델과 온톨로지를 사용해 애플리케이션에 필요한 엔티티와 관계를 중심으로 메모리를 구조화합니다. [온톨로지 둘러보기](https://docs.cognee.ai/guides/ontology-support).

## 시작점 선택

| 하고 싶은 일 | 여기서 시작 |
| --- | --- |
| LLM 없이 메모리 구축 | [로컬 Python 빠른 시작](#run-locally-without-an-llm) |
| 모델 다운로드 없이 사전 구축 그래프 탐색 | [번들 데모](#explore-the-bundled-demo) |
| 로컬 또는 호스팅 LLM으로 답변 생성 | [선택적 LLM 설정](#optional-configure-the-llm) |
| 기존 에이전트에 메모리 부여 | [플러그인과 MCP](#connect-your-agent) |
| 내 인프라에서 Cognee 실행 | [배포 옵션](#deploy-cognee) |
| 관리형 서비스 사용 | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## 빠른 시작

**Python 3.10–3.14**가 필요합니다.

**1. Cognee 설치** — **pip**, **uv** 또는 선호하는 Python 패키지 관리자를 사용하세요. `gliner` extra는 LLM 키가 구성되지 않았을 때 사용되는 로컬 추출 모델을 가져옵니다:

```bash
uv pip install "cognee[gliner]"
```

### LLM 없이 로컬에서 실행

**2. 메모리를 구축하고 쿼리하세요.** LLM 키가 구성되지 않은 경우 Cognee는 로컬 GLiNER 모델로 그래프를 추출하고 로컬 임베딩 모델로 임베딩하며, 둘 다 첫 사용 시 다운로드됩니다.

이것을 `quickstart.py`로 저장하고 구식 방식을 선호하면 `python quickstart.py`를 실행하거나 LLM에 시키세요:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

동일한 워크플로는 CLI에서도 사용할 수 있습니다:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

텍스트 수집, 검색, 세션 저장은 LLM 없이 작동합니다. LLM에 의존하는 개선 단계는 자동으로 건너뜁니다.

비전 또는 전사 모델이 필요한 생성 답변과 미디어 처리에는 추가 LLM 구성이 필요합니다.

번들 GLiNER 추출기는 Cognee 소형 모델 파이프라인의 데모입니다. 정확도가 더 높고 레이블 커버리지가 넓은 프로덕션 준비 버전은 [문의하세요](mailto:social@cognee.ai).

### 선택 사항: LLM 구성

**3. LLM을 추가**하면 검색된 문단 대신 생성된 답변을 얻을 수 있습니다:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
또는 [템플릿](https://github.com/topoteretes/cognee/blob/main/.env.template)을 사용해 `.env` 파일을 만드세요.

키가 설정되면 Cognee는 언어 모델과 임베딩에 OpenAI를 사용하고, 처리와 생성 답변은 제공업체 호출을 수행합니다. 다른 설정은 [설치](https://docs.cognee.ai/getting-started/installation), [다른 제공업체](https://docs.cognee.ai/setup-configuration/llm-providers), 또는 [로컬 Ollama 모델](https://docs.cognee.ai/guides/local-ollama)을 참조하세요.



### 번들 데모 탐색

추출 또는 임베딩 모델을 다운로드하지 않고 사전 구축 그래프를 탐색하려면:

```bash
cognee-cli demo
```

이 명령은 기본 `pip install cognee` 패키지에서 작동합니다. 번들 샘플 데이터를 로드하고 API 키 없이 키워드 검색을 실행합니다. 자신의 텍스트에서 그래프를 구축하려면 위의 로컬 빠른 시작을 사용하세요.



## Cognee 작동 방식

Cognee는 다양한 소스에서 연결된 메모리를 구축합니다. 텍스트는 엔티티, 관계, 검색 가능한 청크가 되고, 코드는 기호와 의존성의 그래프가 됩니다. 세션 증류는 승인된 교훈을 영구 메모리로 정리합니다.

<p align="center">
  <img src="assets/remember.svg" alt="텍스트, 코드, 세션 지침이 각 수집 경로를 따라 영구적인 Cognee 메모리로 들어가는 모습" width="100%">
</p>

쿼리 시 검색이 관련 그래프, 벡터 또는 코드 컨텍스트를 선택합니다. 애플리케이션은 검색된 증거를 검사하고 이를 사용해 질문에 답하거나 에이전트 작업을 계속할 수 있습니다.

<p align="center">
  <img src="assets/recall.svg" alt="Recall이 에이전트의 다음 작업을 위해 문서 사실, 코드 기호, 학습된 릴리스 규칙을 검색하는 모습" width="100%">
</p>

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

UI에서 로컬 설치를 검사하려면:

```bash
cognee-cli -ui
```

UI 런처에는 Node.js/npm이 필요하고, MCP 서비스에는 Docker가 필요합니다. [로컬 UI 설정](https://docs.cognee.ai/cognee-cli/overview)을 참조하세요.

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

`cognee/cognee` 이미지에는 GLiNER 런타임이 내장되어 있어 Docker에서 LLM 키 없이 텍스트 수집과 검색이 작동합니다. 로컬 추출 및 임베딩 모델은 첫 사용 시 다운로드됩니다. 생성 답변이 필요하면 위와 같이 `LLM_API_KEY`를 설정하세요.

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

Cognee 그래프/LLM 인터페이스 배후의 연구는 [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)(Markovic et al., 2025)를 참조하세요.

## 최신 소식

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Google 동기화 및 시각화](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)**(2026년 9월 24일): Google Drive 및 Gmail OAuth 커넥터가 SDK에 번들됨, 대형 그래프용 `/visualize/json`이 청크로 스트리밍됨, GLiNER 설치 프로그램이 이벤트 루프에서 이동되었고 첫 사용 시 CPU torch가 설치됨.
- 문서 `external_metadata`가 모든 청크에 스탬프되고 하이브리드 검색에 표시됩니다. **Breaking:** `dlt`가 이제 핵심 의존성입니다. 의존성을 수동으로 관리하는 경우 설치되어 있는지 확인하세요.
- **[v1.6.0 — 키 없는 워크플로 및 파이프라인 안정성](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**(2026년 9월 18일): 클라우드 LLM 키 없이 로컬 모델로 텍스트 메모리를 구축하고 검색; LLM이 구성되지 않은 경우 LLM 의존 개선 단계가 건너뛰어지고, 파이프라인 복구가 충돌 후 완료된 문서를 보존합니다.


## 커뮤니티 및 지원

### 기여
커뮤니티 기여를 환영합니다! 여러분의 의견은 Cognee를 모두에게 더 좋게 만듭니다. 시작하려면 [`CONTRIBUTING.md`](CONTRIBUTING.md)를 참조하세요.

### 행동 강령

포용적이고 존중하는 커뮤니티를 육성하기 위해 노력합니다. 가이드라인은 [행동 강령](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)을 읽어보세요.

## 연구 및 인용

LLM 추론을 위한 지식 그래프 최적화에 관한 연구 논문을 최근 발표했습니다:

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
