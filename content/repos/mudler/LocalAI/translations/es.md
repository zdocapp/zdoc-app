<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI: tu propia IA en tu propio hardware. Agentes, documentos y todo tipo de modelos, para ti y tu equipo. La mascota llama de LocalAI lleva gafas de sol." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Latest release"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT license"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Join the LocalAI Discord"></a>
</p>

<p align="center">
<a href="https://localai.io/">Documentación</a> |
<a href="#quick-start">Inicio rápido</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">Blog</a>
</p>

**LocalAI** ejecuta modelos abiertos de chat, imágenes, voz y vídeo en tus propias máquinas. La API es compatible con los formatos de OpenAI y Anthropic. Tu equipo dispone además de chats, archivos y documentos, y el asistente puede escribir y ejecutar código. Funciona en un portátil, un servidor, un contenedor o Kubernetes, y su modo distribuido reparte los modelos entre varias máquinas. No requiere GPU, aunque una GPU acelera el rendimiento.

- **Chats, agentes, Proyectos y equipo**: chats y agentes guardados que usan herramientas, servidores [MCP](https://localai.io/docs/features/mcp/), archivos, colecciones de conocimiento y skills. [Projects](https://localai.io/docs/features/projects/) agrupa chats, archivos, notas y agentes en torno a un mismo trabajo. Usuarios, roles, cuotas y carpetas compartidas para equipos (compilaciones de desarrollo).
- **Complementos**: un administrador instala complementos desde una biblioteca: Office, Sandbox, Tables, aplicaciones de chat, correo, calendario y más.
- **Todo tipo de modelos, una sola API**: texto, visión, voz a texto, texto a voz, imágenes, vídeo, música y sonido, embeddings y reranking en los formatos de OpenAI y Anthropic (con síntesis de voz y generación de sonido compatibles con ElevenLabs), con más de 80 backends. Cada backend tiene su propia imagen y solo se descarga cuando un modelo lo necesita.
- **Tu hardware**: NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson o solo CPU. El servidor, los modelos y tus archivos permanecen en tus propias máquinas.

![LocalAI es un núcleo compacto con API, chats y agentes, archivos, colecciones, uso compartido en equipo, galería de modelos y cliente/servidor MCP para herramientas de agentes. Por un lado se conectan backends como llama.cpp, vLLM, MLX y whisper.cpp, y por el otro complementos como Office, Sandbox, Tables y apps de chat. Funciona en CPU, NVIDIA, AMD, Intel, Apple Silicon y Vulkan.](docs/static/images/diagrams/composable-core.png)

Creado por [Ettore Di Giacinto](https://github.com/mudler) y mantenido por el [equipo de LocalAI](#team).

## Inicio rápido

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Download for macOS (DMG, Apple silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Download for Windows (installer, x64, experimental)"></a>
</p>

Los botones descargan la aplicación de escritorio del último lanzamiento. Para otros métodos de instalación, consulta [Instalar LocalAI](https://localai.io/docs/start/install/).

**Script** (Linux y macOS con Apple Silicon): descarga el binario de lanzamiento para tu equipo y lo verifica con las sumas de comprobación oficiales.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

El script instala el programa pero no lo inicia; `local-ai` arranca el servidor. Para ejecutar un modelo directamente, indica su nombre, por ejemplo `local-ai run gemma-4-e2b-it-qat-q4_0`, un pequeño modelo Google Gemma 4 para CPU (4,3 GB de descarga: 3,35 GB para el modelo y 0,99 GB para el proyector de imagen).

**Contenedor** (Docker Compose): el archivo compose guarda los modelos, backends, ajustes y datos en volúmenes con nombre.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**Aplicación de escritorio**: instala, actualiza, inicia y detiene el servidor por ti y muestra la interfaz web en su propia ventana en macOS y Linux (Windows es experimental). Usa los botones de descarga anteriores. Consulta la [guía de la aplicación de escritorio](https://localai.io/docs/start/install/desktop/).

El script de instalación y la imagen `latest` proporcionan la versión 5.0.0.

Luego abre `http://localhost:8080`. Para actualizar el contenedor, ejecuta `docker compose pull && docker compose up -d`. Más opciones de instalación y comandos de `docker run` y Podman: [Contenedores](https://localai.io/docs/start/install/containers/).

<details>
<summary>Imágenes con GPU (NVIDIA, AMD, Intel, Vulkan)</summary>

En `docker-compose.yaml`, cambia `image` por una de estas etiquetas y quita el `#` del bloque correspondiente a tu GPU. Con `docker run`, usa estas opciones y añade los parámetros `-v` de [Contenedores](https://localai.io/docs/start/install/containers/#quick-start) para conservar tus datos:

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

LocalAI detecta tu GPU y descarga el backend adecuado. Consulta [Aceleración por GPU](https://localai.io/docs/models/gpu-acceleration/).

</details>

Cargar un modelo:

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

Para comunicarte con un servidor en ejecución desde la terminal, inicia el agente integrado en otra shell. Te pedirá aprobación antes de cualquier acción que modifique el estado. Consulta la documentación del [Agente de terminal](https://localai.io/docs/features/terminal-agent/).

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

Más información en el [Inicio rápido](https://localai.io/docs/start/quickstart/).

## Qué puedes hacer

| Área | Qué ofrece |
|---|---|
| [Chats](https://localai.io/docs/features/chats/) | Conversaciones almacenadas en el servidor, con agentes guardados que utilizan herramientas, [MCP](https://localai.io/docs/features/mcp/), skills, archivos, disparadores y apps de chat |
| [Complementos](https://localai.io/docs/addons/) | Office, Sandbox, Tables, apps de chat, correo, calendario y más se instalan desde una biblioteca y se ejecutan junto al servidor |
| [Generación de texto](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [y más](https://localai.io/docs/models/compatibility-table/), con una [API de herramientas compatible con OpenAI](https://localai.io/docs/api/openai-functions/) y [gramáticas restringidas](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| Música y sonido | Crea música y efectos de sonido a partir de texto con `/v1/sound-generation`. Consulta [texto a audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| Voz | [Texto a audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [audio a texto](https://localai.io/docs/models/capabilities/audio/audio-to-text/), detección de actividad vocal (Silero-VAD) y la [API Realtime](https://localai.io/docs/api/openai-realtime/) para voz a voz |
| Imágenes, vídeo y visión | [Generación de imágenes](https://localai.io/docs/models/capabilities/vision/image-generation/), [generación de vídeo](https://localai.io/docs/models/capabilities/vision/video-generation/), la [API Vision](https://localai.io/docs/models/capabilities/vision/gpt-vision/) y [detección de objetos](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| Búsqueda | [Embeddings](https://localai.io/docs/models/capabilities/text/embeddings/) y un [reranker](https://localai.io/docs/models/capabilities/text/reranker/) |
| Operaciones | Autenticación por clave API, cuotas y roles de usuario, [modo distribuido](https://localai.io/docs/administration/distributed-mode/) (PostgreSQL + NATS) y [P2P](https://localai.io/docs/administration/p2p/) |
| Modelos y backends | [Modelos de Hugging Face](https://localai.io/docs/models/) y una [Galería de backends](https://localai.io/docs/models/backends/) para instalar o eliminar backends sobre la marcha, además de la interfaz web integrada |

LocalAI cuenta con más de 80 backends. La aceleración por hardware abarca NVIDIA (CUDA 12 y 13), AMD (ROCm), Intel (oneAPI/SYCL), Apple Silicon (Metal), Vulkan y NVIDIA Jetson (L4T). Consulta la [Tabla de compatibilidad de backends y modelos](https://localai.io/docs/models/compatibility-table/).

## Backends desarrollados por nosotros

La mayoría de los backends envuelven un motor externo como llama.cpp o vLLM. Nosotros mismos escribimos 18 de ellos: motores nativos en C, C++ y GGML sin Python en inferencia.

| Backend | Qué hace |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | Portación desde cero en C++20 de vLLM para generación de texto: caché KV paginada, batching continuo, caché de prefijos, carga de safetensors + GGUF, salida estructurada impuesta por el motor, en CPU, CUDA, Metal y Vulkan. También soporta generación conjunta de vídeo y audio MiniMax-H3 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | Portación C++/GGML de NVIDIA NeMo Parakeet ASR (tdt/ctc/rnnt/hybrid), con transcripción en streaming con caché |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | Portación C++/GGML de OpenMOSS MOSS-Transcribe-Diarize: transcripción larga, diarización de hablantes y marcas de tiempo en una sola pasada |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | Portación C++/GGML de la familia OpenMOSS MOSS-TTS: texto a voz (MOSS-TTS-Local v1.5, 48 kHz estéreo) con clonación de voz mediante audio de referencia, a través del códec neuronal MOSS-Audio-Tokenizer |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | Portación C++/GGML de NVIDIA Magpie TTS Multilingual 357M: texto a voz mono a 22,05 kHz en 5 voces y más de 9 idiomas, con el códec neuronal NanoCodec y el tokenizador/G2P integrados en un solo GGUF |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | Portación C++/GGML de los modelos de etiquetado de audio CED: clasificación de eventos sonoros (AudioSet de 527 clases) por REST y API en tiempo real para reconocimiento en vivo |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Reconocimiento de hablantes y análisis de voz (ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, edad/género/emoción con wav2vec2), reemplazando el backend de reconocimiento de hablantes en Python |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Portación nativa de Microsoft VibeVoice para TTS (clonación de voz) y ASR de formato largo con diarización de hablantes |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | Detección de objetos y segmentación de instancias nativa con RF-DETR |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | Detección de objetos de vocabulario abierto y anclaje visual (LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Estimación de profundidad métrica monocular y pose de cámara con Depth Anything 3 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Detección facial, reconocimiento, demografía y anti-spoofing (SCRFD/ArcFace, YuNet/SFace), reemplazando el backend insightface en Python |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Predicción de series temporales Mistral Timestral: pronósticos por cuantiles con covariables en CPU |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Portación C++/GGML de Microsoft TRELLIS.2: de una sola imagen a malla 3D texturizada (GLB con materiales PBR) |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | Captura de movimiento humano en directo con flujos de poses SOMA y SMPL (CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | Texto a movimiento en C++/GGML sobre CPU y Vulkan, exportado como esqueleto animado GLB |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | Motor independiente GGML de clasificación de tokens PII/NER que impulsa la capa de anonimización PII de LocalAI |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | Cancelación de eco acústico, supresión de ruido y desreverberación conjuntas |

El equipo también incluye un almacén vectorial, `local-store`, en el repositorio principal y mantiene [apex-quant](https://github.com/localai-org/apex-quant), una receta de cuantización por tensor y por capa para modelos Mixture-of-Experts que aprovecha su dispersión estructural para producir GGUFs que igualan o superan la calidad de Q8_0. Funcionan de inmediato en llama.cpp estándar.

## Últimas noticias

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **Noviembre de 2026**: **LocalAI 5.0**: Projects, aplicación de escritorio para macOS y Linux, complementos de Office y Sandbox, página Files, uso compartido en equipo y Pages. [Entrada de lanzamiento](https://localai.io/blog/localai-5-0/) · [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **Octubre de 2026**: **LocalAI 4.12.1**: corrección de seguridad en la política de URL proporcionadas por usuarios; los destinos de redirección ahora se comprueban en cada salto. [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **Octubre de 2026**: **LocalAI 4.12.0**: interfaz web rediseñada, respuestas de voz en streaming, enrutamiento de decisiones con la API `/v1/decisions`, escalado de imágenes en Studio y almacenes Qdrant. [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **Octubre de 2026**: **LocalAI 4.11.0**: escenas de audio con transcripción, etiquetas de hablantes y detección de sonidos. También la API Decisions (`/v1/systemone`), cadenas de conmutación por error de modelos, galerías OCI firmadas y texto a animación con Kimodo. [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **Septiembre de 2026**: **LocalAI 4.10.0**: panel de operaciones de flota, un único archivo de credenciales para fuentes privadas de modelos y `local-ai benchmark` para medir latencia y rendimiento. [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **Agosto de 2026**: **LocalAI 4.9.0**: autenticación con denegación por defecto, compresión opcional del contexto de chat, gestión unificada de modelos y backends y generación de vídeo con audio MiniMax-H3. [Notas de la versión](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

Noticias anteriores y notas completas de las versiones: [GitHub Releases](https://github.com/mudler/LocalAI/releases) y el [blog](https://localai.io/blog/).

## Recursos

- [Documentación](https://localai.io/) y el [Inicio rápido](https://localai.io/docs/start/quickstart/)
- [Guía de fine-tuning de LLM](https://localai.io/docs/models/training/fine-tuning/), [compilar desde el código fuente](https://localai.io/docs/contributing/build-from-source/) e [instalación en Kubernetes](https://localai.io/docs/start/install/kubernetes/)
- [Integraciones y proyectos de la comunidad](https://localai.io/docs/api/integrations/)
- [Ejemplos](https://github.com/mudler/LocalAI-examples), incluida la [demo de asistente de voz en tiempo real](https://github.com/localai-org/localai-realtime-demo)
- [Contribuir](CONTRIBUTING.md) y [política de seguridad](SECURITY.md)

## Equipo

LocalAI está mantenido por un pequeño equipo de personas, junto con la comunidad más amplia de colaboradores.

- **[Ettore Di Giacinto](https://github.com/mudler)**: autor original y líder del proyecto
- **[Richard Palethorpe](https://github.com/richiejp)**: mantenedor

Un enorme agradecimiento a todos los que aportan código, revisan PRs, abren issues y ayudan a los usuarios en [Discord](https://discord.gg/uJAeKSAGDy). Consulta la [lista completa de colaboradores](https://github.com/mudler/LocalAI/graphs/contributors).

## Patrocinadores

Apoya el proyecto convirtiéndote en [patrocinador o colaborador](https://github.com/sponsors/mudler). Muchas gracias a nuestros patrocinadores, que cubren los gastos de CI, y a los patrocinadores individuales en [GitHub](https://github.com/sponsors/mudler) y [buymeacoffee](https://buymeacoffee.com/mudler). Mención especial para [drikster80](https://github.com/drikster80).

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## Licencia

MIT. LocalAI fue creado por [Ettore Di Giacinto](https://github.com/mudler/) y es mantenido por el [equipo de LocalAI](#team). El nombre LocalAI, el logotipo y las ilustraciones de la mascota no están cubiertos por la licencia MIT: todos los derechos reservados. Consulta [BRAND-USAGE.md](BRAND-USAGE.md) para ver qué usos están permitidos.

<details>
<summary>Cita y agradecimientos</summary>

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

LocalAI no habría podido construirse sin la ayuda de excelente software ya disponible en la comunidad: [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper) y [exo](https://github.com/exo-explore/exo) (fragmentación autoparalela distribuida en MLX).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="Colaboradores" />
</a>
