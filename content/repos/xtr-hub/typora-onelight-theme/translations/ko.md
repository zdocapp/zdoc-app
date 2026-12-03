<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **이 저장소에 대하여**
>
> 본 저장소는 [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme)의 **비공식 커뮤니티 포크**로, 원본 저장소 및 원작자 @caolib 님과는 관련이 없으며 어떠한 형태의 권한 부여나 이전도 받지 않았습니다. 멋진 테마를 제작해 주신 원작자분께 감사드립니다.
>
> 원본 저장소의 업데이트가 중단됨에 따라, 본 저장소는 사용자 [@xtr-hub](https://github.com/xtr-hub)가 자발적으로 일상적인 유지보수(문제 수정, Typora 업데이트 반영 등)를 진행하고 있으며, 참고 및 학습 목적으로만 본 저장소에서 독립적으로 릴리스를 배포하고 있습니다.

<p align="center">
	简体中文 |
	<a href="https://zdoc.app/de/xtr-hub/typora-onelight-theme">Deutsch</a> | 
	<a href="https://zdoc.app/en/xtr-hub/typora-onelight-theme">English</a> | 
	<a href="https://zdoc.app/es/xtr-hub/typora-onelight-theme">Español</a> | 
	<a href="https://zdoc.app/fr/xtr-hub/typora-onelight-theme">français</a> | 
	<a href="https://zdoc.app/ja/xtr-hub/typora-onelight-theme">日本語</a> | 
	<a href="https://zdoc.app/ko/xtr-hub/typora-onelight-theme">한국어</a> | 
	<a href="https://zdoc.app/pt/xtr-hub/typora-onelight-theme">Português</a> | 
	<a href="https://zdoc.app/ru/xtr-hub/typora-onelight-theme">Русский</a>
</p>


<p align="center">
  <img src="https://img.shields.io/github/downloads/xtr-hub/typora-onelight-theme/total?labelColor=grey&color=blue" alt="Downloads">
  <img src="https://img.shields.io/github/v/release/xtr-hub/typora-onelight-theme?labelColor=grey&color=red" alt="Release">
  <img src="https://img.shields.io/github/license/xtr-hub/typora-onelight-theme" alt="License">
</p>

## 1. 개요

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>펼쳐서 더 많은 스크린샷 보기</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. 사용 방법

아래 두 가지 방법 중 편한 방법을 선택하시면 됩니다:

### 2.1 파일 다운로드 (권장)

> 1. [테마 압축 파일](https://github.com/xtr-hub/typora-onelight-theme/releases)을 다운로드합니다.
> 2. Typora에서 파일 → 환경설정 → 모양 → 테마 폴더 열기를 선택합니다.
> 3. 다운로드한 압축 파일을 해제하고, **CSS 파일**과 **폴더**를 Typora 테마 폴더인 themes에 붙여넣습니다.
> 4. Typora를 재시작한 후 메뉴 모음에서 테마를 전환하면 완료됩니다.
>
> 이 방법의 장점은 테마에 필요한 필수 파일만 다운로드하므로 파일 수가 적다는 점이며, 단점은 다소 번거롭고 추후 업데이트 시 새로 다운로드하여 교체해야 한다는 점입니다.

### 2.2 클론

> [!CAUTION]
>
> 1. 위와 동일하게 Typora의 테마 폴더인 themes를 찾은 후, 해당 폴더에서 터미널을 엽니다.
>
> 2. **다른 브랜치의 불필요한 파일이 복제되는 것을 방지하기 위해, 반드시 아래 명령어를 사용하여 클론하십시오!! 그렇지 않으면 다운로드에 매우 오랜 시간이 걸립니다** (해당 프로젝트는 공식 저장소에서 포크되었으며, 커밋 히스토리에 gh-pages 브랜치 기록이 포함되어 있습니다).
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> 이 방법의 장점은 매우 편리하여 이후 업데이트 시 `git pull` 명령어로 최신 커밋을 가져올 수 있다는 점이며, 단점은 클론 시 불필요한 md 파일 등을 포함한 프로젝트 전체 파일이 다운로드된다는 점입니다.

---

## 3. 커스터마이징 안내

### 3.1 폴더 구조

```
📂 themes                              # Typora 主题根目录
├── 📂 onelight                        # OneLight 主题资源目录
│   ├── 📂 fonts                       # 字体资源目录
│   │   ├── CascadiaCode.woff2        
│   │   └── MiaoZi-GuoZhiTi.woff2     
│   ├── 📂 img                         # 图片资源目录
│   │   ├── bg.gif                     
│   │   ├── ...                                  
│   └── 📂 style                       # 样式文件目录
│       ├── blockquote.css             # 引用块样式
│       ├── code.css                   # 代码块样式
│       ├── editor.css                 # 编辑器样式
│       └── ...
├── onelight-dark.css                  # OneLight 暗色主题样式文件
├── onelight.css                       # OneLight 主题的主样式文件
├── onelight.user.css                  # 用户自定义样式文件（仓库中没有，有需要自己创建，样式优先级高）
└── onelight-dark.user.css             # 同上，但是深色主题自定义样式文件
```

### 3.2 커스텀 설정

나만의 스타일을 추가하고 싶다면 `onelight.css` 파일을 직접 수정하는 것은 권장하지 않습니다.

`onelight.css`와 동일한 디렉터리에 `onelight.user.css` 파일을 새로 생성한 뒤 해당 파일에 스타일을 작성할 수 있습니다. 이 파일은 더 높은 우선순위를 가지며, 추후 업데이트할 때 `onelight.css`만 업데이트하면 되므로 사용자가 작성한 스타일이 덮어쓰이지 않습니다.

⚠️ 다크 테마의 경우 `onelight-dark.user.css` 파일을 추가하십시오.

만약 `onelight.user.css`가 적용되지 않는다면, `!important`를 추가하여 우선순위를 높여야 할 수 있습니다.

### 3.3 과거 스타일 참고

아래 import 문을 주석 처리하여 스타일을 전환하는 설명 및 스크린샷은 이전 버전 테마에 적용됩니다. 현재 버전은 `onelight/style/theme.css`로 통일되었으므로 [테마 설정 페이지](#8主题设置页与静态部署)를 통해 외관을 조정하는 것을 권장합니다.

> [!IMPORTANT]
>
> **스타일을 전환하는 방법은 무엇인가요?**
>
> 라이트 테마는 `onelight.css`, 다크 테마는 `onelight-dark.css`를 수정합니다.
>
> 파일 상단에 아래와 유사한 import 문이 있으며, 선택적으로 **주석 처리**하거나 **주석을 해제**하여 해당하는 스타일을 선택할 수 있습니다.
>
> ```css
> // ...exist code
> 
> /* 引用块，警告框样式 依次为 原样式 默认*/
> /* @import './onelight/style/blockquote/blockquote.css'; */
> @import './onelight/style/blockquote/blockquote2.css';
> 
> // ...exist code
> ```
>
> 예를 들어 인용구 및 경고 상자 스타일을 "원래 스타일"로 변경하려면 다음과 같이 수정할 수 있으며, 다른 스타일 선택도 동일한 방식이므로 자세한 설명은 생략합니다.
>
> ```css
> // ...exist code
> 
> /* 引用块，警告框样式 依次为 原样式 默认*/
> @import './onelight/style/blockquote/blockquote.css';
> /* @import './onelight/style/blockquote/blockquote2.css'; */
> 
> // ...exist code
> ```

#### 3.2.1 제목

<div align="center">
  <table>
    <tr>
      <th>기본</th>
      <th>컬러</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 목록

> [!WARNING]
>
> 기본 스타일은 특정 상황에서 [틀어짐 현상](https://github.com/xtr-hub/typora-onelight-theme/issues)이 발생할 수 있습니다 (알려진 문제).

<div align="center">
  <table>
    <tr>
      <th>기본</th>
      <th>일반</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/list-default-1.png"/></td>
      <td><img src="docs/img/readme/list-normal-1.png"/></td>
    </tr>
    <tr>
	    <td><img src="docs/img/readme/list-default-2.png"/></td>
      <td><img src="docs/img/readme/list-normal-2.png"/></td>
    </tr>
  </table>
</div>

#### 3.2.3 경고 상자

<div align="center">
  <table>
    <tr>
      <th>기본</th>
      <th>원래 스타일</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/warning-default-1.png"/></td>
      <td><img src="docs/img/readme/warning-original-1.png"/></td>
    </tr>
    <tr>
	    <td><img src="docs/img/readme/warning-default-2.png"/></td>
      <td><img src="docs/img/readme/warning-original-2.png"/></td>
    </tr>
  </table>
</div>

#### 3.2.4 배경

동적 밤하늘 배경은 다크 테마용이며, `onelight-dark.user.css` 상단에 다음을 추가합니다:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>기본</th>
      <th>동적 밤하늘</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. 폰트 안내

`font.css` 파일에 기본 글꼴이 설정되어 있으며, 직접 수정할 수 있습니다. 폰트 파일을 가져와야 하는 경우 `font.css`에서 설정할 수 있습니다.

---

## 5. 배경 이미지

현재 버전에서는 [테마 설정 페이지](#8主题设置页与静态部署)에서 커스텀 배경 및 밈 스티커를 직접 선택할 수 있습니다. 아래의 `editor.css` 수동 수정 가이드는 이전 버전 테마에 적용됩니다.

> [!IMPORTANT]
>
> 배경 이미지는 `onelight/img` 폴더에 있으며, 저장소의 `docs/img` 경로에도 사용할 수 있는 다른 이미지들이 있습니다. 사용자가 직접 이미지를 추가할 수도 있으며(배경이 투명한 이미지를 권장합니다), `editor.css` 파일에서 키워드 `背景图片`를 검색하여 아래 코드를 찾은 뒤 이미지 파일명을 교체하면 됩니다.
>
> ```css
> div#megamenu-section-open {
>     // ...
>     background-image: url('../img/mutou.gif');
>     // ...
> }
> 
> content {
>     //...
>     background-image: url('../img/mutou.gif');
>     //...
> }
> ```
>
> <img src="docs/img/readme/background-image-preview.png" style="zoom: 50%;" />

---

## 6. 기타

<img align='right' src="docs/img/readme/star.png" alt="좋아요" />⭐ 테마가 마음에 드셨다면 Star를 눌러주세요. 감사합니다! 🙏

✅ 일체형(유니바디) 모드에서 테마 효과가 더욱 뛰어납니다 ✨

❓ 질문이 있으시면 [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues)에 남겨주세요. 모든 의견을 환영합니다.

📄 [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) 폴더에 예제 글의 Markdown 파일이 있습니다 📄

🖼️ [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) 폴더에 테마의 배경 이미지가 있으며, 필요하지 않다면 직접 삭제하셔도 됩니다.

---

## 7. 데모 이미지 자동 캡처

저장소에는 라이트/다크 테마의 미리보기 이미지를 자동으로 생성하기 위해 **Typora 공식 theme toolkit `html-preview`**를 기반으로 한 스크린샷 도구가 제공됩니다. 자체 Markdown 렌더러를 다시 구현하지 않고 공식 미리보기 페이지를 직접 사용하며, Typora나 데스크톱을 직접 제어하지도 않습니다.

```bash
cd tools/demo-shots
npm install
npm run shots
```

처음 실행할 때 공식 toolkit을 자동으로 다운로드합니다. 생성 결과물은 기본적으로 `docs/img/preview/`에 저장되며, 자세한 사용법과 제한 사항은 [tools/demo-shots/README.md](tools/demo-shots/README.md)를 참조하십시오.

---

## 8. 테마 설정 페이지 및 정적 배포

시각화된 설정 페이지에서는 라이트 및 다크 테마의 실시간 미리보기를 지원하며, 강조 색상, 타이포그래피, 모서리 둥글기를 조정하고, 로컬 이미지 또는 URL 링크를 사용하여 배경 및 밈 스티커를 커스텀하고 위치와 크기를 조절할 수 있습니다. 설정은 JSON 형식으로 내보내거나 다시 가져올 수 있습니다.

먼저 본 저장소 버전의 테마를 설치한 후, 저장소 루트 디렉터리에서 로컬 미리보기를 실행합니다:

```bash
node tools/theme-configurator/serve.mjs
```

`http://127.0.0.1:4173/tools/theme-configurator/`에 접속합니다. Typora의 「환경설정 → 모양」에서 테마 폴더를 열고, 웹페이지에서 해당 폴더를 선택한 뒤 저장합니다. 또는 CSS를 다운로드하여 수동으로 넣을 수도 있습니다. Typora는 `onelight.user.css` 및 `onelight-dark.user.css`를 로드하며, 재시작하거나 테마를 전환하면 적용됩니다. 웹페이지에서 직접 저장하더라도 파일에 이미 존재하는 다른 사용자 정의 CSS는 그대로 유지됩니다.

웹사이트 자체는 순수 정적 웹사이트입니다. `node tools/theme-configurator/build.mjs`를 실행한 후 생성되는 `dist/`를 배포 디렉터리로 삼아 별도의 백엔드 실행 없이 정적 호스팅 서비스에 배포할 수 있습니다. `dist/`는 빌드 결과물이며 저장소에 커밋되지 않습니다. 디렉터리에 직접 저장하는 기능은 File System Access API를 지원하는 브라우저 및 HTTPS 또는 localhost 환경이 필요합니다. 그 외 환경에서는 CSS를 다운로드하여 수동으로 설치할 수 있습니다.

저장소 내에 이미 GitHub Pages 워크플로가 제공되어 있습니다. 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택한 후, `onelight` 브랜치로 푸시하면 자동으로 빌드 및 배포됩니다. 배포 상태와 웹사이트 주소는 Actions 워크플로 실행 기록에서 확인할 수 있습니다.

자세한 설명은 [tools/theme-configurator/README.md](tools/theme-configurator/README.md)를 참조하십시오.
