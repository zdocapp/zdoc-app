<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **Über dieses Repository**
>
> Dieses Repository ist ein **inoffizieller Community-Fork** von [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme). Es steht in keinerlei Verbindung zum ursprünglichen Repository oder dem ursprünglichen Autor @caolib und hat keinerlei Autorisierung oder Übergabe erhalten. An dieser Stelle gilt unser Dank dem ursprünglichen Autor für die Entwicklung dieses Themes.
>
> Da das ursprüngliche Repository nicht mehr gepflegt wird, übernimmt der Nutzer [@xtr-hub](https://github.com/xtr-hub) eigeninitiativ die laufende Wartung (Fehlerbehebungen, Anpassungen an Typora-Updates usw.) und veröffentlicht unabhängige Versionen in diesem Repository – ausschließlich zu Referenz- und Lernzwecken.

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

## 1. Übersicht

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Ausklappen, um weitere Screenshots anzuzeigen</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. Verwendung

Wählen Sie je nach persönlicher Präferenz eine der beiden folgenden Methoden:

### 2.1 Dateien herunterladen (empfohlen)

> 1. Laden Sie das [Theme-Archiv (ZIP)](https://github.com/xtr-hub/typora-onelight-theme/releases) herunter.
> 2. Wählen Sie in Typora: Datei → Einstellungen → Erscheinungsbild → Theme-Ordner öffnen.
> 3. Entpacken Sie das heruntergeladene Archiv und kopieren Sie die **CSS-Dateien** sowie den **Ordner** in den Typora-Theme-Ordner `themes`.
> 4. Starten Sie Typora neu und wählen Sie das Theme in der Menüleiste aus – fertig!
>
> Der Vorteil dieser Methode ist ein geringeres Downloadvolumen, da nur die für das Theme erforderlichen Dateien enthalten sind. Der Nachteil liegt im höheren Aufwand: Für zukünftige Aktualisierungen muss das Archiv erneut heruntergeladen und ersetzt werden.

### 2.2 Klonen

> [!CAUTION]
>
> 1. Öffnen Sie wie oben beschrieben den Typora-Theme-Ordner `themes` und öffnen Sie darin ein Terminal.
>
> 2. **Um das Herunterladen irrelevanter Dateien aus anderen Branches zu vermeiden, verwenden Sie unbedingt den folgenden Befehl zum Klonen! Andernfalls kann der Download sehr lange dauern** (das Projekt wurde aus dem offiziellen Repository geforkt, die Commit-Historie enthält Einträge des `gh-pages`-Branches):
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> Der Vorteil dieser Methode liegt im Komfort: Zukünftige Aktualisierungen erfordern lediglich den Befehl `git pull`, um die neuesten Commits abzurufen. Der Nachteil ist, dass beim Klonen alle Dateien des Projekts heruntergeladen werden, einschließlich einiger nicht benötigter Markdown-Dateien usw.

---

## 3. Anpassungen

### 3.1 Ordnerstruktur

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

### 3.2 Benutzerdefinierte Konfiguration

Wenn Sie eigene Stile hinzufügen möchten, wird davon abgeraten, die Datei `onelight.css` direkt zu bearbeiten.

Sie können im selben Verzeichnis wie `onelight.css` eine neue Datei namens `onelight.user.css` anlegen und Ihre Stile dort definieren. Diese Datei hat eine höhere Priorität; zudem müssen Sie bei späteren Updates nur `onelight.css` aktualisieren, ohne dass Ihre Anpassungen überschrieben werden.

⚠️ Für das dunkle Theme erstellen Sie die Datei `onelight-dark.user.css`.

Falls `onelight.user.css` keine Wirkung zeigt, müssen Sie eventuell `!important` verwenden, um die Priorität zu erhöhen.

### 3.3 Historische Stilreferenz

Die folgenden Hinweise und Screenshots zum Wechseln von Stilen durch Auskommentieren von Import-Anweisungen gelten für ältere Versionen des Themes. Die aktuelle Version verwendet einheitlich `onelight/style/theme.css`. Es wird empfohlen, das Erscheinungsbild über die [Theme-Einstellungsseite](#8主题设置页与静态部署) anzupassen.

> [!IMPORTANT]
>
> **Wie wird der Stil gewechselt?**
>
> Bearbeiten Sie für das helle Theme `onelight.css` und für das dunkle Theme `onelight-dark.css`.
>
> Am Anfang der Datei befinden sich Import-Anweisungen ähnlich wie unten dargestellt. Sie können gezielt **auskommentieren** oder die **Auskommentierung aufheben**, um den entsprechenden Stil auszuwählen:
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
> Wenn Sie beispielsweise den Stil für Zitatblöcke und Hinweisboxen auf den „ursprünglichen Stil“ umstellen möchten, können Sie die Datei wie folgt anpassen (andere Stile lassen sich nach demselben Prinzip auswählen):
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

#### 3.2.1 Überschriften

<div align="center">
  <table>
    <tr>
      <th>Standard</th>
      <th>Farbig</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Listen

> [!WARNING]
>
> Beim Standardstil kann es in bestimmten Fällen zu [Verschiebungen](https://github.com/xtr-hub/typora-onelight-theme/issues) kommen (bekanntes Problem).

<div align="center">
  <table>
    <tr>
      <th>Standard</th>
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

#### 3.2.3 Hinweisboxen

<div align="center">
  <table>
    <tr>
      <th>Standard</th>
      <th>Ursprünglicher Stil</th>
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

#### 3.2.4 Hintergrund

Der animierte Sternenhimmel-Hintergrund ist für das dunkle Theme vorgesehen. Fügen Sie am Anfang von `onelight-dark.user.css` Folgendes ein:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>Standard</th>
      <th>Animierter Sternenhimmel</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. Schriftarten

In der Datei `font.css` sind die Standardschriftarten festgelegt, die Sie nach Bedarf anpassen können. Falls Sie eigene Schriftdateien importieren möchten, können Sie dies in `font.css` konfigurieren.

---

## 5. Hintergrundbilder

In der aktuellen Version können benutzerdefinierte Hintergründe und Memes/Sticker direkt auf der [Theme-Einstellungsseite](#8主题设置页与静态部署) ausgewählt werden. Die folgende Anleitung zur manuellen Bearbeitung von `editor.css` gilt für ältere Versionen des Themes.

> [!IMPORTANT]
>
> Hintergrundbilder befinden sich im Ordner `onelight/img`. Zudem stehen im Verzeichnis `docs/img` des Repositorys weitere Bilder zur Verfügung. Sie können auch eigene Bilder hinzufügen (idealerweise Bilder mit transparentem Hintergrund). Suchen Sie anschließend in der Datei `editor.css` nach dem Schlüsselwort `背景图片`, um den folgenden Codeabschnitt zu finden und den Bilddateinamen zu ersetzen:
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

## 6. Sonstiges

<img align='right' src="docs/img/readme/star.png" alt="Gefällt mir" />⭐ Wenn Ihnen das Theme gefällt, vergeben Sie bitte einen Stern (Star), vielen Dank! 🙏

✅ Im Unibody-Modus wirkt das Theme noch ansprechender ✨

❓ Bei Fragen können Sie gerne ein [Issue](https://github.com/xtr-hub/typora-onelight-theme/issues) einreichen – jedes Feedback ist willkommen!

📄 Im Ordner [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) finden Sie Markdown-Beispieldokumente. 📄

🖼️ Im Ordner [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) befinden sich Hintergrundbilder des Themes; falls Sie diese nicht benötigen, können sie einfach gelöscht werden.

---

## 7. Automatische Erstellung von Vorschaubildern

Das Repository bietet ein Screenshot-Tool, das auf dem **offiziellen Typora Theme Toolkit `html-preview`** basiert und automatisch Vorschaubilder für das helle und dunkle Theme generiert. Es nutzt direkt die offizielle Vorschauseite, erfordert keine eigene Markdown-Rendering-Implementierung und steuert weder Typora noch den Desktop fern.

```bash
cd tools/demo-shots
npm install
npm run shots
```

Beim ersten Ausführen wird das offizielle Toolkit automatisch bezogen. Die Ergebnisse werden standardmäßig unter `docs/img/preview/` abgelegt. Detaillierte Hinweise zur Nutzung und Einschränkungen finden Sie in [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Theme-Einstellungsseite und statische Bereitstellung

Die visuelle Einstellungsseite unterstützt Echtzeit-Vorschauen im hellen und dunklen Modus, Anpassungen von Akzentfarben, Typografie und Eckenabrundungen sowie benutzerdefinierte Hintergründe und Memes/Sticker über lokale Bilder oder Weblinks inklusive Anpassung von Position und Größe. Die Einstellungen können als JSON exportiert und wieder importiert werden.

Installieren Sie zunächst die Theme-Version aus diesem Repository und starten Sie anschließend die lokale Vorschau im Stammverzeichnis des Repositorys:

```bash
node tools/theme-configurator/serve.mjs
```

Rufen Sie `http://127.0.0.1:4173/tools/theme-configurator/` auf. Öffnen Sie in Typora unter „Einstellungen → Erscheinungsbild“ den Theme-Ordner, wählen Sie diesen Ordner auf der Webseite aus und speichern Sie; alternativ können Sie die CSS-Dateien herunterladen und manuell dort einfügen. Typora lädt `onelight.user.css` und `onelight-dark.user.css`; die Änderungen werden nach einem Neustart oder Theme-Wechsel aktiv. Beim direkten Speichern bleiben bereits vorhandene benutzerdefinierte CSS-Regeln in den Dateien erhalten.

Die Website selbst ist rein statisch. Nach Ausführen von `node tools/theme-configurator/build.mjs` kann `dist/` als Veröffentlichungsordner auf einem statischen Hosting-Dienst bereitgestellt werden – ein Backend ist nicht erforderlich. `dist/` ist ein Build-Artefakt und wird nicht im Repository versioniert. Das direkte Schreiben in Ordner erfordert einen Browser mit Unterstützung für die File System Access API sowie HTTPS oder localhost; in anderen Umgebungen kann die CSS-Datei heruntergeladen und manuell installiert werden.

Ein GitHub Pages-Workflow ist im Repository bereits vorhanden: Wählen Sie unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** aus; anschließend wird bei jedem Push in den Branch `onelight` automatisch gebaut und bereitgestellt. Der Bereitstellungsstatus und die Website-URL können in den Protokollen der Actions-Workflows eingesehen werden.

Ausführliche Informationen finden Sie in [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
