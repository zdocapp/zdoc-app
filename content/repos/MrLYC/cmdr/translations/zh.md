# CMDR
[![unittest](https://github.com/mrlyc/cmdr/actions/workflows/unittest.yml/badge.svg)](https://github.com/mrlyc/cmdr/actions/workflows/unittest.yml) [![integration-test](https://github.com/mrlyc/cmdr/actions/workflows/integration-test.yml/badge.svg)](https://github.com/mrlyc/cmdr/actions/workflows/integration-test.yml) [![codecov](https://codecov.io/gh/MrLYC/cmdr/branch/master/graph/badge.svg?token=mo4TJP4mQt)](https://codecov.io/gh/MrLYC/cmdr) ![Go version](https://img.shields.io/github/go-mod/go-version/mrlyc/cmdr) ![release](https://img.shields.io/github/v/release/mrlyc/cmdr?label=version)

CMDR 是一个简单的命令版本管理工具，可帮助你在多个命令版本之间快速切换。

## 文档

完整文档请参阅 [https://mrlyc.github.io/cmdr/](https://mrlyc.github.io/cmdr/)

**中文文档 (Chinese Documentation):** [https://www.zdoc.app/zh/MrLYC/cmdr?refresh=1770878793863](https://www.zdoc.app/zh/MrLYC/cmdr?refresh=1770878793863)

- [安装指南](https://mrlyc.github.io/cmdr/getting-started/installation/) - 开始使用 CMDR
- [快速开始](https://mrlyc.github.io/cmdr/getting-started/quick-start/) - 入门教程
- [配置说明](https://mrlyc.github.io/cmdr/getting-started/configuration/) - 配置参考
- [架构设计](https://mrlyc.github.io/cmdr/architecture/overview/) - 系统设计与内部原理
- [API 参考](https://mrlyc.github.io/cmdr/api/core-interfaces/) - 接口文档
- [开发指南](https://mrlyc.github.io/cmdr/operations/build-and-test/) - 构建、测试与贡献

## 安装

### 脚本安装
运行以下命令之一以安装最新版本的 CMDR：

```shell
curl -o- https://raw.githubusercontent.com/MrLYC/cmdr/master/install.sh | ${SHELL:-bash}
```

中国大陆用户可通过代理安装 CMDR：

```shell
curl -o- https://raw.githubusercontent.com/MrLYC/cmdr/master/install.sh | bash -s -p
```

### 手动安装
1. 从 [GitHub](https://github.com/mrlyc/cmdr/releases/latest) 下载最新发布版本；
2. 确保下载的可执行文件具有执行权限；
3. 运行以下命令安装二进制文件：
    ```shell
    /path/to/cmdr init
    ```
4. 重启终端 Shell 并运行以下命令验证安装：
    ```shell
    cmdr version
    ```

## 快速开始

**注意：** `cmdr command xxx` 格式已弃用。请直接使用 `cmdr xxx`（例如使用 `cmdr install` 代替 `cmdr command install`）。

要安装新命令，请运行以下命令：
```shell
cmdr install -n <command-name> -v <version> -l <path-or-url>
```

随后可以运行以下命令列出已安装的命令：
```shell
cmdr list -n <command-name>
```

使用指定的命令版本：
```shell
cmdr use -n <command-name> -v <version>
```

## 功能特性

### 升级
要升级 CMDR，只需运行：
```shell
cmdr upgrade
```

### URL 替换
通过将 `url` 替换为 GitHub 代理来加速下载过程：
```shell
cmdr config set -k download.replace -v '{"match": "^https://raw.githubusercontent.com/.*$", "template": "https://ghproxy.com/{{ .input | urlquery }}"}'
cmdr install -n install.sh -v 0.0.0 -l https://raw.githubusercontent.com/MrLYC/cmdr/master/install.sh
```

## 支持的下载协议

CMDR 使用 [go-getter](https://github.com/hashicorp/go-getter) 下载命令，支持多种协议：

### HTTP/HTTPS
直接从 HTTP/HTTPS URL 下载：
```shell
cmdr install -n kubectl -v 1.28.0 -l https://dl.k8s.io/release/v1.28.0/bin/linux/amd64/kubectl
```

### Git 仓库
从 Git 仓库克隆，支持分支、标签和提交：
```shell
# Clone repository
cmdr install -n script -v 1.0.0 -l git::https://github.com/user/repo.git

# Specific branch
cmdr install -n script -v 1.0.0 -l git::https://github.com/user/repo.git?ref=main

# Specific tag
cmdr install -n script -v 1.0.0 -l git::https://github.com/user/repo.git?ref=v1.0.0

# Specific commit
cmdr install -n script -v 1.0.0 -l git::https://github.com/user/repo.git?ref=abc123

# Sub-path in repository
cmdr install -n script -v 1.0.0 -l git::https://github.com/user/repo.git//scripts/install.sh
```

### GitHub 快捷方式
GitHub 仓库的便捷快捷方式：
```shell
# Short form for GitHub repositories (defaults to HTTPS)
cmdr install -n tool -v 1.0.0 -l github.com/user/repo

# With sub-path
cmdr install -n tool -v 1.0.0 -l github.com/user/repo//path/to/binary
```

### 归档文件支持
自动解压多种归档格式：
- `.tar.gz`, `.tgz` - Gzip 压缩的 tar 归档文件
- `.tar.bz2`, `.tbz2` - Bzip2 压缩的 tar 归档文件
- `.tar.xz`, `.txz` - XZ 压缩的 tar 归档文件
- `.tar.zst`, `.tzst` - Zstandard 压缩的 tar 归档文件
- `.zip` - ZIP 归档文件
- `.gz` - Gzip 压缩文件
- `.bz2` - Bzip2 压缩文件
- `.xz` - XZ 压缩文件
- `.zst` - Zstandard 压缩文件

```shell
# Automatically extracts tar.gz archive
cmdr install -n kubectl -v 1.28.0 -l https://dl.k8s.io/release/v1.28.0/bin/linux/amd64/kubectl.tar.gz

# Select specific file from archive using // separator
cmdr install -n node -v 18.0.0 -l https://nodejs.org/dist/v18.0.0/node-v18.0.0-linux-x64.tar.gz//node-v18.0.0-linux-x64/bin/node

# Disable automatic extraction
cmdr install -n archive -v 1.0.0 -l https://example.com/file.tar.gz?archive=false
```

### 强制协议覆盖
使用 `::` 强制指定协议探测器：
```shell
# Force Git protocol even if URL looks like HTTPS
cmdr install -n tool -v 1.0.0 -l git::https://example.com/tool.git

# Force HTTP protocol
cmdr install -n tool -v 1.0.0 -l http::example.com/tool
```

### S3 支持
从 Amazon S3 存储桶下载：
```shell
# AWS S3 (various addressing schemes)
cmdr install -n tool -v 1.0.0 -l s3::https://s3.amazonaws.com/bucket/tool
cmdr install -n tool -v 1.0.0 -l s3::https://s3-eu-west-1.amazonaws.com/bucket/tool

# With credentials (prefer using AWS environment variables)
cmdr install -n tool -v 1.0.0 -l "s3::https://s3.amazonaws.com/bucket/tool?aws_access_key_id=KEYID&aws_access_key_secret=SECRET"
```

### GCS 支持
从 Google Cloud Storage 下载：
```shell
# Google Cloud Storage
cmdr install -n tool -v 1.0.0 -l gcs::https://www.googleapis.com/storage/v1/bucket/foo.zip
```

### 本地文件
引用本地文件或目录：
```shell
# Relative path
cmdr install -n tool -v 1.0.0 -l ./path/to/binary

# Absolute path
cmdr install -n tool -v 1.0.0 -l /usr/local/bin/binary

# File URL
cmdr install -n tool -v 1.0.0 -l file:///path/to/binary
```

### 校验和
使用校验和验证下载文件：
```shell
# Add checksum verification
cmdr install -n kubectl -v 1.28.0 -l "https://dl.k8s.io/release/v1.28.0/bin/linux/amd64/kubectl?checksum=sha256:abc123..."

# Checksum file (automatically detected)
cmdr install -n tool -v 1.0.0 -l https://example.com/tool  # Looks for tool.sha256, tool.sha256sum, etc.
```

更多详情和高级选项，请参阅 [go-getter 文档](https://github.com/hashicorp/go-getter)。
