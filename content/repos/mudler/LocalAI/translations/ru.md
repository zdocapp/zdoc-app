<p align="center">
  <img src="docs/static/images/readme/hero.jpg" alt="LocalAI: ваш собственный ИИ на вашем собственном оборудовании. Агенты, документы и любые модели — для вас и вашей команды. Маскот-лама LocalAI в солнцезащитных очках." width="900">
</p>

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases"><img src="https://img.shields.io/github/release/mudler/LocalAI?label=Latest&style=flat-square" alt="Последний релиз"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="Лицензия MIT"></a>
<a href="https://discord.gg/uJAeKSAGDy"><img src="https://img.shields.io/badge/dynamic/json?color=blue&label=Discord&style=flat-square&query=approximate_member_count&url=https%3A%2F%2Fdiscordapp.com%2Fapi%2Finvites%2FuJAeKSAGDy%3Fwith_counts%3Dtrue&logo=discord" alt="Присоединиться к Discord LocalAI"></a>
</p>

<p align="center">
<a href="https://localai.io/">Документация</a> |
<a href="#quick-start">Быстрый старт</a> |
<a href="https://discord.gg/uJAeKSAGDy">Discord</a> |
<a href="https://localai.io/docs/reference/faq/">FAQ</a> |
<a href="https://localai.io/blog/">Блог</a>
</p>

**LocalAI** запускает открытые модели для чата, изображений, речи и видео на ваших собственных машинах. API совместим с форматами OpenAI и Anthropic. Поверх этого ваша команда получает чаты, файлы и документы, а ассистент умеет писать и выполнять код. Работает на ноутбуке, сервере, в контейнере или Kubernetes, а распределённый режим позволяет распределять модели между несколькими машинами. GPU не обязателен, но с ним всё работает быстрее.

- **Чаты, агенты, Projects и команда**: чаты и сохранённые агенты, использующие инструменты, серверы [MCP](https://localai.io/docs/features/mcp/), файлы, коллекции Knowledge и навыки. [Projects](https://localai.io/docs/features/projects/) объединяют чаты, файлы, заметки и агентов вокруг одной задачи. Пользователи, роли, квоты и общие папки для команды (сборки для разработки).
- **Дополнения (Add-ons)**: администратор устанавливает дополнения из библиотеки: Office, Sandbox, Tables, мессенджеры, почту, календарь и другое.
- **Любые модели через один API**: текст, зрение, распознавание речи, синтез речи, изображения, видео, музыка и звук, эмбеддинги и реранкинг в форматах OpenAI и Anthropic (включая синтез речи и генерацию звука, совместимые с ElevenLabs), с более чем 80 бэкендами. Каждый бэкенд — отдельный образ, который загружается только тогда, когда нужен модели.
- **Ваше оборудование**: NVIDIA, AMD, Intel, Apple Silicon, Vulkan, NVIDIA Jetson или только CPU. Сервер, модели и ваши файлы остаются на ваших собственных машинах.

![LocalAI — это компактное ядро с API, чатами и агентами, файлами, коллекциями, командным обменом, галереей моделей, а также MCP-клиентом и сервером для инструментов агентов. С одной стороны подключаются бэкенды вроде llama.cpp, vLLM, MLX и whisper.cpp, с другой — дополнения вроде Office, Sandbox, Tables и мессенджеров. Работает на CPU, NVIDIA, AMD, Intel, Apple Silicon и Vulkan.](docs/static/images/diagrams/composable-core.png)

Создано [Ettore Di Giacinto](https://github.com/mudler) и поддерживается [командой LocalAI](#team).

## Быстрый старт

<p align="center">
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI.dmg"><img src="https://img.shields.io/badge/Download%20for%20macOS-DMG%2C%20Apple%20silicon-111111?style=flat-square&logo=apple" alt="Скачать для macOS (DMG, Apple Silicon)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-x86_64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20x86--64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Скачать для Linux (AppImage, x86-64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-arm64.AppImage"><img src="https://img.shields.io/badge/Download%20for%20Linux-AppImage%2C%20ARM64-1f6feb?style=flat-square&logo=linux&logoColor=white" alt="Скачать для Linux (AppImage, ARM64)"></a>
<a href="https://github.com/mudler/LocalAI/releases/latest/download/LocalAI-Launcher-Setup-x64.exe"><img src="https://img.shields.io/badge/Download%20for%20Windows-installer%2C%20x64%20(experimental)-0078d4?style=flat-square" alt="Скачать для Windows (установщик, x64, экспериментально)"></a>
</p>

Кнопки выше загружают десктопное приложение из последнего релиза. Другие способы установки описаны в разделе [Установка LocalAI](https://localai.io/docs/start/install/).

**Скрипт** (Linux и macOS на Apple Silicon): загружает бинарный файл релиза для вашей машины и проверяет его по контрольным суммам релиза.

```bash
curl -sSL https://localai.io/install.sh | sh
local-ai
# open http://localhost:8080 and install a model from there
```

Скрипт устанавливает программу, но не запускает её; сервер запускается командой `local-ai`. Чтобы запустить модель напрямую, укажите её имя, например `local-ai run gemma-4-e2b-it-qat-q4_0` — компактную модель Google Gemma 4 для CPU (4,3 ГБ для загрузки: 3,35 ГБ сама модель и 0,99 ГБ проектор изображений).

**Контейнер** (Docker Compose): compose-файл хранит модели, бэкенды, настройки и данные в именованных томах.

```bash
curl -fsSL https://localai.io/install/docker-compose.yaml -o docker-compose.yaml
docker compose up -d
```

**Десктопное приложение**: само устанавливает, обновляет, запускает и останавливает сервер и открывает веб-интерфейс в отдельном окне на macOS и Linux (поддержка Windows экспериментальная). Воспользуйтесь кнопками загрузки выше. Подробнее — в [руководстве по десктопному приложению](https://localai.io/docs/start/install/desktop/).

Установочный скрипт и образ `latest` устанавливают версию 5.0.0.

Затем откройте `http://localhost:8080`. Для обновления контейнера выполните `docker compose pull && docker compose up -d`. Другие способы установки, а также команды `docker run` и Podman: [Контейнеры](https://localai.io/docs/start/install/containers/).

<details>
<summary>Образы с поддержкой GPU (NVIDIA, AMD, Intel, Vulkan)</summary>

В `docker-compose.yaml` замените `image` на один из этих тегов и уберите `#` в блоке для вашего GPU. При использовании `docker run` передайте эти флаги и добавьте опции `-v` из раздела [Контейнеры](https://localai.io/docs/start/install/containers/#quick-start), чтобы сохранить данные:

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

LocalAI автоматически определяет ваш GPU и загружает подходящий бэкенд. Подробнее: [Ускорение на GPU](https://localai.io/docs/models/gpu-acceleration/).

</details>

Загрузка модели:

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

Чтобы общаться с запущенным сервером из терминала, запустите встроенного агента в другой оболочке. Он запрашивает подтверждение перед любым действием, изменяющим состояние. См. документацию [Терминального агента](https://localai.io/docs/features/terminal-agent/).

```bash
local-ai chat --model gemma-4-e2b-it-qat-q4_0
```

Подробнее в [Быстром старте](https://localai.io/docs/start/quickstart/).

## Возможности

| Область | Что вы получаете |
|---|---|
| [Чаты](https://localai.io/docs/features/chats/) | Диалоги, хранящиеся на сервере, с сохранёнными агентами, использующими инструменты, [MCP](https://localai.io/docs/features/mcp/), навыки и файлы, триггеры и мессенджеры |
| [Дополнения](https://localai.io/docs/addons/) | Office, Sandbox, Tables, мессенджеры, почта, календарь и другие устанавливаются из библиотеки и работают рядом с сервером |
| [Генерация текста](https://localai.io/docs/models/capabilities/text/text-generation/) | `llama.cpp`, `transformers`, `vllm` ... [и другие](https://localai.io/docs/models/compatibility-table/), с [OpenAI-совместимым API инструментов](https://localai.io/docs/api/openai-functions/) и [ограниченными грамматиками](https://localai.io/docs/models/capabilities/text/constrained_grammars/) |
| Музыка и звук | Создание музыки и звуковых эффектов по текстовому запросу через `/v1/sound-generation`. См. [текст в аудио](https://localai.io/docs/models/capabilities/audio/text-to-audio/) |
| Речь | [Текст в аудио](https://localai.io/docs/models/capabilities/audio/text-to-audio/), [аудио в текст](https://localai.io/docs/models/capabilities/audio/audio-to-text/), детектор голосовой активности (Silero-VAD) и [Realtime API](https://localai.io/docs/api/openai-realtime/) для голосового диалога |
| Изображения, видео и зрение | [Генерация изображений](https://localai.io/docs/models/capabilities/vision/image-generation/), [генерация видео](https://localai.io/docs/models/capabilities/vision/video-generation/), [Vision API](https://localai.io/docs/models/capabilities/vision/gpt-vision/) и [распознавание объектов](https://localai.io/docs/models/capabilities/vision/object-detection/) |
| Поиск | [Эмбеддинги](https://localai.io/docs/models/capabilities/text/embeddings/) и [реранкер](https://localai.io/docs/models/capabilities/text/reranker/) |
| Эксплуатация | Аутентификация по API-ключам, квоты и роли пользователей, [распределённый режим](https://localai.io/docs/administration/distributed-mode/) (PostgreSQL + NATS) и [P2P](https://localai.io/docs/administration/p2p/) |
| Модели и бэкенды | [Модели с Hugging Face](https://localai.io/docs/models/) и [Галерея бэкендов](https://localai.io/docs/models/backends/) для установки и удаления бэкендов на лету, плюс встроенный веб-интерфейс |

LocalAI поддерживает более 80 бэкендов. Аппаратное ускорение охватывает NVIDIA (CUDA 12 и 13), AMD (ROCm), Intel (oneAPI/SYCL), Apple Silicon (Metal), Vulkan и NVIDIA Jetson (L4T). См. [Таблицу совместимости бэкендов и моделей](https://localai.io/docs/models/compatibility-table/).

## Бэкенды нашей разработки

Большинство бэкендов оборачивают сторонние движки, такие как llama.cpp или vLLM. 18 из них мы написали сами: нативные движки на C, C++ и GGML без Python на этапе инференса.

| Бэкенд | Назначение |
|---------|-------------|
| [vllm.cpp](https://github.com/mudler/vllm.cpp) | Написанный с нуля C++20-порт vLLM для генерации текста: paged KV cache, continuous batching, prefix caching, загрузка safetensors + GGUF, структурированный вывод на уровне движка, на CPU, CUDA, Metal и Vulkan. Также поддерживает совместную генерацию видео+аудио MiniMax-H3 |
| [parakeet.cpp](https://github.com/mudler/parakeet.cpp) | C++/GGML-порт NVIDIA NeMo Parakeet ASR (tdt/ctc/rnnt/hybrid) с потоковой транскрибацией с учётом кэша |
| [moss-transcribe.cpp](https://github.com/localai-org/moss-transcribe.cpp) | C++/GGML-порт OpenMOSS MOSS-Transcribe-Diarize: совместная транскрибация длинных записей, диаризация спикеров и расстановка таймкодов за один проход |
| [moss-tts.cpp](https://github.com/mudler/moss-tts.cpp) | C++/GGML-порт семейства OpenMOSS MOSS-TTS: синтез речи (MOSS-TTS-Local v1.5, 48 кГц стерео) с клонированием голоса по эталонному аудио через нейрокодек MOSS-Audio-Tokenizer |
| [magpie-tts.cpp](https://github.com/mudler/magpie-tts.cpp) | C++/GGML-порт NVIDIA Magpie TTS Multilingual 357M: синтез речи 22,05 кГц моно на 5 голосов и 9+ языков с нейрокодеком NanoCodec и токенизатором/G2P внутри одного GGUF |
| [ced.cpp](https://github.com/localai-org/ced.cpp) | C++/GGML-порт моделей аудиотегирования CED: классификация звуковых событий (527 классов AudioSet) через REST и Realtime API для распознавания в реальном времени |
| [voice-detect.cpp](https://github.com/localai-org/voice-detect.cpp) | Распознавание диктора и анализ голоса (ECAPA-TDNN, WeSpeaker, ERes2Net, CAM++, возраст/пол/эмоции на wav2vec2), заменяющий Python-бэкенд распознавания диктора |
| [vibevoice.cpp](https://github.com/mudler/vibevoice.cpp) | Нативный порт Microsoft VibeVoice для TTS (клонирование голоса) и длинного ASR с диаризацией спикеров |
| [rf-detr.cpp](https://github.com/localai-org/rf-detr.cpp) | Нативное обнаружение объектов и сегментация экземпляров на базе RF-DETR |
| [locate-anything.cpp](https://github.com/mudler/locate-anything.cpp) | Обнаружение объектов с открытым словарём и визуальный граундинг (LocateAnything-3B) |
| [depth-anything.cpp](https://github.com/mudler/depth-anything.cpp) | Монокулярная метрическая глубина Depth Anything 3 + оценка положения камеры |
| [face-detect.cpp](https://github.com/mudler/face-detect.cpp) | Обнаружение лиц, распознавание, демография и защита от спуфинга (SCRFD/ArcFace, YuNet/SFace), заменяющий Python-бэкенд insightface |
| [timestral.cpp](https://github.com/mudler/timestral.cpp) | Прогнозирование временных рядов Mistral Timestral: квантильные прогнозы с ковариатами на CPU |
| [trellis2.cpp](https://github.com/localai-org/trellis2cpp) | C++/GGML-порт Microsoft TRELLIS.2: преобразование одного изображения в текстурированную 3D-модель (GLB с PBR-материалами) |
| [gem-x.cpp](https://github.com/localai-org/gem-x.cpp) | Захват движений человека в реальном времени с потоками поз SOMA и SMPL (CPU/Vulkan) |
| [kimodo.cpp](https://github.com/localai-org/kimodo.cpp) | Генерация движений по тексту на C++/GGML на CPU и Vulkan с экспортом в анимированный скелетный GLB |
| [privacy-filter.cpp](https://github.com/localai-org/privacy-filter.cpp) | Автономный GGML-движок классификации токенов PII/NER, обеспечивающий уровень маскирования персональных данных в LocalAI |
| [LocalVQE](https://github.com/localai-org/LocalVQE) | Совместное подавление акустического эха, шумоподавление и дереверберация |

Команда также поставляет векторное хранилище `local-store` в основном репозитории и поддерживает [apex-quant](https://github.com/localai-org/apex-quant) — рецепт по-тензорного и по-слойного квантования для моделей Mixture-of-Experts, использующий их структурную разреженность для получения GGUF-файлов с качеством на уровне или выше Q8_0. Они работают «из коробки» на стандартном llama.cpp.

## Последние новости

<!-- Next release: add its entry here, newest first, when the release post is published: month, one line, and a link to the post. Do not add a date or a link before the post exists. -->

- **Ноябрь 2026**: **LocalAI 5.0**: Projects, десктопное приложение для macOS и Linux, дополнения Office и Sandbox, страница Files, командный доступ и Pages. [Пост о релизе](https://localai.io/blog/localai-5-0/) · [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v5.0.0)

- **Октябрь 2026**: **LocalAI 4.12.1**: Исправление безопасности политики URL, передаваемых пользователями. Цели перенаправлений теперь проверяются на каждом переходе. [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v4.12.1)
- **Октябрь 2026**: **LocalAI 4.12.0**: Обновлённый веб-интерфейс, потоковые голосовые ответы, маршрутизация решений через API `/v1/decisions`, апскейлинг изображений в Studio и хранилища Qdrant. [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v4.12.0)

- **Октябрь 2026**: **LocalAI 4.11.0**: Аудиосцены с транскрибацией, метками спикеров и распознаванием звуков. Также Decisions API (`/v1/systemone`), цепочки отказоустойчивости моделей, подписанные OCI-галереи и генерация анимации по тексту Kimodo. [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v4.11.0)
- **Сентябрь 2026**: **LocalAI 4.10.0**: Панель управления парком узлов, единый файл учётных данных для приватных источников моделей и `local-ai benchmark` для измерения задержки и пропускной способности моделей. [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v4.10.0)
- **Август 2026**: **LocalAI 4.9.0**: Аутентификация с запретом по умолчанию (deny-by-default), опциональное сжатие контекста чата, единое управление моделями и бэкендами и генерация видео со звуком MiniMax-H3. [Примечания к релизу](https://github.com/mudler/LocalAI/releases/tag/v4.9.0)

Более ранние новости и полные примечания к релизам: [GitHub Releases](https://github.com/mudler/LocalAI/releases) и [блог](https://localai.io/blog/).

## Ресурсы

- [Документация](https://localai.io/) и [Быстрый старт](https://localai.io/docs/start/quickstart/)
- [Руководство по дообучению LLM](https://localai.io/docs/models/training/fine-tuning/), [сборка из исходников](https://localai.io/docs/contributing/build-from-source/) и [установка в Kubernetes](https://localai.io/docs/start/install/kubernetes/)
- [Интеграции и проекты сообщества](https://localai.io/docs/api/integrations/)
- [Примеры](https://github.com/mudler/LocalAI-examples), включая [демо голосового ассистента в реальном времени](https://github.com/localai-org/localai-realtime-demo)
- [Участие в разработке](CONTRIBUTING.md) и [политика безопасности](SECURITY.md)

## Команда

LocalAI поддерживается небольшой командой разработчиков совместно с широким сообществом участников.

- **[Ettore Di Giacinto](https://github.com/mudler)**: автор проекта и руководитель разработки
- **[Richard Palethorpe](https://github.com/richiejp)**: мейнтейнер

Огромное спасибо всем, кто вносит код, проверяет PR, сообщает о проблемах и помогает пользователям в [Discord](https://discord.gg/uJAeKSAGDy). Полный список см. на странице [участников](https://github.com/mudler/LocalAI/graphs/contributors).

## Спонсоры

Поддержите проект, став [спонсором или бэкером](https://github.com/sponsors/mudler). Огромное спасибо нашим спонсорам, покрывающим расходы на CI, а также индивидуальным спонсорам на [GitHub](https://github.com/sponsors/mudler) и [buymeacoffee](https://buymeacoffee.com/mudler). Отдельная благодарность [drikster80](https://github.com/drikster80).

<p align="center">
  <a href="https://www.spectrocloud.com/" target="blank">
    <img height="120" src="https://github.com/user-attachments/assets/72eab1dd-8b93-4fc0-9ade-84db49f24962">
  </a>
  <a href="https://solstone.app/" target="blank" >
    <img height="120" src="https://solpbc.org/brands/assets/solstone/png/lockup-solstone-app-512.png">
  </a>
</p>

## Лицензия

MIT. LocalAI создан [Ettore Di Giacinto](https://github.com/mudler/) и поддерживается [командой LocalAI](#team). Название, логотип и изображения маскота LocalAI не подпадают под лицензию MIT: все права защищены. Правила их использования описаны в [BRAND-USAGE.md](BRAND-USAGE.md).

<details>
<summary>Цитирование и благодарности</summary>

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

LocalAI не смог бы появиться без замечательных проектов сообщества: [llama.cpp](https://github.com/ggerganov/llama.cpp), [stanford_alpaca](https://github.com/tatsu-lab/stanford_alpaca), [llama-go](https://github.com/cornelk/llama-go), [alpaca.cpp](https://github.com/antimatter15/alpaca.cpp), [Stable-Diffusion-NCNN](https://github.com/EdVince/Stable-Diffusion-NCNN), [whisper.cpp](https://github.com/ggerganov/whisper.cpp), [piper](https://github.com/rhasspy/piper) и [exo](https://github.com/exo-explore/exo) (распределённое автоматическое параллельное шардирование MLX).

</details>

<a href="https://github.com/mudler/LocalAI/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mudler/LocalAI" alt="Участники" />
</a>
