<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun은 모바일 앱 테스트, QA 및 실제 Android와 iOS 기기에서 AI 에이전트를 실행하기 위한 오픈소스 프레임워크입니다.</strong><br>
  에이전트에게 UI 상태 검사, 스크린샷 이해, 탭, 스와이프, 입력, 다단계 워크플로우 계획 및 CLI 또는 Python API를 통한 결과 반환을 위한 모바일 네이티브 도구를 제공합니다.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 문서</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - AI에게 물리적 및 가상 스마트폰의 네이티브 제어 권한 부여 | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="자연어로 스마트폰을 자동화하는 Mobilerun" width="320">
</p>

- 🤖 자연어 명령으로 Android 및 iOS 기기 제어
- 🔀 OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter 및 OpenAI 호환 모델 사용
- 🧠 직접 작업을 실행하거나 복잡한 다단계 자동화를 위해 추론 모드(reasoning mode) 활성화
- 💻 CLI, 터미널 UI, Docker 또는 Python 코드에서 자동화
- 🐍 사용자 지정 도구, 구조화된 출력, 앱 카드 및 자격 증명으로 에이전트 확장
- 📸 접근성 트리와 스크린샷을 결합하여 시각적 이해 제공
- 🫆 Arize Phoenix 또는 Langfuse로 실행 추적

내 머신에서 에이전트를 실행하려면 프레임워크를 사용하세요. 로컬 머신에서 에이전트를 실행하지 않고도 로컬 휴대폰이나 클라우드 호스팅 가상/실물 휴대폰, 관리형 인프라 및 API 기반 기기 워크플로우를 위한 바로 사용 가능한 솔루션을 원한다면 [Mobilerun Cloud](https://cloud.mobilerun.ai)를 사용하세요. [벤치마크 결과 확인하기](https://mobilerun.ai/benchmark).

## 🎯 플랫폼 지원

| 대상 | 지원 여부 | 설정 |
| --- | :---: | --- |
| Android 실제 기기 | ✅ | `adb` 또는 [Portal](https://github.com/droidrun/mobilerun-portal) 앱 |
| Android 에뮬레이터 | ✅ | 실행 중인 에뮬레이터 (`adb`) |
| iOS 실제 기기 | ✅ | USB를 통한 [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) |
| iOS 시뮬레이터 | ✅ | [iOS Portal](https://github.com/droidrun/ios-portal) 앱 |
| [Mobilerun Cloud](https://mobilerun.ai)의 Android | ✅ | 호스팅된 휴대폰 또는 본인 기기 |
| [Mobilerun Cloud](https://mobilerun.ai)의 iOS | ✅ | 호스팅된 iPhone 또는 본인 기기 |

## 📦 설치

> **참고:** Python 3.14는 현재 지원되지 않습니다. Python `>=3.11,<3.14`를 사용해 주세요.

[`uv`](https://docs.astral.sh/uv/)로 Mobilerun을 설치합니다:

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

대부분의 LLM 제공업체는 기본적으로 포함되어 있습니다. Anthropic 지원을 원하면 선택적 extra를 설치하세요:

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 빠른 시작

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

시작하기 전에 [ADB](https://developer.android.com/studio/releases/platform-tools)가 설치되어 있고 개발자 옵션 및 USB 디버깅이 활성화된 Android 기기가 있는지 확인하세요. iOS의 경우 iPhone에는 [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup)를, 시뮬레이터에는 [iOS Portal](https://github.com/droidrun/ios-portal) 앱을 설정하세요.

### 1. 기기에 Portal 설치하기

```bash
mobilerun setup
```

이 명령은 Mobilerun Portal 앱을 설치하고 접근성 서비스를 활성화하여 로컬 제어를 위해 기기를 준비합니다.

### 2. 연결 확인하기

```bash
mobilerun ping
```

Portal이 설치되었고 접근 가능하다는 확인 메시지를 볼 수 있습니다.

### 3. LLM 제공업체 구성하기

```bash
mobilerun configure
```

마법사가 제공업체, 인증 방법 및 모델 선택을 안내합니다. `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` 또는 `MINIMAX_API_KEY` 같은 제공업체 환경 변수를 사용할 수도 있습니다.

### 4. 첫 번째 명령 실행하기

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

유용한 실행 옵션:

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

전체 [프레임워크 문서](https://docs.mobilerun.ai/framework/quickstart)를 읽어보세요.

## ⚙️ 기능

- **CLI:** 터미널에서 일회성 자연어 작업을 실행하고, 기기를 검사하고, 매크로를 재생하고, 디버깅합니다.
- **Python API:** Python으로 사용자 지정 모바일 자동화 워크플로우를 구축하고 사용자 지정 도구를 사용합니다.
- **Android 및 iOS 지원:** Portal 앱을 통해 Android를, `mobilerun-ios`를 통해 iPhone을, iOS Portal 앱을 통해 iOS 시뮬레이터를 제어합니다.
- **Portal 기반 제어:** Portal 런타임에서 UI 트리, 스크린샷, 텍스트 입력, 제스처, 앱 실행 및 기기 상태를 사용합니다.
- **Vision 모드:** `--vision`으로 스크린샷을 LLM에 전송하거나, `--vision-only`로 스크린샷 전용 제어를 사용합니다(접근성 트리 정보가 없는 앱에 유용).
- **Reasoning 모드:** 더 길거나 복잡한 작업에서 관리자-실행자 계획을 위해 `--reasoning`을 사용합니다.
- **트레이싱 및 텔레메트리:** Arize Phoenix, Langfuse, 저장된 궤적 및 상세 로그로 실행을 디버깅합니다.
- **구조화된 출력:** 모바일 워크플로우에서 구조화된 데이터를 반환합니다.
- **앱 카드 및 사용자 지정 도구:** 앱별 가이드를 추가하여 사용 사례에서 에이전트 성능을 높입니다.
- **Docker:** 재현 가능한 로컬 환경을 위해 컨테이너에서 Mobilerun을 실행합니다.

## ☁️ 프레임워크 vs 클라우드

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| 적합한 용도 | 내 머신과 기기에서 로컬로 에이전트 실행 | 바로 사용 가능한 로컬 휴대폰 제어, 호스팅된 실제 또는 가상 기기, API 워크플로우 및 관리형 기기 운영 |
| 런타임 | 내 머신 | Mobilerun 관리형 인프라 |
| 인터페이스 | CLI, Docker 및 Python API | 대시보드, REST API, SDK 및 호스팅된 기기 |

에이전트 런타임을 로컬에서 완전히 제어하려면 프레임워크를 사용하세요. 로컬에서 에이전트를 실행하지 않고 관리형 기기, 플릿 워크플로우 또는 클라우드 API를 원한다면 [Mobilerun Cloud](https://cloud.mobilerun.ai)를 사용하세요. [프레임워크 개요](https://docs.mobilerun.ai/framework/overview)와 [클라우드 문서](https://docs.mobilerun.ai)에서 자세히 알아보세요.

### 무엇을 선택해야 할까요?

- 로컬 에이전트 실행과 코드 수준 제어를 원한다면 **Mobilerun Framework**를 선택하세요.
- 에이전트를 로컬에서 실행하지 않고 관리형 휴대폰, API 및 확장성을 원한다면 **Mobilerun Cloud**를 선택하세요.

### 클라우드 기기 유형

| 기기 유형 | 설명 | 적합한 용도 |
| --- | --- | --- |
| Personal | Mobilerun Cloud에 연결된 본인 소유 하드웨어 | 보유 중인 기기에서 빠른 자동화 |
| Cloud Phone (호스팅됨) | 즉시 사용 가능한 클라우드 호스팅 휴대폰 | 확장 가능한 호스팅 자동화 |
| Physical Phone (호스팅됨) | 에뮬레이션이 아닌 실제 하드웨어 | 실제 기기 동작(센서, 카메라, 푸시, 결제)이 필요한 QA 및 워크플로우 |

### Cloud Phone에서 에이전트 실행하기

에이전트에게 앱의 온보딩 흐름을 테스트해 달라고 요청하세요: 앱 열기, 환영 화면 완료, 테스트 계정으로 로그인, 홈 화면 로드 확인. 각 단계를 실시간으로 지켜보고 결과를 검사해 실패 원인을 진단하세요.

### Cloud Phone의 Google 지도로 리드 생성하기

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="클라우드 기기의 Google 지도로 비즈니스 리드를 생성하는 Mobilerun" width="800">
</a>

## 🧩 에이전트 스킬

[mobile-harness](https://github.com/droidrun/mobile-harness) 스킬로 Claude Code, Codex 또는 다른 코딩 에이전트에게 Android 및 iOS 기기에 대한 직접 제어 권한을 부여하세요. 아래 내용을 에이전트에 복사해 붙여넣으세요:

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

이 스킬은 에이전트에게 로컬 기기(ADB, Portal, iPhone, iOS 시뮬레이터)와 Mobilerun Cloud 휴대폰을 제어하는 방법을 가르쳐 줍니다.

## 🎬 데모 영상

### 프롬프트로 숙소 예약하기

Mobilerun이 숙소를 검색하는 동안의 다단계 탐색, 텍스트 입력 및 앱 상태 추론을 보여줍니다.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="프롬프트로 숙소를 예약하는 Mobilerun" width="800">
</a>

### 인기 콘텐츠 찾기

자연어 작업에서 브라우징, 앱 탐색 및 결과 추출을 보여줍니다.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="프롬프트로 인기 콘텐츠를 찾는 Mobilerun" width="800">
</a>

## 💡 활용 사례 예시

- 모바일 앱 QA 및 회귀 테스트
- 비기술 사용자를 위한 안내형 워크플로우
- 모바일 기기에서의 반복 작업 자동화
- 일정, 알림 또는 사용자 지정 트리거 기반의 이벤트 기반 자동화
- 네이티브 모바일 앱에서 데이터 추출
- 여러 기기 및 OS 버전에서 동일한 흐름을 병렬로 테스트

## 🌐 Mobilerun 에코시스템

Mobilerun은 AI 에이전트로 실제 휴대폰을 구동하기 위한 툴킷의 일부입니다:

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**: 휴대폰을 제어하고 자동화할 수 있는 Android 앱.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**: USB를 통해 iPhone을 이 프레임워크(`--local`) 또는 Mobilerun Cloud에 연결합니다.
- **[iOS Portal](https://github.com/droidrun/ios-portal)**: 프레임워크가 iOS 시뮬레이터를 구동할 수 있게 해주는 iOS 앱.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**: Claude Code, Codex, OpenClaw가 Android, iOS 및 클라우드 휴대폰을 제어할 수 있게 해주는 에이전트 스킬. 앱 카드가 각 앱의 작동 방식을 에이전트에게 알려주며, 공유 메모리가 작업 간에 학습 내용을 유지합니다. AndroidWorld에서 100%, iOSWorld에서 98.34%를 기록했습니다([벤치마크 결과](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)**: AI 에이전트를 위한 클라우드 휴대폰. 실제 기기에서 에이전트를 테스트하고 실행할 수 있는 호스팅 Android 휴대폰과 전용 iPhone을 제공하며, 로그인 및 인증 같은 엔드투엔드 흐름이 자체 앱에서 작동하도록 전화번호와 받은 편지함을 갖추고 있고, 현지화 테스트를 위한 다중 리전 기기와 예약 및 이벤트 트리거를 지원합니다. REST API, [Python](https://github.com/droidrun/mobilerun-sdk-python) 및 [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript) SDK 또는 MCP를 통해 제어하고 모든 단계를 실시간으로 확인하세요.

## 📚 문서

- [프레임워크 빠른 시작](https://docs.mobilerun.ai/framework/quickstart)
- [Mobilerun Cloud 빠른 시작](https://docs.mobilerun.ai/quickstart)
- [기기 설정](https://docs.mobilerun.ai/framework/guides/device-setup)
- [CLI 가이드](https://docs.mobilerun.ai/framework/guides/cli)
- [SDK 레퍼런스](https://docs.mobilerun.ai/framework/sdk/reference)
- [사용자 지정 도구](https://docs.mobilerun.ai/framework/features/custom-tools)
- [에이전트 아키텍처](https://docs.mobilerun.ai/framework/concepts/architecture)
- [구조화된 출력](https://docs.mobilerun.ai/framework/features/structured-output)
- [트레이싱](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 기여하기

기여를 환영합니다. 부담 없이 Pull Request를 제출하거나 이슈를 열어주세요.

## 📄 라이선스

이 프로젝트는 MIT 라이선스하에 배포됩니다. 자세한 내용은 [LICENSE](./LICENSE)를 참조하세요.

## 보안 검사

변경 사항을 제출하기 전에 보안 문제를 확인하려면 다음을 실행하세요:

```bash
bandit -r mobilerun
safety scan
```
