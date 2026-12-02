<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Legendas em tempo real</h1>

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
  Português | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

Uma ferramenta de legendas em tempo real que realiza reconhecimento de legendas ao vivo com base no modelo ASR do [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Uso

Baixe e instale o aplicativo. Para reduzir o tamanho, o aplicativo em si não inclui modelos empacotados. Há uma pasta `models` vazia no diretório de instalação do aplicativo onde você pode colocar os modelos baixados.

Download de modelos:

- [Lista de modelos pré-treinados](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Página de lançamentos de modelos](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

Por exemplo, baixe este [modelo de idioma chinês](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2), extraia os arquivos do modelo no diretório `models` do aplicativo e clique no ícone da bandeja do aplicativo para abrir a interface de configurações e configurar o diretório `models` para reconhecimento automático, com uma estrutura de diretórios semelhante à abaixo:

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

## Desenvolvimento

Pré-requisitos:

- Ambiente Rust
- Ambiente Node.js

Após clonar o projeto, execute no diretório raiz usando seu gerenciador de pacotes preferido:

```bash
pnpm i
pnpm start
```

## Agradecimentos

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Suporte a modelos de reconhecimento de fala
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Implementação de referência
