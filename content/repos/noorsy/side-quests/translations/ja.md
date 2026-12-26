<a name="top"></a>
<h1 align="center">
  <img src="docs/banner.svg" width="100%" alt="Side Quests：できれば自分でやりたくない作業をエージェントに任せよう。">
</h1>

<div align="center">

こんにちは、Noor です 👋 プロダクトマネジメントや起業の歩みの中で、私は何度も同じ壁にぶつかってきました。そのたびに、その課題を乗り越えるための Claude Code 向け既製スキルを作ってきました。ローンチ、マーケティング、グロース、予測まで、皆さんもそのまま使えるようにここにまとめています。

**無料・オープンソース。** 1 行でインストール、1 文で実行できます。

[🚀 今すぐ実行](#-run-one-now) · [📂 すべての Side Quests](#-browse-all-side-quests) · [📦 アプリ](#-apps) · [➕ 自分のアイデアを追加](#-add-a-side-quest)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/noorsy/side-quests">Deutsch</a> | 
<a href="https://zdoc.app/es/noorsy/side-quests">Español</a> | 
<a href="https://zdoc.app/fr/noorsy/side-quests">Français</a> | 
<a href="https://zdoc.app/ja/noorsy/side-quests">日本語</a> | 
<a href="https://zdoc.app/ko/noorsy/side-quests">한국어</a> | 
<a href="https://zdoc.app/pt/noorsy/side-quests">Português</a> | 
<a href="https://zdoc.app/ru/noorsy/side-quests">Русский</a> | 
<a href="https://zdoc.app/zh/noorsy/side-quests">中文</a>

</div>

## 注目の Side Quests

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="launch-video/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/pile.gif" alt="ローンチ動画：積み上がった課題をプロダクトが一気に解消する様子"></a><br>
      <a href="launch-video/"><sub><b>Launch Video</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="product-walkthrough/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/walkthrough.gif" alt="ズーム・クリックマーカー・字幕付きの Web アプリ解説動画"></a><br>
      <a href="product-walkthrough/"><sub><b>Product Walkthrough / Tutorials</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://github.com/noorsy/foresight"><img src="docs/foresight-card.svg" alt="Foresight が各レコードに確率、ランク帯、主な根拠を付与する様子"></a><br>
      <a href="https://github.com/noorsy/foresight"><sub><b>Foresight</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 今すぐ実行

Claude Code でコレクションを追加し、使いたい Side Quest をインストールします：

```
/plugin marketplace add noorsy/side-quests
/plugin install launch-video@side-quests
```

あとは次のように頼むだけです：*「make a launch video for mysite.com」*（mysite.com のローンチ動画を作って）

セットアップはこれだけです。Side Quest が依存するものもすべて一緒にインストールされます。

[skills](https://www.skills.sh) インストーラーを使いたい場合は、このコマンドでこのリポジトリ内の Side Quests を追加できます：

```
npx skills add noorsy/side-quests
```

動画系・記事系のスキルには Clapper プラグインも必要ですが、この方法では自動インストールされません。追加方法はスキル実行時に案内されます。

## 📂 すべての Side Quests を見る

### 🎬 プロダクトを伝える

*ローンチ、デモ、ヘルプページ、新メンバー向けのオンボーディング用に、作ったものをわかりやすく伝える動画や記事を作成します。*

*   [🚀 Launch Video](launch-video/) - プロダクトの Web サイトから 30〜60 秒のローンチ動画を生成するスキルです。たとえばサイトの URL を渡すだけで、サイト内容を読み取り、フック・課題・解決策のストーリーを執筆し、ブランド独自のカラー・フォント・ロゴを使ったアニメーションシーンを音楽や効果音付きで組み上げます。プロダクトローンチ、告知投稿、トップページに活用できます<br><img src="https://img.shields.io/badge/product_launch-475569?style=for-the-badge" alt="product launch"> <img src="https://img.shields.io/badge/product_hunt_launch_demo-475569?style=for-the-badge" alt="product hunt launch demo"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">
*   [🧭 Product Walkthrough / Tutorials](product-walkthrough/) - Web アプリを録画し、ナレーション付きの動画（プロダクト全体のウォークスルーや特定タスクのチュートリアル）に仕上げるスキルです。たとえばアプリの URL と「チームメンバーを招待する方法」を指定して自分でログインすると、手順を自動で見つけて録画し、音声・ズーム・クリックマーカー・字幕・チャプターを自動で追加します。オンボーディング、ヘルプドキュメント、デモに最適です<br><img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/help_docs-475569?style=for-the-badge" alt="help docs"> <img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Clueso-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Clueso"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde"> <img src="https://img.shields.io/badge/Supademo-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Supademo"> <img src="https://img.shields.io/badge/Arcade-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Arcade"> <img src="https://img.shields.io/badge/Trupeer-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Trupeer">
*   [📝 Help Articles / How-to Guides](help-articles/) - Web アプリ内の操作について、各ステップに枠線・番号付きスクリーンショットを添えたヘルプ記事、ハウツーガイド、変更履歴、リリースノート、トレーニングガイドを作成するスキルです。たとえばアプリの URL と「チームメンバーを招待する方法」を指定して自分でログインすると、手順を見つけて録画し、画面上で実際に起きた操作から記事を書き上げます。仕様書やメモを渡せば、背景・制約事項・次のステップも補完します。ヘルプセンター、オンボーディング、リリースノートに活用できます<br><img src="https://img.shields.io/badge/help_center-475569?style=for-the-badge" alt="help center"> <img src="https://img.shields.io/badge/documentation-475569?style=for-the-badge" alt="documentation"> <img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/release_notes-475569?style=for-the-badge" alt="release notes"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Scribe-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Scribe"> <img src="https://img.shields.io/badge/Tango-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Tango"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde">
*   [🎙️ Polish Recording](https://github.com/noorsy/polish-recording) - 自分の声が入った画面録画を、ローカル環境のまま洗練された動画に仕上げるスキルです。たとえば「polish ~/Desktop/demo.mov」と指示するだけで、フィラー（「えー」「あの」など）や無音をカットし、話し言葉を整えてクリックのタイミングに合わせて明瞭な音声で再収録し、クリックで画面の一部が変化した箇所をズームしてアプリを美しいフレームに収めます。アップロードは一切不要で、文字起こしも音声生成もローカルで完結します。自分で録画したデモ、プロダクトアップデート、チュートリアルに最適です。英語のみ対応、録画時間は最大 15 分まで<br><img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/tutorials-475569?style=for-the-badge" alt="tutorials"> <img src="https://img.shields.io/badge/product_updates-475569?style=for-the-badge" alt="product updates"> <img src="https://img.shields.io/badge/runs_locally-475569?style=for-the-badge" alt="runs locally"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">

### 📣 見つけてもらう

*ユーザーがすでに同種のツールを探している場所を見つけ出し、プロダクトを届けます。*

*   [🔎 Competitor Mentions](competitor-mentions/) - 競合製品に言及しているページや「best tools to X」で上位表示されているページを網羅的に探し、次に取るべきアクション別に整理するスキルです。たとえば自社プロダクトと「Loom」を指定すると、Google を検索して各ページを読み込み、無関係なものを除外したうえで、掲載を依頼すべき代替ツール一覧、返信すべきスレッド、コメントすべき動画、売り込むべき著者などをまとめたシートを作成します。被リンク獲得、レビュー、掲載依頼に役立ちます。ご自身の [Serper](https://serper.dev) キーが必要です<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/outreach-475569?style=for-the-badge" alt="outreach"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   [🗂️ Directory Submissions](directory-submissions/) - ディレクトリサイト、レビューサイト、ツールまとめにプロダクトを登録するスキルです。Web サイトから登録用キットを作成し、各ディレクトリの条件（無料・有料、ログイン要否、CAPTCHA、バッジ要件）を事前確認したうえで、ブラウザ上から 1 件ずつ登録を進め、すべての結果を共有シートに記録します。無料掲載のみ対応し、パスワード入力や CAPTCHA はユーザーに引き継ぎます<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/listings-475569?style=for-the-badge" alt="listings"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   💬 Reddit Replies - あなたのプロダクトのようなツールを探しているスレッドを見つけ、あなたの語り口で役立つ返信案を作成します。*近日公開*<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/community-475569?style=for-the-badge" alt="community">

### 🔮 予測モデル

*自社の過去データから学習して次の結果を予測し、どこに時間を使うべきかを判断します。*

*   [🎯 Foresight](https://github.com/noorsy/foresight) - 過去のレコードを読み込ませることで、過去に最も良い結果をもたらしたパターンや属性を学習し、新しいレコードの結果を予測するスキルです。たとえば昨年のアカウント一覧と支払い実績（支払った／支払わなかった）を渡せば、新規アカウントごとの支払い確率を算出してくれます。支払い可能性が高いアカウントを最優秀の担当者に振り分け、グループごとに戦略を変えることも可能です。また、深掘りする価値の高い重要アカウントとその理由も可視化します<br><img src="https://img.shields.io/badge/intelligence-475569?style=for-the-badge" alt="intelligence"> <img src="https://img.shields.io/badge/prediction-475569?style=for-the-badge" alt="prediction"> <img src="https://img.shields.io/badge/account_penetration-475569?style=for-the-badge" alt="account penetration"> <img src="https://img.shields.io/badge/collections-475569?style=for-the-badge" alt="collections"> <img src="https://img.shields.io/badge/sales-475569?style=for-the-badge" alt="sales"> <img src="https://img.shields.io/badge/churn-475569?style=for-the-badge" alt="churn">

## 📦 アプリ

*スキルではなく、自分で実行するフル機能のオープンソースアプリです。それぞれ独立したリポジトリで管理されています。*

*   [🌐 Clapper Browser](https://github.com/TryClapper/clapper-browser) - 自分のマシン上で動かせる、AI エージェント向けのオープンソース・クラウドブラウザです。1 台のサーバー上で多数の実 Chrome ブラウザをそれぞれ独立した厳格なコンテナ内で実行し、シンプルな API の背後にまとめます。エージェントはローカルの Chrome に接続するのと同じように Playwright で接続できます。ログイン、ワンタイムコード、CAPTCHA に遭遇すると、人間宛にライブビューのリンクが発行され、自分のタブで操作を完了すればエージェントが処理を再開します。従量課金は不要で、ブラウザデータが自社マシンの外に出ることもありません。プロダクトの自動画面録画、自動テストや QA、Web アプリ内で動作する AI エージェントに活用できます<br><img src="https://img.shields.io/badge/ai_agents-475569?style=for-the-badge" alt="ai agents"> <img src="https://img.shields.io/badge/browser_automation-475569?style=for-the-badge" alt="browser automation"> <img src="https://img.shields.io/badge/screen_recording-475569?style=for-the-badge" alt="screen recording"> <img src="https://img.shields.io/badge/testing_and_QA-475569?style=for-the-badge" alt="testing and QA"> <img src="https://img.shields.io/badge/self_hosted-475569?style=for-the-badge" alt="self hosted"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Browserbase-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browserbase"> <img src="https://img.shields.io/badge/Steel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Steel"> <img src="https://img.shields.io/badge/Browser_Use-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browser Use"> <img src="https://img.shields.io/badge/Kernel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Kernel">

## 🧩 Side Quest とは

Side Quest は、1 つの仕事に対して 1 つの成果物を返す小さなスキルです。各スキルは専用のフォルダを持ち、以下のファイルで構成されます：

| ファイル | 役割 |
|---|---|
| `SKILL.md` | エージェントが従う指示書 |
| `README.md` | 得られる成果物、前提条件、頼み方の説明 |
| `.claude-plugin/plugin.json` | 単体でインストール可能にするための定義 |

一部の Side Quest は意図的に薄く設計されており、ユーザーと要件を整理したうえで、重い処理は自動インストールされるフル機能アプリに引き継ぎます。

## ➕ 自分のアイデアを追加

Side Quest のアイデアがありますか？どんな指示を入力し、どんな成果物が欲しいかを Issue で教えてください。動画に限らず、どんなテーマでも歓迎します。

## 📄 ライセンス

[MIT](LICENSE)。Clapper Open Source、Foresight、Polish Recording は、それぞれのリポジトリで独自のライセンスが適用されています。

<p align="right"><a href="#top">トップへ戻る ↑</a></p>
