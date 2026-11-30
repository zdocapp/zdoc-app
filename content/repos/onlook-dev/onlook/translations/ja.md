<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>デザイナーのための開発者ツール</strong>
    <br />
    Onlook は、デザイナーがコードで卓越した体験を作り上げるための無料・ローカルファーストのエディタです
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ 今すぐダウンロード </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">サンフランシスコでエンジニアとデザイナーを採用中！</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# コードのためのオープンソース・ビジュアルファーストなキャンバス

クリエイティブな作業のために設計されたキャンバス上で、AI とともにウェブサイト、プロトタイプ、デザインを制作できます。実際のアプリがライブで動作する様子を見ながら視覚的に仕上げ、コードの記述は自分のエージェントに任せられます。Figma、V0、Replit Agent、Base 44、Webflow などのオープンソース代替ツールです。

## Onlook を選ぶ理由

- 🎨 **デザインのために構築。** Onlook はデザイナー向けのオープンソース開発者ツールです。実際のアプリをキャンバス上でライブ表示しながらアイデアを並べて検討し、ターミナルではなく視覚的にインターフェースを形作れます。ローカルのフォントやアセットを使って、アプリ、ウェブサイト、ポスター、グラフィックなどをデザインできます。
- 🤖 **自分のエージェントを持ち込める。** 独自モデルは同梱していません。すでにお持ちの Claude Code または ChatGPT/Codex アカウントを接続すれば、そのエージェントがプロジェクト内で直接作業を行います。MCP コネクタでさらに多くのツールを接続し、クリエイティブなワークフローに必要なコンテキストをすべて取り込めます。複数のリポジトリやページにまたがるデザインタスクも同時に進められます。
- 📁 **実際のリポジトリで動作。** Onlook はマシン上の任意の Git リポジトリを開き、プロジェクト自身の開発サーバーを起動します。そのため、デザインしているのは後から作り直す必要があるモックアップではなく、実際のプロダクトそのものです。
- 🖥️ **ローカルファーストのデスクトップアプリ。** Onlook はお使いのコンピューター上で動作します。コードはローカルに留まり、ソースからのビルドに Onlook アカウント、クラウドキー、`.env` ファイルは不要です。
- 📤 **作ったものをそのまま共有。** アーティファクトを単体で完結する HTML、PNG、JPEG、または PDF としてエクスポートし、引き継ぎ・レビュー・公開に活用できます。
- 🧡 **オープンソース。** Apache 2.0 ライセンス。コードを読み、フォークし、自由にカスタマイズできます（どのようにカスタマイズしたかぜひ教えてください！）。

## Onlook でできること

- [x] 実際のコードベース上でデザイン
  - [x] 無限キャンバス上にライブアプリを表示
  - [x] モバイル・タブレット・デスクトップのフレームを並べて表示
  - [x] 安全な worktree コピーにより元のフォルダを変更しない
  - [x] 複数プロジェクトをタブで並行作業
- [x] 自分のエージェントとデザイン
  - [x] お持ちの Claude Code または ChatGPT/Codex プランを利用
  - [x] キャンバス上の任意の要素について質問
  - [x] エージェントがキャンバスを自動で整理（バリエーション、状態、フロー）
  - [x] キャンバス上に参考画像を配置
- [x] スケッチと共有
  - [x] リポジトリ外で素早く HTML スケッチを作れる Artifacts
  - [x] HTML、PDF、PNG、JPEG へのエクスポート
- [x] そのままリリース
  - [x] GitHub リポジトリをインポート
  - [x] ゼロから新しいコードベースを作成
  - [x] チェックからマージまでワンクリックでプルリクエストを作成

## はじめに
🖥️ [デスクトップアプリをダウンロード](https://www.onlook.com/install)（推奨）– Onlook を最も早く使い始める方法です。

* macOS（Apple Silicon · Intel x64）→ [ダウンロード](https://www.onlook.com/install)
* Windows（x64）→ [ダウンロード](https://www.onlook.com/install)
* Linux – 現在 Linux 向けビルドは公開しておらず、需要を確認している段階です。[Linux ウェイトリスト](https://www.onlook.com/waitlist?os=linux)に登録すると、最新情報をメールでお知らせします。

🧑‍💻 ソースからビルド – [SOURCE_BUILD.md](SOURCE_BUILD.md) では Mac での Onlook のビルドと実行方法を解説しています。Onlook アカウントやクラウドキーは不要です。

## 仕組み

1. **プロジェクトを開く。** コンピューター上の任意の Git リポジトリを Onlook に指定するか、インポートします。コードは元の場所のまま保持されます。
2. **Onlook がアプリを起動。** ターミナルから起動するのと同じように、プロジェクト自身の開発サーバーをローカルで起動します。
3. **キャンバス上でライブ表示。** 実行中のアプリがオープンキャンバス上のフレームに表示されるため、ページ、画面サイズ、アイデアを並べて確認できます。
4. **エージェントとデザイン。** チャットで作りたい内容を伝えます。Onlook が接続済みの Claude Code または ChatGPT/Codex アカウントにリクエストを渡し、エージェントがリポジトリ内の実際のファイルを編集します。
5. **更新をリアルタイムで確認。** 開発サーバーのリロードに合わせて変更がキャンバスに反映され、Git がすべての変更履歴を記録します。
6. **成果物を共有。** アーティファクトを単体の HTML、PNG、JPEG、または PDF としてエクスポートできます。

Onlook はプロジェクト自身のツールチェーンでアプリを実行するため、開発サーバーがサポートするあらゆる Web フレームワークや言語で動作します。

## ワークフローの例

1. プロジェクトページ左上の「New Draft」ボタンをクリックして、新しい空のプロジェクトを開始します。
2. 画面右下の入力ボックスに、Onlook でデザインしたい内容を入力します。
3. エージェントからの確認質問に答え、ビルドが完了するのを待ちます。
4. 個別のフレームをクリックして後続プロンプトのコンテキストに指定するか、特定の要素をダブルクリックしてインラインチャットを開き、AI にその要素の編集を指示します。
5. 同僚と共有する準備ができるまで、1 つまたは複数のデザインに対してさらにアイデアを指示します。
6. 共有したいフレームを選択し、エクスポート用の Artifact に変換するようエージェントに依頼します。
7. フレーム右上のエクスポートボタンから、アーティファクトを HTML/CSS または PNG としてエクスポートします。
8. エクスポートしたアーティファクトを Slack、メール、または任意のメッセージツールに貼り付けて共有します。


## 技術スタック

| レイヤー | スタック |
|---|---|
| デスクトップ | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/)（デザインシステム）· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| あなたのプロジェクト | リポジトリを直接操作する [Git](https://git-scm.com/) · 開発サーバーとシェルを実行する [node-pty](https://github.com/microsoft/node-pty) |
| ツールチェーン | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · 利用状況アナリティクス（[利用データ](#usage-data)を参照） |
| エクスポート | HTML · PNG & JPEG（[Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)） · PDF（[Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)） & [pdf-lib](https://pdf-lib.js.org/) |


## コントリビューション

より良くするための提案がある場合は、リポジトリをフォークしてプルリクエストを作成してください。[未解決の Issue](https://github.com/onlook-dev/onlook/issues) を確認することもできます。

手順と行動規範については [CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

セキュリティ上の問題を報告する場合は、公開 Issue を立てずに [SECURITY.md](SECURITY.md) に従ってください。

#### コントリビューター

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## お問い合わせ

- お問い合わせ：[Discord](https://discord.gg/hERDfFZCsH) - [メール](mailto:contact@onlook.com)
- 最新情報：[Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- プロジェクト：[https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- ウェブサイト：[https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## 以前のバージョンの Onlook をお探しですか？

- **Onlook v1（Web）：** ブラウザ版はこのリポジトリの [`v1` ブランチ](https://github.com/onlook-dev/onlook/tree/v1) にあります。
- **Onlook Desktop（Electron、初代）：** 最初のデスクトップ版は [onlook-dev/desktop](https://github.com/onlook-dev/desktop) にあります。

## 利用データ

Onlook はアプリの改善に役立てるため、製品の利用状況アナリティクスを収集しています。公式ダウンロード版ではデフォルトで有効になっており、ソースからのビルドでは最初に確認が表示されます。設定からオフにできるほか、`STUDIO_TELEMETRY=0` を設定すればテレメトリなしで実行・ビルドできます。詳細は[プライバシーポリシー](https://www.onlook.com/privacy-policy)をご覧ください。

## ライセンス

Onlook のソースコードは Apache 2.0 ライセンスの下で配布されています。詳細は [LICENSE](LICENSE) をご覧ください。

このライセンスはソースコードを対象としており、本リポジトリ内のすべてのアセットを対象とするものではありません。Onlook のアイコンは Iconists による [Central Icons](https://iconists.co/central) を使用しています。これらは Onlook 自社製品向けにライセンスされており、フォークには適用されません。Onlook のブランドマーク、DMG アート、サウンドも対象外です。対象範囲およびフォーク時に差し替える必要がある素材については [ASSETS.md](ASSETS.md) を、サードパーティの表記については [NOTICE](NOTICE) を参照してください。

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
