<div align="center">
<img src="docs/imgs/logo.png" width="200">

[![GitHub Release][release-img]][release]
[![Test][test-img]][test]
[![Go Report Card][go-report-img]][go-report]
[![License: Apache-2.0][license-img]][license]
[![GitHub Downloads][github-downloads-img]][release]
![Docker Pulls][docker-pulls]

[📖 文档][docs]
</div>

Trivy（[发音说明][pronunciation]）是一款功能全面、用途广泛的安全扫描器。Trivy 拥有用于排查安全问题的 *scanners*（扫描器），以及可供其定位这些问题的 *targets*（扫描目标）。

扫描目标 Targets（Trivy 可扫描哪些对象）:

- 容器镜像
- 文件系统
- Git 仓库（远程）
- 虚拟机镜像
- Kubernetes

扫描器 Scanners（Trivy 可在其中发现什么）:

- 正在使用的操作系统软件包与软件依赖（SBOM）
- 已知漏洞（CVE）
- IaC 问题与错误配置
- 敏感信息与凭据（Secrets）
- 软件许可证

Trivy 支持大多数主流的编程语言、操作系统与平台。完整清单请参见 [Scanning Coverage] 页面。

如需了解更多，可前往 [Trivy 主页][homepage] 查看功能亮点，或访问 [文档站点][docs] 查阅详细信息。

## 快速开始

### 获取 Trivy

Trivy 可通过大多数常用发行渠道获取，完整安装选项见 [Installation] 页面。以下是几种常见方式：

- `brew install trivy`
- `docker run aquasec/trivy`
- 从 <https://github.com/aquasecurity/trivy/releases/latest/> 下载二进制文件
- 更多方式参见 [Installation]

Trivy 已与许多主流平台和应用集成，完整集成清单见 [Ecosystem] 页面。以下是几种常见方式：

- [GitHub Actions](https://github.com/aquasecurity/trivy-action)
- [Kubernetes operator](https://github.com/aquasecurity/trivy-operator)
- [VS Code 插件](https://github.com/aquasecurity/trivy-vscode-extension)
- 更多参见 [Ecosystem]

### Canary 构建
每次向 main 分支推送代码时，都会生成 Canary 构建（[Docker Hub](https://hub.docker.com/r/aquasec/trivy/tags?page=1&name=canary)、[GitHub](https://github.com/aquasecurity/trivy/pkgs/container/trivy/75776514?tag=canary)、[ECR](https://gallery.ecr.aws/aquasecurity/trivy#canary) 镜像以及 [binaries](https://github.com/aquasecurity/trivy/actions/workflows/canary.yaml)）。

请注意：Canary 构建可能存在严重缺陷，因此不建议在生产环境中使用。

### 通用用法

```bash
trivy <target> [--scanners <scanner1,scanner2>] <subject>
```

示例：

```bash
trivy image python:3.4-alpine
```

<details>
<summary>结果</summary>

https://github.com/user-attachments/assets/af1c11e7-d9c5-48af-8e05-cb34dfd6352a

</details>

```bash
trivy fs --scanners vuln,secret,misconfig myproject/
```

<details>
<summary>结果</summary>

https://github.com/user-attachments/assets/6b3894b7-77c5-4ffc-ac94-ffe6648a30dc

</details>

```bash
trivy k8s --report summary cluster
```

<details>
<summary>结果</summary>

![k8s 汇总报告](docs/imgs/trivy-k8s.png)

</details>

## 常见问题（FAQ）

### "Trivy" 这个名字怎么发音？

`tri` 的发音与 **tri**gger 中的 tri 相同，`vy` 的发音与 en**vy** 中的 vy 相同。

## 想了解更多？看看 Aqua

如果你喜欢 Trivy，一定会喜欢 Aqua；它构建于 Trivy 之上，提供更强大的能力，构成完整的安全管理产品。  
你可以在[这里](https://trivy.dev/docs/latest/commercial/compare/)找到一份面向 Trivy 用户的高层级对比表。此外，欢迎访问 <https://aquasec.com> 网站了解我们产品与服务的更多信息。如需联系 Aqua 或申请演示，请使用此表单：<https://www.aquasec.com/demo>

## 社区

Trivy 是 [Aqua Security][aquasec] 的开源项目。  
可在[这里][oss]了解我们的开源工作与产品矩阵。  
如有任何问题，欢迎通过 [GitHub Discussion][discussions] 与我们联系。

请在所有交互中遵守我们的 [Code of Conduct][code-of-conduct]。

[test]: https://github.com/aquasecurity/trivy/actions/workflows/test.yaml
[test-img]: https://github.com/aquasecurity/trivy/actions/workflows/test.yaml/badge.svg
[go-report]: https://goreportcard.com/report/github.com/aquasecurity/trivy
[go-report-img]: https://goreportcard.com/badge/github.com/aquasecurity/trivy
[release]: https://github.com/aquasecurity/trivy/releases
[release-img]: https://img.shields.io/github/release/aquasecurity/trivy.svg?logo=github
[github-downloads-img]: https://img.shields.io/github/downloads/aquasecurity/trivy/total?logo=github
[docker-pulls]: https://img.shields.io/docker/pulls/aquasec/trivy?logo=docker&label=docker%20pulls%20%2F%20trivy
[license]: https://github.com/aquasecurity/trivy/blob/main/LICENSE
[license-img]: https://img.shields.io/badge/License-Apache%202.0-blue.svg
[homepage]: https://trivy.dev
[docs]: https://trivy.dev/docs/latest/
[pronunciation]: #how-to-pronounce-the-name-trivy
[code-of-conduct]: https://github.com/aquasecurity/community/blob/main/CODE_OF_CONDUCT.md

[Installation]:https://trivy.dev/docs/latest/getting-started/installation/
[Ecosystem]: https://trivy.dev/docs/latest/ecosystem/
[Scanning Coverage]: https://trivy.dev/docs/latest/coverage/

[alpine]: https://ariadne.space/2021/06/08/the-vulnerability-remediation-lifecycle-of-alpine-containers/
[rego]: https://www.openpolicyagent.org/docs/latest/#rego
[sigstore]: https://www.sigstore.dev/

[aquasec]: https://aquasec.com
[oss]: https://www.aquasec.com/products/open-source-projects/
[discussions]: https://github.com/aquasecurity/trivy/discussions
