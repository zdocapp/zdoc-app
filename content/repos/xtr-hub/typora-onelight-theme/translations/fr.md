<h1 align='center'>Thème OneLight pour Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **À propos de ce dépôt**
>
> Ce dépôt est un **fork communautaire non officiel** de [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme), sans aucun lien avec le dépôt d'origine ni l'auteur original @caolib, et n'a reçu aucune forme d'autorisation ou de transfert. Nous tenons à remercier l'auteur original pour la création de ce thème.
>
> Le dépôt d'origine ayant cessé d'être mis à jour, ce dépôt est maintenu de manière spontanée par l'utilisateur [@xtr-hub](https://github.com/xtr-hub) pour l'entretien courant (correction de problèmes, suivi des mises à jour de Typora, etc.) et publie des versions de façon indépendante dans ce dépôt, à des fins de consultation et d'apprentissage uniquement.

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

## 1. Aperçu

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Développer pour afficher plus de captures d'écran</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. Comment utiliser

Choisissez l'une des deux méthodes ci-dessous selon votre convenance.

### 2.1 Télécharger les fichiers (recommandé)

> 1. Téléchargez l'[archive des fichiers du thème](https://github.com/xtr-hub/typora-onelight-theme/releases)
> 2. Dans Typora, sélectionnez Fichier → Préférences → Apparence → Ouvrir le dossier du thème
> 3. Décompressez l'archive téléchargée, puis collez les **fichiers CSS** et les **dossiers** dans le dossier de thèmes themes de Typora
> 4. Redémarrez Typora, puis changez de thème dans la barre de menus. Le tour est joué !
>
> L'avantage de cette méthode est qu'elle télécharge moins de fichiers, en ne contenant que les fichiers nécessaires au thème. L'inconvénient est qu'elle est plus fastidieuse : si vous souhaitez effectuer des mises à jour ultérieurement, vous devrez télécharger à nouveau les fichiers et les remplacer.

### 2.2 Cloner

> [!CAUTION]
>
> 1. Comme ci-dessus, localisez le dossier de thèmes themes de Typora et ouvrez un terminal dans ce dossier.
>
> 2. **Afin d'éviter de cloner les fichiers superflus d'autres branches, veillez impérativement à utiliser la commande ci-dessous pour cloner ! Sinon, le téléchargement prendra beaucoup de temps** (le projet est forké depuis le dépôt officiel et l'historique des commits contient les enregistrements de la branche gh-pages).
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> L'avantage de cette méthode est sa praticité : pour les mises à jour ultérieures, la commande `git pull` suffit pour récupérer les derniers commits. L'inconvénient est que le clonage télécharge l'ensemble des fichiers du projet, y compris des fichiers Markdown non indispensables, etc.

---

## 3. À propos de la personnalisation

### 3.1 Structure des dossiers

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

### 3.2 Configuration personnalisée

Si vous souhaitez ajouter vos propres styles, il est déconseillé de modifier directement le fichier `onelight.css`.

Vous pouvez créer un nouveau fichier `onelight.user.css` dans le même répertoire que `onelight.css` et y placer vos styles. Il bénéficie d'une priorité plus élevée, et pour les mises à jour ultérieures, il vous suffira de mettre à jour `onelight.css` sans écraser vos styles.

⚠️ Pour le thème sombre, ajoutez le fichier `onelight-dark.user.css`.

Si `onelight.user.css` ne prend pas effet, vous devrez peut-être ajouter `!important` pour augmenter la priorité.

### 3.3 Référence des styles historiques

Les explications et captures d'écran ci-dessous concernant le basculement de style via la mise en commentaire des instructions d'importation s'appliquent aux anciennes versions du thème. La version actuelle utilise de manière unifiée `onelight/style/theme.css` ; il est recommandé d'ajuster l'apparence via la [page de configuration du thème](#8主题设置页与静态部署).

> [!IMPORTANT]
>
> **Comment changer de style ?**
>
> Pour le thème clair, modifiez `onelight.css` ; pour le thème sombre, modifiez `onelight-dark.css`.
>
> En haut du fichier se trouvent des instructions d'importation similaires à celles ci-dessous. Vous pouvez **commenter** et **décommenter** de manière sélective pour choisir le style correspondant :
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
> Par exemple, si vous souhaitez changer le style des blocs de citation et des boîtes d'alerte pour le « style d'origine », vous pouvez procéder ainsi, et ainsi de suite pour les autres styles :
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

#### 3.2.1 Titres

<div align="center">
  <table>
    <tr>
      <th>Par défaut</th>
      <th>Coloré</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Listes

> [!WARNING]
>
> Dans certains cas, le style par défaut peut présenter un [décalage](https://github.com/xtr-hub/typora-onelight-theme/issues) (problème connu).

<div align="center">
  <table>
    <tr>
      <th>Par défaut</th>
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

#### 3.2.3 Boîtes d'alerte

<div align="center">
  <table>
    <tr>
      <th>Par défaut</th>
      <th>Style d'origine</th>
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

#### 3.2.4 Arrière-plan

L'arrière-plan ciel étoilé animé est destiné au thème sombre. Ajoutez ce qui suit en haut de `onelight-dark.user.css` :

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>Par défaut</th>
      <th>Ciel étoilé animé</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. À propos des polices

La police par défaut est définie dans le fichier `font.css` et peut être modifiée selon vos préférences. Si vous devez importer des fichiers de police, vous pouvez les configurer dans `font.css`.

---

## 5. Images d'arrière-plan

Dans la version actuelle, vous pouvez directement choisir un arrière-plan personnalisé et des émoticônes dans la [page de configuration du thème](#8主题设置页与静态部署). Les explications ci-dessous concernant la modification manuelle de `editor.css` s'appliquent aux anciennes versions du thème.

> [!IMPORTANT]
>
> Les images d'arrière-plan se trouvent dans le dossier `onelight/img`. D'autres images utilisables sont également disponibles sous le chemin `docs/img` du dépôt. Vous pouvez aussi ajouter vos propres images (de préférence avec un fond transparent), puis rechercher le mot-clé `背景图片` dans le fichier `editor.css` pour trouver le code ci-dessous et remplacer le nom de l'image :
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

## 6. Divers

<img align='right' src="docs/img/readme/star.png" alt="J'aime" />⭐ Si vous appréciez ce thème, n'hésitez pas à lui donner une star, merci beaucoup 🙏 !

✅ Le rendu du thème est encore meilleur en mode unifié ✨

❓ En cas de problème, vous pouvez poser vos questions dans les [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues), tous les avis et suggestions sont les bienvenus

📄 Le dossier [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) contient des fichiers Markdown d'exemples d'articles 📄

🖼️ Le dossier [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) contient les images d'arrière-plan du thème ; si vous n'en avez pas besoin, vous pouvez les supprimer directement

---

## 7. Capture automatique des images de démonstration

Le dépôt fournit un outil de capture d'écran basé sur le **toolkit officiel de thèmes Typora `html-preview`**, servant à générer automatiquement les images d'aperçu des thèmes clair et sombre. Il utilise directement la page d'aperçu officielle, n'implémente plus son propre moteur de rendu Markdown et ne contrôle pas Typora ni le bureau.

```bash
cd tools/demo-shots
npm install
npm run shots
```

Le toolkit officiel sera automatiquement récupéré lors de la première exécution. Les résultats générés se trouvent par défaut dans `docs/img/preview/`. Pour l'utilisation détaillée et les restrictions, consultez [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Page de configuration du thème et déploiement statique

La page de configuration visuelle prend en charge la prévisualisation en temps réel des modes clair et sombre, l'ajustement de la couleur d'accentuation, de la typographie et des arrondis, la personnalisation de l'arrière-plan et des émoticônes à l'aide d'images locales ou de liens, ainsi que le réglage de leur position et de leur taille. Les paramètres peuvent être exportés au format JSON ou réimportés.

Installez d'abord la version du thème de ce dépôt, puis lancez l'aperçu local à la racine du dépôt :

```bash
node tools/theme-configurator/serve.mjs
```

Accédez à `http://127.0.0.1:4173/tools/theme-configurator/`. Dans Typora, ouvrez le dossier du thème via « Préférences → Apparence », sélectionnez ce dossier sur la page web et enregistrez ; vous pouvez également télécharger le CSS et le placer manuellement. Typora chargera `onelight.user.css` et `onelight-dark.user.css`, qui prendront effet après un redémarrage ou un changement de thème. L'enregistrement direct conserve les autres styles CSS personnalisés déjà présents dans le fichier.

Le site web lui-même est entièrement statique. Après avoir exécuté `node tools/theme-configurator/build.mjs`, vous pouvez déployer `dist/` en tant que répertoire de publication sur un service d'hébergement statique, sans avoir besoin d'exécuter un backend. `dist/` est un produit de génération et ne doit pas être commité dans le dépôt. L'écriture directe dans le répertoire nécessite un navigateur prenant en charge l'API File System Access ainsi que HTTPS ou localhost ; dans les autres environnements, vous pouvez télécharger le CSS pour une installation manuelle.

Un workflow GitHub Pages est déjà fourni dans le dépôt : après avoir sélectionné **GitHub Actions** dans le dépôt sous **Settings → Pages → Build and deployment → Source**, tout push vers la branche `onelight` déclenchera automatiquement la construction et le déploiement. L'état du déploiement et l'adresse du site peuvent être consultés dans l'historique d'exécution du workflow Actions.

Pour la documentation complète, consultez [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
