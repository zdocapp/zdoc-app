<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# 繁体字→簡体字（Simplified Chinese Converter）

Web ページ上の繁体字をワンクリックで簡体字に変換するスクリプトです。[https://api.zhconvert.org/convert](https://api.zhconvert.org/convert) をベースに実装されています。

## 機能概要
- Web ページ上のすべての可視テキストノードを走査し、繁体字を簡体字へ一括変換します。
- ユーザースクリプトメニューからのワンクリック変換に対応しています。
- Web ページの元の構造を維持したまま、テキスト内容のみを置換します。

## インストール方法
1. [Tampermonkey](https://www.tampermonkey.net/) や [Violentmonkey](https://violentmonkey.github.io/) などのユーザースクリプトマネージャーをインストールします。
2. 本リポジトリの `simplified-chinese-converter.user.js` ファイルをダウンロードします。
3. スクリプトマネージャーで新規スクリプトを作成し、内容を貼り付けて保存します。

## 使い方
- スクリプトをインストール後、ブラウザ右上のスクリプトメニューをクリックして「简」を選択すると、現在のページの繁体字をすべてワンクリックで簡体字に変換できます。
- （任意）フローティングボタンが必要な場合は `addBtn();` のコメントアウトを解除してください。

## 主な仕組み
- `TreeWalker` を使用して Web ページのすべての可視テキストノードを走査し、`<script>`、`<style>`、`<code>` などのタグ内の内容を除外します。
- すべてのテキストを連結して [ZhConvert API](https://api.zhconvert.org/convert) に送信し変換します。
- 変換後の簡体字テキストを元の順序どおりページに書き戻します。

## 注意事項
- 現在のページ内容にのみ適用され、Web ページのソースファイルは変更されません。
- サードパーティ API に依存しているため、API が利用できない場合は変換できません。

## ライセンス
MIT
