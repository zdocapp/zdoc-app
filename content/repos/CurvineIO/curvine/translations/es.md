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
  Únete a CNCF Slack y luego al canal <code>#curvine</code>.
</p>

<p align="center">
  <b>El sistema de archivos nativo de IA y nativo en la nube.</b><br>
  Semántica POSIX completa sobre almacenamiento de objetos, con caché distribuida multinivel integrada.<br>
  Construido en Rust para entrenamiento de IA, inferencia y plataformas de agentes de IA.
</p>

<p align="center">
  <a href="#-quick-start">Inicio rápido</a> ·
  <a href="https://curvineio.github.io/docs/">Documentación</a> ·
  <a href="#-performance">Benchmarks</a> ·
  <a href="#-community">Comunidad</a>
</p>

---

## ✨ Por qué Curvine

El almacenamiento de objetos es económico y duradero, pero las cargas de trabajo de IA esperan un sistema de archivos local rápido. Curvine se sitúa entre ambos: tus datos permanecen en S3 (o cualquier almacenamiento compatible) y tus aplicaciones ven un sistema de archivos POSIX respaldado por una caché en memoria, SSD y HDD.

- **Lo suficientemente rápido para GPUs.** En una [comparativa de MLPerf Storage v2.0](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) con los mismos tipos de instancias de AWS, Curvine de código abierto superó los resultados enviados por Alluxio Enterprise AI en utilización de aceleradores en 6 de 8 ejecuciones.
- **Compatibilidad POSIX real.** El montaje FUSE [superó 1.129 pruebas de sistemas de archivos de Linux Test Project (LTP) sin fallos](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility), por lo que herramientas como `git`, Vite e `inotify` funcionan sin cambios.
- **Diseñado para agentes a escala.** Un solo clúster almacena 5 mil millones de archivos. En Kubernetes, un nuevo volumen es simplemente un `mkdir`, por lo que puedes [ejecutar más de 10.000 pods de agentes con estado en EKS](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) sin llamadas a la API de la nube por volumen.
- **Probado en inferencia de LLM.** AWS publicó una arquitectura de referencia para [caché KV por niveles en Amazon SageMaker HyperPod con Curvine](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/).
- **Sin bloqueo de proveedor.** Los archivos se mapean 1:1 a rutas de objetos en S3. Los datos persistidos en tu bucket siguen siendo legibles como objetos simples, incluso cuando Curvine está apagado.

## 🚀 Inicio rápido

### Pruébalo con Docker

Inicia un clúster de demostración de un solo nodo (un master, un worker) con un comando:

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

El script muestra la dirección de la interfaz web y los comandos para inspeccionar y eliminar los contenedores.

### Despliegue en Kubernetes

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Clúster de Curvine
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# Controlador CSI, una vez que el clúster sea accesible
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

Consulta los [charts de Helm](https://github.com/CurvineIO/curvine-helm) para la configuración y la [guía del controlador CSI](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) para crear una `StorageClass`.

### Compilar y ejecutar desde el código fuente

Sigue las [instrucciones de compilación](https://curvineio.github.io/docs/Deploy/build-instructions/) para generar un paquete en `build/dist` y luego ejecuta:

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # monta en /curvine-fuse

bin/cv report                 # comprobar estado del clúster
bin/cv fs mkdir /hello
ls /curvine-fuse
```

Para detenerlo, ejecuta los mismos scripts con `stop` en orden inverso: `curvine-fuse.sh`, `curvine-worker.sh` y luego `curvine-master.sh`.

Interfaces web: master en `http://<host>:9001`, worker en `http://<host>:9002`.

La [guía de inicio rápido](https://curvineio.github.io/docs/Deploy/quick-start/) cubre cada paso en detalle.

## 📈 Casos de uso

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| Caso de uso | Qué hace Curvine |
| --- | --- |
| **Almacenamiento para plataformas de agentes de IA** | Proporciona a decenas de miles de pods de agentes con estado sus propios espacios de trabajo POSIX, aprovisionados en milisegundos y sin límites de volumen por nodo. |
| **Entrenamiento de LLM** | Almacena en caché conjuntos de datos y checkpoints junto a los nodos GPU para que el entrenamiento dedique menos tiempo a esperar por E/S. |
| **Distribución de modelos** | Distribuye pesos de modelos entre regiones mediante la caché en lugar de descargarlos del almacenamiento de objetos en cada nodo. |
| **Data lakes multimodales** | Sirve imágenes, video y conjuntos de datos Lance sobre POSIX sin copiarlos al disco local. |
| **Aceleración OLAP** | Almacena en caché datos calientes para motores con separación de cómputo y almacenamiento como StarRocks. |
| **Procesamiento de big data** | Proporciona almacenamiento remoto de shuffle para trabajos de Spark usando Apache Celeborn. |
| **Caché multicloud** | Coloca una única capa de caché frente al almacenamiento de objetos de distintos proveedores de nube. |

<details>
<summary><b>Ver cada caso de uso en acción</b></summary>

**Almacenamiento para plataformas de agentes de IA**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**Entrenamiento de LLM**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**Distribución de modelos**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**Data lakes multimodales**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**Aceleración OLAP**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**Caché multicloud**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ Arquitectura

![Arquitectura de Curvine: capa de acceso, capa de protocolo, núcleo del clúster y capa de almacenamiento](images/curvine-architecture.png)

Curvine tiene cuatro capas, diferenciadas por color en el diagrama anterior:

- **Capa de acceso.** Las cargas de trabajo superiores: pods de agentes de IA, trabajos de entrenamiento e inferencia, motores OLAP y de big data, y la CLI `cv`.
- **Capa de protocolo.** Las herramientas existentes se conectan sin cambios en el código mediante POSIX (FUSE), una pasarela compatible con S3, la API de Hadoop FileSystem, SDKs de Java/Python/Rust o el controlador CSI de Kubernetes.
- **Núcleo del clúster.**
  - El *plano de control* es un **master** replicado con Raft que gestiona los metadatos, el espacio de nombres, la planificación y la coordinación del clúster. También sirve la interfaz web y las métricas.
  - El *plano de datos* es un conjunto de **workers** que sirven datos desde una caché memoria → SSD → HDD, promoviendo datos calientes y desalojando datos fríos automáticamente.
- **Capa de almacenamiento.** El almacenamiento de objetos conserva la copia duradera: AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, cualquier otro almacenamiento compatible con S3 o HDFS.

Las solicitudes de metadatos van al master mediante RPC. Los datos fluyen directamente entre clientes y workers. En un fallo de caché, los workers leen del almacenamiento de objetos y las escrituras se persisten en él. En Kubernetes, el controlador CSI expone el montaje FUSE como un PVC, por lo que crear un volumen solo crea un directorio y tarda milisegundos.

## 🧩 Características

| Área | Detalles |
| --- | --- |
| **Acceso** | POSIX vía FUSE (`open`, `read`, `write`, `seek`, `rename`, `list`), pasarela S3, API de Hadoop FileSystem, SDKs de Java/Python/Rust |
| **Kubernetes** | Controlador CSI con aprovisionamiento dinámico y vinculación `Immediate`; charts de Helm para el clúster |
| **Backends de almacenamiento** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO y otros almacenamientos compatibles con S3, HDFS |
| **Caché** | Niveles Memoria → SSD → HDD, promoción automática de datos calientes, desalojo y replicación |
| **Rendimiento** | Rust y E/S asíncrona con Tokio, rutas de datos zero-copy, sin recolector de basura; alrededor de 100 µs de latencia y más de 100K QPS sostenidos |
| **Escala** | Hasta 5 mil millones de archivos en un solo clúster |
| **Fiabilidad** | Metadatos replicados con Raft; los archivos se mapean 1:1 a rutas de objetos, por lo que siguen siendo legibles directamente desde el almacenamiento de objetos |
| **Observabilidad** | Métricas integradas e interfaz web para cada componente |

## 📊 Rendimiento

### Operaciones de metadatos

40 clientes concurrentes. Las cifras de JuiceFS y OSS provienen del [benchmark publicado por JuiceFS](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs).

| Operación | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Rendimiento de lectura frente a Alluxio

Lecturas de 256 KB en hardware idéntico. Las cifras de Alluxio provienen de la [comparativa publicada por el propio Alluxio](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/). «N/A» significa que Alluxio no publicó resultados para ese número de hilos.

| Hilos | Secuencial: Curvine (GiB/s) | Secuencial: Alluxio OSS (GiB/s) | Aleatoria: Curvine (GiB/s) | Aleatoria: Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### Uso de recursos

En cargas de trabajo de shuffle de big data en producción, Curvine utilizó más de un 90 % menos de memoria y más de un 50 % menos de CPU que Alluxio.

Más resultados, incluidos FIO y lecturas de archivos pequeños, se encuentran en la [documentación de benchmarks](https://curvineio.github.io/docs/Benchmark/).

## 📚 Más información

- [Documentación](https://curvineio.github.io/docs/)
- [Análisis en profundidad de la arquitectura](https://curvineio.github.io/docs/Architecture/)
- [Mejores prácticas](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki: haz preguntas sobre el código base](https://deepwiki.com/CurvineIO/curvine)
- [Blog](https://curvineio.github.io/blog)

## 💬 Comunidad

- **Chat:** Únete a [CNCF Slack](https://inviter.co/cncf), busca y únete al canal `#curvine`, o conversa en [Discord](https://discord.gg/xfxMQKv3)
- **Preguntas e ideas:** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **Errores y solicitudes de funciones:** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **¿Usas Curvine?** Añade tu empresa a [ADOPTERS.md](ADOPTERS.md).
- **Dirección del proyecto:** consulta la [hoja de ruta](ROADMAP.md) y la [gobernanza](GOVERNANCE.md).

## 🤝 Contribuir

Las contribuciones son bienvenidas. Lee la [guía de contribución](CONTRIBUTING.md) para empezar y busca incidencias etiquetadas con [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue).

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

Hecho con [contrib.rocks](https://contrib.rocks/).

## 🪐 Sobre el nombre

«Curvine» proviene de *curvature engine* (motor de curvatura), el propulsor más rápido que la luz de la novela de ciencia ficción de Liu Cixin *El problema de los tres cuerpos* (*The Three-Body Problem*). Lo elegimos porque el proyecto busca hacer que el acceso a los datos sea lo más rápido posible.

## ☁️ CNCF

Curvine es un proyecto sandbox de la [Cloud Native Computing Foundation](https://www.cncf.io/).

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 Licencia

Curvine se distribuye bajo la licencia [Apache License 2.0](LICENSE).

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
