[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS 是基于 Rust 构建的高性能分布式对象存储系统。</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">快速开始</a>
  · <a href="https://docs.rustfs.com/">官方文档</a>
  · <a href="https://github.com/rustfs/rustfs/issues">缺陷反馈</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">社区讨论</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS 是使用全球广受喜爱的编程语言 Rust 打造的高性能分布式对象存储系统。RustFS 融合了 MinIO 的简洁易用与 Rust 的内存安全及原生高性能，在已支持特性上提供广泛的 S3 API 兼容性，完全开源，并针对数据湖、AI 与大数据工作负载进行了深度优化。

与其他存储系统不同，RustFS 采用宽松友好的 Apache 2.0 许可证发布，避免了 AGPL 的商业限制。依托 Rust 底座，RustFS 为新一代对象存储带来卓越的速度与安全可靠的分布式能力。

## 特性与状态

- **高性能**：基于 Rust 构建，充分释放极速性能与资源效率。
- **分布式架构**：可扩展、高容错的架构设计，胜任大规模生产部署。
- **S3 兼容性**：无缝接入常见 S3 兼容应用与工具；当前覆盖范围详见 [S3 兼容性矩阵](docs/architecture/s3-compatibility-matrix.md)。
- **OpenStack Swift API**：原生支持 Swift 协议与 Keystone 认证。
- **OpenStack Keystone 集成**：原生支持基于 `X-Auth-Token` 请求头的 OpenStack Keystone 认证。
- **数据湖支持**：针对高吞吐大数据与 AI 训练/推理负载优化。
- **完全开源**：采用 Apache 2.0 协议，鼓励无限制的社区贡献与商业使用。
- **简洁易用**：以简洁为设计理念，部署与日常运维轻松上手。

状态图例：✅ 可用 — 已发布并通过 CI 门禁验证；🧪 预览 — 需通过显式开关启用或具有明确边界的兼容性声明；🧬 Alpha — 早期功能，可能发生变化。

| 特性                             | 状态     | 特性                               | 状态     |
| :------------------------------- | :------- | :--------------------------------- | :------- |
| **S3 核心特性**                  | ✅ 可用  | **分布式模式**                     | ✅ 可用  |
| **上传 / 下载**                  | ✅ 可用  | **单节点模式**                     | ✅ 可用  |
| **版本控制**                     | ✅ 可用  | **位衰减（Bitrot）防护**           | ✅ 可用  |
| **对象锁定（WORM）**             | ✅ 可用  | **自愈与扫描器**                   | ✅ 可用  |
| **服务端加密**                   | ✅ 可用  | **存储池扩容 / 下线**              | ✅ 可用  |
| **RustFS KMS**                   | ✅ 可用  | **存储桶复制**                     | ✅ 可用  |
| **生命周期管理（ILM）**          | ✅ 可用  | **跨站点复制**                     | ✅ 可用  |
| **ILM 分层（远程 S3）**          | ✅ 可用  | **存储桶配额**                     | ✅ 可用  |
| **S3 Select**                    | ✅ 可用  | **事件通知**                       | ✅ 可用  |
| **S3 Tables（Iceberg REST）**    | ✅ 可用  | **审计日志**                       | ✅ 可用  |
| **IAM / 策略**                   | ✅ 可用  | **日志与可观测性**                 | ✅ 可用  |
| **OIDC / SSO**                   | ✅ 可用  | **Web 控制台**                     | ✅ 可用  |
| **Keystone 认证**                | ✅ 可用  | **K8s Helm Charts**                | ✅ 可用  |
| **Swift API**                    | ✅ 可用  | **FTPS / WebDAV**                  | ✅ 可用  |
| **多租户**                       | ✅ 可用  | **SFTP**                           | ✅ 可用  |
| **MinIO 迁移**                   | ✅ 可用  | **零停机扩容**                     | ✅ 可用  |
| **S3 Over RDMA**                 | 🧬 Alpha | **KV 存储桶**                      | 🧬 Alpha |
| **S3 Vector**                    | 🧬 Alpha | **纠删码**                         | ✅ 可用  |
| **原生 CLI(rc)**                 | ✅ 可用  |                                    |          |

说明：

- **RustFS KMS**：生产环境支持 Vault（KV2 / Transit）与 AWS KMS 后端；`Local` 与 `Static` 后端仅用于开发和测试。详见 [KMS 后端安全特性](docs/operations/kms-backend-security.md)。
- **Swift API / SFTP**：需通过 Cargo 可选特性启用（`--features swift`、`--features sftp` 或 `full`）；FTPS 与 WebDAV 在默认构建中已启用。
- **S3 Tables**：以 Iceberg REST Catalog 形式提供，具备自动化 PyIceberg 与 DuckDB 测试覆盖；其他引擎与厂商配置的支持边界详见 [S3 Tables 支持矩阵](docs/architecture/s3-tables-support-matrix.md)。
- **MinIO 迁移**：默认构建支持读取未加密的 MinIO `xl.meta`（meta_ver 1–3），并可将 `.minio.sys` 桶元数据以及明文或使用根凭据加密的 IAM 记录单向导入 `.rustfs.sys`，遇到 MinIO 加密对象时按 fail-closed 策略拒绝读取。使用 `--features m-compatible` 从源码构建的版本（不包含在 `default`、`full` 以及官方发布的二进制/镜像中）还可额外读取 MinIO 内置静态 KMS（使用共享主密钥的 `SSE-S3` / `SSE-KMS`）对象、`SSE-C` 对象及静态 KMS IAM 记录；所有构建均不支持由 KES / MinKMS 封装的对象。详见 [MinIO 文件格式互操作性](docs/architecture/minio-file-format-compat.md)。

## RustFS 与 MinIO 性能对比

**压力测试环境：**

| 类型 | 参数     | 备注                                                     |
| ---- | -------- | -------------------------------------------------------- |
| CPU  | 2 Core   | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| 内存 | 4GB      |                                                          |
| 网络 | 15Gbps   |                                                          |
| 磁盘 | 40GB x 4 | IOPS 3800 / 盘                                           |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS 与其他对象存储对比

| 维度           | RustFS                                                                                                              | 其他对象存储                                         |
| :------------- | :------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------- |
| **控制台体验** | **强大控制台**<br>功能完善的管理界面。                                                                              | **基础 / 受限控制台**<br>往往过于简陋或缺失关键能力。|
| **语言与安全** | **基于 Rust**<br>从设计之初保障内存安全。                                                                           | **基于 Go 或 C**<br>存在 GC 停顿或内存泄漏风险。     |
| **数据主权**   | **无遥测 / 全面合规**<br>防止未经授权的跨境数据外流，符合 GDPR（欧盟/英国）、CCPA（美国）与 APPI（日本）。          | **潜在风险**<br>可能存在法律合规敞口与非预期遥测。   |
| **开源协议**   | **宽松 Apache 2.0**<br>对商业友好，无“毒丸”条款。                                                                   | **严格 AGPL v3**<br>存在协议陷阱与知识产权传染风险。 |
| **兼容性**     | **S3 兼容核心**<br>兼容主流 S3 客户端，覆盖情况持续在兼容性矩阵中追踪。                                             | **兼容性不一**<br>可能缺少对本地云厂商或特定 API 的支持。 |
| **边缘与 IoT** | **强边缘支持**<br>非常适合安全、创新的边缘计算设备。                                                                | **边缘支持较弱**<br>对边缘网关而言往往过于沉重。     |
| **风险画像**   | **降低企业风险**<br>知识产权清晰，可放心用于商业场景。                                                              | **法律风险**<br>知识产权边界模糊且存在使用限制。     |

## 保持关注

在 GitHub 上为 RustFS 点亮 Star，第一时间获取新版本发布通知。

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## 快速开始

> [!IMPORTANT]
> **存储池扩容须知：**
>
> - 单节点单盘（SNSD）部署仅支持作为独立的本地路径使用，无法原地扩容，也无法作为存储池（Pool）加入集群。如需迁移到多盘拓扑，请新建部署并通过 S3 迁移数据。
> - 保持现有多盘 Pool 的端点和纠删码集（Erasure Set）宽度不变，通过追加新 Pool 进行扩容。使用省略号（`...`）语法扩容时，每个 Pool 参数都必须包含省略号表达式，且至少展开为两个磁盘端点。
> - 在满足合法 Erasure Set 几何结构与 EC 配置的前提下，允许使用单节点多盘 Pool 以及每节点单盘的多节点 Pool；但配置被接受并不保证具备主机级容错能力。
>
> 上述拓扑规则沿袭自 MinIO，但两者的自动校验盘（Parity）选择策略有所不同。扩容前请参阅 [Pool 布局兼容性与回归测试](docs/testing/pool-layout-compatibility.md)。

按以下步骤快速上手 RustFS：

### 1. 一键安装（方式 1）

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Docker 快速启动（方式 2）

RustFS 容器默认以非 root 用户 `rustfs`（UID/GID `10001:10001`）运行。使用 Docker 或 Compose 绑定挂载宿主机目录时，所有挂载路径都必须对该用户可写，否则会因权限不足导致启动失败。此要求同样适用于数据目录、日志目录以及启用 `RUSTFS_TLS_PATH` 时的 TLS 证书目录。

**升级已有数据卷：** 部分旧版镜像曾以 root 身份运行，替换镜像并不会改变已挂载文件的属主。升级到非 root 镜像前，请先停止使用该数据卷的实例，确认宿主机上的实际挂载路径及运行时 UID/GID，并为所有现有数据目录和日志目录授予该身份的访问权限。对于使用默认身份的常规 Docker 绑定挂载，请在宿主机执行 `sudo chown -R 10001:10001 /actual/data /actual/logs`，对每个数据挂载点分别执行，切勿递归应用到无关共享目录。Kubernetes、NFS、ACL 与 rootless UID 映射场景可能需要采用不同的属主或访问控制调整方式。

打开本地磁盘时，RustFS 会在每个数据根目录和固定内部元数据目录中测试创建、写入并删除一个小型临时文件。若测试失败，该磁盘将按既有启动/法定人数规则被拒绝，并记录文件系统错误（Unix 下的权限诊断会输出运行时 UID/GID 与路径属主）。这并非对已有存储桶或对象的递归扫描，因此权限也必须允许访问其内部内容。RustFS 不会自动修改文件属主。迁移完成后，请实际验证上传、下载与删除操作，不要仅依赖健康检查接口返回正常。

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

当前发布流水线发布的官方发行镜像均采用 Cosign 无密钥方式按摘要签名，并附带 SLSA 溯源（provenance）与 CycloneDX SBOM 证明（attestation）。部署前请对照发布说明校验精确的镜像摘要：

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

有关溯源信息、SBOM 及发布资产的校验命令，请参阅[发布校验](docs/operations/release-pipeline.md#verify-a-published-release)。

如果你使用 [podman](https://github.com/containers/podman) 而非 Docker，可通过以下命令运行 RustFS：

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

若使用绑定挂载的证书目录启用 TLS，请以相同方式提前准备权限：

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

也可以直接使用仓库根目录下的 `docker-compose-simple.yml` 通过 Docker Compose 启动：

```bash
docker compose -f docker-compose-simple.yml up -d
```

在 `http://127.0.0.1:9001/rustfs/console/` 打开本地 Console。浏览器使用 `http://127.0.0.1:9000` 访问 S3 和 STS。由于 `localhost` 在浏览器中属于不同的源（origin），请始终统一使用 `127.0.0.1`。`docker-compose.yml` 中的 `dev` 配置文件为额外实例使用 9011 和 9010 端口。可选的 `proxy` 配置文件提供 S3、STS 和 Console 静态资源。如需使用完整的 Console 和 Admin V5，请使用受限的管理端口。

Compose 示例将 S3 发布到宿主机，并将管理端口绑定到宿主机回环地址。使用 `docker-compose-simple.yml` 时，`RUSTFS_CONSOLE_PORT` 用于设置宿主机管理端口，而容器内仍监听 9001。当远程管理客户端需要访问时，请将 `RUSTFS_MANAGEMENT_HOST_IP` 设置为明确的私有宿主机地址。位于受限容器网络中的代理可直接访问 `rustfs:9001`，无需映射宿主机管理端口。

对于 TLS 或远程浏览器场景，请将 `RUSTFS_CONSOLE_S3_ENDPOINT` 和 `RUSTFS_CONSOLE_STS_ENDPOINT` 覆盖为[浏览器可访问的 URL](crates/config/README.md#browser-endpoints-for-the-embedded-console)，并将 `RUSTFS_CORS_ALLOWED_ORIGINS` 设置为准确的 Console 源（包含非默认端口）。如果受信任的同源代理已经负责路由 S3 和 STS，请将这三个 Compose 变量均设为空字符串以禁用本地默认值。

下线（decommission）示例将 RustFS S3 API 发布到 `http://127.0.0.1:9100`，管理端口发布到 `http://127.0.0.1:9101`。可观测性示例则分别发布到 `http://127.0.0.1:9000` 与 `http://127.0.0.1:9001`。两者均使用容器端口 9000 和 9001。[站点复制示例](.docker/test/site-replication/README.md#ports)会为每个站点分别映射这些容器端口。

发布镜像与源码开发镜像仅声明 S3 端口用于自动发布（`-P`）。当宿主机需要访问管理端口时，请使用 `-p 127.0.0.1:9001:9001` 显式发布。`RUSTFS_CONSOLE_ENABLE=false` 会禁用 Web UI，同时保留管理监听器。使用 host 网络时，请将 `RUSTFS_CONSOLE_ADDRESS` 设置为回环或私有宿主机地址，因为容器会直接绑定到宿主机网络。在共享容器或 Pod 网络中，请限制对 9001 端口的访问。

更改已发布的地址或端口后，请使用 `compose up -d` 重建容器。如需回滚，请恢复之前的镜像摘要与 Compose 配置，然后使用现有数据挂载重建容器。

使用宿主机绑定挂载运行 Compose 前请注意：

- 确保每个挂载的宿主机路径都对 `10001:10001` 可写。
- 如启用 TLS，确保 `/opt/tls` 对应的证书挂载目录对 `10001:10001` 可读。
- 若不便调整宿主机目录属主，也可改用 `user: "<host-uid>:<host-gid>"` 运行 `rustfs` 服务。
- `docker-compose-simple.yml` 为命名卷提供了 `volume-permission-helper` 服务；若使用宿主机绑定挂载，需自行提前准备好目录权限。

同样支持通过 podman 启动：

```bash
podman compose -f docker-compose-simple.yml up -d
```

Webhook 通知快速示例（Docker）：

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

说明：
- `RUSTFS_NOTIFY_ENABLE=true` 用于开启全局通知模块开关。
- 针对 ARN `arn:rustfs:sqs::primary:webhook`，需使用带 `_PRIMARY` 后缀的实例级环境变量。
- 若省略队列目录配置，官方镜像会将 `/opt/rustfs/events` 映射到持久化 `/data` 卷中，从而确保运行时用户可写且待发送事件在容器重建后不丢失。如使用其他部署布局，可覆写 `queue_dir` 或设置 `RUSTFS_TARGET_STORE_DIR` 统一迁移所有默认队列；原生 Windows 默认路径为 `%ProgramData%\RustFS`。详见 [Target queue storage](docs/operations/target-queue-storage.md)。
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` 默认为 `false`；启用后会跳过 Webhook 的 TLS 证书校验，存在中间人攻击（MITM）风险并在启动时打印警告。私有 CA 请优先使用 `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY`。
- 自 `1.0.0-beta.11` 起，位于内网或容器网络中的 Webhook 端点（`Docker Compose service names`、`host.docker.internal`、RFC 1918 地址）默认被阻止，除非其精确源地址 `scheme://host:port`（仅含协议、主机与端口，不含路径）已列入 `RUSTFS_OUTBOUND_ALLOW_ORIGINS`。详见 [出站连接策略](docs/operations/outbound-connection-policy.md)。

**注意**：建议在运行前先检查 `docker-compose.yml` 文件。其中定义了 Grafana、Prometheus、Jaeger 等有助于 RustFS 可观测性的服务；如需一并启动 Redis 或 Nginx 容器，可指定对应的 profile。

### 3\. 从源码构建（方式 3）— 进阶用户

面向希望从源码构建支持多架构的 RustFS Docker 镜像的开发者：

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

`docker-buildx.sh` 脚本支持：

- **多架构构建**：`linux/amd64`、`linux/arm64`
- **自动版本识别**：基于 Git Tag 或 Commit 哈希
- **灵活镜像仓库**：支持 Docker Hub、GitHub Container Registry 等
- **构建优化**：内置缓存与并行构建

你也可以使用便捷的 Make 目标：

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **提示（macOS 交叉编译）**：macOS 默认的 `ulimit -n` 为 256，面向 Linux 平台执行 `cargo zigbuild` 或 `./build-rustfs.sh --platform ...` 时可能会触发 `ProcessFdQuotaExceeded` 错误。构建脚本会尝试自动提高该限制；若仍看到警告，请在构建前于终端运行 `ulimit -n 4096`（或更高值）。

### 4\. 使用 Helm Chart 部署（方式 4）— 云原生

按照 [Helm Chart README](https://charts.rustfs.com/) 中的说明在 Kubernetes 集群中安装 RustFS。

关于扫描器节奏、周期预算、Bitrot 检测频率、生命周期转换状态以及单节点单盘空载 CPU 调优，请参阅 [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md)；可复现的扫描器压力验证请参阅 [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md)；慢速存储的磁盘超时调优（含大前缀 `ListObjects` 的遍历停滞预算）请参阅 [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md)。

### 5\. Nix Flake（方式 5）

如果你使用[已启用 Flakes 的 Nix](https://nixos.wiki/wiki/Flakes#Enable_flakes)：

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

该 Flake 同时导出了 NixOS 模块和 RustFS `rc` 客户端。当两者同时可用时，该 Flake 的模块会替换 NixOS 内置的 RustFS 模块。

请通过运行时密钥文件（例如 `sops-nix` 或 `agenix`）提供凭据，以避免密钥进入 Nix store：

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

可通过 `nix profile install github:rustfs/rustfs#rustfs-client` 安装 S3 兼容客户端（可执行文件名为 `rc`），或在系统配置中引用 `inputs.rustfs.packages.${pkgs.system}.rustfs-client`。

### 6\. X-CMD（方式 6）

如果你是 [x-cmd](https://www.x-cmd.com/install/rustfs) 用户：

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. 通过 SwarmCLI Chart 部署到 Docker Swarm（方式 7）

参考 [SwarmCLI Chart 指南](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart)，使用开源的 [SwarmCLI `rustfs` Chart](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs) 在 Docker Swarm 上以单节点服务或每节点单对等体的分布式纠删码集群方式运行 RustFS。该 Chart 将 Root 凭据保存在 Docker Secrets 中并拒绝默认的 `rustfsadmin` 密钥，支持按版本升级与回滚，还可通过 Traefik 以 HTTPS 暴露 S3 API；控制台在手动启用前保持关闭。该 Chart 及 [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) 由 Eldara Tech 维护，并非 RustFS 官方项目维护。

---

### 访问 RustFS

1. 对于上述本地容器示例，在 `http://127.0.0.1:9001/rustfs/console/` **打开 Console**。对于其他部署方式，请使用已配置的管理 URL。
    - 默认凭据：`rustfsadmin` / `rustfsadmin`
2. **创建存储桶**：在控制台中创建新的存储桶（Bucket）以存放对象。
3. **上传对象**：可通过控制台直接上传文件，或使用 S3 兼容 API/客户端与 RustFS 实例交互。

**注意**：如需通过 `https` 访问 RustFS 实例，请参阅 [TLS 配置文档](https://docs.rustfs.com/integration/tls-configured)。

### OIDC Roles Claim（Microsoft Entra ID）

RustFS 支持将包含角色值的 OIDC Claim 映射到现有授权流水线中。`roles_claim` 配置为**可选项**：未设置或为空时，仅由 `groups` Claim 参与授权（与旧版 RustFS 行为一致）。使用 Microsoft Entra ID 应用角色时，可设置 `roles_claim=roles`，使控制台管理员校验与存储桶 IAM 策略均可识别这些角色。

环境变量配置示例（按需开启角色 Claim）：

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

策略条件示例（直接使用 `jwt:roles` 匹配应用角色；配置 `roles_claim` 后，RustFS 还会将这些角色值合并进 `jwt:groups` 以兼容既有策略）：

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## 文档

如需了解配置项、API 参考与进阶用法等完整内容，请访问我们的[官方文档](https://docs.rustfs.com)。

## 获取帮助

如果你有任何疑问或需要协助：

- 查看 [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) 了解常见问题与解决方案。
- 加入 [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) 提问并分享使用经验。
- 在 [GitHub Issues](https://github.com/rustfs/rustfs/issues) 提交缺陷报告或功能建议。

## 相关链接

- [官方文档](https://docs.rustfs.com) - 推荐必读的使用手册
- [更新日志](https://github.com/rustfs/rustfs/releases) - 版本变更与修复记录
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - 与 RustFS 社区实时交流

## 联系我们

- **缺陷反馈**：[GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **商务合作**：[hello@rustfs.com](mailto:hello@rustfs.com)
- **加入我们**：[jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Slack 频道**：[Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **参与贡献**：[CONTRIBUTING.md](CONTRIBUTING.md)

## 贡献者

RustFS 是一个由社区驱动的开源项目，我们由衷感谢每一份贡献。欢迎前往[贡献者](https://github.com/rustfs/rustfs/graphs/contributors)页面查看帮助 RustFS 不断完善的优秀开发者们。

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="RustFS 贡献者">
</picture>
</a>

## Star 历史

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="RustFS Star 历史趋势图">
</picture>

## 许可证

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** 是 RustFS, Inc. 的商标。其他所有商标均归其各自所有者所有。
