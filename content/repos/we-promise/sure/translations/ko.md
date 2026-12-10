[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Skylight에서 성능 데이터 보기](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="저축에 관한 질문에 답하는 AI 어시스턴트 옆에 두 개의 열(현금 흐름, 순자산, 지출 및 유출)로 구성된 Sure 대시보드" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure: 모두를 위한 개인 금융 앱

<b>참여하기: [Discord](https://discord.gg/36ZGBsxYEK) • [웹사이트](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> 이 저장소는 현재 중단된 Maybe Finance 프로젝트의 커뮤니티 포크입니다. <br />
> [최종 릴리스](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0) 문서에서 자세히 알아보세요.

## 배경 이야기

[Maybe Finance](https://github.com/maybe-finance/maybe)(아카이브/중단된 저장소) 팀은 2021~2022년 대부분을 들여 모든 기능을 갖춘 개인 금융 및 자산 관리 앱을 개발했습니다. 구독에 포함된 형태로 사용자를 실제 CFP/CFA와 연결해 주는 "Ask an Advisor" 기능까지 갖추고 있었습니다.

하지만 사업적인 측면이 잘 풀리지 않아 2023년 중반 앱 개발을 중단했습니다.

개발(직원, 계약자, 데이터 제공업체, 인프라 등)에 거의 100만 달러를 지출한 뒤, 팀은 앱을 오픈 소스로 공개했습니다. 목표는 사용자가 무료로 셀프 호스팅할 수 있게 하고, 궁극적으로는 소액의 요금으로 호스팅 버전을 출시하는 것이었습니다.

실제로 호스팅 버전을 출시하기도 했습니다 … 잠시 동안요.

그마저도 지속 가능한 B2C 비즈니스로는 이어지지 않았고, 그래서 지금 우리가 여기에 있습니다: 코드베이스를 계속 살려두고 앞으로 어디까지 발전할 수 있는지 보기 위해 커뮤니티가 유지 관리하는 포크를 운영하고 있습니다.

함께해 주세요!

## Sure 호스팅

Sure는 [Docker로 셀프 호스팅](docs/hosting/docker.md)할 수 있는 완벽하게 동작하는 개인 금융 앱입니다.
Sure는 브라우저, macOS 데스크톱 앱, 모바일 앱, API 클라이언트 및 LLM 에이전트에서 접근할 수 있습니다. 개요는 [Sure 클라이언트](docs/clients.md)를 참조하세요.

## 포크 및 출처 표기

이 저장소는 아카이브된 Maybe Finance 저장소의 커뮤니티 포크입니다.
AGPLv3 라이선스하에 자유롭게 포크할 수 있지만, 이곳에 남아 함께 기여해 주시면 더욱 감사하겠습니다.

규정을 준수하고 상표권 문제를 방지하려면:

- 원본 [AGPLv3 라이선스](https://github.com/maybe-finance/maybe/blob/main/LICENSE)를 반드시 포함하고, 포크가 Maybe Finance를 기반으로 하지만 Maybe Finance Inc.와 **제휴하거나 보증받지 않았음**을 README에 명확히 명시하세요.
- "Maybe"는 Maybe Finance Inc.의 상표이므로 포크된 저장소에서 사용하는 것(또는 로고 사용)은 허용되지 않습니다.

## 성능 문제

데이터가 많은 앱에서는 필연적으로 성능 문제가 발생합니다. 데모 사이트에서 발견된 문제가 있는 요청과 디버깅에 도움이 되는 스택 트레이스를 보여주는 공개 대시보드를 마련해 두었습니다.

[https://www.skylight.io/app/applications/s6PEZSKwcklL/recent/6h/endpoints](https://oss.skylight.io/app/applications/s6PEZSKwcklL/recent/6h/endpoints)

성능 개선에 도움이 되는 모든 기여를 환영합니다.

## 로컬 개발 환경 설정

**앱을 _셀프 호스팅_하려는 경우 [이 가이드를 읽어 시작하세요](docs/hosting/docker.md).**
가이드에 안내된 대로 [최신 릴리스](https://github.com/we-promise/sure/releases/latest)에서 compose 파일을 다운로드하세요. `main` 브랜치의 `compose.example*.yml` 파일은 개발 버전을 따르므로 `stable`보다 최신 이미지가 필요할 수 있습니다.

아래 지침은 개발자가 앱에 기여를 시작하기 위한 안내입니다.

### 요구 사항

- 필요한 Ruby 버전은 `.ruby-version` 파일을 참조하세요
- PostgreSQL > 9.3 (최신 안정 버전 권장)
- Redis > 5.4 (최신 안정 버전 권장)

### 시작하기
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

http://localhost:3000 주소로 접속하여 앱을 확인하세요.

선택 사항인 데모 데이터를 로드했다면 다음 자격 증명으로 로그인하세요:

- 이메일: `user@example.com`
- 비밀번호: `Password1!`

자세한 지침은 아래 가이드를 참조하세요.

### 설정 가이드

- [Mac 개발 환경 설정](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Linux 개발 환경 설정](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Windows 개발 환경 설정](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers — [이 가이드](https://code.visualstudio.com/docs/devcontainers/containers)를 방문하세요

### 원클릭 설치

Render는 각 버튼의 대상 브랜치 저장소 루트에 `render.yaml`이 있기를 기대합니다. 브랜치별 준비된 Blueprint 파일은 별도 저장소의 `branches/<branch-name>/render.yaml`에 있으며, 해당하는 각 브랜치 루트에 복사할 수 있습니다.

[![CoreHost에서 Sure 이용: 월 US$2.30부터](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| 옵션 | 배포 내용 | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure 웹, Sidekiq 워커, Render Postgres, Render Key Value. AI 토큰은 의도적으로 비워 둡니다. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | OpenAI 기반 AI 설정이 포함된 Sure, pgvector 지원 Postgres, Sidekiq, Render Key Value. Render가 OpenAI 토큰을 요청합니다. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | 외부 어시스턴트 설정과 Render에서 OpenClaw 게이트웨이를 관리하는 AlphaClaw가 포함된 Sure. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Weeny Cloud에 Sure 배포](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## 라이선스 및 상표

Maybe와 Sure는 모두 [AGPLv3 라이선스](https://github.com/we-promise/sure/blob/main/LICENSE)하에 배포됩니다.
- "Maybe"는 Maybe Finance, Inc.의 상표입니다.
- "Sure"는 상표가 아니며 이 커뮤니티 포크를 지칭합니다.
