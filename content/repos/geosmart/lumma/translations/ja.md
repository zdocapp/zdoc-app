<div align="center">
<p align="center">
  <img src="assets/icon/icon.svg" style="width: 50%; height: auto;">
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://www.readme-i18n.com/geosmart/lumma?lang=en) |
[中文](https://www.readme-i18n.com/geosmart/lumma?lang=zh) |
[Español](https://www.readme-i18n.com/geosmart/lumma?lang=es) |
[Deutsch](https://www.readme-i18n.com/geosmart/lumma?lang=de) |
[français](https://www.readme-i18n.com/geosmart/lumma?lang=fr) |
[Português](https://www.readme-i18n.com/geosmart/lumma?lang=pt) |
[Русский](https://www.readme-i18n.com/geosmart/lumma?lang=ru) |
[日本語](https://www.readme-i18n.com/geosmart/lumma?lang=ja) |
[한국어](https://www.readme-i18n.com/geosmart/lumma?lang=ko)

</div>

---

# Lumma：AI ネイティブな Q&A 形式の日記アプリ

<div align="center">
  <strong>日々を記録し、問いを通じて考える；心に感じるものは、自ずと答えを得る。</strong>
</div>

> 日々の記録をつけるのが好きで、ナレッジベースには Obsidian を使っていますが、Android 版 Obsidian の操作感はあまり良くなく、AI プラグインも重すぎるため、記録用に Lumma という日記アプリを開発しました。
> Android 側では Markdown 形式でローカルに保存され、WebDAV や Obsidian プラグインを通じてサーバーへ同期し、その後 PC 側と同期できます。

## 機能スクリーンショット

<div align="center">
  <img src="docs/screenshots/v1.0.0/home.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/chat.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/summary.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_detail.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/diary_list.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/diary_mode.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_llm.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_prompt.jpg" width="200">
</div>
<div align="center">
  <img src="docs/screenshots/v1.0.0/summary_prompt.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/setting_qa.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/sync.jpg" width="200">
  <img src="docs/screenshots/v1.0.0/theme.jpg" width="200">
</div>

## 使い方
現在の私の使い方は以下のとおりです：
1. スマートフォン側で `Lumma` にて `WeChat 音声入力` を使って日記の内容を記録する；
2. `Webdav` プラグインまたは `Obsidian クライアント` でクラウドへ同期する；
3. `PC 版 Obsidian` で Lumma の日記内容を同期する；
4. 週次まとめでタグごとに日記内容を集計・統計する

## 主な機能

### 日記モード

- **タイムライン記述（Q&A）**：AI に依存せず、いつでも記録可能
- **AI チャット（Chat）**：友人のように対話し、内面の気持ちを AI と自由に語り合う

### AI 機能

- 主要な各種大規模言語モデル（LLM）の接続に対応
- Q&A 形式の日記と要約を自動生成
- タイトルと分類タグをインテリジェントに抽出
- カスタムプロンプトおよび対話スタイルに対応

### データ同期
- すべての記録をローカルに Markdown 形式で永続化
- WebDAV クラウド同期に対応
- Advanced URI を通じた Obsidian 自動同期のトリガーに対応
