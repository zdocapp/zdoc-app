<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent: 멀티 에이전트 LLM 프레임워크

> `TradingAgents`에서 `rwong2026/TradingAgents`를 거쳐 포크했으며, `fixedincomeagent`로 이름을 변경했습니다.

## 소식
- [2026-08] **FixedIncomeAgent v0.0.1**은 TradingAgents의 포크로, 대신 채권 시장과 증권 분석에 맞게 조정되었습니다. 현재 FRED 및 기타 시장 데이터를 가져와 특정 미국 국채 만기(2년, 5년, 10년 등)에서 어떤 트레이드를 해야 할지 판단할 수 있습니다. 특정 만기에 대해 비둘기파/매파 견해를 제시하는 것 외에도 커브 트레이드를 제안할 수 있습니다. 아래 README와 이미지는 대부분 TradingAgents에서 가져온 것으로, 당분간 플레이스홀더 역할을 합니다.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [설치 및 CLI](#installation-and-cli) | 🎬 [데모](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [패키지 사용법](#fixedincomeagent-package) | 🤝 [기여하기](#contributing) | 📄 [인용](#citation)

</div>


## FixedIncomeAgent 프레임워크

FixedIncomeAgent는 Tauric Research의 TradingAgent를 기반으로 합니다. TradingAgent는 실제 트레이딩 회사의 역학을 그대로 반영하는 멀티 에이전트 트레이딩 프레임워크입니다. 펀더멘털 애널리스트, 심리 전문가, 기술적 애널리스트부터 트레이더와 리스크 관리 팀까지 전문화된 LLM 에이전트를 배치하여, 플랫폼은 시장 상황을 협업적으로 평가하고 트레이딩 의사결정에 근거를 제공합니다. 또한 이 에이전트들은 역동적인 토론을 벌여 최적의 전략을 찾아냅니다.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> 이 프레임워크는 연구 목적으로 설계되었습니다. 금융, 투자 또는 트레이딩 자문을 의도하지 않습니다.

프레임워크는 복잡한 트레이딩 작업을 전문 역할로 분해합니다.

### 데이터 애널리스트 팀 -
- 거시 정책 애널리스트: 11개의 데이터 도구로 trade_date 시점의 근거를 수집합니다. 도구에는 FRED 시리즈(cpi, core_pce, unemployment, fed_funds_rate), ALFRED 포인트인타임 빈티지(개정치 선행 참조 없음), 클리블랜드 연은 인플레이션 나우캐스트, 주거 임대료, 중고차 지수, 공급망 압력, ISM 지불가격, 인플레이션 브레이크이븐(5Y/10Y/5Y5Y)이 포함됩니다.
- 커브 기술적 애널리스트: 만기별 미국 국채 수익률(단기 대 장기 금리)의 형태와 움직임을 연구하여, 커브가 스티프닝 중인지 플래트닝 중인지, 현재 수준이 역사적으로 얼마나 극단적인지, 어떤 만기가 움직임을 주도하는지 보고합니다.
- 연준 발언 애널리스트: 연준 인사들의 연설과 증언 발언을 읽고, 각 발언자를 매파 또는 비둘기파로 점수화하며(의장에게 더 높은 가중치 부여), 채권 선물에서 트레이더들의 포지션을 확인한 뒤, 연준이 동결·인하·인상 중 어느 쪽으로 기울어 있는지 결론을 냅니다.
- 거시 캘린더 애널리스트: 향후 몇 주간 금리를 움직일 수 있는 이벤트——인플레이션 및 고용 지표, 연준 회의, 국채 입찰——를 정리하고, 시장 기대가 직전 발표치에서 얼마나 벗어나 있는지를 기준으로 위험이 가장 큰 날짜를 표시합니다.
- 채권: 고수익률 파 vs 저수익률 파 리서처(Direction Research Manager가 판정) + 스티프너 vs 플래트너 리서처(Shape Research Manager가 판정).- 펀더멘털 애널리스트: 기업 재무와 성과 지표를 평가하여 내재 가치와 잠재적 위험 신호를 식별합니다.

다음 애널리스트들은 현재 주식 경로에 있으며, 추후 채권에 맞게 조정될 예정입니다:
- 심리 애널리스트: 뉴스 헤드라인, StockTwits, Reddit 대화를 하나의 심리 지표로 집계하여 단기 시장 분위기를 측정합니다.
- 뉴스 애널리스트: 글로벌 뉴스와 거시경제 지표를 모니터링하며, 이벤트가 시장 상황에 미치는 영향을 해석합니다.
- 기술적 애널리스트: 기술적 지표(MACD, RSI 등)를 활용해 트레이딩 패턴을 감지하고 가격 움직임을 예측합니다.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 리서처 팀
- 강세파와 약세파 리서처로 구성되어 애널리스트 팀이 제공한 인사이트를 비판적으로 평가합니다. 구조화된 토론을 통해 잠재적 수익과 내재된 위험의 균형을 맞춥니다.
- 채권 베어: 수익률이 상승할 것이라고 주장합니다. 네 개의 애널리스트 보고서와 토론 이력, 저수익률 측의 마지막 주장을 모두 읽은 뒤, 다섯 가지 논선——회복력 있는 성장/탄탄한 고용/견조한 수요, 끈적한 주거·서비스·임금 인플레이션, 매파적 연준 신호, 텀 프리미엄을 재구축하는 대규모 국채 공급——을 따라 대화형으로 토론하고, 저수익률 측 논거의 약점을 드러내는 직접 반박을 제시합니다.
- 채권 불: 경기 둔화, 인플레이션 진정, 연준의 비둘기파 전환, 안전자산 매수를 근거로 수익률 하락을 주장하며 고수익률 측에 반박합니다.
- 방향 판정관——양측의 수익률 논거를 그 자체의 탄탄함으로 저울질하여 만기별 상승/하락/중립 평결을 내리며, 이후의 형태 토론은 이 평결을 따라야 합니다.
- 스티프닝 옹호자——연준 완화 베팅, 장기물의 공급 압력, 커브 포지셔닝을 근거로 단기 금리가 장기보다 빠르게 하락(또는 장기가 더 빠르게 상승)한다고 주장합니다.
- 플래트닝 옹호자——매파적 연준의 동결과 품질로의 도피 수요를 근거로, 단기 금리는 높게 유지되거나 상승하는 반면 장기 금리는 경기 둔화 우려로 하락한다고 주장합니다.
- 형태 판정관——스티프너 대 플래트너의 싸움을 스프레드별 스티프닝/플래트닝/변화 없음 평결로 바꾸고, 이미 결정된 방향 판정과의 일관성을 검증합니다.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 트레이더 에이전트
- 애널리스트와 리서처의 보고서를 종합해 근거 있는 트레이딩 결정을 내리고, 거래 시점과 규모를 결정합니다.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 리스크 관리와 포트폴리오 매니저
- 시장 변동성, 유동성 및 기타 위험 요인을 평가하여 포트폴리오 위험을 지속적으로 평가합니다. 리스크 관리 팀은 트레이딩 전략을 평가·조정하고, 최종 결정을 위해 평가 보고서를 포트폴리오 매니저에게 제출합니다.
- 포트폴리오 매니저는 거래 제안 승인/거부를 결정합니다. 승인되면 주문이 시뮬레이션 거래소로 전송되어 체결됩니다.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 설치 및 CLI

### 설치

FixedIncomeAgent를 클론합니다:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

선호하는 환경 관리자에서 가상 환경을 만듭니다:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

패키지와 의존성을 설치합니다:
```bash
pip install .
```

### Docker

Docker로 실행할 수도 있습니다:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Ollama로 로컬 모델을 사용하는 경우:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### 필요한 API

FixedIncomeAgent는 여러 LLM 제공자를 지원합니다. 선택한 제공자의 API 키를 설정하세요:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Azure OpenAI를 사용하려면 `.env.enterprise.example`을 `.env.enterprise`로 복사하고 자격 증명을 입력하세요.

AWS Bedrock을 사용하려면 `pip install ".[bedrock]"`으로 추가 의존성을 설치하고, `llm_provider: "bedrock"`을 설정하고, AWS 자격 증명(환경 변수, `~/.aws/credentials` 또는 IAM 역할)과 `AWS_DEFAULT_REGION`을 구성한 뒤, Bedrock 모델 ID(예: `us.anthropic.claude-opus-4-8-v1:0`)를 사용하세요.

로컬 모델은 `llm_provider: "ollama"`로 Ollama를 구성하세요. 기본 엔드포인트는 `http://localhost:11434/v1`이며, 원격 `ollama-serve`를 가리키려면 `OLLAMA_BASE_URL`을 설정하세요. 모델은 `ollama pull <name>`으로 받고, 기본 목록에 없는 모델은 CLI에서 "Custom model ID"를 선택하세요.

그 외 OpenAI 호환 서버(vLLM, LM Studio, llama.cpp 또는 자체 중계)는 `llm_provider: "openai_compatible"`을 사용하고 `backend_url`(또는 `FIXEDINCOMEAGENT_LLM_BACKEND_URL`)로 엔드포인트를 지정하세요. 예: vLLM은 `http://localhost:8000/v1`, LM Studio는 `http://localhost:1234/v1`. 모델은 서버가 제공하는 것을 따릅니다. 로컬 서버에는 키가 필요 없으며, 엔드포인트가 키를 요구하면 `OPENAI_COMPATIBLE_API_KEY`를 설정하세요.

또는 `.env.example`을 `.env`로 복사해 키를 입력할 수도 있습니다:
```bash
cp .env.example .env
```

### CLI 사용법

대화형 CLI를 실행합니다:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
원하는 티커, 분석 날짜, LLM 제공자, 리서치 깊이 등을 선택할 수 있는 화면이 표시됩니다.

### 시장과 티커

FixedIncomeAgent는 Yahoo Finance가 지원하는 모든 시장에서 작동하며, 거래소 접미사가 붙은 티커를 사용합니다. 회사 식별과 알파 벤치마크는 시장별로 자동 해석됩니다.

- 채권: 
- 미국: `AAPL`, `SPY`
- 홍콩: `0700.HK` · 도쿄: `7203.T` · 런던: `AZN.L`
- 인도: `RELIANCE.NS`, `.BO` · 캐나다: `.TO` · 호주: `.AX`
- 중국 A주: 상하이 `.SS`, 선전 `.SZ`(예: 구이저우 마오타이 `600519.SS`)
- 암호화폐: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

결과가 로드되는 대로 보여주는 인터페이스가 나타나, 에이전트의 실행 진행 상황을 추적할 수 있습니다.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## FixedIncomeAgent 패키지

### 구현 세부 사항

Tauric Research 팀은 유연성과 모듈성을 보장하기 위해 LangGraph로 TradingAgent를 구축했습니다. 프레임워크는 여러 LLM 제공자를 지원합니다: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen(Alibaba DashScope, 국제 및 중국 엔드포인트), GLM(Zhipu), MiniMax(글로벌 + 중국), OpenRouter, 로컬 모델용 Ollama, 그리고 기업용 Azure OpenAI.

### Python 사용법

코드에서 FixedIncomeAgent를 사용하려면 `fixedincomeagent` 모듈을 임포트하고 `TradingAgentsGraph()` 객체를 초기화하세요. `.propagate()` 함수는 의사결정을 반환합니다. `main.py`를 실행할 수도 있으며, 간단한 예제는 다음과 같습니다:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

기본 설정을 조정해 원하는 LLM, 토론 라운드 수 등을 직접 설정할 수도 있습니다.

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

모든 설정 옵션은 `fixedincomeagent/default_config.py`를 참고하세요.

## 영속화와 복구

FixedIncomeAgent는 실행 간에 두 가지 상태를 영속화합니다.

### 의사결정 로그

의사결정 로그는 항상 켜져 있습니다. 완료된 각 실행은 자신의 결정을 `~/.fixedincomeagent/memory/trading_memory.md`에 추가합니다. 같은 티커의 다음 실행에서 FixedIncomeAgent는 실현 수익률을 가져와 한 문단 분량의 성찰을 생성하고, 최근 동일 티커 결정과 최근 티커 간 교훈을 포트폴리오 매니저의 프롬프트에 주입하여, 각 분석이 과거의 성공과 실패를 이어받도록 합니다.

경로는 `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`로 재정의할 수 있습니다.

### 체크포인트 재개

체크포인트 재개는 `--checkpoint`로 옵트인합니다. 활성화하면 LangGraph가 각 노드 이후에 상태를 저장하므로, 충돌하거나 중단된 실행이 처음부터 다시 시작하는 대신 마지막으로 성공한 단계부터 재개됩니다. 재개 실행에서는 로그에 `Resuming from step N for <TICKER> on <date>`가, 새 실행에서는 `Starting fresh`가 표시됩니다. 체크포인트는 성공적으로 완료되면 자동으로 삭제됩니다.

티커별 SQLite 데이터베이스는 `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db`에 위치합니다(기본 디렉터리는 `FIXEDINCOMEAGENT_CACHE_DIR`로 재정의 가능). 실행 전에 `--clear-checkpoints`로 모두 초기화할 수 있습니다.

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## 재현성

FixedIncomeAgent는 LLM 기반이므로 같은 티커와 날짜로 두 번 실행해도 결과가 다를 수 있습니다. 이는 언어 모델 위에 구축된 연구 도구에서 예상되는 동작이지 결함이 아닙니다. 변동에는 몇 가지 서로 다른 원인이 있으며, 이를 구분하면 이해에 도움이 됩니다.

언어 모델의 샘플링은 비결정적입니다. 온도를 고정해도 제공자는 호출 간에 바이트 단위로 동일한 출력을 보장하지 않으며, 추론 모델(기본 GPT-5.x 패밀리와 모든 사고 모드 모델)은 내부 추론 자체가 샘플링되기 때문에 변동이 가장 큽니다.

실시간 데이터는 움직입니다. 뉴스, StockTwits, Reddit은 시간이 지남에 따라 다른 콘텐츠를 반환하므로, 같은 과거 거래일을 분석하더라도 오늘 실행과 지난주 실행은 서로 다른 입력을 봅니다. 분석 날짜를 고정하면 가격과 지표 구간은 고정되지만, 소셜과 뉴스 소스는 여전히 '지금'을 반영합니다.

변동을 줄이려면 샘플링 온도를 낮출 수 있습니다. 설정의 `temperature`(또는 `.env`의 `FIXEDINCOMEAGENT_TEMPERATURE`)를 설정하세요. 값이 낮을수록 이를 따르는 모델은 더 재현 가능해집니다. 현재 선별된 모델은 추론 우선이라 온도를 대부분 무시하므로, 더 엄격한 재현성이 필요하면 비추론 모델을 사용하세요. Custom model ID 옵션으로 명시적으로 설정할 수 있습니다.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

더 이상 변하지 않는 것: 분석 대상 회사의 신원은 어떤 에이전트가 실행되기 전에 티커로부터 결정적으로 해석되며, 시장 애널리스트의 정확한 가격·지표 주장은 검증된 데이터 스냅샷에 근거합니다. 이전에 보고된 실행 간 '다른 회사'나 조작된 가격 수준 문제는 이 두 메커니즘으로 해결되었습니다.

백테스트 결과가 공개된 수치와 일치한다는 보장은 없습니다. 수익률은 모델, 온도, 날짜 범위, 데이터 품질, 그리고 위에서 설명한 샘플링에 달려 있습니다. 이 프레임워크를 고정되고 재현 가능한 수익률을 가진 전략이 아니라, 멀티 에이전트 분석을 연구하기 위한 연구용 스캐폴드로 다루세요.

## 기여하기

기여를 환영합니다: 버그 수정, 문서, 기능 아이디어 등. 과거의 기여는 릴리스별로 [`CHANGELOG.md`](CHANGELOG.md)에 크레딧됩니다.

## 인용

*FixedIncomeAgent*가 도움이 되었다면 저희 작업을 인용해 주세요 :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```