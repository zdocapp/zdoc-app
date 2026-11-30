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

Rastrea un sitio web para generar archivos de conocimiento y crear tu propio GPT personalizado a partir de una o varias URL

![GIF que muestra la ejecución del rastreo](https://github.com/BuilderIO/gpt-crawler/assets/844291/feb8763a-152b-4708-9c92-013b5c70d2f2)

- [Ejemplo](#example)
- [Primeros pasos](#get-started)
  - [Ejecución local](#running-locally)
    - [Clonar el repositorio](#clone-the-repository)
    - [Instalar dependencias](#install-dependencies)
    - [Configurar el rastreador](#configure-the-crawler)
    - [Ejecutar el rastreador](#run-your-crawler)
  - [Métodos alternativos](#alternative-methods)
    - [Ejecución en un contenedor con Docker](#running-in-a-container-with-docker)
    - [Ejecución como API](#running-as-an-api)
  - [Sube tus datos a OpenAI](#upload-your-data-to-openai)
    - [Crear un GPT personalizado](#create-a-custom-gpt)
    - [Crear un asistente personalizado](#create-a-custom-assistant)
- [Contribuir](#contributing)

## Ejemplo

[Aquí tienes un GPT personalizado](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) que creé rápidamente para ayudar a responder preguntas sobre cómo usar e integrar [Builder.io](https://www.builder.io) simplemente proporcionando la URL de la documentación de Builder.

Este proyecto rastreó la documentación y generó el archivo que subí como base para el GPT personalizado.

[Pruébalo tú mismo](https://chat.openai.com/g/g-kywiqipmR-builder-io-assistant) haciendo preguntas sobre cómo integrar Builder.io en un sitio web.

> Ten en cuenta que es posible que necesites un plan de pago de ChatGPT para acceder a esta función

## Primeros pasos

### Ejecución local

#### Clonar el repositorio

Asegúrate de tener Node.js >= 16 instalado.

```sh
git clone https://github.com/builderio/gpt-crawler
```

#### Instalar dependencias

```sh
npm i
```

#### Configurar el rastreador

Abre [config.ts](config.ts) y edita las propiedades `url` y `selector` según tus necesidades.

Por ejemplo, para rastrear la documentación de Builder.io y crear nuestro GPT personalizado, puedes usar:

```ts
export const defaultConfig: Config = {
  url: "https://www.builder.io/c/docs/developers",
  match: "https://www.builder.io/c/docs/**",
  selector: `.docs-builder-container`,
  maxPagesToCrawl: 50,
  outputFileName: "output.json",
};
```

Consulta [config.ts](src/config.ts) para ver todas las opciones disponibles. Aquí tienes un ejemplo de las opciones de configuración habituales:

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

#### Ejecutar el rastreador

```sh
npm start
```

### Métodos alternativos

#### [Ejecución en un contenedor con Docker](./containerapp/README.md)

Para obtener el archivo `output.json` mediante una ejecución en contenedor, ve al directorio `containerapp` y modifica `config.ts` como se muestra arriba. El archivo `output.json` debería generarse en la carpeta `data`. Nota: la propiedad `outputFileName` en el archivo `config.ts` del directorio `containerapp` está configurada para funcionar con el contenedor.

#### Ejecución como API

Para ejecutar la aplicación como un servidor API, necesitarás ejecutar `npm install` para instalar las dependencias. El servidor está escrito en Express JS.

Para iniciar el servidor:

`npm run start:server` para iniciar el servidor. El servidor se ejecuta de forma predeterminada en el puerto 3000.

Puedes usar el endpoint `/crawl` con una petición POST cuyo cuerpo sea el JSON de configuración para ejecutar el rastreador. La documentación de la API se sirve en el endpoint `/api-docs` mediante Swagger.

Para modificar el entorno, puedes copiar `.env.example` a `.env` y establecer tus valores como el puerto, etc., para sobrescribir las variables del servidor.

### Sube tus datos a OpenAI

El rastreo generará un archivo llamado `output.json` en la raíz de este proyecto. Súbelo [a OpenAI](https://platform.openai.com/docs/assistants/overview) para crear tu asistente personalizado o GPT personalizado.

#### Crear un GPT personalizado

Usa esta opción para acceder mediante interfaz gráfica a tu conocimiento generado y compartirlo fácilmente con otros

> Nota: es posible que necesites un plan de pago de ChatGPT para crear y usar GPT personalizados en este momento

1. Ve a [https://chat.openai.com/](https://chat.openai.com/)
2. Haz clic en tu nombre en la esquina inferior izquierda
3. Elige "My GPTs" en el menú
4. Elige "Create a GPT"
5. Elige "Configure"
6. En "Knowledge", elige "Upload a file" y sube el archivo que generaste
7. Si obtienes un error indicando que el archivo es demasiado grande, puedes intentar dividirlo en varios archivos y subirlos por separado usando la opción `maxFileSize` en el archivo `config.ts` o también usar tokenización para reducir el tamaño del archivo con la opción `maxTokens` en el archivo `config.ts`

![GIF de cómo subir un GPT personalizado](https://github.com/BuilderIO/gpt-crawler/assets/844291/22f27fb5-6ca5-4748-9edd-6bcf00b408cf)

#### Crear un asistente personalizado

Usa esta opción para acceder mediante API a tu conocimiento generado e integrarlo en tu producto.

1. Ve a [https://platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Haz clic en "+ Create"
3. Elige "upload" y sube el archivo que generaste

![GIF de cómo subirlo a un asistente](https://github.com/BuilderIO/gpt-crawler/assets/844291/06e6ad36-e2ba-4c6e-8d5a-bf329140de49)

## Contribuir

¿Sabes cómo mejorar este proyecto? ¡Envía un PR!

<br>
<br>

<p align="center">
   <a href="https://www.builder.io/m/developers">
      <picture>
         <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/844291/230786554-eb225eeb-2f6b-4286-b8c2-535b1131744a.png">
         <img width="250" alt="Hecho con amor por Builder.io" src="https://user-images.githubusercontent.com/844291/230786555-a58479e4-75f3-4222-a6eb-74c5af953eac.png">
       </picture>
   </a>
</p>
