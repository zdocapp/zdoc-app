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
  Tritt CNCF Slack bei und anschließend dem Kanal <code>#curvine</code> bei.
</p>

<p align="center">
  <b>Das KI-native, Cloud-native Dateisystem.</b><br>
  Vollständige POSIX-Semantik auf Objektspeicher mit einem integrierten mehrstufigen verteilten Cache.<br>
  Entwickelt in Rust für KI-Training, Inferenz und KI-Agenten-Plattformen.
</p>

<p align="center">
  <a href="#-quick-start">Schnellstart</a> ·
  <a href="https://curvineio.github.io/docs/">Dokumentation</a> ·
  <a href="#-performance">Benchmarks</a> ·
  <a href="#-community">Community</a>
</p>

---

## ✨ Warum Curvine

Objektspeicher ist günstig und langlebig, aber KI-Workloads erwarten ein schnelles lokales Dateisystem. Curvine sitzt dazwischen: Ihre Daten bleiben in S3 (oder einem kompatiblen Speicher) und Ihre Anwendungen sehen ein POSIX-Dateisystem, das von einem Speicher-, SSD- und HDD-Cache unterstützt wird.

- **Schnell genug für GPUs.** In einem [MLPerf Storage v2.0 Vergleich](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) auf denselben AWS-Instanztypen übertraf das Open-Source-Curvine die eingereichten Ergebnisse von Alluxio Enterprise AI bei der Beschleunigerauslastung in 6 von 8 Läufen.
- **Echte POSIX-Kompatibilität.** Das FUSE-Mount [bestand 1.129 Dateisystemtests des Linux Test Project (LTP) ohne Fehler](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility), sodass Tools wie `git`, Vite und `inotify` ohne Änderungen funktionieren.
- **Gebaut für Agenten im großen Maßstab.** Ein einzelner Cluster verwaltet 5 Milliarden Dateien. Unter Kubernetes ist ein neues Volume nur ein `mkdir`, sodass Sie [über 10.000 zustandsbehaftete Agenten-Pods auf EKS ausführen](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) können – ganz ohne Cloud-API-Aufrufe pro Volume.
- **Bewährt bei der LLM-Inferenz.** AWS hat eine Referenzarchitektur für [mehrstufigen KV-Cache auf Amazon SageMaker HyperPod mit Curvine](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/) veröffentlicht.
- **Kein Vendor Lock-in.** Dateien werden 1:1 auf Objektpfade in S3 abgebildet. In Ihrem Bucket persistierte Daten bleiben als einfache Objekte lesbar, selbst wenn Curvine nicht läuft.

## 🚀 Schnellstart

### Mit Docker ausprobieren

Starten Sie einen Einzelknoten-Demo-Cluster (ein Master, ein Worker) mit einem Befehl:

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

Das Skript gibt die Adresse der Web-UI sowie die Befehle zum Inspizieren und Entfernen der Container aus.

### Auf Kubernetes bereitstellen

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Curvine-Cluster
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# CSI-Treiber, sobald der Cluster erreichbar ist
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

Siehe die [Helm-Charts](https://github.com/CurvineIO/curvine-helm) für die Konfiguration und den [CSI-Treiber-Leitfaden](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) zum Erstellen einer `StorageClass`.

### Aus dem Quellcode bauen und ausführen

Folgen Sie der [Bauanleitung](https://curvineio.github.io/docs/Deploy/build-instructions/), um ein Paket in `build/dist` zu erstellen, und führen Sie dann aus:

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # bindet unter /curvine-fuse ein

bin/cv report                 # Cluster-Status prüfen
bin/cv fs mkdir /hello
ls /curvine-fuse
```

Zum Beenden führen Sie dieselben Skripte mit `stop` in umgekehrter Reihenfolge aus: `curvine-fuse.sh`, `curvine-worker.sh` und dann `curvine-master.sh`.

Web-UIs: Master unter `http://<host>:9001`, Worker unter `http://<host>:9002`.

Der [Schnellstart-Leitfaden](https://curvineio.github.io/docs/Deploy/quick-start/) erklärt jeden Schritt im Detail.

## 📈 Anwendungsfälle

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| Anwendungsfall | Was Curvine leistet |
| --- | --- |
| **Speicher für KI-Agenten-Plattformen** | Stellt Zehntausenden zustandsbehafteten Agenten-Pods eigene POSIX-Arbeitsbereiche in Millisekunden bereit, ohne Volume-Limits pro Knoten. |
| **LLM-Training** | Cached Datensätze und Checkpoints direkt neben GPU-Knoten, sodass das Training weniger Zeit auf I/O wartet. |
| **Modellverteilung** | Verteilt Modellgewichte über Regionen hinweg durch den Cache, statt auf jedem Knoten aus dem Objektspeicher zu laden. |
| **Multimodale Data Lakes** | Stellt Bilder, Videos und Lance-Datensätze über POSIX bereit, ohne sie auf lokale Festplatten zu kopieren. |
| **OLAP-Beschleunigung** | Cached heiße Daten für Engines mit getrennter Rechen- und Speicherarchitektur wie StarRocks. |
| **Big-Data-Verarbeitung** | Bietet Remote-Shuffle-Speicher für Spark-Jobs mit Apache Celeborn. |
| **Multi-Cloud-Caching** | Legt eine einheitliche Cache-Schicht vor Objektspeicher verschiedener Cloud-Anbieter. |

<details>
<summary><b>Jeden Anwendungsfall in Aktion ansehen</b></summary>

**Speicher für KI-Agenten-Plattformen**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**LLM-Training**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**Modellverteilung**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**Multimodale Data Lakes**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**OLAP-Beschleunigung**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**Multi-Cloud-Caching**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ Architektur

![Curvine-Architektur: Zugriffsschicht, Protokollschicht, Cluster-Kern und Speicherschicht](images/curvine-architecture.png)

Curvine besteht aus vier Schichten, die im obigen Diagramm farblich gekennzeichnet sind:

- **Zugriffsschicht (Access layer).** Die Workloads darüber: KI-Agenten-Pods, Trainings- und Inferenz-Jobs, OLAP- und Big-Data-Engines sowie die `cv`-CLI.
- **Protokollschicht (Protocol layer).** Bestehende Tools verbinden sich ohne Codeänderungen über POSIX (FUSE), ein S3-kompatibles Gateway, die Hadoop-FileSystem-API, Java-/Python-/Rust-SDKs oder den Kubernetes-CSI-Treiber.
- **Cluster-Kern (Cluster core).**
  - Die *Control Plane* ist ein Raft-replizierter **Master**, der Metadaten, den Namensraum, Scheduling und Cluster-Koordination verwaltet. Er stellt auch die Web-UI und Metriken bereit.
  - Die *Data Plane* besteht aus **Workern**, die Daten aus einem Speicher → SSD → HDD-Cache bereitstellen, heiße Daten automatisch hochstufen und kalte Daten verdrängen.
- **Speicherschicht (Storage layer).** Der Objektspeicher hält die dauerhafte Kopie: AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, jeden anderen S3-kompatiblen Speicher oder HDFS.

Metadatenanfragen gehen per RPC an den Master. Daten fließen direkt zwischen Clients und Workern. Bei einem Cache-Miss lesen Worker aus dem Objektspeicher, und Schreibvorgänge werden dorthin persistiert. Unter Kubernetes stellt der CSI-Treiber das FUSE-Mount als PVC bereit, sodass das Erstellen eines Volumes nur ein Verzeichnis anlegt und Millisekunden dauert.

## 🧩 Funktionen

| Bereich | Details |
| --- | --- |
| **Zugriff** | POSIX via FUSE (`open`, `read`, `write`, `seek`, `rename`, `list`), S3-Gateway, Hadoop-FileSystem-API, Java-/Python-/Rust-SDKs |
| **Kubernetes** | CSI-Treiber mit dynamischer Bereitstellung und `Immediate`-Binding; Helm-Charts für den Cluster |
| **Speicher-Backends** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO und andere S3-kompatible Speicher, HDFS |
| **Caching** | Speicher → SSD → HDD-Stufen, automatische Hochstufung heißer Daten, Verdrängung und Replikation |
| **Leistung** | Rust und Tokio Async-I/O, Zero-Copy-Datenpfade, kein Garbage Collector; ca. 100 µs Latenz und über 100K QPS dauerhaft |
| **Skalierung** | Bis zu 5 Milliarden Dateien in einem Cluster |
| **Zuverlässigkeit** | Raft-replizierte Metadaten; Dateien werden 1:1 auf Objektpfade abgebildet, sodass Daten direkt aus dem Objektspeicher lesbar bleiben |
| **Observability** | Integrierte Metriken und Web-UI für jede Komponente |

## 📊 Leistung

### Metadaten-Operationen

40 gleichzeitige Clients. Die Zahlen für JuiceFS und OSS stammen aus dem [veröffentlichten Benchmark von JuiceFS](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs).

| Operation | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Lesedurchsatz vs. Alluxio

256-KB-Lesevorgänge auf identischer Hardware. Die Zahlen für Alluxio stammen aus [Alluxios eigenem veröffentlichten Vergleich](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/). „N/A“ bedeutet, dass Alluxio für diese Thread-Anzahl kein Ergebnis veröffentlicht hat.

| Threads | Sequenziell: Curvine (GiB/s) | Sequenziell: Alluxio OSS (GiB/s) | Zufällig: Curvine (GiB/s) | Zufällig: Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### Ressourcenverbrauch

In produktiven Big-Data-Shuffle-Workloads verbrauchte Curvine über 90 % weniger Speicher und über 50 % weniger CPU als Alluxio.

Weitere Ergebnisse, einschließlich FIO und Small-File-Reads, finden Sie in der [Benchmark-Dokumentation](https://curvineio.github.io/docs/Benchmark/).

## 📚 Mehr erfahren

- [Dokumentation](https://curvineio.github.io/docs/)
- [Architektur-Deep-Dives](https://curvineio.github.io/docs/Architecture/)
- [Best Practices](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki: Fragen zur Codebasis stellen](https://deepwiki.com/CurvineIO/curvine)
- [Blog](https://curvineio.github.io/blog)

## 💬 Community

- **Chat:** Treten Sie dem [CNCF Slack](https://inviter.co/cncf) bei, suchen Sie den Kanal `#curvine` und treten Sie ihm bei, oder chatten Sie auf [Discord](https://discord.gg/xfxMQKv3)
- **Fragen und Ideen:** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **Fehler und Funktionswünsche:** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Nutzen Sie Curvine?** Fügen Sie Ihr Unternehmen zu [ADOPTERS.md](ADOPTERS.md) hinzu.
- **Projektausrichtung:** Siehe die [Roadmap](ROADMAP.md) und [Governance](GOVERNANCE.md).

## 🤝 Mitwirken

Beiträge sind willkommen. Lesen Sie den [Leitfaden zum Mitwirken](CONTRIBUTING.md), um loszulegen, und schauen Sie nach Issues mit dem Label [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue).

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

Erstellt mit [contrib.rocks](https://contrib.rocks/).

## 🪐 Über den Namen

„Curvine“ stammt von *curvature engine* (Krümmungsantrieb), dem Überlichtantrieb aus Liu Cixins Science-Fiction-Roman *Die drei Sonnen* (*The Three-Body Problem*). Wir haben diesen Namen gewählt, weil es bei dem Projekt darum geht, den Datenzugriff so schnell wie möglich zu machen.

## ☁️ CNCF

Curvine ist ein Sandbox-Projekt der [Cloud Native Computing Foundation](https://www.cncf.io/).

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 Lizenz

Curvine steht unter der [Apache License 2.0](LICENSE).

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
