<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>面向 Android 和 iOS 的 Computer Use：为 AI Agent 配一部手机。</h3>

<p>
  一个面向本地手机与云手机的开源移动端 Agent 框架。<br>
  让 AI Agent 根据自然语言目标操作任意应用：自动化测试、账号注册和数据采集。<br>
  在对话中通过 MCP Server 控制 Android 和 iOS 手机，或用 Python 脚本控制每一次点击。
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/usematix?style=social)](https://x.com/usematix)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[Français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

[动态](#news) · [MCP](#mcp-server-for-android-and-ios) · [连接手机](#connect-a-phone) · [核心功能](#features) · [示例](#examples) · [扩展 Mobilerun](#extend-mobilerun) · [文档](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="AI 手机 Agent 在手机屏幕上执行自然语言指令" width="320">

</div>

## 动态

- **2026 年 12 月 30 日** · [Agents 0.2.4](https://github.com/droidrun/mobilerun-agents/releases/tag/v0.2.4) 调用工具更加可靠。[Agents 0.2.3](https://github.com/droidrun/mobilerun-agents/releases/tag/v0.2.3) 支持在 Agent 等待期间由你手动完成 CAPTCHA，随后继续同一次运行。
- **2026 年 12 12 月 29 日** · [Framework 2.0](https://github.com/droidrun/mobilerun/releases/tag/v2.0.0) 支持从 Python 或终端运行任意已安装的 Operator。
- **2026 年 12 月 11 日** · [Framework 1.0](https://github.com/droidrun/mobilerun/releases/tag/v1.0.0) 引入了面向本地手机与云手机的统一类型化设备 API。
- **2026 年 11 月 3 日** · [Mobile Harness](https://github.com/droidrun/mobile-harness) 是我们为编码 Agent 提供的技能集，在 [AndroidWorld 上取得 100% 得分，在 iOSWorld 上平均得分 98.34%](https://mobilerun.ai/benchmark/)。

[历史版本](https://github.com/droidrun/mobilerun/releases)

## 手机操作 Agent 能做什么？

Mobilerun 是一个开源框架，用于在本地或云端控制真实的 Android 手机和 iPhone，从一开始就专为 AI Agent 设计。只需用自然语言为手机操作 Agent 设定目标：它会自动打开应用、读取屏幕内容，并决定下一步点击哪里或输入什么。它可以[测试购物车流程](#mobile-qa-with-a-cloud-agent)，也可以[从没有 API 的应用中采集数据](#mobile-scraping-check-prices-by-country)。同一套设备 API 同样支持在不使用 LLM 的情况下工作：直接通过脚本执行点击和输入，或将一次成功运行保存为[宏（Macro）](#macros)并反复回放。

你可以从[一部手机](#connect-a-phone)起步，也可以在整组设备集群上运行相同的工作流。每台云手机都可以拥有独立的身份信息：

- [手机号](#phone-numbers)和[邮箱](#mailboxes)让 Agent 能够接收验证码并[完成注册](#sign-up-with-a-fresh-phone-number)。
- [已保存凭据](#credential-vault)让托管 Agent 无需在提示词中暴露密码即可重新登录。
- [代理](#proxies)为手机分配指定地区的 IP 地址，方便 Agent 对比同一应用在不同国家/地区的定价。

## 安装

```bash
pip install mobilerun
```

需要 Python 3.11–3.13。在 uv 项目中可执行：`uv add mobilerun`。

可将 [`mobilerun agent run`](#agent-tasks) 与任意已安装的 Operator 配合使用。默认 Operator 由 `mobilerun-agents` 插件提供。

## 面向 Android 和 iOS 的 MCP Server

通过托管的 MCP Server 让 Claude 接入手机。以下命令会自动配置 Claude Code 并输出登录步骤：

```bash
mobilerun mcp install --agent claude-code
```

接着只需对 Agent 说：*“打开手机上的设置并开启深色模式。”*

| 客户端 | 配置方式 |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | 要让 Codex 控制 Android 手机或 iPhone，请先运行 `mobilerun mcp install --agent codex`，再执行 `codex mcp login mobilerun`。ChatGPT 插件同样适用于 Codex。 |
| Cursor | `mobilerun mcp install --agent cursor`，或在 Cursor Directory 中安装 [Mobilerun 插件](https://cursor.directory/plugins/mobilerun) |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | 通过 Mobilerun 插件[让 ChatGPT 接入手机](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db)。 |

添加 `--project` 参数可仅针对单个项目安装。该服务器在 [Mobilerun Cloud](https://cloud.mobilerun.ai) 上运行手机；手机与 AI 用量优先消耗套餐内额度，随后按预付额度及允许的超额付费计费。详见 [MCP 配置指南](mobilerun/mcp/README.md)。

### 移动端操作 Agent Skills

在 Claude Code、Codex、OpenCode 或 Cursor 中安装 Mobilerun 的 Agent Skills：

```bash
mobilerun skills install --all --agent claude-code
```

如需直接在编辑器中操控移动设备，请参阅 [mobile harness](https://github.com/droidrun/mobile-harness)。更多内容见 [skills](mobilerun/skills/README.md)。

## 连接手机

进行本地 Android 自动化时，请连接真机或启动 Android 模拟器。进行 iPhone 自动化时，请通过 USB 连接 iPhone 或使用云设备。后文示例均基于云手机。

### 本地手机

启动一个 Android 模拟器。首次运行时，`mobilerun device setup emulator-5554` 会安装 Portal，以便 Agent 读取屏幕标签。当“Settings”图标可见时：

```python
from mobilerun_core import BlockingDevice, LocalDevices

phone = BlockingDevice.get(LocalDevices(), "emulator-5554")
phone.tap_text("Settings")
phone.close()
```

### 连接你自己的手机

**通过 USB 连接 Android。** 开启 USB 调试，连接手机并允许调试授权弹窗。运行 `mobilerun device list` 获取设备序列号。将 `SERIAL` 替换为该序列号；如需读取屏幕标签，运行一次 `mobilerun device setup SERIAL`。

```python
phone = BlockingDevice.get(LocalDevices(), "SERIAL")
```

**通过 Wi-Fi（ADB）连接 Android。** 在手机上开启无线调试。首次配对时，选择**使用配对码配对设备**并在 ADB 提示时输入配对码。然后使用无线调试主界面显示的地址进行连接（该端口与配对端口不同）。

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**通过 Portal HTTP 连接 Android。** 在 Android Portal 应用中启用 HTTP 服务器。在受信任的网络中，使用手机地址以及 Portal 主界面显示的必填 Token：

```python
phone = BlockingDevice.get(
    LocalDevices(), "http://PHONE_IP:8080", platform="android", token=portal_token
)
```

**通过 iOS Portal 连接 iPhone。** 通过 USB 连接 iPhone，并使用 `mobilerun-ios --local UDID` 启动 [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)，然后连接下方本地端点。对于运行 Portal 的 iOS Simulator，请改用端口 `6643`。

```python
phone = BlockingDevice.get(LocalDevices(), "http://localhost:8080", platform="ios")
```

### 面向 AI Agent 的云手机

先从一台面向 AI Agent 的云手机起步，后续按需扩容，无需自行维护机房设备群。

**1. 登录账号**

```bash
mobilerun account login
```

扫描二维码，或打开链接并输入验证码。第 2 步会购买住宅代理和云手机，因此请授予完整访问权限或包含购买操作的权限。可运行 `mobilerun account status` 检查已保存的登录状态。

**2. 创建手机**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

你可以复用已有的 Connect 代理 ID，而不必每次新建；运行 `mobilerun proxy list` 可查看可用代理。创建云手机需要传入 Connect 代理 ID，不支持自定义代理 URL。

重复运行 `create` 即可按需添加更多手机，快速组建设备集群。

手机使用时长与住宅代理流量优先扣除套餐内配额，随后扣除预付余额及允许的超额付费。

**3. 连接到云手机**

配置 [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys)，然后按 ID 连接。Python 读取的是该密钥，而非第 1 步保存的登录状态。可用操作取决于设备类型与后端：

```python
from mobilerun_core import BlockingDevice, Devices

phone = BlockingDevice.get(Devices(), "DEVICE_ID")
phone.tap_text("Settings")
phone.close()
```

如需驱动多部手机，逐个连接对应的 ID 即可：

```python
for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
    phone = BlockingDevice.get(Devices(), device_id)
    phone.tap_text("Settings")
    phone.close()
```

CLI 同样接收该设备 ID：`mobilerun device input tap 100 200 DEVICE_ID`。

**4. 停止或删除云手机**

| 目标 | 命令 |
| --- | --- |
| 停止云端 Android 并保留数据 | `mobilerun device cloud stop DEVICE_ID` |
| 删除手机及其全部数据 | `mobilerun device cloud terminate DEVICE_ID` |

更多详情见[云设备指南](https://docs.mobilerun.ai/cloud-devices)。终止云手机后，仅当代理是专门为本示例创建且不再使用时，才执行释放：`mobilerun proxy release PROXY_ID`。切勿释放复用的代理。

## 核心功能

除非另有说明，以下示例均基于已连接的云手机，其中 `DEVICE` 为其云手机 ID。具体能力因设备和后端而异；仅限 Android 的示例已在下方标明。

| 功能 | 说明 |
| --- | --- |
| [设备控制](#control) | 点击、输入、滑动、启动应用、截屏、读取屏幕内容。 |
| [操作录制](#recordings) | 保存运行过程中的每一步操作及前后截图。 |
| [宏（Macros）](#macros) | 无需 LLM 即可回放已录制的操作流程。 |
| [凭据管理](#credentials) | 按名称输入已保存的密码，密码值不会出现在脚本中。 |
| [敏感信息遮罩](#masking) | 在屏幕视图和录制内容中隐藏已保存的敏感凭据。 |
| [Agent 任务](#agent-tasks) | 由本地或托管 Agent 根据自然语言目标自动完成任务。 |
| [手机号](#phone-numbers)与[邮箱](#mailboxes) | 自动接收验证码。 |
| [代理](#proxies) | 为云手机分配指定国家/地区的 IP 地址。 |
| [Webhooks](#webhooks) | 将任务结果推送到你的后端服务。 |
| [工作区（Workspace）](#workspace) | 预存应用和文件，供云手机随时调用。 |
| [凭据保险库](#credential-vault) | 让托管 Agent 在不接触明文密码的情况下完成登录。 |

### 设备控制

本示例使用已启用 Portal 的 Android 模拟器。如有需要，请将 `emulator-5554` 替换为你的手机序列号。

```python
from mobilerun_core import BlockingDevice, LocalDevices

phone = BlockingDevice.get(LocalDevices(), "emulator-5554")
phone.start_app("com.android.settings")
if phone.wait_for_text("Network"):
    phone.tap_text("Network")
    phone.scroll("down")
    phone.key("back")
image = phone.screenshot()
phone.close()
```

CLI 同样支持直接执行设备操作。

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` 通过可见文本标签定位元素，因此脚本能够跨不同屏幕尺寸稳定运行。完整列表见 [SDK 参考文档](https://docs.mobilerun.ai/framework/sdk/reference)和 [CLI 指南](mobilerun/cli/README.md)。

> [!NOTE]
> 操作录制、宏、凭据管理和敏感信息遮罩均使用异步 API。以下示例采用顶层 `await`：请在 Notebook 中或使用 `python -m asyncio` 运行。对于使用 `phone` 的代码片段，请使用 `async with` 保持异步连接打开，如下文托管资源部分所示。

### 从 1.0 升级

此版本需要 Core 3，升级前请检查你的插件及依赖版本锁定。请参阅 [2.0 迁移对照表](CHANGELOG.md#upgrading-to-20)和[升级说明](mobilerun/core/PHONES.md#upgrading-from-10)。

### 操作录制

录制一次设备操作即可生成可复用的[宏](#macros)。录制器会自动捕获通过已连接 `phone` 句柄执行的所有操作：

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` 会同时记录每一步操作及其前后的屏幕截图；`ActionRecording` 仅记录操作本身。详见 [runs](mobilerun/core/runs/README.md)。

### 宏（Macros）

将一次录制转换为宏：

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

将手机切回起始界面后即可回放——无需 LLM，零 Token 消耗：

```bash
mobilerun macro replay open-settings DEVICE
```

回放或分享前请务必检查录制的操作内容。详见 [macros](mobilerun/macro/README.md)。

### 凭据管理

Core 要求前台应用已知且当前聚焦于可编辑输入框。对于限定包名的本地凭据，前台应用必须与其包名匹配。若任一检查失败，Core 将拒绝输入。

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

请妥善保管本地 YAML 或 JSON 文件的访问权限（在 POSIX 系统上建议 `chmod 600`）。托管 Agent 请参阅[凭据保险库](#credential-vault)。

### 敏感信息遮罩

通过 `resources=` 传入所选的 Core 凭据。遮罩需要凭据值位于内存中，因此遮罩采集会拒绝基于文件和云端的凭据。

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

遮罩功能默认关闭且存在[使用限制](mobilerun/core/credentials/README.md#limits)；`phone.screenshot()` 始终返回原始未遮罩的屏幕截图。

本地 Agent 插件不需要 Mobilerun Cloud 账号，但托管任务与云资源需要。套餐内配额会优先消耗；付费租用需要完成支付，实际使用可能产生允许的超额费用。下方使用 `phone` 的 Python 代码片段均假设已建立异步手机连接，请在异步上下文中运行以确保即使出错也能正确关闭句柄：

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### Agent 任务

#### 本地 Agent

框架提供 `mobilerun agent run`（原 `mobilerun run`）。无需连接手机即可列出已安装的 Operator 并查看默认选项。

```sh
mobilerun plugins list
mobilerun agent run --help
```

默认 Operator 名为 `agent`。安装 `mobilerun-agents` 插件并[选择模型](https://github.com/droidrun/mobilerun-agents#cli-setup)后，即可运行目标。此过程可能会消耗 LLM Token。

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

如需运行其他 Operator，请在其选项之前添加 `--operator NAME`。[示例 echo 插件](mobilerun/addons/README.md#add-options-to-an-installed-operator)无需 `mobilerun-agents` 即可运行。

每个 Operator 各自负责其遮罩策略，发送敏感数据前请先查看所选 Operator 的帮助说明。使用 `--no-record` 可禁用录制。命令会输出最终回答或失败原因，并在可用时附带步数与录制路径。按 Ctrl-C 可停止运行。

以下 Python 示例使用已配置的 `mobilerun-agents` 插件。

```python
from mobilerun_agents import MobilerunAgent
from mobilerun_core import LocalDevices


async def lookup_order(email: str) -> str:
    """Find the newest order for an email address."""
    return "A-17"


phone = await LocalDevices().get("emulator-5554")
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type])

task = await agent.run(device=phone, task="Open the newest order")
result = await task.wait()
print(result.message)

await phone.aclose()
```

需要列出或查询多次运行记录时可使用 [`Tasks`](mobilerun/core/operator/README.md#start-a-local-task)。

传入的所有项都会叠加到手机的标准操作之上。指定单个手机操作（如 `phone.tap`）可将手机能力限制在这些操作内；将整个手机对象加入列表则会开放全部手机操作。自定义函数可直接传入，无需添加装饰器。如果已打开邮箱，也可以加入同一个列表：

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

如需限制步数或停止运行，请参阅 [Agent 控制](mobilerun/core/operator/README.md#limit-and-stop-a-local-agent)。

如需离线运行任务、连接 Android 手机或接入自定义 Agent 循环，请参阅[本地 Tasks 指南](tests/demos/LOCAL_TASKS.md)。离线示例无需模型、账号或设备。

#### 托管 Agent

只需描述期望结果，即可让 AI Agent 操控 Android 手机或 iPhone。托管 Agent 会自动逐步浏览界面并完成操作：

```bash
mobilerun task run "Open Settings and turn on dark mode" --device DEVICE_ID
mobilerun task list --status running --json
mobilerun task trajectory TASK_ID
```

```python
from mobilerun.core.operator.cloud import CloudAgentOperator

agent = CloudAgentOperator()
result = await agent.do(phone, "Open Settings and turn on dark mode")
print(result.success, result.answer)

await agent.expect(phone, "Dark mode is on")
```

`task trajectory` 会展示 Agent 执行的每一步轨迹；当条件未满足时，`expect` 会抛出异常。详见 [operators](mobilerun/core/operator/README.md)。

使用 `--model` 指定[任务模型](https://docs.mobilerun.ai/tasks#model-selection)，例如 `--model mobilerun/mobile-agent-fast`。如果任务需要理解屏幕上的图像内容，请加上 `--vision`。如需定时重复执行某项任务，可将其作为步骤添加到 [Cloud routine](https://docs.mobilerun.ai/routines) 中。Agent 步骤每次运行都会调用模型，而[宏回放](#macros)则无需模型即可重复执行已录制的设备操作。

### 手机号

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun_core import PhoneNumbers
from mobilerun.core.phone_number import wait_for_code

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    code = await wait_for_code(number)
# The number stays; release it with `mobilerun number release NUMBER_ID`.
```

使用 `mobilerun number create` 申请新号码，可能会产生费用。

有关套餐计划与结算方式，详见 [numbers](mobilerun/core/phone_number/README.md#provision-a-number)。

### 邮箱

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

对于本地 Operator，可选择整个邮箱对象或仅选择其验证码查询方法。请在集合保持打开状态期间使用该 Operator。

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

使用 `mobilerun mailbox create` 申请新邮箱，可能会产生费用。

有关套餐计划与结算方式，详见 [mailboxes](mobilerun/core/extensions/README.md#mailboxes)。

### 代理

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

先通过 CLI 创建代理，再在 Python 中使用其 Connect ID：

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

有关住宅代理、移动网络代理和自定义代理，详见 [proxies](mobilerun/core/proxy/README.md#choose-a-proxy)。

### Webhooks

注册一个 HTTPS 端点，然后发送带签名的测试推送：

```bash
mobilerun webhook register https://receiver.example/results
mobilerun webhook ping ENDPOINT_ID
```

```python
from mobilerun.core.webhooks import DEFAULT_WEBHOOK_EVENT, CloudWebhooks

hooks = CloudWebhooks()
registration = await hooks.register(
    "https://receiver.example/results", event_types=[DEFAULT_WEBHOOK_EVENT]
)
delivered, http_status = await hooks.ping(registration.endpoint.id)
```

请妥善保存一次性签名密钥（`registration.secret`）。详见 [webhooks](mobilerun/core/webhooks/README.md)。

### 工作区（Workspace）

只需上传一次应用或文件，即可在多台云手机间复用。下方的 APK 和 `/sdcard` 目标路径仅适用于 Android：

```bash
mobilerun workspace apps upload app.apk
mobilerun workspace files upload photo.jpg
```

```python
from mobilerun import Workspace

workspace = Workspace()
file = await workspace.upload_file("photo.jpg")
await workspace.push_file(file, phone, "/sdcard/Download/photo.jpg")
```

详见 [workspace](mobilerun/core/WORKSPACE.md)。

### 凭据保险库

将登录信息保存到云端保险库。托管 Agent 只会收到凭据引用，永远不会接触到明文值：

```bash
mobilerun credentials save com.example.shop login
```

托管任务可能会产生费用。云手机、凭据和任务请使用同一账号。以下示例通过所有者 UUID 选择一条登录凭据。

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

有关本地文件和环境变量凭据，详见 [credentials](mobilerun/core/credentials/README.md#credential-sources)。

## 示例

### 使用云端 Agent 进行移动端 QA 测试

在真机上进行移动应用测试时，只需给 AI Agent 提供用户路径和预期结果。下面这个端到端测试示例使用 Android AI Agent 完成登录、将一件 T 恤加入购物车，并校验购物车中包含 1 件商品。

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # only if this upload created it
```

安装应用前 CLI 会请求确认。无人值守安装请添加 `--yes`。

请参阅 [Python 版本](mobilerun/core/EXAMPLES.md#mobile-qa-with-a-cloud-agent)，其中还会校验购物车内容。

任务与存储优先使用套餐内配额，超出后可使用预付 AI 额度及允许的超额付费；不再需要时请移除已上传的应用。

### 移动端数据采集：按国家查看商品价格

移动端数据采集可以从没有 API 的应用中提取数据。下面这个示例中，AI 手机 Agent 会从德国站点读取商品价格，并将商品名称、价格和币种作为独立字段结构化返回。

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

请参阅 [Python 版本](mobilerun/core/EXAMPLES.md#mobile-scraping-check-prices-by-country)，其中会以类型化字段返回价格。

手机时长、住宅代理流量和 AI 用量均优先扣除套餐内配额，随后按预付余额和允许的超额付费计费。

### 使用新手机号完成注册

接收短信验证码并让 Agent 自动填写。

```bash
mobilerun number create --country US
```

在运行注册任务**之前**，先在第二个终端启动验证码监听：

```bash
mobilerun number code NUMBER_ID
```

回到第一个终端执行注册，再输入第二个终端打印出的验证码：

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

请参阅 [Python 版本](mobilerun/core/EXAMPLES.md#sign-up-with-a-fresh-phone-number)，其中会等待验证码到达。

手机号优先消耗套餐配额，超出则需付费结算；任务优先消耗套餐内 AI 额度，随后使用预付额度及允许的超额付费。

### Agent 仅凭提示词就能完成哪些任务

点击视频观看完整演示。

**预订住宿**

[![移动端操作 Agent 在手机上搜索住宿](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**发现热门趋势内容**

[![Mobilerun 查找热门趋势内容](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**从 Google Maps 获取商机线索**

[![Mobilerun 在云设备上使用 Google Maps 获取商机线索](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Function 是一个具有单个类型化入口点的小型 Python 脚本，由 Mobilerun 平台代为运行（例如作为定时例程）。安装可选的 [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) 包及其设备绑定即可运行。

```bash
pip install 'mobilerun[functions]'
```

完整脚本示例见 [Functions](mobilerun/addons/README.md#functions)。

## 扩展 Mobilerun

Mobilerun 由模块化小组件构成，你可以按需替换或扩展。

### 添加工具

扩展本质上是一个类。每个带有 `@tool` 装饰器的方法都会成为可供 Operator 调用、并可由宏回放的工具：

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

详见 [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension)。

### 编写自定义 Operator

Operator 决定任务如何在手机上执行。实现 `_execute` 方法后，调用方即可通过 `await TapOperator().do(phone, "tap")` 执行：

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
```

详见 [operators](mobilerun/core/operator/README.md#build-your-own-operator)。

### 发布 CLI 命令

在插件的 `pyproject.toml` 中将 [Click](https://click.palletsprojects.com) 命令注册为入口点，它就会作为 `mobilerun` 命令出现。详见 [plugins](mobilerun/addons/README.md#write-a-plugin)。

## 配置项

所有配置项均通过环境变量控制，可在 Shell 或 CI 中设置：

| 变量 | 作用 | 默认值 |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | 用于 Python 和 CI 的云端 API 密钥。 | CLI 已保存的登录凭据 |
| `MOBILERUN_LOG_LEVEL` | `debug` 会为 Agent 运行输出调试信息。 | 未设置 |
| `MOBILERUN_USER_CONFIG_DIR` | 存放配置、凭据、录制文件与宏的目录。 | 用户配置目录 |
| `MOBILERUN_CONFIG` | 指向另一个 `config.yaml` 的路径。 | 配置目录中的 `config.yaml` |
| `MOBILERUN_RUNS_DIR` | 录制文件的保存目录。 | 配置目录中的 `runs` |
| `MOBILERUN_MACRO_DIRECTORY` | 宏文件的保存目录。 | 配置目录中的 `macros` |
| `MOBILERUN_MACRO_DELAY` | 回放宏操作之间的间隔秒数。 | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | 本地凭据文件路径。 | 配置目录中的 `credentials.yaml` |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | 云端任务的最长等待时间（秒）。 | `1800` |

如需省略 `DEVICE` 参数，可设置默认设备：

```bash
mobilerun device set-default DEVICE
```

设备命令成功执行后，CLI 每个安装实例每个 UTC 日最多上报一次平台与后端信息。设置 `DO_NOT_TRACK=1` 可退出上报。详见[配置](mobilerun/config/README.md)、[宏配置](mobilerun/macro/README.md)和[遥测](mobilerun/telemetry/README.md)。

## 常见问题

- **必须要有实体手机吗？** 不需要。你可以从[本地 Android 模拟器](#local-phone)或[面向 AI Agent 的云手机](#cloud-phone-for-ai-agents)开始。
- **Android 和 iOS 的 Computer Use 工作方式相同吗？** 两个平台共用同一套设备接口，但支持的操作有所差异。如需控制真实 iPhone，请[连接现有设备](#connect-your-own-phone)或选用专属云端硬件。
- **如何让对话助手作为 Android 和 iOS 的 Computer Use Agent？** [通过 MCP 连接](#mcp-server-for-android-and-ios)，即可让 LLM 通过提示词直接控制 Android 手机或 iPhone。
- **Agent 在哪里运行？** [Agent 插件](#agent-tasks)运行在本地；托管任务运行在 Mobilerun Cloud 上，需要云端账号。
- **这是免费的吗？** 框架本身采用 [MIT 许可证](#license)开源。本地设备脚本无需模型或云端密钥。云手机与托管任务优先消耗套餐内额度，随后使用预付额度及允许的超额付费。

## 文档

| 指南 | 参考 |
| --- | --- |
| [框架快速入门](https://docs.mobilerun.ai/framework/quickstart) | [SDK 参考](https://docs.mobilerun.ai/framework/sdk/reference) |
| [云端快速入门](https://docs.mobilerun.ai/quickstart) | [CLI 指南](mobilerun/cli/README.md) |
| [设备配置](https://docs.mobilerun.ai/framework/guides/device-setup) | [包结构总览](mobilerun/README.md) · [更新日志](CHANGELOG.md) |

## 反馈与社区

非常欢迎你的反馈：哪些手机工作流运行顺畅，哪些地方遇到了阻碍。你可以在 [GitHub Issues](https://github.com/droidrun/mobilerun/issues) 提交 Bug 或功能建议，或加入 [Discord](https://discord.gg/ZZbKEZZkwK)、[Telegram](https://t.me/+_r43WkbbyiA1OGUy) 或 [X](https://x.com/usematix) 参与讨论。

## 贡献

有关开发环境搭建、测试及安全检查（`bandit -r mobilerun`、`safety scan`），请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

Mobilerun 基于 [MIT License](LICENSE) 开源。
