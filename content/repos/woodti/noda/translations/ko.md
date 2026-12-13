<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Noda 앱 아이콘" />

# Noda

**macOS를 위해 순수 Swift 네이티브로 제작된 무한 화이트보드 및 아키텍처 다이어그램 도구**

*Excalidraw의 손그림 감성 × Draw.io의 정밀한 아키텍처 × 로컬 우선(Local-First) × AI 네이티브*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="공식 웹사이트" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="사용자 가이드" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 그룹" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>공식 사이트</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>사용자 가이드</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>직접 다운로드</b></a> ·
  <a href="https://t.me/noda_mac"><b>Telegram 그룹</b></a> ·
  <a href="#双风格与主题工作室">비주얼</a> ·
  <a href="#为什么选择诺达画板">비교</a> ·
  <a href="#安装与使用">설치</a> ·
  <a href="#常用快捷键">단축키</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[English](https://zdoc.app/en/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 실제 구동 데모: 듀얼 스타일 전환, 엔지니어링 블루프린트, 마인드맵 및 인터랙티브 표" width="100%" />

</div>

---

> **Excalidraw의 손그림 화이트보드 + Draw.io의 아키텍처 정밀도에 네이티브 마인드맵, Markdown 표, AI Skills를 더했습니다.**
> Noda는 **Swift + SwiftUI + AppKit** 기반으로 서드파티 의존성 없이 완전 네이티브로 구현되었으며 macOS 26 Liquid Glass 디자인 언어를 따릅니다. 설치 파일은 약 **3.5 MB**에 불과하고 Electron 없이 즉시 실행되며 120Hz의 부드러운 확대/축소를 제공합니다. 모든 보드는 사용자의 Mac에 열린 파일로 저장되며 영구 무료 오픈소스입니다.
>
> 🌐 **공식 사이트**: [woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **전체 사용자 가이드**: [woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **다운로드**: [woodui.com/noda/download](https://woodui.com/noda/download/)

---

## 듀얼 스타일 & 테마 스튜디오

하나의 다이어그램으로 브레인스토밍부터 기술 리뷰 문서 삽입까지 한 번에 해결하세요. 하단에서 클릭 한 번으로 **Excalidraw 손그림 질감**과 **Draw.io 정밀 아키텍처 스타일**을 전환할 수 있으며, **7가지 엄선된 캔버스 테마**(Warm Paper, Pure White, Eye-Care Cyan, Clear Sky, Engineering Blueprint, Deep Space Dark, 시스템 설정)와 **5가지 무한 배경 패턴**(도트, 엔지니어링 모눈, 30° 등각 그리드, 줄무늬, 단색)을 지원합니다.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw 손그림 스타일 + Warm Paper 도트" />
      <br />
      <sub><b>손그림 질감 · Warm Paper</b> — 손그림 감성으로 부담 없이 아이디어 스케치</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io 정밀 아키텍처 + Engineering Blueprint 테마" />
      <br />
      <sub><b>정밀 아키텍처 · 블루프린트</b> — 날카로운 벡터와 직교 라우팅으로 바로 발표 자료에 활용</sub>
    </td>
  </tr>
</table>

- **다중 페이지 워크북(`⌘T`)**: 하나의 보드 파일 안에 「시스템 아키텍처」, 「마인드맵」, 「릴리스 일정」 등 여러 캔버스를 자유롭게 구성할 수 있습니다.
- **스마트 앵커 연결선**: 노드 가장자리에 마우스를 올리면 스냅 화살표를 바로 끌어낼 수 있으며, 노드를 이동하면 연결선이 자동 재라우팅됩니다. 곡선, 직선, 90° 직교선을 모두 지원합니다.

---

## 매끄러운 작업 흐름: 마인드맵, 표, 타이포그래피

단순한 상자와 화살표를 넘어 엔지니어와 프로덕트 매니저가 가장 자주 사용하는 **아키텍처 다이어그램, 마인드맵, 데이터 표**를 하나의 무한 캔버스에 통합하여 키보드만으로 막힘없이 작업할 수 있습니다.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="플로팅 텍스트 서식 막대, 속성 인스펙터 및 3가지 자동 마인드맵 레이아웃 시연" width="100%" />
</div>

<br />

- **네이티브 인터랙티브 마인드맵(`M`)**
  - `Tab`으로 하위 노드 추가, `⌘↩`로 동급 노드를 추가해 생각의 흐름이 끊기지 않습니다.
  - **좌우 균형 / 오른쪽 펼침 / 하향 조직도** 3가지 자동 레이아웃을 원클릭으로 전환하며, 브랜치 접기(`+N` 배지)와 Markdown 개요 내보내기를 지원합니다.
- **편집 가능한 구조화 표(`G`)**
  - 셀을 더블클릭해 테두리 없이 바로 편집하고, `Tab` / `⇧Tab`으로 연속 이동(마지막 셀에서는 자동으로 행 추가)하며, 세로선을 드래그해 열 너비를 자유롭게 조절할 수 있습니다.
  - 아무 **Markdown 표**나 복사해 캔버스에 `⌘V`로 붙여넣으면 즉시 편집 가능한 인터랙티브 표로 생성되며, 원클릭으로 다시 Markdown으로 내보낼 수 있습니다.
- **직관적인 텍스트 & 플로팅 서식**
  - 드래그로 텍스트 상자를 그리거나 도형을 더블클릭해 문자를 편집할 수 있으며, 선택 시 상단에 **Liquid Glass 서식 막대**(글자 크기 `A- / A+`, 굵게, 글꼴, 정렬, 색상)가 나타납니다. 순수 텍스트 상자는 네 모서리를 드래그해 글자 크기를 바로 조절할 수 있습니다.

---

## AI 네이티브, 갤러리 & 밀리초 단위 병음 검색

아이디어 구상부터 다이어그램 완성까지, 몇 장의 스케치부터 수백 개의 아키텍처 문서까지 모든 작업이 로컬에서 밀리초 단위로 반응합니다.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="갤러리 폴더, 병음 초성 검색, AI & Skills 스튜디오, Mermaid 양방향 편집 및 ⌘K 명령 팔레트" width="100%" />
</div>

<br />

- **AI & Skills 아키텍처 스튜디오(`⇧⌘A`)**
  - **4가지 모드**: 한 문장으로 **아키텍처 다이어그램**, **마인드맵**, **데이터 표**를 생성하고, 기존 캔버스의 일부를 추가·수정·삭제하는 **정밀 부분 편집**을 지원합니다(모든 변경 사항은 `⌘Z` 한 번으로 실행 취소 가능).
  - **조합 가능한 `SKILL.md` 스킬 체계**: 클라우드 네이티브 아키텍트, AI Agent & RAG 블루프린트, 프로덕트 플로우차트, DB ER 다이어그램, Apple 네이티브 아키텍처, 장애 분석 등 8가지 전문 스킬이 내장되어 있으며, 언제든 Markdown Skill을 새로 만들거나 가져와 팀 표준을 정립할 수 있습니다.
  - **유연한 모델 연동**: DeepSeek, Apple Intelligence 온디바이스 모델, 임의의 OpenAI 호환 API(`/v1` 자동 보완), 키가 필요 없는 로컬 **Ollama**를 지원하며 설정에서 원클릭 「연결 테스트」를 제공합니다.
- **비주얼 갤러리 & 로컬 폴더(`⇧⌘O`)**
  - `~/Documents/Noda/` 아래의 실제 중첩 폴더와 직접 매핑되는 WYSIWYG 실시간 썸네일 갤러리로, 고정, 카테고리 이동, 복제를 지원하며 Finder, Git, iCloud로 자유롭게 백업·관리할 수 있습니다.
- **밀리초 풀스택 병음 검색(`⌘F`) & 시스템 Spotlight**
  - **중국어 전체 병음 및 병음 초성**(예: `jg` 입력 시 「架构」, `swdt` 입력 시 「思维导图」 즉시 매칭), 다중 키워드 조합, `#标签`, `@角色` 필터 및 갤러리 전체 보드 본문 검색을 지원합니다.
  - 보드 저장 시 macOS **Spotlight**와 자동 동기화되어 `⌘Space`에서도 바로 보드를 열 수 있습니다.
- **개방형 포맷, 종속성 제로**
  - **Mermaid 양방향 스튜디오(`⇧⌘M`)**가 내장되어 코드와 캔버스를 자유롭게 상호 변환합니다.
  - **Excalidraw(`.excalidraw`)**, 벡터 **SVG**, **2× 고해상도 PNG** 네이티브 가져오기/내보내기를 지원합니다(`⇧⌘C`로 고화질 이미지 클립보드 즉시 복사).

---

## 왜 Noda인가요?

| 기능 | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **순수 네이티브 macOS 성능 (Electron 제로)** | ✅ Swift 네이티브 | ❌ Web / PWA | ❌ Electron / Web | ✅ 네이티브 |
| **손그림 ↔ 정밀 아키텍처 원클릭 전환** | ✅ 듀얼 엔진 | 손그림 전용 | 아키텍처 전용 | ❌ |
| **네이티브 마인드맵(다중 레이아웃) & 표** | ✅ 깊은 네이티브 통합 | ❌ | 부분 지원 | ❌ |
| **실제 로컬 폴더 + 썸네일 갤러리** | ✅ 로컬 우선 | 수동 관리 | 수동 관리 | iCloud 전용 |
| **중국어 병음 전문 고속 검색 + Spotlight** | ✅ ms 전체 보드 검색 | ❌ | ❌ | 기본 검색 |
| **AI Skills 생성 + 정밀 부분 편집** | ✅ 네이티브 내장 | 기본 텍스트 생성 | ❌ | ❌ |
| **Mermaid & Excalidraw 양방향 호환** | ✅ 모두 지원 | 가져오기만 지원 | 부분 지원 | ❌ |
| **오픈소스 & 영구 무료** | ✅ MIT 오픈소스 | ✅ MIT | ✅ Apache-2.0 | 무료 클로즈드 소스 |

---

## 설치 및 사용 방법

> **시스템 요구 사항**: macOS 26.0+ · Apple Silicon (M 시리즈 칩)

### 방법 1: Homebrew로 설치 (권장)

```bash
brew install --cask woodti/tap/noda
```

### 방법 2: 설치 파일 직접 다운로드

[공식 다운로드 페이지](https://woodui.com/noda/download/) 또는 [GitHub Releases](https://github.com/woodti/noda/releases/latest)에서 최신 `Noda-x.y.z-arm64.dmg`(Apple Developer ID로 서명·공증되어 경고 없음)를 내려받아 열고 **Noda.app**(중국어 환경에서는 **诺达画板**으로 표시)을 **Applications**로 끌어다 놓으면 됩니다. Spotlight에서 `noda` 또는 `诺达画板`으로 실행할 수 있고, Finder에서 `.noda` / `.excalidraw` 파일을 바로 열 수도 있습니다.

### 방법 3: 소스 코드에서 빌드 및 실행

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

배포용 `.app` 또는 `.dmg`를 빌드하려면:

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### AI 설정 (선택 사항)

API 키를 설정하지 않아도 모든 캔버스, 마인드맵, 표, 갤러리, 검색 기능을 오프라인으로 완벽하게 사용할 수 있습니다. 클라우드 AI 아키텍처 생성을 활성화하려면:

1. `~/.env`에 키를 추가합니다(로컬 실행 시에만 읽으며 불필요한 데이터를 업로드하지 않습니다):
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. 또는 `⌘,`로 설정을 열어 **Apple Intelligence 온디바이스 모델**, 임의의 **OpenAI 호환 엔드포인트**, 키가 필요 없는 로컬 **Ollama**로 전환하고 「연결 테스트」로 확인할 수 있습니다.

> 더 많은 그림 튜토리얼은 온라인 사용자 가이드에서 확인하세요: [https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## 자주 쓰는 단축키

<details>
<summary>클릭하여 전체 키보드 단축키 치트시트 펼치기</summary>

| 분류 | 단축키 | 기능 |
| :--- | :--- | :--- |
| **캔버스 탐색** | `Space + 拖拽` / 두 손가락 스크롤 | 무한 캔버스 이동 |
| | `⌘0` / `⌘1` | 확대/축소 초기화 / 전체 콘텐츠 맞추기 |
| | `⌘T` | 새 캔버스 페이지 만들기 |
| **핵심 도구** | `V` / `H` | 선택 도구 / 손바닥 이동 |
| | `R` / `U` / `O` / `D` / `B` | 사각형 / 둥근 카드 / 타원 / 마름모 / 데이터베이스 |
| | `A` / `L` / `P` / `T` | 화살표 연결선 / 직선 / 자유 그리기 / 텍스트 상자 |
| | `N` / `M` / `G` / `F` | 스티커 메모 / 마인드맵 / 편집 가능한 표 / 그룹 프레임 |
| **마인드맵 & 표** | `Tab` / `⌘↩` | 하위 노드 추가 / 동급 노드 추가 (표에서는 다음 셀 이동) |
| **검색 & 생산성** | `⌘F` | 밀리초 풀스택 검색 (병음, `#标签`, `@角色`) |
| | `⌘K` | 포커스 명령 팔레트 |
| | `⇧⌘O` | 갤러리 및 폴더 개요 열기 |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills 스튜디오 / Mermaid 양방향 스튜디오 열기 |
| **공유 & 내보내기** | `⇧⌘C` | 2× 고해상도 PNG 클립보드에 복사 |
| | `⌘,` | 앱 설정 열기 |

</details>

---

## 감사의 말

이 프로젝트는 진실하고 우호적이며 단결된 전문 기술 커뮤니티 [LINUX DO](https://linux.do/)에 공유되었습니다.

Noda는 서드파티 의존성 없는 순수 Swift로 네이티브 개발되었으며, 인터랙션 철학, 렌더링 스타일 및 개방형 포맷 호환성 측면에서 다음 훌륭한 오픈소스 프로젝트들로부터 깊은 영감을 받았습니다:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — 손그림 브러시 질감 렌더링 및 `.excalidraw` 개방형 파일 양방향 읽기/쓰기 호환에 영감을 주었습니다
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 정밀 아키텍처 벡터 스타일, 직교 라우팅 연결선 및 다중 페이지 워크북 경험에 영감을 주었습니다
- [tldraw](https://github.com/tldraw/tldraw) — 가볍고 매끄러운 무한 캔버스 인터랙션과 로컬 우선 철학에 영감을 주었습니다
- [Mermaid](https://github.com/mermaid-js/mermaid) — 순서도와 마인드맵의 텍스트 ↔ 캔버스 양방향 변환 기능에 영감을 주었습니다
- [Homebrew](https://github.com/Homebrew/brew) — 깔끔하고 매끄러운 macOS 원클릭 설치 및 배포 경험을 제공합니다

## 기여 및 라이선스

- [Telegram 그룹](https://t.me/noda_mac)에 참여해 사용 팁을 교류하고 피드백을 공유하거나 직접 만든 `SKILL.md` 템플릿을 공유하세요.
- [Issue](https://github.com/woodti/noda/issues)를 열거나 Pull Request를 제출해 Noda를 함께 개선해 주세요.
- 내부 모듈과 데이터 포맷 설계가 궁금하다면 [아키텍처 문서](docs/ARCHITECTURE.md)를 참고하세요.
- 본 프로젝트는 [MIT License](LICENSE)를 따릅니다.

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="스캔하여 Noda Telegram 그룹에 참여" />
  </a>
  <br />
  <sub>스캔하거나 클릭하여 <a href="https://t.me/noda_mac">Telegram 그룹 (t.me/noda_mac)</a>에 참여</sub>
  <br /><br />
  <sub>Noda가 마음에 드는 아키텍처 다이어그램이나 마인드맵을 그리는 데 도움이 되었다면, 순수 네이티브 macOS 오픈소스 소프트웨어를 응원하는 <b>⭐ Star</b>를 눌러주세요!</sub>
</div>
