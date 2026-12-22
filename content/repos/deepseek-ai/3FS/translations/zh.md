# Fire-Flyer File System (3FS)

[![License](https://img.shields.io/badge/LICENSE-MIT-blue.svg)](LICENSE)
[![Paper](https://img.shields.io/badge/Paper-PDF-b31b1b.svg)](docs/3fs_paper.pdf)

> [!NOTE]
> 与 `main` 分支相比，当前 `vnext` 分支新增了**纠删码（EC）**支持以及专用的 **[KVCache 客户端](src/client/kvcache/lib/README.md)**。此前 KVCache 是以普通文件形式存储的，而新客户端直接通过 chunk API 访问存储服务。

Fire-Flyer File System（3FS）是一款高性能分布式文件系统，专为应对 AI 训练与推理工作负载的挑战而设计。它充分利用现代 SSD 与 RDMA 网络，提供共享存储层以简化分布式应用的开发。3FS 的核心特性与优势包括：

- 性能与易用性
  - **存算分离架构**：聚合数千块 SSD 的吞吐量与数百台存储节点的网络带宽，使应用能够以位置无关的方式访问存储资源。
  - **强一致性**：实现分摊查询链式复制（CRAQ，Chain Replication with Apportioned Queries）以提供强一致性，让应用代码简单直观、易于理解和分析。
  - **文件接口**：基于事务型键值存储（例如 FoundationDB）构建无状态元数据服务。文件接口广为人知、随处可用，无需学习新的存储 API。
  - **高性能 I/O 接口**：提供 FUSE 与 USRBIO（用户态环形队列 I/O）接口，并为无需 FUSE 挂载、需要直接访问的应用提供原生文件系统客户端与 Blob 客户端。

- 多样化工作负载
  - **数据准备**：将数据分析流水线的输出组织为层级目录结构，并高效管理海量中间产物。
  - **数据加载器（Dataloaders）**：支持跨计算节点随机访问训练样本，无需预取或打乱数据集。
  - **检查点（Checkpointing）**：为大规模训练提供高吞吐并行检查点写入能力。
  - **推理 KVCache**：提供高性价比的 DRAM 缓存替代方案，兼具高吞吐与显著更大的容量。

<p align="center">
  <img src="docs/images/3fs_architecture.png" alt="3FS 架构图" width="600">
</p>

## 文档

* [3FS 论文（PDF）](docs/3fs_paper.pdf)
* [原生文件系统客户端](src/client/fs/README.md)
* [Python USRBIO 与 FUSE I/O 绑定](src/lib/py/README.md)
* [KVCache 客户端 SDK](src/client/kvcache/lib/README.md)
* [Blob KV 客户端](src/client/blob_kv/README.md)
* [Chunk Engine](src/storage/chunk_engine/README.md)
* [WebUI](src/client/hf3fs-webui/README.md)
* [Trash CLI](src/client/trash_cli/README.md) 与 [hf3fs_cli 工具集](hf3fs_utils/README.md)
* [数据分布（Data Placement）](deploy/data_placement/README.md)
* [运行 3FS 容器](docker/README.md)

更多组件文档请查看 `src/` 目录。

## 性能表现

### 1. 集群级带宽

下图展示了在 240 节点生产 3FS 集群上同时运行后训练与评测任务期间，一整天内的集群总读写带宽。每个存储节点配备 96 核 CPU、12×96GB DDR5 6400 MHz 内存、20×30.72TB PCIe 5.0×4 SSD 以及 2×400Gbps RDMA 网卡。聚合读带宽平均为 0.96 TiB/s、峰值达 4.67 TiB/s；聚合写带宽平均为 0.25 TiB/s、峰值达 3.23 TiB/s；每隔 20 分钟进行检查点写入时，写带宽会突发至约 3 TiB/s 并持续约 6 秒。

<p align="center">
  <img src="docs/images/cluster_scale_bandwidth.png" alt="单日集群级读写带宽" width="600">
</p>

如需使用 fio 对 3FS 挂载点进行基准测试，请参阅 [USRBIO fio 引擎](benchmarks/fio_usrbio/README.md)。

### 2. KVCache

KVCache 是一种用于优化 LLM 推理过程的技术，通过在解码器层缓存历史 token 的 Key 和 Value 向量，避免重复计算。

在我们的生产 LLM 推理服务部署中，一套专用的 300 节点 3FS 实例存储了约 100 PiB 的 KVCache。单日内，该集群持续维持 6.3 TiB/s 的平均聚合读带宽（峰值 10.8 TiB/s）与 530 GiB/s 的平均写带宽（峰值 858 GiB/s），单请求中位读延迟为 14.7 ms。得益于大容量专用存储，集群在一整周内保持了极高的 KVCache 命中率（DeepSeek-V4-Flash 平均约 95.0%，DeepSeek-V4-Pro 达 97.6%）以及天级 TTL（API 至少 2.7 天，对话产品至少 7.7 天）。

<p align="center">
  <img src="docs/images/kvcache_bw_latency.png" alt="单日 KVCache 聚合读写带宽与延迟" width="600">
</p>
<p align="center">
  <img src="docs/images/kvcache_hit_ttl_week.png" alt="一周内 KVCache 命中率与观测到的 TTL 下界" width="600">
</p>

## 检出源码

克隆仓库后，请初始化并更新子模块：

```bash
git submodule update --init --recursive
```

## 安装依赖

目标主机在 x86_64 架构上需支持 SSE4.2 与 AVX2，或在 ARM64 架构上支持带 LSE 的 ARMv8-A。

### Docker 构建环境（推荐）

本仓库在 `docker/Dockerfile.build-env` 中提供了可复现的 Ubuntu 24.04 构建环境，预装了 clang-18/lld-18、CMake、Ninja、Meson、Rust 1.100.1、`uv`、`nasm` 以及 3FS 及其第三方依赖所需的系统库。

```bash
docker build -f docker/Dockerfile.build-env -t 3fs-build-env:dev docker
docker run --rm -it -v "$PWD":/workspace -w /workspace 3fs-build-env:dev bash
```

该 Dockerfile 支持 `BASE_IMAGE`、`RUSTUP_INIT_URL`、`RUSTUP_DIST_SERVER`、`RUSTUP_UPDATE_ROOT`、`RUST_VERSION`、`UV_RELEASE_URL` 和 `UV_VERSION` 等构建参数（例如用于替换基础镜像或发布镜像源）。构建树中的二进制文件会为随附的 `libfdb_c.so` 和 `libjemalloc.so.2` 嵌入相对 `$ORIGIN` 的 `RUNPATH` 条目（`CMAKE_BUILD_RPATH_USE_ORIGIN`），但若要在宿主机上直接运行容器内构建出的二进制文件，宿主机仍需具备兼容的 glibc 与系统库（与 Ubuntu 24.04 匹配）；否则请在容器内运行或直接原生构建。

### 原生前置依赖（Ubuntu 24.04）

如需在 Docker 之外构建，请安装 [docker/Dockerfile.build-env](docker/Dockerfile.build-env) 中列出的软件包（或对应发行版的等效包）。关键要求包括：

- Clang/LLVM 18（`clang-18`、`clang++-18`、`lld-18`、用于 `libstdc++` 的 `g++`，以及用于代码格式化、sanitizer 和覆盖率的 `clang-format-18`、`clang-tidy-18`、`libclang-rt-18-dev` 和 `llvm-18`）
- CMake 3.25+、Ninja 或 Unix Makefiles、Meson、`make`、autotools（`autoconf`、`automake`、`libtool`、`m4`）、pkg-config、Git、`python3-dev` 以及 `nasm`（仅 x86_64）
- Rust 1.95+（构建镜像使用 Rust 1.100.1）
- `docker/Dockerfile.build-env` 中的系统库（Boost、gflags 和 glog 由 CMake 从源码构建，无需安装其系统包）

在配置阶段，CMake 会自动下载固定版本的 Boost 1.83.0 压缩包以及 FoundationDB 客户端包（测试构建还会下载 `fdbserver` 和 `fdbcli`）。如需离线或镜像构建，可为 Boost 传入 `-DHF3FS_BOOST_URL`，为 FoundationDB 传入 `-DHF3FS_FDB_ROOT`（本地前缀）或 `-DHF3FS_FDB_RELEASE_URL`（镜像地址）；详情见 [cmake/Boost.cmake](cmake/Boost.cmake) 和 [cmake/FoundationDB.cmake](cmake/FoundationDB.cmake)。libfuse、Apache Arrow 以及（按需）libpqxx 也会在构建过程中自动下载并编译。

## 构建 3FS

对于开启测试且并行度为 8 的完整 `RelWithDebInfo` 构建，请预留约 **32 GiB 内存与 60 GiB 可用磁盘空间**。可使用 `free -h` 和 `df -h .` 检查可用资源。若宿主机或容器内存较小，请调低 `jobs` 数值。如涉及 Docker 镜像、缓存或其他构建预设，请额外预留磁盘空间。

```bash
jobs=8
cmake -S . -B build \
      -DCMAKE_CXX_COMPILER=clang++-18 -DCMAKE_C_COMPILER=clang-18 \
      -DCMAKE_BUILD_TYPE=RelWithDebInfo -DCMAKE_EXPORT_COMPILE_COMMANDS=ON \
      -DHF3FS_DEPENDENCY_BUILD_JOBS="$jobs" \
      -DHF3FS_SHUFFLE_METHOD=g++10
cmake --build build -j "$jobs"
```

主构建与嵌套依赖构建可并发执行。若出现内存不足，可改为 `jobs=4` 后在同一个 `build/` 目录下重新执行这两条 CMake 命令以复用已完成的工作。如果不需要构建测试，可在配置命令中添加 `-DBUILD_TESTING=OFF` 以节省磁盘空间。

C++ 组件二进制文件生成在 `build/bin/` 下（`storage_main`、`meta_main`、`mgmtd_main`、`admin_cli`、`hf3fs_fuse_main`、`hf3fs_fuse_ro_main`、`gc_worker_main`、`ec_worker_main`、`meta_cache_directory_main`、`monitor_collector_main`），Rust 二进制文件（`hf3fs-webui`、`trash_cli`、`trash_cleaner`）生成在 `build/cargo-target/<profile>/` 下（可通过 `-DHF3FS_CARGO_TARGET_DIR=<dir>` 覆盖）。

`cmake --install build --prefix <dir>` 会将二进制文件、随附的 `libjemalloc.so.2`/`libfdb_c.so` 以及默认配置安装到独立前缀目录（如 `/opt/hf3fs`，默认为 `build/install`；请避免安装到 `/usr` 或 `/usr/local`，以免随附库和 `fusermount3` 覆盖系统软件包）。

[CMakePresets.json](CMakePresets.json) 还定义了 `release`、`dev`、`asan` 和 `tsan` 等 Ninja 预设，产物输出至 `build/<preset>`（例如 `cmake --preset release -DHF3FS_DEPENDENCY_BUILD_JOBS=8 && cmake --build --preset release -j 8`）。其中 `release` 预设默认设置 `BUILD_TESTING=OFF`（跳过测试及 `fdbserver`/`fdbcli` 下载），其余预设默认开启测试。

### CMake 选项

[cmake/Options.cmake](cmake/Options.cmake) 定义了所有项目选项（在配置阶段通过 `-DNAME=value` 传入）。常用选项包括：

- `BUILD_TESTING=OFF`：跳过测试及仅测试所需的依赖（默认开启）。
- `HF3FS_BUILD_BENCHMARKS=ON` / `HF3FS_BUILD_TOOLS=OFF`：控制是否构建微基准测试（`benchmarks/`）与开发工具（`tools/`）。
- `HF3FS_DEPENDENCY_BUILD_JOBS=<n>`：嵌套依赖构建的并行度（默认为 CPU 核数，上限 48；Arrow 同时遵循 `HF3FS_ARROW_BUILD_JOBS`，Cargo 遵循 `CARGO_BUILD_JOBS`）。
- `HF3FS_ENABLE_CLANG_TIDY=ON` / `HF3FS_ENABLE_COVERAGE=ON` / `HF3FS_ENABLE_FRAME_POINTER=ON`：启用 clang-tidy、代码覆盖率或帧指针（`perf record --call-graph fp`）。
- `HF3FS_ENABLE_LTO=ON`：在未启用 sanitizer 时为优化的 3FS 目标开启 IPO/ThinLTO（默认 `OFF`）。
- `HF3FS_ENABLE_ASSERTIONS=AUTO|ON|OFF`：控制断言开关（`AUTO` 仅在 `Debug` 和 `FastDebug` 下启用）。
- `HF3FS_SANITIZER=OFF|ASAN|MSAN|UBSAN|TSAN`：选择 sanitizer（默认 `OFF`）。
- `HF3FS_ALLOCATOR_MODE=DEFAULT|OVERRIDE|OVERRIDE_WITH_SIZE`：配置全局 C++ 内存分配器（C++ SDK 请保持 `DEFAULT`）。
- `HF3FS_ROCKSDB_PORTABLE=OFF`：允许 RocksDB 在 x86_64 上使用 `-march=native`，而非可移植构建。
- `-DCMAKE_C_COMPILER_LAUNCHER=ccache -DCMAKE_CXX_COMPILER_LAUNCHER=ccache`：启用可选的 `ccache` 缓存。

### HF3FS_SHUFFLE_METHOD

使用不同 `std::shuffle` 实现构建的二进制文件可能[不兼容](https://github.com/deepseek-ai/3FS/issues/368)。请将 `HF3FS_SHUFFLE_METHOD` 设置为 `g++10`（默认值）、`g++11` 或 `stdshuffle`：

- 对于已有集群，请与部署时使用的 shuffle 算法保持一致。
- 对于新建集群，选择 `g++10` 或 `g++11` 并在后续所有构建中保持不变。

### 构建组件运行时镜像

对于预设构建，请将下方命令中的 `build` 替换为 `build/<preset>`（例如 `build/release`）。

在已安装 Docker 的宿主机上，从原生构建产物构建所有组件运行时镜像：

```bash
docker/build-components.sh --build-dir build --tag dev
```

传入组件名（参见 `docker/build-components.sh --help`）可仅构建部分组件，使用 `--base-image`、`--registry` 和 `--push` 可自定义基础镜像与镜像发布。例如，仅构建 `storage` 和 `trash-cli`：

```bash
docker/build-components.sh --build-dir build --tag dev storage trash-cli
```

若在 `docker/Dockerfile.build-env` 内完成构建（该镜像不含 Docker CLI），请先在构建容器内收集运行时文件，再到 Docker 宿主机上构建镜像（若只构建子集，请向两条命令传入相同的组件名）：

```bash
# Inside the build container
docker/collect-runtime.sh --build-dir build --output runtime

# On the Docker host
docker/build-components.sh --runtime-dir runtime --tag dev
```

[docker/components](docker/components) 下的每个子目录包含对应组件的 `Dockerfile`。[docker/collect-runtime.sh](docker/collect-runtime.sh) 会将二进制文件、随附库与配置模板安装到运行时目录，并对已安装的可执行文件及 jemalloc 剥离调试段（传入 `--keep-debug` 可保留调试信息，或设置 `STRIP` 指定不同的 strip 可执行文件）。[docker/build-components.sh](docker/build-components.sh) 会将各组件的 `Dockerfile` 与运行时文件流式送入 `docker build`；使用 `--runtime-dir` 时，构建宿主机只需具备 Bash、GNU tar 和 Docker。

### FoundationDB 运行时镜像

组件镜像不包含 FoundationDB。容器化部署时，请运行官方 [`foundationdb/foundationdb`](https://hub.docker.com/r/foundationdb/foundationdb) 镜像，版本需与 [cmake/FoundationDB.cmake](cmake/FoundationDB.cmake) 中固定的版本一致（x86_64 为 `7.1.11`，ARM64 为 `7.3.68`），并将其作为独立容器运行、共享同一份 `fdb.cluster` 文件。容器运行参数与 [docker/docker-compose.yml](docker/docker-compose.yml) 模板请参阅 [docker/README.md](docker/README.md)。

### 开发常用命令

测试默认启用（`BUILD_TESTING=ON`）。集成测试与端到端测试套件可能需要 RDMA、FoundationDB（`FDB_UNITTEST_CLUSTER`，参见 `tests/scripts/fdb_loopback.sh`）、FUSE、`libjerasure2`/`libgf-complete1t64`（`test_erasure_coding`）或位于 `127.0.0.1:30432` 的本地 PostgreSQL 测试数据库 `hf3fs_test`（`test_sql`、`test_migration`）。

存储测试（`test_storage_store` 及其他 `test_storage*` 套件）、`TestLibUring`（`test_common`）以及需要启动存储服务的集成测试套件还需要启用 `io_uring`（`sysctl kernel.io_uring_disabled=0`）。Docker 默认的 seccomp 配置会拦截 `io_uring_setup`、`io_uring_enter` 和 `io_uring_register`；在容器中运行这些测试时，请使用允许上述系统调用的自定义 seccomp 配置，或为一次性测试容器传入 `--security-opt seccomp=unconfined`（参见 [docker/README.md](docker/README.md)）。

```bash
# Build and run a single lightweight unit test (works inside the build container)
cmake --build build --target test_monitor_collector -j 8
ctest --test-dir build --output-on-failure -R test_monitor_collector

# Run the full test suite (or use `ctest --preset dev` for a preset build)
ctest --test-dir build --output-on-failure

# Run Rust workspace tests (chunk_engine tests auto-raise soft nofile; pass `-- --test-threads=8` if the hard limit is low)
cargo test --workspace

# Build and test with AddressSanitizer or ThreadSanitizer presets
cmake --preset asan -DHF3FS_DEPENDENCY_BUILD_JOBS=4 && cmake --build --preset asan -j 4 && ctest --preset asan
cmake --preset tsan -DHF3FS_DEPENDENCY_BUILD_JOBS=4 && cmake --build --preset tsan -j 4 && ctest --preset tsan

# Format C++ code / check formatting (requires clang-format-18)
cmake --build build --target format
cmake --build build --target check-format

# Run clang-tidy (requires clang-tidy-18)
cmake --build build --target clang-tidy

# Regenerate default server configs under configs/
cmake --build build --target dump-config -j 8
```

## 配置与部署

选择适合的部署指南或单机演示：

- [文件系统演示](deploy/demo/fs/README.md)：通过 FUSE 挂载 3FS 并体验两种文件布局。
- [KVCache 演示](deploy/demo/kvcache/README.md)：使用链式复制与纠删码读写数据。
- [Docker 与 Docker Compose](docker/README.md)：运行组件容器与单机版 [docker/docker-compose.yml](docker/docker-compose.yml) 演示。
- [systemd 部署](deploy/systemd/README.md)：由 systemd 管理的裸金属部署方案。
- [Grafana 仪表盘](deploy/grafana/README.md)：结合 ClickHouse 监控服务端与客户端。

`dump-config` 目标会重新生成 `configs/` 下的全部默认配置。多节点布局请参阅 [数据分布（Data Placement）](deploy/data_placement/README.md)，并通过 [deploy/sql/monitor_tables.sql](deploy/sql/monitor_tables.sql) 为 `monitor_collector` 初始化 ClickHouse 指标表。

## 反馈问题

请通过本仓库的 Issue 追踪器反馈 Bug。

## 许可证

3FS 基于 [MIT License](LICENSE) 发布。
