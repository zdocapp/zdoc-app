<p align="center">
<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/images/kafka-logo-readme-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/kafka-logo-readme-dark.svg">
  <img src="docs/images/kafka-logo-readme-light.svg" alt="Kafka Logo" width="50%"> 
</picture>
</p>

[![CI](https://github.com/apache/kafka/actions/workflows/ci.yml/badge.svg?branch=trunk&event=push)](https://github.com/apache/kafka/actions/workflows/ci.yml?query=event%3Apush+branch%3Atrunk)
[![不稳定测试报告](https://github.com/apache/kafka/actions/workflows/generate-reports.yml/badge.svg?branch=trunk&event=schedule)](https://github.com/apache/kafka/actions/workflows/generate-reports.yml?query=event%3Aschedule+branch%3Atrunk)

[**Apache Kafka**](https://kafka.apache.org) 是一个开源分布式事件流平台，被数千家公司用于高性能数据管道、流分析、数据集成以及关键任务型应用。

你需要先安装 [Java](http://www.oracle.com/technetwork/java/javase/downloads/index.html)。

我们使用 Java 17 和 25 构建并测试 Apache Kafka。javac 的 `release` 参数在 clients 和 streams 模块中设置为 `11`，在其余模块中设置为 `17`，以确保与它们各自支持的最低 Java 版本兼容。同样，scalac 的 `release` 参数在 streams 模块中设置为 `11`，在其余模块中设置为 `17`。

Scala 2.13 是 Apache Kafka 唯一支持的版本。

### 构建并运行 JAR
```bash
./gradlew jar
```

请按照 https://kafka.apache.org/quickstart 中的说明操作

### 构建源码 JAR
```bash
./gradlew srcJar
```

### 构建聚合版 javadoc
```bash
./gradlew aggregatedJavadoc --no-parallel
```

### 构建 javadoc 和 scaladoc
```bash
./gradlew javadoc
./gradlew javadocJar # 为每个模块构建 javadoc jar
./gradlew scaladoc
./gradlew scaladocJar # 为每个模块构建 scaladoc jar
./gradlew docsJar # 为每个模块同时构建（如适用）javadoc 和 scaladoc jar
```

### 运行单元/集成测试
```bash
./gradlew test  # 同时运行单元测试和集成测试
./gradlew unitTest
./gradlew integrationTest
./gradlew test -Pkafka.test.run.flaky=true  # 运行标记为 flaky（不稳定）的测试
```

### 在未修改代码的情况下强制重新运行测试
```bash
./gradlew test --rerun-tasks
./gradlew unitTest --rerun-tasks
./gradlew integrationTest --rerun-tasks
```

### 运行指定的单元/集成测试
```bash
./gradlew clients:test --tests RequestResponseTest
./gradlew streams:integration-tests:test --tests RestoreIntegrationTest
```

### 将指定的单元/集成测试运行 N 次
```bash
N=500; I=0; while [ $I -lt $N ] && ./gradlew clients:test --tests RequestResponseTest --rerun --fail-fast; do (( I=$I+1 )); echo "Completed run: $I"; sleep 1; done
```

### 运行单元/集成测试中的指定测试方法
```bash
./gradlew clients:test --tests org.apache.kafka.clients.MetadataTest.testTimeToNextUpdate
./gradlew clients:clients-integration-tests:test --tests org.apache.kafka.clients.producer.ProducerFailureHandlingTest.testCannotSendToInternalTopic
./gradlew streams:integration-tests:test --tests org.apache.kafka.streams.integration.RestoreIntegrationTest.shouldRestoreNullRecord
```

### 运行带 log4j 输出的指定单元/集成测试
默认情况下，测试时只会输出少量日志。你可以通过修改对应模块 `src/test/resources` 目录下的 `log4j2.yaml` 文件来调整日志级别。

例如，如果你想在 clients 项目测试中查看更多日志，可以将 `clients/src/test/resources/log4j2.yaml` 中的[这一行](https://github.com/apache/kafka/blob/trunk/clients/src/test/resources/log4j2.yaml#L35)修改为 `level: INFO`，然后运行：

```bash
./gradlew cleanTest clients:test --tests NetworkClientTest
```

然后你应该会在 `clients/build/test-results/test` 目录下的文件中看到 `INFO` 级别的日志。

### 指定测试重试
默认禁用重试，但你可以设置 maxTestRetryFailures 和 maxTestRetries 来启用重试。

以下示例声明了 -PmaxTestRetries=1 和 -PmaxTestRetryFailures=3，以允许失败的测试重试一次，总重试上限为 3 次。

```bash
./gradlew test -PmaxTestRetries=1 -PmaxTestRetryFailures=3
```

详情请参阅 [Test Retry Gradle Plugin](https://github.com/gradle/test-retry-gradle-plugin) 和 [build.yml](.github/workflows/build.yml)。

### 生成测试覆盖率报告
为整个项目生成覆盖率报告：

```bash
./gradlew reportCoverage -PenableTestCoverage=true -Dorg.gradle.parallel=false
```

为单个模块生成覆盖率报告，例如：

```bash
./gradlew clients:reportCoverage -PenableTestCoverage=true -Dorg.gradle.parallel=false
```

覆盖率报告位于模块的构建目录内，并按模块类型分类：

Core 模块 (:core)：`core/build/reports/scoverageTest/index.html`

其他模块：`<module>/build/reports/jacoco/test/html/index.html`

### 构建二进制发行版 gzip 压缩包
```bash
./gradlew clean releaseTarGz
```

发行包文件可在 `./core/build/distributions/` 内找到。

### 构建自动生成的消息
有时在切换分支时，只需重新构建 RPC 自动生成的消息数据即可，因为它们可能会因代码变更而失败。只需运行：

```bash
./gradlew processMessages processTestMessages
```

有关 Apache Kafka 消息协议的详情，请参阅 [Apache Kafka 消息定义](clients/src/main/resources/common/message/README.md)。

### 运行 Kafka broker

使用编译后的文件：

```bash
KAFKA_CLUSTER_ID="$(./bin/kafka-storage.sh random-uuid)"
./bin/kafka-storage.sh format --standalone -t $KAFKA_CLUSTER_ID -c config/server.properties
./bin/kafka-server-start.sh config/server.properties
```

使用 Docker 镜像：

```bash
docker run -p 9092:9092 apache/kafka:latest
```

详细信息请参阅 [docker/README.md](docker/README.md)。

### 清理构建
```bash
./gradlew clean
```

### 为特定项目运行任务
适用于 `core`、`examples` 和 `clients`

```bash
./gradlew core:jar
./gradlew core:test
```

Streams 包含多个子项目，但你可以运行所有测试：

```bash
./gradlew :streams:testAll
```

### 列出所有 Gradle 任务
```bash
./gradlew tasks
```

### 构建 IDE 项目
*注意：开发 Kafka 时请确保使用 JDK 17。*

IntelliJ 原生支持 Gradle，即使 `Structure > Project Settings > Modules` 中显示的 Java 版本可能不正确，它也会自动检查每个模块的 Java 语法和兼容性。

如果使用 Eclipse，请运行：

```bash
./gradlew eclipse
```

`eclipse` 任务已配置为将 `${project_dir}/build_eclipse` 用作 Eclipse 的构建目录。Eclipse 的默认构建目录（`${project_dir}/bin`）与 Kafka 的脚本目录冲突，同时我们也不使用 Gradle 的构建目录，以避免此配置下的已知问题。

### 将 Streams Quickstart Archetype 工件发布到 Maven
对于 Streams archetype 项目，无法使用 Gradle 上传到 Maven；需要在 quickstart 目录下调用 `mvn deploy` 命令：

```bash
cd streams/quickstart
mvn deploy
```

请注意，要使此操作生效，你应创建或更新用户的 Maven 设置文件（通常为 `${USER_HOME}/.m2/settings.xml`），并设置以下变量：

    <settings xmlns="http://maven.apache.org/SETTINGS/1.0.0"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="http://maven.apache.org/SETTINGS/1.0.0
                           https://maven.apache.org/xsd/settings-1.0.0.xsd">
    ...                           
    <servers>
       ...
       <server>
          <id>apache.snapshots.https</id>
          <username>${maven_username}</username>
          <password>${maven_password}</password>
       </server>
       <server>
          <id>apache.releases.https</id>
          <username>${maven_username}</username>
          <password>${maven_password}</password>
        </server>
        ...
     </servers>
     ...

### 将所有项目安装到本地 Maven 仓库

```bash
./gradlew -PskipSigning=true publishToMavenLocal
```

### 将特定项目安装到本地 Maven 仓库

```bash
./gradlew -PskipSigning=true :streams:publishToMavenLocal
```

### 构建测试 JAR
```bash
./gradlew testJar
```

### 运行代码质量检查
我们会定期运行两种代码质量分析工具：SpotBugs 和 Checkstyle。

#### Checkstyle
Checkstyle 用于在 Kafka 中强制保持一致的代码风格。你可以使用以下命令运行 Checkstyle：

```bash
./gradlew checkstyleMain checkstyleTest spotlessCheck
```

Checkstyle 警告将输出在各子项目构建目录下的 `reports/checkstyle/reports/main.html` 和 `reports/checkstyle/reports/test.html` 文件中，同时也会打印到控制台。如果 Checkstyle 检查未通过，构建将会失败。如需进行实验（或回归测试），可添加 `-PcheckstyleVersion=X.y.z` 开关（以覆盖项目中定义的 Checkstyle 版本）。

#### Spotless
导入顺序是静态检查的一部分。提交 Pull Request 之前，请运行 `spotlessApply` 来优化 Java 导入语句。

```bash
./gradlew spotlessApply
```

#### SpotBugs
SpotBugs 使用静态分析来查找代码中的 bug。你可以使用以下命令运行 SpotBugs：

```bash
./gradlew spotbugsMain spotbugsTest -x test
```

SpotBugs 警告将输出在各子项目构建目录下的 `reports/spotbugs/main.html` 和 `reports/spotbugs/test.html` 文件中。使用 `-PxmlSpotBugsReport=true` 可生成 XML 报告而非 HTML 报告。

### JMH 微基准测试
我们使用 [JMH](https://openjdk.java.net/projects/code-tools/jmh/) 编写能够在 JVM 中产生可靠结果的微基准测试。

关于如何运行微基准测试的详细信息，请参阅 [jmh-benchmarks/README.md](https://github.com/apache/kafka/blob/trunk/jmh-benchmarks/README.md)。

### 依赖分析

Gradle 的[依赖调试文档](https://docs.gradle.org/current/userguide/viewing_debugging_dependencies.html)提到了使用 `dependencies` 或 `dependencyInsight` 任务来调试根项目或单个子项目的依赖。

或者，你也可以使用 `allDeps` 或 `allDepInsight` 任务递归遍历所有子项目：

```bash
./gradlew allDeps

./gradlew allDepInsight --configuration runtimeClasspath --dependency com.fasterxml.jackson.core:jackson-databind
```

这些任务接受与内置变体相同的参数。

### 检查是否有可更新的依赖
```bash
./gradlew dependencyUpdates
```

### 常用构建选项 ###

以下选项应通过 `-P` 开关进行设置，例如 `./gradlew -PmaxParallelForks=1 test`。

* `commitId`: 设置构建的提交 ID，因为如果为了构建而添加了本地提交，`.git/HEAD` 可能不准确。
* `mavenUrl`: 设置 Maven 部署仓库的 URL（可使用 `file://path/to/repo` 指向本地仓库）。
* `maxParallelForks`: 并行启动的最大测试进程数。默认为 JVM 可用的处理器数量。
* `maxScalacThreads`: scalac 后端的最大工作线程数。默认为 `8` 和 JVM 可用处理器数量中的较小值。该值必须在 1 到 16 之间（含边界值）。
* `ignoreFailures`: 忽略 JUnit 的测试失败。
* `showStandardStreams`: 在控制台上显示测试 JVM 的标准输出和标准错误。
* `skipSigning`: 跳过工件签名。
* `testLoggingEvents`: 要记录的单元测试事件，以逗号分隔。例如 `./gradlew -PtestLoggingEvents=started,passed,skipped,failed test`。
* `xmlSpotBugsReport`: 为 SpotBugs 启用 XML 报告。由于一次只能启用一种报告格式，这同时会禁用 HTML 报告。
* `maxTestRetries`: 失败测试用例的最大重试次数。
* `maxTestRetryFailures`: 在对后续测试禁用重试之前允许的最大测试失败次数。
* `enableTestCoverage`: 启用测试覆盖率插件和任务，包括跟踪覆盖率所需的类字节码增强。请注意，这会在运行测试时引入一定开销，因此默认禁用（开销因情况而异，合理估计为 15–20%）。
* `keepAliveMode`: 配置 Gradle 编译守护进程的保活模式——复用守护进程可改善启动时间。取值应为 `daemon` 或 `session` 之一（默认为 `daemon`）。`daemon` 会保持守护进程运行直至被显式停止，而 `session` 会将其保持到构建会话结束。此选项目前仅影响 Scala 编译器，关于试图对 Java 编译器实现相同功能的 PR，请参阅 https://github.com/gradle/gradle/pull/21034 。
* `scalaOptimizerMode`: 配置 Scala 编译器的优化行为，取值应为 `none`、`method`、`inline-kafka` 或 `inline-scala` 之一（默认为 `inline-kafka`）。`none` 是 Scala 编译器默认值，仅消除不可达代码。`method` 还包括方法级局部优化。`inline-kafka` 会增加 Kafka 包内方法的内联。最后，`inline-scala` 还包括 Scala 库内方法的内联（可避免如 `Option.exists` 等方法的 lambda 分配）。`inline-scala` 仅在编译时和运行时的 Scala 库版本相同时才是安全的。由于我们无法在所有场景下保证这一点（例如，用户在集成测试中依赖 Kafka JAR 时，可能会引入不同版本的 Scala 库），因此默认不启用该选项。更多详情请参阅 https://www.lightbend.com/blog/scala-inliner-optimizer 。

### 升级 Gradle 版本

关于升级 Gradle 版本的说明，请参阅 [gradle/wrapper/README.md](gradle/wrapper/README.md)。

### 运行系统测试

请参阅 [tests/README.md](tests/README.md)。

### 使用 Trogdor 进行测试

我们使用 Trogdor 作为 Apache Kafka 的测试框架，你可以用它来运行基准测试和其他工作负载。

请参阅 [trogdor/README.md](trogdor/README.md)。

### 在 Vagrant 中运行

请参阅 [vagrant/README.md](vagrant/README.md)。

### Kafka 客户端示例

请参阅 [examples/README.md](examples/README.md)。

### 贡献

Apache Kafka 致力于社区建设；我们欢迎任何想法或[补丁](https://issues.apache.org/jira/browse/KAFKA)。你可以通过 [Apache 邮件列表](http://kafka.apache.org/contact.html)联系我们。

如需贡献代码，请遵循以下说明：
 * https://kafka.apache.org/contributing.html
