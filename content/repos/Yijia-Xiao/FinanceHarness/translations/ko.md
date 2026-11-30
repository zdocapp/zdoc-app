<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness: 자율형 금융 심층 리서치 프레임워크

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="FinanceHarness 스택: 오케스트레이션, 기능, 도구, 런타임 및 모델 서빙" width="100%">
  </a>
</p>

## 개요

**FinanceHarness는 자율형 금융 심층 리서치 프레임워크입니다.** 질문을 던지면 FinanceHarness가 계획을 세우고, 근거를 수집하며, 분석을 실행한 뒤 인용이 포함된 보고서를 작성합니다.

- **리서치 및 연산.** 웹 검색과 읽기, 기업 및 시장 데이터 수집은 물론, 추측이 아닌 수집된 데이터를 바탕으로 가치평가와 리스크를 계산합니다.
- **참조 체이닝(Reference-chaining).** 한 도구의 출력이 참조(`prev:<call_id>.<path>`)를 통해 다음 도구로 전달되므로, 가격 시계열 데이터를 다시 입력하지 않고도 상관관계를 계산할 수 있습니다.
- **점진적 공개(Progressive disclosure).** 핵심 루프만 프롬프트에 유지되고 나머지는 카탈로그에 대기하다가 요청 시 로드되므로, 사용하기 전까지는 폭넓은 기능에 따른 비용이 들지 않습니다.
- **코드 없이 확장 가능.** `SKILL.md` 파일 하나로 기존 도구들을 재사용 가능한 워크플로우로 조합합니다. 파일을 넣기만 하면 자동으로 검색됩니다.
- **근거 기반.** 모든 수치는 해당 수치가 도출된 도구나 출처로 역추적할 수 있습니다.

## 시작하기

### 사전 요구 사항

FinanceHarness에는 [`uv`](https://docs.astral.sh/uv/) 가 필요합니다:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 설치

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

소스 체크아웃 환경에서는 `uv sync` 로 환경을 설정하고 `uv run python main.py ...` (또는 `uv run fh ...`)로 설치 없이 동일한 CLI를 실행할 수 있습니다.

### 백본 구성

백본은 이를 제공하는 제공자 또는 런타임의 이름을 따서 명명됩니다. 기본값은 `gemini` (API 키만 필요한 클라우드 백본)입니다. 사용 중인 머신에 맞는 백본을 구성하세요:

| 백본 | 제공 모델 | 인프라 | 필요 항목 |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | 클라우드 | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | 클라우드 | `OPENAI_API_KEY` |
| `qwen` | Qwen (오픈 웨이트) | GPU 서버 | 로컬 vLLM 스택 |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

실행마다 `--profile NAME` 으로 백본을 선택하거나 `FH_PROFILE` 또는 `providers.json` (아래 참조)에서 기본값을 설정하세요.

### 구성 파일

기본값은 내장되어 있으므로 파일이 없어도 동작합니다. 변경하려면 `~/.financeharness/` (또는 `FH_CONFIG_DIR` 로 지정된 디렉터리)에 해당 파일을 두세요. 설치된 버전과 소스 체크아웃 모두 동일하게 작동합니다. 각 설정은 내장 기본값, 파일, 환경 변수 순으로 읽히며 나중 값이 우선 적용됩니다.

`providers.json` 은 기본 백본을 설정하고 프로필을 변경하거나 추가합니다:

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` 은 실행 제한과 페이지 읽기를 설정합니다. 변경하려는 키만 작성하면 됩니다:

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`: 리더로 전송되는 페이지의 문자 수입니다. `null` (기본값)은 리더의 컨텍스트 윈도우(프로필의 `context_window`, 없으면 `recovery.context_window`)에 맞게 크기를 조정합니다.
- `fetch.sec_user_agent` (또는 `FH_SEC_USER_AGENT`): sec.gov로 전송되는 User-Agent입니다. SEC는 자동화된 클라이언트에 이름과 연락처 이메일을 요구합니다.

사용할 수 없는 `runtime.json` 은 전체가 무시됩니다. 유효하지 않은 프로필은 건너뛰며, 내장 프로필을 재정의하는 경우 내장 프로필이 유지됩니다. 각 경우 stderr에 경고가 한 번 출력됩니다. `runtime.json` 의 섹션과 기본값은 [`financeharness/runtime/config.py`](financeharness/runtime/config.py) 의 모델입니다.

### 실행

단발성 리서치입니다. 인용이 포함된 보고서는 stdout으로, 진행 상황은 stderr로 출력되므로 stdout을 파이프로 연결할 수 있습니다:

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

옵션: `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. 에이전트가 답변을 생성하면 종료 코드는 `0`, 그렇지 않으면 `1` 입니다.

### 모드

모드는 고정된 도구 레지스트리 위에서 동작하는 프롬프트 변형이므로, 모드를 전환해도 궤적이 끊기지 않습니다. `--mode` 로 설정합니다.

| 모드 | 초점 |
|---|---|
| `auto` | 전체 툴킷 사용; 에이전트가 결정 |
| `research` | 웹 우선 심층 리서치 |
| `analytical` | 수치 우선: 데이터 및 가치평가 도구 중심, 웹은 맥락 보완용 |

`-p` 단발성 실행의 기본값은 `research` 입니다.

## 도구

7개 도구는 항상 표시되며, 나머지는 카탈로그에 대기하다가 필요할 때 `load_tool` 로 로드됩니다.

| 그룹 | 도구 |
|---|---|
| **웹 리서치** | `search`, `visit`, `compose_citations` |
| **핵심** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **주식 데이터** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **시장 데이터** | `data_market_rates`, `data_market_indices` |
| **옵션 데이터** | `data_options_chain` |
| **가치평가** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **리스크** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **옵션** | `compute_options_black_scholes`, `compute_options_implied_vol` |

기업, 시장 및 옵션 체인 데이터는 `yfinance` 를 통해 수집됩니다. 옵션 호가는 지연 데이터이며 그릭스(Greeks)를 포함하지 않으므로 옵션 도구가 이를 계산합니다. `data_equity_prices` 는 거래 당시의 `close` 와 배당이 반영된 `adj_close` 를 반환합니다. 리스크 도구는 `bars` 전체를 받아 날짜별로 시계열을 맞추고 `adj_close` 를 읽습니다.

## 스킬로 확장하기

**스킬(skill)** 은 코드 없이 기존 도구들을 재사용 가능한 워크플로우로 오케스트레이션하는 `SKILL.md` (YAML 프런트매터 + 마크다운 본문)입니다. 모델은 작업에 적합할 때 `load_skill` 로 스킬을 로드합니다. 기본 포함 목록:

| 스킬 | 기능 |
|---|---|
| `ticker-snapshot` | 단일 종목의 빠른 구조화 개요(기본 정보, 비율, 주가/추세). |
| `dcf-valuation` | DCF 기반 내재가치: 펀더멘털 → CAPM/WACC → 추정 및 할인. |
| `relative-valuation` | 동종 업계 중앙값 멀티플을 기업에 적용한 내재 가치 범위 산출. |
| `consensus-check` | 웹 정보로 교차 검증된 셀사이드 의견(목표가, 추정치, 투자의견). |
| `equity-deep-dive` | 전체 워크플로우: 정성적 분석 + 펀더멘털 + DCF + 비교기업 + 컨센서스. |
| `options-pricing` | 옵션 체인, 무위험 이자율 및 실현 변동성을 바탕으로 시장 가격 대비 Black-Scholes 가격, 그릭스 및 내재 변동성 계산. |

탐색은 우선순위 오름차순으로 실행됩니다: 내장 `financeharness/skills/` → 프로젝트 `./skills/` → `FH_SKILLS_DIR`. 프로젝트 스킬은 같은 이름의 내장 스킬을 덮어쓰며, 형식이 잘못된 스킬은 치명적 오류를 일으키지 않고 건너뜁니다.

## HTTP + SSE 서비스(선택 사항)

이 패키지는 원격 클라이언트나 프로그래밍 방식 사용을 위한 HTTP+SSE 서비스도 함께 제공하며, CLI와는 완전히 분리되어 있습니다:

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## 벤치마크

**FinanceGym** 벤치마크와 리더보드는 [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness) 에서 관리됩니다.

## 인용

*FinanceHarness*가 도움이 되었다면 논문을 인용해 주세요.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
