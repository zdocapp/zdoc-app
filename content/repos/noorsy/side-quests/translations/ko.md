<a name="top"></a>
<h1 align="center">
  <img src="docs/banner.svg" width="100%" alt="Side Quests. 직접 하기 싫은 일은 에이전트에게 맡기세요.">
</h1>

<div align="center">

안녕하세요, Noor입니다 👋 프로덕트 매니지먼트와 창업 여정 내내 저는 늘 같은 장애물들에 부딪혔습니다. 그때마다 문제를 해결하기 위해 Claude Code용 기성 스킬을 하나씩 만들었습니다. 런칭, 마케팅, 그로스, 예측까지 여러분도 바로 사용할 수 있도록 이곳에 모아 두었습니다.

**무료이자 오픈 소스입니다.** 한 줄로 설치하고, 한 문장으로 실행하세요.

[🚀 지금 실행하기](#-run-one-now) · [📂 모든 Side Quests](#-browse-all-side-quests) · [📦 앱](#-apps) · [➕ 아이디어 제안](#-add-a-side-quest)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/noorsy/side-quests">Deutsch</a> | 
<a href="https://zdoc.app/es/noorsy/side-quests">Español</a> | 
<a href="https://zdoc.app/fr/noorsy/side-quests">Français</a> | 
<a href="https://zdoc.app/ja/noorsy/side-quests">日本語</a> | 
<a href="https://zdoc.app/ko/noorsy/side-quests">한국어</a> | 
<a href="https://zdoc.app/pt/noorsy/side-quests">Português</a> | 
<a href="https://zdoc.app/ru/noorsy/side-quests">Русский</a> | 
<a href="https://zdoc.app/zh/noorsy/side-quests">中文</a>

</div>

## 주요 Side Quests

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="launch-video/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/pile.gif" alt="런칭 영상: 쌓이는 문제들을 제품이 깔끔하게 해결하는 장면"></a><br>
      <a href="launch-video/"><sub><b>Launch Video</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="product-walkthrough/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/walkthrough.gif" alt="줌, 클릭 표시, 자막이 포함된 웹 앱 내레이션 워크스루"></a><br>
      <a href="product-walkthrough/"><sub><b>Product Walkthrough / Tutorials</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://github.com/noorsy/foresight"><img src="docs/foresight-card.svg" alt="Foresight가 각 레코드에 확률, 구간, 주요 근거 점수를 매기는 화면"></a><br>
      <a href="https://github.com/noorsy/foresight"><sub><b>Foresight</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 지금 실행하기

Claude Code에서 컬렉션을 추가한 뒤 원하는 Side Quest를 설치하세요:

```
/plugin marketplace add noorsy/side-quests
/plugin install launch-video@side-quests
```

그런 다음 이렇게 요청하면 됩니다: *"make a launch video for mysite.com"*

설정은 이게 전부입니다. Side Quest에 필요한 의존성도 함께 자동으로 설치됩니다.

[skills](https://www.skills.sh) 설치 도구를 선호하시나요? 다음 명령으로 이 저장소의 Side Quests를 추가할 수 있습니다:

```
npx skills add noorsy/side-quests
```

영상 및 문서 관련 스킬에는 Clapper 플러그인도 필요한데, 이 경로에서는 자동으로 설치되지 않습니다. 실행 시 추가 방법을 안내해 줍니다.

## 📂 모든 Side Quests 둘러보기

### 🎬 제품 소개하기

*런칭, 데모, 도움말 페이지 또는 신규 팀원 온보딩을 위해 여러분이 만든 제품을 설명하는 영상과 문서입니다.*

*   [🚀 Launch Video](launch-video/) - 제품 웹사이트를 30~60초 분량의 런칭 영상으로 만들어 주는 스킬입니다. 예를 들어 사이트 주소를 알려주면 사이트를 읽고 훅·문제·해결책 스토리를 작성한 뒤, 브랜드 고유의 색상·폰트·로고를 반영한 애니메이션 장면을 음악과 효과음과 함께 제작합니다. 제품 런칭, 홍보 게시물, 홈페이지에 활용해 보세요<br><img src="https://img.shields.io/badge/product_launch-475569?style=for-the-badge" alt="product launch"> <img src="https://img.shields.io/badge/product_hunt_launch_demo-475569?style=for-the-badge" alt="product hunt launch demo"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">
*   [🧭 Product Walkthrough / Tutorials](product-walkthrough/) - 웹 앱을 녹화해 내레이션이 담긴 영상(전체 제품 워크스루 또는 특정 작업 튜토리얼)으로 변환해 주는 스킬입니다. 예를 들어 앱 주소와 "팀원 초대 방법"을 알려주고 직접 로그인하면, 단계를 찾아 녹화한 뒤 음성, 줌, 클릭 표시, 자막, 챕터까지 자동으로 추가합니다. 온보딩, 도움말 문서, 데모에 활용하세요<br><img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/help_docs-475569?style=for-the-badge" alt="help docs"> <img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Clueso-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Clueso"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde"> <img src="https://img.shields.io/badge/Supademo-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Supademo"> <img src="https://img.shields.io/badge/Arcade-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Arcade"> <img src="https://img.shields.io/badge/Trupeer-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Trupeer">
*   [📝 Help Articles / How-to Guides](help-articles/) - 웹 앱의 특정 작업에 대해 각 단계마다 박스 표시와 번호가 매겨진 스크린샷을 포함한 도움말 문서, 사용 가이드, 변경 로그, 릴리스 노트, 교육 자료를 작성해 주는 스킬입니다. 예를 들어 앱 주소와 "팀원 초대 방법"을 알려주고 직접 로그인하면, 단계를 찾아 녹화하고 실제 화면에서 일어난 동작을 바탕으로 문서를 작성합니다. 기획서나 메모를 함께 넘기면 이유, 제한 사항, 다음 단계까지 덧붙여 줍니다. 고객센터, 온보딩, 릴리스 노트에 활용하세요<br><img src="https://img.shields.io/badge/help_center-475569?style=for-the-badge" alt="help center"> <img src="https://img.shields.io/badge/documentation-475569?style=for-the-badge" alt="documentation"> <img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/release_notes-475569?style=for-the-badge" alt="release notes"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Scribe-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Scribe"> <img src="https://img.shields.io/badge/Tango-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Tango"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde">
*   [🎙️ Polish Recording](https://github.com/noorsy/polish-recording) - 내 목소리가 담긴 화면 녹화를 내 컴퓨터에서 바로 세련된 영상으로 다듬어 주는 스킬입니다. 예를 들어 "polish ~/Desktop/demo.mov"라고 말하면 군더더기 추임새와 무음 구간을 잘라내고, 발화 내용을 깔끔하게 정리해 클릭 타이밍에 맞춰 또렷한 목소리로 다시 녹음하며, 클릭으로 화면의 작은 영역이 바뀔 때 자동으로 확대하고 앱을 깔끔한 프레임에 담아 줍니다. 아무것도 업로드되지 않으며, 전사와 음성 합성이 모두 로컬에서 실행됩니다. 직접 녹화한 데모, 제품 업데이트, 튜토리얼에 적합합니다. 영어 전용, 최대 15분 녹화 지원<br><img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/tutorials-475569?style=for-the-badge" alt="tutorials"> <img src="https://img.shields.io/badge/product_updates-475569?style=for-the-badge" alt="product updates"> <img src="https://img.shields.io/badge/runs_locally-475569?style=for-the-badge" alt="runs locally"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">

### 📣 제품 알리기

*사람들이 이미 비슷한 도구를 찾고 있는 곳을 찾아내고, 그 앞에 제품을 노출하세요.*

*   [🔎 Competitor Mentions](competitor-mentions/) - 경쟁사를 언급하거나 "best tools to X" 검색어에 노출되는 모든 페이지를 찾아 다음 액션별로 정리해 주는 스킬입니다. 예를 들어 내 제품과 "Loom"을 알려주면 Google을 검색해 각 페이지를 읽고 관련 없는 페이지는 제외한 뒤, 대안 목록 추가 대상, 답변할 스레드, 댓글을 달 영상, 연락할 작성자 목록을 시트로 정리해 줍니다. 백링크, 리뷰, 디렉터리 등재 확보에 유용합니다. 개인 [Serper](https://serper.dev) 키가 필요합니다<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/outreach-475569?style=for-the-badge" alt="outreach"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   [🗂️ Directory Submissions](directory-submissions/) - 디렉터리, 리뷰 사이트, 도구 목록에 제품을 등록해 주는 스킬입니다. 웹사이트에서 등록용 자료 키트를 만들고 각 디렉터리의 조건(무료/유료, 로그인, CAPTCHA, 배지)을 먼저 확인한 뒤, 브라우저에서 하나씩 제출하고 모든 결과를 공유 시트에 기록합니다. 무료 등록만 지원하며, 비밀번호와 CAPTCHA는 사용자에게 넘겨 처리합니다<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/listings-475569?style=for-the-badge" alt="listings"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   💬 Reddit Replies - 내가 만든 것과 같은 도구를 찾는 스레드를 찾아 내 말투에 맞는 유용한 답변 초안을 작성합니다. *출시 예정*<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/community-475569?style=for-the-badge" alt="community">

### 🔮 예측 모델

*과거 데이터를 학습해 앞으로의 결과를 예측함으로써 어디에 시간을 써야 할지 판단하세요.*

*   [🎯 Foresight](https://github.com/noorsy/foresight) - 과거 레코드를 입력하면 최상의 결과를 낸 패턴과 속성을 학습해 새 레코드의 결과를 예측하는 스킬입니다. 예를 들어 작년 계정 목록과 결제 여부를 제공하면 새 계정별 결제 가능성을 알려 줍니다. 결제 가능성이 가장 높은 계정을 최고의 담당자에게 배정하고 그룹마다 다른 전략을 적용할 수 있습니다. 또한 더 깊이 파고들 가치가 있는 핵심 계정과 그 이유도 함께 보여 줍니다<br><img src="https://img.shields.io/badge/intelligence-475569?style=for-the-badge" alt="intelligence"> <img src="https://img.shields.io/badge/prediction-475569?style=for-the-badge" alt="prediction"> <img src="https://img.shields.io/badge/account_penetration-475569?style=for-the-badge" alt="account penetration"> <img src="https://img.shields.io/badge/collections-475569?style=for-the-badge" alt="collections"> <img src="https://img.shields.io/badge/sales-475569?style=for-the-badge" alt="sales"> <img src="https://img.shields.io/badge/churn-475569?style=for-the-badge" alt="churn">

## 📦 앱

*스킬이 아니라 직접 실행하는 완전한 오픈 소스 앱입니다. 각 앱은 별도의 저장소에서 관리됩니다.*

*   [🌐 Clapper Browser](https://github.com/TryClapper/clapper-browser) - 내 머신에서 직접 운영하는 AI 에이전트용 오픈 소스 클라우드 브라우저입니다. 한 대의 서버에서 여러 개의 실제 Chrome 브라우저를 각각 격리된 보안 컨테이너 안에서 실행하고, 간결한 API 하나로 연결합니다. 에이전트는 로컬 Chrome에 연결하듯 Playwright로 접속할 수 있습니다. 로그인, 일회용 코드, CAPTCHA를 만나면 사람에게 라이브 뷰 링크가 전달되고, 자신의 탭에서 인증을 마치면 에이전트가 이어서 작업합니다. 분당 과금이 없고 브라우저 데이터가 내 머신 밖으로 나가지 않습니다. 제품 자동 화면 녹화, 자동화 테스트 및 QA, 웹 앱 내부에서 작동하는 AI 에이전트에 활용하세요<br><img src="https://img.shields.io/badge/ai_agents-475569?style=for-the-badge" alt="ai agents"> <img src="https://img.shields.io/badge/browser_automation-475569?style=for-the-badge" alt="browser automation"> <img src="https://img.shields.io/badge/screen_recording-475569?style=for-the-badge" alt="screen recording"> <img src="https://img.shields.io/badge/testing_and_QA-475569?style=for-the-badge" alt="testing and QA"> <img src="https://img.shields.io/badge/self_hosted-475569?style=for-the-badge" alt="self hosted"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Browserbase-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browserbase"> <img src="https://img.shields.io/badge/Steel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Steel"> <img src="https://img.shields.io/badge/Browser_Use-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browser Use"> <img src="https://img.shields.io/badge/Kernel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Kernel">

## 🧩 Side Quest란 무엇인가요

Side Quest는 하나의 작업과 하나의 결과에 집중하는 작은 스킬입니다. 각 스킬은 전용 폴더에 아래 파일을 담고 있습니다:

| 파일 | 역할 |
|---|---|
| `SKILL.md` | 에이전트가 따르는 실행 지침 |
| `README.md` | 얻을 수 있는 결과, 필요한 조건, 요청 방법 |
| `.claude-plugin/plugin.json` | 단독 설치를 가능하게 하는 설정 |

일부 Side Quest는 의도적으로 가볍게 설계되었습니다. 사용자와 요구사항을 정리한 뒤, 무거운 작업은 함께 설치되는 완전한 앱에 넘겨 처리합니다.

## ➕ Side Quest 추가하기

Side Quest 아이디어가 있으신가요? 이슈를 열어 어떤 내용을 입력하고 어떤 결과를 받고 싶은지 알려주세요. 영상에 국한되지 않고 어떤 주제든 좋습니다.

## 📄 라이선스

[MIT](LICENSE). Clapper Open Source, Foresight, Polish Recording은 각자의 저장소에 별도의 라이선스가 적용됩니다.

<p align="right"><a href="#top">맨 위로 ↑</a></p>
