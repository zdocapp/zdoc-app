<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI: deine eigene KI auf deiner eigenen Hardware. Agenten, Dokumente und jede Art von Modell für dich und dein Team. Das LocalAI-Lama-Maskottchen trägt eine Sonnenbrille." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Latest release"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT license"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Join the LocalAI Discord"></a>
</p>

<p align="center">
<a href="https://localai.io/">Dokumentation</a> |
<a href="#quick-start">Schnellstart</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">Blog</a>
</p>

**LocalAI** führt offene Modelle für Chat, Bilder, Sprache und Video auf deinen eigenen Maschinen aus. Die API unterstützt die Formate von OpenAI und Anthropic. Dein Team erhält darauf aufbauend Chats, Dateien und Dokumente, und der Assistent kann Code schreiben und ausführen. Es läuft auf einem Laptop, einem Server, im Container oder auf Kubernetes, und ein verteilter Modus verteilt Modelle über mehrere Rechner. Eine GPU ist nicht erforderlich, beschleunigt die Ausführung jedoch.

- **Chats, Agenten, Projekte und Teams**: Chats und gespeicherte Agenten, die Tools, [MCP](https://localai.io/docs/features/mcp/)-Server, Dateien, Wissenssammlungen und Skills nutzen. [Projekte](https://localai.io/docs/features/projects/) bündeln Chats, Dateien, Notizen und Agenten rund um eine Aufgabe. Benutzer, Rollen, Kontingente und geteilte Ordner für Teams (Entwicklungsbuilds).
- **Add-ons**: Administratoren installieren Add-ons aus einer Bibliothek: Office, Sandbox, Tabellen, Chat-Apps, E-Mail, Kalender und mehr.
- **Jede Modellart, eine API**: Text, Vision, Sprache-zu-Text, Text-zu-Sprache, Bilder, Video, Musik und Sound, Embeddings und Reranking in den Formaten von OpenAI und Anthropic (mit ElevenLabs-kompatibler Sprach- und Soundgenerierung) über mehr als 80 Backends. Jedes Backend ist ein eigenes Image und wird erst geladen, wenn ein Modell es benötigt.
- **Deine Hardware**: NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson oder nur CPU. Server, Modelle und Dateien bleiben auf deinen eigenen Maschinen.

![LocalAI ist ein kompakter Kern mit API, Chats und Agenten, Dateien, Sammlungen, Team-Sharing, Modellgalerie sowie einem MCP-Client und -Server für Agenten-Tools. Auf der einen Seite docken Backends wie llama.cpp, vLLM, MLX und whisper.cpp an, auf der anderen Add-ons wie Office, Sandbox, Tabellen und Chat-Apps. Läuft auf CPU, NVIDIA, AMD, Intel, Apple Silicon und Vulkan.](docs/static/images/diagrams/composable-core.png)

Erstellt von [Ettore Di Giacinto](https://github.com/mudler) und gepflegt vom [LocalAI-Team](#team).

## Schnellstart

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Download for macOS (DMG, Apple silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Download for Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Download for Windows (installer, x64, experimental)"></a>
</p>

Die Schaltflächen laden die Desktop-App aus dem neuesten Release herunter. Weitere Installationsmethoden findest du unter [LocalAI installieren](https://localai.io/docs/start/install/).

**Skript** (Linux und macOS mit Apple Silicon): Lädt das Release-Binary für deinen Rechner herunter und prüft es gegen die Release-Prüfsummen.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

Das Skript installiert das Programm, startet es aber nicht; `local-ai` startet den Server. Um ein Modell direkt auszuführen, gib seinen Namen an, z. B. `local-ai run gemma-4-e2b-it-qat-q4_0`, ein kompaktes Google-Gemma-4-Modell für CPUs (4,3 GB Download: 3,35 GB für das Modell und 0,99 GB für den Bildprojektor).

**Container** (Docker Compose): Die Compose-Datei speichert Modelle, Backends, Einstellungen und Daten in benannten Volumes.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**Desktop-App**: Installiert, aktualisiert, startet und stoppt den Server für dich und zeigt die Weboberfläche in einem eigenen Fenster unter macOS und Linux (Windows ist experimentell). Nutze die Download-Schaltflächen oben. Siehe den [Leitfaden zur Desktop-App](https://localai.io/docs/start/install/desktop/).

Das Installationsskript und das `latest`-Image liefern Version 5.0.0.

Öffne anschließend `http://localhost:8080`. Zum Aktualisieren des Containers führe `docker compose pull && docker compose up -d` aus. Weitere Installationswege sowie `docker run`- und Podman-Befehle: [Container](https://localai.io/docs/start/install/containers/).

<details>
<summary>GPU-Images (NVIDIA, AMD, Intel, Vulkan)</summary>

Ändere in `docker-compose.yaml` das Feld `image` auf eines dieser Tags und entferne das `#` im Block für deine GPU. Bei `docker run` verwende diese Flags und ergänze die `-v`-Optionen aus [Container](https://localai.io/docs/start/install/containers/#quick-start), um deine Daten zu behalten:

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

LocalAI erkennt deine GPU und lädt das passende Backend herunter. Siehe [GPU-Beschleunigung](https://localai.io/docs/models/gpu-acceleration/).

</details>

Ein Modell laden:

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

Um im Terminal mit einem laufenden Server zu sprechen, starte den integrierten Agenten in einer zweiten Shell. Vor jeder zustandsändernden Aktion fragt er dich um Bestätigung. Siehe die Dokumentation zum [Terminal-Agenten](https://localai.io/docs/features/terminal-agent/).

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

Mehr dazu im [Schnellstart](https://localai.io/docs/start/quickstart/).

## Funktionsumfang

| Bereich | Was du erhältst |
|---|---|
| [Chats](https://localai.io/docs/features/chats/) | Vom Server gespeicherte Konversationen mit gespeicherten Agenten, die Tools, [MCP](https://localai.io/docs/features/mcp/), Skills, Dateien, Trigger und Chat-Apps nutzen |
| [Add-ons](https://localai.io/docs/addons/) | Office, Sandbox, Tabellen, Chat-Apps, E-Mail, Kalender und mehr werden aus einer Bibliothek installiert und laufen neben dem Server |
| [Textgenerierung](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [und weitere](https://localai.io/docs/models/compatibility-table/), mit [OpenAI-kompatibler Tools-API](https://localai.io/docs/api/openai-functions/) und [eingeschränkten Grammatiken](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| Musik und Sound | Erzeuge Musik und Soundeffekte aus Text-Prompts über `/v1/sound-generation`. Siehe [Text-zu-Audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| Sprache | [Text-zu-Audio](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [Audio-zu-Text](https://localai.io/docs/models/capabilities/audio/audio-to-text/), Sprachaktivitätserkennung (Silero-VAD) und die [Realtime API](https://localai.io/docs/api/openai-realtime/) für Sprache-zu-Sprache |
| Bilder, Video und Vision | [Bildgenerierung](https://localai.io/docs/models/capabilities/vision/image-generation/), [Videogenerierung](https://localai.io/docs/models/capabilities/vision/video-generation/), die [Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/) und [Objekterkennung](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| Suche | [Embeddings](https://localai.io/docs/models/capabilities/text/embeddings/) und ein [Reranker](https://localai.io/docs/models/capabilities/text/reranker/) |
| Betrieb | API-Key-Authentifizierung, Benutzerkontingente und -rollen, [verteilter Modus](https://localai.io/docs/administration/distributed-mode/) (PostgreSQL + NATS) und [P2P](https://localai.io/docs/administration/p2p/) |
| Modelle und Backends | [Modelle von Hugging Face](https://localai.io/docs/models/) und eine [Backend-Galerie](https://localai.io/docs/models/backends/) zum direkten Installieren oder Entfernen von Backends sowie die integrierte Web-UI |

LocalAI umfasst mehr als 80 Backends. Die Hardwarebeschleunigung deckt NVIDIA (CUDA 12 und 13), AMD (ROCm), Intel (oneAPI/SYCL), Apple Silicon (Metal), Vulkan und NVIDIA Jetson (L4T) ab. Siehe die [Backend- und Modell-Kompatibilitätstabelle](https://localai.io/docs/models/compatibility-table/).

## Selbst entwickelte Backends

Die meisten Backends kapseln eine Upstream-Engine wie llama.cpp oder vLLM. 18 davon haben wir selbst geschrieben: native C-, C++- und GGML-Engines ohne Python bei der Inferenz.

| Backend | Funktion |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | Von Grund auf in C++20 geschriebene Portierung von vLLM für Textgenerierung: Paged KV-Cache, Continuous Batching, Prefix Caching, Safetensors- + GGUF-Laden, von der Engine erzwungene strukturierte Ausgaben auf CPU, CUDA, Metal und Vulkan. Unterstützt auch gemeinsame MiniMax-H3-Video+Audio-Generierung |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | C++/GGML-Portierung von NVIDIA NeMo Parakeet ASR (tdt/ctc/rnnt/hybrid) mit Cache-fähiger Streaming-Transkription |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | C++/GGML-Portierung von OpenMOSS MOSS-Transcribe-Diarize: gemeinsame Langform-Transkription, Sprecherdiarisierung und Zeitstempelung in einem Durchlauf |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | C++/GGML-Portierung der OpenMOSS-MOSS-TTS-Familie: Text-zu-Sprache (MOSS-TTS-Local v1.5, 48 kHz Stereo) mit Stimmklonen per Referenzaudio über den neuronalen Codec MOSS-Audio-Tokenizer |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | C++/GGML-Portierung von NVIDIAs Magpie TTS Multilingual 357M: 22,05 kHz Mono-Text-zu-Sprache in 5 Stimmen und 9+ Sprachen, mit neuronalem NanoCodec und Tokenizer/G2P in einer einzigen GGUF-Datei |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | C++/GGML-Portierung der CED-Audio-Tagging-Modelle: Geräuschereignis-Klassifizierung (527-Klassen-AudioSet) über REST und die Realtime API für Live-Erkennung |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Sprechererkennung und Stimmanalyse (ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, wav2vec2 für Alter/Geschlecht/Emotion), als Ersatz für das Python-Backend |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Native Portierung von Microsoft VibeVoice für TTS (Stimmklonen) und Langform-ASR mit Sprecherdiarisierung |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | Native RF-DETR-Objekterkennung und Instanzsegmentierung |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | Open-Vocabulary-Objekterkennung und visuelles Grounding (LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Monokulare metrische Tiefen- und Kameraposenschätzung mit Depth Anything 3 |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Gesichtserkennung, -identifikation, Demografie und Anti-Spoofing (SCRFD/ArcFace, YuNet/SFace), als Ersatz für das Python-InsightFace-Backend |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Zeitreihenprognosen mit Mistral Timestral: Quantilprognosen mit Kovariaten auf der CPU |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | C++/GGML-Portierung von Microsoft TRELLIS.2: Einzelbild zu texturiertem 3D-Mesh (GLB mit PBR-Materialien) |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | Live-Motion-Capture für menschliche Bewegungen mit SOMA- und SMPL-Posenströmen (CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | C++/GGML-Text-zu-Bewegung auf CPU und Vulkan, exportiert als animiertes Skelett-GLB |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | Eigenständige GGML-Engine für PII/NER-Token-Klassifizierung als Basis der PII-Schwärzungsschicht von LocalAI |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | Gemeinsame akustische Echokompensation, Rauschunterdrückung und Enthallung |

Das Team liefert außerdem einen Vektorspeicher, `local-store`, im Hauptrepository aus und pflegt [apex-quant](https://github.com/localai-org/apex-quant), ein tensor- und schichtweises Quantisierungsrezept für Mixture-of-Experts-Modelle, das deren strukturelle Sparsity nutzt, um GGUFs auf oder über Q8_0-Niveau zu erzeugen. Sie laufen sofort auf regulärem llama.cpp.

## Neuigkeiten

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **November 2026**: **LocalAI 5.0**: Projekte, eine Desktop-App für macOS und Linux, Office- und Sandbox-Add-ons, eine Dateien-Seite, Team-Sharing und Pages. [Release-Beitrag](https://localai.io/blog/localai-5-0/) · [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **Oktober 2026**: **LocalAI 4.12.1**: Ein Sicherheitsfix für die Richtlinie zu benutzerdefinierten URLs. Weiterleitungsziele werden nun bei jedem Hop geprüft. [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **Oktober 2026**: **LocalAI 4.12.0**: Eine neu gestaltete Web-UI, gestreamte Sprachantworten, Entscheidungs-Routing über die `/v1/decisions`-API, Bild-Upscaling in Studio und Qdrant-Speicher. [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **Oktober 2026**: **LocalAI 4.11.0**: Audioszenen mit Transkription, Sprecherlabels und Geräuscherkennung. Außerdem die Decisions API (`/v1/systemone`), Modell-Failover-Ketten, signierte OCI-Galerien und Kimodo Text-zu-Animation. [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **September 2026**: **LocalAI 4.10.0**: Ein Flottenbetriebs-Dashboard, eine gemeinsame Zugangsdatendatei für private Modellquellen sowie `local-ai benchmark` zum Messen von Latenz und Durchsatz. [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **August 2026**: **LocalAI 4.9.0**: Deny-by-Default-Authentifizierung, optionale Chat-Kontextkomprimierung, vereinheitlichte Modell- und Backend-Verwaltung sowie MiniMax-H3-Videogenerierung mit Audio. [Release-Hinweise](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

Ältere Neuigkeiten und vollständige Release-Hinweise: [GitHub Releases](https://github.com/mudler/LocalAI/releases) und der [Blog](https://localai.io/blog/).

## Ressourcen

- [Dokumentation](https://localai.io/) und der [Schnellstart](https://localai.io/docs/start/quickstart/)
- [Leitfaden zum LLM-Fine-Tuning](https://localai.io/docs/models/training/fine-tuning/), [aus dem Quellcode bauen](https://localai.io/docs/contributing/build-from-source/) und [Kubernetes-Installation](https://localai.io/docs/start/install/kubernetes/)
- [Integrationen und Community-Projekte](https://localai.io/docs/api/integrations/)
- [Beispiele](https://github.com/mudler/LocalAI-examples), einschließlich der [Echtzeit-Sprachassistenten-Demo](https://github.com/localai-org/localai-realtime-demo)
- [Mitwirken](CONTRIBUTING.md) und [Sicherheitsrichtlinie](SECURITY.md)

## Team

LocalAI wird von einem kleinen Team aus Menschen gemeinsam mit der breiteren Community von Mitwirkenden gepflegt.

- **[Ettore Di Giacinto](https://github.com/mudler)**: ursprünglicher Autor und Projektleiter
- **[Richard Palethorpe](https://github.com/richiejp)**: Maintainer

Ein riesiges Dankeschön an alle, die Code beitragen, PRs prüfen, Issues melden und Nutzern auf [Discord](https://discord.gg/uJAeKSAGDy) helfen. Siehe die vollständige [Liste der Mitwirkenden](https://github.com/mudler/LocalAI/graphs/contributors).

## Sponsoren

Unterstütze das Projekt als [Unterstützer oder Sponsor](https://github.com/sponsors/mudler). Ein großes Dankeschön an unsere Sponsoren, die die CI-Kosten tragen, sowie an alle Einzelsponsoren auf [GitHub](https://github.com/sponsors/mudler) und [buymeacoffee](https://buymeacoffee.com/mudler). Besonderer Dank an [drikster80](https://github.com/drikster80).

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## Lizenz

MIT. LocalAI wurde von [Ettore Di Giacinto](https://github.com/mudler/) erstellt und wird vom [LocalAI-Team](#team) gepflegt. Der Name LocalAI, das Logo und die Maskottchen-Grafiken fallen nicht unter die MIT-Lizenz: alle Rechte vorbehalten. Siehe [BRAND-USAGE.md](BRAND-USAGE.md) für erlaubte Verwendungszwecke.

<details>
<summary>Zitierung und Danksagungen</summary>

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

LocalAI hätte ohne großartige Open-Source-Software aus der Community nicht entstehen können: [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper) und [exo](https://github.com/exo-explore/exo) (verteiltes Auto-Parallel-Sharding für MLX).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="Mitwirkende" />
</a>
