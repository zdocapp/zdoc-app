<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents 오늘의 1위 저장소" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents: 에이전트 기반 금융 리서치를 향하여</h1>

<p align="center">
  <img src="assets/demo.gif" alt="터미널에서 질문을 리서치하는 TradingAgents 데모" width="100%">
</p>

## 빠른 시작

**1. API 키 발급**

- [Tauric Research](https://tauric.ai/signup)에서 회원가입합니다.
- [Tauric API key](https://tauric.ai/settings/api-keys)를 생성합니다.

**2. 설치**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

또는 npm으로 설치할 수 있습니다: `npm i -g @tauric/tradingagents`

**3. 실행**

```bash
tradingagents
```

Tauric과 함께 에이전트 기반 금융 리서치를 시작하세요!

## 모델

| 제공자                                          | 필요한 항목                                 |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | 해당 제공자의 API 키                        |
| 자체 호스팅 모델 (vLLM, Ollama)                  | 서버 주소 및 모델 이름                      |
| AI 구독 계정 (ChatGPT)                           | `tradingagents login chatgpt`              |

다른 모델 제공자를 사용하는 경우에도 `/login`으로 Tauric API 키를 추가하면 공시 자료, 재무제표, 뉴스를 조회할 수 있습니다. 자세한 내용은 [docs/models.md](docs/models.md)를 참고하세요.

## 사용법

질문을 입력하고 Enter를 누릅니다. 답변의 모든 수치에는 출처가 표시되며, 하단에 번호가 매겨진 출처 목록이 함께 제공됩니다.

| 명령어    | 기능                                                              |
| --------- | ----------------------------------------------------------------- |
| `/`       | 명령어 목록 열기                                                  |
| `/model`  | 모델 및 추론 강도 선택                                            |
| `/resume` | 이전 세션 이어서 진행                                             |
| `/export` | 마지막 답변을 PDF 보고서로, 또는 전체 세션을 Markdown으로 저장    |
| `/copy`   | 마지막 답변 복사                                                  |
| `/help`   | 모든 명령어 및 단축키 목록 보기                                   |

Shift+Tab을 누르면 플랜 모드로 전환되어 에이전트가 먼저 리서치 계획을 제안합니다.

## 아키텍처

<p align="center">
  <img src="assets/taxonomy.svg" alt="TradingAgents가 호출할 수 있는 구성 요소: 메인 에이전트 도구, 데이터 및 연산 도구, 전문 에이전트 및 스킬" width="100%">
</p>

## 에이전트 및 스킬

메인 에이전트는 리서치 계획을 수립하고, 데이터 도구로 질문에 필요한 정보를 조회하며, 연산 도구로 수치를 계산합니다. 심층 분석이 필요할 때는 각자 독립된 컨텍스트에서 동작하는 전문 에이전트에게 작업을 위임합니다.

| 에이전트        | 담당 영역                                                                 |
| --------------- | ------------------------------------------------------------------------- |
| 주식 리서치     | 기업 재무제표, 공시 자료, 실적 추정치, 밸류에이션, 지분 구조 및 뉴스      |
| 매크로 전략     | 경제 성장, 인플레이션, 금리 및 수익률 곡선, 크레딧, 섹터, 교차 자산 동향  |
| 퀀트 리서치     | 수익률, 변동성, 최대 낙폭(드로다운), 상관관계 및 베타, 기술적 지표        |
| 리스크 분석     | 포지션 손실을 유발할 수 있는 요인과 이를 조기에 포착할 신호               |

정형화된 리서치 유형에는 해당 스킬을 따릅니다.

| 영역      | 스킬                                                                          |
| --------- | ----------------------------------------------------------------------------- |
| 기업      | 기업 스냅샷, 실적 프리뷰 및 리뷰, 공시 검토, 종합 분석                        |
| 밸류에이션 | DCF, 상대가치 평가, 시나리오 분석                                            |
| 시장      | 거시경제 전망, 시장 브리핑, 성과 비교, 섹터 리뷰, 기술적 분석                 |
| 리스크    | 포트폴리오 검토, 리스크 평가, 투자 논리 점검                                  |

Markdown 파일 형태로 나만의 에이전트와 스킬을 추가할 수 있습니다([docs/usage.md](docs/usage.md)). TradingAgents는 리서치와 답변만 제공하며 실제 주문을 체결하지 않습니다.

## 문서

- [설치](docs/install.md): 설치 스크립트, npm, 릴리스 파일 및 업데이트.
- [사용법](docs/usage.md): 터미널, 단발성 질문, 세션, 에이전트와 스킬, 출처, 동기화 및 제한 사항.
- [모델](docs/models.md): 제공자, 키, 추론 설정 및 OpenAI 호환 서버.
- [구성](docs/configuration.md): 설정 파일 및 환경 변수.

이슈를 제보하거나 풀 리퀘스트를 열려면 [CONTRIBUTING.md](CONTRIBUTING.md)를, 보안 문제를 제보하려면 [SECURITY.md](SECURITY.md)를 참고하세요.

## 인용

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## 라이선스

Apache-2.0. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.
