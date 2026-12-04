<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: 멀티 에이전트 LLM 금융 트레이딩 프레임워크


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## 소식
- [2026-03] **Bullseye v0.2.3** 출시: 다국어 지원, GPT-5.4 계열 모델, 통합 모델 카탈로그, 백테스팅 날짜 정확도 및 프록시 지원 추가.
- [2026-03] **Bullseye v0.2.2** 출시: GPT-5.4/Gemini 3.1/Claude 4.6 모델 지원, 5단계 등급 체계, OpenAI Responses API, Anthropic Effort Control 및 크로스 플랫폼 안정성 개선.
- [2026-02] **Bullseye v0.2.0** 출시: 멀티 프로바이더 LLM 지원(GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) 및 시스템 아키텍처 개선.
- [2026-01] **Trading-R1** 터미널이 곧 출시될 예정입니다.


> 🎉 **Bullseye**가 공식 출시되었습니다! 이 연구에 대해 많은 문의를 주셨으며, 커뮤니티의 뜨거운 성원에 감사드립니다.
>
> 이에 프레임워크를 전면 오픈소스로 공개하기로 결정했습니다. 여러분과 함께 영향력 있는 프로젝트를 만들어 가기를 기대합니다!

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [설치 및 CLI](#installation-and-cli) | 📦 [패키지 사용법](#bullseye-package) | 🤝 [기여하기](#contributing) | 📄 [인용](#citation)

</div>

## Bullseye 프레임워크

Bullseye는 실제 트레이딩 회사의 역학을 반영하는 멀티 에이전트 트레이딩 프레임워크입니다. 펀더멘털 애널리스트, 센티먼트 전문가, 기술적 애널리스트부터 트레이더와 리스크 관리 팀에 이르기까지 전문화된 LLM 기반 에이전트를 배치하여 시장 상황을 협력적으로 평가하고 트레이딩 의사결정을 지원합니다. 또한 이들 에이전트는 최적의 전략을 도출하기 위해 역동적인 토론을 진행합니다.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## 주요 기능

- **멀티 에이전트 아키텍처**: 전문화된 LLM 에이전트(펀더멘털, 센티먼트, 뉴스, 기술적 애널리스트)가 실제 트레이딩 회사처럼 협업
- **강세 vs. 약세 토론**: 강세론자 및 약세론자 리서처가 거래 결정을 내리기 전 구조화된 적대적 라운드를 거쳐 토론 진행
- **멀티 프로바이더 LLM 지원**: OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter 또는 로컬 Ollama 모델을 설정 한 줄로 교체 연결
- **이중 속도 LLM 라우팅**: 복잡한 추론에는 강력한 `deep_think_llm`을, 빠른 작업에는 가벼운 `quick_think_llm`을 할당해 품질과 비용의 균형 유지
- **유연한 데이터 벤더**: 코드 수정 없이 데이터 카테고리(펀더멘털, 뉴스, 기술적 지표)별로 `yfinance`와 Alpha Vantage 간 전환 가능
- **백테스팅 엔진**: Backtrader 연동을 통해 정확한 날짜 정합성을 유지하며 과거 시장 데이터로 의사결정을 재현
- **대화형 CLI 및 TUI**: 직관적인 터미널 UI에서 티커, 날짜, LLM 프로바이더, 리서치 깊이를 대화형으로 선택 가능
- **리스크 관리 계층**: 포트폴리오 매니저가 최종 거래 승인을 내리기 전에 전담 리스크 팀이 변동성과 유동성을 평가
- **Docker 및 Ollama 지원**: 완전한 컨테이너 실행과 완전 로컬·오프라인 구동을 위한 전용 Ollama 프로필 제공
- **엔터프라이즈 프로바이더 지원**: `.env.enterprise` 설정을 통한 Azure OpenAI 및 AWS Bedrock 지원
- **연구 수준 및 인용 가능**: 동료 심사를 거친 arXiv 논문(2412.20138) 기반의 완전 오픈소스 코드

> Bullseye 프레임워크는 연구 목적으로 설계되었습니다. 트레이딩 성과는 선택한 기반 언어 모델, 모델 temperature, 거래 기간, 데이터 품질 및 기타 비결정적 요인에 따라 달라질 수 있습니다. [금융, 투자 또는 트레이딩 자문을 목적으로 하지 않습니다.](https://cookie-may.ai/disclaimer/)

본 프레임워크는 복잡한 트레이딩 작업을 전문화된 역할로 분해합니다. 이를 통해 시장 분석과 의사결정에 대해 견고하고 확장 가능한 접근 방식을 제공합니다.

### 애널리스트 팀
- 펀더멘털 애널리스트: 기업 재무 및 성과 지표를 평가하여 내재 가치와 잠재적 위험 신호를 식별합니다.
- 센티먼트 애널리스트: 센티먼트 스코어링 알고리즘을 사용해 소셜 미디어와 대중 심리를 분석하여 단기 시장 분위기를 파악합니다.
- 뉴스 애널리스트: 글로벌 뉴스와 거시경제 지표를 모니터링하여 이벤트가 시장 환경에 미치는 영향을 해석합니다.
- 기술적 애널리스트: MACD 및 RSI와 같은 기술적 지표를 활용해 트레이딩 패턴을 탐지하고 가격 변동을 예측합니다.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### 리서처 팀
- 강세론자 및 약세론자 리서처로 구성되어 애널리스트 팀이 제공한 인사이트를 비판적으로 평가합니다. 구조화된 토론을 통해 잠재적 수익과 내재된 리스크 사이의 균형을 맞춥니다.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 트레이더 에이전트
- 애널리스트와 리서처의 보고서를 종합하여 정보에 기반한 트레이딩 결정을 내립니다. 포괄적인 시장 인사이트를 바탕으로 거래 시점과 규모를 결정합니다.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### 리스크 관리 및 포트폴리오 매니저
- 시장 변동성, 유동성 및 기타 리스크 요인을 평가하여 포트폴리오 리스크를 지속적으로 모니터링합니다. 리스크 관리 팀은 트레이딩 전략을 평가·조정하고 최종 결정을 위해 포트폴리오 매니저에게 평가 보고서를 제공합니다.
- 포트폴리오 매니저는 거래 제안을 승인하거나 거부합니다. 승인되면 주문이 시뮬레이션 거래소로 전송되어 체결됩니다.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## 설치 및 CLI

### 설치

Bullseye 클론:
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

원하는 환경 관리자에서 가상 환경을 생성합니다:
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

패키지와 의존성을 설치합니다:
```bash
pip install .
```

### Docker

또는 Docker로 실행할 수 있습니다:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Ollama 기반 로컬 모델 실행:
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### 필수 API

Bullseye는 다양한 LLM 프로바이더를 지원합니다. 선택한 프로바이더의 API 키를 설정하세요:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

엔터프라이즈 프로바이더(예: Azure OpenAI, AWS Bedrock)의 경우 `.env.enterprise.example`을 `.env.enterprise`로 복사하고 자격 증명을 입력하세요.

로컬 모델의 경우 설정에서 `llm_provider: "ollama"`로 Ollama를 구성하세요.

또는 `.env.example`을 `.env`로 복사하고 키를 입력하세요:
```bash
cp .env.example .env
```

### CLI 사용법

대화형 CLI 실행:
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
원하는 티커, 분석 날짜, LLM 프로바이더, 리서치 깊이 등을 선택할 수 있는 화면이 표시됩니다.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

결과가 로드되는 대로 표시되는 인터페이스가 나타나며, 실행 중인 에이전트의 진행 상황을 실시간으로 추적할 수 있습니다.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Bullseye 패키지

### 구현 세부 사항

유연성과 모듈성을 보장하기 위해 LangGraph로 Bullseye를 구축했습니다. 이 프레임워크는 OpenAI, Google, Anthropic, xAI, OpenRouter, Ollama 등 여러 LLM 프로바이더를 지원합니다.

### Python 사용법

코드 내에서 Bullseye를 사용하려면 `bullseye` 모듈을 임포트하고 `BullseyeGraph()` 객체를 초기화하면 됩니다. `.propagate()` 함수가 결정을 반환합니다. `main.py`를 실행할 수도 있으며, 간단한 예시는 다음과 같습니다:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

기본 설정을 조정하여 원하는 LLM, 토론 라운드 수 등을 직접 지정할 수도 있습니다:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

모든 설정 옵션은 `bullseye/default_config.py`를 참고하세요.

## 기여하기

커뮤니티의 기여를 환영합니다! 버그 수정, 문서 개선, 새로운 기능 제안 등 여러분의 참여가 프로젝트를 더 나아지게 합니다. 이 연구 분야에 관심이 있다면 오픈소스 금융 AI 연구 커뮤니티 [cookie-may](https://cookie-may.ai/)에도 참여해 보세요.

## 인용

*Bullseye*가 도움이 되었다면 본 연구를 인용해 주세요 :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
