<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Subtítulos en tiempo real</h1>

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
  Español | 
  <a href="https://zdoc.app/fr/caolib/live-subtitles">français</a> | 
  <a href="https://zdoc.app/ja/caolib/live-subtitles">日本語</a> | 
  <a href="https://zdoc.app/ko/caolib/live-subtitles">한국어</a> | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

Una herramienta de subtítulos en tiempo real que realiza el reconocimiento de subtítulos en vivo basado en el modelo ASR de [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Uso

Descarga e instala la aplicación. Para reducir el tamaño, la aplicación no incluye modelos integrados. En el directorio de instalación de la aplicación hay una carpeta `models` vacía donde puedes colocar los modelos descargados.

Descarga de modelos:

- [Lista de modelos preentrenados](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Página de lanzamientos de modelos](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

Por ejemplo, descarga este [modelo de idioma chino](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2), descomprime los archivos del modelo en el directorio `models` de la aplicación y luego haz clic en el icono de la bandeja de la aplicación para abrir la interfaz de configuración y configurar el directorio `models` para el reconocimiento automático, con una estructura de directorios similar a la siguiente:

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

## Desarrollo

Requisitos previos:

- Entorno Rust
- Entorno Node.js

Después de clonar el proyecto, ejecuta en el directorio raíz usando tu gestor de paquetes preferido:

```bash
pnpm i
pnpm start
```

## Agradecimientos

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Soporte de modelos de reconocimiento de voz
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Implementación de referencia
