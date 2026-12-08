<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/GravityPoet/popclip-gemini-extension) | 
[English](https://zdoc.app/en/GravityPoet/popclip-gemini-extension) | 
[Español](https://zdoc.app/es/GravityPoet/popclip-gemini-extension) | 
[français](https://zdoc.app/fr/GravityPoet/popclip-gemini-extension) | 
[日本語](https://zdoc.app/ja/GravityPoet/popclip-gemini-extension) | 
[한국어](https://zdoc.app/ko/GravityPoet/popclip-gemini-extension) | 
[Português](https://zdoc.app/pt/GravityPoet/popclip-gemini-extension) | 
[Русский](https://zdoc.app/ru/GravityPoet/popclip-gemini-extension) | 
[中文](https://zdoc.app/zh/GravityPoet/popclip-gemini-extension)


# Gemini PopClip Extension

このバージョンは動作確認済みです。テキストを選択してアイコンをクリックすると、自動的に Gemini を開き、テンプレートを貼り付けます。

## 技術的な背景（URL プリフィルを使わない理由）

お使いの環境のせいではありません。現在、コンシューマー版 Gemini（`gemini.google.com`）では、URL パラメータ（`?q=` や `?prompt=` など）によるプロンプトの事前入力がネイティブでブロックされています。「遷移してワンクリックで入力」を実現するには、この機能を公式にネイティブサポートしている Google AI Studio へ直接切り替えるか、ローカル OS スクリプトやブラウザ拡張機能を使ってデータを強制的に入力する必要があります。

### 主な事実・判断基準

- コンシューマー側の防御機構：クロスサイトスクリプティング（XSS）攻撃の防止およびプラットフォームの悪用対策のため、Google は `gemini.google.com` において外部 URL パラメータを入力欄へ直接書き込むロジックを削除しました。未知のクエリパラメータが含まれている場合、ページ読み込み後に自動的に切り捨てられたり無視されたりすることがあります。
- 開発者向けの開放：Google AI Studio では開発者向けに URL プリフィル機能が維持されており、`?prompt=` による遷移と事前入力に対応しています。

## 使い方

1. `Gemini.popclipextz` をダウンロードしてインストールします。
2. 任意のアプリでテキストを選択し、Gemini アイコンをクリックします。
3. `https://gemini.google.com/u/1/app` が自動的に開きます。
4. 入力欄に以下のテンプレートが自動的に貼り付けられます：

```text
【原文】
<选中文本>

【问题】
```

5. `【问题】` の下に質問を入力して送信します。

## 動作仕様

- 入力ダイアログは表示されません。
- 自動送信は行いません。
- 自動貼り付けには macOS のアクセシビリティ権限（PopClip）が必要です。
- 自動貼り付けに失敗した場合でもテンプレートはクリップボードにコピーされているため、`Command+V` で手動貼り付けできます。
- PopClip の設定ウィンドウからトリガーを無効化できます（`excludedApps`）。

## ダウンロード

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## 公式ディレクトリ PR

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
