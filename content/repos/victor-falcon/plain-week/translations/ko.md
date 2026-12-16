<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week: 간결하고 명확한 한 주. 미니멀한 주간 플래너이자 할 일 목록입니다." width="100%">
  </picture>
</p>

<p align="center">
  <strong>간결하고 명확한 한 주.</strong><br>
  <strong>한 화면에 담기는 일주일. 로컬 우선 및 프라이버시 보호: 계정이 필요 없으며, 할 일은 브라우저에 저장되고
  오프라인에서도 작동합니다. 무료이며 MIT 라이선스를 따릅니다.</strong><br>
  브라우저와 개인 서버에서는 무료이며, plainweek.eu의 기기 간 동기화는 주당 새 할 일 5개까지 무료로 제공되고
  플랜을 이용하면 제한이 해제됩니다.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week 실행 화면: 요일별로 할 일을 바로 입력하고 요일 간에 드래그 앤 드롭으로 이동" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="라이선스: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="최신 릴리스"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="테스트"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="GHCR의 Docker 이미지"></a>
</p>

## 시작하기

- 🌐 **[plainweek.eu](https://plainweek.eu)에서 바로 사용하기.** 열기만 하면 회원가입 없이 즉시 일정을 계획할 수 있습니다.
- 🐳 **Docker로 실행하기.** 하나의 컨테이너와 볼륨의 SQLite만 있으면 되며 다른 서비스는 필요 없습니다. 실행 후 http://localhost:8080 으로 접속하세요.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **[Coolify](https://coolify.io)에 배포하기.** **Docker Compose Empty** 리소스를 생성하고
  [템플릿](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml)을 붙여 넣은 뒤, `plainweek` 서비스의 도메인을 설정하고 배포하세요([자세히 보기](./docs/self-hosting.md#coolify)).

> ⭐ **Plain Week가 유용하다면 스타(Star)를 눌러 다른 사람들도 찾을 수 있게 도와주세요.** 아이디어, 질문 또는 피드백이 있다면
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions)에서 인사해 주세요.

## 주요 기능

- ⚡ **빠른 입력.** 빈 줄을 클릭하고 입력한 뒤 Enter를 누르고 계속 입력하세요. "17:30 Gym"을 입력하면 시간이 자동으로 설정됩니다.
- 🔁 **반복 작업.** N일마다, 매주 원하는 요일마다 또는 매월 특정 날짜마다 반복할 수 있으며 종료일도 선택할 수 있습니다.
  한 번의 일정만 수정·이동하거나 해당 일정과 이후의 모든 일정을 함께 수정·이동할 수 있습니다.
- 🎨 **색상, 메모 및 하위 작업.** 8가지 색상, 일반 텍스트 메모, 체크리스트를 하나의 작업 대화 상자에서 모두 관리합니다.
- ↔️ **드래그 앤 드롭.** 하루 내에서 순서를 바꾸거나 다른 요일 및 '언젠가'로 이동하고, 화면 가장자리에 놓아 다른 주로 보낼 수 있습니다. 마우스, 터치, 키보드를 모두 지원합니다.
- 🖱️ **오른쪽 클릭으로 추가 작업.** 컨텍스트 메뉴에서 색상 지정, 복제, 삭제 또는 내일, 다음 주, '언젠가'로 이동할 수 있으며 실행 취소도 지원합니다.
- ⌨️ **키보드 단축키.** h / j / k / l 또는 화살표 키로 이동하고, H / L 또는 Shift ← / → 키로 주를 전환하고, T 키로 오늘로 돌아갑니다.
- 📴 **오프라인 우선 및 설치 가능.** 데이터는 IndexedDB에 저장되며 인터넷 연결 없이도 로드 및 작동하고 앱(PWA)으로 설치할 수 있습니다.
- 🔄 **선택적 계정 및 동기화.** 게스트로 완전 로컬 환경에서 시작할 수 있습니다. 개인 서버 또는
  [plainweek.eu](https://plainweek.eu)(주당 새 할 일 5개까지 무료, 플랜 이용 시 무제한)에 계정을 만들면 기기 간 동기화가 가능하며,
  로컬에서 작업한 내용도 그대로 유지됩니다.
- 📦 **내보내기 및 가져오기.** 계정이 있으면 설정 › 데이터에서 모든 할 일을 JSON으로 다운로드해 어떤 인스턴스에서든 복원할 수 있습니다.
- 🌗 **라이트/다크 모드 및 오른쪽에서 왼쪽(RTL) 레이아웃 지원.**
- 🏠 **단일 컨테이너 셀프 호스팅.** GHCR의 Docker 이미지, Coolify 템플릿, SQLite만 사용하며 다른 서비스가 필요하지 않습니다.

![Plain Week: 라이트 모드의 주간 보기](./docs/images/desktop-light.png)

| 다크 모드                                                         | 작업 대화 상자                                          |
| ----------------------------------------------------------------- | ------------------------------------------------------- |
| ![다크 모드의 주간 보기](./docs/images/desktop-dark.png)          | ![작업 대화 상자](./docs/images/dialog-light.png)       |

| N일마다 반복                                                            | 오른쪽 클릭 메뉴                                                |
| ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| ![작업 반복 옵션](./docs/images/repeat-light.png)                       | ![작업 컨텍스트 메뉴](./docs/images/context-menu-light.png)     |

| 내보내기 및 가져오기                                                            | 작업 대화 상자(다크)                                             |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![설정 › 데이터: 내보내기 및 가져오기](./docs/images/settings-data-light.png)   | ![다크 모드의 작업 대화 상자](./docs/images/dialog-dark.png)     |

| 모바일(라이트)                                                             | 모바일(다크)                                                            |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="모바일(라이트)" width="300"> | <img src="./docs/images/mobile-dark.png" alt="모바일(다크)" width="300"> |

## 로컬 개발

요구 사항: PHP 8.3+(8.5 권장), Composer, bun 1.3+, Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

실행 후 http://127.0.0.1:8000 으로 접속하세요.

푸시하기 전에 CI에서 실행하는 검사를 실행하세요:

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## 셀프 호스팅

하나의 컨테이너와 볼륨의 SQLite만 있으면 되며 다른 서비스는 필요 없습니다. [시작하기](#get-started)의 `docker run` 한 줄이면 충분합니다.
또한 [Coolify](https://coolify.io) 템플릿, 모든 서버용 `docker-compose.yml`, Docker 없이 실행하는 가이드 및 모든 환경 변수(이메일, Google 캘린더, 알림)는
[docs/self-hosting.md](./docs/self-hosting.md)를 참고하세요.

## 문서

아키텍처(오프라인 우선 및 동기화 규약), 스타일 가이드, 기술 스택 및 컨벤션은 [docs/](./docs/README.md)에서, 각 릴리스의 변경 사항은 [CHANGELOG.md](./CHANGELOG.md)에서 확인할 수 있습니다.

## 라이선스

[MIT](./LICENSE)
