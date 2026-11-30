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

Explorez un site pour générer des fichiers de connaissances afin de créer votre propre GPT personnalisé à partir d'une ou plusieurs URL

![GIF montrant l'exécution de l'exploration](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [Exemple](#example)
- [Démarrage](#get-started)
  - [Exécution en local](#running-locally)
    - [Cloner le dépôt](#clone-the-repository)
    - [Installer les dépendances](#install-dependencies)
    - [Configurer le crawler](#configure-the-crawler)
    - [Lancer votre crawler](#run-your-crawler)
  - [Méthodes alternatives](#alternative-methods)
    - [Exécution dans un conteneur avec Docker](#running-in-a-container-with-docker)
    - [Exécution en tant qu'API](#running-as-an-api)
  - [Téléverser vos données vers OpenAI](#upload-your-data-to-openai)
    - [Créer un GPT personnalisé](#create-a-custom-gpt)
    - [Créer un assistant personnalisé](#create-a-custom-assistant)
- [Contribuer](#contributing)

## Exemple

[Voici un GPT personnalisé](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) que j'ai rapidement créé pour aider à répondre aux questions sur l'utilisation et l'intégration de [Builder.io](https://www.builder.io) en fournissant simplement l'URL de la documentation Builder.

Ce projet a exploré la documentation et généré le fichier que j'ai téléversé comme base pour le GPT personnalisé.

[Essayez-le vous-même](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) en posant des questions sur la façon d'intégrer Builder.io dans un site.

> Notez que vous aurez peut-être besoin d'un abonnement ChatGPT payant pour accéder à cette fonctionnalité

## Démarrage

### Exécution en local

#### Cloner le dépôt

Assurez-vous d'avoir Node.js >= 16 installé.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### Installer les dépendances

```sh
npm i
```

#### Configurer le crawler

Ouvrez [config.ts](config.ts) et modifiez les propriétés `url` et `selector` selon vos besoins.

Par exemple, pour explorer la documentation de Builder.io afin de créer notre GPT personnalisé, vous pouvez utiliser :

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

Consultez [config.ts](src/config.ts) pour toutes les options disponibles. Voici un aperçu des options de configuration courantes :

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

#### Lancer votre crawler

```sh
npm start
```

### Méthodes alternatives

#### [Exécution dans un conteneur avec Docker](./containerapp/README.md)

Pour obtenir le fichier `output.json` via une exécution conteneurisée, rendez-vous dans le répertoire `containerapp` et modifiez `config.ts` comme indiqué ci-dessus. Le fichier `output.json` devrait être généré dans le dossier `data`. Remarque : la propriété `outputFileName` dans le fichier `config.ts` du répertoire `containerapp` est configurée pour fonctionner avec le conteneur.

#### Exécution en tant qu'API

Pour exécuter l'application en tant que serveur API, vous devrez exécuter `npm install` pour installer les dépendances. Le serveur est écrit en Express JS.

Pour lancer le serveur :

`npm run start:server` pour démarrer le serveur. Le serveur s'exécute par défaut sur le port 3000.

Vous pouvez utiliser le point de terminaison `/crawl` avec le corps de requête POST contenant le JSON de configuration pour lancer le crawler. La documentation de l'API est servie sur le point de terminaison `/api-docs` via Swagger.

Pour modifier l'environnement, vous pouvez copier `.env.example` vers `.env` et définir vos valeurs telles que le port, etc. pour remplacer les variables du serveur.

### Téléverser vos données vers OpenAI

L'exploration générera un fichier nommé `output.json` à la racine de ce projet. Téléversez-le [vers OpenAI](https://platform.openai.com/docs/assistants/overview) pour créer votre assistant personnalisé ou votre GPT personnalisé.

#### Créer un GPT personnalisé

Utilisez cette option pour accéder via l'interface utilisateur aux connaissances générées, que vous pourrez facilement partager avec d'autres

> Remarque : vous aurez peut-être besoin d'un abonnement ChatGPT payant pour créer et utiliser des GPT personnalisés actuellement

1. Rendez-vous sur [https://chat.openai.com/](https://chat.openai.com/)
2. Cliquez sur votre nom en bas à gauche
3. Choisissez « My GPTs » dans le menu
4. Choisissez « Create a GPT »
5. Choisissez « Configure »
6. Sous « Knowledge », choisissez « Upload a file » et téléversez le fichier que vous avez généré
7. Si vous obtenez une erreur indiquant que le fichier est trop volumineux, vous pouvez essayer de le diviser en plusieurs fichiers et de les téléverser séparément à l'aide de l'option `maxFileSize` dans le fichier `config.ts`, ou utiliser la tokenisation pour réduire la taille du fichier avec l'option `maxTokens` dans le fichier `config.ts`

![GIF montrant comment téléverser un GPT personnalisé](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### Créer un assistant personnalisé

Utilisez cette option pour un accès API aux connaissances générées que vous pouvez intégrer dans votre produit.

1. Rendez-vous sur [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Cliquez sur « + Create »
3. Choisissez « upload » et téléversez le fichier que vous avez généré

![GIF montrant comment téléverser vers un assistant](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## Contribuer

Vous savez comment améliorer ce projet ? Envoyez une PR !

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Fait avec amour par Builder.io" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
