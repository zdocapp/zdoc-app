# Send Letters Online：API 与 MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**官方网站：[SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

通过 [Send Letters Online](https://sendlettersonline.co.uk) 寄送实体信件的开发者文档与示例。

本仓库用于记录托管服务的相关文档，不包含私有应用程序、可自托管的服务端或官方 SDK。

## 选择集成方式

| 集成方式 | 端点 | 适用场景 |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | 直接 HTTP 集成 |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | 兼容的 AI 助手 |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | 兼容的智能体平台 |

这三种方式共用同一个已开通的客户账号、Account Credit 与订单历史。仅充值余额本身并不会自动开通 API 访问权限。

## 安全入门

1. 在 [Send Letters Online](https://sendlettersonline.co.uk) 创建账号。
2. 打开 [API 访问](https://sendlettersonline.co.uk/app/api-access)并申请开通访问权限，私密获取你的 API Key。
3. 通过 Shell 安全的环境变量/密钥管理方式将该密钥配置为 `SLO_API_KEY`。切勿将其放入代码仓库、截图、聊天记录或 Issue 中。
4. 先尝试只读的余额查询请求：

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

响应包含 `balanceCents`（整数便士）和 `currency: "GBP"`。

也可以使用 Node.js 20 或更高版本运行：

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

这些可执行示例仅读取数据，绝不会下单。

## 文档

- [REST 请求、上传与错误处理](docs/rest-api.md)
- [面向 Claude 与 Cursor 的 MCP 配置](docs/mcp.md)
- [通用智能体工具输入与确认机制](docs/agent-tools.md)
- [A2A 消息通信](docs/a2a.md)
- [安全与合规集成](SECURITY.md)

## 重要消费安全须知

- REST `POST /orders` 会立即创建并支付订单，没有报价确认握手步骤。
- MCP 与 A2A 提供 `preview_letter_price`。在未传入 `confirmed: true` 的情况下调用 `create_letter_order` 只会返回报价，不会创建任何订单。
- 经确认的智能体订单还要求 `expectedTotalPence` 与当前报价一致。你的客户端必须针对该具体信件、收件地址与总价取得人工批准。
- API 操作均为线上真实环境，切勿假定存在沙箱或测试模式凭证。
- 切勿自动重试结果不确定的下单请求。请先查询订单历史，避免重复寄信与重复扣费。

英国邮寄服务包括 Second Class、First Class、Signed For、Tracked 和 Special Delivery 选项，具体可用性取决于目的地与现行服务规则。邮政时效目标不构成无条件送达保证。

## 实用链接

- [开发者官网](https://sendlettersonline.co.uk/developers)
- [MCP 官网](https://sendlettersonline.co.uk/mcp)
- [价格](https://sendlettersonline.co.uk/pricing)
- [服务条款](https://sendlettersonline.co.uk/terms)
- [技术支持](mailto:hello@sendlettersonline.co.uk)

文档已于 2026 年 11 月 24 日对照实际实现完成核验。如需获取价格，请通过智能体请求实时报价，切勿硬编码金额。
