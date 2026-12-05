<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI: 나만의 하드웨어에서 실행하는 나만의 AI. 나와 팀을 위한 에이전트, 문서 및 모든 종류의 모델. 선글라스를 쓴 LocalAI 라마 마스코트." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="최신 릴리스"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT 라이선스"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="LocalAI Discord 참여하기"></a>
</p>

<p align="center">
<a href="https://localai.io/">문서</a> |
<a href="#quick-start">빠른 시작</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">블로그</a>
</p>

**LocalAI**는 사용자의 자체 머신에서 채팅, 이미지, 음성, 비디오용 오픈 모델을 실행합니다. API는 OpenAI 및 Anthropic 형식을 지원합니다. 팀은 그 위에서 채팅, 파일, 문서를 활용할 수 있으며, 어시스턴트가 코드를 작성하고 실행할 수도 있습니다. 노트북, 서버, 컨테이너 또는 Kubernetes에서 실행되며, 분산 모드를 통해 여러 머신에 모델을 분산할 수 있습니다. GPU가 없어도 실행되지만 GPU가 있으면 더 빠릅니다.

- **채팅, 에이전트, Projects 및 팀**: 도구, [MCP](https://localai.io/docs/features/mcp/) 서버, 파일, Knowledge 컬렉션 및 스킬을 사용하는 채팅과 저장된 에이전트. [Projects](https://localai.io/docs/features/projects/)는 하나의 작업을 중심으로 채팅, 파일, 노트, 에이전트를 묶어줍니다. 팀을 위한 사용자, 역할, 할당량 및 공유 폴더(개발 빌드).
- **애드온**: 관리자가 라이브러리에서 Office, Sandbox, Tables, 채팅 앱, 메일, 캘린더 등의 애드온을 설치할 수 있습니다.
- **모든 종류의 모델을 하나의 API로**: 텍스트, 비전, 음성-텍스트 변환(STT), 텍스트-음성 변환(TTS), 이미지, 비디오, 음악 및 사운드, 임베딩, 리랭킹을 80개 이상의 백엔드와 함께 OpenAI 및 Anthropic 형식(ElevenLabs 호환 TTS 및 사운드 생성 포함)으로 제공합니다. 각 백엔드는 독립된 이미지로 제공되며 모델에 필요할 때만 가져옵니다.
- **내 하드웨어에서 실행**: NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson 또는 CPU 전용 환경 지원. 서버, 모델, 파일 모두 사용자의 머신에 안전하게 유지됩니다.

![LocalAI는 API, 채팅 및 에이전트, 파일, 컬렉션, 팀 공유, 모델 갤러리 및 에이전트 도구용 MCP 클라이언트/서버를 갖춘 작은 코어입니다. 한쪽에는 llama.cpp, vLLM, MLX, whisper.cpp 같은 백엔드가 연결되고, 다른 쪽에는 Office, Sandbox, Tables, 채팅 앱 같은 애드온이 연결됩니다. CPU, NVIDIA, AMD, Intel, Apple Silicon, Vulkan에서 실행됩니다.](docs/static/images/diagrams/composable-core.png)

[Ettore Di Giacinto](https://github.com/mudler)가 제작하고 [LocalAI 팀](#team)이 유지보수합니다.

## 빠른 시작

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="macOS용 다운로드 (DMG, Apple Silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Linux용 다운로드 (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Linux용 다운로드 (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Windows용 다운로드 (설치 프로그램, x64, 실험적)"></a>
</p>

위 버튼으로 최신 릴리스의 데스크톱 앱을 다운로드할 수 있습니다. 다른 설치 방법은 [LocalAI 설치](https://localai.io/docs/start/install/)를 참고하세요.

**스크립트** (Linux 및 Apple Silicon macOS): 머신에 맞는 릴리스 바이너리를 다운로드하고 릴리스 체크섬과 대조하여 검증합니다.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

이 스크립트는 프로그램을 설치만 하고 실행하지는 않으며, `local-ai`로 서버를 시작합니다. 모델을 바로 실행하려면 이름을 지정하세요. 예를 들어 `local-ai run gemma-4-e2b-it-qat-q4_0`은 CPU용 소형 Google Gemma 4 모델입니다(다운로드 크기 4.3 GB: 모델 3.35 GB, 이미지 프로젝터 0.99 GB).

**컨테이너** (Docker Compose): compose 파일은 모델, 백엔드, 설정 및 데이터를 명명된 볼륨에 저장합니다.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**데스크톱 앱**: macOS와 Linux(Windows는 실험적)에서 서버를 자동으로 설치, 업데이트, 시작 및 중지하고 전용 창에서 웹 인터페이스를 표시합니다. 위의 다운로드 버튼을 사용하세요. 자세한 내용은 [데스크톱 앱 가이드](https://localai.io/docs/start/install/desktop/)를 참고하세요.

설치 스크립트와 `latest` 이미지는 5.0.0 버전을 제공합니다.

이후 `http://localhost:8080`을 여세요. 컨테이너를 업그레이드하려면 `docker compose pull && docker compose up -d`를 실행합니다. 더 많은 설치 방법과 `docker run` 및 Podman 명령어는 [컨테이너 문서](https://localai.io/docs/start/install/containers/)를 확인하세요.

<details>
<summary>GPU 이미지 (NVIDIA, AMD, Intel, Vulkan)</summary>

`docker-compose.yaml`에서 `image`를 아래 태그 중 하나로 변경하고 사용하는 GPU 블록의 `#` 주석을 제거하세요. `docker run`을 사용할 때는 아래 플래그를 적용하고 데이터를 유지하려면 [컨테이너 문서](https://localai.io/docs/start/install/containers/#quick-start)의 `-v` 옵션을 추가하세요.

```bash
# NVIDIA, CUDA 13
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-gpu-nvidia-cuda-13

# NVIDIA, CUDA 12
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-gpu-nvidia-cuda-12

# NVIDIA Jetson ARM64 (CUDA 12, for AGX Orin and similar)
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-nvidia-l4t-arm64

# NVIDIA Jetson ARM64 (CUDA 13, for DGX Spark)
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-nvidia-l4t-arm64-cuda-13

# AMD (ROCm)
docker run -ti --name local-ai -p 8080:8080 --device=/dev/kfd --device=/dev/dri localai/localai:latest-gpu-hipblas

# Intel (oneAPI)
docker run -ti --name local-ai -p 8080:8080 --device=/dev/dri/card1 --device=/dev/dri/renderD128 localai/localai:latest-gpu-intel

# Vulkan
docker run -ti --name local-ai -p 8080:8080 --device=/dev/dri localai/localai:latest-gpu-vulkan
```

LocalAI가 GPU를 자동으로 감지하여 일치하는 백엔드를 다운로드합니다. 자세한 내용은 [GPU 가속](https://localai.io/docs/models/gpu-acceleration/)을 참고하세요.

</details>

모델 불러오기:

```bash
# From the model gallery (list it with `local-ai models list` or on the Models page of the web UI)
local-ai run gemma-4-e2b-it-qat-q4_0
# From Hugging Face
local-ai run huggingface://TheBloke/phi-2-GGUF/phi-2.Q8_0.gguf
# From the Ollama OCI registry
local-ai run ollama://gemma:2b
# From a standard OCI registry (for example Docker Hub)
local-ai run oci://localai/phi-2:latest
```

터미널에서 실행 중인 서버와 대화하려면 다른 셸에서 내장 에이전트를 시작하세요. 상태를 변경하는 작업이 있을 때마다 승인을 요청합니다. [터미널 에이전트](https://localai.io/docs/features/terminal-agent/) 문서를 참고하세요.

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

더 자세한 내용은 [빠른 시작 가이드](https://localai.io/docs/start/quickstart/)에서 확인하세요.

## 주요 기능

| 영역 | 제공 기능 |
|---|---|
| [채팅](https://localai.io/docs/features/chats/) | 서버가 보관하는 대화, 도구·[MCP](https://localai.io/docs/features/mcp/)·스킬·파일을 활용하는 저장된 에이전트, 트리거, 채팅 앱 |
| [애드온](https://localai.io/docs/addons/) | Office, Sandbox, Tables, 채팅 앱, 메일, 캘린더 등을 라이브러리에서 설치해 서버와 함께 실행 |
| [텍스트 생성](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [등 다양한 엔진](https://localai.io/docs/models/compatibility-table/), [OpenAI 호환 도구 API](https://localai.io/docs/api/openai-functions/) 및 [제약 문법(constrained grammars)](https://localai.io/docs/models/capabilities/text/constrained_grammars/) 지원 |
| 음악 및 사운드 | `/v1/sound-generation`으로 텍스트 프롬프트에서 음악과 효과음 생성. [텍스트-오디오 변환](https://localai.io/docs/models/capabilities/audio/text-to-audio/) 참고 |
| 음성 | [텍스트-오디오 변환](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [오디오-텍스트 변환](https://localai.io/docs/models/capabilities/audio/audio-to-text/), 음성 활동 감지(Silero-VAD) 및 음성 대 음성용 [Realtime API](https://localai.io/docs/api/openai-realtime/) |
| 이미지, 비디오 및 비전 | [이미지 생성](https://localai.io/docs/models/capabilities/vision/image-generation/), [비디오 생성](https://localai.io/docs/models/capabilities/vision/video-generation/), [Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/) 및 [객체 탐지](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| 검색 | [임베딩](https://localai.io/docs/models/capabilities/text/embeddings/) 및 [리랭커](https://localai.io/docs/models/capabilities/text/reranker/) |
| 운영 | API 키 인증, 사용자 할당량 및 역할, [분산 모드](https://localai.io/docs/administration/distributed-mode/)(PostgreSQL + NATS) 및 [P2P](https://localai.io/docs/administration/p2p/) |
| 모델 및 백엔드 | [Hugging Face 모델](https://localai.io/docs/models/) 및 백엔드를 즉시 설치/제거할 수 있는 [백엔드 갤러리](https://localai.io/docs/models/backends/), 통합 웹 UI 제공 |

LocalAI는 80개 이상의 백엔드를 지원합니다. 하드웨어 가속은 NVIDIA(CUDA 12 및 13), AMD(ROCm), Intel(oneAPI/SYCL), Apple Silicon(Metal), Vulkan, NVIDIA Jetson(L4T)을 지원합니다. [백엔드 및 모델 호환성 표](https://localai.io/docs/models/compatibility-table/)를 확인하세요.

## 자체 개발 백엔드

대부분의 백엔드는 llama.cpp나 vLLM 같은 업스트림 엔진을 래핑합니다. 그중 18개는 추론 시 Python 없이 동작하는 네이티브 C, C++, GGML 엔진으로 직접 작성했습니다.

| 백엔드 | 설명 |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | 텍스트 생성용 vLLM의 처음부터 작성한 C++20 포트: paged KV cache, continuous batching, prefix caching, safetensors + GGUF 로딩, 엔진 수준 구조화 출력, CPU/CUDA/Metal/Vulkan 지원. MiniMax-H3 통합 비디오+오디오 생성도 지원 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | NVIDIA NeMo Parakeet ASR(tdt/ctc/rnnt/hybrid)의 C++/GGML 포트, 캐시 인식 스트리밍 전사 지원 |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | OpenMOSS MOSS-Transcribe-Diarize의 C++/GGML 포트: 단일 패스에서 장문 전사, 화자 분리 및 타임스탬프 생성 통합 처리 |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | OpenMOSS MOSS-TTS 제품군의 C++/GGML 포트: MOSS-Audio-Tokenizer 신경망 코덱을 통한 참조 오디오 음성 복제 기반 TTS(MOSS-TTS-Local v1.5, 48 kHz 스테레오) |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | NVIDIA Magpie TTS Multilingual 357M의 C++/GGML 포트: 단일 GGUF에 NanoCodec 신경망 코덱과 토크나이저/G2P를 내장한 5개 음성, 9개 이상 언어의 22.05 kHz 모노 TTS |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | CED 오디오 태깅 모델의 C++/GGML 포트: REST 및 실시간 인식을 위한 Realtime API 기반 음향 이벤트 분류(527클래스 AudioSet) |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Python 화자 인식 백엔드를 대체하는 화자 인식 및 음성 분석(ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, wav2vec2 연령/성별/감정) |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | TTS(음성 복제) 및 화자 분리 포함 장문 ASR을 위한 Microsoft VibeVoice 네이티브 포트 |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | 네이티브 RF-DETR 객체 탐지 및 인스턴스 세그멘테이션 |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | 오픈 어휘 객체 탐지 및 시각적 그라운딩(LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Depth Anything 3 단안 메트릭 깊이 추정 및 카메라 포즈 추정 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Python insightface 백엔드를 대체하는 얼굴 탐지, 인식, 인구통계 분석 및 위변조 방지(SCRFD/ArcFace, YuNet/SFace) |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Mistral Timestral 시계열 예측: CPU에서 공변량을 활용한 분위수 예측 |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Microsoft TRELLIS.2의 C++/GGML 포트: 단일 이미지를 텍스처 3D 메시(PBR 머티리얼 포함 GLB)로 변환 |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | SOMA 및 SMPL 포즈 스트림을 활용한 실시간 인체 모션 캡처(CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | CPU 및 Vulkan 기반 C++/GGML 텍스트-모션 생성, 애니메이션 스켈레톤 GLB로 내보내기 |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | LocalAI의 PII 마스킹 계층을 구동하는 독립형 GGML PII/NER 토큰 분류 엔진 |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | 통합 음향 에코 제거, 노이즈 억제 및 잔향 제거 |

또한 팀은 메인 트리 내에 벡터 스토어 `local-store`를 포함하고 있으며, Mixture-of-Experts 모델의 구조적 희소성을 활용해 Q8_0 품질과 동등하거나 이를 능가하는 GGUF를 생성하는 텐서별·레이어별 양자화 레시피 [apex-quant](https://github.com/localai-org/apex-quant)를 유지보수하고 있습니다. 생성된 모델은 기본 llama.cpp에서 바로 실행됩니다.

## 최신 소식

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **2026년 11월**: **LocalAI 5.0**: Projects, macOS 및 Linux용 데스크톱 앱, Office 및 Sandbox 애드온, Files 페이지, 팀 공유 및 Pages. [릴리스 포스트](https://localai.io/blog/localai-5-0/) · [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **2026년 10월**: **LocalAI 4.12.1**: 사용자가 제공하는 URL 정책에 대한 보안 수정. 이제 모든 홉(hop)에서 리다이렉트 대상을 검사합니다. [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **2026년 10월**: **LocalAI 4.12.0**: 개편된 웹 UI, 스트리밍 음성 응답, `/v1/decisions` API를 통한 의사결정 라우팅, Studio 이미지 업스케일링 및 Qdrant 스토어. [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **2026년 10월**: **LocalAI 4.11.0**: 전사, 화자 라벨, 음향 감지를 포함한 오디오 씬. 또한 Decisions API(`/v1/systemone`), 모델 페일오버 체인, 서명된 OCI 갤러리 및 Kimodo 텍스트-애니메이션 변환 추가. [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **2026년 9월**: **LocalAI 4.10.0**: 플릿 운영 대시보드, 비공개 모델 소스용 단일 자격 증명 파일, 모델 지연 시간 및 처리량 측정을 위한 `local-ai benchmark`. [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **2026년 8월**: **LocalAI 4.9.0**: 기본 거부(deny-by-default) 인증, 선택적 채팅 컨텍스트 압축, 통합 모델 및 백엔드 관리, 오디오 포함 MiniMax-H3 비디오 생성. [릴리스 노트](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

이전 소식과 전체 릴리스 노트: [GitHub Releases](https://github.com/mudler/LocalAI/releases) 및 [블로그](https://localai.io/blog/).

## 리소스

- [문서](https://localai.io/) 및 [빠른 시작](https://localai.io/docs/start/quickstart/)
- [LLM 파인튜닝 가이드](https://localai.io/docs/models/training/fine-tuning/), [소스에서 빌드](https://localai.io/docs/contributing/build-from-source/) 및 [Kubernetes 설치](https://localai.io/docs/start/install/kubernetes/)
- [통합 및 커뮤니티 프로젝트](https://localai.io/docs/api/integrations/)
- [예제](https://github.com/mudler/LocalAI-examples), [실시간 음성 어시스턴트 데모](https://github.com/localai-org/localai-realtime-demo) 포함
- [기여 가이드](CONTRIBUTING.md) 및 [보안 정책](SECURITY.md)

## 팀

LocalAI는 소규모 핵심 팀과 폭넓은 기여자 커뮤니티가 함께 유지보수하고 있습니다.

- **[Ettore Di Giacinto](https://github.com/mudler)**: 원작자 및 프로젝트 리드
- **[Richard Palethorpe](https://github.com/richiejp)**: 메인테이너

코드를 기여하고, PR을 리뷰하고, 이슈를 제보하며, [Discord](https://discord.gg/uJAeKSAGDy)에서 사용자를 도와주시는 모든 분들께 진심으로 감사드립니다. 전체 목록은 [기여자 목록](https://github.com/mudler/LocalAI/graphs/contributors)을 확인하세요.

## 스폰서

[후원자 또는 스폰서](https://github.com/sponsors/mudler)가 되어 프로젝트를 지원해 주세요. CI 비용을 지원해 주는 스폰서들과 [GitHub](https://github.com/sponsors/mudler) 및 [buymeacoffee](https://buymeacoffee.com/mudler)에 이름을 올린 개인 후원자 여러분께 깊이 감사드립니다. [drikster80](https://github.com/drikster80)님께 특별한 감사를 전합니다.

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## 라이선스

MIT. LocalAI는 [Ettore Di Giacinto](https://github.com/mudler/)가 제작하고 [LocalAI 팀](#team)이 유지보수합니다. LocalAI 이름, 로고 및 마스코트 아트워크는 MIT 라이선스에 포함되지 않으며 모든 권리는 보호됩니다. 사용 가능 범위는 [BRAND-USAGE.md](BRAND-USAGE.md)를 참고하세요.

<details>
<summary>인용 및 감사의 글</summary>

```
@misc{localai,
  author = {Ettore Di Giacinto},
  title = {LocalAI: the open source AI engine},
  year = {2026},
  publisher = {GitHub},
  journal = {GitHub repository},
  howpublished = {\url{https://github.com/mudler/LocalAI}},
}
```

LocalAI는 커뮤니티의 훌륭한 소프트웨어들의 도움 없이는 만들어질 수 없었습니다: [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper), 그리고 [exo](https://github.com/exo-explore/exo)(MLX 분산 자동 병렬 샤딩).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="기여자" />
</a>
