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
  加入 CNCF Slack，然后加入 <code>#curvine</code> 频道。
</p>

<p align="center">
  <b>AI 原生、云原生文件系统。</b><br>
  在对象存储之上提供完整的 POSIX 语义，并内置多级分布式缓存。<br>
  使用 Rust 构建，专为 AI 训练、推理与 AI 智能体平台而设计。
</p>

<p align="center">
  <a href="#-quick-start">快速开始</a> ·
  <a href="https://curvineio.github.io/docs/">文档</a> ·
  <a href="#-performance">基准测试</a> ·
  <a href="#-community">社区</a>
</p>

---

## ✨ 为什么选择 Curvine

对象存储成本低廉且持久可靠，但 AI 工作负载往往期望一个高速的本地文件系统。Curvine 正好架起两者之间的桥梁：你的数据依然保存在 S3（或任何兼容的对象存储）中，而应用程序看到的是由内存、SSD 与 HDD 缓存支撑的 POSIX 文件系统。

- **足够快，满足 GPU 需求。** 在相同 AWS 实例规格下的 [MLPerf Storage v2.0 对比测试](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) 中，开源版 Curvine 在 8 项测试中有 6 项在加速器利用率上超越了 Alluxio Enterprise AI 提交的结果。
- **真正的 POSIX 兼容性。** FUSE 挂载 [以零失败通过了 1,129 项 Linux Test Project（LTP）文件系统测试](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility)，因此 `git`、Vite 和 `inotify` 等工具无需修改即可直接运行。
- **为大规模智能体而生。** 单个集群可容纳 50 亿个文件。在 Kubernetes 上，新建一个卷只需一次 `mkdir`，因此你可以在 [EKS 上运行 10,000+ 有状态智能体 Pod](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks)，而无需按卷调用云端 API。
- **经过 LLM 推理验证。** AWS 发布了 [基于 Amazon SageMaker HyperPod 与 Curvine 的分层 KV 缓存](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/) 参考架构。
- **无厂商锁定。** 文件与 S3 中的对象路径 1:1 映射。即使 Curvine 停止运行，持久化到存储桶中的数据依然可以作为普通对象直接读取。

## 🚀 快速开始

### 使用 Docker 体验

一条命令即可启动单节点演示集群（1 个 master，1 个 worker）：

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

脚本会输出 Web UI 地址以及查看和清理容器的命令。

### 部署到 Kubernetes

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Curvine 集群
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# 集群就绪后安装 CSI 驱动
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

配置说明请参阅 [Helm charts](https://github.com/CurvineIO/curvine-helm)，创建 `StorageClass` 请参阅 [CSI 驱动指南](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/)。

### 从源码编译并运行

按照 [编译指南](https://curvineio.github.io/docs/Deploy/build-instructions/) 在 `build/dist` 目录生成安装包，然后执行：

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # 挂载到 /curvine-fuse

bin/cv report                 # 检查集群状态
bin/cv fs mkdir /hello
ls /curvine-fuse
```

如需停止，按相反顺序带 `stop` 参数执行相同脚本即可：`curvine-fuse.sh`、`curvine-worker.sh`，最后 `curvine-master.sh`。

Web UI：master 位于 `http://<host>:9001` ，worker 位于 `http://<host>:9002` 。

[快速开始指南](https://curvineio.github.io/docs/Deploy/quick-start/) 对每一步都有详细说明。

## 📈 应用场景

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| 应用场景 | Curvine 的作用 |
| --- | --- |
| **AI 智能体平台存储** | 为数万个有状态智能体 Pod 提供各自独立的 POSIX 工作区，毫秒级完成供给，且不受单节点卷数量限制。 |
| **LLM 训练** | 将数据集与检查点缓存在 GPU 节点旁，减少训练过程中等待 I/O 的时间。 |
| **模型分发** | 通过缓存跨区域分发模型权重，而无需每个节点各自从对象存储拉取。 |
| **多模态数据湖** | 直接通过 POSIX 访问图像、视频和 Lance 数据集，无需复制到本地磁盘。 |
| **OLAP 加速** | 为 StarRocks 等存算分离引擎缓存热点数据。 |
| **大数据处理** | 使用 Apache Celeborn 为 Spark 作业提供远程 shuffle 存储。 |
| **多云缓存** | 在不同云厂商的对象存储前端提供统一的缓存层。 |

<details>
<summary><b>查看各场景实际运行效果</b></summary>

**AI 智能体平台存储**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**LLM 训练**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**模型分发**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**多模态数据湖**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**OLAP 加速**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**多云缓存**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ 架构

![Curvine 架构：访问层、协议层、集群核心与存储层](images/curvine-architecture.png)

Curvine 包含四个层次，如上图所示以不同颜色区分：

- **接入层（Access layer）。** 顶层工作负载：AI 智能体 Pod、训练与推理任务、OLAP 及大数据引擎，以及 `cv` CLI。
- **协议层（Protocol layer）。** 现有工具无需修改代码即可通过 POSIX（FUSE）、S3 兼容网关、Hadoop FileSystem API、Java/Python/Rust SDK 或 Kubernetes CSI 驱动接入。
- **集群核心（Cluster core）。**
  - *控制面* 是基于 Raft 复制的 **master**，负责元数据、命名空间、调度与集群协调，同时提供 Web UI 与指标。
  - *数据面* 是一组 **worker**，从 内存 → SSD → HDD 缓存中提供数据服务，自动晋升热点数据并淘汰冷数据。
- **存储层（Storage layer）。** 对象存储负责保存持久化副本：AWS S3、Azure Blob Storage、Google Cloud Storage、阿里云 OSS、MinIO、其他任意 S3 兼容存储或 HDFS。

元数据请求通过 RPC 发送至 master。数据在客户端与 worker 之间直接传输。当发生缓存未命中时，worker 会从对象存储读取数据，写入操作也会持久化回对象存储。在 Kubernetes 上，CSI 驱动将 FUSE 挂载暴露为 PVC，因此创建卷只需创建一个目录，耗时仅数毫秒。

## 🧩 核心特性

| 维度 | 详情 |
| --- | --- |
| **访问方式** | 基于 FUSE 的 POSIX（`open`、`read`、`write`、`seek`、`rename`、`list`）、S3 网关、Hadoop FileSystem API、Java/Python/Rust SDK |
| **Kubernetes** | 支持动态供给与 `Immediate` 绑定的 CSI 驱动；提供集群 Helm charts |
| **存储后端** | AWS S3、Azure Blob Storage、Google Cloud Storage、阿里云 OSS、MinIO 及其他 S3 兼容存储、HDFS |
| **缓存能力** | 内存 → SSD → HDD 多级分层，自动热点晋升、淘汰与副本复制 |
| **性能表现** | 基于 Rust 与 Tokio 异步 I/O，零拷贝数据路径，无垃圾回收；约 100 µs 延迟，持续吞吐超过 100K QPS |
| **规模扩展** | 单集群支持高达 50 亿个文件 |
| **可靠性** | 基于 Raft 的元数据多副本；文件与对象路径 1:1 映射，可直接从对象存储读取 |
| **可观测性** | 每个组件均内置指标监控与 Web UI |

## 📊 性能表现

### 元数据操作

40 个并发客户端。JuiceFS 与 OSS 数据来自 [JuiceFS 公开的基准测试](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs)。

| 操作 | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### 读取吞吐量对比 Alluxio

在相同硬件上进行 256 KB 读取测试。Alluxio 数据来自 [Alluxio 官方发布的对比报告](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/)。“N/A”表示 Alluxio 未公布该线程数下的测试结果。

| 线程数 | 顺序读取：Curvine (GiB/s) | 顺序读取：Alluxio OSS (GiB/s) | 随机读取：Curvine (GiB/s) | 随机读取：Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### 资源占用

在生产环境的大数据 shuffle 工作负载中，Curvine 相比 Alluxio 节省了超过 90% 的内存与超过 50% 的 CPU。

更多包括 FIO 与小文件读取在内的测试结果，请参阅 [基准测试文档](https://curvineio.github.io/docs/Benchmark/)。

## 📚 了解更多

- [文档](https://curvineio.github.io/docs/)
- [架构深度解析](https://curvineio.github.io/docs/Architecture/)
- [最佳实践](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki：针对代码库提问](https://deepwiki.com/CurvineIO/curvine)
- [博客](https://curvineio.github.io/blog)

## 💬 社区

- **交流群：** 加入 [CNCF Slack](https://inviter.co/cncf)，搜索并加入 `#curvine` 频道，或在 [Discord](https://discord.gg/xfxMQKv3) 上交流。
- **问答与想法：** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **缺陷与功能需求：** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **正在使用 Curvine？** 欢迎将你的公司添加到 [ADOPTERS.md](ADOPTERS.md)。
- **项目规划：** 请查看 [路线图](ROADMAP.md) 与 [治理规范](GOVERNANCE.md)。

## 🤝 参与贡献

欢迎参与贡献。请阅读 [贡献指南](CONTRIBUTING.md) 开始上手，并关注带有 [`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue) 标签的议题。

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

由 [contrib.rocks](https://contrib.rocks/) 生成。

## 🪐 名称由来

“Curvine”源自刘慈欣科幻小说《三体》中的超光速推进器——曲率引擎（*curvature engine*）。我们以此命名，寓意本项目致力于让数据访问尽可能快。

## ☁️ CNCF

Curvine 是 [Cloud Native Computing Foundation](https://www.cncf.io/) 沙箱项目。

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 许可证

Curvine 基于 [Apache License 2.0](LICENSE) 开源。

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
