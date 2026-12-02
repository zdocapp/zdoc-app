<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill은 AI 에이전트를 위한 로컬 다중 공급자 검색 오케스트레이션 CLI입니다.

또 하나의 챗봇 답변 엔진이 되려는 것이 아닙니다. 이 도구의 역할은 근거(evidence)를 수집하는 것입니다. 여러 공급자에서 검색하고, 가능한 경우 원본 페이지를 가져오며, URL 중복을 제거하고, 출처를 점수화하고, 단순 충돌을 표시하여 에이전트가 출처가 있는 답변을 작성하는 데 사용할 수 있는 안정적인 JSON 번들을 반환합니다.

이 프로젝트는 자체 완결형입니다. 저장소 루트에 `SKILL.md`가 포함되어 있으므로 설정 후 저장소 자체가 스킬 디렉터리가 됩니다.

스킬 디렉터리 설치는 Python 패키지 설치와 별개입니다. 스킬 디렉터리에는 소스 트리가 포함되어 있지만 Python은 Codex 스킬 디렉터리를 자동으로 가져오지 않습니다. 에이전트용 명령은 스킬 루트에서 `python aisearch.py ...`로 실행해야 하며, `python -m aisearch ...`는 `python -m pip install -e .`로 패키지가 설치된 환경용입니다.

## 왜 필요한가

AI 에이전트는 최신 외부 정보가 필요한 경우가 많지만, 단순 웹 검색만으로는 충분하지 않습니다. 검색 스니펫은 오래되었거나 중복되었거나 공급자 편향이 있거나 모델이 생성한 것일 수 있습니다. 이 프로젝트는 검색(retrieval)과 종합(synthesis)을 분리합니다.

핵심 아이디어는 간단합니다:

1. 쿼리를 계획합니다.
2. 사용 가능한 최상의 공급자를 통해 검색합니다.
3. 가능한 경우 원본 출처를 가져옵니다.
4. 관련성, 최신성, 권위성 및 공급자 신호를 기준으로 근거를 점수화합니다.
5. 산문이 아닌 JSON을 반환합니다.

최종 답변에 대한 책임은 여전히 에이전트에게 있습니다. `aisearch`는 그 아래의 근거 계층을 제공합니다.

## 주요 기능

- Tavily, Brave, Exa, Jina, Perplexity를 통한 다중 공급자 검색.
- Firecrawl, Jina, Tavily, Exa 및 선택적 MinerU를 통한 원본 페이지 가져오기.
- 사실, 상태, 비교, 튜토리얼, 탐색, 뉴스, 리소스, 기술, 학술 및 URL 입력에 대한 쿼리 의도 감지.
- 프로필 기반 검색 예산: `quick`, `balanced`, `deep`.
- URL 정규화 및 중복 제거.
- 키워드, 최신성, 권위성, 도메인 부스트, 공급자 신호 및 가져오기 보너스를 활용한 출처 점수화.
- 출처 간 단순 연도 불일치에 대한 충돌 감지.
- GitHub 이슈/PR 스레드 참조 추출.
- 후속 에이전트를 위한 안정적인 JSON 출력.

Perplexity는 `ai_synthesis`로 취급됩니다. 단서를 제공할 수는 있지만, 그 자체만으로는 높은 신뢰도의 주장에 충분하지 않습니다.

## 공급자

| 공급자 | 검색 | 가져오기 | 비고 |
|---|---:|---:|---|
| Tavily | 예 | 예 | 일반 웹 및 최신성에 민감한 쿼리. |
| Brave | 예 | 아니오 | 광범위한 웹 검색. |
| Exa | 예 | 예 | 기술, 시맨틱, 학술 및 리소스 탐색. |
| Firecrawl | 아니오 | 예 | 페이지 스크래핑 폴백. |
| Jina | 예 | 예 | 검색에는 `JINA_API_KEY`가 필요하며, 가져오기는 키 없이 실행 가능. |
| Perplexity | 예 | 아니오 | AI 종합 전용; 단서로 취급됨. |
| MinerU | 아니오 | 예 | 접근 장벽이 높은 페이지를 위한 선택적 폴백. |

공급자 키가 누락되어도 허용됩니다. 자격 증명이 없는 공급자는 인증 없는 액세스를 지원하지 않는 한 건너뜁니다.

## 프로젝트 구조

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

모듈 수준 설계는 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)를 참조하세요.

## 설치

Python 3.11 이상이 필요합니다.

스킬로 사용하는 경우:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

개발 및 테스트용:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

macOS 또는 Linux의 경우:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e`는 편집 가능 설치(editable install)를 의미합니다. 로컬 소스 트리를 Python 환경에 연결하여 코드 변경 사항이 즉시 적용되도록 합니다. `[dev]`는 `pytest`와 같은 개발 종속성만 추가합니다.

에이전트 스킬로 사용할 때는 심(shim)을 통해 저장소 루트에서 실행하세요:

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

여전히 환경에 `pyproject.toml`의 Python 종속성이 필요합니다.

사용하려는 키만 입력하세요. 템플릿은 목적별로 변수를 그룹화하며 모든 공급자 키를 선택 사항으로 표시합니다:

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

로컬 공급자 상태 확인:

```bash
python aisearch.py doctor
```

## 스킬로 사용하기

이 저장소에는 루트에 `SKILL.md`가 있습니다. 저장소를 복제하고 Python 종속성을 설치한 후, 에이전트는 저장소 자체를 스킬 디렉터리로 사용할 수 있습니다. `aisearch.py`가 로컬 소스 트리와 `.env`를 로드할 수 있도록 에이전트는 해당 스킬 루트에서 명령을 실행해야 합니다.

최소 작동 흐름:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

그런 다음 이 저장소를 에이전트의 스킬 시스템에 노출하세요.

`SKILL.md`만 설치하지 말고 전체 저장소 디렉터리를 설치하세요. 스킬은 로컬 CLI를 호출하므로 바로 옆에 소스 트리와 `.env`가 필요합니다.

Cursor, Claude Code 및 Codex 설치 경로는 [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md)를 참조하세요.

## CLI 사용법

전체 리서치 실행:

```bash
python aisearch.py research --query "latest Python release" --format json
```

명시적 점수 부스트로 비교 쿼리 실행:

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

GitHub 이슈를 조사하고 스레드 참조 추출:

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

가져오기 및 검증 없이 검색만 실행:

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

단일 URL 가져오기:

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## 리서치 옵션

프로필은 비용과 깊이를 제어합니다:

| 프로필 | 동작 |
|---|---|
| `quick` | 더 적은 공급자, 상위 2개 가져오기. |
| `balanced` | 기본값, 최대 4개 검색 공급자, 상위 5개 가져오기. |
| `deep` | 더 넓은 공급자 사용, 상위 10개 가져오기. |

유용한 옵션:

| 옵션 | 의미 |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | 자동 의도 감지를 재정의합니다. |
| `--domain-boost github.com,docs.example.com` | 선택한 도메인의 권위 점수를 높입니다. |
| `--thread-depth 0|1|2|3` | 스레드 참조를 추적합니다. |
| `--max-thread-fetches 3` | 스레드 가져오기를 제한합니다. |
| `--content-fallback auto|off|mineru` | 폴백 추출을 제어합니다. |

의도는 쿼리 확장, 공급자 라우팅, 최신성 처리 및 출처 점수화에 영향을 줍니다.

## 출력 계약

`research`는 다음과 같은 최상위 구조의 JSON을 반환합니다:

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

주요 필드:

| 필드 | 의미 |
|---|---|
| `plan` | 감지된 의도, 생성된 쿼리 관점, 최신성 및 예산. |
| `sources` | 중복 제거된 근거 후보. 스니펫보다 가져온 출처를 우선합니다. |
| `claims` | 에이전트를 위한 최소 근거 요약. 최종 산문이 아닙니다. |
| `conflicts` | 감지된 단순 출처 충돌. |
| `thread_refs` | GitHub 이슈, PR 또는 스레드형 페이지에서 찾은 참조. 가져오기 전까지 단서로 취급합니다. |
| `content_artifacts` | MinerU와 같은 폴백 추출기의 추적 가능한 출력. |
| `provider_runs` | 공급자별 상태, 소요 시간 및 오류. |

## 답변 진단

에이전트가 이 스킬을 사용할 때 최종 답변은 `provider_runs`에서 생성된 중국어 진단 블록으로 시작해야 합니다. 예:

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

사용 가능한 근거를 반환한 공급자가 없으면 에이전트는 답변하기 전에 이를 명시적으로 밝혀야 합니다:

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

이는 의도된 동작입니다. 누락된 키, 만료된 키, 공급자 장애 및 빈 검색 결과를 사용자에게 투명하게 보여줍니다.

## 설계 원칙

- 근거 우선. CLI는 최종 답변을 작성하는 대신 구조화된 데이터를 반환합니다.
- 공급자 장애는 격리됩니다. 하나의 공급자가 실패해도 전체 실행이 실패하지 않습니다.
- AI 종합은 증명이 아닙니다. 모델이 생성한 검색 출력은 단서로 취급됩니다.
- 출처 가져오기가 중요합니다. 스니펫도 유용하지만 가져온 페이지가 더 큰 가중치를 갖습니다.
- 계약은 안정적으로 유지됩니다. 가능하면 새 필드는 추가형(additive)이어야 합니다.
- 루트 `SKILL.md`가 유일한 공식 스킬 진입점입니다.

## 테스트

```bash
python -m pytest
```

테스트 스위트는 플래너 라우팅, 공급자 페이로드, 리더 폴백, 검증, CLI 동작, 점수화 및 스레드 참조 추출을 다룹니다.

라이브 공급자 테스트는 기본적으로 활성화되어 있지 않습니다. 실제 API 검사를 추가할 때만 사용하세요:

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell:

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## 현재 제한 사항

- 충돌 감지는 의도적으로 단순합니다. 명백한 연도 불일치는 잡아내지만 주장 수준의 완전한 모순까지는 다루지 않습니다.
- MinerU 지원은 선택 사항이며 유효한 `MINERU_API_TOKEN`에 의존합니다.
- 스레드 추출은 GitHub 이슈/PR 참조를 우선으로 합니다. HN, Reddit, V2EX 및 일반 페이지는 더 가벼운 URL/참조 추출을 사용합니다.
- 출력은 에이전트용으로 설계되었습니다. 기본적으로 사람이 읽기 위한 보고서는 아닙니다.
