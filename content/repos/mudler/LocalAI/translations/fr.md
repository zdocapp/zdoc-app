<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI : votre propre IA, sur votre propre matériel. Agents, documents et tous types de modèles, pour vous et votre équipe. La mascotte lama de LocalAI porte des lunettes de soleil." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Latest release"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT license"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Join the LocalAI Discord"></a>
</p>

<p align="center">
<a href="https://localai.io/">Documentation</a> |
<a href="#quick-start">Démarrage rapide</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">Blog</a>
</p>

**LocalAI** exécute des modèles ouverts pour le chat, les images, la parole et la vidéo sur vos propres machines. L'API est compatible avec les formats OpenAI et Anthropic. Votre équipe dispose en plus de discussions, fichiers et documents, et l'assistant peut écrire et exécuter du code. Il fonctionne sur un ordinateur portable, un serveur, dans un conteneur ou sur Kubernetes, et un mode distribué répartit les modèles sur plusieurs machines. Aucun GPU n'est requis, même si un GPU accélère l'exécution.

- **Discussions, agents, Projets et équipe** : discussions et agents enregistrés utilisant des outils, des serveurs [MCP](https://localai.io/docs/features/mcp/), des fichiers, des collections de connaissances et des skills. Les [Projets](https://localai.io/docs/features/projects/) regroupent discussions, fichiers, notes et agents autour d'un même travail. Utilisateurs, rôles, quotas et dossiers partagés pour une équipe (versions de développement).
- **Extensions** : un administrateur installe des extensions depuis une bibliothèque : Office, Sandbox, Tables, applications de messagerie, courriel, calendrier et plus encore.
- **Tous types de modèles, une seule API** : texte, vision, reconnaissance vocale, synthèse vocale, images, vidéo, musique et son, embeddings et reranking aux formats OpenAI et Anthropic (avec synthèse vocale et génération sonore compatibles ElevenLabs), sur plus de 80 backends. Chaque backend possède sa propre image, téléchargée uniquement lorsqu'un modèle en a besoin.
- **Votre matériel** : NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson ou CPU uniquement. Le serveur, les modèles et vos fichiers restent sur vos propres machines.

![LocalAI est un noyau léger doté d'une API, de discussions et d'agents, de fichiers, de collections, de partage en équipe, d'une galerie de modèles et d'un client/serveur MCP pour les outils d'agents. Des backends tels que llama.cpp, vLLM, MLX et whisper.cpp se branchent d'un côté, et des extensions telles que Office, Sandbox, Tables et applications de chat de l'autre. Il fonctionne sur CPU, NVIDIA, AMD, Intel, Apple Silicon et Vulkan.](docs/static/images/diagrams/composable-core.png)

Créé par [Ettore Di Giacinto](https://github.com/mudler) et maintenu par l'[équipe LocalAI](#team).

## Démarrage rapide

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Download for macOS (DMG, Apple silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Download for Windows (installer, x64, experimental)"></a>
</p>

Les boutons téléchargent l'application de bureau de la dernière version. Pour d'autres méthodes d'installation, consultez [Installer LocalAI](https://localai.io/docs/start/install/).

**Script** (Linux et macOS sur Apple Silicon) : télécharge le binaire de version adapté à votre machine et vérifie ses sommes de contrôle.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

Le script installe le programme sans le démarrer ; `local-ai` lance le serveur. Pour exécuter directement un modèle, indiquez son nom, par exemple `local-ai run gemma-4-e2b-it-qat-q4_0`, un petit modèle Google Gemma 4 pour CPU (4,3 Go à télécharger : 3,35 Go pour le modèle et 0,99 Go pour le projecteur d'image).

**Conteneur** (Docker Compose) : le fichier compose conserve les modèles, backends, paramètres et données dans des volumes nommés.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**Application de bureau** : installe, met à jour, démarre et arrête le serveur pour vous et affiche l'interface web dans sa propre fenêtre sur macOS et Linux (Windows est expérimental). Utilisez les boutons de téléchargement ci-dessus. Consultez le [guide de l'application de bureau](https://localai.io/docs/start/install/desktop/).

Le script d'installation et l'image `latest` fournissent la version 5.0.0.

Ouvrez ensuite `http://localhost:8080`. Pour mettre à jour le conteneur, exécutez `docker compose pull && docker compose up -d`. D'autres méthodes d'installation ainsi que les commandes `docker run` et Podman : [Conteneurs](https://localai.io/docs/start/install/containers/).

<details>
<summary>Images GPU (NVIDIA, AMD, Intel, Vulkan)</summary>

Dans `docker-compose.yaml`, remplacez `image` par l'un de ces tags et retirez le `#` du bloc correspondant à votre GPU. Avec `docker run`, utilisez ces options et ajoutez les options `-v` de [Conteneurs](https://localai.io/docs/start/install/containers/#quick-start) pour conserver vos données :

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

LocalAI détecte votre GPU et télécharge le backend correspondant. Voir [Accélération GPU](https://localai.io/docs/models/gpu-acceleration/).

</details>

Charger un modèle :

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

Pour dialoguer avec un serveur actif depuis le terminal, lancez l'agent intégré dans un autre shell. Il vous demande confirmation avant toute action modifiant l'état. Consultez la documentation de l'[agent terminal](https://localai.io/docs/features/terminal-agent/).

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

Plus d'informations dans le [Démarrage rapide](https://localai.io/docs/start/quickstart/).

## Ce que vous pouvez faire

| Domaine | Ce que cela vous apporte |
|---|---|
| [Discussions](https://localai.io/docs/features/chats/) | Conversations conservées par le serveur, avec des agents enregistrés utilisant des outils, [MCP](https://localai.io/docs/features/mcp/), skills, fichiers, déclencheurs et apps de messagerie |
| [Extensions](https://localai.io/docs/addons/) | Office, Sandbox, Tables, apps de chat, courriel, calendrier et plus installés depuis une bibliothèque et exécutés à côté du serveur |
| [Génération de texte](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [et d'autres](https://localai.io/docs/models/compatibility-table/), avec une [API d'outils compatible OpenAI](https://localai.io/docs/api/openai-functions/) et des [grammaires contraintes](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| Musique et son | Créez de la musique et des effets sonores à partir d'un prompt texte via `/v1/sound-generation`. Voir [texte vers audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| Parole | [Texte vers audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [audio vers texte](https://localai.io/docs/models/capabilities/audio/audio-to-text/), détection d'activité vocale (Silero-VAD) et l'[API Realtime](https://localai.io/docs/api/openai-realtime/) pour la parole-à-parole |
| Images, vidéo et vision | [Génération d'images](https://localai.io/docs/models/capabilities/vision/image-generation/), [génération de vidéo](https://localai.io/docs/models/capabilities/vision/video-generation/), l'[API Vision](https://localai.io/docs/models/capabilities/vision/gpt-vision/) et la [détection d'objets](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| Recherche | [Embeddings](https://localai.io/docs/models/capabilities/text/embeddings/) et un [reranker](https://localai.io/docs/models/capabilities/text/reranker/) |
| Exploitation | Authentification par clé API, quotas et rôles utilisateur, [mode distribué](https://localai.io/docs/administration/distributed-mode/) (PostgreSQL + NATS) et [P2P](https://localai.io/docs/administration/p2p/) |
| Modèles et backends | [Modèles depuis Hugging Face](https://localai.io/docs/models/) et une [Galerie de backends](https://localai.io/docs/models/backends/) pour installer ou supprimer des backends à la volée, plus l'interface web intégrée |

LocalAI compte plus de 80 backends. L'accélération matérielle couvre NVIDIA (CUDA 12 et 13), AMD (ROCm), Intel (oneAPI/SYCL), Apple Silicon (Metal), Vulkan et NVIDIA Jetson (L4T). Consultez le [Tableau de compatibilité des backends et modèles](https://localai.io/docs/models/compatibility-table/).

## Backends développés par nos soins

La plupart des backends encapsulent un moteur amont tel que llama.cpp ou vLLM. Nous en avons écrit 18 nous-mêmes : des moteurs natifs en C, C++ et GGML sans Python à l'inférence.

| Backend | Rôle |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | Portage complet en C++20 de vLLM pour la génération de texte : cache KV paginé, batching continu, cache de préfixes, chargement safetensors + GGUF, sortie structurée imposée par le moteur, sur CPU, CUDA, Metal et Vulkan. Prend aussi en charge la génération conjointe vidéo+audio MiniMax-H3 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | Portage C++/GGML de NVIDIA NeMo Parakeet ASR (tdt/ctc/rnnt/hybrid), avec transcription en streaming sensible au cache |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | Portage C++/GGML d'OpenMOSS MOSS-Transcribe-Diarize : transcription longue, diarisation des locuteurs et horodatage en une seule passe |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | Portage C++/GGML de la famille OpenMOSS MOSS-TTS : synthèse vocale (MOSS-TTS-Local v1.5, 48 kHz stéréo) avec clonage vocal par audio de référence via le codec neuronal MOSS-Audio-Tokenizer |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | Portage C++/GGML de NVIDIA Magpie TTS Multilingual 357M : synthèse vocale mono 22,05 kHz en 5 voix et plus de 9 langues, avec le codec neuronal NanoCodec et le tokenizer/G2P embarqués dans un seul GGUF |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | Portage C++/GGML des modèles d'étiquetage audio CED : classification d'événements sonores (AudioSet 527 classes) via REST et l'API temps réel pour la reconnaissance en direct |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Reconnaissance du locuteur et analyse vocale (ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, âge/genre/émotion wav2vec2), remplaçant le backend Python |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Portage natif de Microsoft VibeVoice pour la synthèse vocale (clonage de voix) et la reconnaissance vocale longue avec diarisation |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | Détection d'objets et segmentation d'instances natives RF-DETR |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | Détection d'objets à vocabulaire ouvert et ancrage visuel (LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Estimation de profondeur métrique monoculaire et de pose de caméra Depth Anything 3 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Détection faciale, reconnaissance, démographie et anti-usurpation (SCRFD/ArcFace, YuNet/SFace), remplaçant le backend Python insightface |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Prévision de séries temporelles Mistral Timestral : prévisions par quantiles avec covariables sur CPU |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | Portage C++/GGML de Microsoft TRELLIS.2 : image unique vers maillage 3D texturé (GLB avec matériaux PBR) |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | Capture de mouvement humain en direct avec flux de poses SOMA et SMPL (CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | Texte vers mouvement C++/GGML sur CPU et Vulkan, exporté en squelette animé GLB |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | Moteur GGML autonome de classification de tokens PII/NER alimentant la couche de masquage PII de LocalAI |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | Annulation d'écho acoustique, suppression de bruit et déréverbération conjointes |

L'équipe fournit également un magasin vectoriel, `local-store`, dans le dépôt principal, et maintient [apex-quant](https://github.com/localai-org/apex-quant), une recette de quantification par tenseur et par couche pour les modèles Mixture-of-Experts exploitant leur parcimonie structurelle pour produire des GGUF égalant ou dépassant la qualité Q8_0. Ils fonctionnent immédiatement sur llama.cpp standard.

## Dernières actualités

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **Novembre 2026** : **LocalAI 5.0** : Projets, application de bureau pour macOS et Linux, extensions Office et Sandbox, page Fichiers, partage d'équipe et Pages. [Article de sortie](https://localai.io/blog/localai-5-0/) · [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **Octobre 2026** : **LocalAI 4.12.1** : correctif de sécurité pour la politique relative aux URL fournies par les utilisateurs. Les cibles de redirection sont désormais vérifiées à chaque saut. [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **Octobre 2026** : **LocalAI 4.12.0** : interface web repensée, réponses vocales en streaming, routage de décisions via l'API `/v1/decisions`, mise à l'échelle d'images dans Studio et magasins Qdrant. [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **Octobre 2026** : **LocalAI 4.11.0** : scènes audio avec transcription, étiquettes de locuteurs et détection de sons. Également l'API Decisions (`/v1/systemone`), les chaînes de bascule de modèles, les galeries OCI signées et Kimodo texte vers animation. [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **Septembre 2026** : **LocalAI 4.10.0** : tableau de bord d'exploitation de flotte, fichier unique d'identifiants pour sources de modèles privées et `local-ai benchmark` pour mesurer latence et débit. [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **Août 2026** : **LocalAI 4.9.0** : authentification par refus par défaut, compression optionnelle du contexte de chat, gestion unifiée des modèles et backends et génération vidéo avec audio MiniMax-H3. [Notes de version](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

Actualités plus anciennes et notes complètes : [GitHub Releases](https://github.com/mudler/LocalAI/releases) et le [blog](https://localai.io/blog/).

## Ressources

- [Documentation](https://localai.io/) et [Démarrage rapide](https://localai.io/docs/start/quickstart/)
- [Guide de fine-tuning LLM](https://localai.io/docs/models/training/fine-tuning/), [compiler depuis les sources](https://localai.io/docs/contributing/build-from-source/) et [installation Kubernetes](https://localai.io/docs/start/install/kubernetes/)
- [Intégrations et projets communautaires](https://localai.io/docs/api/integrations/)
- [Exemples](https://github.com/mudler/LocalAI-examples), dont la [démo d'assistant vocal temps réel](https://github.com/localai-org/localai-realtime-demo)
- [Contribuer](CONTRIBUTING.md) et [politique de sécurité](SECURITY.md)

## Équipe

LocalAI est maintenu par une petite équipe humaine, aux côtés d'une large communauté de contributeurs.

- **[Ettore Di Giacinto](https://github.com/mudler)** : auteur original et responsable du projet
- **[Richard Palethorpe](https://github.com/richiejp)** : mainteneur

Un immense merci à toutes les personnes qui contribuent au code, relisent les PR, signalent des bugs et aident la communauté sur [Discord](https://discord.gg/uJAeKSAGDy). Voir la [liste complète des contributeurs](https://github.com/mudler/LocalAI/graphs/contributors).

## Sponsors

Soutenez le projet en devenant [mécène ou sponsor](https://github.com/sponsors/mudler). Un grand merci à nos sponsors, qui couvrent les frais de CI, ainsi qu'aux sponsors individuels sur [GitHub](https://github.com/sponsors/mudler) et [buymeacoffee](https://buymeacoffee.com/mudler). Mention spéciale à [drikster80](https://github.com/drikster80).

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## Licence

MIT. LocalAI est créé par [Ettore Di Giacinto](https://github.com/mudler/) et maintenu par l'[équipe LocalAI](#team). Le nom LocalAI, le logo et les illustrations de la mascotte ne sont pas couverts par la licence MIT : tous droits réservés. Consultez [BRAND-USAGE.md](BRAND-USAGE.md) pour connaître les usages autorisés.

<details>
<summary>Citation et remerciements</summary>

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

LocalAI n'aurait pas pu voir le jour sans d'excellents logiciels ouverts déjà disponibles dans la communauté : [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper) et [exo](https://github.com/exo-explore/exo) (partitionnement auto-parallèle distribué MLX).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="Contributeurs" />
</a>
