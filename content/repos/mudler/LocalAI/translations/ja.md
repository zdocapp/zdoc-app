<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI：自分のハードウェアで動かす自分専用の AI。エージェント、ドキュメント、あらゆる種類のモデルをあなたとチームのために。サングラスをかけた LocalAI のラマのマスコット。" width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Latest release"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT license"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Join the LocalAI Discord"></a>
</p>

<p align="center">
<a href="https://localai.io/">ドキュメント</a> |
<a href="#quick-start">クイックスタート</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">ブログ</a>
</p>

**LocalAI** は、チャット・画像・音声・動画向けのオープンモデルを手元のマシンで実行できるエンジンです。API は OpenAI および Anthropic 形式に対応しています。その上でチーム向けにチャット・ファイル・ドキュメント機能を備え、アシスタントはコードの記述や実行も行えます。ノート PC、サーバー、コンテナ、Kubernetes で動作し、分散モードにより複数マシンにモデルを分散配置できます。GPU は必須ではありませんが、GPU があればより高速に動作します。

- **チャット、エージェント、プロジェクト、チーム機能**：ツール、[MCP](https://localai.io/docs/features/mcp/) サーバー、ファイル、ナレッジコレクション、スキルを利用できるチャットと保存済みエージェント。[Projects](https://localai.io/docs/features/projects/) は 1 つの業務に関するチャット・ファイル・メモ・エージェントをまとめます。チーム向けのユーザー・ロール・クォータ・共有フォルダ機能も備えています（開発ビルド）。
- **アドオン**：管理者はライブラリから Office、Sandbox、Tables、チャットアプリ、メール、カレンダーなどのアドオンをインストールできます。
- **あらゆるモデルを 1 つの API で**：テキスト、ビジョン、音声認識、音声合成、画像、動画、音楽・効果音、埋め込み、リランキングを OpenAI および Anthropic 形式（ElevenLabs 互換の音声合成・効果音生成を含む）で提供し、80 以上のバックエンドに対応します。各バックエンドは独立したイメージとなっており、モデルが必要とする場合にのみ取得されます。
- **自分のハードウェアで完結**：NVIDIA、AMD、Intel、Apple Silicon、Vulkan、NVIDIA Jetson、または CPU のみで動作します。サーバー、モデル、ファイルはすべて自分のマシン内に留まります。

![LocalAI は API、チャットとエージェント、ファイル、コレクション、チーム共有、モデルギャラリー、エージェントツール用 MCP クライアント・サーバーを備えたコンパクトなコアです。片側には llama.cpp、vLLM、MLX、whisper.cpp などのバックエンド、もう片側には Office、Sandbox、Tables、チャットアプリなどのアドオンが接続されます。CPU、NVIDIA、AMD、Intel、Apple Silicon、Vulkan で動作します。](docs/static/images/diagrams/composable-core.png)

[Ettore Di Giacinto](https://github.com/mudler) によって開発され、[LocalAI チーム](#team) によってメンテナンスされています。

## クイックスタート

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Download for macOS (DMG, Apple silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Download for Windows (installer, x64, experimental)"></a>
</p>

上記ボタンから最新リリースのデスクトップアプリをダウンロードできます。その他のインストール方法は [LocalAI のインストール](https://localai.io/docs/start/install/) を参照してください。

**スクリプト**（Linux および Apple Silicon 版 macOS）：お使いのマシン向けリリースバイナリをダウンロードし、チェックサムを検証します。

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

スクリプトはインストールのみを行い起動はしません。`local-ai` でサーバーを起動します。モデルを直接実行するにはモデル名を指定します（例：CPU 向けの小型 Google Gemma 4 モデル `local-ai run gemma-4-e2b-it-qat-q4_0`、ダウンロードサイズは 4.3 GB：モデル本体 3.35 GB + 画像プロジェクター 0.99 GB）。

**コンテナ**（Docker Compose）：compose ファイルはモデル、バックエンド、設定、データを名前付きボリュームに保存します。

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**デスクトップアプリ**：サーバーのインストール・更新・起動・停止を自動で行い、専用ウィンドウで Web インターフェースを表示します（macOS / Linux 対応、Windows は実験的対応）。上のダウンロードボタンをご利用ください。詳細は [デスクトップアプリガイド](https://localai.io/docs/start/install/desktop/) を参照してください。

インストールスクリプトと `latest` イメージでは 5.0.0 が提供されます。

その後 `http://localhost:8080` を開きます。コンテナを更新するには `docker compose pull && docker compose up -d` を実行してください。その他のインストール方法や `docker run`・Podman コマンドは [コンテナ](https://localai.io/docs/start/install/containers/) にあります。

<details>
<summary>GPU イメージ（NVIDIA、AMD、Intel、Vulkan）</summary>

`docker-compose.yaml` の `image` を以下のいずれかのタグに変更し、お使いの GPU 向けブロックの `#` を外してください。`docker run` を使う場合は以下のフラグに加え、データを保持するために [コンテナ](https://localai.io/docs/start/install/containers/#quick-start) の `-v` オプションを追加します：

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

LocalAI が GPU を自動検出し、対応するバックエンドをダウンロードします。詳細は [GPU アクセラレーション](https://localai.io/docs/models/gpu-acceleration/) を参照してください。

</details>

モデルの読み込み：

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

稼働中のサーバーとターミナルから対話するには、別シェルで組み込みエージェントを起動します。状態を変更する操作の前には確認を求めます。詳細は [ターミナルエージェント](https://localai.io/docs/features/terminal-agent/) ドキュメントを参照してください。

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

詳細は [クイックスタート](https://localai.io/docs/start/quickstart/) をご覧ください。

## 主な機能

| 領域 | できること |
|---|---|
| [チャット](https://localai.io/docs/features/chats/) | サーバー上に保存される会話機能。ツール、[MCP](https://localai.io/docs/features/mcp/)、スキル、ファイル、トリガー、チャットアプリを使う保存済みエージェントに対応 |
| [アドオン](https://localai.io/docs/addons/) | Office、Sandbox、Tables、チャットアプリ、メール、カレンダーなどをライブラリからインストールし、サーバーと連携して実行 |
| [テキスト生成](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`、`transformers`、`vllm` [ほか多数](https://localai.io/docs/models/compatibility-table/)。[OpenAI 互換ツール API](https://localai.io/docs/api/openai-functions/) および [制約付き文法](https://localai.io/docs/models/capabilities/text/constrained_grammars/) に対応 |
| 音楽・効果音 | `/v1/sound-generation` でテキストプロンプトから音楽や効果音を生成。[テキストから音声](https://localai.io/docs/models/capabilities/audio/text-to-audio/) を参照 |
| 音声 | [テキストから音声](https://localai.io/docs/models/capabilities/audio/text-to-audio/)、[音声からテキスト](https://localai.io/docs/models/capabilities/audio/audio-to-text/)、音声区間検出（Silero-VAD）、音声対話向け [Realtime API](https://localai.io/docs/api/openai-realtime/) |
| 画像・動画・ビジョン | [画像生成](https://localai.io/docs/models/capabilities/vision/image-generation/)、[動画生成](https://localai.io/docs/models/capabilities/vision/video-generation/)、[Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/)、[物体検出](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| 検索 | [埋め込み](https://localai.io/docs/models/capabilities/text/embeddings/) および [リランカー](https://localai.io/docs/models/capabilities/text/reranker/) |
| 運用管理 | API キー認証、ユーザークォータとロール、[分散モード](https://localai.io/docs/administration/distributed-mode/)（PostgreSQL + NATS）、[P2P](https://localai.io/docs/administration/p2p/) |
| モデルとバックエンド | [Hugging Face のモデル](https://localai.io/docs/models/)、バックエンドを動的に追加・削除できる [バックエンドギャラリー](https://localai.io/docs/models/backends/)、統合 Web UI |

LocalAI には 80 以上のバックエンドがあります。ハードウェアアクセラレーションは NVIDIA（CUDA 12 / 13）、AMD（ROCm）、Intel（oneAPI/SYCL）、Apple Silicon（Metal）、Vulkan、NVIDIA Jetson（L4T）をカバーしています。詳細は [バックエンド・モデル互換性一覧](https://localai.io/docs/models/compatibility-table/) を参照してください。

## 独自開発バックエンド

多くのバックエンドは llama.cpp や vLLM などの上流エンジンをラップしていますが、そのうち 18 個は推論時に Python を使わないネイティブ C / C++ / GGML エンジンとして独自実装しています。

| バックエンド | 機能概要 |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | テキスト生成向け vLLM のゼロからの C++20 移植：Paged KV キャッシュ、連続バッチ処理、プレフィックスキャッシュ、safetensors + GGUF 読み込み、エンジン強制構造化出力（CPU / CUDA / Metal / Vulkan 対応）。MiniMax-H3 動画+音声同時生成にも対応 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | NVIDIA NeMo Parakeet ASR（tdt/ctc/rnnt/hybrid）の C++/GGML 移植。キャッシュ対応ストリーミング文字起こしを搭載 |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | OpenMOSS MOSS-Transcribe-Diarize の C++/GGML 移植：長尺文字起こし、話者分離、タイムスタンプ付与を 1 パスで同時実行 |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | OpenMOSS MOSS-TTS ファミリーの C++/GGML 移植：MOSS-Audio-Tokenizer ニューラルコーデックによる参照音声クローン対応 TTS（MOSS-TTS-Local v1.5、48 kHz ステレオ） |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | NVIDIA Magpie TTS Multilingual 357M の C++/GGML 移植：5 種類の音声・9 言語以上対応の 22.05 kHz モノラル TTS。NanoCodec とトークナイザー/G2P を単一 GGUF に同梱 |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | CED 音声タグ付けモデルの C++/GGML 移植：REST およびリアルタイム API 経由の音響イベント分類（AudioSet 527 クラス） |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | 話者認識および音声分析（ECAPA-TDNN、WeSpeaker、ERes2Net、CAM++、wav2vec2 年齢/性別/感情）。Python 製話者認識バックエンドを置き換え |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Microsoft VibeVoice のネイティブ移植：音声クローン対応 TTS および話者分離付き長尺 ASR |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | ネイティブ RF-DETR 物体検出・インスタンスセグメンテーション |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | オープンボキャブラリー物体検出・ビジュアルグラウンディング（LocateAnything-3B） |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Depth Anything 3 による単眼メートル深度推定＋カメラ姿勢推定 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | 顔検出・認識・属性推定・なりすまし防止（SCRFD/ArcFace、YuNet/SFace）。Python の insightface バックエンドを置き換え |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Mistral Timestral 時系列予測：CPU 上での共変量付き分位点予測 |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Microsoft TRELLIS.2 の C++/GGML 移植：単一画像からテクスチャ付き 3D メッシュ生成（PBR マテリアル付き GLB） |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | SOMA および SMPL ポーズストリームによるリアルタイム人体モーションキャプチャ（CPU/Vulkan） |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | CPU・Vulkan 上での C++/GGML テキストからモーション生成（アニメーション付きスケルトン GLB 出力） |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | LocalAI の PII マスキング層を支えるスタンドアロン GGML PII/NER トークン分類エンジン |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | 音響エコーキャンセル、ノイズ抑制、残響除去の統合処理 |

チームはさらにメインリポジトリ内でベクターストア `local-store` を提供し、Mixture-of-Experts モデルの構造的スパース性を活かして Q8_0 同等以上の品質の GGUF を生成するテンソル・レイヤー単位量子化レシピ [apex-quant](https://github.com/localai-org/apex-quant) もメンテナンスしています。標準の llama.cpp でそのまま動作します。

## 最新ニュース

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **2026年11月**：**LocalAI 5.0**：Projects、macOS・Linux 向けデスクトップアプリ、Office および Sandbox アドオン、Files ページ、チーム共有、Pages。[リリース記事](https://localai.io/blog/localai-5-0/) · [リリースノート](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **2026年10月**：**LocalAI 4.12.1**：ユーザー指定 URL ポリシーのセキュリティ修正。リダイレクト先を各ホップで検証するようになりました。[リリースノート](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **2026年10月**：**LocalAI 4.12.0**：刷新された Web UI、ストリーミング音声回答、`/v1/decisions` API による意思決定ルーティング、Studio での画像アップスケーリング、Qdrant ストア対応。[リリースノート](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **2026年10月**：**LocalAI 4.11.0**：文字起こし・話者ラベル・環境音検出を備えたオーディオシーン機能。さらに Decisions API（`/v1/systemone`）、モデルフェイルオーバーチェーン、署名付き OCI ギャラリー、Kimodo テキストからアニメーション機能。[リリースノート](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **2026年9月**：**LocalAI 4.10.0**：フリート運用ダッシュボード、プライベートモデルソース向けの統合認証情報ファイル、モデル遅延とスループットを計測する `local-ai benchmark`。[リリースノート](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **2026年8月**：**LocalAI 4.9.0**：デフォルト拒否認証、オプトインのチャットコンテキスト圧縮、モデルとバックエンドの統合管理、音声付き MiniMax-H3 動画生成。[リリースノート](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

過去のニュースと全リリースノート：[GitHub Releases](https://github.com/mudler/LocalAI/releases) および [ブログ](https://localai.io/blog/)。

## リソース

- [ドキュメント](https://localai.io/) と [クイックスタート](https://localai.io/docs/start/quickstart/)
- [LLM ファインチューニングガイド](https://localai.io/docs/models/training/fine-tuning/)、[ソースからのビルド](https://localai.io/docs/contributing/build-from-source/)、[Kubernetes インストール](https://localai.io/docs/start/install/kubernetes/)
- [連携機能とコミュニティプロジェクト](https://localai.io/docs/api/integrations/)
- [サンプル集](https://github.com/mudler/LocalAI-examples)（[リアルタイム音声アシスタントデモ](https://github.com/localai-org/localai-realtime-demo) を含む）
- [コントリビュート](CONTRIBUTING.md) および [セキュリティポリシー](SECURITY.md)

## チーム

LocalAI は少人数のコアチームと幅広いコントリビューターコミュニティによって支えられています。

- **[Ettore Di Giacinto](https://github.com/mudler)**：オリジナル開発者・プロジェクトリード
- **[Richard Palethorpe](https://github.com/richiejp)**：メンテナー

コードの貢献、PR レビュー、Issue 報告、[Discord](https://discord.gg/uJAeKSAGDy) でのサポートに関わってくださるすべての方に深く感謝します。完全な一覧は [コントリビューター一覧](https://github.com/mudler/LocalAI/graphs/contributors) をご覧ください。

## スポンサー

[バッカーまたはスポンサー](https://github.com/sponsors/mudler) としてプロジェクトをご支援ください。CI 費用を支援してくださるスポンサーの皆様、ならびに [GitHub](https://github.com/sponsors/mudler) と [buymeacoffee](https://buymeacoffee.com/mudler) の個人スポンサーの皆様に心より感謝申し上げます。特に [drikster80](https://github.com/drikster80) 氏に感謝します。

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## ライセンス

MIT。LocalAI は [Ettore Di Giacinto](https://github.com/mudler/) によって作成され、[LocalAI チーム](#team) により保守されています。LocalAI の名称、ロゴ、マスコットアートは MIT ライセンスの対象外であり、すべての権利が留保されています。利用条件については [BRAND-USAGE.md](BRAND-USAGE.md) を参照してください。

<details>
<summary>引用と謝辞</summary>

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

LocalAI はコミュニティの素晴らしいソフトウェアの支えなしには構築できませんでした：[llama.cpp](https://github.com/ggerganov/llama.cpp)、[stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca)、[llama-go](https://github.com/cornelk/llama-go)、[alpaca.cpp](https://github.com/antimatter15/alpaca.cpp)、[Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN)、[whisper.cpp](https://github.com/ggerganov/whisper.cpp)、[piper](https://github.com/rhasspy/piper)、[exo](https://github.com/exo-explore/exo)（MLX 分散自動並列シャーディング）。

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="コントリビューター" />
</a>
