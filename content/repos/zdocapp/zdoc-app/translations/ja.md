<div align="center">

# zdoc.app

**オープンソース GitHub リポジトリ向けの無料・クリーンな 9 言語 README 翻訳 — 毎日自動同期。**

[公式サイト](https://zdoc.app) · [リポジトリを追加（30秒）](https://zdoc.app/en/add) · [GitHub Trending](https://zdoc.app/en/trending) · [Issue から申請](https://github.com/zdocapp/zdoc-app/issues/new?template=submit-repo.yml)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/zdocapp/zdoc-app) | 
[Español](https://zdoc.app/es/zdocapp/zdoc-app) | 
[Français](https://zdoc.app/fr/zdocapp/zdoc-app) | 
[日本語](https://zdoc.app/ja/zdocapp/zdoc-app) | 
[한국어](https://zdoc.app/ko/zdocapp/zdoc-app) | 
[Português](https://zdoc.app/pt/zdocapp/zdoc-app) | 
[Русский](https://zdoc.app/ru/zdocapp/zdoc-app) | 
[中文](https://zdoc.app/zh/zdocapp/zdoc-app)

</div>

---

## メンテナーが zdoc.app を選ぶ理由

- **リポジトリを一切汚さない** — リポジトリと git 履歴をクリーンに保てます。管理すべき `README_xx.md` ファイルも、レビューが必要な煩雑な翻訳 PR も、設定すべき CI シークレットも不要です。
- **毎日の差分同期** — 上流の `README.md` の更新を正確な `git diff` で毎日追跡し、変更された箇所のみを更新するため、既存訳の一貫性が保たれます。
- **無料のリアルタイム読者アナリティクス** — すべてのプロジェクトページにリアルタイムの多言語 UV/PV ダッシュボードが付属しており、世界中の読者がどの言語圏から訪れているか（`简体中文`、`日本語`、`한국어`、`Español` など）を一目で把握できます。
- **LLM フレンドリーな Markdown** — 読者や AI ツールは整形済みの翻訳 Markdown をワンクリックでコピー（`Copy page for LLMs`）したり、`.md` ファイルを直接ダウンロードしたり、ChatGPT でページを開いたりできます。
- **オープンで検証可能な品質** — すべての翻訳ファイル、厳格な静的検証チェック、および更新差分は、この公開リポジトリ上で透明に管理されています。

## 仕組みと品質保証

```text
Upstream README Commit ──▶ Exact git diff ──▶ Coding Agent Harness ──▶ Strict Static Gate ──▶ Global Edge (zdoc.app)
```

一般的な README 翻訳ボットの多くは、Markdown を機械的にチャンク分割して壊れやすいプレースホルダーを差し込み、文脈を切り離した状態で生の LLM API を呼び出してから結合します。その結果、ドキュメント全体の文脈が失われたり、複雑な HTML やテーブルが崩れたり、専門用語の訳揺れが頻発したりします。

**zdoc.app は根本的に異なるアプローチを採用しています：**

- **生の API チャンク分割ではなく Coding Agent Harness** — テキストを人工的に分割・再結合するのではなく、zdoc は `README.md` 全体に対して **Coding Agent** を直接実行します。ファイル全体の文脈とネイティブなファイル編集ツールを活用することで、単発の API 呼び出しよりもはるかに高い精度でトーン、技術的正確性、ドキュメント構造を保った翻訳を実現します。
- **`git diff` によるピンポイントな差分更新** — 上流の README が更新されても、zdoc がドキュメント全体を不必要に再翻訳することはありません。正確な `git diff` を解析し、変更された段落・見出し・テーブル行のみを更新することで、確立済みの翻訳品質を安定して維持します。
- **構造と専門用語の厳格な保持** — フェンス付きコードブロック、インラインコード、CLI コマンド、ファイルパス、バッジ、HTML レイアウト（`<details>`、`<picture>`、`<table>`）、GitHub Callouts（`[!NOTE]`、`[!TIP]`、`[!WARNING]` など）、およびリポジトリ固有の `preserve_terms` を厳格に保持します。相対リンクや画像はビルド時に自動解決されるため、リンク切れは発生しません。
- **決定論的なゼロ警告品質ゲート** — どの更新も公開前にすべての言語ファイルが `validate.mjs --strict` を **0 エラー・0 警告** で通過する必要があります。ソースコミット SHA の一致、コードフェンスの開閉バランス、URL の 1:1 完全一致（改変・欠落ゼロ）、GitHub Callouts の数、対象言語の文字体系の整合性、途中切れ防止、さらに AI の前置きやプレースホルダー残骸が一切含まれないことを自動検証します。

## 組み込みの読者アナリティクス

どの地域や言語の読者が実際にドキュメントを読んでいるかを可視化します。トラッキングスクリプトの埋め込みやアカウント設定は不要で、収録されたすべてのリポジトリに自動で提供されます：

<p align="center">
  <img src="./docs/assets/reader-analytics-preview.png" alt="リアルタイムのオンライン読者数、30日間の多言語推移、言語別内訳を表示する zdoc.app 読者アナリティクスダッシュボード" width="780" />
</p>

## 対応言語（9 言語）

`English` · `简体中文` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português` · `Русский`

## zdoc.app を活用している注目プロジェクト

| リポジトリ | スター数 | ライブプレビュー（全 8 翻訳言語） |
| --- | :---: | --- |
| [`Significant-Gravitas/AutoGPT`](https://github.com/Significant-Gravitas/AutoGPT) | ![Stars](https://img.shields.io/github/stars/Significant-Gravitas/AutoGPT?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Significant-Gravitas/AutoGPT) · [日本語](https://zdoc.app/ja/Significant-Gravitas/AutoGPT) · [한국어](https://zdoc.app/ko/Significant-Gravitas/AutoGPT) · [Español](https://zdoc.app/es/Significant-Gravitas/AutoGPT) · [Français](https://zdoc.app/fr/Significant-Gravitas/AutoGPT) · [Deutsch](https://zdoc.app/de/Significant-Gravitas/AutoGPT) · [Português](https://zdoc.app/pt/Significant-Gravitas/AutoGPT) · [Русский](https://zdoc.app/ru/Significant-Gravitas/AutoGPT) |
| [`Shubhamsaboo/awesome-llm-apps`](https://github.com/Shubhamsaboo/awesome-llm-apps) | ![Stars](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/Shubhamsaboo/awesome-llm-apps) · [日本語](https://zdoc.app/ja/Shubhamsaboo/awesome-llm-apps) · [한국어](https://zdoc.app/ko/Shubhamsaboo/awesome-llm-apps) · [Español](https://zdoc.app/es/Shubhamsaboo/awesome-llm-apps) · [Français](https://zdoc.app/fr/Shubhamsaboo/awesome-llm-apps) · [Deutsch](https://zdoc.app/de/Shubhamsaboo/awesome-llm-apps) · [Português](https://zdoc.app/pt/Shubhamsaboo/awesome-llm-apps) · [Русский](https://zdoc.app/ru/Shubhamsaboo/awesome-llm-apps) |
| [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos) | ![Stars](https://img.shields.io/github/stars/shiyu-coder/Kronos?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/shiyu-coder/Kronos) · [日本語](https://zdoc.app/ja/shiyu-coder/Kronos) · [한국어](https://zdoc.app/ko/shiyu-coder/Kronos) · [Español](https://zdoc.app/es/shiyu-coder/Kronos) · [Français](https://zdoc.app/fr/shiyu-coder/Kronos) · [Deutsch](https://zdoc.app/de/shiyu-coder/Kronos) · [Português](https://zdoc.app/pt/shiyu-coder/Kronos) · [Русский](https://zdoc.app/ru/shiyu-coder/Kronos) |
| [`lfnovo/open-notebook`](https://github.com/lfnovo/open-notebook) | ![Stars](https://img.shields.io/github/stars/lfnovo/open-notebook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/lfnovo/open-notebook) · [日本語](https://zdoc.app/ja/lfnovo/open-notebook) · [한국어](https://zdoc.app/ko/lfnovo/open-notebook) · [Español](https://zdoc.app/es/lfnovo/open-notebook) · [Français](https://zdoc.app/fr/lfnovo/open-notebook) · [Deutsch](https://zdoc.app/de/lfnovo/open-notebook) · [Português](https://zdoc.app/pt/lfnovo/open-notebook) · [Русский](https://zdoc.app/ru/lfnovo/open-notebook) |
| [`rustfs/rustfs`](https://github.com/rustfs/rustfs) | ![Stars](https://img.shields.io/github/stars/rustfs/rustfs?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/rustfs/rustfs) · [日本語](https://zdoc.app/ja/rustfs/rustfs) · [한국어](https://zdoc.app/ko/rustfs/rustfs) · [Español](https://zdoc.app/es/rustfs/rustfs) · [Français](https://zdoc.app/fr/rustfs/rustfs) · [Deutsch](https://zdoc.app/de/rustfs/rustfs) · [Português](https://zdoc.app/pt/rustfs/rustfs) · [Русский](https://zdoc.app/ru/rustfs/rustfs) |
| [`topoteretes/cognee`](https://github.com/topoteretes/cognee) | ![Stars](https://img.shields.io/github/stars/topoteretes/cognee?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/topoteretes/cognee) · [日本語](https://zdoc.app/ja/topoteretes/cognee) · [한국어](https://zdoc.app/ko/topoteretes/cognee) · [Español](https://zdoc.app/es/topoteretes/cognee) · [Français](https://zdoc.app/fr/topoteretes/cognee) · [Deutsch](https://zdoc.app/de/topoteretes/cognee) · [Português](https://zdoc.app/pt/topoteretes/cognee) · [Русский](https://zdoc.app/ru/topoteretes/cognee) |
| [`onlook-dev/onlook`](https://github.com/onlook-dev/onlook) | ![Stars](https://img.shields.io/github/stars/onlook-dev/onlook?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/onlook-dev/onlook) · [日本語](https://zdoc.app/ja/onlook-dev/onlook) · [한국어](https://zdoc.app/ko/onlook-dev/onlook) · [Español](https://zdoc.app/es/onlook-dev/onlook) · [Français](https://zdoc.app/fr/onlook-dev/onlook) · [Deutsch](https://zdoc.app/de/onlook-dev/onlook) · [Português](https://zdoc.app/pt/onlook-dev/onlook) · [Русский](https://zdoc.app/ru/onlook-dev/onlook) |
| [`BuilderIO/gpt-crawler`](https://github.com/BuilderIO/gpt-crawler) | ![Stars](https://img.shields.io/github/stars/BuilderIO/gpt-crawler?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/BuilderIO/gpt-crawler) · [日本語](https://zdoc.app/ja/BuilderIO/gpt-crawler) · [한국어](https://zdoc.app/ko/BuilderIO/gpt-crawler) · [Español](https://zdoc.app/es/BuilderIO/gpt-crawler) · [Français](https://zdoc.app/fr/BuilderIO/gpt-crawler) · [Deutsch](https://zdoc.app/de/BuilderIO/gpt-crawler) · [Português](https://zdoc.app/pt/BuilderIO/gpt-crawler) · [Русский](https://zdoc.app/ru/BuilderIO/gpt-crawler) |
| [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval) | ![Stars](https://img.shields.io/github/stars/confident-ai/deepeval?style=flat-square&label=%E2%98%85) | [中文](https://zdoc.app/zh/confident-ai/deepeval) · [日本語](https://zdoc.app/ja/confident-ai/deepeval) · [한국어](https://zdoc.app/ko/confident-ai/deepeval) · [Español](https://zdoc.app/es/confident-ai/deepeval) · [Français](https://zdoc.app/fr/confident-ai/deepeval) · [Deutsch](https://zdoc.app/de/confident-ai/deepeval) · [Português](https://zdoc.app/pt/confident-ai/deepeval) · [Русский](https://zdoc.app/ru/confident-ai/deepeval) |
| [`HuLaSpark/HuLa`](https://github.com/HuLaSpark/HuLa) | ![Stars](https://img.shields.io/github/stars/HuLaSpark/HuLa?style=flat-square&label=%E2%98%85) | [English](https://zdoc.app/en/HuLaSpark/HuLa) · [日本語](https://zdoc.app/ja/HuLaSpark/HuLa) · [한국어](https://zdoc.app/ko/HuLaSpark/HuLa) · [Español](https://zdoc.app/es/HuLaSpark/HuLa) · [Français](https://zdoc.app/fr/HuLaSpark/HuLa) · [Deutsch](https://zdoc.app/de/HuLaSpark/HuLa) · [Português](https://zdoc.app/pt/HuLaSpark/HuLa) · [Русский](https://zdoc.app/ru/HuLaSpark/HuLa) |

## 30 秒でリポジトリを追加

1. **[zdoc.app/en/add](https://zdoc.app/en/add)**（または **[zdoc.app/zh/add](https://zdoc.app/zh/add)**）を開き、`owner/repo` を入力します — 元 README の言語はスニペットから自動で除外され、全対応言語または任意の言語のみを選択できます。
2. 生成された Markdown または HTML 形式の言語バーを `README.md` の先頭に貼り付け、デフォルトブランチにプッシュします。
3. **リンクを検証して登録申請** をクリックします（または追加したばかりの zdoc リンクをクリックするだけでも構いません） — 検証が完了すると、手動で Issue フォームを入力しなくてもリポジトリが自動でキューに登録され、毎日の定期バッチで翻訳が公開されます（通常 24 時間以内に反映されます）。

## よくある質問（FAQ）

**zdoc がリポジトリに PR を作成したりファイルを追加したりすることはありますか？**  
いいえ。zdoc はリポジトリへ一切書き込みを行わず、翻訳 PR を作成することもありません。GitHub App のインストールやトークンの設定も不要です。`README.md` に `zdoc.app` への言語バーを追加するだけで利用できます。

**本当に無料ですか？**  
はい。公開されているオープンソースリポジトリであれば、アカウント登録・ペイウォール・クレジットカード不要で 100% 無料で利用できます。

**更新はどのように同期されますか？1 行編集しただけで README 全体が再翻訳されますか？**  
zdoc は収録済みリポジトリを毎日チェックします。`README.md` に変更があると正確な `git diff` を算出し、変更された箇所だけにピンポイントな差分編集を適用するため、未変更のセクションはそのまま維持されます。

**コードブロック、相対画像パス、バッジ、複雑な HTML が崩れることはありませんか？**  
ありません。コードブロック、インラインコード、HTML 属性、バッジ、GitHub Callouts は厳格に保持され、相対リンクや画像は対象リポジトリ向けに自動で解決されます。また、すべての更新は公開前に `validate.mjs --strict` を 0 エラー・0 警告で通過することが必須となっています。

**特定の言語だけを選んだり、ブランド名や専門用語を保護したりできますか？**  
はい。[zdoc.app/en/add](https://zdoc.app/en/add) で全対応言語または必要な言語のみを選択でき、zdoc は README に埋め込まれた言語に自動で合わせます。特定のブランド名や専門用語を翻訳せず保持したい場合（`preserve_terms`）は、申請時に記載するか、いつでも Issue でお知らせください。

**プロジェクトの読者アナリティクスはどうやって確認しますか？**  
トラッキングスクリプトやアカウントは不要です。プロジェクトの任意の `zdoc.app` ページを開き、ページ下部の **多言語トレンドを見る** をクリックすると、リアルタイムのオンライン読者数および言語別の 7 日間・30 日間トラフィックを確認できます。

**翻訳の問題を報告したり、掲載を取りやめたりするにはどうすればよいですか？**  
すべての翻訳ファイルはこのリポジトリで公開されています。表現の改善提案があれば、お気軽に Issue の作成や PR の送信をお寄せください。掲載を取りやめたい場合は、`README.md` から zdoc リンクを削除するだけで完了します。ロックインは一切ありません。
