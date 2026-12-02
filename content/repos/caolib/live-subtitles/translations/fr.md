<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - Sous-titres en temps réel</h1>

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

Un outil de sous-titrage en temps réel qui effectue la reconnaissance de sous-titres en direct basée sur le modèle ASR de [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## Utilisation

Téléchargez et installez l'application. Pour réduire la taille, l'application elle-même n'embarque aucun modèle. Un dossier vide `models` se trouve dans le répertoire d'installation de l'application où vous pouvez placer les modèles téléchargés.

Téléchargement de modèles :

- [Liste des modèles pré-entraînés](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [Page des versions de modèles](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

Par exemple, téléchargez ce [modèle de langue chinoise](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2), extrayez les fichiers du modèle dans le répertoire `models` de l'application, puis cliquez sur l'icône de la barre d'état de l'application pour ouvrir l'interface des paramètres et configurer le répertoire `models` pour une reconnaissance automatique, avec une arborescence similaire à celle ci-dessous :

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

## Développement

Prérequis :

- Environnement Rust
- Environnement Node.js

Après avoir cloné le projet, exécutez dans le répertoire racine avec votre gestionnaire de paquets préféré :

```bash
pnpm i
pnpm start
```

## Remerciements

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) Prise en charge des modèles de reconnaissance vocale
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) Implémentation de référence
