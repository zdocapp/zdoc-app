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

1 つまたは複数の URL からサイトをクロールしてナレッジファイルを生成し、独自のカスタム GPT を作成します

![クロールの実行を示す GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [例](#example)
- [はじめに](#get-started)
  - [ローカルで実行する](#running-locally)
    - [リポジトリをクローンする](#clone-the-repository)
    - [依存関係をインストールする](#install-dependencies)
    - [クローラーを設定する](#configure-the-crawler)
    - [クローラーを実行する](#run-your-crawler)
  - [代替方法](#alternative-methods)
    - [Docker コンテナで実行する](#running-in-a-container-with-docker)
    - [API として実行する](#running-as-an-api)
  - [OpenAI にデータをアップロードする](#upload-your-data-to-openai)
    - [カスタム GPT を作成する](#create-a-custom-gpt)
    - [カスタムアシスタントを作成する](#create-a-custom-assistant)
- [コントリビューション](#contributing)

## 例

Builder ドキュメントの URL を指定するだけで、[Builder.io](https://www.builder.io) の使用方法や統合方法に関する質問に答えるために私が素早く作成した[カスタム GPT はこちら](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant)です。

このプロジェクトでドキュメントをクロールし、カスタム GPT のベースとしてアップロードしたファイルを生成しました。

サイトに Builder.io を統合する方法について質問して、[ぜひご自身で試してみてください](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant)。

> この機能にアクセスするには、有料の ChatGPT プランが必要になる場合があります

## はじめに

### ローカルで実行する

#### リポジトリをクローンする

Node.js >= 16 がインストールされていることを確認してください。

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### 依存関係をインストールする

```sh
npm i
```

#### クローラーを設定する

[config.ts](config.ts) を開き、必要に応じて `url` と `selector` プロパティを編集します。

例えば、Builder.io のドキュメントをクロールしてカスタム GPT を作成する場合は次のように設定します：

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

利用可能なすべてのオプションについては [config.ts](src/config.ts) を参照してください。一般的な設定オプションの例は以下の通りです：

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

#### クローラーを実行する

```sh
npm start
```

### 代替方法

#### [Docker コンテナで実行する](./containerapp/README.md)

コンテナ環境で `output.json` を取得するには、`containerapp` ディレクトリに移動し、上記のように `config.ts` を変更します。`output.json` ファイルは `data` フォルダ内に生成されます。注意：`containerapp` ディレクトリ内の `config.ts` にある `outputFileName` プロパティは、コンテナで動作するように設定されています。

#### API として実行する

アプリを API サーバーとして実行するには、`npm install` を実行して依存関係をインストールする必要があります。サーバーは Express JS で書かれています。

サーバーを起動するには：

`npm run start:server` を実行してサーバーを起動します。サーバーはデフォルトでポート 3000 で動作します。

設定 JSON を POST リクエストボディとして `/crawl` エンドポイントに送信することでクローラーを実行できます。API ドキュメントは Swagger を使用して `/api-docs` エンドポイントで提供されています。

環境を変更するには、`.env.example` を `.env` にコピーし、ポートなどの値を設定してサーバーの変数を上書きできます。

### OpenAI にデータをアップロードする

クロールを実行すると、このプロジェクトのルートに `output.json` というファイルが生成されます。これを [OpenAI にアップロード](https://platform.openai.com/docs/assistants/overview)して、カスタムアシスタントやカスタム GPT を作成します。

#### カスタム GPT を作成する

生成したナレッジに UI からアクセスし、他の人と簡単に共有したい場合はこのオプションを使用します

> 注意：現在、カスタム GPT を作成・使用するには有料の ChatGPT プランが必要な場合があります

1. [https://chat.openai.com/](https://chat.openai.com/) にアクセスします
2. 左下隅の自分の名前をクリックします
3. メニューから「My GPTs」を選択します
4. 「Create a GPT」を選択します
5. 「Configure」を選択します
6. 「Knowledge」の下にある「Upload a file」を選択し、生成したファイルをアップロードします
7. ファイルが大きすぎるというエラーが表示された場合は、`config.ts` ファイルの `maxFileSize` オプションを使用して複数のファイルに分割して個別にアップロードするか、`config.ts` ファイルの `maxTokens` オプションでトークン化を使用してファイルサイズを縮小してみてください

![カスタム GPT をアップロードする方法の GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### カスタムアシスタントを作成する

製品に統合できる生成済みナレッジへ API 経由でアクセスする場合は、このオプションを使用します。

1. [https://platform.openai.com/assistants](https://platform.openai.com/assistants) にアクセスします
2. 「+ Create」をクリックします
3. 「upload」を選択し、生成したファイルをアップロードします

![アシスタントにアップロードする方法の GIF](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## コントリビューション

このプロジェクトをより良くする方法をご存知ですか？ぜひ PR を送ってください！

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Builder.io が心を込めて制作" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
