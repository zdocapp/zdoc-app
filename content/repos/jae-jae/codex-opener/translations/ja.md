<div align="center">
  <img src="images/screenshot.png" alt="スクリーンショット">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

現在のプロジェクトをワンクリックで [Codex](https://github.com/openai/codex) デスクトップアプリで開くためのボタンを追加する VS Code 拡張機能です。

> 🌟 **おすすめ**: [OllaMan](https://ollaman.com/) - 高機能な Ollama AI モデルマネージャー。

## 機能

- エディターのタイトルバーにワンクリックボタンを追加
- Codex ウィンドウを自動的にアクティブ化（アプリが起動していない場合でも動作）
- macOS、Windows、Linux に対応
- 設定不要

## インストール

### Marketplace から

VS Code 拡張機能マーケットプレイスで **「Codex Opener」** を検索するか、以下をクリックしてください：

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Releases から

[Releases](https://github.com/jae-jae/codex-opener/releases) から最新の `.vsix` ファイルをダウンロードしてインストールします：

```bash
code --install-extension codex-opener-*.vsix
```

## 動作要件

- [Codex CLI](https://github.com/openai/codex) がインストールされていること
- [Codex Desktop](https://github.com/openai/codex) がインストールされていること

## 使い方

1. VS Code でフォルダーまたはワークスペースを開く
2. エディターのタイトルバー（右上）にある Codex アイコンをクリックする
3. プロジェクトが Codex Desktop で開きます

## 設定

| 設定項目 | デフォルト値 | 説明 |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | codex CLI 実行ファイルのパス |

## ライセンス

MIT
