<h1 align="center">
  <img src="assets/icon48.png" alt="Smart Menlo Logo" style="width: 32px; height: 32px;"> Smart Menlo
</h1>

<div align="center" style="line-height: 1.5;">
  <img alt="Chrome Extension" src="https://img.shields.io/badge/Chrome-Extension-brightgreen.svg">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-blue.svg">
  <a href="LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/badge/License-MIT-lightgrey.svg"></a>
  <br>
  <a href="https://github.com/bzantium/smart-menlo" target="_blank"><img alt="GitHub Repo" src="https://img.shields.io/badge/View_Source-GitHub-181717?logo=github"></a>
</div>

<div align="center">
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=en">English</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=zh">中文</a>
</div>

---

### 문제점

Menlo Security를 사용하는 기업 환경에서는 VPN 솔루션에 따라 서로 다른 불편함이 발생합니다:

- **Global Protect**: VPN이 대부분의 사이트를 자동으로 Menlo를 통해 리디렉션하지만, 일부 URL(예: `x.com`)이 누락됩니다. 누락된 사이트를 강제로 Menlo를 통해 열 수 있는 간편한 방법이 없고, `prod`/`dev` 모드를 전환하려면 관리자 페이지로 직접 이동해야 합니다.
- **Ivanti**: 자동 리디렉션이 지원되지 않아 사이트가 차단되면 URL을 수동으로 복사해 Menlo를 통해 열어야 합니다. 동료가 공유한 Menlo 링크 역시 원래 사이트에 접속하려면 접두사를 직접 제거해야 합니다.

### 해결책: Smart Menlo 🚀

**Smart Menlo**는 사용자의 VPN 환경에 따라 Menlo Security 리디렉션을 관리해 주는 Chrome 확장 프로그램입니다. **Global**과 **Ivanti** 두 가지 모드를 지원하여 서로 다른 VPN 환경을 자동으로 처리합니다.

### 🚧 개발 상태

이 프로젝트는 현재 활발히 개발 중입니다. 문제를 발견하거나 제안 사항이 있다면 [이슈를 등록](https://github.com/bzantium/smart-menlo/issues)해 주세요!

---

### 주요 기능

#### Global 모드 (자동)

**Global Protect** VPN 사용자를 위해 설계되었습니다.

- **VPN 상태 감지**: 정책 엔드포인트를 확인하여 VPN 연결 여부를 자동으로 감지합니다. 팝업에 `VPN: On (prod/dev)` 또는 `VPN: Off`를 표시합니다.
- **prod/dev 모드 전환**: 관리자 페이지를 방문할 필요 없이 팝업에서 바로 `prod`와 `dev` VPN 모드를 전환할 수 있습니다.
- **세션 타이머**: 남은 VPN 세션 시간을 진행 막대로 표시합니다. 네이티브 헬퍼가 설치되어 있으면 GlobalProtect 로그에서 정확한 연결 시각을 읽어오고, 그렇지 않으면 확장 프로그램이 연결을 처음 감지한 시점을 기준으로 추정합니다.
- **만료 알림**: 세션 만료가 가까워지면 툴바 아이콘의 점이 깜박입니다(1시간 남았을 때 느리게 깜박임, 10분 남았을 때 빠르게 깜박임).
- **강제 목록(Force List)**: VPN이 `prod` 모드일 때 강제 목록에 포함된 URL은 항상 Menlo를 통해 라우팅됩니다. VPN 자동 리디렉션에서 누락되는 사이트를 보완해 줍니다.
- **지능형 링크 처리**: 강제 목록에 없는 URL에서는 Menlo 접두사를 제거하여 바로 접속할 수 있게 합니다. `prod`가 꺼져 있으면 모든 Menlo 접두사가 자동으로 제거됩니다.

#### Ivanti 모드 (수동)

**Ivanti** VPN 사용자를 위해 설계되었습니다.

- **수동 켜기/끄기 토글**: 스위치 하나로 Menlo 리디렉션을 켜거나 끌 수 있습니다.
- **강제 목록**: 확장 프로그램이 활성화되어 있을 때 강제 목록의 URL은 항상 Menlo를 통해 라우팅됩니다.
- **자동 폴백(Fallback)**: 사이트 연결에 실패하면 Smart Menlo가 자동으로 Menlo Security를 통해 다시 시도합니다.
- **지능형 링크 처리**: 강제 대상이 아닌 URL에서 Menlo 접두사를 제거하여 직접 접속할 수 있게 합니다.

#### 공통 기능

- **강제 목록 관리**: URL 패턴을 추가, 수정 및 삭제할 수 있으며 강제 목록 활성화 여부를 개별적으로 전환할 수 있습니다.
- **현재 페이지를 Menlo로 열기**: 버튼 한 번으로 현재 활성 탭을 Menlo Security를 통해 엽니다.
- **다국어 지원**: English, 한국어, 日本語, 中文을 지원합니다.

---

### 설치 방법

1. 이 저장소를 클론합니다:
    ```sh
    git clone https://github.com/bzantium/smart-menlo.git
    ```
2. Chrome을 열고 `chrome://extensions/`로 이동합니다.
3. 오른쪽 상단의 **개발자 모드**를 활성화합니다.
4. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 클론한 저장소 폴더를 선택합니다.
5. (선택 사항) 빠르게 접근할 수 있도록 확장 프로그램을 툴바에 고정합니다.

#### 세션 타이머 설정 (선택 사항, Global 모드 전용)

정확한 남은 VPN 세션 시간을 확인하려면 네이티브 헬퍼를 설치하세요:

```sh
cd smart-menlo
bash install.sh
```

이 스크립트는 GlobalProtect 이벤트 로그를 읽어 현재 VPN 세션이 시작된 시각을 확인하는 경량 스크립트를 등록합니다. 확장 프로그램 ID를 자동으로 감지하며, 설치된 모든 Chromium 기반 브라우저(Chrome, Arc, Chromium, Edge)에 대해 설치를 진행합니다.

- **헬퍼가 없는 경우**, 타이머는 확장 프로그램이 VPN 연결을 처음 감지한 시각을 기준으로 추정합니다.

---

### 강제 목록 규칙

| 규칙 유형 | 예시 | 동작 |
| :--- | :--- | :--- |
| **서브도메인** (`/` 없음) | `notion.site` | 해당 도메인과 모든 서브도메인에 일치합니다.<br>`https://www.notion.site` → 리디렉션<br>`https://bzantium.notion.site` → 리디렉션 |
| **경로** (`/` 포함) | `huggingface.co/papers` | 해당 정확한 경로로 시작하는 URL에 일치합니다.<br>`https://huggingface.co/papers/2305.12345` → 리디렉션<br>`https://huggingface.co/models` → 리디렉션하지 않음 |

---

### 아키텍처

```
smart-menlo/
├── manifest.json          # Chrome Extension Manifest V3 config
├── background.js          # Service worker entry point (dispatcher)
├── bg-shared.js           # Shared constants, state, URL matching, icon rendering
├── bg-global.js           # Global mode: VPN policy check, native host query
├── bg-ivanti.js           # Ivanti mode: navigation handler
├── popup.html             # Extension popup UI
├── popup.js               # Shared popup logic (i18n, force list, mode switching)
├── popup-global.js        # Global mode UI (VPN status, session timer)
├── popup-ivanti.js        # Ivanti mode UI (enable toggle)
├── style.css              # Popup styles
├── install.sh             # Native helper installer (session timer)
├── native/                # Native messaging host source
│   ├── com.smartmenlo.sessiond.py    # Python script (reads GP logs)
│   └── com.smartmenlo.sessiond.json  # Chrome native messaging manifest
├── _locales/              # Translations (en, ko, ja, zh)
└── assets/                # Extension icons
```

---

### 문제 해결

- **확장 프로그램이 작동하지 않나요?** `chrome://extensions`에서 확장 프로그램을 새로고침하거나 VPN APP 모드를 전환해 보세요.
- **VPN 상태가 "Switching"에서 멈춰 있나요?** 확장 프로그램을 새로고침하면 전환 상태가 자동으로 초기화됩니다.
- **Global 모드에서 강제 목록이 작동하지 않나요?** VPN이 `prod` 모드인지, 그리고 강제 목록 토글이 켜져 있는지 확인하세요.

---

### 라이선스

[MIT](LICENSE) © Minho Ryu
