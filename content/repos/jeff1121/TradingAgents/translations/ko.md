<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: 멀티 에이전트 LLM 금융 트레이딩 프레임워크

## 최신 소식
- [2026-03] **TradingAgents v0.2.2** 출시: GPT-5.4/Gemini 3.1/Claude 4.6 모델 지원, 5단계 평가 척도, OpenAI Responses API, Anthropic effort control 및 크로스 플랫폼 안정성 개선이 추가되었습니다.
- [2026-02] **TradingAgents v0.2.0** 출시: 다중 LLM 공급자(GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) 지원 및 시스템 아키텍처 개선.
- [2026-01] **Trading-R1** [기술 보고서](https://arxiv.org/abs/2509.11420) 공개, [Terminal](https://github.com/jeff1121/Trading-R1)도 곧 출시될 예정입니다.

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents**가 공식 출시되었습니다! 이 프로젝트에 대해 많은 문의를 받았으며, 커뮤니티의 열정적인 성원에 진심으로 감사드립니다.
>
> 이에 따라 프레임워크를 완전히 오픈소스로 공개하기로 결정했습니다. 여러분과 함께 영향력 있는 프로젝트를 만들어 나가길 기대합니다!

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [설치 및 CLI](#安裝與-cli) | 🎬 [데모](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [패키지 사용법](#tradingagents-套件) | 🤝 [기여하기](#貢獻) | 📄 [인용](#引用)

</div>

## TradingAgents 프레임워크

TradingAgents는 실제 트레이딩 회사의 운영 방식을 모사하는 멀티 에이전트 트레이딩 프레임워크입니다. 펀더멘털 애널리스트, 시장 심리 전문가, 기술적 애널리스트부터 트레이더와 리스크 관리 팀에 이르기까지 전문화된 LLM 기반 에이전트를 배치하여, 플랫폼이 협력적으로 시장 상황을 평가하고 트레이딩 의사결정을 지원합니다. 또한 에이전트들은 최적의 전략을 도출하기 위해 역동적인 토론을 진행합니다.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> TradingAgents 프레임워크는 연구 목적으로만 설계되었습니다. 트레이딩 성과는 선택한 백본 언어 모델, 모델 온도(temperature) 파라미터, 거래 기간, 데이터 품질 및 기타 불확실성 등 다양한 요인에 따라 달라질 수 있습니다. [본 프레임워크는 어떠한 재무, 투자 또는 트레이딩 자문도 제공하지 않습니다.](https://tauric.ai/disclaimer/)

우리의 프레임워크는 복잡한 트레이딩 작업을 각 전문 역할로 분해하여, 시스템이 견고하고 확장 가능한 방식으로 시장 분석과 의사결정을 수행하도록 보장합니다.

### 애널리스트 팀
- 펀더멘털 애널리스트: 기업의 재무 상태와 성과 지표를 평가하여 내재 가치와 잠재적 리스크를 식별합니다.
- 센티멘트 애널리스트: 감성 점수 알고리즘을 활용해 소셜 미디어와 대중 심리를 분석하고 단기 시장 분위기를 파악합니다.
- 뉴스 애널리스트: 글로벌 뉴스와 거시경제 지표를 모니터링하여 이벤트가 시장 상황에 미치는 영향을 해석합니다.
- 기술적 애널리스트: MACD 및 RSI 같은 기술적 지표를 활용하여 거래 패턴을 탐지하고 가격 흐름을 예측합니다.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 리서처 팀
- 강세(Bullish) 및 약세(Bearish) 리서처로 구성되어 애널리스트 팀이 제공한 인사이트를 비판적으로 평가합니다. 구조화된 토론을 통해 잠재적 수익과 내재된 리스크 사이의 균형을 맞춥니다.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 트레이더 에이전트
- 애널리스트와 리서처의 보고서를 종합하여 근거 있는 트레이딩 결정을 내립니다. 포괄적인 시장 인사이트를 바탕으로 거래 시점과 규모를 결정합니다.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 리스크 관리 및 포트폴리오 매니저
- 시장 변동성, 유동성 및 기타 리스크 요인을 평가하여 포트폴리오 리스크를 지속적으로 모니터링합니다. 리스크 관리 팀은 트레이딩 전략을 평가·조정하고 최종 결정을 위해 포트폴리오 매니저에게 평가 보고서를 제출합니다.
- 포트폴리오 매니저는 거래 제안을 승인하거나 반려합니다. 승인되면 주문이 시뮬레이션 거래소로 전송되어 체결됩니다.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 설치 및 CLI

### 설치

TradingAgents 저장소를 클론합니다:
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

선호하는 환경 관리 도구를 사용하여 가상 환경을 만들고 패키지를 설치하세요:

**권장: uv 사용(가장 빠름)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**또는 conda 사용**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### 필수 API

TradingAgents는 여러 LLM 공급자를 지원합니다. 선택한 공급자의 API 키를 설정하세요:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

로컬 모델을 사용하려면 설정에서 `llm_provider`를 `"ollama"`로 지정하여 Ollama를 사용하세요.

또는 `.env.example`을 `.env`로 복사하고 키를 입력할 수 있습니다:
```bash
cp .env.example .env
```

### CLI 사용법

대화형 CLI를 실행합니다:
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
원하는 종목 티커, 분석 날짜, LLM 공급자, 리서치 깊이 등을 선택할 수 있는 화면이 표시됩니다.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

인터페이스에는 실시간으로 로드되는 결과가 표시되어 에이전트의 실행 진행 상황을 추적할 수 있습니다.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents 패키지

### 구현 세부 사항

유연성과 모듈성을 확보하기 위해 LangGraph를 사용하여 TradingAgents를 구축했습니다. 프레임워크는 OpenAI, Google, Anthropic, xAI, OpenRouter 및 Ollama 등 다양한 LLM 공급자를 지원합니다.

### Python 사용법

코드에서 TradingAgents를 사용하려면 `tradingagents` 모듈을 가져와 `TradingAgentsGraph()` 객체를 초기화하면 됩니다. `.propagate()` 함수가 결정 결과를 반환합니다. `main.py`를 실행할 수 있으며, 간단한 예시는 다음과 같습니다:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

기본 설정을 조정하여 LLM 선택, 토론 라운드 수 등을 사용자 지정할 수도 있습니다.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

모든 설정 옵션은 `tradingagents/default_config.py`를 참고하세요.

## 기여하기

커뮤니티의 기여를 환영합니다! 버그 수정, 문서 개선, 새로운 기능 제안 등 여러분의 참여가 이 프로젝트를 더욱 발전시킵니다. 이 연구 방향에 관심이 있다면 오픈소스 금융 AI 연구 커뮤니티 [Tauric Research](https://tauric.ai/)에 함께하세요.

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
