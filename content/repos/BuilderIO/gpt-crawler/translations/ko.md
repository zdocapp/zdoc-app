# GPT Crawler <!-- omit from toc -->

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=de) | 
[Español](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=es) | 
[français](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=fr) | 
[日本語](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=ja) | 
[한국어](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=ko) | 
[Português](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=pt) | 
[Русский](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=ru) | 
[中文](https://www.readme-i18n.com/BuilderIO/gpt-crawler?lang=zh)

하나 이상의 URL에서 사이트를 크롤링하여 나만의 커스텀 GPT를 만들기 위한 지식 파일을 생성합니다

![크롤링 실행을 보여주는 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [예제](#example)
- [시작하기](#get-started)
  - [로컬에서 실행하기](#running-locally)
    - [저장소 복제](#clone-the-repository)
    - [의존성 설치](#install-dependencies)
    - [크롤러 설정](#configure-the-crawler)
    - [크롤러 실행](#run-your-crawler)
  - [대체 방법](#alternative-methods)
    - [Docker 컨테이너에서 실행하기](#running-in-a-container-with-docker)
    - [API로 실행하기](#running-as-an-api)
  - [OpenAI에 데이터 업로드하기](#upload-your-data-to-openai)
    - [커스텀 GPT 만들기](#create-a-custom-gpt)
    - [커스텀 어시스턴트 만들기](#create-a-custom-assistant)
- [기여하기](#contributing)

## 예제

Builder 문서 URL만 제공하여 [Builder.io](https://www.builder.io)의 사용 및 통합 방법에 대한 질문에 답하도록 제가 빠르게 만든 [커스텀 GPT입니다](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant).

이 프로젝트는 문서를 크롤링하고 커스텀 GPT의 기반으로 업로드한 파일을 생성했습니다.

사이트에 Builder.io를 통합하는 방법에 대해 질문하며 [직접 사용해 보세요](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant).

> 이 기능에 액세스하려면 유료 ChatGPT 플랜이 필요할 수 있습니다

## 시작하기

### 로컬에서 실행하기

#### 저장소 복제

Node.js >= 16이 설치되어 있는지 확인하세요.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### 의존성 설치

```sh
npm i
```

#### 크롤러 설정

[config.ts](config.ts)를 열고 필요에 맞게 `url` 및 `selector` 속성을 수정하세요.

예를 들어, Builder.io 문서를 크롤링하여 커스텀 GPT를 만들려면 다음과 같이 사용할 수 있습니다:

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

사용 가능한 모든 옵션은 [config.ts](src/config.ts)를 참조하세요. 일반적인 설정 옵션의 예시는 다음과 같습니다:

```ts
type Config = {
  /** URL to start the crawl, if sitemap is provided then it will be used instead and download all pages in the sitemap */
  url: string;
  /** Pattern to match against for links on a page to subsequently crawl */
  match: string;
  /** Selector to grab the inner text from */
  selector: string;
  /** Don't crawl more than this many pages */
  maxPagesToCrawl: number;
  /** File name for the finished data */
  outputFileName: string;
  /** Optional resources to exclude
   *
   * @example
   * ['png','jpg','jpeg','gif','svg','css','js','ico','woff','woff2','ttf','eot','otf','mp4','mp3','webm','ogg','wav','flac','aac','zip','tar','gz','rar','7z','exe','dmg','apk','csv','xls','xlsx','doc','docx','pdf','epub','iso','dmg','bin','ppt','pptx','odt','avi','mkv','xml','json','yml','yaml','rss','atom','swf','txt','dart','webp','bmp','tif','psd','ai','indd','eps','ps','zipx','srt','wasm','m4v','m4a','webp','weba','m4b','opus','ogv','ogm','oga','spx','ogx','flv','3gp','3g2','jxr','wdp','jng','hief','avif','apng','avifs','heif','heic','cur','ico','ani','jp2','jpm','jpx','mj2','wmv','wma','aac','tif','tiff','mpg','mpeg','mov','avi','wmv','flv','swf','mkv','m4v','m4p','m4b','m4r','m4a','mp3','wav','wma','ogg','oga','webm','3gp','3g2','flac','spx','amr','mid','midi','mka','dts','ac3','eac3','weba','m3u','m3u8','ts','wpl','pls','vob','ifo','bup','svcd','drc','dsm','dsv','dsa','dss','vivo','ivf','dvd','fli','flc','flic','flic','mng','asf','m2v','asx','ram','ra','rm','rpm','roq','smi','smil','wmf','wmz','wmd','wvx','wmx','movie','wri','ins','isp','acsm','djvu','fb2','xps','oxps','ps','eps','ai','prn','svg','dwg','dxf','ttf','fnt','fon','otf','cab']
   */
  resourceExclusions?: string[];
  /** Optional maximum file size in megabytes to include in the output file */
  maxFileSize?: number;
  /** Optional maximum number tokens to include in the output file */
  maxTokens?: number;
};
```

#### 크롤러 실행

```sh
npm start
```

### 대체 방법

#### [Docker 컨테이너에서 실행하기](./containerapp/README.md)

컨테이너 실행을 통해 `output.json`을 얻으려면 `containerapp` 디렉토리로 이동하여 위와 같이 `config.ts`를 수정하세요. `output.json` 파일은 `data` 폴더에 생성됩니다. 참고: `containerapp` 디렉토리에 있는 `config.ts` 파일의 `outputFileName` 속성은 컨테이너에서 작동하도록 구성되어 있습니다.

#### API로 실행하기

앱을 API 서버로 실행하려면 `npm install`을 실행하여 의존성을 설치해야 합니다. 서버는 Express JS로 작성되었습니다.

서버 실행 방법:

`npm run start:server`를 실행하여 서버를 시작합니다. 서버는 기본적으로 3000번 포트에서 실행됩니다.

설정 JSON이 포함된 POST 요청 본문과 함께 `/crawl` 엔드포인트를 사용하여 크롤러를 실행할 수 있습니다. API 문서는 Swagger를 사용하여 `/api-docs` 엔드포인트에서 제공됩니다.

환경을 수정하려면 `.env.example`을 `.env`로 복사하고 포트 등의 값을 설정하여 서버 변수를 재정의할 수 있습니다.

### OpenAI에 데이터 업로드하기

크롤링을 실행하면 이 프로젝트의 루트에 `output.json`이라는 파일이 생성됩니다. 이를 [OpenAI에 업로드](https://platform.openai.com/docs/assistants/overview)하여 커스텀 어시스턴트 또는 커스텀 GPT를 만드세요.

#### 커스텀 GPT 만들기

생성된 지식에 UI로 액세스하여 다른 사람과 쉽게 공유하려면 이 옵션을 사용하세요

> 참고: 현재 커스텀 GPT를 만들고 사용하려면 유료 ChatGPT 플랜이 필요할 수 있습니다

1. [https://chat.openai.com/](https://chat.openai.com/)으로 이동합니다
2. 왼쪽 하단 모서리에서 내 이름을 클릭합니다
3. 메뉴에서 "My GPTs"를 선택합니다
4. "Create a GPT"를 선택합니다
5. "Configure"를 선택합니다
6. "Knowledge" 아래에서 "Upload a file"을 선택하고 생성된 파일을 업로드합니다
7. 파일이 너무 크다는 오류가 발생하면 `config.ts` 파일의 `maxFileSize` 옵션을 사용하여 여러 파일로 분할해 개별적으로 업로드하거나, `config.ts` 파일의 `maxTokens` 옵션으로 토큰화를 사용하여 파일 크기를 줄여볼 수 있습니다

![커스텀 GPT 업로드 방법 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### 커스텀 어시스턴트 만들기

제품에 통합할 수 있는 생성된 지식에 API로 액세스하려면 이 옵션을 사용하세요.

1. [https://platform.openai.com/assistants](https://platform.openai.com/assistants)로 이동합니다
2. "+ Create"를 클릭합니다
3. "upload"를 선택하고 생성된 파일을 업로드합니다

![어시스턴트에 업로드하는 방법 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## 기여하기

이 프로젝트를 더 좋게 만드는 방법을 알고 계신가요? PR을 보내주세요!

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Builder.io가 사랑을 담아 제작" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
