# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry 是一个通用的、开箱即用的 Docker entrypoint，由单个 Shell 脚本 `smartentry.sh` 实现。它能够在运行时从 `assets` 目录组装你的容器，支持模板渲染、补丁应用、数据卷初始化以及权限对齐。

- 许可证：MIT（见 `LICENSE`）
- 主程序：`smartentry.sh`
- 面向维护者的可选 CI 辅助工具：`smartentry-build`（用于 `.github/workflows/build.yml`）

---

## Smartentry 的功能

在容器启动时，Smartentry 可以：
- 从 `env` 文件加载环境变量（支持可选覆盖），并校验必填变量。
- 将 `rootfs/` 模板目录物化到 `/`，并使用环境变量替换其中的 `{{VARNAME}}`。
- 在构建期或运行期应用 `patch/` 目录下的 `patch`/diff 文件。
- 首次运行时从归档文件初始化持久化卷，并按需修复属主权限。
- 根据采集的 `chmod.list` 对齐文件权限模式与属主。
- 在模板渲染前和主进程执行前运行可选钩子脚本。
- 以指定用户或 UID/GID 运行你的主程序。

上述所有行为均通过环境变量（见下文）以及资源目录（默认 `/opt/smartentry/HEAD`）进行控制。

## 快速开始

最小化 Dockerfile：

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

挂载或打包进镜像的 assets 示例结构：

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

运行：

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## 预构建镜像

本仓库通过 GitHub Actions 发布预构建镜像（参见 `.github/workflows/build.yml`）。镜像标签格式为 `smartentry/<base>:<tag>`（例如 `smartentry/debian:bookworm`），并会在上游标签更新时自动重建。这些镜像已将 `smartentry.sh` 作为 entrypoint，可直接搭配 `ASSETS_DIR` 数据卷使用。

## Assets 目录结构

- `env`：环境配置（见后续章节）
- `rootfs/`：复制到 `/` 的模板目录树（支持模板替换）
- `patch/`：应用到 `/` 之上的 unified diff 文件（构建期或运行期）
- `pre-entry.sh`：在模板渲染前通过 `source` 加载
- `pre-run`：在主程序启动前立即执行
- `run`：使用 `CMD ["run"]` 时调用的主程序
- `volumes.list`：需要归档/恢复的路径列表（按行分隔）
- 构建期生成（可选）：
  - `checklist.md5`：用于保留用户修改的校验和清单
  - `chmod.list`：采集到的文件权限模式与属主信息
  - `volumes.tar`：所列数据卷的归档文件

默认基础路径为 `ASSETS_DIR=/opt/smartentry/HEAD`（可配置）。

## 运行流程（build 模式 vs run 模式）

Smartentry 支持两种入口模式：

- Build 模式：`smartentry.sh build`
  - 可选地基于现有目标文件生成 `checklist.md5`，以保留用户修改
  - 当 `ENABLE_CHMOD_AUTO_FIX=true` 时采集 `chmod.list`
  - 应用构建期补丁（`PATCH_MODE=buildtime`）
  - 将 `volumes.list` 中的路径追加到 `volumes.tar`

- Run 模式（默认）：`smartentry.sh run [args...]` 或 `smartentry.sh <command>`
  - 通过 `INITIALIZED_FLAG` 检测是否首次运行
  - 加载 `pre-entry.sh`
  - 加载/校验 `env`，应用模板（`rootfs/`）与运行期补丁
  - 若启用，则初始化数据卷并修复属主
  - 根据 `chmod.list` 应用 `chmod`/`chown` 修复
  - 运行 `pre-run`（若启用），随后执行主程序或传入的命令

## 钩子与脚本

- `BUILD_SCRIPT`（`$ASSETS_DIR/build`）：构建模式下在其他步骤之前执行的可选脚本。
- `PRE_ENTRY_SCRIPT`（`$ASSETS_DIR/pre-entry.sh`）：在运行时模板渲染之前通过 `source` 加载。
- `PRE_RUN_SCRIPT`（`$ASSETS_DIR/pre-run`）：在主程序之前立即执行。
- `RUN_SCRIPT`（`$ASSETS_DIR/run`）：使用 `CMD ["run"]` 时的主程序。

可通过 `ENABLE_PRE_RUN_SCRIPT` 等变量启用/禁用（见下方开关列表）。

---

## 环境变量加载与必填变量

- `ENV_FILE` 默认为 `$ASSETS_DIR/env`。
- 包含 `KEY=VALUE` 的行会导出变量（除非 `ENABLE_OVERRIDE_ENV=false` 且该变量已在环境中存在）。
- 仅包含 `KEY` 的行用于声明必填变量。若 `ENABLE_MANDATORY_CHECK_ENV=true`，缺少任意必填变量时 Smartentry 将退出。

提示：你可以通过 bind mount 将 `.env` 风格的文件挂载到 `$ASSETS_DIR/env`。

---

## 模板渲染（`{{VAR}}`）与变量发现

- 从 `rootfs/` 复制到 `/` 的文件会进行字符串替换：每个 `{{VARNAME}}` 都会被替换为 `$VARNAME` 的值。
- 对 `/` 进行字面量替换处理，避免破坏路径结构。
- 没有值的变量会被替换为空字符串。
- 仓库提供了一个辅助脚本，用于列出模板中引用的变量：

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## 补丁应用（构建期 vs 运行期）

- 将兼容 GNU `patch` 的 diff 文件存放在 `patch/` 下，目标路径使用相对于 `/` 的路径。Smartentry 会对每个文件执行 `patch <destination> <diff-file>`，因此 diff 必须描述如何修改现有的目标文件。
- 通过 `PATCH_MODE` 选择应用时机：
  - `buildtime`：由 `smartentry.sh build` 应用
  - `runtime`：每次容器启动时应用
- 示例目录结构：

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- 从修改后的文件生成 diff：

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## 保留用户修改（校验和）

- 当 `ENABLE_KEEP_USER_MODIFICATION=true` 且 `checklist.md5` 存在时，Smartentry 仅在目标文件的校验和仍与记录值一致（即用户未修改过该文件）时才覆盖目标文件。新文件则始终创建。
- 在 build 模式下生成 `checklist.md5`：针对 `rootfs/` 下的每个文件，若目标路径已存在，则记录其校验和。

## 数据卷初始化与权限

- 在 `volumes.list` 中列出需要持久化的路径。build 模式会将每个路径追加到 `volumes.tar`。
- 首次运行时，如果所列路径为空或不存在（或者设置了 `ENABLE_FORCE_INIT_VOLUMES_DATA=true`），则从 `volumes.tar` 中解压恢复。
- 针对非 root 用户的属主修复：
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` 修改顶层路径属主
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` 递归修改属主

## 文件权限模式与属主对齐

- 在 build 模式下，如果 `ENABLE_CHMOD_AUTO_FIX=true`，Smartentry 会为 `rootfs/` 下所有在目标位置已存在的文件/目录采集文件模式、属主和所属组信息到 `chmod.list`。
- 在运行期，当 `ENABLE_CHMOD_FIX=true` 时，会对存在的路径应用所记录的权限模式和属主。

## 用户与主目录映射

你可以按以下方式运行主程序：
- 指定 UID（`DOCKER_UID`）：Smartentry 会映射或创建对应的 `passwd` 条目。
- 指定用户名（`DOCKER_USER`）：Smartentry 会解析对应的 UID/GID。
- 默认：root（UID/GID 0）。

可覆盖 `DOCKER_HOME`；Smartentry 会更新 `/etc/passwd`，以反映所选用户的新主目录。

## 环境加固（可选清理）

设置 `ENABLE_UNSET_ENV_VARIBLES=true` 可在执行主程序前清空环境变量，仅保留 `TERM`、`PATH`、`HOME` 和 `SHLVL`。

可用于减少构建期密钥意外泄露到运行期环境的风险。

## 配置参考（表格）

### 基础路径与文件

| 变量 | 默认值 |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime`（或 `runtime`） |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### 功能开关

| 变量 | 默认值 |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### 用户选择

| 变量 |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## 示例项目

- 浏览 Smartentry 镜像的实际应用案例：[GitHub 搜索](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## 维护说明：CI 辅助工具

对于仓库维护者，一个小型 Python 辅助工具（`smartentry-build`）用于在 CI 中编排差分多架构构建。它由 `.github/workflows/build.yml` 中定义的 GitHub Action 调用。`smartentry.sh` 的终端用户无需此工具。

## 许可证

MIT 许可证。详情见 `LICENSE`。
