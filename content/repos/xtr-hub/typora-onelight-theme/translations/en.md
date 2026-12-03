<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **About This Repository**
>
> This repository is an **unofficial community fork** of [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme). It is not affiliated with the original repository or original author @caolib, nor has it received any form of authorization or transfer. Sincere thanks to the original author for creating this theme.
>
> As the original repository is no longer updated, this repository is voluntarily maintained on a daily basis by user [@xtr-hub](https://github.com/xtr-hub) (fixing issues, tracking Typora updates, etc.) and independently releases versions here, for reference and learning only.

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

## 1. Overview

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Expand to view more screenshots</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. How to Use

Choose either of the two methods below depending on your convenience:

### 2.1 Download Files (Recommended)

> 1. Download the [theme archive](https://github.com/xtr-hub/typora-onelight-theme/releases)
> 2. In Typora, select File → Preferences → Appearance → Open Theme Folder
> 3. Extract the downloaded archive, and paste the **CSS files** and **folder** into Typora's theme folder `themes`
> 4. Restart Typora and switch the theme in the menu bar, and you're all set
>
> The advantage of this method is fewer downloaded files, containing only the files required for the theme. The disadvantage is that it is somewhat cumbersome—if you want to update later, you need to re-download and replace them.

### 2.2 Clone

> [!CAUTION]
>
> 1. As above, locate Typora's theme folder `themes`, and open a terminal in this folder
>
> 2. **To avoid cloning irrelevant files from other branches, please be sure to clone using the command below!! Otherwise, it will take a long time to download** (the project is forked from the official repository, and the commit history includes records of the gh-pages branch)
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> The advantage of this method is convenience; subsequent updates only require the `git pull` command to get the latest commits. The disadvantage is that cloning downloads all project files, including unnecessary Markdown files, etc.

---

## 3. About Customization

### 3.1 Folder Structure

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

### 3.2 Custom Configuration

If you want to add your own styles, it is not recommended to modify the `onelight.css` file directly.

You can create a new `onelight.user.css` file in the same directory as `onelight.css` and put your styles in this file. It has a higher priority, and if you want to update later, you only need to update `onelight.css` without overwriting your custom styles.

⚠️ For dark theme, add the `onelight-dark.user.css` file.

If `onelight.user.css` does not take effect, you may need to add `!important` to increase priority.

### 3.3 Historical Style Reference

The following instructions and screenshots for switching styles by commenting/uncommenting import statements apply to legacy versions of the theme. The current version uniformly uses `onelight/style/theme.css`, and it is recommended to adjust appearance via the [Theme Settings Page](#8主题设置页与静态部署).

> [!IMPORTANT]
>
> **How to switch styles?**
>
> Modify `onelight.css` for light theme, and `onelight-dark.css` for dark theme.
>
> At the top of the file, there are import statements similar to the following. You can selectively **comment** and **uncomment** them to select the corresponding style:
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
> For example, if I want to switch the blockquote and alert style to "Original Style", I can change it like this; the selection of other styles follows the same pattern and will not be repeated here:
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

#### 3.2.1 Headings

<div align="center">
  <table>
    <tr>
      <th>Default</th>
      <th>Colorful</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Lists

> [!WARNING]
>
> In certain cases, the default style may experience [misalignment](https://github.com/xtr-hub/typora-onelight-theme/issues) (known issue)

<div align="center">
  <table>
    <tr>
      <th>Default</th>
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

#### 3.2.3 Alert Boxes

<div align="center">
  <table>
    <tr>
      <th>Default</th>
      <th>Original Style</th>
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

#### 3.2.4 Background

The dynamic starry sky background is for the dark theme. Add the following at the top of `onelight-dark.user.css`:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>Default</th>
      <th>Dynamic Starry Sky</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. About Fonts

The default font is set in the `font.css` file and can be modified as needed. If you need to import font files, you can configure them in `font.css`.

---

## 5. Background Images

The current version allows directly choosing custom backgrounds and meme stickers on the [Theme Settings Page](#8主题设置页与静态部署). The following instructions for manually editing `editor.css` apply to legacy versions of the theme.

> [!IMPORTANT]
>
> Background images are located in the `onelight/img` folder. In addition, other images under the repository's `docs/img` path are also available. You can also add your own images (preferably images with transparent backgrounds), and then search for the keyword `背景图片` in `editor.css` to locate the code below and replace the image filename:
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

## 6. Others

<img align='right' src="docs/img/readme/star.png" alt="Like" />⭐ If you like this theme, please give it a star. Thank you! 🙏

✅ The theme looks even better in unibody mode ✨

❓ If you have questions, feel free to ask in [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues). All feedback is welcome!

📄 The [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) folder contains sample article Markdown files 📄

🖼️ The [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) folder contains theme background images; you can delete them directly if not needed

---

## 7. Automated Demo Screenshot Capture

The repository provides a screenshot tool based on the **Typora official theme toolkit `html-preview`** to automatically generate preview images for light/dark themes. It directly uses the official preview page, no longer implements its own Markdown renderer, and does not control Typora or the desktop.

```bash
cd tools/demo-shots
npm install
npm run shots
```

The first run will automatically fetch the official toolkit. Generated results are in `docs/img/preview/` by default. For detailed usage and limitations, see [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Theme Settings Page and Static Deployment

The visual settings page supports real-time light and dark previews, adjusting accent colors, typography, and border radiuses, customizing backgrounds and meme stickers using local images or URLs, and adjusting their positions and dimensions. Settings can be exported as JSON or re-imported.

First install this repository's version of the theme, then start the local preview in the repository root directory:

```bash
node tools/theme-configurator/serve.mjs
```

Visit `http://127.0.0.1:4173/tools/theme-configurator/`. In Typora's "Preferences → Appearance", open the theme folder, select that folder in the web page, and save; you can also download the CSS and place it manually. Typora will load `onelight.user.css` and `onelight-dark.user.css`, which take effect after restarting or switching themes. Saving directly will preserve any existing custom CSS already in the file.

The website itself is completely static. After running `node tools/theme-configurator/build.mjs`, you can deploy `dist/` as the publish directory to any static hosting service without needing a backend. `dist/` is a build artifact and is not committed to the repository. Direct folder writing requires a browser supporting the File System Access API and HTTPS or localhost; in other environments, you can download the CSS for manual installation.

A GitHub Pages workflow is already provided in the repository: after selecting **GitHub Actions** under repository **Settings → Pages → Build and deployment → Source**, pushing to the `onelight` branch will automatically build and deploy. The deployment status and website URL can be viewed in the Actions workflow run logs.

For complete documentation, see [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
