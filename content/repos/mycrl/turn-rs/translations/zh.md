<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>基于 ❤️ Rust 实现的 TURN 服务器</strong>
    <p>该 TURN 服务器是一个用于 VoIP 媒体流量的 NAT 穿透服务器与网关。</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

纯 Rust 实现的转发服务器充分利用了 Rust 的内存与并发安全性，在单线程内每秒可处理 4000 万条通道数据转发消息和 60 万次分配请求（不含网络协议栈开销）。转发延迟保持在 35 微秒以下（相当于本地网络中 A、B 两点之间一次完整收发的延迟）。本项目聚焦核心功能，只需极少配置即可使用，几乎开箱即用。

这是一个非常轻量的实现，即使只启用基础功能，turn-rs 也能让你的数据快速流转；同时它在多处采用预分配内存以应对突发性能需求，整体表现出色（无论是在我的 Raspberry Pi 4 上实现极高转发速度，还是在面对大量客户端时，都能保持良好性能）。

如果你只需要一个纯粹的 TURN 服务器来应对 WebRTC 业务，并且对转发性能有很高要求，本项目将满足你的需求。

## 与 coturn 的区别？

首先，我对 coturn 始终怀有敬畏与尊重——它是一个成熟得多的实现，对各类特性有着非常全面的支持。

不过，turn-rs 并非简单的重复实现，本项目也不是盲目的“RIIR”。目前 TURN 服务器最大的使用场景是 WebRTC，而对于 WebRTC 业务而言，许多特性并不十分必要，因此保持简洁和高速才是最佳选择。

## 目录

如需详细信息，请直接阅读文档：[AGENTS.md](./AGENTS.md)

-   [特性](#features)
-   [用法](#usage)
    -   [Docker](#docker)
    -   [Linux 服务](#linux-service)
-   [编译](#building)
-   [文档](./docs)
    -   [安装](./docs/install.md)
    -   [编译](./docs/build.md)
    -   [启动服务器](./docs/start-the-server.md)
    -   [配置](./docs/configure.md)
    -   [API](./sdk/protos/server.proto)

## 特性

-   仅使用长期凭证（long-term credential）机制。
-   支持在配置文件中使用静态认证列表。
-   始终仅分配虚拟端口，不占用真实系统端口。
-   传输层支持 TCP 和 UDP 协议，并支持绑定多张网卡或接口。
-   可使用 gRPC API 让 TURN 服务器主动向外部服务通知事件，外部服务也可以主动控制 TURN 服务器并管理会话。

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - “经典” STUN，仅支持 Binding 请求
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - 当前 STUN 规范，包含 MESSAGE-INTEGRITY-SHA256 与密码算法协商
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - 基础“新版” STUN 规范，已被 RFC 8489 取代
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - STUN 协议测试向量
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - 当前 TURN 规范：按对端 IP 管理的权限、通道与权限生命周期、nonce 与错误处理
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - 基础 TURN 规范，已被 RFC 8656 取代
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - TURN 的 IPv6 扩展
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

不支持 TCP 中继分配（[RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)）：中继为虚拟中继，仅用于连接本服务器上的各个 TURN 客户端。TURN 客户端仍可通过 TCP 或 TLS 连接服务器。

## 用法

首先，从 [github release](https://github.com/mycrl/turn-rs/releases) 获取预编译二进制文件。

使用配置文件启动：

```bash
turn-server --config=/etc/turn-server/config.toml
```

详情请查看示例配置文件：[turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

自定义配置文件通过 `-v` 覆盖镜像内的 `/etc/turn-server/config.toml` 路径。

#### Linux 服务

```
./install-service.sh
```

该命令将编译项目并安装、启动服务。

## 编译

#### 前置条件

需要安装 Rust 工具链，如已安装可跳过：[安装 Rust](https://www.rust-lang.org/tools/install)，然后获取源码：

```bash
git clone https://github.com/mycrl/turn-rs
```

#### 编译工作区

以 release 模式编译整个工作区：

```bash
cd turn-rs
cargo build --release
```

#### 特性开关（Features）

如果不需要某些功能，可以仅启用所需特性以减小编译产物体积。

-   `udp` - 启用 UDP 传输层支持。
-   `tcp` - 启用 TCP 传输层支持。
-   `ssl` - 启用 TLS 加密支持。
-   `api` - 启用 gRPC API 服务器特性。
-   `prometheus` - 启用 Prometheus 支持。

> [!NOTE]
> 对于数据面，在 TCP 接口上启用 `server.interfaces.ssl` 会将其转为 TLS；UDP 传输不支持 ssl。

默认启用所有特性。

```bash
cargo build --release
```

编译完成后，可在 `"target/release"` 目录中找到二进制文件。

## 许可证

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
