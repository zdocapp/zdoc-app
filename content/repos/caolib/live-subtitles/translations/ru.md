<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Субтитры в реальном времени</h1>

<p align="center">
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/total?labelColor=grey&color=blue" alt="Downloads"/>
  <img src="https://img.shields.io/github/v/release/caolib/live-subtitles?labelColor=grey&color=red" alt="Release"/>
  <img src="https://img.shields.io/github/stars/caolib/live-subtitles" alt="Stars"/>
  <img src="https://img.shields.io/github/downloads/caolib/live-subtitles/latest/total" alt="Latest Downloads"/>
  <img src="https://img.shields.io/github/license/caolib/live-subtitles" alt="License"/>
</p>

<p align="center">
  <a href="https://zdoc.app/zh/caolib/live-subtitles">简体中文</a> |
  <a href="https://zdoc.app/en/caolib/live-subtitles">English</a> | 
  <a href="https://zdoc.app/de/caolib/live-subtitles">Deutsch</a> | 
  <a href="https://zdoc.app/es/caolib/live-subtitles">Español</a> | 
  <a href="https://zdoc.app/fr/caolib/live-subtitles">français</a> | 
  <a href="https://zdoc.app/ja/caolib/live-subtitles">日本語</a> | 
  <a href="https://zdoc.app/ko/caolib/live-subtitles">한국어</a> | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  Русский 
</p>

---

Инструмент для субтитров в реальном времени, выполняющий распознавание живых субтитров на основе модели ASR от [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Использование

Скачайте и установите приложение. Чтобы уменьшить размер, приложение не включает встроенные модели; в каталоге установки приложения есть пустая папка `models`, куда вы можете поместить скачанные модели.

Загрузка моделей:

- [Список предобученных моделей](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Страница релизов моделей](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

Например, скачайте эту [модель китайского языка](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2), распакуйте файлы модели в каталог `models` приложения, затем нажмите на значок приложения в трее, чтобы открыть интерфейс настроек, и укажите каталог `models` для автоматического распознавания со структурой каталогов, аналогичной следующей:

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

## Разработка

Предварительные требования:

- Окружение Rust
- Окружение Node.js

После клонирования проекта выполните в корневом каталоге с помощью предпочитаемого пакетного менеджера:

```bash
pnpm i
pnpm start
```

## Благодарности

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Поддержка моделей распознавания речи
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Справочная реализация
