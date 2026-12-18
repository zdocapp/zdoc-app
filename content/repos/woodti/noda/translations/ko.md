<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda 앱 아이콘" />

# Noda

### 순수 Swift, 외부 의존성 제로, Electron 없는 로컬 우선 경량 macOS 네이티브 무한 화이트보드 (AI Agent 지원)

*Excalidraw의 손그림 감성 × Draw.io의 아키텍처 정밀도 · 약 5 MB 초경량 용량 · 내장 `noda` CLI &amp; Claude Code / Codex Skill*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="공식 웹사이트" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="템플릿 센터" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="최신 릴리스" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="순수 Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 공증 완료" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT 라이선스" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 그룹" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="WeChat 그룹" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">듀얼 스타일 엔진</a> ·
  <a href="#丝滑创作思维导图表格与排版">마인드맵 &amp; 테이블</a> ·
  <a href="#为什么选择诺达画板">비교</a> ·
  <a href="#安装与使用">설치</a> ·
  <a href="#community">WeChat / TG 커뮤니티</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">CLI 문서</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 실제 데모: 듀얼 스타일 전환, 블루프린트, 마인드맵 및 인터랙티브 테이블" width="100%" />

</div>

---

> **외부 의존성과 Electron 없이 순수 Swift로 구축한 로컬 우선 경량 macOS 네이티브 무한 화이트보드 및 아키텍처 다이어그램 도구 (MIT 영구 무료 오픈소스).**
> **Excalidraw의 손그림 질감**과 **Draw.io의 정밀한 아키텍처 스타일**을 결합했으며, 다중 레이아웃 마인드맵, 편집 가능한 테이블, 로컬 폴더 갤러리, 밀리초 단위 병음 검색을 기본 제공합니다. 또한 **AI Agent**를 네이티브로 지원하여 내장 `noda` CLI와 Agent Skill을 통해 **Claude Code**, **Codex**, **Cursor**, **OpenCode**에서 직접 다이어그램 생성, 부분 패치 수정, 실시간 핫 리로드를 수행할 수 있습니다(앱 내 DeepSeek / Ollama / Apple Intelligence 연동도 지원).
>
> 🌐 **공식 웹사이트**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **무료 템플릿**: [오픈소스 템플릿 10종](https://woodui.com/noda/templates/) · 📖 **CLI 문서**: [CLI &amp; Agent Skill 가이드](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Claude Code & Codex 연동

30초 만에 AI 코딩 어시스턴트가 Noda에서 직접 다이어그램을 그리고, 수정하고, 내보내도록 설정할 수 있습니다.

### 1. Noda 및 `noda` CLI 설치

```bash
brew install --cask woodti/tap/noda
```

*(DMG로 수동 설치한 경우 `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`를 실행해 내장 CLI를 PATH에 추가하세요.)*

### 2. 공식 플러그인 또는 Agent Skill 설치

| 도구 | 설치 명령 |
| :--- | :--- |
| **Claude Code** (공식 플러그인) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. 채팅에서 바로 AI에게 그리기 요청하기

- "이 저장소의 서비스 호출 흐름을 읽고 블루프린트 스타일로 Noda에 시스템 아키텍처 다이어그램을 그려서 열어줘."
- "Noda의 '주문 서비스 아키텍처' 보드를 읽고 기존 레이아웃을 해치지 않으면서 Redis 캐시와 Kafka 데드 레터 큐를 추가해줘."
- "`docs/rfc-auth.md`를 한 페이지의 마인드맵과 한 페이지의 SLA 비교 테이블로 만들어줘."
- "이 아키텍처 다이어그램을 2× 고해상도 PNG로 `./docs/architecture.png`에 내보내 PR에 넣어줘."

### 실시간 핫 리로드 + 단일 단계 `⌘Z` 실행 취소

**Noda.app**에서 열어 둔 보드를 Claude Code / Codex가 `noda patch`로 수정하면, 현재 뷰포트를 유지한 채 캔버스가 **자동으로 핫 리로드**되고 Undo 스냅샷 1단계가 쌓입니다. 마음에 들지 않으면 `⌘Z`로 즉시 되돌리고, 마음에 들면 바로 드래그해 레이아웃을 다듬을 수 있습니다.

<details>
<summary><b>자주 쓰는 <code>noda</code> CLI 명령 펼쳐보기</b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## 듀얼 스타일 & 테마 스튜디오

하나의 다이어그램으로 브레인스토밍부터 기술 리뷰 문서까지 모두 해결할 수 있습니다. 하단에서 원클릭으로 **Excalidraw 손그림 스타일**과 **Draw.io 정밀 아키텍처 스타일**을 전환하고, **엄선된 7가지 캔버스 테마**(웜 페이퍼, 퓨어 화이트, 아이케어 민트, 스카이 블루, 엔지니어링 블루프린트, 딥 스페이스 다크, 시스템 설정 따르기)와 **5가지 무한 배경 패턴**(도트, 모눈 그리드, 30° 아이소메트릭 그리드, 줄무늬, 단색)을 조합할 수 있습니다.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw 손그림 스타일 + 웜 페이퍼 도트" />
      <br />
      <sub><b>손그림 스타일 · 웜 페이퍼</b> — 따뜻한 스케치 감성으로 아이디어를 자유롭게 표현</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io 정밀 아키텍처 스타일 + 엔지니어링 블루프린트 테마" />
      <br />
      <sub><b>정밀 아키텍처 · 블루프린트</b> — 선명한 벡터와 직교 라우팅으로 발표 자료에 즉시 활용</sub>
    </td>
  </tr>
</table>

- **다중 페이지 워크북 (`⌘T`)**: 하나의 보드 안에서 '시스템 아키텍처', '마인드맵', '릴리스 일정' 등 여러 캔버스를 자유롭게 구성할 수 있습니다.
- **스마트 앵커 연결선**: 노드 가장자리에 커서를 올려 자석처럼 붙는 화살표를 끌어낼 수 있으며, 노드를 이동하면 곡선·직선·90° 직교선이 자동으로 재라우팅됩니다.

---

## 매끄러운 작업 흐름: 마인드맵, 테이블, 타이포그래피

단순한 박스와 화살표를 넘어, 엔지니어와 프로덕트 매니저가 가장 자주 쓰는 **아키텍처 다이어그램, 마인드맵, 데이터 테이블**을 하나의 무한 캔버스에 통합하고 키보드 중심의 쾌적한 조작을 제공합니다.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="플로팅 텍스트 서식 바, 속성 인스펙터, 마인드맵 3가지 자동 레이아웃 데모" width="100%" />
</div>

<br />

- **네이티브 인터랙티브 마인드맵 (`M`)**: `Tab`으로 자식 노드, `⌘↩`로 형제 노드를 추가하고 **좌우 균형 / 오른쪽 확장 / 하향 조직도** 3가지 자동 레이아웃을 원클릭으로 전환합니다. 분기 접기(`+N` 배지)와 Markdown 개요 가져오기/내보내기를 지원합니다.
- **편집 가능한 구조화 테이블 (`G`)**: 셀을 더블클릭해 테두리 없이 바로 편집하고 `Tab` / `⇧Tab`으로 셀을 이동하며 세로선을 드래그해 열 너비를 조절합니다. **Markdown 테이블**을 `⌘V`로 붙여넣으면 즉시 인터랙티브 테이블로 변환됩니다.
- **Liquid Glass 플로팅 타이포그래피**: 드래그로 텍스트 상자를 그리거나 도형을 더블클릭해 바로 입력할 수 있습니다. 선택 시 macOS 26 Liquid Glass 서식 바가 나타나며, 일반 텍스트 상자의 네 모서리를 드래그해 글꼴 크기를 직접 조절할 수 있습니다.

---

## 로컬 갤러리, 초고속 병음 검색 & 내장 AI 스튜디오

모든 보드는 `schemaVersion`이 포함된 개방형 JSON으로 `~/Documents/Noda/`에 저장되어 Finder, Git, iCloud로 언제든 관리하고 백업할 수 있습니다.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="갤러리 폴더, 병음 초성 검색, AI &amp; Skills 스튜디오, Mermaid 양방향 편집 및 ⌘K 명령 팔레트 데모" width="100%" />
</div>

<br />

- **비주얼 갤러리 & 로컬 폴더 (`⇧⌘O`)**: 실시간 썸네일 갤러리가 실제 중첩 폴더 구조와 1:1로 매핑되며 고정, 폴더 이동, 복제를 지원합니다.
- **밀리초 단위 병음 검색 (`⌘F`) & 시스템 Spotlight**: 중국어 전체 병음 및 초성 검색(`jg`로 '架构' 즉시 검색), `#태그` 및 `@역할` 필터링, 전체 보드 통합 검색을 지원하며 저장 시 CoreSpotlight에 자동 동기화됩니다.
- **앱 내 AI &amp; Skills 스튜디오 (`⇧⌘A`)**: DeepSeek(수동 API 키 입력 또는 `~/.env` 읽기), 온디바이스 Apple Intelligence, 모든 OpenAI 호환 엔드포인트, 로컬 Ollama를 지원하며 8종의 기본 및 커스텀 `SKILL.md`를 조합할 수 있습니다.
- **종속 없는 개방형 포맷**: 양방향 **Mermaid 스튜디오 (`⇧⌘M`)**, 네이티브 `.excalidraw` 읽기/쓰기, 벡터 **SVG**, **2× 고해상도 PNG**(`⇧⌘C` 원클릭 복사)를 지원합니다.
- **8개 네이티브 UI 언어**: 중국어 간체, 중국어 번체, 영어, 일본어, 한국어, 독일어, 스페인어, 프랑스어.

---

## Noda를 선택해야 하는 이유

| 기능 | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code &amp; Codex CLI + Agent Skill** | ✅ 내장 + 핫 리로드 | ❌ | ❌ | JSON 수동 편집 | ❌ |
| **순수 네이티브 macOS 성능 (Electron 없음)** | ✅ 순수 Swift 네이티브 | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ 네이티브 |
| **손그림 ↔ 정밀 아키텍처 원클릭 전환** | ✅ 듀얼 엔진 | 손그림만 지원 | 아키텍처만 지원 | 카드 연결 | ❌ |
| **네이티브 마인드맵 &amp; 인터랙티브 테이블** | ✅ 완전 네이티브 | ❌ | 일부 지원 | Markdown 카드 | ❌ |
| **실제 로컬 폴더 + 썸네일 갤러리** | ✅ 로컬 우선 | 수동 관리 | 수동 관리 | ✅ 로컬 Vault | iCloud 전용 |
| **중국어 병음 전문 검색 + Spotlight** | ✅ 밀리초 통합 검색 | ❌ | ❌ | Vault 내 검색 | 기본 검색 |
| **Mermaid &amp; Excalidraw 양방향 호환** | ✅ 모두 지원 | 단방향 가져오기 | 일부 지원 | 플러그인 필요 | ❌ |
| **오픈소스 &amp; 영구 무료** | ✅ MIT 오픈소스 | ✅ MIT | ✅ Apache-2.0 | 무료 클로즈드 | 무료 클로즈드 |

> 전체 비교 가이드 읽기: [2026 Mac 화이트보드 및 다이어그램 도구 비교 (Miro / Canva 포함)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## 설치 및 사용 방법

> **시스템 요구 사항**: macOS 26.0+ · Apple Silicon (M 시리즈 칩) · Apple Developer ID 서명 및 공증 완료

### 방법 1: Homebrew로 설치 (권장 — 앱과 `noda` CLI 동시 설치)

```bash
brew install --cask woodti/tap/noda
```

### 방법 2: 공증된 DMG 직접 다운로드

[공식 다운로드 페이지](https://woodui.com/noda/download/) 또는 [GitHub Releases](https://github.com/woodti/noda/releases/latest)에서 `Noda-x.y.z-arm64.dmg`를 다운로드해 **Applications** 폴더로 드래그하면 바로 사용할 수 있습니다. Spotlight에서 `noda` 또는 `诺达画板`으로 실행할 수 있으며, 내장 CLI를 PATH에 추가하려면 다음 명령을 실행하세요.

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### 방법 3: 소스 코드에서 직접 빌드

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## 자주 묻는 질문 및 단축키

<details>
<summary><b>자주 묻는 질문 (FAQ)</b></summary>

- **Claude Code / Codex가 `noda`를 호출할 때 별도의 AI API 키가 필요한가요?**
  아니요. `noda` CLI는 완전히 로컬 오프라인으로 실행되며 코딩 에이전트가 직접 호출하므로 앱 내 API 키가 필요하지 않습니다. 앱 내 AI 스튜디오(`⇧⌘A`)는 선택 기능입니다.
- **완성된 다이어그램을 Windows / Linux 동료에게 어떻게 공유하나요?**
  앱 내 또는 `noda export`를 통해 표준 `.excalidraw`, 벡터 SVG, 2× PNG 또는 Mermaid 코드로 내보낼 수 있습니다.
- **브라우저 기반 실시간 다중 사용자 협업을 지원하나요?**
  현재는 로컬 우선 워크플로우와 Git 기반 파일 협업에 집중하고 있습니다. 실시간 동시 편집이 꼭 필요하다면 `.excalidraw`로 내보내 웹 버전을 사용하거나 Miro를 권장합니다.

</details>

<details>
<summary><b>전체 키보드 단축키 치트시트</b></summary>

| 분류 | 단축키 | 기능 |
| :--- | :--- | :--- |
| **캔버스 탐색** | `Space + 드래그` / 두 손가락 스크롤 | 무한 캔버스 이동 |
| | `⌘0` / `⌘1` | 확대/축소 초기화 / 전체 콘텐츠 맞추기 |
| | `⌘T` | 새 캔버스 페이지 생성 |
| **핵심 도구** | `V` / `H` | 선택 도구 / 손바닥 이동 |
| | `R` / `U` / `O` / `D` / `B` | 사각형 / 둥근 카드 / 타원 / 마름모 / 데이터베이스 |
| | `A` / `L` / `P` / `T` | 화살표 연결선 / 직선 / 자유 그리기 / 텍스트 상자 |
| | `N` / `M` / `G` / `F` | 스티커 메모 / 마인드맵 / 편집 가능 테이블 / 그룹 프레임 |
| **마인드맵 &amp; 테이블** | `Tab` / `⌘↩` | 자식 노드 / 형제 노드 추가 (테이블에서는 셀 이동) |
| **검색 &amp; 생산성** | `⌘F` | 밀리초 단위 풀스택 검색 (병음, `#태그`, `@역할`) |
| | `⌘K` | Spotlight 스타일 명령 팔레트 |
| | `⇧⌘O` | 갤러리 및 폴더 개요 열기 |
| | `⇧⌘A` / `⇧⌘M` | AI &amp; Skills 스튜디오 / 양방향 Mermaid 스튜디오 열기 |
| **공유 &amp; 내보내기** | `⇧⌘C` | 2× 고해상도 PNG 클립보드 복사 |
| | `⌘,` | 앱 설정 열기 |

</details>

---

## 감사의 말 및 커뮤니티

이 프로젝트는 진정성 있고 우호적이며 전문적인 기술 커뮤니티 [LINUX DO](https://linux.do/)에서 공유되었습니다.

Noda는 외부 의존성 없는 순수 Swift로 네이티브 개발되었으며, 아래의 뛰어난 오픈소스 프로젝트들로부터 영감과 도움을 받았습니다.

- [Excalidraw](https://github.com/excalidraw/excalidraw) &amp; [Rough.js](https://github.com/rough-stuff/rough) — 손그림 스트로크 질감과 `.excalidraw` 양방향 읽기/쓰기
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 정밀한 아키텍처 벡터 스타일, 직교 연결선, 다중 페이지 워크북
- [tldraw](https://github.com/tldraw/tldraw) — 가볍고 매끄러운 무한 캔버스 인터랙션과 로컬 우선 철학
- [Mermaid](https://github.com/mermaid-js/mermaid) — 플로우차트 및 마인드맵의 텍스트 ↔ 캔버스 양방향 변환
- [Homebrew](https://github.com/Homebrew/brew) — 매끄러운 macOS 원커맨드 설치 경험

**Noda WeChat 커뮤니티** 또는 [Telegram 그룹](https://t.me/noda_mac)에 참여해 보세요. [Issue](https://github.com/woodti/noda/issues)와 Pull Request도 언제든 환영합니다. 본 프로젝트는 [MIT License](LICENSE)로 배포됩니다.

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Noda WeChat 커뮤니티 참여 QR 코드" />
        <br />
        <sub><b>Noda WeChat 커뮤니티</b><br />WeChat으로 스캔해 참여 (QR 만료 시 Issue로 제보)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Noda Telegram 그룹 참여 QR 코드" />
        </a>
        <br />
        <sub><b>Telegram 그룹</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Swift로 macOS를 위해 네이티브 제작 · AI 코딩 도구와 함께 그리다</sub>
</div>
