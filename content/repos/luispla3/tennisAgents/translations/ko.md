<div align="center">
  <!-- Language translations -->
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=zh">中文</a>
</div>

---

# TennisAgents: 멀티 에이전트 LLM 베팅 프레임워크 

## TennisAgents 프레임워크

TennisAgents는 프로 스포츠 분석 팀의 역학을 반영한 멀티 에이전트 베팅 프레임워크입니다. 선수 퍼포먼스 분석가, 기상 전문가, 배당률 전문가, 뉴스 분석가부터 리스크 관리 토론가까지 전문화된 LLM 기반 에이전트를 배치하여, 플랫폼은 경기 조건을 협업으로 평가하고 베팅 결정을 지원합니다. 또한 이러한 에이전트들은 최적의 베팅 전략을 도출하기 위해 역동적인 토론을 진행합니다.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> TennisAgents 프레임워크는 연구 목적으로 설계되었습니다. 베팅 성과는 선택한 기반 언어 모델, 모델 온도(temperature), 분석 기간, 데이터 품질 및 기타 비결정적 요인 등 다양한 요소에 따라 달라질 수 있습니다. [금융, 투자 또는 도박 조언을 목적으로 하지 않습니다.]

우리 프레임워크는 복잡한 테니스 경기 분석을 전문 역할로 분해합니다. 이를 통해 시스템은 경기 분석과 베팅 의사결정에 있어 견고하고 확장 가능한 접근 방식을 달성합니다.

### 분석가 팀
- **선수 분석가 (Players Analyst)**: 선수 통계, 상대 전적(Head-to-Head), 현재 폼 및 플레이 스타일 상성을 평가하여 경쟁 우위를 분석합니다.
- **뉴스 분석가 (News Analyst)**: 테니스 뉴스, 부상 보고서 및 선수 발표를 모니터링하여 경기 결과에 미칠 잠재적 영향을 가늠합니다.
- **배당률 분석가 (Odds Analyst)**: 베팅 시장의 움직임, 가치 기회 및 시장 심리를 분석하여 수익성 있는 베팅 포지션을 식별합니다.
- **토너먼트 분석가 (Tournament Analyst)**: 코트 표면 유형, 고도, 상금 규모 및 과거 성적 패턴과 같은 대회별 요인을 평가합니다.
- **기상 분석가 (Weather Analyst)**: 기상 조건, 코트 표면과의 상호작용 및 다양한 플레이 스타일에 미치는 영향을 평가합니다.
- **소셜 미디어 분석가 (Social Media Analyst)**: 소셜 미디어 정서, 팬 참여도 및 대중 인식을 분석하여 모멘텀과 자신감 요인을 측정합니다.

### 리스크 관리 팀
- **보수적 토론가 (Conservative Debator)**: 자본 보존과 높은 확률의 결과를 강조하며 신중한 베팅 접근 방식을 옹호합니다.
- **공격적 토론가 (Aggressive Debator)**: 분석이 강한 확신의 플레이를 뒷받침할 때 고위험·고수익 베팅 기회를 추진합니다.
- **배당률 토론가 (Odds Debator)**: 수학적 기대값 계산과 장기 수익성 지표에 집중합니다.
- **중립적 토론가 (Neutral Debator)**: 균형 잡힌 시각을 제공하고 서로 다른 리스크 접근 방식 사이를 중재하여 최적의 전략을 찾습니다.

### 매니저 에이전트
- 모든 분석가와 리스크 관리 토론가의 보고서를 종합하여 최종 베팅 결정을 내립니다. 종합적인 경기 분석 및 리스크 평가를 바탕으로 베팅 금액, 유형 및 시점을 결정합니다.

## 설치 및 CLI

### 설치

TennisAgents 클론:
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

가상 환경 생성:
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

종속성 설치:
```bash
pip install -r requirements.txt
```

### 필수 API

모든 에이전트에 OpenAI API가 필요합니다:
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

또는 다음 파일을 생성하세요:
```
.env
```

### CLI 사용법

다음을 실행하여 CLI를 바로 사용해 볼 수 있습니다:
```bash
python -m cli.main
```

CLI가 다음 항목을 선택하도록 안내합니다:
- 경기 선수
- 토너먼트 이름
- 경기 날짜

## TennisAgents 패키지

### 구현 세부 사항

유연성과 확장성을 보장하기 위해 모듈식 아키텍처로 TennisAgents를 구축했습니다. 이 프레임워크는 분석 및 의사결정 프로세스에 고급 LLM 모델을 사용합니다.

### Python 사용법

코드에서 TennisAgents를 사용하려면:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

ta = TennisAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# Analyze a tennis match
player1 = "Alexander Zverev"
player2 = "Alexei Popyrin"
match_date = "2025-08-05"

_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

설정을 사용자 지정할 수도 있습니다:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "o4-mini"
config["quick_think_llm"] = "gpt-4o-mini"
config["max_debate_rounds"] = 3

# Initialize with custom config
ta = TennisAgentsGraph(debug=True, config=config)

# Analyze match
_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

## 미리보기

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## 기여하기

테니스 및 AI 커뮤니티의 기여를 환영합니다! 분석 알고리즘 개선, 새로운 데이터 소스 추가 또는 리스크 관리 시스템 강화 등 여러분의 참여가 이 프로젝트를 더 발전시킵니다.
