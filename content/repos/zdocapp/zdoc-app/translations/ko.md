<div align="center">

# zdoc.app

**오픈소스 GitHub 저장소를 위한 깔끔하고 무료인 9개 언어 README 번역 — 매일 자동 동기화.**

[웹사이트](https://zdoc.app) · [저장소 추가 (30초)](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Issue로 제출](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## 메인테이너가 zdoc.app을 사용하는 이유

- **저장소 오염 제로** — 저장소와 git 히스토리를 깔끔하게 유지합니다. 관리해야 할 `README_xx.md` 파일도, 리뷰해야 할 번거로운 번역 PR도, 설정해야 할 CI 시크릿도 필요 없습니다.
- **매일 증분 동기화** — 업스트림 `README.md`의 변경 사항을 정확한 `git diff`로 매일 추적하여 수정된 섹션만 업데이트하므로 기존 번역의 일관성이 그대로 유지됩니다.
- **무료 실시간 독자 애널리틱스** — 모든 프로젝트 페이지에 실시간 다국어 UV/PV 대시보드가 포함되어 있어 전 세계 독자가 어떤 언어로 문서를 읽고 있는지 한눈에 확인할 수 있습니다(`简体中文`, `日本語`, `한국어`, `Español` 등).
- **LLM 친화적 Markdown** — 독자와 AI 도구가 깔끔하게 번역된 Markdown을 복사하거나(`Copy page for LLMs`), `.md` 파일을 직접 다운로드하거나, 클릭 한 번으로 ChatGPT에서 페이지를 열 수 있습니다.
- **투명하고 검증 가능한 품질** — 모든 번역 파일, 엄격한 정적 검증 체크, 업데이트 diff가 이 공개 저장소에 투명하게 공개됩니다.

## 작동 방식 및 품질 보증

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

대부분의 README 번역 봇은 Markdown을 임의의 청크로 분할하고 취약한 플레이스홀더를 삽입한 뒤, 개별적으로 원시 LLM API를 호출해 텍스트를 다시 이어 붙입니다. 이 과정에서 문서 문맥이 손실되거나 복잡한 HTML/표가 깨지거나 용어가 일관되지 않게 변질되는 문제가 자주 발생합니다.

**zdoc.app은 근본적으로 다른 방식을 취합니다:**

- **원시 API 분할 호출이 아닌 Coding Agent Harness** — 인위적으로 텍스트를 쪼개고 다시 합치는 대신, zdoc은 전체 `README.md` 위에서 **Coding Agent**를 직접 실행합니다. 파일 전체 문맥과 네이티브 파일 편집 도구를 활용해 단독 API 호출보다 훨씬 높은 수준의 어조, 기술적 정확성, 문서 구조를 유지하는 정밀한 번역을 수행합니다.
- **정밀한 `git diff` 증분 업데이트** — 업스트림 README가 변경되더라도 문서 전체를 불필요하게 다시 번역하지 않습니다. 정확한 `git diff`를 분석해 변경된 단락, 제목, 표 행만 업데이트하므로 이미 검증된 번역이 안정적으로 유지됩니다.
- **엄격한 구조 및 용어 보존** — 펜스 코드 블록, 인라인 코드, CLI 명령어, 파일 경로, 배지, HTML 레이아웃(`<details>`, `<picture>`, `<table>`), GitHub Callouts(`[!NOTE]`, `[!TIP]`, `[!WARNING]` 등) 및 저장소별 `preserve_terms`를 엄격하게 보존합니다. 상대 경로 링크와 이미지는 빌드 시점에 자동으로 해석되므로 깨지지 않습니다.
- **결정론적 무경고 품질 게이트** — 모든 업데이트는 배포 전 `validate.mjs --strict`를 **오류 0건, 경고 0건**으로 통과해야 합니다. 소스 커밋 SHA 일치 여부, 코드 펜스 쌍 균형, 1:1 URL 일치(링크 변조·누락 제로), GitHub Callout 개수, 대상 문자 체계 무결성, 내용 잘림 방지, AI 서문이나 플레이스홀더 잔여물 부재 여부를 모두 검증합니다.

## 기본 제공 독자 애널리틱스

추적 스크립트나 별도 계정 설정 없이 인덱싱된 모든 저장소에 자동으로 제공되며, 어느 지역과 언어의 독자가 문서를 실제로 읽고 있는지 확인할 수 있습니다:

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="실시간 접속 독자, 30일 다국어 추이 및 언어별 분석을 보여주는 zdoc.app 독자 애널리틱스 대시보드" width="780" />
</p>

## 지원 언어 (9개)

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## zdoc.app을 사용하는 주요 프로젝트

| 저장소 | Stars | 실시간 미리보기 (전체 8개 번역 언어) |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## 30초 만에 저장소 추가하기

1. **[zdoc.app/en/add](https://zdoc.app/en/add)**(또는 **[zdoc.app/zh/add](https://zdoc.app/zh/add)**)를 열고 `owner/repo`를 입력하세요. 원본 README 언어는 스니펫에서 자동으로 제외되며, 지원하는 전체 언어 또는 일부 언어만 선택할 수 있습니다.
2. 생성된 Markdown 또는 HTML 언어 바를 `README.md` 상단에 복사한 뒤 기본 브랜치에 푸시하세요.
3. **링크 확인 및 등록 제출(Verify Link & Submit)**을 클릭하거나 방금 추가한 zdoc 링크 중 하나를 클릭하세요. 확인이 완료되면 별도의 수동 Issue 작성 없이 저장소가 자동으로 대기열에 등록되며, 일일 배치에서 번역이 게시됩니다(보통 24시간 이내에 반영됩니다).

## 자주 묻는 질문 (FAQ)

**zdoc이 제 저장소에 PR을 열거나 파일을 추가하나요?**  
아니요. zdoc은 저장소에 쓰기 작업을 수행하지 않고, 번역 PR을 열지도 않으며, GitHub App 설치나 토큰도 요구하지 않습니다. `README.md`에 `zdoc.app`으로 연결되는 언어 바만 추가하면 됩니다.

**정말 무료인가요?**  
네, 공개 오픈소스 저장소라면 회원가입, 유료 결제, 신용카드 등록 없이 100% 무료입니다.

**업데이트는 어떻게 동기화되나요? 1줄만 수정해도 README 전체를 다시 번역하나요?**  
zdoc은 인덱싱된 저장소를 매일 확인합니다. `README.md`가 변경되면 정확한 `git diff`를 계산해 수정된 섹션만 정밀하게 증분 업데이트하며, 변경되지 않은 섹션은 그대로 유지합니다.

**코드 블록, 상대 이미지 경로, 배지, 복잡한 HTML이 깨지지 않나요?**  
깨지지 않습니다. 코드 블록, 인라인 코드, HTML 속성, 배지, GitHub Callouts는 엄격하게 보존되며, 상대 경로 링크와 이미지는 저장소 기준으로 자동 해석됩니다. 또한 모든 업데이트는 게시 전 `validate.mjs --strict`를 오류 0건, 경고 0건으로 통과해야 합니다.

**특정 언어만 선택하거나 브랜드명·기술 용어를 보호할 수 있나요?**  
네. [zdoc.app/en/add](https://zdoc.app/en/add)에서 지원하는 모든 언어를 선택하거나 원하는 일부 언어만 선택할 수 있으며, zdoc이 README에 삽입된 언어 링크를 자동으로 맞춰 처리합니다. 특정 브랜드명이나 기술 용어를 번역하지 않고 유지(`preserve_terms`)하려면 제출 시 기재하거나 언제든지 Issue를 열어 알려 주세요.

**내 프로젝트의 독자 애널리틱스는 어떻게 확인하나요?**  
추적 스크립트나 계정이 필요 없습니다. 프로젝트의 `zdoc.app` 페이지 중 아무 곳이나 열고 하단의 **다국어 추이 보기(View trends)**를 클릭하면 실시간 접속 독자와 언어별 7일/30일 트래픽을 확인할 수 있습니다.

**번역 오류를 제보하거나 사용을 중단하려면 어떻게 해야 하나요?**  
모든 번역 파일은 이 저장소에 공개되어 있으므로 표현을 다듬고 싶다면 언제든지 Issue를 열거나 PR을 제출해 주세요. 사용을 중단하고 싶다면 `README.md`에서 zdoc 링크만 제거하면 되며, 어떠한 종속(lock-in)도 없습니다.
