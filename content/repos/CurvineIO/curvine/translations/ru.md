<div align=center>
<img src="https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_logo.svg",  width="180" height="200">
</div>

![curvine-font-dark](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_dark.svg#gh-light-mode-only)
![curvine-font-light](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_white.svg#gh-dark-mode-only)
<p align="center">
  English |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_zh.md">简体中文</a> |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_tr.md">Türkçe</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=es">Español</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=fr">français</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=pt">Português</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ru">Русский</a>
</p>

<p align="center">
  <a href="https://www.cncf.io/projects/curvine/"><img src="https://img.shields.io/badge/CNCF-Sandbox-0086FF?logo=cncf&logoColor=white" alt="CNCF Sandbox"></a>
  <a href="https://landscape.cncf.io/?item=runtime--cloud-native-storage--curvine"><img src="https://img.shields.io/badge/CNCF%20Landscape-5699C6" alt="CNCF Landscape"></a>
  <a href="https://github.com/CurvineIO/curvine/releases"><img src="https://img.shields.io/github/v/release/CurvineIO/curvine?include_prereleases" alt="Release"></a>
  <a href="https://opensource.org/licenses/Apache-2.0"><img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License"></a>
  <a href="https://www.rust-lang.org"><img src="https://img.shields.io/badge/Rust-1.86%2B-orange" alt="Rust"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/CurvineIO/curvine"><img src="https://api.scorecard.dev/projects/github.com/CurvineIO/curvine/badge" alt="OpenSSF Scorecard"></a>
  <a href="https://www.bestpractices.dev/projects/18082"><img src="https://www.bestpractices.dev/projects/18082/badge" alt="OpenSSF Best Practices"></a>
  <a href="https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_shield"><img src="https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=shield" alt="FOSSA Status"></a>
</p>

<p align="center">
  <a href="https://inviter.co/cncf"><img src="https://img.shields.io/badge/Slack-Join%20our%20community-4A154B?style=for-the-badge&logo=slack&logoColor=white" alt="Join our Slack"></a><br>
  Присоединитесь к CNCF Slack, а затем к каналу <code>#curvine</code>.
</p>

<p align="center">
  <b>ИИ-нативная и облачно-нативная файловая система.</b><br>
  Полная семантика POSIX поверх объектного хранилища со встроенным многоуровневым распределённым кэшем.<br>
  Создана на Rust для обучения ИИ, инференса и платформ ИИ-агентов.
</p>

<p align="center">
  <a href="#-quick-start">Быстрый старт</a> ·
  <a href="https://curvineio.github.io/docs/">Документация</a> ·
  <a href="#-performance">Бенчмарки</a> ·
  <a href="#-community">Сообщество</a>
</p>

---

## ✨ Почему Curvine

Объектное хранилище дешёвое и надёжное, но ИИ-нагрузкам нужна быстрая локальная файловая система. Curvine находится между ними: данные остаются в S3 (или любом совместимом хранилище), а приложения видят файловую систему POSIX с кэшем на базе памяти, SSD и HDD.

- **Достаточно быстрая для GPU.** В [сравнении MLPerf Storage v2.0](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) на одинаковых типах инстансов AWS открытая версия Curvine превзошла представленные результаты Alluxio Enterprise AI по загрузке ускорителей в 6 из 8 запусков.
- **Настоящая совместимость с POSIX.** Монтирование FUSE [прошло 1129 тестов файловых систем Linux Test Project (LTP) без единого сбоя](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility), поэтому такие инструменты, как `git`, Vite и `inotify`, работают без изменений.
- **Создана для масштабируемых агентов.** Один кластер вмещает 5 миллиардов файлов. В Kubernetes новый том — это просто `mkdir`, поэтому можно [запускать более 10 000 stateful-подов агентов в EKS](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) без облачных API-вызовов на каждый том.
- **Проверена в инференсе LLM.** AWS опубликовала эталонную архитектуру для [многоуровневого KV-кэша в Amazon SageMaker HyperPod с Curvine](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/).
- **Без привязки к поставщику.** Файлы отображаются 1:1 на пути объектов в S3. Данные, сохранённые в вашем бакете, остаются читаемыми как обычные объекты, даже когда Curvine остановлен.

## 🚀 Быстрый старт

### Попробуйте с Docker

Запустите одноузловой демонстрационный кластер (один master, один worker) одной командой:

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

Скрипт выведет адрес веб-интерфейса и команды для проверки и удаления контейнеров.

### Развёртывание в Kubernetes

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Кластер Curvine
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# Драйвер CSI, как только кластер станет доступен
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

Настройки см. в [Helm-чартах](https://github.com/CurvineIO/curvine-helm), а создание `StorageClass` описано в [руководстве по драйверу CSI](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/).

### Сборка и запуск из исходников

Следуйте [инструкциям по сборке](https://curvineio.github.io/docs/Deploy/build-instructions/), чтобы собрать пакет в `build/dist`, затем выполните:

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # монтирует в /curvine-fuse

bin/cv report                 # проверить статус кластера
bin/cv fs mkdir /hello
ls /curvine-fuse
```

Для остановки выполните те же скрипты с параметром `stop` в обратном порядке: `curvine-fuse.sh`, `curvine-worker.sh`, затем `curvine-master.sh`.

Веб-интерфейсы: master на `http://<host>:9001`, worker на `http://<host>:9002`.

Подробности каждого шага описаны в [руководстве по быстрому старту](https://curvineio.github.io/docs/Deploy/quick-start/).

## 📈 Сценарии использования

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| Сценарий | Что делает Curvine |
| --- | --- |
| **Хранилище для платформ ИИ-агентов** | Предоставляет десяткам тысяч stateful-подов агентов собственные рабочие пространства POSIX за миллисекунды и без ограничений на количество томов на узел. |
| **Обучение LLM** | Кэширует датасеты и чекпоинты рядом с GPU-узлами, сокращая простои обучения из-за ожидания ввода-вывода. |
| **Распространение моделей** | Распространяет веса моделей между регионами через кэш вместо загрузки из объектного хранилища на каждом узле. |
| **Мультимодальные озёра данных** | Отдаёт изображения, видео и датасеты Lance по POSIX без копирования на локальный диск. |
| **Ускорение OLAP** | Кэширует горячие данные для движков с разделением вычислений и хранения, таких как StarRocks. |
| **Обработка больших данных** | Предоставляет удалённое shuffle-хранилище для задач Spark с использованием Apache Celeborn. |
| **Мультиоблачное кэширование** | Размещает единый слой кэша перед объектным хранилищем разных облачных провайдеров. |

<details>
<summary><b>Посмотреть каждый сценарий в действии</b></summary>

**Хранилище для платформ ИИ-агентов**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**Обучение LLM**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**Распространение моделей**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**Мультимодальные озёра данных**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**Ускорение OLAP**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**Мультиоблачное кэширование**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ Архитектура

![Архитектура Curvine: уровень доступа, уровень протокола, ядро кластера и уровень хранения](images/curvine-architecture.png)

Curvine состоит из четырёх уровней, выделенных цветом на схеме выше:

- **Уровень доступа.** Рабочие нагрузки наверху: поды ИИ-агентов, задачи обучения и инференса, движки OLAP и больших данных, а также CLI `cv`.
- **Протокольный уровень.** Существующие инструменты подключаются без изменения кода через POSIX (FUSE), S3-совместимый шлюз, Hadoop FileSystem API, SDK для Java/Python/Rust или драйвер CSI для Kubernetes.
- **Ядро кластера.**
  - *Плоскость управления (control plane)* — реплицируемый через Raft **master**, который управляет метаданными, пространством имён, планированием и координацией кластера. Он также предоставляет веб-интерфейс и метрики.
  - *Плоскость данных (data plane)* — набор **worker**-узлов, отдающих данные из кэша память → SSD → HDD с автоматическим продвижением горячих данных и вытеснением холодных.
- **Уровень хранения.** Объектное хранилище содержит долговременную копию: AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, любое другое S3-совместимое хранилище или HDFS.

Запросы метаданных идут к master по RPC. Данные передаются напрямую между клиентами и worker-узлами. При промахе кэша worker читает из объектного хранилища, а запись сохраняется обратно в него. В Kubernetes драйвер CSI предоставляет FUSE-монтирование как PVC, поэтому создание тома сводится к созданию каталога и занимает миллисекунды.

## 🧩 Возможности

| Область | Подробности |
| --- | --- |
| **Доступ** | POSIX через FUSE (`open`, `read`, `write`, `seek`, `rename`, `list`), S3-шлюз, Hadoop FileSystem API, SDK для Java/Python/Rust |
| **Kubernetes** | Драйвер CSI с динамическим выделением и привязкой `Immediate`; Helm-чарты для кластера |
| **Бэкенды хранения** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO и другие S3-совместимые хранилища, HDFS |
| **Кэширование** | Уровни Память → SSD → HDD, автоматическое продвижение горячих данных, вытеснение и репликация |
| **Производительность** | Rust и асинхронный ввод-вывод Tokio, zero-copy пути данных, без сборщика мусора; задержка около 100 мкс и более 100K QPS устойчивой нагрузки |
| **Масштаб** | До 5 миллиардов файлов в одном кластере |
| **Надёжность** | Метаданные реплицируются через Raft; файлы отображаются 1:1 на пути объектов и остаются читаемыми напрямую из объектного хранилища |
| **Наблюдаемость** | Встроенные метрики и веб-интерфейс для каждого компонента |

## 📊 Производительность

### Операции с метаданными

40 одновременных клиентов. Показатели JuiceFS и OSS взяты из [опубликованного бенчмарка JuiceFS](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs).

| Операция | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Пропускная способность чтения vs. Alluxio

Чтение блоками по 256 КБ на идентичном оборудовании. Показатели Alluxio взяты из [опубликованного сравнения самого Alluxio](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/). «N/A» означает, что Alluxio не опубликовал результат для этого числа потоков.

| Потоки | Последовательное: Curvine (GiB/s) | Последовательное: Alluxio OSS (GiB/s) | Случайное: Curvine (GiB/s) | Случайное: Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### Потребление ресурсов

В промышленных нагрузках shuffle для больших данных Curvine использовал более чем на 90% меньше памяти и более чем на 50% меньше CPU, чем Alluxio.

Другие результаты, включая FIO и чтение мелких файлов, приведены в [документации по бенчмаркам](https://curvineio.github.io/docs/Benchmark/).

## 📚 Узнать больше

- [Документация](https://curvineio.github.io/docs/)
- [Глубокий разбор архитектуры](https://curvineio.github.io/docs/Architecture/)
- [Лучшие практики](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki: задать вопросы о кодовой базе](https://deepwiki.com/CurvineIO/curvine)
- [Блог](https://curvineio.github.io/blog)

## 💬 Сообщество

- **Чат:** Присоединитесь к [CNCF Slack](https://inviter.co/cncf), затем найдите и присоединитесь к каналу `#curvine`, либо общайтесь в [Discord](https://discord.gg/xfxMQKv3)
- **Вопросы и идеи:** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **Ошибки и запросы функций:** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Используете Curvine?** Добавьте свою компанию в [ADOPTERS.md](ADOPTERS.md).
- **Направление проекта:** см. [дорожную карту](ROADMAP.md) и [управление](GOVERNANCE.md).

## 🤝 Участие в разработке

Мы приветствуем вклад в проект. Ознакомьтесь с [руководством по участию](CONTRIBUTING.md) для начала работы и обратите внимание на задачи с меткой [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue).

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

Создано с помощью [contrib.rocks](https://contrib.rocks/).

## 🪐 О названии

«Curvine» происходит от *curvature engine* (двигатель искривления пространства) — сверхсветового двигателя из научно-фантастического романа Лю Цысиня *Задача трёх тел* (*The Three-Body Problem*). Мы выбрали это название, потому что цель проекта — сделать доступ к данным максимально быстрым.

## ☁️ CNCF

Curvine — проект-песочница [Cloud Native Computing Foundation](https://www.cncf.io/).

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 Лицензия

Curvine распространяется под лицензией [Apache License 2.0](LICENSE).

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
