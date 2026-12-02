<h1 align="center">
<img src=".\src-tauri\icons\128x128.png"/>
</h1>

<h1 align='center'>Live Subtitles - 실시간 자막</h1>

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
  한국어 | 
  <a href="https://zdoc.app/pt/caolib/live-subtitles">Português</a> | 
  <a href="https://zdoc.app/ru/caolib/live-subtitles">Русский</a> 
</p>

---

[sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)의 ASR 모델을 기반으로 실시간 자막 인식을 수행하는 실시간 자막 도구입니다.

[](https://github.com/user-attachments/assets/40597985-8de4-4954-9a42-c47031b5e95a)

## 사용법

애플리케이션을 다운로드하여 설치합니다. 용량을 줄이기 위해 애플리케이션 자체에는 모델이 번들되어 있지 않으며, 애플리케이션 설치 디렉터리에 빈 `models` 폴더가 있으므로 다운로드한 모델을 해당 폴더에 넣으면 됩니다.

모델 다운로드:

- [사전 학습된 모델 목록](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/index.html)

- [모델 릴리스 페이지](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

예를 들어 이 [중국어 언어 모델](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-zh-xlarge-int8-2025-06-30.tar.bz2)을 다운로드하여 모델 파일을 애플리케이션의 `models` 디렉터리에 압축 해제한 다음, 앱 트레이 아이콘을 클릭해 설정 화면을 열고 `models` 디렉터리를 지정하면 다음과 유사한 디렉터리 구조로 자동 인식됩니다.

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

## 개발

사전 요구 사항:

- Rust 환경
- Node.js 환경

프로젝트를 클론한 후 루트 디렉터리에서 원하는 패키지 매니저로 다음을 실행하세요:

```bash
pnpm i
pnpm start
```

## 감사의 글

- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 음성 인식 모델 지원
- [TMSpeech](https://github.com/jxlpzqc/TMSpeech) 참고 구현
