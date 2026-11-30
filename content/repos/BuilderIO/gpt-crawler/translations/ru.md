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

Выполните обход сайта для генерации файлов знаний, чтобы создать собственный пользовательский GPT из одного или нескольких URL

![GIF с демонстрацией работы краулера](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [Пример](#example)
- [Начало работы](#get-started)
  - [Локальный запуск](#running-locally)
    - [Клонирование репозитория](#clone-the-repository)
    - [Установка зависимостей](#install-dependencies)
    - [Настройка краулера](#configure-the-crawler)
    - [Запуск краулера](#run-your-crawler)
  - [Альтернативные способы](#alternative-methods)
    - [Запуск в контейнере с Docker](#running-in-a-container-with-docker)
    - [Запуск в виде API](#running-as-an-api)
  - [Загрузка данных в OpenAI](#upload-your-data-to-openai)
    - [Создание пользовательского GPT](#create-a-custom-gpt)
    - [Создание пользовательского ассистента](#create-a-custom-assistant)
- [Участие в разработке](#contributing)

## Пример

[Вот пользовательский GPT](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant), который я быстро создал для ответов на вопросы об использовании и интеграции [Builder.io](https://www.builder.io), просто указав URL документации Builder.

Этот проект выполнил обход документации и сгенерировал файл, который я загрузил в качестве основы для пользовательского GPT.

[Попробуйте сами](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant), задав вопросы о том, как интегрировать Builder.io на сайт.

> Обратите внимание, что для доступа к этой функции может потребоваться платная подписка ChatGPT

## Начало работы

### Локальный запуск

#### Клонирование репозитория

Убедитесь, что у вас установлена версия Node.js >= 16.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### Установка зависимостей

```sh
npm i
```

#### Настройка краулера

Откройте [config.ts](config.ts) и отредактируйте свойства `url` и `selector` в соответствии с вашими задачами.

Например, для обхода документации Builder.io и создания пользовательского GPT можно использовать следующую конфигурацию:

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

Все доступные параметры смотрите в [config.ts](src/config.ts). Вот пример основных параметров конфигурации:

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

#### Запуск краулера

```sh
npm start
```

### Альтернативные способы

#### [Запуск в контейнере с Docker](./containerapp/README.md)

Чтобы получить `output.json` при запуске в контейнере, перейдите в каталог `containerapp` и измените `config.ts`, как показано выше. Файл `output.json` будет сгенерирован в папке `data`. Примечание: свойство `outputFileName` в файле `config.ts` в каталоге `containerapp` уже настроено для работы с контейнером.

#### Запуск в виде API

Чтобы запустить приложение как API-сервер, необходимо выполнить `npm install` для установки зависимостей. Сервер написан на Express JS.

Для запуска сервера:

`npm run start:server` запускает сервер. По умолчанию сервер работает на порту 3000.

Вы можете использовать эндпоинт `/crawl` с POST-запросом, передав JSON конфигурации в теле запроса для запуска краулера. Документация API доступна по эндпоинту `/api-docs` через Swagger.

Для изменения переменных окружения вы можете скопировать `.env.example` в `.env` и задать свои значения, например порт и т.д., чтобы переопределить настройки сервера.

### Загрузка данных в OpenAI

В результате обхода в корневом каталоге проекта будет создан файл `output.json`. Загрузите его [в OpenAI](https://platform.openai.com/docs/assistants/overview), чтобы создать собственного ассистента или пользовательский GPT.

#### Создание пользовательского GPT

Используйте этот вариант для доступа через пользовательский интерфейс к сгенерированным знаниям, которыми легко делиться с другими

> Примечание: в настоящее время для создания и использования пользовательских GPT может потребоваться платная подписка ChatGPT

1. Перейдите на [https://chat.openai.com/](https://chat.openai.com/)
2. Нажмите на своё имя в левом нижнем углу
3. Выберите «My GPTs» в меню
4. Выберите «Create a GPT»
5. Выберите «Configure»
6. В разделе «Knowledge» выберите «Upload a file» и загрузите сгенерированный файл
7. Если возникнет ошибка о слишком большом размере файла, попробуйте разбить его на несколько файлов и загрузить их по отдельности с помощью параметра `maxFileSize` в файле `config.ts`, либо используйте токенизацию для уменьшения размера файла с помощью параметра `maxTokens` в файле `config.ts`

![GIF с инструкцией по загрузке пользовательского GPT](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### Создание пользовательского ассистента

Используйте этот вариант для доступа через API к сгенерированным знаниям, которые можно интегрировать в ваш продукт.

1. Перейдите на [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Нажмите «+ Create»
3. Выберите «upload» и загрузите сгенерированный файл

![GIF с инструкцией по загрузке в ассистента](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## Участие в разработке

Знаете, как сделать этот проект ещё лучше? Отправьте PR!

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Сделано с любовью в Builder.io" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
