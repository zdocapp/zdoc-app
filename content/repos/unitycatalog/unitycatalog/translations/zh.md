<img src="./docs/assets/images/uc-logo.png" width="600px" />

# Unity Catalog：面向数据、AI 与上下文的开放多模态目录

Unity Catalog 是业界唯一面向数据、AI 与智能体的通用治理和本体（Ontology）平台。

- **面向数据与 AI 的统一目录** - 通过单一接口对表数据、非结构化资产、智能体、MCP 与 AI 资产进行治理、审计与安全管控。
- **Unity Ontology（[原型](https://github.com/unitycatalog/unitycatalog/blob/ontology/docs/usage/ontology.md)，将在 1.0 中推出）** - 面向 AI 智能体与人类用户的开放、受治理上下文层，结合了精选业务定义（Pages）、同步的外部知识（Snippets）、业务域（Domains）、RDF/OWL 交换以及内置 MCP 端点。
- **开源 API 与实现** - 提供 OpenAPI 规范与开源实现（Apache 2.0 协议），同时兼容 Apache Hive 的 Metastore API 与 Apache Iceberg 的 REST Catalog API。Unity Catalog 目前是 LF AI and Data Foundation（Linux Foundation 旗下）的沙箱项目。
- **多模态接口支持任意格式、引擎与资产**
  - 多格式支持：具备良好的扩展性，支持 Delta Lake、通过 UniForm 支持 Apache Iceberg 与 Apache Hudi，以及 Apache Parquet、JSON、CSV 等多种格式。
  - 多引擎支持：凭借开放 API，在 Unity 中编目的数据可被众多主流计算引擎读取。
  - 多模态：支持你的全部数据与 AI 资产，包括表、文件、函数和 AI 模型。

当前路线图请参阅 [Unity Catalog 路线图](roadmap.md)。

![UC 主视觉图](./docs/assets/images/uc-hero-with-ontology.png)

### 充满活力的生态系统

这是一个社区共建的项目。Unity Catalog 获得了以下生态伙伴的支持：

- [Amazon Web Services](https://aws.amazon.com/)
- [Confluent](https://www.confluent.io/)
- [Daft (Eventual)](https://github.com/Eventual-Inc/Daft)
- [dbt Labs](https://www.getdbt.com/)
- [DuckDB](https://duckdblabs.com/)
- [Fivetran](https://www.fivetran.com/)
- [Google Cloud](https://cloud.google.com/)
- [Granica](https://granica.ai/)
- [Immuta](https://www.immuta.com/)
- [Informatica](https://www.informatica.com/)
- [Kuzu](https://www.kuzudb.com/)
- [LanceDB](https://lancedb.com/)
- [LangChain](https://www.langchain.com/)
- [LlamaIndex](https://www.llamaindex.ai/)
- [Microsoft Azure](https://azure.microsoft.com)
- [NVIDIA](https://www.nvidia.com/)
- [Onehouse](https://www.onehouse.ai/)
- [PuppyGraph](https://www.puppygraph.com/)
- [RisingWave](https://risingwave.com/)
- [Salesforce](https://www.salesforce.com/)
- [Starburst](https://www.starburst.io/)
- [StarRocks (CelerData)](https://celerdata.com/)
- [Spice AI](https://github.com/spiceai/spiceai)
- [Tecton](https://www.tecton.ai/)
- [Unstructured](https://unstructured.io/)

Unity Catalog 荣幸地托管于 LF AI & Data Foundation。

<a href="https://lfaidata.foundation/projects">
  <img src="./docs/assets/images/lfaidata-project-badge-sandbox-color.png" width="200px" />
</a>

## Unity Ontology

Unity Ontology 是面向所有 AI 智能体与数据消费者的开放、受治理上下文层——无论底层数据是否存储在 Unity Catalog 中。原型已在 [`ontology` 分支](https://github.com/unitycatalog/unitycatalog/tree/ontology)上线，并将随 Unity Catalog 1.0 正式发布。

- **建模知识（Pages 与 Typed Pages）：** 具备草稿/发布评审工作流的精选、受治理业务概念定义。Typed Pages 对映射到表与列的 *Classes*、*Properties* 与 *Relationships* 进行建模，支持 *RDF/OWL* 导入（Turtle、N-Triples、RDF/XML、JSON-LD）以及 Turtle/OWL 导出（计划支持 Apache Ossie 与 OKF）。
- **学习知识（Snippets 与 Connectors）：** 通过可扩展的 Python 连接器（`ai/knowledge`）从 Wiki、术语表和 Markdown 目录同步精炼知识片段，每次同步可替换更新，并可升级为精选 Pages。
- **业务域与访问控制（Domains & Access Control）：** 基于标签的业务域与交互式图谱界面。返回给智能体的每一个页面链接与知识片段都会按调用方在 Unity Catalog 中拥有读取权限的表进行过滤。
- **通过 MCP 实现智能体就绪：** 内置 Streamable HTTP MCP 端点（`/api/2.1/unity-catalog/mcp/ontology`），暴露 `ontology_search`、`ontology_get_asset_info`、`ontology_list_domains`、`ontology_create_page` 与 `ontology_submit_feedback`。

<img src="https://raw.githubusercontent.com/unitycatalog/unitycatalog/ontology/docs/assets/images/ontology/ontology-tour.gif" width="600" alt="浏览示例中的 ontology-demo 领域图谱与类页面，打开领域下的页面并查看知识片段" />

有关概念、MCP 配置与 API 详情，请参阅 [Unity Ontology 指南](https://github.com/unitycatalog/unitycatalog/blob/ontology/docs/usage/ontology.md)，或从 `ontology` 分支运行[交互式演示](https://github.com/unitycatalog/unitycatalog/tree/ontology/examples/knowledge-demo)。

## 快速入门 - Hello UC!

让我们快速体验一下 Unity Catalog。在本指南中，我们将完成以下操作：

- 在一个终端中运行 UC 服务端。
- 在另一个终端中使用 CLI 探索 UC 服务端的内容。仓库中提供了一个示例项目，演示如何将 UC SDK 用于各类资产，同时也便于探索任意 UC 服务端实现的内容。

> 如果你更倾向于在 Docker 中运行 Unity Catalog，请使用 `docker compose up`。更多详情请参阅 [Docker Compose 文档](./docs/docker_compose.md)。

### 前置条件

请确保本地环境满足以下要求：

- 克隆本仓库。
- 确保终端中的 `JAVA_HOME` 环境变量指向 JDK 17 或更高版本（已测试 17、21 和 25）。
- 使用 `build/sbt package` 编译项目。

### 运行 UC 服务端

在克隆后的仓库根目录中打开终端，启动 UC 服务端。

```sh
bin/start-uc-server
```

接下来的步骤请在另一个终端中继续操作。

### 使用 CLI 操作 Delta 表

先列出所有表。

```sh
bin/uc table list --catalog unity --schema default
```

你会看到若干张表。由于数据结构存在嵌套，部分详情会被截断。如需查看完整内容，可为任意命令添加 `--output jsonPretty`。

接下来，获取其中一张表的元数据。

```sh
bin/uc table get --full_name unity.default.numbers
```

可以看到这是一张 Delta 表。针对 Delta 表，该 CLI 可以直接打印表内容片段（由 [Delta Kernel Java](https://delta.io/blog/delta-kernel/) 项目驱动）。让我们试一下。

```sh
bin/uc table read --full_name unity.default.numbers
```

### 使用 DuckDB 操作 Delta 表

如需使用 DuckDB 操作表，你需要先[安装 DuckDB](https://duckdb.org/docs/installation/)（1.0 版本）。启动 DuckDB 并安装几个扩展：在终端中运行 `duckdb` 启动 DuckDB，然后在 DuckDB Shell 中执行以下命令：

```sql
install uc_catalog from core_nightly;
load uc_catalog;
install delta;
load delta;
```

如果你之前安装过这些扩展，可能需要运行 `update extensions` 并重启 DuckDB，后续步骤才能正常工作。

DuckDB 准备就绪后，通过创建 Secret 连接到 UC。

```sql
CREATE SECRET (
      TYPE UC,
      TOKEN 'not-used',
      ENDPOINT 'http://127.0.0.1:8080',
      AWS_REGION 'us-east-2'
 );
```

你会看到输出一张简短表格显示 `Success` = `true`。随后将 `unity` 目录挂载到 DuckDB。

```sql
ATTACH 'unity' AS unity (TYPE UC_CATALOG);
```

现在就可以执行查询了。试试以下命令：

```sql
SHOW ALL TABLES;
SELECT * from unity.default.numbers;
```

你会看到列出的表以及 `numbers` 表打印的内容。如需退出 DuckDB，请按 `Ctrl`+`D`（若你的平台支持）、按 `Ctrl`+`C`，或在 DuckDB Shell 中使用 `.exit` 命令。

### 与 Unity Catalog UI 交互

![UC UI](./docs/assets/images/uc-ui.png)

如需使用 Unity Catalog UI，请打开新终端并确保已先启动 UC 服务端（例如 `./bin/start-uc-server`）。

**前置条件**

- Node: https://nodejs.org/en/download/package-manager
- Bun: https://bun.com/docs/installation

**如何通过 bun 启动 UI**

```
cd /ui
bun install
bun run start
```

## CLI 教程

你可以通过 CLI 与 Unity Catalog 服务端交互，创建并管理目录（catalog）、模式（schema）与表（table），操作卷（volume）与函数（function）等。更多详情请参阅 [CLI 使用指南](docs/usage/cli.md)。

## API 与兼容性

- OpenAPI 规范：请参阅 [Unity Catalog Rest API](https://unitycatalog.io/docs/api/)。
- 兼容性与稳定性：相关 API 目前仍在演进中，不应假定其已稳定。

## 构建 Unity Catalog

Unity Catalog 使用 [sbt](https://www.scala-sbt.org/) 构建。

如需构建 UC（包含 [Spark 集成](./connectors/spark)模块），请运行以下命令：

```sh
build/sbt clean package publishLocal
```

更多命令请参阅 [sbt 文档](https://www.scala-sbt.org/1.x/docs/)。

## 部署

- 如需创建可用于部署 UC 服务端或运行 CLI 的压缩包（tarball），请运行以下命令：
  ```sh
  build/sbt createTarball
  ```
  这将在 `target` 目录下生成一个压缩包。更多详情请参阅完整的[部署指南](docs/server/deployment.md)。

## 编译与测试

- 按适合你系统的方式安装 JDK 17 或更高版本（已测试 17、21 和 25），并将其设为默认 Java 版本（例如通过环境变量 `JAVA_HOME`）。
- 仅编译全部代码而不运行测试，请运行以下命令：
  ```sh
  build/sbt clean compile
  ```
- 编译并执行测试，请运行以下命令。它与 `build/sbt test` 运行相同的测试，但会根据机器 CPU 和内存拆分到多个并行 JVM 中执行（参见 `dev/run-tests.py --help`）：
  ```sh
  dev/run-tests.py
  ```
  在配置较低、脚本仅分配 1–2 个 JVM 的机器上，可改为串行运行测试：
  ```sh
  build/sbt -J-Xmx2G clean test
  ```
- 运行带覆盖率统计的测试，请执行以下命令：
  ```sh
  build/sbt -J-Xmx2G jacoco
  ```
- 如需更新 API 规范，只需修改 `api/all.yaml`，然后运行以下命令：
  ```sh
  build/sbt generate
  ```
  这将重新生成 UC 服务端中的 OpenAPI 数据模型，以及客户端 SDK 中的数据模型和 API。
- 如需格式化代码，请运行以下命令：
  ```sh
  build/sbt javafmtAll
  ```

## 配置 IDE

推荐使用 IntelliJ 开发 Unity Catalog。以下步骤说明如何将项目导入 IntelliJ：

1. 将 Unity Catalog 克隆到本地目录，例如 `~/unitycatalog`。
2. 选择 `File` > `New Project` > `Project from Existing Sources...` 并选择 `~/unitycatalog`。
3. 在 `Import project from external model` 下选择 `sbt`，点击 `Next`。
4. 点击 `Finish`。

Java 代码遵循 [Google 代码风格](https://google.github.io/styleguide/javaguide.html)，可通过 `build/sbt javafmtAll` 应用，CI 会运行 `build/sbt javafmtCheck` 进行检查（仅检查主源码；`javafmtCheckAll` 还会检查测试源码）。

构建使用了 [sbt-java-formatter](https://github.com/sbt/sbt-java-formatter) 0.13.1，并配置了 `javafmtFormatterCompatibleJavaVersion := 17`（google-java-format **1.28.0**）。请将 IDE 插件指向同一 GJF 版本；更高版本的插件会与 `javafmtCheck` 冲突。

### 为 Eclipse/IntelliJ 配置代码格式化插件

请按照 [Eclipse](https://github.com/google/google-java-format#eclipse) 或 [IntelliJ](https://github.com/google/google-java-format#intellij-android-studio-and-other-jetbrains-ides) 的说明安装 **google-java-format** 插件（注意 IntelliJ 所需的手动配置步骤）。

### 使用更新版本的 JDK

构建脚本[要求 JDK 17 或更高版本](./build.sbt)。CI 会在 JDK 17、21 和 25 上运行测试。无论使用哪个 JDK 进行构建，主 Java 源码均保持面向 Java 11（Java 客户端与连接器）和 Java 17（服务端与 CLI）。对于高于 25 的 JDK，[当前 sbt 版本](./project/build.properties)可能会设定上限；请参阅 [JDK 兼容性](https://docs.scala-lang.org/overviews/jdk-compatibility/overview.html)文档。

### 使用 mkdocs 预览文档

有关如何参与文档贡献的概览，请参阅我们的[贡献介绍](./docs/README.md)。官方文档请访问 [https://docs.unitycatalog.io/](https://docs.unitycatalog.io/)。

# Docker 构建

你可以在本地构建 Unity Catalog Server 或 UI 镜像用于本地测试，只需本机安装 Docker 即可。此外，如果你位于企业防火墙后，只需为 Unity Catalog 服务端构建添加环境变量 `MAVEN_PROXY_URL=https://maven-proxy.your-company.com`，或为 Unity Catalog UI 构建添加 `NPM_PROXY_URL=https://npm-proxy.your-company.com/`。如果不需要代理，也可以不设置任何变量直接运行以下命令。

## Unity Catalog Server

```bash
docker build \
  --build-arg MAVEN_PROXY_URL="$MAVEN_PROXY_URL" \
  -t unitycatalog/unitycatalog:local \
  .
```

## Unity Catalog UI

```bash
docker build \
  --build-arg NPM_PROXY_URL="$NPM_PROXY_URL" \
  -t unitycatalog/unitycatalog-ui:local \
  ./ui
```
