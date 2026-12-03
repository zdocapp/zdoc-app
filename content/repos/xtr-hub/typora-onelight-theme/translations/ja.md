<h1 align='center'>OneLight Theme For Typora</h1>

<p align="center">
  <img src="https://img.shields.io/badge/unofficial%20community%20fork-xtr--hub-blue?labelColor=grey" alt="Unofficial Community Fork">
  <img src="https://img.shields.io/github/last-commit/xtr-hub/typora-onelight-theme?label=%E4%B8%8A%E6%AC%A1%E6%8F%90%E4%BA%A4&labelColor=grey&color=green" alt="Last Commit">
  <img src="https://img.shields.io/github/stars/xtr-hub/typora-onelight-theme?labelColor=grey&color=yellow" alt="Stars">
  <img src="https://img.shields.io/github/issues/xtr-hub/typora-onelight-theme?label=Issues&labelColor=grey&color=orange" alt="Issues">
</p>

> [!NOTE]
> **本リポジトリについて**
>
> 本リポジトリは [caolib/typora-onelight-theme](https://github.com/caolib/typora-onelight-theme) の**非公式コミュニティフォーク**であり、元リポジトリおよび原作者である @caolib 氏とは一切関係がなく、いかなる形式の許諾や移管も受けていません。このテーマを制作された原作者に深く感謝申し上げます。
>
> 元リポジトリの更新が停止しているため、本リポジトリは利用者である [@xtr-hub](https://github.com/xtr-hub) が自発的に日常的なメンテナンス（問題の修正、Typora の更新への追従など）を行っており、本リポジトリにて独自にリリースを公開しています。参考および学習用としてご活用ください。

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

## 1. 概要

---

![image-20250531153638583](docs/img/readme/overview-1.png)

![image-20250531153718830](docs/img/readme/overview-2.png)

![image-20250511190116728](docs/img/readme/overview-3.png)

![image-20250511184920000](docs/img/readme/overview-4.png)

![image-20250511200329113](docs/img/readme/overview-5.png)

![image-20250511185936255](docs/img/readme/overview-6.png)

<details><summary><kbd>展開してさらにスクリーンショットを表示</summary></kbd>
  <img src="docs/img/readme/overview-more-1.png"></br>
  <img src="docs/img/readme/overview-more-2.png"></br>
  <img src="docs/img/readme/overview-more-3.png"></br>
  <img src="docs/img/readme/overview-more-4.png"></br>
  <img src="docs/img/readme/overview-more-5.png"></br>
  <img src="docs/img/readme/overview-more-6.png"></br>
</details>


---

## 2. 使用方法

以下の2つの方法のうち、ご都合に合わせていずれかを選択してください。

### 2.1 ファイルのダウンロード（推奨）

> 1. [テーマファイルのアーカイブ](https://github.com/xtr-hub/typora-onelight-theme/releases) をダウンロードします
> 2. Typora で「ファイル」→「設定」（環境設定）→「外観」→「テーマフォルダーを開く」を選択します
> 3. ダウンロードした圧縮ファイルを解凍し、**CSS ファイル**と**フォルダー**を Typora のテーマフォルダー `themes` に貼り付けます
> 4. Typora を再起動し、メニューバーからテーマを切り替えれば完了です
>
> この方法のメリットは、ダウンロードするファイル数が少なくテーマに必要なファイルのみが含まれる点です。デメリットはやや手間がかかり、後からアップデートしたい場合には再度ダウンロードして置き換える必要がある点です。

### 2.2 クローン

> [!CAUTION]
>
> 1. 上記と同様に Typora のテーマフォルダー `themes` を探し、このフォルダー内でターミナルを開きます
>
> 2. **他のブランチの無関係なファイルをクローンしないよう、必ず以下のコマンドを使用してクローンしてください！そうしないとダウンロードに非常に長い時間がかかります**（本プロジェクトは公式リポジトリからフォークされたものであり、コミット履歴に gh-pages ブランチの記録が含まれています）
>
>    ```shell
>    git clone --single-branch https://github.com/xtr-hub/typora-onelight-theme.git
>    ```
>
> この方法のメリットは手軽な点であり、以降のアップデートも `git pull` コマンドを実行するだけで最新のコミットを取得できます。デメリットはクローンによって不要な Markdown ファイルなどを含むプロジェクト全体のファイルがダウンロードされる点です。

---

## 3. カスタマイズについて

### 3.1 フォルダー構成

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

### 3.2 カスタム設定

独自のスタイルを追加したい場合、`onelight.css` ファイルを直接編集することはお勧めしません。

`onelight.css` と同じディレクトリに `onelight.user.css` ファイルを新規作成し、そこにスタイルを記述してください。このファイルは優先度が高く、将来アップデートする際も `onelight.css` のみを更新すればよいため、独自のスタイルが上書きされることはありません。

⚠️ ダークテーマの場合は `onelight-dark.user.css` ファイルを追加してください。

`onelight.user.css` が反映されない場合は、`!important` を追加して優先度を上げる必要があるかもしれません。

### 3.3 過去のスタイル参考

以下のインポート文のコメントアウトによるスタイル切り替えの説明とスクリーンショットは、旧バージョンのテーマに適用されます。現行バージョンでは `onelight/style/theme.css` に統一されているため、[テーマ設定ページ](#8主题设置页与静态部署)から外観を調整することをお勧めします。

> [!IMPORTANT]
>
> **スタイルの切り替え方法**
>
> ライトテーマの場合は `onelight.css`、ダークテーマの場合は `onelight-dark.css` を編集します。
>
> ファイルの先頭付近に以下のようなインポート文があります。必要に応じて**コメントアウト**または**コメント解除**することで、対応するスタイルを選択できます。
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
> 例えば、引用ブロックや警告ボックスのスタイルを「元スタイル」に切り替えるには、以下のように変更します。他のスタイルの選択方法も同様ですので説明は省略します。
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

#### 3.2.1 見出し

<div align="center">
  <table>
    <tr>
      <th>デフォルト</th>
      <th>カラフル</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/heading-default-1.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-1.gif"/></td>
    <tr>
	    <td><img src="docs/img/readme/heading-default-2.png"/></td>
      <td><img src="docs/img/readme/heading-colorful-2.gif"/></td>
  </table>
</div>

#### 3.2.2 リスト

> [!WARNING]
>
> デフォルトスタイルでは、特定の状況で[ズレ](https://github.com/xtr-hub/typora-onelight-theme/issues)が発生することがあります（既知の問題）。

<div align="center">
  <table>
    <tr>
      <th>デフォルト</th>
      <th>標準</th>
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

#### 3.2.3 警告ボックス

<div align="center">
  <table>
    <tr>
      <th>デフォルト</th>
      <th>元スタイル</th>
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

#### 3.2.4 背景

動的な星空の背景はダークテーマ向けです。`onelight-dark.user.css` の先頭に以下を追加してください。

```css
@import './onelight/style/background/grok.css';
@import './onelight/style/background/grok-gpu.css';
```

<div align="center">
  <table>
    <tr>
      <th>デフォルト</th>
      <th>動的な星空</th>
    </tr>
    <tr>
      <td><img src="docs/img/readme/background-default.png"/></td>
      <td><img src="docs/img/readme/background-galaxy.gif"/></td> 
    </tr>
  </table>
</div>

## 4. フォントについて

`font.css` ファイルでデフォルトのフォントを設定しています。自由に編集可能です。フォントファイルをインポートする必要がある場合は、`font.css` 内で設定できます。

---

## 5. 背景画像

現行バージョンでは、[テーマ設定ページ](#8主题设置页与静态部署)からカスタム背景やスタンプ画像を直接選択できます。以下の `editor.css` を手動で編集する説明は、旧バージョンのテーマに適用されます。

> [!IMPORTANT]
>
> 背景画像は `onelight/img` フォルダー内にあります。また、リポジトリの `docs/img` パス下にも利用可能な他の画像が用意されています。ご自身の画像を追加することも可能です（背景が透明な画像を推奨）。追加後、`editor.css` ファイル内でキーワード `背景图片` を検索して以下のコードを見つけ、画像ファイル名を置き換えてください。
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

## 6. その他

<img align='right' src="docs/img/readme/star.png" alt="お気に入り" />⭐ テーマを気に入っていただけましたら、ぜひ Star をお願いいたします。ありがとうございます🙏！

✅ 一体化モードで使用すると、テーマの見た目がさらに引き立ちます✨

❓ ご不明な点やご質問がありましたら、[Issues](https://github.com/xtr-hub/typora-onelight-theme/issues) にてお気軽にお問い合わせください。あらゆるご意見を歓迎いたします。

📄 [docs](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/docs) フォルダーにサンプル記事の Markdown ファイルがあります📄

🖼️ [img](https://github.com/xtr-hub/typora-onelight-theme/tree/onelight/onelight/img) フォルダーにテーマの背景画像が含まれています。不要な場合は直接削除して構いません。

---

## 7. デモ画像の自動取得

本リポジトリには、**Typora 公式テーマツールキット `html-preview`** をベースにしたスクリーンショットツールが用意されており、ライト／ダークテーマのプレビュー画像を自動生成できます。公式のプレビューページを直接使用するため、独自に Markdown レンダラーを実装する必要がなく、Typora やデスクトップを操作することもありません。

```bash
cd tools/demo-shots
npm install
npm run shots
```

初回実行時に公式ツールキットが自動的に取得されます。生成結果はデフォルトで `docs/img/preview/` に保存されます。詳細な使用方法と制限事項については [tools/demo-shots/README.md](tools/demo-shots/README.md) をご覧ください。

---

## 8. テーマ設定ページと静的デプロイ

ビジュアル設定ページでは、ライト／ダークテーマのリアルタイムプレビュー、アクセントカラー、タイポグラフィ、角丸の調整、ローカル画像や URL による背景およびスタンプ画像のカスタマイズ、配置やサイズを調整できます。設定内容は JSON としてエクスポートでき、再インポートすることも可能です。

まず本リポジトリ版のテーマをインストールした上で、リポジトリのルートディレクトリでローカルプレビューを起動します。

```bash
node tools/theme-configurator/serve.mjs
```

`http://127.0.0.1:4173/tools/theme-configurator/` にアクセスします。Typora の「設定 → 外観」（または「環境設定 → 外観」）からテーマフォルダーを開き、Web ページ上でそのフォルダーを選択して保存します。あるいは CSS をダウンロードして手動で配置することも可能です。Typora は `onelight.user.css` と `onelight-dark.user.css` を読み込み、再起動またはテーマの切り替え後に反映されます。Web ページから直接保存した場合、ファイル内にすでに存在する他のカスタム CSS は保持されます。

Web サイト自体は完全な静的サイトです。`node tools/theme-configurator/build.mjs` を実行後、`dist/` を公開ディレクトリとして静的ホスティングサービスにデプロイでき、バックエンドを実行する必要はありません。`dist/` は生成物であるためリポジトリにはコミットされません。フォルダーへの直接保存には、File System Access API をサポートするブラウザーおよび HTTPS または localhost 環境が必要です。その他の環境では CSS をダウンロードして手動でインストールしてください。

リポジトリ内にはすでに GitHub Pages ワークフローが用意されています。リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択すると、`onelight` ブランチへのプッシュ時に自動的にビルドおよびデプロイが行われます。デプロイ状況と Web サイトの URL は Actions ワークフローの実行ログで確認できます。

詳細な説明は [tools/theme-configurator/README.md](tools/theme-configurator/README.md) を参照してください。
