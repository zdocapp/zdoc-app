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

Crawlen Sie eine Website, um Wissensdateien zur Erstellung Ihres eigenen benutzerdefinierten GPT aus einer oder mehreren URLs zu generieren

![GIF, das den Crawl-Lauf zeigt](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [Beispiel](#example)
- [Erste Schritte](#get-started)
  - [Lokal ausführen](#running-locally)
    - [Repository klonen](#clone-the-repository)
    - [Abhängigkeiten installieren](#install-dependencies)
    - [Crawler konfigurieren](#configure-the-crawler)
    - [Crawler ausführen](#run-your-crawler)
  - [Alternative Methoden](#alternative-methods)
    - [Ausführung in einem Container mit Docker](#running-in-a-container-with-docker)
    - [Ausführung als API](#running-as-an-api)
  - [Daten zu OpenAI hochladen](#upload-your-data-to-openai)
    - [Benutzerdefiniertes GPT erstellen](#create-a-custom-gpt)
    - [Benutzerdefinierten Assistenten erstellen](#create-a-custom-assistant)
- [Mitwirken](#contributing)

## Beispiel

[Hier ist ein benutzerdefiniertes GPT](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant), das ich schnell erstellt habe, um Fragen zur Verwendung und Integration von [Builder.io](https://www.builder.io) zu beantworten, indem einfach die URL zur Builder-Dokumentation angegeben wird.

Dieses Projekt hat die Dokumentation gecrawlt und die Datei generiert, die ich als Grundlage für das benutzerdefinierte GPT hochgeladen habe.

[Probieren Sie es selbst aus](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant), indem Sie Fragen zur Integration von Builder.io in eine Website stellen.

> Beachten Sie, dass Sie möglicherweise einen kostenpflichtigen ChatGPT-Tarif benötigen, um auf diese Funktion zuzugreifen

## Erste Schritte

### Lokal ausführen

#### Repository klonen

Stellen Sie sicher, dass Node.js >= 16 installiert ist.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### Abhängigkeiten installieren

```sh
npm i
```

#### Crawler konfigurieren

Öffnen Sie [config.ts](config.ts) und bearbeiten Sie die Eigenschaften `url` und `selector` entsprechend Ihren Anforderungen.

Um beispielsweise die Builder.io-Dokumentation zu crawlen und unser benutzerdefiniertes GPT zu erstellen, können Sie Folgendes verwenden:

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

Alle verfügbaren Optionen finden Sie unter [config.ts](src/config.ts). Hier ist ein Beispiel der gängigen Konfigurationsoptionen:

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

#### Crawler ausführen

```sh
npm start
```

### Alternative Methoden

#### [Ausführung in einem Container mit Docker](./containerapp/README.md)

Um die Datei `output.json` über eine containerisierte Ausführung zu erhalten, wechseln Sie in das Verzeichnis `containerapp` und passen Sie die Datei `config.ts` wie oben beschrieben an. Die Datei `output.json` sollte im Verzeichnis `data` generiert werden. Hinweis: Die Eigenschaft `outputFileName` in der Datei `config.ts` im Verzeichnis `containerapp` ist bereits für die Verwendung mit dem Container konfiguriert.

#### Ausführung als API

Um die App als API-Server auszuführen, müssen Sie `npm install` ausführen, um die Abhängigkeiten zu installieren. Der Server ist in Express JS geschrieben.

So starten Sie den Server:

`npm run start:server` zum Starten des Servers. Der Server läuft standardmäßig auf Port 3000.

Sie können den Endpunkt `/crawl` mit einem POST-Request-Body im Config-JSON-Format verwenden, um den Crawler auszuführen. Die API-Dokumentation wird über Swagger unter dem Endpunkt `/api-docs` bereitgestellt.

Um die Umgebung anzupassen, können Sie `.env.example` nach `.env` kopieren und Ihre Werte wie Port usw. festlegen, um die Variablen für den Server zu überschreiben.

### Daten zu OpenAI hochladen

Der Crawl generiert eine Datei namens `output.json` im Stammverzeichnis dieses Projekts. Laden Sie diese [bei OpenAI hoch](https://platform.openai.com/docs/assistants/overview), um Ihren benutzerdefinierten Assistenten oder Ihr benutzerdefiniertes GPT zu erstellen.

#### Benutzerdefiniertes GPT erstellen

Verwenden Sie diese Option für den UI-Zugriff auf Ihr generiertes Wissen, das Sie einfach mit anderen teilen können

> Hinweis: Derzeit benötigen Sie möglicherweise einen kostenpflichtigen ChatGPT-Tarif, um benutzerdefinierte GPTs zu erstellen und zu verwenden

1. Gehen Sie zu [https://chat.openai.com/](https://chat.openai.com/)
2. Klicken Sie unten links auf Ihren Namen
3. Wählen Sie im Menü „My GPTs“
4. Wählen Sie „Create a GPT“
5. Wählen Sie „Configure“
6. Wählen Sie unter „Knowledge“ die Option „Upload a file“ und laden Sie die generierte Datei hoch
7. Wenn eine Fehlermeldung erscheint, dass die Datei zu groß ist, können Sie versuchen, sie in mehrere Dateien aufzuteilen und diese separat mithilfe der Option `maxFileSize` in der Datei `config.ts` hochzuladen, oder die Dateigröße durch Tokenisierung mit der Option `maxTokens` in der Datei `config.ts` reduzieren

![GIF zur Vorgehensweise beim Hochladen eines benutzerdefinierten GPT](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### Benutzerdefinierten Assistenten erstellen

Verwenden Sie diese Option für den API-Zugriff auf Ihr generiertes Wissen, das Sie in Ihr Produkt integrieren können.

1. Gehen Sie zu [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Klicken Sie auf „+ Create“
3. Wählen Sie „upload“ und laden Sie die generierte Datei hoch

![GIF zur Vorgehensweise beim Hochladen zu einem Assistenten](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## Mitwirken

Sie wissen, wie man dieses Projekt noch besser machen kann? Senden Sie einen PR!

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Mit Liebe erstellt von Builder.io" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
