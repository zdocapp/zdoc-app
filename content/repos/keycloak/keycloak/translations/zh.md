![Keycloak](https://github.com/keycloak/keycloak-misc/blob/main/logo/logo.svg)

![GitHub Release](https://img.shields.io/github/v/release/keycloak/keycloak?label=latest%20release)
[![OpenSSF Best Practices](https://bestpractices.coreinfrastructure.org/projects/6818/badge)](https://bestpractices.coreinfrastructure.org/projects/6818)
[![CLOMonitor](https://img.shields.io/endpoint?url=https://clomonitor.io/api/projects/cncf/keycloak/badge)](https://clomonitor.io/projects/cncf/keycloak)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/keycloak/keycloak/badge)](https://securityscorecards.dev/viewer/?uri=github.com/keycloak/keycloak)
[![Artifact Hub](https://img.shields.io/endpoint?url=https://artifacthub.io/badge/repository/keycloak-operator)](https://artifacthub.io/packages/olm/community-operators/keycloak-operator)
![GitHub Repo stars](https://img.shields.io/github/stars/keycloak/keycloak?style=flat)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/keycloak/keycloak)
[![Translation status](https://hosted.weblate.org/widget/keycloak/svg-badge.svg)](docs/translation.md)

# 开源身份与访问管理

以最小的成本为应用程序添加身份验证并保护服务安全。无需自行处理用户存储或用户认证逻辑。

Keycloak 提供用户联邦、强身份验证、用户管理、细粒度授权等功能。


## 帮助与文档

* [文档](https://www.keycloak.org/documentation.html)
* [用户邮件列表](https://groups.google.com/d/forum/keycloak-user) - 用于获取帮助和讨论 Keycloak 常见问题的邮件列表
* 在 [https://slack.cncf.io/](https://slack.cncf.io/) 创建账号后，即可加入 Slack 上的 [#keycloak](https://cloud-native.slack.com/archives/C056HC17KK9) 频道讨论常规问题，或加入 [#keycloak-dev](https://cloud-native.slack.com/archives/C056XU905S6) 频道参与设计与开发讨论。


## 报告安全漏洞

如果你发现了安全漏洞，请查看[正确报告安全漏洞的说明](https://github.com/keycloak/keycloak/security/policy)。


## 报告问题

如果你认为自己在 Keycloak 中发现了缺陷，请提交[一个 issue](https://github.com/keycloak/keycloak/issues)。请记得提供清晰的摘要、详细描述以及复现该问题的步骤。


## 快速开始

要运行 Keycloak，请从我们的[官网](https://www.keycloak.org/downloads.html)下载发行包。解压后运行：

    bin/kc.[sh|bat] start-dev

或者，你也可以通过运行以下命令使用 Docker 镜像：

    docker run quay.io/keycloak/keycloak start-dev

更多详情请参阅 [Keycloak 文档](https://www.keycloak.org/documentation.html)。


## 从源码构建

如需从源码构建，请参阅[构建与使用代码库](docs/building.md)指南。


### 测试

如需运行测试，请参阅[运行测试](docs/tests.md)指南。


### 编写测试

如需编写测试，请参阅[编写测试](docs/tests-development.md)指南。


## 参与贡献

在为 Keycloak 做出贡献之前，请先阅读我们的[贡献指南](CONTRIBUTING.md)。参与 Keycloak 项目须遵守 [CNCF 行为准则](https://github.com/cncf/foundation/blob/main/code-of-conduct.md)。

参加[社区会议](https://www.keycloak.org/community)是参与其中并共同塑造 Keycloak 未来的好方法。

## 行为准则

我们致力于为所有 Keycloak 贡献者和用户提供一个安全、友善且富有建设性的环境。为了维护这一空间，我们积极执行[行为准则](https://github.com/keycloak/.github/blob/main/CODE_OF_CONDUCT.md)。如果你想报告违规事件或对审核决定提出申诉，请发送邮件至 `keycloak-coc@googlegroups.com`。

## 其他 Keycloak 项目

* [Keycloak](https://github.com/keycloak/keycloak) - Keycloak 服务器与 Java 适配器
* [Keycloak Client](https://github.com/keycloak/keycloak-client) - Keycloak 客户端库
* [Keycloak QuickStarts](https://github.com/keycloak/keycloak-quickstarts) - 用于快速上手 Keycloak 的示例项目
* [Keycloak Node.js Connect](https://github.com/keycloak/keycloak-nodejs-connect) - Keycloak 的 Node.js 适配器


## 许可证

* [Apache License, Version 2.0](https://www.apache.org/licenses/LICENSE-2.0)
