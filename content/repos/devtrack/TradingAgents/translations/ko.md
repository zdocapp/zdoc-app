<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: 멀티 에이전트 LLM 금융 트레이딩 프레임워크

> 🎉 **TradingAgents**가 공식 출시되었습니다! 본 프로젝트에 대해 많은 문의를 주셨으며, 커뮤니티 여러분의 뜨거운 성원에 진심으로 감사드립니다.
>
> 이에 프레임워크를 전면 오픈소스로 공개하기로 결정했습니다. 여러분과 함께 영향력 있는 프로젝트를 만들어 나가기를 기대합니다!

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#tradingagents-프레임워크) | ⚡ [설치 및 CLI](#설치-및-cli) | 🎬 [데모](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [패키지 사용법](#tradingagents-패키지) | 🤝 [기여하기](#기여하기) | 📄 [인용](#인용)

</div>

## TradingAgents 프레임워크

TradingAgents는 실제 금융 트레이딩 회사의 역학을 그대로 반영한 멀티 에이전트 트레이딩 프레임워크입니다. 기본적 분석가, 센티멘트 전문가, 기술적 분석가부터 트레이더, 리스크 관리 팀에 이르기까지 특화된 LLM 기반 에이전트들을 배치하여, 플랫폼이 시장 상황을 협업적으로 평가하고 트레이딩 의사결정을 내립니다. 또한 이러한 에이전트들은 최적의 전략을 도출하기 위해 역동적인 토론을 진행합니다.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> TradingAgents 프레임워크는 연구 목적으로 설계되었습니다. 트레이딩 성과는 선택한 기반 언어 모델, 모델 온도(temperature), 거래 기간, 데이터 품질 및 기타 비결정적 요인 등 다양한 요소에 따라 달라질 수 있습니다. [금융, 투자 또는 트레이딩 자문을 목적으로 하지 않습니다.](https://tauric.ai/disclaimer/)

이 프레임워크는 복잡한 트레이딩 작업을 전문화된 역할로 분해합니다. 이를 통해 시스템은 시장 분석과 의사결정에 있어 견고하고 확장 가능한 접근 방식을 달성합니다.

### 애널리스트 팀
- 기본적 분석가(Fundamentals Analyst): 기업의 재무 상태와 성과 지표를 평가하여 내재 가치와 잠재적 위험 신호를 식별합니다.
- 센티멘트 분석가(Sentiment Analyst): 감성 점수 알고리즘을 사용해 소셜 미디어와 대중의 심리를 분석하여 단기 시장 분위기를 파악합니다.
- 뉴스 분석가(News Analyst): 글로벌 뉴스와 거시경제 지표를 모니터링하고, 이벤트가 시장 상황에 미치는 영향을 해석합니다.
- 기술적 분석가(Technical Analyst): MACD, RSI와 같은 기술적 지표를 활용하여 거래 패턴을 감지하고 가격 움직임을 예측합니다.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 리서처 팀
- 강세(bullish) 및 약세(bearish) 관점의 리서처들로 구성되어 애널리스트 팀이 제공한 인사이트를 비판적으로 평가합니다. 구조화된 토론을 통해 잠재적 수익과 내재된 리스크 간의 균형을 맞춥니다.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 트레이더 에이전트
- 애널리스트와 리서처의 보고서를 종합하여 정보에 기반한 트레이딩 결정을 내립니다. 포괄적인 시장 인사이트를 바탕으로 거래 시점과 규모를 결정합니다.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 리스크 관리 및 포트폴리오 매니저
- 시장 변동성, 유동성 및 기타 리스크 요인을 평가하여 포트폴리오 리스크를 지속적으로 점검합니다. 리스크 관리 팀은 트레이딩 전략을 평가 및 조정하고 최종 결정을 위해 포트폴리오 매니저에게 평가 보고서를 제출합니다.
- 포트폴리오 매니저는 거래 제안을 승인하거나 거절합니다. 승인되면 주문이 시뮬레이션 거래소로 전송되어 체결됩니다.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 설치 및 CLI

### 설치

TradingAgents 저장소를 클론합니다:
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

원하는 환경 관리자를 사용하여 가상 환경을 생성합니다:
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

의존성 패키지를 설치합니다:
```bash
pip install -r requirements.txt
```

### 필수 API
금융 데이터를 위해 FMP API도 필요합니다. 모든 코드는 무료 티어를 기준으로 구현되어 있습니다.
LLM 접근을 위해서는 `OPENAI_API_KEY`를 제공하는 대신 **로그인 플로우를 통해 OpenAI 계정**으로 연결하세요(아래 참조).
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

기본적으로 프레임워크는 모든 금융 데이터에 FMP를 사용합니다. 대신 Finnhub를 사용하려면 런타임 설정에서 `financial_data_provider`를 `finnhub`로 설정하세요.


### 인증 및 모델 탐색

CLI를 사용하려면 인증 백엔드(device-code OAuth)에 로그인하세요.

- **사전 요구사항**: 대상 API에 대해 승인된 계정이 있어야 합니다. 기본 URL과 자격 증명은 환경 변수 `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID`, `TRADINGAGENTS_SCOPE`를 통해 사용자 지정할 수 있습니다.
- **로그인**: `python -m cli.main login`을 실행하세요(패키지로 설치한 경우 `tradingagents login`). 이 명령은 확인 URL을 표시하고 브라우저를 엽니다(`--open-browser False`로 비활성화 가능).
- **토큰 저장**: 클라이언트는 먼저 **시스템 키링(system keyring)**에 토큰을 저장합니다. 키링을 사용할 수 없는 경우 제한된 권한(`0600`)으로 `~/.tradingagents/auth_tokens.json`에 저장됩니다.
- **모델 목록 조회/선택**: 로그인 후 `python -m cli.main models list`를 실행하여 카탈로그(`models list`)를 가져옵니다. 표에는 제공자, 사용 가능한 모델 및 각 모델의 기능이 표시되어 설정에 사용할 모델을 선택하는 데 도움을 줍니다.

#### 빠른 테스트 체크리스트

1. **환경 초기화**
   - 가상 환경(`conda` 또는 `venv`)을 생성 및 활성화하고 의존성을 설치합니다: `pip install -r requirements.txt`.
   - `FMP_API_KEY` 키를 내보냅니다(또는 `financial_data_provider=finnhub` 설정). LLM 접근은 `OPENAI_API_KEY` 없이 `python -m cli.main login`을 통해 **연결된 OpenAI 계정**으로 이루어집니다.

2. **Device-code 인증 테스트**
   - `python -m cli.main login --open-browser False`를 실행하여 URL과 확인 코드를 표시합니다.
   - 브라우저에 코드를 입력하여 애플리케이션을 승인한 뒤, 토큰이 정상적으로 저장되었는지 확인합니다(키링 또는 `~/.tradingagents/auth_tokens.json`).

3. **모델 탐색 확인**
   - `python -m cli.main models list`를 실행하여 현재 세션에서 접근 가능한 제공자, 모델 및 기능을 표시합니다.
   - 선택 사항: 여러 백엔드가 구성된 경우 `python -m cli.main models list --provider openai`로 필터링할 수 있습니다.

4. **CLI를 통한 엔드투엔드(E2E) 테스트**
   - `python -m cli.main`을 실행하고 대화형 인터페이스를 따릅니다(티커, 날짜, 이전 단계에서 가져온 모델, 리서치 깊이 등 선택).
   - 로그인이 유효한 경우 별도의 API 키 입력 요청 없이 LLM 호출이 인증 세션을 사용하는지 확인합니다.

5. **자동화 테스트(선택 사항)**
   - `pytest -q`를 실행하여 단위 테스트 및 통합 테스트 스위트를 실행합니다. 필요한 경우 테스트에 제공된 환경 변수를 통해 네트워크 호출을 모킹할 수 있습니다.


### CLI 사용법

다음을 실행하여 CLI를 직접 사용해 볼 수도 있습니다:
```bash
python -m cli.main
```
원하는 티커, 날짜, LLM, 리서치 깊이 등을 선택할 수 있는 화면이 표시됩니다.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

결과가 로드되는 대로 화면에 표시하는 인터페이스가 나타나며, 실행 중인 에이전트의 진행 상황을 추적할 수 있습니다.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents 패키지

### 구현 세부 사항

유연성과 모듈성을 보장하기 위해 LangGraph로 TradingAgents를 구축했습니다. 실험에서는 심층 사고(deep thinking) 및 빠른 사고(fast thinking) LLM으로 `o1-preview`와 `gpt-4o`를 사용합니다. 하지만 테스트 목적으로는 본 프레임워크가 **매우 많은** API 호출을 수행하므로 비용 절감을 위해 `o4-mini`와 `gpt-4.1-mini`를 사용하는 것을 권장합니다.

### Python 사용법

코드 내에서 TradingAgents를 사용하려면 `tradingagents` 모듈을 임포트하고 `TradingAgentsGraph()` 객체를 초기화합니다. `.propagate()` 함수가 의사결정 결과를 반환합니다. `main.py`를 실행할 수도 있으며, 간단한 예제는 다음과 같습니다:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

기본 설정을 조정하여 원하는 LLM, 토론 라운드 수 등을 직접 지정할 수도 있습니다.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> `online_tools`의 경우 실시간 데이터에 접근할 수 있으므로 실험 시 활성화하는 것을 권장합니다. 에이전트의 오프라인 도구는 백테스팅을 위해 우리가 큐레이션한 데이터셋인 **Tauric TradingDB**의 캐시 데이터에 의존합니다. 현재 이 데이터셋을 정제하고 있으며, 향후 프로젝트와 함께 곧 공개할 예정입니다. 많은 기대 부탁드립니다!

전체 설정 목록은 `tradingagents/default_config.py`에서 확인할 수 있습니다.

## 기여하기

커뮤니티의 기여를 환영합니다! 버그 수정, 문서 개선, 새로운 기능 제안 등 여러분의 참여가 이 프로젝트를 더욱 발전시킵니다. 이 연구 분야에 관심이 있다면 오픈소스 금융 AI 연구 커뮤니티 [Tauric Research](https://tauric.ai/)에 참여해 보세요.

### 테스트 실행

패키지 의존성을 설치한 후 다음 명령으로 단위 테스트를 실행할 수 있습니다:

```bash
pip install pytest
pytest
```

## 인용

*TradingAgents*가 도움이 되었다면 저희 연구를 인용해 주세요 :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
