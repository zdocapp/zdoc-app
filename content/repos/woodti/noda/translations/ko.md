<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda 앱 아이콘" />

# Noda

### Claude Code와 Codex로 아키텍처 다이어그램을 그리고, macOS에서 네이티브로 다듬으세요.

*Excalidraw 손그림의 따뜻함 × Draw.io 아키텍처 정밀도 · 내장 `noda` CLI 및 Agent Skill · 순수 Swift, Electron 제로*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="공식 웹사이트" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="템플릿 센터" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="최신 릴리스" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="순수 Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 공증 완료" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT 라이선스" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 그룹" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#use-with-claude-code--codex">Claude Code &amp; Codex</a> ·
  <a href="#two-visual-engines">듀얼 스타일</a> ·
  <a href="#mind-maps-tables--fluid-editing">마인드맵 &amp; 표</a> ·
  <a href="#why-noda">비교</a> ·
  <a href="#installation">설치</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">CLI 문서</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 네이티브 macOS 화이트보드 데모: 스케치 및 엔지니어링 블루프린트 스타일, 아키텍처 다이어그램, 마인드맵, 인터랙티브 표" width="100%" />

</div>

---

> **터미널 채팅의 정적인 ASCII 아트나 일회성 Mermaid 블록에 더 이상 만족하지 마세요.**
> **Noda**는 로컬 우선의 **순수 Swift macOS 화이트보드 및 다이어그램 앱**(Electron 제로, 서드파티 의존성 제로, MIT 오픈 소스)으로, **`noda` CLI**와 **Agent Skill**을 함께 제공합니다. **Claude Code**, **Codex**, **Cursor**, **OpenCode**가 코드베이스를 스캔해 실제 `.noda` 다이어그램을 생성하거나 정밀하게 패치하게 하세요 — 그동안 여러분은 레이아웃을 드래그하고, Sketchy ↔ 엔지니어링 블루프린트 스타일을 전환하며, 120Hz로 2× Retina PNG/SVG를 내보낼 수 있습니다.
>
> 🌐 **웹사이트**: [woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **무료 템플릿**: [템플릿 센터](https://woodui.com/noda/en/templates/) · 📖 **CLI 가이드**: [CLI & Agent Skill 문서](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Claude Code 및 Codex와 함께 사용하기

30초 만에 AI 코딩 에이전트가 여러분의 네이티브 macOS 캔버스에 직접 다이어그램을 그리도록 설정할 수 있습니다:

### 1. Noda 및 `noda` CLI 설치

```bash
brew install --cask woodti/tap/noda
```

*(DMG로 설치하셨나요? `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`로 내장 CLI를 노출하세요.)*

### 2. 공식 플러그인 또는 Agent Skill 추가

| 도구 | 설치 명령 |
| :--- | :--- |
| **Claude Code** (공식 플러그인) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. 코딩 에이전트에게 다이어그램 요청하기

- *"이 저장소를 스캔해서 블루프린트 스타일로 Noda에 서비스 아키텍처를 그려 줘."*
- *"Noda에서 `Order Service` 보드를 읽고 기존 노드를 옮기지 말고 Redis 캐시와 Kafka DLQ를 추가한 다음 열어 줘."*
- *"`docs/rfc-auth.md`를 균형형 마인드맵으로 만들고 두 번째 페이지에 SLA 비교 표를 작성해 줘."*
- *"PR에 첨부할 수 있게 `Order Service`를 2× PNG로 `./docs/architecture.png`에 내보내 줘."*

### 캔버스 라이브 리로드 + 한 번에 `⌘Z` 실행 취소

**Noda.app**에서 열어 둔 보드에 에이전트가 `noda patch` 또는 `noda mermaid`를 실행하면, 캔버스가 현재 보기 위치를 유지한 채 **그 자리에서 핫 리로드**되며 실행 취소 스냅샷을 기록합니다. 언제든 `⌘Z`를 눌러 에이전트의 편집을 되돌리거나 직접 레이아웃을 계속 다듬을 수 있습니다.

<details>
<summary><b>에이전트가 사용하는 <code>noda</code> CLI 명령 살펴보기</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Print full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## 두 가지 비주얼 엔진

클릭 한 번으로 동일한 다이어그램을 **Excalidraw 스타일의 따뜻한 손그림 감성**(브레인스토밍 및 RFC용)과 **Draw.io 스타일의 선명한 아키텍처 정밀도**(설계 문서 및 리뷰용) 사이에서 전환할 수 있습니다. **엄선된 7가지 테마**(*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*)와 **5가지 무한 그리드 배경**을 포함합니다.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Warm Paper 위의 Noda Sketchy 스타일" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — 아이디어 탐색에 어울리는 친근하고 명확한 손그림 스타일</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Engineering Blueprint 위의 Noda Architectural 스타일" />
      <br />
      <sub><b>Architectural · Blueprint</b> — 리뷰에 바로 활용할 수 있는 선명한 벡터와 직교 라우팅</sub>
    </td>
  </tr>
</table>

- **다중 페이지 워크북 (`⌘T`)**: 상위 아키텍처, 요청 흐름, 마인드맵, SLA 표를 하나의 `.noda` 문서 안에 함께 관리할 수 있습니다.
- **스마트 앵커 커넥터**: 어느 모서리 포트에서나 드래그해 커넥터를 자석처럼 연결할 수 있으며, 노드를 이동하면 곡선, 직선 또는 90° 직교 화살표가 자동으로 다시 경로를 잡습니다.

---

## 마인드맵, 표 및 매끄러운 편집

단순한 상자와 화살표를 넘어, Noda는 엔지니어링에서 가장 자주 쓰이는 세 가지 시각 자료(**아키텍처 다이어그램, 마인드맵, 구조화된 표**)를 하나의 무한 네이티브 캔버스에 통합합니다.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Noda 플로팅 Liquid Glass 타이포그래피 바, 인스펙터 및 멀티 레이아웃 마인드맵" width="100%" />
</div>

<br />

- **네이티브 인터랙티브 마인드맵 (`M`)**: `Tab`으로 하위 노드를, `⌘↩`로 형제 노드를 추가할 수 있습니다. **균형형 / 오른쪽 트리 / 하향식 조직도** 자동 레이아웃 전환, 가지 접기(`+N` 배지), Markdown 개요 가져오기/내보내기를 지원합니다.
- **편집 가능한 구조화 표 (`G`)**: 셀을 더블 클릭해 바로 편집하고, `Tab` / `⇧Tab`으로 셀 간 이동하며, 열 구분선을 드래그해 너비를 조절할 수 있습니다. 어떤 **Markdown 표**든 캔버스에 바로 붙여넣고(`⌘V`) 다시 Markdown으로 내보낼 수 있습니다.
- **Liquid Glass 타이포그래피**: 텍스트 상자를 직접 드래그하거나 도형을 더블 클릭하면 macOS 26 플로팅 Liquid Glass 바가 나타나 글꼴 크기, 굵기, 서체, 정렬, 색상을 즉시 제어할 수 있습니다.

---

## 로컬 갤러리, 즉시 검색 및 내장 AI 스튜디오

모든 데이터는 `~/Documents/Noda/` 아래 이식 가능하고 버전 관리가 가능한 로컬 JSON 파일로 저장되어, 클라우드 종속 없이 Finder, Git, iCloud에서 바로 활용할 수 있습니다.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Noda 비주얼 갤러리, 실제 폴더, 즉시 검색, AI & Skills Studio, Mermaid Studio 및 명령 팔레트" width="100%" />
</div>

<br />

- **비주얼 갤러리 및 실제 폴더 (`⇧⌘O`)**: 디스크의 실제 중첩 폴더와 1:1로 매핑되는 실시간 썸네일 갤러리로, 고정, 복제 및 즉각적인 폴더 필터링을 제공합니다.
- **밀리초 미만 전체 텍스트 검색 (`⌘F`) 및 macOS Spotlight**: 모든 보드와 페이지에서 텍스트, `#tag`, `@role` 또는 중국어 병음 초성으로 검색할 수 있으며 macOS CoreSpotlight 자동 인덱싱도 지원합니다.
- **내장 AI & Skills Studio (`⇧⌘A`)**: **DeepSeek**, **Apple Intelligence**, 모든 **OpenAI 호환 엔드포인트** 또는 로컬 **Ollama**를 사용해 조합 가능한 `SKILL.md` 프롬프트에 따라 앱 안에서 다이어그램, 마인드맵, 표 또는 정밀 패치를 생성할 수 있습니다.
- **개방형 포맷, 종속성 제로**: 양방향 **Mermaid Studio (`⇧⌘M`)**, 네이티브 `.excalidraw` 가져오기/내보내기, 벡터 **SVG**, **2× Retina PNG**(`⇧⌘C`로 클립보드에 바로 복사)를 지원합니다.
- **8가지 네이티브 UI 언어**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español, Français.

---

## 왜 Noda인가요

| 기능 | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ 내장 + 라이브 리로드 | ❌ | ❌ | 수동 JSON | ❌ |
| **순수 Swift 네이티브 macOS (Electron 없음)** | ✅ 순수 Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ 네이티브 |
| **Sketchy ↔ Architectural 원클릭 전환** | ✅ 듀얼 엔진 | Sketchy 전용 | Architectural 전용 | 노트 카드 | ❌ |
| **네이티브 멀티 레이아웃 마인드맵 및 표** | ✅ 퍼스트클래스 지원 | ❌ | 부분 지원 | Markdown 카드 | ❌ |
| **실제 로컬 폴더 + 비주얼 갤러리** | ✅ 로컬 우선 | 수동 파일 관리 | 수동 파일 관리 | ✅ 로컬 볼트 | iCloud 전용 |
| **Mermaid & `.excalidraw` 양방향 변환** | ✅ 양방향 지원 | 가져오기 전용 | 부분 지원 | 플러그인 사용 | ❌ |
| **오픈 소스 및 영구 무료** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | 비공개 소스 | 비공개 소스 |

> 전체 비교 가이드 읽기: [2026 macOS 화이트보드 비교 (Miro & Canva 포함)](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## 설치

> **요구 사항**: macOS 26.0+ · Apple Silicon (M 시리즈) · Apple Developer ID 서명 및 공증 완료

### 방법 1: Homebrew (권장 — `Noda.app`과 `noda` CLI 함께 설치)

```bash
brew install --cask woodti/tap/noda
```

### 방법 2: 서명 및 공증된 DMG

[GitHub Releases](https://github.com/woodti/noda/releases/latest) 또는 [woodui.com/noda/en/download](https://woodui.com/noda/en/download/)에서 `Noda-x.y.z-arm64.dmg`를 다운로드하세요. **Noda.app**을 **응용 프로그램**으로 드래그하세요. CLI를 `$PATH`에 추가하려면:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### 방법 3: 소스에서 빌드

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## FAQ 및 키보드 단축키

<details>
<summary><b>자주 묻는 질문</b></summary>

- **Noda나 `noda` CLI를 Claude Code / Codex와 함께 쓰려면 API 키가 필요한가요?**
  아니요. 모든 캔버스 기능과 모든 `noda` CLI 명령은 100% 로컬 오프라인으로 실행됩니다. 코딩 에이전트는 추가 API 키 없이 `noda`를 직접 호출합니다. 앱 내 AI(`⇧⌘A`)는 선택 사항이며 DeepSeek, Apple Intelligence, OpenAI 호환 엔드포인트, 로컬 Ollama를 지원합니다.
- **Windows나 Linux를 쓰는 팀원과 보드를 공유하려면 어떻게 하나요?**
  앱에서 또는 `noda export`로 표준 `.excalidraw`, SVG, 2× PNG, Mermaid로 내보내세요.
- **Noda는 실시간 멀티플레이어를 지원하나요?**
  현재는 지원하지 않습니다. Noda는 로컬 우선 개인 작업과 Git 기반 워크플로를 위해 만들어졌습니다. 브라우저 실시간 공동 편집이 최우선이라면 Noda를 Excalidraw 웹(`.excalidraw` 내보내기 활용)이나 Miro와 함께 사용하세요.

</details>

<details>
<summary><b>전체 키보드 단축키</b></summary>

| 분류 | 단축키 | 동작 |
| :--- | :--- | :--- |
| **탐색** | `Space + Drag` / 두 손가락 스크롤 | 무한 캔버스 이동 |
| | `⌘0` / `⌘1` | 확대/축소 초기화 / 화면에 맞추기 |
| | `⌘T` | 워크북에 새 페이지 추가 |
| **도구** | `V` / `H` | 선택 / 손 도구 |
| | `R` / `U` / `O` / `D` / `B` | 사각형 / 둥근 카드 / 타원 / 마름모 / 데이터베이스 |
| | `A` / `L` / `P` / `T` | 화살표 / 선 / 자유 그리기 / 텍스트 |
| | `N` / `M` / `G` / `F` | 스티커 메모 / 마인드맵 / 표 / 프레임 |
| **마인드맵 및 표** | `Tab` / `⌘↩` | 하위 / 형제 노드 추가 (또는 표 셀 이동) |
| **생산성** | `⌘F` | 전체 텍스트 검색 (`#tag`, `@role`, 병음) |
| | `⌘K` | Spotlight 스타일 명령 팔레트 |
| | `⇧⌘O` | 비주얼 갤러리 및 폴더 |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **내보내기** | `⇧⌘C` | 2× Retina PNG 클립보드 복사 |
| | `⌘,` | 설정 |

</details>

---

## 감사의 말 및 라이선스

[LINUX DO](https://linux.do/) 커뮤니티와 함께 공유되었습니다.

Noda는 서드파티 의존성 없이 순수 Swift로 제작되었으며, 다음 훌륭한 오픈 소스 프로젝트에서 영감을 받아 상호 운용됩니다:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — 손그림 미학 및 `.excalidraw` 양방향 포맷 지원
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 아키텍처 정밀도, 직교 커넥터 및 다중 페이지 워크북
- [tldraw](https://github.com/tldraw/tldraw) — 유려한 무한 캔버스 인터랙션 및 로컬 우선 철학
- [Mermaid](https://github.com/mermaid-js/mermaid) — 텍스트-다이어그램 및 다이어그램-텍스트 워크플로
- [Homebrew](https://github.com/Homebrew/brew) — 간편한 macOS 설치

Issue와 Pull Request는 언제든 환영합니다. [MIT License](LICENSE)에 따라 배포됩니다.

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Noda Telegram 그룹 참여" />
  </a>
  <br />
  <sub>스캔하거나 클릭하여 <a href="https://t.me/noda_mac">Noda Telegram 그룹 (t.me/noda_mac)</a>에 참여하세요</sub>
  <br /><br />
  <sub>macOS용 Swift로 제작 · 사람과 AI 코딩 에이전트를 위해 만들어졌습니다</sub>
</div>