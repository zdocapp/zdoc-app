# Pydantic Validation

[![CI](https://img.shields.io/github/actions/workflow/status/pydantic/pydantic/ci.yml?branch=main&logo=github&label=CI)](https://github.com/pydantic/pydantic/actions?query=event%3Apush+branch%3Amain+workflow%3ACI)
[![覆盖率](https://coverage-badge.samuelcolvin.workers.dev/pydantic/pydantic.svg)](https://coverage-badge.samuelcolvin.workers.dev/redirect/pydantic/pydantic)
[![pypi](https://img.shields.io/pypi/v/pydantic.svg)](https://pypi.python.org/pypi/pydantic)
[![CondaForge](https://img.shields.io/conda/v/conda-forge/pydantic.svg)](https://anaconda.org/conda-forge/pydantic)
[![下载量](https://static.pepy.tech/badge/pydantic/month)](https://pepy.tech/project/pydantic)
[![版本](https://img.shields.io/pypi/pyversions/pydantic.svg)](https://github.com/pydantic/pydantic)
[![许可证](https://img.shields.io/github/license/pydantic/pydantic.svg)](https://github.com/pydantic/pydantic/blob/main/LICENSE)
[![Pydantic v2](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/pydantic/pydantic/main/docs/badge/v2.json)](https://pydantic.dev/docs/validation/latest/get-started/contributing/#badges)
[![llms.txt](https://img.shields.io/badge/llms.txt-green)](https://pydantic.dev/docs/validation/latest/llms.txt)

使用 Python 类型提示进行数据验证。

快速且可扩展，Pydantic 能与你的代码检查工具、IDE 以及你的思维无缝协作。使用纯正、规范的 Python 1+ 定义数据结构，然后交给 Pydantic 进行验证。

## Pydantic Logfire :fire:

Logfire 是面向 AI 应用与智能体的可观测性与评估平台。通过集成的 AI 网关，你可以调试和追踪智能体执行过程、评估 AI 输出并管理模型交互。探索 [Logfire 的 AI 可观测性与评估平台](https://pydantic.dev/logfire)。

## Pydantic V1.10 与 V2 对比

Pydantic V2 是一次彻底的重写，与 Pydantic V1 相比，它提供了许多新特性、性能提升以及一些破坏性变更。

如果你正在使用 Pydantic V1，可能需要查看 [pydantic V1.10 文档](https://pydantic.dev/docs/validation/1.10/overview/) 或 [`1.10.X-fixes` git 分支](https://github.com/pydantic/pydantic/tree/1.10.X-fixes)。Pydantic V2 还内置了最新版本的 Pydantic V1，以便你逐步升级代码库和项目：`from pydantic import v1 as pydantic_v1`。

## 帮助

请参阅 [文档](https://pydantic.dev/docs/validation/latest/get-started/) 了解更多详情。

## 安装

使用 `pip install -U pydantic` 或 `conda install pydantic -c conda-forge` 进行安装。关于让 Pydantic 运行更快的更多安装选项，请参阅文档中的 [安装](https://pydantic.dev/docs/validation/latest/get-started/install/) 章节。

## 简单示例

```python
from datetime import datetime
from pydantic import BaseModel

class User(BaseModel):
    id: int
    name: str = 'John Doe'
    signup_ts: datetime | None = None
    friends: list[int] = []

external_data = {'id': '123', 'signup_ts': '2017-06-01 12:22', 'friends': [1, '2', b'3']}
user = User(**external_data)
print(user)
#> User id=123 name='John Doe' signup_ts=datetime.datetime(2017, 6, 1, 12, 22) friends=[1, 2, 3]
print(user.id)
#> 123
```

## 参与贡献

关于如何搭建开发环境以及如何为 Pydantic 做出贡献的指南，请参阅 [为 Pydantic 做出贡献](https://pydantic.dev/docs/validation/latest/get-started/contributing/)。

## 报告安全漏洞

请参阅我们的 [安全策略](https://github.com/pydantic/pydantic/security/policy)。
