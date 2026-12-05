<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI: sua própria IA, no seu próprio hardware. Agentes, documentos e todo tipo de modelo, para você e sua equipe. O mascote lhama do LocalAI usa óculos escuros." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Última versão"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="Licença MIT"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Participe do Discord do LocalAI"></a>
</p>

<p align="center">
<a href="https://localai.io/">Documentação</a> |
<a href="#quick-start">Início rápido</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">Blog</a>
</p>

O **LocalAI** executa modelos abertos para chat, imagens, fala e vídeo nas suas próprias máquinas. A API segue os formatos OpenAI e Anthropic. Sua equipe conta com chats, arquivos e documentos por cima, e o assistente pode escrever e executar código. Funciona em um laptop, servidor, contêiner ou Kubernetes, e um modo distribuído espalha os modelos por várias máquinas. Não exige GPU, embora uma GPU torne tudo mais rápido.

- **Chats, agentes, Projects e equipe**: chats e agentes salvos que usam ferramentas, servidores [MCP](https://localai.io/docs/features/mcp/), arquivos, coleções Knowledge e skills. [Projects](https://localai.io/docs/features/projects/) agrupam chats, arquivos, notas e agentes em torno de uma única frente de trabalho. Usuários, funções, cotas e pastas compartilhadas para equipes (builds de desenvolvimento).
- **Add-ons**: um administrador instala add-ons a partir de uma biblioteca: Office, Sandbox, Tables, aplicativos de chat, e-mail, calendário e muito mais.
- **Todo tipo de modelo, uma única API**: texto, visão, fala para texto, texto para fala, imagens, vídeo, música e som, embeddings e reranking, nos formatos OpenAI e Anthropic (com texto para fala e geração de som compatíveis com ElevenLabs), com mais de 80 backends. Cada backend é sua própria imagem, baixada apenas quando um modelo precisa dela.
- **Seu hardware**: NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson ou apenas CPU. O servidor, os modelos e os seus arquivos permanecem nas suas próprias máquinas.

![O LocalAI é um núcleo compacto com API, chats e agentes, arquivos, coleções, compartilhamento em equipe, galeria de modelos e cliente e servidor MCP para ferramentas de agentes. Backends como llama.cpp, vLLM, MLX e whisper.cpp se conectam de um lado, enquanto add-ons como Office, Sandbox, Tables e aplicativos de chat se conectam do outro. Funciona em CPU, NVIDIA, AMD, Intel, Apple Silicon e Vulkan.](docs/static/images/diagrams/composable-core.png)

Criado por [Ettore Di Giacinto](https://github.com/mudler) e mantido pela [equipe do LocalAI](#team).

## Início rápido

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Download para macOS (DMG, Apple Silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download para Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download para Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Download para Windows (instalador, x64, experimental)"></a>
</p>

Os botões baixam o aplicativo desktop da versão mais recente. Para outras formas de instalação, consulte [Instalar o LocalAI](https://localai.io/docs/start/install/).

**Script** (Linux e macOS com Apple Silicon): baixa o binário da versão correspondente à sua máquina e valida os checksums da release.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

O script instala o programa, mas não o inicia; `local-ai` inicia o servidor. Para executar um modelo diretamente, informe o nome dele — por exemplo `local-ai run gemma-4-e2b-it-qat-q4_0`, um modelo compacto Google Gemma 4 para CPUs (4,3 GB para download: 3,35 GB do modelo e 0,99 GB do projetor de imagem).

**Contêiner** (Docker Compose): o arquivo compose mantém modelos, backends, configurações e dados em volumes nomeados.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**Aplicativo desktop**: instala, atualiza, inicia e para o servidor para você e exibe a interface web em sua própria janela, no macOS e Linux (Windows é experimental). Use os botões de download acima. Consulte o [guia do aplicativo desktop](https://localai.io/docs/start/install/desktop/).

O script de instalação e a imagem `latest` fornecem a versão 5.0.0.

Depois, abra `http://localhost:8080`. Para atualizar o contêiner, execute `docker compose pull && docker compose up -d`. Mais formas de instalação e comandos `docker run` e Podman: [Contêineres](https://localai.io/docs/start/install/containers/).

<details>
<summary>Imagens de GPU (NVIDIA, AMD, Intel, Vulkan)</summary>

Em `docker-compose.yaml`, altere `image` para uma destas tags e remova o `#` do bloco correspondente à sua GPU. Com `docker run`, use estas flags e adicione as opções `-v` de [Contêineres](https://localai.io/docs/start/install/containers/#quick-start) para manter seus dados:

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

O LocalAI detecta sua GPU e baixa o backend correspondente. Consulte [Aceleração por GPU](https://localai.io/docs/models/gpu-acceleration/).

</details>

Carregar um modelo:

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

Para conversar com um servidor em execução a partir do terminal, inicie o agente integrado em outro shell. Ele pede sua aprovação antes de qualquer ação que altere o estado. Consulte a documentação do [Agente de terminal](https://localai.io/docs/features/terminal-agent/).

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

Mais detalhes no [Guia de início rápido](https://localai.io/docs/start/quickstart/).

## O que você pode fazer

| Área | O que oferece |
|---|---|
| [Chats](https://localai.io/docs/features/chats/) | Conversas mantidas pelo servidor, com agentes salvos que usam ferramentas, [MCP](https://localai.io/docs/features/mcp/), skills e arquivos, gatilhos e aplicativos de chat |
| [Add-ons](https://localai.io/docs/addons/) | Office, Sandbox, Tables, aplicativos de chat, e-mail, calendário e mais, instalados de uma biblioteca e executados ao lado do servidor |
| [Geração de texto](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [e mais](https://localai.io/docs/models/compatibility-table/), com uma [API de ferramentas compatível com OpenAI](https://localai.io/docs/api/openai-functions/) e [gramáticas restritas](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| Música e som | Gere músicas e efeitos sonoros a partir de um prompt de texto com `/v1/sound-generation`. Consulte [texto para áudio](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| Fala | [Texto para áudio](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [áudio para texto](https://localai.io/docs/models/capabilities/audio/audio-to-text/), detecção de atividade vocal (Silero-VAD) e a [Realtime API](https://localai.io/docs/api/openai-realtime/) para fala para fala |
| Imagens, vídeo e visão | [Geração de imagens](https://localai.io/docs/models/capabilities/vision/image-generation/), [geração de vídeo](https://localai.io/docs/models/capabilities/vision/video-generation/), a [Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/) e [detecção de objetos](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| Busca | [Embeddings](https://localai.io/docs/models/capabilities/text/embeddings/) e um [reranker](https://localai.io/docs/models/capabilities/text/reranker/) |
| Operações | Autenticação por chave de API, cotas e funções de usuário, [modo distribuído](https://localai.io/docs/administration/distributed-mode/) (PostgreSQL + NATS) e [P2P](https://localai.io/docs/administration/p2p/) |
| Modelos e backends | [Modelos do Hugging Face](https://localai.io/docs/models/) e uma [Galeria de Backends](https://localai.io/docs/models/backends/) para instalar ou remover backends em tempo real, além da interface web integrada |

O LocalAI conta com mais de 80 backends. A aceleração por hardware cobre NVIDIA (CUDA 12 e 13), AMD (ROCm), Intel (oneAPI/SYCL), Apple Silicon (Metal), Vulkan e NVIDIA Jetson (L4T). Consulte a [Tabela de Compatibilidade de Backends e Modelos](https://localai.io/docs/models/compatibility-table/).

## Backends que construímos

A maioria dos backends envolve um motor upstream como llama.cpp ou vLLM. Escrevemos 18 deles por conta própria: motores nativos em C, C++ e GGML sem Python na inferência.

| Backend | O que faz |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | Port C++20 feito do zero do vLLM para geração de texto: paged KV cache, continuous batching, prefix caching, carregamento de safetensors + GGUF, saída estruturada garantida pelo motor, em CPU, CUDA, Metal e Vulkan. Também serve geração conjunta de vídeo+áudio MiniMax-H3 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | Port C++/GGML do NVIDIA NeMo Parakeet ASR (tdt/ctc/rnnt/hybrid), com transcrição em streaming sensível a cache |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | Port C++/GGML do OpenMOSS MOSS-Transcribe-Diarize: transcrição longa conjunta, diarização de falantes e marcação de tempo em uma única passagem |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | Port C++/GGML da família OpenMOSS MOSS-TTS: texto para fala (MOSS-TTS-Local v1.5, estéreo 48 kHz) com clonagem de voz por áudio de referência, usando o codec neural MOSS-Audio-Tokenizer |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | Port C++/GGML do NVIDIA Magpie TTS Multilingual 357M: texto para fala mono 22,05 kHz em 5 vozes e mais de 9 idiomas, com o codec neural NanoCodec e tokenizer/G2P embutidos em um único GGUF |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | Port C++/GGML dos modelos de marcação de áudio CED: classificação de eventos sonoros (AudioSet de 527 classes) via REST e Realtime API para reconhecimento ao vivo |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Reconhecimento de locutor e análise de voz (ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, idade/gênero/emoção com wav2vec2), substituindo o backend Python de reconhecimento de locutor |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Port nativo do Microsoft VibeVoice para TTS (clonagem de voz) e ASR longo com diarização de falantes |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | Detecção de objetos e segmentação de instâncias nativa com RF-DETR |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | Detecção de objetos de vocabulário aberto e grounding visual (LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Profundidade métrica monocular Depth Anything 3 + estimativa de pose da câmera |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Detecção facial, reconhecimento, demografia e antissimulação (SCRFD/ArcFace, YuNet/SFace), substituindo o backend Python insightface |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Previsão de séries temporais Mistral Timestral: previsões quantílicas com covariáveis, na CPU |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Port C++/GGML do Microsoft TRELLIS.2: imagem única para malha 3D texturizada (GLB com materiais PBR) |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | Captura de movimento humano ao vivo com streams de pose SOMA e SMPL (CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | Texto para movimento em C++/GGML na CPU e Vulkan, exportado como GLB de esqueleto animado |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | Motor independente GGML de classificação de tokens PII/NER que alimenta a camada de ocultação de PII do LocalAI |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | Cancelamento de eco acústico, supressão de ruído e desreverberação conjuntos |

A equipe também inclui um banco vetorial, `local-store`, na árvore principal e mantém o [apex-quant](https://github.com/localai-org/apex-quant), uma receita de quantização por tensor e por camada para modelos Mixture-of-Experts que explora sua esparsidade estrutural para produzir GGUFs que igualam ou superam a qualidade de Q8_0. Eles funcionam prontos para uso no llama.cpp padrão.

## Últimas novidades

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **Novembro de 2026**: **LocalAI 5.0**: Projects, aplicativo desktop para macOS e Linux, add-ons Office e Sandbox, página Files, compartilhamento em equipe e Pages. [Post de lançamento](https://localai.io/blog/localai-5-0/) · [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **Outubro de 2026**: **LocalAI 4.12.1**: Correção de segurança para a política de URLs fornecidas por usuários. Os destinos de redirecionamento agora são verificados em cada salto. [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **Outubro de 2026**: **LocalAI 4.12.0**: Interface web redesenhada, respostas de voz em streaming, roteamento de decisões com a API `/v1/decisions`, upscaling de imagem no Studio e armazenamento Qdrant. [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **Outubro de 2026**: **LocalAI 4.11.0**: Cenas de áudio com transcrição, rótulos de falantes e detecção sonora. Também a Decisions API (`/v1/systemone`), cadeias de failover de modelos, galerias OCI assinadas e Kimodo de texto para animação. [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **Setembro de 2026**: **LocalAI 4.10.0**: Painel de operações de frota, um único arquivo de credenciais para fontes privadas de modelos e `local-ai benchmark` para medir latência e taxa de transferência dos modelos. [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **Agosto de 2026**: **LocalAI 4.9.0**: Autenticação deny-by-default, compactação opcional de contexto de chat, gerenciamento unificado de modelos e backends e geração de vídeo MiniMax-H3 com áudio. [Notas de versão](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

Novidades anteriores e notas de versão completas: [GitHub Releases](https://github.com/mudler/LocalAI/releases) e o [blog](https://localai.io/blog/).

## Recursos

- [Documentação](https://localai.io/) e o [Início rápido](https://localai.io/docs/start/quickstart/)
- [Guia de fine-tuning de LLMs](https://localai.io/docs/models/training/fine-tuning/), [compilar a partir do código-fonte](https://localai.io/docs/contributing/build-from-source/) e [instalação no Kubernetes](https://localai.io/docs/start/install/kubernetes/)
- [Integrações e projetos da comunidade](https://localai.io/docs/api/integrations/)
- [Exemplos](https://github.com/mudler/LocalAI-examples), incluindo a [demo de assistente de voz em tempo real](https://github.com/localai-org/localai-realtime-demo)
- [Como contribuir](CONTRIBUTING.md) e [política de segurança](SECURITY.md)

## Equipe

O LocalAI é mantido por uma pequena equipe de pessoas, junto com a ampla comunidade de contribuidores.

- **[Ettore Di Giacinto](https://github.com/mudler)**: autor original e líder do projeto
- **[Richard Palethorpe](https://github.com/richiejp)**: mantenedor

Um enorme obrigado a todos que contribuem com código, revisam PRs, abrem issues e ajudam usuários no [Discord](https://discord.gg/uJAeKSAGDy). Veja a [lista completa de contribuidores](https://github.com/mudler/LocalAI/graphs/contributors).

## Patrocinadores

Apoie o projeto tornando-se [um apoiador ou patrocinador](https://github.com/sponsors/mudler). Um enorme obrigado aos nossos patrocinadores, que cobrem os custos de CI, e aos patrocinadores individuais listados no [GitHub](https://github.com/sponsors/mudler) e no [buymeacoffee](https://buymeacoffee.com/mudler). Agradecimento especial a [drikster80](https://github.com/drikster80).

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## Licença

MIT. O LocalAI foi criado por [Ettore Di Giacinto](https://github.com/mudler/) e é mantido pela [equipe do LocalAI](#team). O nome, logotipo e arte do mascote do LocalAI não são cobertos pela licença MIT: todos os direitos reservados. Consulte [BRAND-USAGE.md](BRAND-USAGE.md) para saber o que é permitido fazer com eles.

<details>
<summary>Citação e agradecimentos</summary>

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

O LocalAI não teria sido construído sem a ajuda de excelentes softwares já disponíveis na comunidade: [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper) e [exo](https://github.com/exo-explore/exo) (sharding distribuído automático paralelo em MLX).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="Contribuidores" />
</a>
