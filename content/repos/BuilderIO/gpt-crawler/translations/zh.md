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

抓取网站以生成知识文件，从而基于一个或多个 URL 创建你自己的自定义 GPT

![展示抓取运行过程的 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [示例](#example)
- [快速开始](#get-started)
  - [本地运行](#running-locally)
    - [克隆仓库](#clone-the-repository)
    - [安装依赖](#install-dependencies)
    - [配置爬虫](#configure-the-crawler)
    - [运行爬虫](#run-your-crawler)
  - [替代方法](#alternative-methods)
    - [使用 Docker 在容器中运行](#running-in-a-container-with-docker)
    - [作为 API 运行](#running-as-an-api)
  - [将你的数据上传至 OpenAI](#upload-your-data-to-openai)
    - [创建自定义 GPT](#create-a-custom-gpt)
    - [创建自定义 Assistant](#create-a-custom-assistant)
- [参与贡献](#contributing)

## 示例

[这是一个自定义 GPT](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant)，我只需提供 Builder 文档的 URL 便快速创建了它，用于帮助回答有关如何使用和集成 [Builder.io](https://www.builder.io) 的问题。

本项目抓取了文档并生成了文件，我将其上传作为该自定义 GPT 的知识库基础。

[亲自体验一下](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant)，向它提问如何将 Builder.io 集成到网站中。

> 请注意，你可能需要付费的 ChatGPT 套餐才能使用此功能

## 快速开始

### 本地运行

#### 克隆仓库

请确保已安装 Node.js >= 16。

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### 安装依赖

```sh
npm i
```

#### 配置爬虫

打开 [config.ts](config.ts)，根据你的需求编辑 `url` 和 `selector` 属性。

例如，要抓取 Builder.io 文档以制作我们的自定义 GPT，可以使用如下配置：

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

查看 [config.ts](src/config.ts) 以了解所有可用选项。以下是常用配置选项的示例：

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

#### 运行爬虫

```sh
npm start
```

### 替代方法

#### [使用 Docker 在容器中运行](./containerapp/README.md)

如需通过容器化运行获取 `output.json`，请进入 `containerapp` 目录并按上述方式修改 `config.ts`。`output.json` 文件将生成在 `data` 文件夹中。注意：`containerapp` 目录中 `config.ts` 文件的 `outputFileName` 属性已配置为适配容器环境。

#### 作为 API 运行

如需将应用作为 API 服务器运行，你需要运行 `npm install` 安装依赖。该服务器基于 Express JS 编写。

启动服务器：

运行 `npm run start:server` 启动服务器。服务器默认监听 3000 端口。

你可以使用 `/crawl` 端点，通过 POST 请求体传入配置 JSON 来运行爬虫。API 文档通过 Swagger 在 `/api-docs` 端点提供。

如需修改环境变量，可将 `.env.example` 复制为 `.env`，并在其中设置端口等值以覆盖服务器变量。

### 将你的数据上传至 OpenAI

抓取完成后，项目根目录下会生成一个名为 `output.json` 的文件。将其[上传至 OpenAI](https://platform.openai.com/docs/assistants/overview)，即可创建你的自定义 Assistant 或自定义 GPT。

#### 创建自定义 GPT

如果你希望通过 UI 访问生成的知识库并轻松与他人分享，请使用此选项

> 注意：目前创建和使用自定义 GPT 可能需要付费的 ChatGPT 套餐

1. 前往 [https://chat.openai.com/](https://chat.openai.com/)
2. 点击左下角你的名字
3. 在菜单中选择 "My GPTs"
4. 选择 "Create a GPT"
5. 选择 "Configure"
6. 在 "Knowledge" 下选择 "Upload a file" 并上传你生成的文件
7. 如果遇到文件过大的错误提示，可以尝试使用 `config.ts` 文件中的 `maxFileSize` 选项将其拆分为多个文件分别上传，或者使用 `config.ts` 文件中的 `maxTokens` 选项通过分词（tokenization）来减小文件体积

![展示如何上传自定义 GPT 的 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### 创建自定义 Assistant

如果你希望通过 API 访问生成的知识库并将其集成到你的产品中，请使用此选项。

1. 前往 [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. 点击 "+ Create"
3. 选择 "upload" 并上传你生成的文件

![展示如何上传至 Assistant 的 GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## 参与贡献

知道如何让这个项目变得更好吗？欢迎提交 PR！

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="由 Builder.io 用爱打造" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
