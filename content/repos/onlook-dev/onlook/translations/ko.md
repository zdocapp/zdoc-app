<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>디자이너를 위한 개발자 도구</strong>
    <br />
    Onlook은 디자이너가 코드로 뛰어난 사용자 경험을 직접 설계할 수 있는 무료 로컬 퍼스트(local-first) 에디터입니다
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ 지금 다운로드 </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">샌프란시스코에서 엔지니어와 디자이너를 채용하고 있습니다!</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# 코드를 위한 오픈소스 비주얼 퍼스트 캔버스

창의적인 작업을 위해 만들어진 캔버스 위에서 AI와 함께 웹사이트, 프로토타입, 디자인을 제작하세요. 실제 앱이 실시간으로 동작하는 모습을 보며 시각적으로 다듬고, 코드 작성은 자신의 에이전트에게 맡길 수 있습니다. Figma, V0, Replit Agent, Base 44, Webflow 등의 오픈소스 대안입니다.

## Onlook을 선택하는 이유

- 🎨 **디자인을 위한 설계.** Onlook은 디자이너를 위한 오픈소스 개발자 도구입니다. 캔버스에서 실제 앱이 라이브로 실행되는 모습을 보며 아이디어를 나란히 비교하고, 터미널이 아닌 시각적 환경에서 인터페이스를 다듬을 수 있습니다. 로컬 폰트와 에셋으로 앱, 웹사이트, 포스터, 그래픽 등을 디자인하세요.
- 🤖 **내 에이전트를 그대로 연결.** 자체 모델을 강제하지 않습니다. 이미 사용 중인 Claude Code 또는 ChatGPT/Codex 계정을 연결하면 해당 에이전트가 프로젝트 내부에서 직접 작업을 수행합니다. MCP 커넥터를 통해 더 많은 도구를 연동하여 크리에이티브 워크플로우에 필요한 모든 컨텍스트를 가져올 수 있습니다. 여러 저장소와 페이지에 걸친 디자인 작업도 동시에 진행할 수 있습니다.
- 📁 **실제 저장소에서 직접 동작.** Onlook은 컴퓨터의 모든 Git 저장소를 열고 기존 개발 서버를 그대로 실행합니다. 따라서 나중에 다시 구현해야 하는 목업이 아니라 실제 프로덕트를 바로 디자인하게 됩니다.
- 🖥️ **로컬 퍼스트 데스크톱 앱.** Onlook은 내 컴퓨터에서 실행됩니다. 코드는 로컬에 안전하게 유지되며, 소스 빌드 시 Onlook 계정, 클라우드 키 또는 `.env` 파일이 필요하지 않습니다.
- 📤 **작업물 손쉽게 공유.** 핸드오프, 리뷰 또는 게시를 위해 아티팩트를 독립 실행형 HTML, PNG, JPEG 또는 PDF로 내보낼 수 있습니다.
- 🧡 **오픈소스.** Apache 2.0 라이선스입니다. 코드를 읽고 포크하여 원하는 대로 커스터마이즈해 보세요(어떻게 커스터마이즈했는지 들려주시면 감사하겠습니다!).

## Onlook으로 할 수 있는 일

- [x] 실제 코드베이스에서 직접 디자인
  - [x] 무한 캔버스 위의 라이브 앱
  - [x] 모바일, 태블릿, 데스크톱 프레임을 나란히 배치
  - [x] 안전한 worktree 복사본으로 원본 폴더를 건드리지 않음
  - [x] 여러 프로젝트를 탭으로 병렬 작업
- [x] 내 에이전트와 함께 디자인
  - [x] 보유한 Claude Code 또는 ChatGPT/Codex 플랜 연결
  - [x] 캔버스 위의 모든 요소에 대해 질문
  - [x] 에이전트가 캔버스를 자동으로 정리(변형, 상태, 플로우)
  - [x] 캔버스에 참고 이미지 배치
- [x] 스케치 및 공유
  - [x] 저장소 외부에서 빠르게 HTML 스케치를 만드는 Artifacts
  - [x] HTML, PDF, PNG, JPEG 내보내기
- [x] 바로 배포
  - [x] GitHub 저장소 가져오기
  - [x] 처음부터 완전히 새로운 코드베이스 시작
  - [x] 체크부터 병합까지 원클릭 풀 리퀘스트

## 시작하기
🖥️ [데스크톱 앱 다운로드](https://www.onlook.com/install) (권장) – Onlook을 가장 빠르게 시작하는 방법입니다.

* macOS (Apple Silicon · Intel x64) → [다운로드](https://www.onlook.com/install)
* Windows (x64) → [다운로드](https://www.onlook.com/install)
* Linux – 아직 Linux용 아티팩트는 배포되지 않았으며 수요를 파악하고 있습니다. 여기에서 [Linux 대기자 명단](https://www.onlook.com/waitlist?os=linux)에 등록하시면 업데이트 소식을 이메일로 받아보실 수 있습니다.

🧑‍💻 소스에서 빌드 – [SOURCE_BUILD.md](SOURCE_BUILD.md)에서 Mac에서 Onlook을 빌드하고 실행하는 방법을 확인할 수 있습니다. Onlook 계정이나 클라우드 키가 필요하지 않습니다.

## 동작 방식

1. **프로젝트 열기.** 컴퓨터의 Git 저장소를 Onlook에 지정하거나 저장소를 가져옵니다. 코드는 원래 위치에 그대로 유지됩니다.
2. **Onlook이 앱을 실행.** 터미널에서 실행하는 것과 동일하게 로컬 개발 서버를 시작합니다.
3. **캔버스에서 라이브로 확인.** 실행 중인 앱이 열린 캔버스 위의 프레임으로 표시되어 페이지, 화면 크기, 아이디어를 나란히 비교할 수 있습니다.
4. **에이전트와 함께 디자인.** 채팅으로 원하는 내용을 설명하세요. Onlook이 연결된 Claude Code 또는 ChatGPT/Codex 계정에 요청을 전달하고, 에이전트가 저장소의 실제 파일을 수정합니다.
5. **실시간 업데이트 확인.** 개발 서버가 리로드되면 변경 사항이 즉시 캔버스에 반영되며, Git이 모든 변경 내역을 추적합니다.
6. **결과 공유.** 아티팩트를 독립형 HTML, PNG, JPEG 또는 PDF로 내보냅니다.

Onlook은 프로젝트 자체의 도구로 앱을 실행하므로, 개발 서버가 이미 지원하는 모든 웹 프레임워크와 언어에서 동작합니다.

## 워크플로우 예시

1. 프로젝트 페이지 왼쪽 상단의 "New Draft" 버튼을 클릭해 빈 새 프로젝트를 시작합니다.
2. 화면 오른쪽 하단의 입력창에 Onlook에서 디자인하고 싶은 내용을 작성합니다.
3. 에이전트의 확인 질문에 답변하고 빌드가 완료될 때까지 기다립니다.
4. 개별 프레임을 클릭해 후속 프롬프트의 컨텍스트로 선택하거나, 특정 요소를 더블클릭해 인라인 채팅으로 AI가 해당 요소만 정확히 수정하도록 안내합니다.
5. 동료와 공유할 준비가 될 때까지 하나 이상의 디자인에 대해 추가 아이디어를 프롬프트합니다.
6. 공유할 프레임을 선택하고 에이전트에게 내보내기용 Artifact로 변환해 달라고 요청합니다.
7. 프레임 오른쪽 상단의 내보내기 버튼을 사용해 아티팩트를 HTML/CSS 또는 PNG로 내보냅니다.
8. 내보낸 아티팩트를 Slack, 이메일 또는 원하는 메신저에 붙여넣어 공유합니다.


## 기술 스택

| 레이어 | 스택 |
|---|---|
| 데스크톱 | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (디자인 시스템)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| 프로젝트 | 저장소에서 직접 작업하는 [Git](https://git-scm.com/) · 개발 서버와 셸 실행을 위한 [node-pty](https://github.com/microsoft/node-pty) |
| 도구 | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · 사용량 분석([사용 데이터](#usage-data) 참조) |
| 내보내기 | HTML · PNG 및 JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) 및 [pdf-lib](https://pdf-lib.js.org/) |


## 기여하기

더 나은 프로젝트를 위한 제안이 있다면 저장소를 포크하고 풀 리퀘스트를 생성해 주세요. [열린 이슈](https://github.com/onlook-dev/onlook/issues)도 살펴볼 수 있습니다.

기여 방법과 행동 강령은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고해 주세요.

보안 문제를 제보할 때는 공개 이슈를 열지 말고 [SECURITY.md](SECURITY.md)의 안내를 따라 주세요.

#### 기여자

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## 문의 및 소통

- 문의하기: [Discord](https://discord.gg/hERDfFZCsH) - [이메일](mailto:contact@onlook.com)
- 업데이트: [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- 프로젝트: [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- 웹사이트: [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## 이전 버전의 Onlook을 찾고 계신가요?

- **Onlook v1 (웹):** 브라우저 기반 버전은 이 저장소의 [`v1` 브랜치](https://github.com/onlook-dev/onlook/tree/v1)에 있습니다.
- **Onlook Desktop (Electron, 오리지널):** 첫 번째 데스크톱 버전은 [onlook-dev/desktop](https://github.com/onlook-dev/desktop)에서 확인할 수 있습니다.

## 사용 데이터

Onlook은 앱 개선을 위해 제품 사용량 분석 데이터를 수집합니다. 공식 다운로드 버전에서는 기본적으로 활성화되어 있으며, 소스에서 빌드한 경우 처음 실행 시 동의 여부를 묻습니다. 설정에서 비활성화하거나 `STUDIO_TELEMETRY=0`을 설정하여 텔레메트리 없이 실행하거나 빌드할 수 있습니다. 자세한 내용은 [개인정보 처리방침](https://www.onlook.com/privacy-policy)을 참고하세요.

## 라이선스

Onlook의 소스 코드는 Apache 2.0 라이선스로 배포됩니다. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.

이 라이선스는 소스 코드에만 적용되며 저장소의 모든 에셋을 포함하지는 않습니다. Onlook의 아이콘은 Iconists의 [Central Icons](https://iconists.co/central)에서 제공되며, Onlook 자체 제품에 한해 라이선스가 부여되므로 포크에는 적용되지 않습니다. Onlook의 브랜드 마크, DMG 아트워크 및 사운드 역시 포함되지 않습니다. 포크 시 적용 범위와 교체해야 할 항목은 [ASSETS.md](ASSETS.md)를, 서드파티 고지는 [NOTICE](NOTICE)를 확인해 주세요.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
