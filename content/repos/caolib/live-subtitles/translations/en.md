<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Real-Time Subtitles</h1>

<p align="center">
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/total?labelColor=grey&color=blue" alt="Downloads"/>
  <img src="https://img.shields.io/github/v/release/caolib/live-subtitles?labelColor=grey&color=red" alt="Release"/>
  <img src="https://img.shields.io/github/stars/caolib/live-subtitles" alt="Stars"/>
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/latest/total" alt="Latest Downloads"/>
  <img src="https://img.shields.io/github/license/caolib/live-subtitles" alt="License"/>
</p>

<p align="center">
  <a href="https://zdoc.app/zh/caolib/live-subtitles">简体中文</a> |
  English | 
  <a href="https://zdoc.app/de/caolib/live-subtitles">Deutsch</a> | 
  <a href="https://zdoc.app/es/caolib/live-subtitles">Español</a> | 
  <a href="https://zdoc.app/fr/caolib/live-subtitles">français</a> | 
  <a href="https://zdoc.app/ja/caolib/live-subtitles">日本語</a> | 
  <a href="https://zdoc.app/ko/caolib/live-subtitles">한국어</a> | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

A real-time subtitle tool that performs live subtitle recognition based on the ASR model of [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Usage

Download and install the application. To reduce file size, the application itself does not bundle models. There is an empty `models` folder in the application's installation directory where you can place the downloaded models.

Model downloads:

- [Pretrained models list](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Model releases page](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

For example, download this [Chinese language model](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2), extract the model files into the application's `models` directory, then click the application tray icon to open the settings interface and configure the `models` directory for automatic recognition, with a directory structure similar to the following:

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

## Development

Prerequisites:

- Rust environment
- Node.js environment

After cloning the project, run the following in the root directory using your preferred package manager:

```bash
pnpm i
pnpm start
```

## Acknowledgements

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Speech recognition model support
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Reference implementation
