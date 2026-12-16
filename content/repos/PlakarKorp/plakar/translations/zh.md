<div align="center">

<img src="./docs/banner.png" alt="Plakar：开源备份引擎" />

# Plakar：开源备份引擎

**加密、去重、可验证且可扩展。**

随时备份任何数据，随处存储，随处恢复，具备零信任加密且无厂商锁定。

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## 什么是 Plakar？

Plakar 是一款基于 [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) 和 [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/) 构建的开源备份解决方案。它可以为你创建数据快照，将其保存在加密且去重的存储库中，并支持后续随时检查、验证和恢复。

Plakar 自 2021 年 3 月起公开开发。版本列表见[发布页面](https://github.com/PlakarKorp/plakar/releases)，变更说明见 [CHANGELOG.md](./CHANGELOG.md)。

Plakar 将备份存储在 [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) 中——这是一个开源、不可变的数据存储，能够支持实现高级数据保护方案。

通过[集成（integrations）](https://www.plakar.io/integrations)，Plakar 除了常规文件外，还可以备份和恢复数据库、Kubernetes 工作负载、对象存储及其他数据源。

Plakar 的独特之处：

- 快照可浏览：你可以检查快照内容、对比两个快照的差异，或仅恢复单个文件而不影响其余部分；
- 每个快照都可在不执行任何恢复的情况下独立验证；
- 备份经过去重与压缩，保留大量快照也不会成倍增加存储成本；
- 加密同时覆盖数据与元数据，并采用[经过审计的密码学实现](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/)；
- Plakar 可通过集成扩展更多数据源、存储后端和目标位置。

Plakar 既可以通过命令行使用，也可以通过内置的 Web UI 使用。

## 快速开始

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

同时还提供预编译二进制文件和 Debian/Ubuntu apt 仓库：详见[安装指南](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/)。完整操作步骤请参阅[快速开始指南](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)。

## 备份到 S3

存储库可以直接存放在任意 S3 兼容的存储桶中：

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

预编译包需要执行 `plakar login`。如果没有账号，可以通过 `plakar pkg build s3` 从源码构建该开源集成。详见 [S3 集成页面](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/)。

## 安装

### Homebrew

```sh
brew install plakar
```

### Debian 与 Ubuntu

Plakar 发布了 apt 仓库。安装命令请参见[安装指南](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/)。

### 预编译二进制文件

下载适用于你平台的二进制文件：https://www.plakar.io/download

### 从源码编译

Plakar 需要 Go 1.23.3 或更高版本。

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` 会安装包含 Web UI 的最新正式版。从 `main` 分支构建则不包含 Web UI：使用 `go install github.com/PlakarKorp/plakar@main` 或在克隆仓库中运行 `make` 时，`plakar ui` 仅提供 API 及一个说明如何获取 UI 的页面。如需在克隆仓库中构建 UI，请在运行 `make` 前先运行 `make ui`；该操作需要 Node.js 和 pnpm。

## 更多功能

**归档文件。** 你可以使用 `plakar ptar` 将一个或多个快照导出为 `.ptar` 归档。`.ptar` 文件是一个自包含、已去重、已压缩且已加密的归档文件。

**集成。** Plakar 通过其包管理器支持更多备份数据源与存储后端。可用集成包括 PostgreSQL、MySQL、etcd、Kubernetes、兼容 S3 的对象存储等。

```sh
plakar pkg add <integration>
```

**分布式存储。** Kloset 存储支持跨地点同步，从而在异构环境中实现 3-2-1 备份策略或更高级的推送、拉取与同步工作流。

```sh
plakar at /var/backups sync to @s3
```

**保留策略。** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` 会为最近一周每天保留一个快照，并为最近一年每月保留一个快照。在加上 `-apply` 之前，该命令只会打印待删除项而不会真正删除。随后，`plakar maintenance` 会在 7 天延迟后释放对应空间。

**定时备份。** Plakar 不以守护进程方式运行。如需按计划定时备份，可通过 systemd timer 或 cron 运行 `plakar backup`。详见[配置定时备份](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/)。

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**恢复文件的存放位置。** `restore -to` 会将所备份路径中的内容直接写入目标目录。如果快照来自 `/etc`，执行 `plakar at /var/backups restore -to /tmp/restore <id>` 会生成 `/tmp/restore/hosts`，而不是 `/tmp/restore/etc/hosts`。若要恢复单个目录或文件，请将其路径附加到快照 ID 后：`<id>:/etc/ssh`。

完整支持的工作流列表请参阅[文档](https://www.plakar.io/docs/community)。

## 文档

https://www.plakar.io/docs/community

文档按次版本号进行版本管理：`v1.1.0` 下的页面涵盖所有 1.1.x 版本（包括最新版本）。

- [快速开始](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [命令参考](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [集成](https://www.plakar.io/integrations)

## 贡献与问题反馈

在发起 Pull Request 前，请先阅读[贡献指南](./CONTRIBUTING.md)与[行为准则](./CODE_OF_CONDUCT.md)。

如果发现 Bug 或希望提出变更请求，请提交 Issue：

https://github.com/PlakarKorp/plakar/issues

## 发布版本

Release 标签包含已构建的 Web UI，而 `main` 分支不包含。发布版本从 `release/vX.Y` 分支切出：对于新的次要版本，从 `main` 创建该分支，并在其后续补丁版本中复用。发布 `vX.Y.Z` 的步骤如下：

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

每次发布（包括补丁版本）都必须运行 `make release-ui`：该分支中已经包含上一版本的 UI，而发布工作流会拒绝其 UI 并非从自身 `ui/web/src` 构建的标签。

## 社区

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## 更新日志

发布说明与版本历史请参阅 [CHANGELOG.md](./CHANGELOG.md)。
