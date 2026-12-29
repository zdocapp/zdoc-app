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
  Junte-se ao CNCF Slack e, em seguida, ao canal <code>#curvine</code>.
</p>

<p align="center">
  <b>O sistema de arquivos nativo de IA e nativo em nuvem.</b><br>
  Semântica POSIX completa sobre armazenamento de objetos, com cache distribuído em múltiplas camadas integrado.<br>
  Construído em Rust para treinamento de IA, inferência e plataformas de agentes de IA.
</p>

<p align="center">
  <a href="#-quick-start">Início rápido</a> ·
  <a href="https://curvineio.github.io/docs/">Documentação</a> ·
  <a href="#-performance">Benchmarks</a> ·
  <a href="#-community">Comunidade</a>
</p>

---

## ✨ Por que Curvine

O armazenamento de objetos é barato e durável, mas cargas de trabalho de IA esperam um sistema de arquivos local rápido. O Curvine fica entre os dois: seus dados permanecem no S3 (ou em qualquer armazenamento compatível), e suas aplicações enxergam um sistema de arquivos POSIX sustentado por um cache em memória, SSD e HDD.

- **Rápido o suficiente para GPUs.** Em uma [comparação do MLPerf Storage v2.0](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) nos mesmos tipos de instância da AWS, o Curvine de código aberto superou os resultados submetidos pelo Alluxio Enterprise AI em utilização de aceleradores em 6 de 8 execuções.
- **Compatibilidade POSIX real.** A montagem FUSE [passou em 1.129 testes de sistema de arquivos do Linux Test Project (LTP) sem falhas](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility), permitindo que ferramentas como `git`, Vite e `inotify` funcionem sem alterações.
- **Feito para agentes em escala.** Um único cluster comporta 5 bilhões de arquivos. No Kubernetes, um novo volume é apenas um `mkdir`, permitindo [executar mais de 10.000 pods de agentes com estado no EKS](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) sem chamadas de API de nuvem por volume.
- **Comprovado em inferência de LLM.** A AWS publicou uma arquitetura de referência para [cache KV em camadas no Amazon SageMaker HyperPod com Curvine](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/).
- **Sem aprisionamento tecnológico.** Os arquivos são mapeados 1:1 para caminhos de objetos no S3. Os dados persistidos no seu bucket continuam legíveis como objetos comuns, mesmo quando o Curvine está desligado.

## 🚀 Início rápido

### Experimente com Docker

Inicie um cluster de demonstração de nó único (um master, um worker) com um comando:

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

O script exibe o endereço da interface Web e os comandos para inspecionar e remover os contêineres.

### Implantar no Kubernetes

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Cluster Curvine
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# Driver CSI, assim que o cluster estiver acessível
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

Consulte os [charts Helm](https://github.com/CurvineIO/curvine-helm) para configuração e o [guia do driver CSI](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) para criar uma `StorageClass`.

### Compilar e executar a partir do código-fonte

Siga as [instruções de compilação](https://curvineio.github.io/docs/Deploy/build-instructions/) para gerar um pacote em `build/dist` e depois execute:

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # monta em /curvine-fuse

bin/cv report                 # verificar status do cluster
bin/cv fs mkdir /hello
ls /curvine-fuse
```

Para parar, execute os mesmos scripts com `stop` na ordem inversa: `curvine-fuse.sh`, `curvine-worker.sh` e depois `curvine-master.sh`.

Interfaces Web: master em `http://<host>:9001`, worker em `http://<host>:9002`.

O [guia de início rápido](https://curvineio.github.io/docs/Deploy/quick-start/) detalha cada etapa.

## 📈 Casos de uso

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| Caso de uso | O que o Curvine faz |
| --- | --- |
| **Armazenamento para plataformas de agentes de IA** | Dá a dezenas de milhares de pods de agentes com estado seus próprios workspaces POSIX, provisionados em milissegundos e sem limites de volume por nó. |
| **Treinamento de LLM** | Faz cache de conjuntos de dados e checkpoints próximos aos nós GPU para que o treinamento passe menos tempo esperando por E/S. |
| **Distribuição de modelos** | Distribui pesos de modelos entre regiões pelo cache em vez de baixar do armazenamento de objetos em cada nó. |
| **Data lakes multimodais** | Serve imagens, vídeo e conjuntos de dados Lance via POSIX sem copiá-los para o disco local. |
| **Aceleração OLAP** | Faz cache de dados quentes para motores com separação entre computação e armazenamento, como o StarRocks. |
| **Processamento de big data** | Fornece armazenamento de shuffle remoto para jobs do Spark usando o Apache Celeborn. |
| **Cache multinuvem** | Coloca uma única camada de cache à frente do armazenamento de objetos de diferentes provedores de nuvem. |

<details>
<summary><b>Ver cada caso de uso em ação</b></summary>

**Armazenamento para plataformas de agentes de IA**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**Treinamento de LLM**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**Distribuição de modelos**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**Data lakes multimodais**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**Aceleração OLAP**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**Cache multinuvem**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ Arquitetura

![Arquitetura do Curvine: camada de acesso, camada de protocolo, núcleo do cluster e camada de armazenamento](images/curvine-architecture.png)

O Curvine possui quatro camadas, diferenciadas por cores no diagrama acima:

- **Camada de acesso.** As cargas de trabalho no topo: pods de agentes de IA, jobs de treinamento e inferência, motores OLAP e de big data, e a CLI `cv`.
- **Camada de protocolo.** Ferramentas existentes se conectam sem alterações de código via POSIX (FUSE), gateway compatível com S3, API Hadoop FileSystem, SDKs Java/Python/Rust ou driver CSI do Kubernetes.
- **Núcleo do cluster.**
  - O *plano de controle* é um **master** replicado por Raft que gerencia metadados, namespace, escalonamento e coordenação do cluster. Ele também serve a interface Web e métricas.
  - O *plano de dados* é um conjunto de **workers** que servem dados a partir de um cache memória → SSD → HDD, promovendo dados quentes e removendo dados frios automaticamente.
- **Camada de armazenamento.** O armazenamento de objetos mantém a cópia durável: AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO, qualquer outro armazenamento compatível com S3 ou HDFS.

Requisições de metadados vão para o master via RPC. Os dados trafegam diretamente entre clientes e workers. Em caso de cache miss, os workers leem do armazenamento de objetos, e as gravações são persistidas nele. No Kubernetes, o driver CSI expõe a montagem FUSE como um PVC, de modo que criar um volume cria apenas um diretório e leva milissegundos.

## 🧩 Recursos

| Área | Detalhes |
| --- | --- |
| **Acesso** | POSIX via FUSE (`open`, `read`, `write`, `seek`, `rename`, `list`), gateway S3, API Hadoop FileSystem, SDKs Java/Python/Rust |
| **Kubernetes** | Driver CSI com provisionamento dinâmico e vinculação `Immediate`; charts Helm para o cluster |
| **Backends de armazenamento** | AWS S3, Azure Blob Storage, Google Cloud Storage, Alibaba Cloud OSS, MinIO e outros armazenamentos compatíveis com S3, HDFS |
| **Cache** | Camadas Memória → SSD → HDD, promoção automática de dados quentes, remoção e replicação |
| **Desempenho** | Rust e E/S assíncrona com Tokio, caminhos de dados zero-copy, sem coletor de lixo; cerca de 100 µs de latência e mais de 100K QPS sustentados |
| **Escala** | Até 5 bilhões de arquivos em um único cluster |
| **Confiabilidade** | Metadados replicados via Raft; arquivos mapeados 1:1 para caminhos de objetos, permanecendo legíveis diretamente no armazenamento de objetos |
| **Observabilidade** | Métricas integradas e interface Web para cada componente |

## 📊 Desempenho

### Operações de metadados

40 clientes concorrentes. Os números de JuiceFS e OSS vêm do [benchmark publicado pelo JuiceFS](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs).

| Operação | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Taxa de leitura vs. Alluxio

Leituras de 256 KB em hardware idêntico. Os números do Alluxio vêm da [comparação publicada pelo próprio Alluxio](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/). "N/A" significa que o Alluxio não publicou resultado para essa contagem de threads.

| Threads | Sequencial: Curvine (GiB/s) | Sequencial: Alluxio OSS (GiB/s) | Aleatória: Curvine (GiB/s) | Aleatória: Alluxio OSS (GiB/s) |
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

Em cargas de trabalho de shuffle de big data em produção, o Curvine usou mais de 90% menos memória e mais de 50% menos CPU que o Alluxio.

Mais resultados, incluindo FIO e leituras de arquivos pequenos, estão na [documentação de benchmarks](https://curvineio.github.io/docs/Benchmark/).

## 📚 Saiba mais

- [Documentação](https://curvineio.github.io/docs/)
- [Aprofundamentos na arquitetura](https://curvineio.github.io/docs/Architecture/)
- [Boas práticas](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki: faça perguntas sobre a base de código](https://deepwiki.com/CurvineIO/curvine)
- [Blog](https://curvineio.github.io/blog)

## 💬 Comunidade

- **Chat:** Junte-se ao [CNCF Slack](https://inviter.co/cncf), depois procure e junte-se ao canal `#curvine`, ou converse no [Discord](https://discord.gg/xfxMQKv3)
- **Perguntas e ideias:** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **Bugs e solicitações de recursos:** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Usando o Curvine?** Adicione sua empresa em [ADOPTERS.md](ADOPTERS.md).
- **Direção do projeto:** veja o [roadmap](ROADMAP.md) e a [governança](GOVERNANCE.md).

## 🤝 Contribuindo

Contribuições são bem-vindas. Leia o [guia de contribuição](CONTRIBUTING.md) para começar e procure issues marcadas com [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue).

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

Feito com [contrib.rocks](https://contrib.rocks/).

## 🪐 Sobre o nome

"Curvine" vem de *curvature engine* (motor de curvatura), a propulsão mais rápida que a luz do romance de ficção científica de Liu Cixin *O Problema dos Três Corpos* (*The Three-Body Problem*). Escolhemos esse nome porque o projeto busca tornar o acesso a dados o mais rápido possível.

## ☁️ CNCF

O Curvine é um projeto sandbox da [Cloud Native Computing Foundation](https://www.cncf.io/).

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 Licença

O Curvine é licenciado sob a [Apache License 2.0](LICENSE).

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
