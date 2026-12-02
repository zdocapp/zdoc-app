<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - リアルタイム字幕</h1>

<p align="center">
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/total?labelColor=grey&color=blue" alt="Downloads"/>
  <img src="https://img.shields.io/github/v/release/caolib/live-subtitles?labelColor=grey&color=red" alt="Release"/>
  <img src="https://img.shields.io/github/stars/caolib/live-subtitles" alt="Stars"/>
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/latest/total" alt="Latest Downloads"/>
  <img src="https://img.shields.io/github/license/caolib/live-subtitles" alt="License"/>
</p>

<p align="center">
  简体中文 |
  <a href="https://zdoc.app/en/caolib/live-subtitles">English</a> | 
  <a href="https://zdoc.app/de/caolib/live-subtitles">Deutsch</a> | 
  <a href="https://zdoc.app/es/caolib/live-subtitles">Español</a> | 
  <a href="https://zdoc.app/fr/caolib/live-subtitles">français</a> | 
  <a href="https://zdoc.app/ja/caolib/live-subtitles">日本語</a> | 
  <a href="https://zdoc.app/ko/caolib/live-subtitles">한국어</a> | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

[sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) の ASR モデルに基づいてリアルタイム字幕認識を行うリアルタイム字幕ツールです。

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## 使い方

アプリケーションをダウンロードしてインストールします。ファイルサイズを小さくするため、アプリ自体にはモデルが同梱されていません。アプリのインストールディレクトリに空の `models` フォルダがあり、ダウンロードしたモデルをそのフォルダに配置できます。

モデルのダウンロード：

- [事前学習済みモデル一覧](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [モデルリリースページ](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

例えば、この[中国語言語モデル](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2)をダウンロードし、モデルファイルをアプリの `models` ディレクトリに展開してから、アプリのトレイアイコンをクリックして設定画面を開き、`models` ディレクトリを指定すると自動的に認識されます。ディレクトリ構造は以下のようになります。

```
├── models
│   ├── sherpa-onnx-streaming-zipformer-zh-int8-2025-06-30
│   │   ├── decoder.onnx
│   │   ├── encoder.int8.onnx
│   │   ├── joiner.int8.onnx
│   │   ├── README.md
│   │   ├── test_wavs
│   │   │   ├── 0.wav
│   │   │   ├── 1.wav
│   │   │   └── 8k.wav
│   │   └── tokens.txt
```

![image-20251206174756043](https://s2.loli.net/2025/12/06/9b3MISCVzyOG5sk.png)

## 開発

前提条件：

- Rust 環境
- Node.js 環境

プロジェクトをクローンした後、ルートディレクトリでお好みのパッケージマネージャーを使用して以下を実行します：

```bash
pnpm i
pnpm start
```

## 謝辞

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 音声認識モデルのサポート
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) 参考実装
