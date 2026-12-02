<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Echtzeit-Untertitel</h1>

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
  Deutsch | 
  <a href="https://zdoc.app/es/caolib/live-subtitles">Español</a> | 
  <a href="https://zdoc.app/fr/caolib/live-subtitles">français</a> | 
  <a href="https://zdoc.app/ja/caolib/live-subtitles">日本語</a> | 
  <a href="https://zdoc.app/ko/caolib/live-subtitles">한국어</a> | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

Ein Echtzeit-Untertitel-Tool, das Live-Untertitelerkennung basierend auf dem ASR-Modell von [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) durchführt.

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Verwendung

Laden Sie die Anwendung herunter und installieren Sie sie. Um die Dateigröße zu reduzieren, sind keine Modelle in der Anwendung selbst gebündelt. Im Installationsverzeichnis der Anwendung befindet sich ein leerer Ordner `models`, in den Sie die heruntergeladenen Modelle ablegen können.

Modell-Downloads:

- [Liste vortrainierter Modelle](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Modell-Release-Seite](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

Laden Sie beispielsweise dieses [chinesische Sprachmodell](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2) herunter, entpacken Sie die Modelldateien in das Verzeichnis `models` der Anwendung, klicken Sie dann auf das Tray-Symbol der Anwendung, um die Einstellungen zu öffnen, und konfigurieren Sie das Verzeichnis `models` für die automatische Erkennung mit einer ähnlichen Verzeichnisstruktur wie unten:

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

## Entwicklung

Voraussetzungen:

- Rust-Umgebung
- Node.js-Umgebung

Führen Sie nach dem Klonen des Projekts im Stammverzeichnis die folgenden Befehle mit Ihrem bevorzugten Paketmanager aus:

```bash
pnpm i
pnpm start
```

## Danksagungen

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Unterstützung für Spracherkennungsmodelle
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Referenzimplementierung
