<div align="center">
    <a href="https://www.php.net">
        <img
            alt="PHP"
            src="https://www.php.net/images/logos/new-php-logo.svg"
            width="150">
    </a>
</div>

# PHP 解释器

PHP 是一种流行的通用脚本语言，尤其适合 Web 开发。PHP 快速、灵活且务实，从个人博客到全球最受欢迎的网站均有它的身影。

PHP 基于 [Modified BSD License](LICENSE)（SPDX-License-Identifier: `BSD-3-Clause`）分发。

[![Test](https://github.com/php/php-src/actions/workflows/test.yml/badge.svg)](https://github.com/php/php-src/actions/workflows/test.yml)
[![Fuzzing Status](https://oss-fuzz-build-logs.storage.googleapis.com/badges/php.svg)](https://issues.oss-fuzz.com/issues?q=project:php)

## 文档

PHP 官方手册可在 [php.net/docs](https://www.php.net/docs) 查阅。

## 安装

### 预构建安装包与二进制文件

使用预构建的安装包和二进制文件可以快速上手并运行 PHP。

Windows 用户可从 [windows.php.net](https://windows.php.net) 获取 PHP 二进制文件。解压压缩包后即可直接使用其中的 `*.exe` 文件。

其他系统请参阅[安装章节](https://www.php.net/install)。

### 从源码构建 PHP

*Windows 平台请参阅 [在 Windows 上构建你自己的 PHP](https://wiki.php.net/internals/windows/stepbystepbuild_sdk_2)。*

从 Git 仓库进行最小化 PHP 构建需要 autoconf、bison 和 re2c。若进行默认构建，还额外需要 libxml2 和 libsqlite3。

在 Ubuntu 上，可使用以下命令安装这些依赖：

```shell
sudo apt install -y pkg-config build-essential autoconf bison re2c libxml2-dev libsqlite3-dev
```

在 Fedora 上，可使用以下命令安装这些依赖：

```shell
sudo dnf install re2c bison autoconf make ccache libxml2-devel sqlite-devel
```

在 MacOS 上，可使用 `brew` 安装这些依赖：

```shell
brew install autoconf bison re2c libiconv libxml2 sqlite
```

或使用 `MacPorts`：

```shell
sudo port install autoconf bison re2c libiconv libxml2 sqlite3
```

生成 configure 脚本：

```shell
./buildconf
```

配置构建选项。开发阶段推荐使用 `--enable-debug`，完整选项列表请运行 `./configure --help` 查看。

```shell
# For development
./configure --enable-debug
# For production
./configure
```

构建 PHP。为加快构建速度，可使用 `-j` 参数指定最大并行任务数：

```shell
make -j4
```

并行任务数通常应与可用 CPU 核心数匹配，可通过 `nproc` 命令查看核心数。

## 测试 PHP 源码

PHP 自带全面的测试套件，在源码编译成功后可运行 `make test` 执行该测试套件。

测试默认以并行方式运行，最多使用 10 个检测到的逻辑处理器。可在 `TEST_PHP_ARGS` 或 `TESTS` 中设置 `-jN` 以覆盖工作进程数：

```shell
make TEST_PHP_ARGS=-j4 test
```

上述命令将以最多 4 个并发任务运行 `make test`。也可以使用 `-j1` 顺序运行测试。

使用 `TEST_PHP_ARGS` 或 `TESTS` 变量可仅测试指定目录：

```shell
make TESTS=tests/lang/ test
```

更多关于测试和质量保障的详细信息，请访问 [qa.php.net](https://qa.php.net)。

## 安装从源码构建的 PHP

构建（并测试）成功后，可使用以下命令安装 PHP：

```shell
make install
```

根据你的权限设置与安装前缀，`make install` 可能需要超级用户权限。

## PHP 扩展

扩展可在 PHP 之上提供额外功能。PHP 内置了许多核心扩展。更多扩展可在 [PIE Extensions](https://packagist.org/extensions) 列表中查找，并通过 [🥧 PIE（PHP Installer for Extensions）](https://github.com/php/pie) 或已弃用的 PHP 扩展社区库 [PECL](https://pecl.php.net) 进行安装。

## 参与贡献

PHP 源代码托管在 Git 仓库 [github.com/php/php-src](https://github.com/php/php-src)。非常欢迎通过 Fork 本仓库并提交 Pull Request 来参与贡献。

讨论主要在 GitHub 上进行，但根据议题不同，也可能会转发至官方 PHP 开发者邮件列表 internals@lists.php.net。

新特性需要提交 RFC 并获得开发者投票通过。流程详情请参阅 [Request for comments - RFC](https://wiki.php.net/rfc) 和 [PHP 特性投票规则](https://wiki.php.net/rfc/voting)。

Bug 修复无需 RFC。如果该 Bug 对应 GitHub Issue，请在提交信息中使用 `GH-NNNNNN` 引用；如果对应旧版 [bugs.php.net](https://bugs.php.net) 缺陷追踪系统的工单，请使用 `#NNNNNN`。

    Fix GH-7815: php_uname doesn't recognise latest Windows versions
    Fix #55371: get_magic_quotes_gpc() throws deprecation warning

关于 Pull Request 如何合并的详情，请参阅 [Git 工作流](https://wiki.php.net/vcs/gitworkflow)。

### 贡献者指南

如需了解更多参与贡献的信息，请参阅仓库中的以下文档：

- [参与 PHP 贡献](/CONTRIBUTING.md)
- [PHP 编码规范](/CODING_STANDARDS.md)
- [内部文档](https://php.github.io/php-src/)
- [邮件列表规则](/docs/mailinglist-rules.md)
- [PHP 发布流程](/docs/release-process.md)

## 致谢

如需查看为 PHP 做出贡献的人员名单，请参阅 [PHP 致谢页](https://www.php.net/credits.php)。
