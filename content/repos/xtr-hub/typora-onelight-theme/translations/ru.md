<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **О репозитории**
>
> Этот репозиторий представляет собой **неофициальный форк сообщества** проекта [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme). Он не связан с оригинальным репозиторием и автором @caolib, а также не получал каких-либо разрешений или передачи прав. Благодарим автора оригинала за создание этой темы.
>
> Поскольку оригинальный репозиторий больше не обновляется, данный репозиторий инициативно поддерживается пользователем [@xtr-hub](https://github.com/xtr-hub) (исправление ошибок, адаптация под обновления Typora и т. д.) с независимой публикацией релизов исключительно для ознакомления и обучения.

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

## 1. Обзор

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>Развернуть для просмотра других скриншотов</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. Как использовать

Выберите один из двух способов, который вам удобнее:

### 2.1 Скачивание файлов (рекомендуется)

> 1. Скачайте [архив с файлами темы](https://github.com/xtr-hub/typora-onelight-theme/releases)
> 2. В Typora выберите Файл → Настройки → Внешний вид → Открыть папку темы
> 3. Распакуйте скачанный архив и скопируйте **CSS-файлы** и **папки** в папку тем themes в Typora
> 4. Перезапустите Typora и переключите тему в строке меню. Готово!
>
> Преимущество этого способа: загружается меньше файлов, только необходимые для темы. Недостаток: относительное неудобство — для последующих обновлений потребуется скачивать и заменять файлы заново.

### 2.2 Клонирование

> [!CAUTION]
>
> 1. Как описано выше, найдите папку тем themes в Typora и откройте в этой папке терминал.
>
> 2. **Чтобы избежать скачивания лишних файлов из других веток, обязательно используйте для клонирования приведенную ниже команду! Иначе загрузка займет очень много времени** (проект форкнут от официального репозитория, и история коммитов включает данные ветки gh-pages):
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> Преимущество этого способа: удобство — для последующих обновлений достаточно выполнить команду `git pull`, чтобы получить свежие коммиты. Недостаток: клонирование загружает репозиторий целиком, включая ненужные файлы, такие как md-документы и прочее.

---

## 3. О кастомизации

### 3.1 Структура папок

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

### 3.2 Пользовательская настройка

Если вы хотите добавить свои собственные стили, не рекомендуется изменять файл `onelight.css` напрямую.

Вы можете создать новый файл `onelight.user.css` на том же уровне, что и `onelight.css`, и поместить свои стили в этот файл. Он имеет более высокий приоритет, и при последующих обновлениях вам потребуется обновлять только `onelight.css`, не перезаписывая ваши стили.

⚠️ Для темной темы добавьте файл `onelight-dark.user.css`.

Если `onelight.user.css` не работает, возможно, потребуется добавить `!important` для повышения приоритета.

### 3.3 Справка по историческим стилям

Следующие инструкции и скриншоты по переключению стилей путем комментирования/раскомментирования директив импорта применимы к старым версиям темы. В текущей версии единообразно используется `onelight/style/theme.css`, а внешний вид рекомендуется настраивать через [страницу настроек темы](#8主题设置页与静态部署).

> [!IMPORTANT]
>
> **Как переключать стили?**
>
> Для светлой темы изменяйте `onelight.css`, для темной — `onelight-dark.css`.
>
> В верхней части файла есть директивы импорта, похожие на приведенные ниже. Вы можете выборочно **закомментировать** или **раскомментировать** их для выбора соответствующего стиля:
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
> Например, если требуется переключить стиль блоков цитат и предупреждений на «исходный стиль», можно сделать так (выбор других стилей осуществляется аналогично):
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

#### 3.2.1 Заголовки

<div align="center">
  <table>
    <tr>
      <th>По умолчанию</th>
      <th>Цветной</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 Списки

> [!WARNING]
>
> В некоторых случаях со стилем по умолчанию может возникать [смещение](https://github.com/xtr-hub/typora-onelight-theme/issues) (известная проблема)

<div align="center">
  <table>
    <tr>
      <th>По умолчанию</th>
      <th>Обычный</th>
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

#### 3.2.3 Блоки предупреждений

<div align="center">
  <table>
    <tr>
      <th>По умолчанию</th>
      <th>Исходный стиль</th>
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

#### 3.2.4 Фон

Динамический звездный фон предназначен для темной темы; добавьте в начало файла `onelight-dark.user.css`:

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>По умолчанию</th>
      <th>Динамическое звездное небо</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. О шрифтах

В файле `font.css` задан шрифт по умолчанию, который можно изменить при необходимости. Если вам требуется импортировать файлы шрифтов, вы можете настроить это в `font.css`.

---

## 5. Фоновые изображения

В текущей версии можно выбирать собственные фоны и стикеры непосредственно на [странице настроек темы](#8主题设置页与静态部署). Приведенные ниже инструкции по ручному редактированию `editor.css` относятся к старым версиям темы.

> [!IMPORTANT]
>
> Фоновые изображения находятся в папке `onelight/img`. Кроме того, в каталоге `docs/img` репозитория доступны другие изображения. Вы также можете добавить свои собственные изображения (желательно с прозрачным фоном), а затем найти ключевое слово `背景图片` в файле `editor.css`, чтобы перейти к коду ниже и заменить имя файла изображения:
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

## 6. Прочее

<img align='right' src="docs/img/readme/star.png" alt="Нравится" />⭐ Если вам нравится эта тема, пожалуйста, поставьте звезду репозиторию, спасибо! 🙏

✅ В режиме интеграции (Unibody) тема выглядит еще лучше ✨

❓ Если у вас есть вопросы, можете задать их в [Issues](https://github.com/xtr-hub/typora-onelight-theme/issues). Любые отзывы приветствуются!

📄 В папке [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) находятся Markdown-файлы с примерами статей 📄

🖼️ В папке [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) находятся фоновые изображения темы; если они вам не нужны, их можно просто удалить

---

## 7. Автоматический сбор демонстрационных скриншотов

В репозитории предусмотрен инструмент создания скриншотов на базе **официального инструментария Typora theme toolkit `html-preview`**, предназначенный для автоматической генерации изображений предпросмотра светлой/темной темы. Он напрямую использует официальную страницу предварительного просмотра, не реализует собственный рендерер Markdown и не управляет Typora или рабочим столом.

```bash
cd tools/demo-shots
npm install
npm run shots
```

При первом запуске автоматически загружается официальный toolkit. Сгенерированные результаты по умолчанию сохраняются в `docs/img/preview/`. Подробные сведения об использовании и ограничениях см. в [tools/demo-shots/README.md](tools/demo-shots/README.md).

---

## 8. Страница настроек темы и статическое развертывание

Визуальная страница настроек поддерживает предварительный просмотр светлой и темной тем в реальном времени, настройку цвета акцента, типографики и скруглений углов, использование локальных изображений или ссылок для настройки фона и стикеров, а также регулировку их положения и размеров. Настройки можно экспортировать в виде JSON и импортировать повторно.

Сначала установите версию темы из этого репозитория, затем запустите локальный предварительный просмотр в корневом каталоге репозитория:

```bash
node tools/theme-configurator/serve.mjs
```

Перейдите по адресу `http://127.0.0.1:4173/tools/theme-configurator/`. В Typora откройте папку тем («Настройки → Внешний вид»), выберите эту папку на веб-странице и сохраните; также можно скачать CSS и поместить его вручную. Typora загрузит `onelight.user.css` и `onelight-dark.user.css`, которые вступят в силу после перезапуска или переключения темы. При прямом сохранении сохраняются другие пользовательские стили CSS, уже присутствующие в файле.

Сам сайт является полностью статическим. После выполнения команды `node tools/theme-configurator/build.mjs` каталог `dist/` можно использовать в качестве каталога публикации и развернуть на сервисе статического хостинга без запуска бэкенда. Каталог `dist/` является результатом сборки и не коммитится в репозиторий. Для прямой записи в каталог требуется браузер с поддержкой File System Access API и подключение через HTTPS или localhost; в остальных случаях можно скачать CSS для ручной установки.

В репозитории уже настроен рабочий процесс GitHub Pages: выберите **GitHub Actions** в разделе **Settings → Pages → Build and deployment → Source** репозитория, после чего пуш в ветку `onelight` автоматически запустит сборку и развертывание. Статус развертывания и адрес сайта можно посмотреть в журнале выполнения workflow в Actions.

Полное руководство см. в [tools/theme-configurator/README.md](tools/theme-configurator/README.md).
