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

Rastreie um site para gerar arquivos de conhecimento e criar seu próprio GPT personalizado a partir de uma ou várias URLs

![GIF mostrando a execução do rastreamento](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [Exemplo](#example)
- [Primeiros passos](#get-started)
  - [Executando localmente](#running-locally)
    - [Clonar o repositório](#clone-the-repository)
    - [Instalar dependências](#install-dependencies)
    - [Configurar o rastreador](#configure-the-crawler)
    - [Executar o rastreador](#run-your-crawler)
  - [Métodos alternativos](#alternative-methods)
    - [Executando em um contêiner com Docker](#running-in-a-container-with-docker)
    - [Executando como uma API](#running-as-an-api)
  - [Enviar seus dados para a OpenAI](#upload-your-data-to-openai)
    - [Criar um GPT personalizado](#create-a-custom-gpt)
    - [Criar um assistente personalizado](#create-a-custom-assistant)
- [Contribuindo](#contributing)

## Exemplo

[Aqui está um GPT personalizado](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) que criei rapidamente para ajudar a responder perguntas sobre como usar e integrar o [Builder.io](https://www.builder.io), simplesmente fornecendo a URL da documentação do Builder.

Este projeto rastreou a documentação e gerou o arquivo que enviei como base para o GPT personalizado.

[Experimente você mesmo](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) fazendo perguntas sobre como integrar o Builder.io em um site.

> Observe que você pode precisar de um plano pago do ChatGPT para acessar este recurso

## Primeiros passos

### Executando localmente

#### Clonar o repositório

Certifique-se de ter o Node.js >= 16 instalado.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### Instalar dependências

```sh
npm i
```

#### Configurar o rastreador

Abra [config.ts](config.ts) e edite as propriedades `url` e `selector` para atender às suas necessidades.

Por exemplo, para rastrear a documentação do Builder.io e criar nosso GPT personalizado, você pode usar:

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

Veja [config.ts](src/config.ts) para todas as opções disponíveis. Aqui está um exemplo das opções de configuração comuns:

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

#### Executar o rastreador

```sh
npm start
```

### Métodos alternativos

#### [Executando em um contêiner com Docker](./containerapp/README.md)

Para obter o `output.json` com uma execução em contêiner, vá para o diretório `containerapp` e modifique o `config.ts` conforme mostrado acima. O arquivo `output.json` deve ser gerado na pasta `data`. Nota: a propriedade `outputFileName` no arquivo `config.ts` no diretório `containerapp` está configurada para funcionar com o contêiner.

#### Executando como uma API

Para executar o aplicativo como um servidor de API, você precisará executar `npm install` para instalar as dependências. O servidor é escrito em Express JS.

Para executar o servidor:

`npm run start:server` para iniciar o servidor. O servidor é executado por padrão na porta 3000.

Você pode usar o endpoint `/crawl` com o corpo da requisição POST contendo o JSON de configuração para executar o rastreador. A documentação da API é servida no endpoint `/api-docs` usando Swagger.

Para modificar o ambiente, você pode copiar `.env.example` para `.env` e definir seus valores como porta, etc., para sobrescrever as variáveis do servidor.

### Enviar seus dados para a OpenAI

O rastreamento gerará um arquivo chamado `output.json` na raiz deste projeto. Envie-o [para a OpenAI](https://platform.openai.com/docs/assistants/overview) para criar seu assistente personalizado ou GPT personalizado.

#### Criar um GPT personalizado

Use esta opção para acesso pela interface ao seu conhecimento gerado, que você pode compartilhar facilmente com outras pessoas

> Nota: você pode precisar de um plano pago do ChatGPT para criar e usar GPTs personalizados no momento

1. Acesse [https://chat.openai.com/](https://chat.openai.com/)
2. Clique no seu nome no canto inferior esquerdo
3. Escolha "My GPTs" no menu
4. Escolha "Create a GPT"
5. Escolha "Configure"
6. Em "Knowledge", escolha "Upload a file" e envie o arquivo que você gerou
7. Se você receber um erro informando que o arquivo é muito grande, tente dividi-lo em vários arquivos e enviá-los separadamente usando a opção `maxFileSize` no arquivo `config.ts` ou também usar tokenização para reduzir o tamanho do arquivo com a opção `maxTokens` no arquivo `config.ts`

![GIF de como enviar um GPT personalizado](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### Criar um assistente personalizado

Use esta opção para acesso via API ao seu conhecimento gerado, que você pode integrar ao seu produto.

1. Acesse [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Clique em "+ Create"
3. Escolha "upload" e envie o arquivo que você gerou

![GIF de como enviar para um assistente](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## Contribuindo

Sabe como tornar este projeto melhor? Envie um PR!

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Feito com amor por Builder.io" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
