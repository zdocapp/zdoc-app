<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Weblab 미리보기" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    디자이너를 위한 Cursor
    <br />
    <a href="https://docs.weblab.build"><strong>문서 살펴보기 »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">버그 제보</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">기능 요청</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **문서를 찾고 계신가요?** 에이전트 문서, 가이드, 감사 기록, 작업 노트, 제품/마케팅, 기능 계획 및 아카이브를 아우르는 전체 목차는 [`docs/README.md`](./docs/README.md)에서 확인하세요. 공개된 문서 사이트의 소스는 [`apps/docs`](./apps/docs)에 있습니다.

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

AI로 실제 웹 프로젝트를 구축하고 편집할 수 있는 오픈소스 비주얼 퍼스트 코드 에디터입니다. Weblab을 사용하면 프로젝트를 생성하고, 실시간 미리보기를 확인하며, 시각적으로 편집하는 동시에 변경 사항을 코드와 계속 연결된 상태로 유지할 수 있습니다.

Weblab은 현재 React 및 Next.js, Vite, Remix, Astro, TanStack Start, 정적 HTML 등의 웹 프로젝트에 집중하고 있으며 TailwindCSS를 일급으로 지원합니다.

### 🚧 🚧 🚧 Weblab은 아직 개발 중입니다 🚧 🚧 🚧

Weblab for Web을 뛰어난 프롬프트-투-빌드(prompt-to-build) 경험으로 함께 만들어 갈 기여자를 적극 찾고 있습니다. 제안된 기능과 알려진 이슈의 전체 목록은 [열린 이슈](https://github.com/Ludvig-Hedin/Weblab/issues)에서 확인하고 다른 빌더들과 협업해 보세요.

## Weblab으로 할 수 있는 일

- [x] 몇 초 만에 웹 앱 생성
  - [x] 텍스트 또는 이미지로 시작
  - [x] 사전 제작된 템플릿 사용
  - [x] 프로젝트 프레임워크 자동 감지
  - [x] Figma에서 가져오기
  - [x] GitHub 저장소에서 가져오기
  - [ ] GitHub 저장소에 PR 생성 (출시 예정)
- [x] 앱을 시각적으로 편집
  - [x] Figma와 유사한 UI 사용
  - [x] 앱을 실시간으로 미리보기
  - [x] 브랜드 에셋 및 토큰 관리
  - [x] 페이지 생성 및 이동
  - [x] 레이어 탐색
  - [x] 프로젝트 이미지 관리
  - [x] 컴포넌트 감지 및 사용 – _이전 [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)에서 제공_
  - [ ] 드래그 앤 드롭 컴포넌트 패널 (출시 예정)
  - [x] 브랜칭으로 다양한 디자인 실험
- [x] 개발 도구
  - [x] 실시간 코드 에디터
  - [x] 체크포인트 저장 및 복원
  - [x] CLI로 명령 실행
  - [x] 앱 마켓플레이스 연동
- [x] 몇 초 만에 앱 배포
  - [x] 공유 가능한 링크 생성
  - [x] 커스텀 도메인 연결
- [x] 팀과 협업
  - [x] 실시간 편집
  - [x] 댓글 남기기
- [ ] 고급 AI 기능
  - [x] 여러 메시지를 한 번에 대기열에 추가
  - [x] 프로젝트에서 이미지를 레퍼런스 및 에셋으로 활용
  - [ ] 프로젝트에서 MCP 설정 및 사용
  - [ ] 브랜치 생성과 반복 개선을 위해 Weblab 자체가 툴콜로 동작하도록 지원
- [x] 고급 프로젝트 지원
  - [x] 비-Next.js 프로젝트 지원
  - [x] 비-Tailwind 프로젝트 지원

## 시작하기

[호스팅된 앱](https://weblab.build)을 사용하거나 [로컬에서 실행](https://docs.weblab.build/developers/running-locally)하세요.

### Mac 설치 프로그램

- [Weblab for Mac 0.2.0, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 테스트 빌드, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [이전 버전 Mac 설치 프로그램](https://github.com/Ludvig-Hedin/Weblab/releases)

설치 프로그램은 릴리스 다운로드로 제공되며 Git 체크아웃에는 포함되어 있지 않습니다.

### 사용 방법

기존 프로젝트를 Weblab으로 가져오거나 에디터 내부에서 처음부터 시작하세요. Weblab은 컴포넌트 기반 웹 앱에 최적화되어 있으며 Next.js, Vite, Remix, Astro, TanStack Start 및 정적 HTML 프로젝트와 함께 동작합니다.

AI 채팅을 사용해 작업 중인 프로젝트를 생성하거나 편집할 수 있습니다. 언제든지 요소를 우클릭하여 코드 내 정확한 위치를 바로 열 수 있습니다.

<br>

새 div를 그려 넣고 드래그 앤 드롭으로 상위 컨테이너 내에서 위치를 재배치하세요.

<img width="600" alt="이미지" src="assets/insert-div.png">

<br>

사이트 디자인과 코드를 나란히 미리볼 수 있습니다.

<img width="600" alt="이미지" src="assets/code-connect.png">

<br>

Weblab 에디터 툴바를 사용해 Tailwind 스타일을 조정하고, 객체를 직접 조작하며 레이아웃을 실험해 보세요.

<img width="600" alt="이미지" src="assets/text-styling.png" />

## 문서

전체 문서는 [docs.weblab.build](https://docs.weblab.build)에서 확인할 수 있습니다.

기여 방법은 문서의 [Weblab 기여 가이드](https://docs.weblab.build/developers)를 참고하세요.

## 동작 방식

<img width="676" alt="아키텍처" src="assets/architecture.png">

1. 앱을 생성하면 코드를 웹 컨테이너에 로드합니다
2. 컨테이너가 코드를 실행하고 서빙합니다
3. 에디터가 미리보기 링크를 받아 iFrame에 표시합니다
4. 에디터가 컨테이너에서 코드를 읽고 인덱싱합니다
5. 요소를 코드의 정확한 위치에 매핑할 수 있도록 코드를 계측(instrument)합니다
6. 요소를 편집하면 먼저 iFrame에서 수정하고, 이어서 코드에도 반영합니다
7. AI 채팅 역시 코드 접근 권한과 코드를 이해하고 편집할 수 있는 도구를 갖추고 있습니다

이 아키텍처는 JSX, TSX, HTML처럼 DOM 요소를 선언적으로 표현하는 모든 언어와 프레임워크로 확장할 수 있습니다. Weblab은 현재 모던 웹 스택에 집중하면서 프레임워크 계층을 확장 가능하게 유지하고 있습니다.

자세한 설명은 [아키텍처 문서](https://docs.weblab.build/developers/architecture)를 참고하세요.

### 기술 스택

#### 프론트엔드 및 에디터

- [Next.js](https://nextjs.org/) - App Router 웹 애플리케이션
- [React](https://react.dev/) - UI 런타임
- [TailwindCSS](https://tailwindcss.com/) - 스타일링
- [MobX](https://mobx.js.org/) - 에디터 상태 관리
- [CodeMirror](https://codemirror.net/) - 코드 편집
- [TipTap](https://tiptap.dev/) - AI 프롬프트 컴포저

#### 백엔드, 데이터 및 인증

- [Convex](https://www.convex.dev/) - 애플리케이션 백엔드, 실시간 데이터 및 파일 스토리지
- [Clerk](https://clerk.com/) - 인증 및 사용자 신원 관리
- [tRPC](https://trpc.io/) - 남은 호출 지점을 Convex로 마이그레이션하는 동안 유지되는 레거시 API 계층
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - 마이그레이션 호환성을 위해 유지되는 레거시 데이터 계층

#### AI

- [AI SDK](https://ai-sdk.dev/) - LLM 클라이언트 및 스트리밍 UI
- [OpenRouter](https://openrouter.ai/) - LLM 모델 제공자
- [Morph Fast Apply](https://morphllm.com) - Fast Apply 모델 제공자
- [Relace](https://relace.ai) - Fast Apply 모델 제공자

#### 샌드박스, 배포 및 인프라

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - 클라우드 개발 샌드박스
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - 선택적 클라우드 샌드박스 런타임
- [Freestyle](https://www.freestyle.sh/) - 관리형 앱 호스팅
- [Railway](https://railway.com/) - Weblab 앱 및 문서 배포

#### 런타임

- [Bun](https://bun.sh/) - 모노레포 패키지 매니저, 스크립트 및 런타임
- [Docker](https://www.docker.com/) - 컨테이너 관리

## 기여하기

![이미지](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

프로젝트를 더 좋게 만들 아이디어가 있다면 저장소를 포크하고 Pull Request를 생성해 주세요. [이슈를 열 수도](https://github.com/Ludvig-Hedin/Weblab/issues) 있습니다.

자세한 안내와 행동 강령은 [CONTRIBUTING.md](CONTRIBUTING.md)를 확인하세요.

## 문의

- 팀:
  [이메일](mailto:contact@weblab.build)
- 프로젝트:
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- 웹사이트: [https://weblab.build](https://weblab.build)

## 라이선스

Apache 2.0 License에 따라 배포됩니다. 자세한 내용은 [LICENSE.md](LICENSE.md)를 참고하세요.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
