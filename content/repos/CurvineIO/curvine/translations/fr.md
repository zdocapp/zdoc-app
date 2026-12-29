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
  Rejoignez CNCF Slack, puis rejoignez le salon <code>#curvine</code>.
</p>

<p align="center">
  <b>Le système de fichiers natif pour l'IA et cloud-native.</b><br>
  Une sémantique POSIX complète sur stockage objet, avec un cache distribué multi-niveaux intégré.<br>
  Construit en Rust pour l'entraînement d'IA, l'inférence et les plateformes d'agents IA.
</p>

<p align="center">
  <a href="#-quick-start">Démarrage rapide</a> ·
  <a href="https://curvineio.github.io/docs/">Documentation</a> ·
  <a href="#-performance">Benchmarks</a> ·
  <a href="#-community">Communauté</a>
</p>

---

## ✨ Pourquoi Curvine

Le stockage objet est économique et durable, mais les charges de travail d'IA attendent un système de fichiers local rapide. Curvine se place entre les deux : vos données restent dans S3 (ou tout stockage compatible) et vos applications voient un système de fichiers POSIX soutenu par un cache en mémoire, SSD et HDD.

- **Assez rapide pour les GPU.** Dans une [comparaison MLPerf Storage v2.0](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) sur les mêmes types d'instances AWS, la version open source de Curvine a dépassé les résultats soumis par Alluxio Enterprise AI sur l'utilisation des accélérateurs dans 6 essais sur 8.
- **Véritable compatibilité POSIX.** Le montage FUSE a [réussi 1 129 tests de systèmes de fichiers du Linux Test Project (LTP) sans aucun échec](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility), si bien que des outils comme `git`, Vite et `inotify` fonctionnent sans modification.
- **Conçu pour les agents à grande échelle.** Un seul cluster héberge 5 milliards de fichiers. Sur Kubernetes, un nouveau volume est un simple `mkdir`, ce qui permet d'[exécuter plus de 10 000 pods d'agents avec état sur EKS](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) sans appels API cloud par volume.
- **Éprouvé pour l'inférence LLM.** AWS a publié une architecture de référence pour le [cache KV hiérarchisé sur Amazon SageMaker HyperPod avec Curvine](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/).
- **Aucun enfermement propriétaire.** Les fichiers correspondent 1:1 aux chemins d'objets dans S3. Les données persistées dans votre bucket restent lisibles en tant qu'objets simples, même lorsque Curvine est arrêté.

## 🚀 Démarrage rapide

### Essayer avec Docker

Démarrez un cluster de démonstration mono-nœud (un master, un worker) avec une seule commande :

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

Le script affiche l'adresse de l'interface Web ainsi que les commandes pour inspecter et supprimer les conteneurs.

### Déployer sur Kubernetes

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Cluster Curvine
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# Pilote CSI, une fois le cluster accessible
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

Consultez les [charts Helm](https://github.com/CurvineIO/curvine-helm) pour la configuration et le [guide du pilote CSI](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) pour créer une `StorageClass`.

### Compiler et exécuter depuis les sources

Suivez les [instructions de compilation](https://curvineio.github.io/docs/Deploy/build-instructions/) pour produire un paquet dans `build/dist`, puis :

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # monte sur /curvine-fuse

bin/cv report                 # vérifier l'état du cluster
bin/cv fs mkdir /hello
ls /curvine-fuse
```

Pour arrêter, exécutez les mêmes scripts avec `stop` dans l'ordre inverse : `curvine-fuse.sh`, `curvine-worker.sh`, puis `curvine-master.sh`.

Interfaces Web : master sur `http://<host>:9001`, worker sur `http://<host>:9002`.

Le [guide de démarrage rapide](https://curvineio.github.io/docs/Deploy/quick-start/) détaille chaque étape.

## 📈 Cas d'usage

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| Cas d'usage | Ce que fait Curvine |
| --- | --- |
| **Stockage pour plateformes d'agents IA** | Offre à des dizaines de milliers de pods d'agents avec état leurs propres espaces de travail POSIX, provisionnés en millisecondes et sans limite de volume par nœud. |
| **Entraînement LLM** | Met en cache les jeux de données et les checkpoints à proximité des nœuds GPU afin que l'entraînement passe moins de temps à attendre les E/S. |
| **Distribution de modèles** | Distribue les poids des modèles entre régions via le cache plutôt que de les télécharger depuis le stockage objet sur chaque nœud. |
| **Data lakes multimodaux** | Sert des images, vidéos et jeux de données Lance via POSIX sans les copier sur le disque local. |
| **Accélération OLAP** | Met en cache les données chaudes pour des moteurs à séparation calcul-stockage comme StarRocks. |
| **Traitement big data** | Fournit un stockage shuffle distant pour les tâches Spark via Apache Celeborn. |
| **Cache multi-cloud** | Place une couche de cache unique devant le stockage objet de différents fournisseurs cloud. |

<details>
<summary><b>Voir chaque cas d'usage en action</b></summary>

**Stockage pour plateformes d'agents IA**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**Entraînement LLM**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**Distribution de modèles**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**Data lakes multimodaux**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**Accélération OLAP**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**Cache multi-cloud**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ Architecture

![Architecture de Curvine : couche d'accès, couche de protocole, cœur de cluster et couche de stockage](images/curvine-architecture.png)

Curvine comporte quatre couches, représentées par des couleurs dans le schéma ci-dessus :

- **Couche d'accès.** Les charges de travail au sommet : pods d'agents IA, tâches d'entraînement et d'inférence, moteurs OLAP et big data, et la CLI `cv`.
- **Couche de protocole.** Les outils existants se connectent sans modification de code via POSIX (FUSE), une passerelle compatible S3, l'API Hadoop FileSystem, les SDK Java/Python/Rust ou le pilote CSI Kubernetes.
- **Cœur du cluster.**
  - Le *plan de contrôle* est un **master** répliqué par Raft qui gère les métadonnées, l'espace de noms, l'ordonnancement et la coordination du cluster. Il fournit également l'interface Web et les métriques.
  - Le *plan de données* est un ensemble de **workers** qui servent les données depuis un cache mémoire → SSD → HDD, en promouvant automatiquement les données chaudes et en évinçant les données froides.
- **Couche de stockage.** Le stockage objet conserve la copie durable : AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, tout autre stockage compatible S3 ou HDFS.

Les requêtes de métadonnées passent au master via RPC. Les données circulent directement entre les clients et les workers. En cas de défaut de cache, les workers lisent depuis le stockage objet, et les écritures y sont persistées. Sur Kubernetes, le pilote CSI expose le montage FUSE comme un PVC, de sorte que la création d'un volume crée uniquement un répertoire et prend quelques millisecondes.

## 🧩 Fonctionnalités

| Domaine | Détails |
| --- | --- |
| **Accès** | POSIX via FUSE (`open`, `read`, `write`, `seek`, `rename`, `list`), passerelle S3, API Hadoop FileSystem, SDK Java/Python/Rust |
| **Kubernetes** | Pilote CSI avec provisionnement dynamique et liaison `Immediate` ; charts Helm pour le cluster |
| **Backends de stockage** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO et autres stockages compatibles S3, HDFS |
| **Mise en cache** | Niveaux Mémoire → SSD → HDD, promotion automatique des données chaudes, éviction et réplication |
| **Performance** | Rust et E/S asynchrones Tokio, chemins de données zero-copy, sans ramasse-miettes ; environ 100 µs de latence et plus de 100K QPS soutenus |
| **Échelle** | Jusqu'à 5 milliards de fichiers dans un même cluster |
| **Fiabilité** | Métadonnées répliquées par Raft ; les fichiers correspondent 1:1 aux chemins d'objets et restent lisibles directement depuis le stockage objet |
| **Observabilité** | Métriques intégrées et interface Web pour chaque composant |

## 📊 Performances

### Opérations de métadonnées

40 clients concurrents. Les chiffres pour JuiceFS et OSS proviennent du [benchmark publié par JuiceFS](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs).

| Opération | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Débit en lecture vs Alluxio

Lectures de 256 Ko sur matériel identique. Les chiffres d'Alluxio proviennent de la [comparaison publiée par Alluxio](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/). « N/A » signifie qu'Alluxio n'a pas publié de résultat pour ce nombre de threads.

| Threads | Séquentiel : Curvine (GiB/s) | Séquentiel : Alluxio OSS (GiB/s) | Aléatoire : Curvine (GiB/s) | Aléatoire : Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### Utilisation des ressources

Dans des charges de travail de shuffle big data en production, Curvine a consommé plus de 90 % de mémoire en moins et plus de 50 % de CPU en moins qu'Alluxio.

D'autres résultats, dont FIO et les lectures de petits fichiers, figurent dans la [documentation des benchmarks](https://curvineio.github.io/docs/Benchmark/).

## 📚 En savoir plus

- [Documentation](https://curvineio.github.io/docs/)
- [Approfondissements sur l'architecture](https://curvineio.github.io/docs/Architecture/)
- [Bonnes pratiques](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki : poser des questions sur la base de code](https://deepwiki.com/CurvineIO/curvine)
- [Blog](https://curvineio.github.io/blog)

## 💬 Communauté

- **Chat :** Rejoignez [CNCF Slack](https://inviter.co/cncf), puis recherchez et rejoignez le salon `#curvine`, ou discutez sur [Discord](https://discord.gg/xfxMQKv3)
- **Questions et idées :** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **Bogues et demandes de fonctionnalités :** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Vous utilisez Curvine ?** Ajoutez votre entreprise dans [ADOPTERS.md](ADOPTERS.md).
- **Orientation du projet :** consultez la [feuille de route](ROADMAP.md) et la [gouvernance](GOVERNANCE.md).

## 🤝 Contribuer

Les contributions sont les bienvenues. Lisez le [guide de contribution](CONTRIBUTING.md) pour commencer et recherchez les tickets étiquetés [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue).

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

Réalisé avec [contrib.rocks](https://contrib.rocks/).

## 🪐 À propos du nom

« Curvine » vient de *curvature engine* (moteur à courbure), le propulseur supraluminique du roman de science-fiction de Liu Cixin *Le Problème à trois corps* (*The Three-Body Problem*). Nous l'avons choisi parce que le projet vise à rendre l'accès aux données aussi rapide que possible.

## ☁️ CNCF

Curvine est un projet sandbox de la [Cloud Native Computing Foundation](https://www.cncf.io/).

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 Licence

Curvine est sous licence [Apache License 2.0](LICENSE).

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
