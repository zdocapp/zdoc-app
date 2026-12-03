<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **Acerca de este repositorio**
>
> Este repositorio es un **fork no oficial de la comunidad** de [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme), sin afiliación con el repositorio original ni con el autor original @caolib, y no ha recibido ningún tipo de autorización ni transferencia. Agradecemos al autor original la creación de este tema.
>
> Dado que el repositorio original ha dejado de actualizarse, este repositorio es mantenido de forma voluntaria para el día a día por el usuario [@xtr-hub](https://github.com/xtr-hub) (corrección de problemas, seguimiento de las actualizaciones de Typora, etc.) y publica versiones de manera independiente en este repositorio, únicamente como referencia y aprendizaje.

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

## 1. Vista general

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Desplegar para ver más capturas</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. Cómo usar

Elija uno de los dos métodos siguientes según su preferencia:

### 2.1 Descargar archivos (recomendado)

> 1. Descargue el [archivo comprimido del tema](https://github.com/xtr-hub/typora-onelight-theme/releases)
> 2. En Typora, seleccione Archivo → Preferencias → Apariencia → Abrir carpeta de temas
> 3. Descomprima el archivo descargado y pegue los **archivos CSS** y las **carpetas** en la carpeta de temas `themes` de Typora
> 4. Reinicie Typora y cambie el tema desde la barra de menús; ¡y listo!
>
> La ventaja de este método es que descarga menos archivos, conteniendo únicamente los archivos necesarios para el tema. La desventaja es que resulta más engorroso, ya que si desea actualizar posteriormente deberá descargarlo de nuevo para reemplazarlo.

### 2.2 Clonar

> [!CAUTION]
>
> 1. Al igual que en el paso anterior, localice la carpeta de temas `themes` de Typora y abra una terminal en esta carpeta.
>
> 2. **Para evitar clonar archivos irrelevantes de otras ramas, ¡asegúrese de utilizar la siguiente orden para clonar! De lo contrario, tardará mucho tiempo en descargarse** (el proyecto es un fork del repositorio oficial y el historial de commits incluye los registros de la rama gh-pages).
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> La ventaja de este método es que es más cómodo, ya que para futuras actualizaciones solo necesitará el comando `git pull` para obtener los últimos commits. La desventaja es que la clonación descargará todos los archivos del proyecto, incluidos algunos archivos md innecesarios, etc.

---

## 3. Acerca de la personalización

### 3.1 Estructura de carpetas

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

### 3.2 Configuración personalizada

Si desea añadir algunos estilos propios, no se recomienda modificar directamente el archivo `onelight.css`.

Puede crear un nuevo archivo `onelight.user.css` en el mismo directorio que `onelight.css` y colocar allí sus estilos; este tiene mayor prioridad y, para futuras actualizaciones, solo necesitará actualizar `onelight.css`, sin que se sobrescriban sus estilos.

⚠️ Para el tema oscuro, agregue el archivo `onelight-dark.user.css`.

Si `onelight.user.css` no surte efecto, es posible que deba agregar `!important` para aumentar la prioridad.

### 3.3 Referencia de estilos históricos

Las siguientes instrucciones y capturas de pantalla sobre cómo alternar estilos comentando sentencias de importación aplican a versiones antiguas del tema. La versión actual utiliza de manera unificada `onelight/style/theme.css`; se recomienda ajustar la apariencia a través de la [página de configuración del tema](#8主题设置页与静态部署).

> [!IMPORTANT]
>
> **¿Cómo alternar estilos?**
>
> Para el tema claro modifique `onelight.css`; para el tema oscuro modifique `onelight-dark.css`.
>
> En la parte superior del archivo encontrará sentencias de importación similares a las siguientes; puede **comentar** y **descomentar** selectivamente para cambiar y elegir el estilo correspondiente:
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
> Por ejemplo, si deseo cambiar el estilo de los bloques de citas y cuadros de advertencia al "estilo original", puedo modificarlo de la siguiente manera; siguiendo este principio, no se detallará la selección de los demás estilos:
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

#### 3.2.1 Encabezados

<div align="center">
  <table>
    <tr>
      <th>Predeterminado</th>
      <th>Colorido</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Listas

> [!WARNING]
>
> En ciertas situaciones, el estilo predeterminado puede presentar [desalineaciones](https://github.com/xtr-hub/typora-onelight-theme/issues) (problema conocido)

<div align="center">
  <table>
    <tr>
      <th>Predeterminado</th>
      <th>Normal</th>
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

#### 3.2.3 Cuadros de advertencia

<div align="center">
  <table>
    <tr>
      <th>Predeterminado</th>
      <th>Estilo original</th>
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

#### 3.2.4 Fondo

El fondo dinámico de cielo estrellado está dirigido al tema oscuro; agregue lo siguiente en la parte superior de `onelight-dark.user.css`:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>Predeterminado</th>
      <th>Cielo estrellado dinámico</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. Acerca de las fuentes

La fuente predeterminada está configurada en el archivo `font.css` y puede modificarla usted mismo. Si necesita importar archivos de fuentes, puede configurarlos en `font.css`.

---

## 5. Imágenes de fondo

En la versión actual, puede seleccionar directamente fondos y emojis personalizados en la [página de configuración del tema](#8主题设置页与静态部署). Las siguientes instrucciones para modificar manualmente `editor.css` aplican a versiones antiguas del tema.

> [!IMPORTANT]
>
> Las imágenes de fondo se encuentran en la carpeta `onelight/img`. Además, en la ruta `docs/img` del repositorio hay otras imágenes disponibles que se pueden utilizar. También puede agregar sus propias imágenes (es preferible utilizar imágenes con fondo transparente) y luego buscar la palabra clave `背景图片` en el archivo `editor.css` para ubicar el siguiente código y reemplazar el nombre de la imagen:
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

## 6. Otros

<img align='right' src="docs/img/readme/star.png" alt="Me gusta" />⭐ Si le gusta el tema, por favor dele una estrella (star), ¡muchas gracias!🙏

✅ El efecto del tema es aún mejor en el modo integrado✨

❓ Si tiene alguna pregunta, puede abrir una consulta en [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues); todas las sugerencias son bienvenidas.

📄 En la carpeta [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) hay archivos markdown de artículos de muestra📄

🖼️ En la carpeta [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) se encuentran las imágenes de fondo del tema; si no las necesita, puede eliminarlas directamente.

---

## 7. Captura automática de imágenes de demostración

El repositorio proporciona una herramienta de captura de pantalla basada en el **toolkit de temas oficial de Typora `html-preview`**, utilizada para generar automáticamente imágenes de vista previa de los temas claro y oscuro. Utiliza directamente la página de vista previa oficial, sin necesidad de implementar un renderizador de Markdown propio ni controlar Typora o el escritorio.

```bash
cd tools/demo-shots
npm install
npm run shots
```

La primera ejecución descargará automáticamente el toolkit oficial. Los resultados generados se guardan de forma predeterminada en `docs/img/preview/`; para más detalles sobre su uso y limitaciones, consulte [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Página de configuración del tema y despliegue estático

La página de configuración visual admite vista previa en tiempo real en temas claro y oscuro, ajuste de colores de acento, tipografía y bordes redondeados, personalización de fondos y paquetes de emojis mediante imágenes locales o enlaces, así como el ajuste de sus posiciones y tamaños. La configuración se puede exportar como JSON o volver a importar.

Primero instale la versión del tema de este repositorio y luego inicie la vista previa local en la raíz del repositorio:

```bash
node tools/theme-configurator/serve.mjs
```

Acceda a `http://127.0.0.1:4173/tools/theme-configurator/`. En Typora, abra la carpeta de temas a través de «Preferencias → Apariencia», seleccione esa carpeta en la página web y guarde; también puede descargar el CSS y colocarlo manualmente. Typora cargará `onelight.user.css` y `onelight-dark.user.css`, lo cual surtirá efecto tras reiniciar o cambiar el tema. Guardar directamente conservará cualquier otro CSS personalizado ya presente en el archivo.

El sitio web en sí es completamente estático. Tras ejecutar `node tools/theme-configurator/build.mjs`, puede utilizar `dist/` como directorio de publicación para desplegarlo en un servicio de alojamiento estático sin necesidad de ejecutar un backend. `dist/` es un producto de compilación y no se incluye en el repositorio. La escritura directa en el directorio requiere un navegador compatible con la API File System Access junto con HTTPS o localhost; en otros entornos, puede descargar el CSS e instalarlo manualmente.

El repositorio ya cuenta con un flujo de trabajo de GitHub Pages: tras seleccionar **GitHub Actions** en **Settings → Pages → Build and deployment → Source** del repositorio, cualquier push a la rama `onelight` se compilará y desplegará automáticamente. El estado del despliegue y la dirección del sitio web se pueden consultar en los registros de ejecución del flujo de trabajo de Actions.

Para consultar las instrucciones completas, consulte [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
