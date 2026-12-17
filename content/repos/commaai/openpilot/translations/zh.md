<div align="center" style="text-align: center;">

<h1>openpilot</h1>

<p>
  <b>openpilot 是一个面向机器人技术的操作系统。</b>
  <br>
  目前，它可以为 325 款以上受支持的车型升级驾驶辅助系统。
</p>

<h3>
  <a href="https://docs.comma.ai">文档</a>
  <span> · </span>
  <a href="https://docs.comma.ai/contributing/roadmap/">路线图</a>
  <span> · </span>
  <a href="https://github.com/commaai/openpilot/blob/master/docs/CONTRIBUTING.md">参与贡献</a>
  <span> · </span>
  <a href="https://discord.comma.ai">社区</a>
  <span> · </span>
  <a href="https://comma.ai/shop">在 comma four 上体验</a>
</h3>

快速开始：`bash <(curl -fsSL openpilot.comma.ai)`

[![openpilot tests](https://github.com/commaai/openpilot/actions/workflows/tests.yaml/badge.svg)](https://github.com/commaai/openpilot/actions/workflows/tests.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![X Follow](https://img.shields.io/twitter/follow/comma_ai)](https://x.com/comma_ai)
[![Discord](https://img.shields.io/discord/469524606043160576)](https://discord.comma.ai)

</div>

<table>
  <tr>
    <td><a href="https://youtu.be/NmBfgOanCyk" title="Video By Greer Viau"><img src="https://github.com/commaai/openpilot/assets/8762862/2f7112ae-f748-4f39-b617-fabd689c3772"></a></td>
    <td><a href="https://youtu.be/VHKyqZ7t8Gw" title="Video By Logan LeGrand"><img src="https://github.com/commaai/openpilot/assets/8762862/92351544-2833-40d7-9e0b-7ef7ae37ec4c"></a></td>
    <td><a href="https://youtu.be/SUIZYzxtMQs" title="A drive to Taco Bell"><img src="https://github.com/commaai/openpilot/assets/8762862/05ceefc5-2628-439c-a9b2-89ce77dc6f63"></a></td>
  </tr>
</table>


## 在汽车中使用 openpilot

要在汽车中使用 openpilot，你需要准备四样东西：
1. **受支持的设备：** 一台 comma four，可在 [comma.ai/shop/comma-four](https://comma.ai/shop/comma-four) 购买。
2. **软件：** comma four 的设置流程允许用户输入自定义软件的 URL。使用 URL `openpilot.comma.ai` 即可安装正式发布版。
3. **受支持的车型：** 请确保你的车辆位于 [325 款以上受支持车型列表](docs/CARS.md) 中。
4. **车载线束：** 你还需要一条 [车载线束](https://comma.ai/shop/car-harness) 来将 comma four 连接到你的汽车。

我们提供了关于 [如何在车内安装线束和设备](https://comma.ai/setup) 的详细说明。请注意，openpilot 也可以在 [其他硬件](https://blog.comma.ai/self-driving-car-for-free/) 上运行，但并非即插即用。


### 分支

支持直接运行 `master` 和其他分支，但建议运行以下预构建分支之一：

| comma four 分支        | comma 3X 分支          | URL                                    | 说明                                                                   |
|------------------------|------------------------|----------------------------------------|------------------------------------------------------------------------|
| `release-mici`         | `release-tizi`         | openpilot.comma.ai                     | 这是 openpilot 的正式发布分支。                                         |
| `release-mici-staging` | `release-tizi-staging` | openpilot-test.comma.ai                | 这是正式发布的预发布（staging）分支，可用于略早获取新版本。             |
| `nightly`              | `nightly`              | openpilot-nightly.comma.ai             | 这是最前沿的开发分支，请勿期待其保持稳定。                               |
| `nightly-dev`          | `nightly-dev`          | installer.comma.ai/commaai/nightly-dev | 与 nightly 相同，但包含针对部分车型的实验性开发功能。                    |

对于 [chestnut](https://comma.ai/shop/chestnut)，请使用以下安装 URL：

| 分支                         | URL                                                        | 说明                                                                   |
|------------------------------|------------------------------------------------------------|------------------------------------------------------------------------|
| `nightly-chestnut`           | installer.comma.ai/commaai/nightly-chestnut                | 这是最前沿的开发分支，请勿期待其保持稳定。                               |
| `nightly-chestnut-dev`       | installer.comma.ai/commaai/nightly-chestnut-dev            | 与 nightly 相同，但包含针对部分车型的实验性开发功能。                    |

## 开始开发 openpilot

openpilot 由 [comma](https://comma.ai/) 以及像你一样的开发者共同开发。我们欢迎你在 [GitHub](https://github.com/commaai/openpilot) 上提交 Pull Request 和 Issue。

* 加入 [社区 Discord](https://discord.comma.ai)
* 查看 [贡献指南文档](docs/CONTRIBUTING.md)
* 查看 [openpilot 工具](tools/)
* 代码文档位于 [docs.comma.ai](https://docs.comma.ai)
* 关于运行 openpilot 的信息位于 [社区 Wiki](https://github.com/commaai/openpilot/wiki)

想通过参与 openpilot 开发获得报酬？[comma 正在招聘](https://comma.ai/jobs#open-positions)，并为外部贡献者提供大量 [悬赏任务](https://comma.ai/bounties)。

## 安全与测试

* openpilot 遵循 [ISO26262](https://en.wikipedia.org/wiki/ISO_26262) 指导规范，详情请参阅 [SAFETY.md](docs/SAFETY.md)。
* openpilot 拥有软件在环 [测试](.github/workflows/tests.yaml)，每次提交都会自动运行。
* 负责执行安全模型的代码使用 C 语言编写，详情请参阅 [opendbc](https://github.com/commaai/opendbc#code-rigor) 和 [panda](https://github.com/commaai/panda#code-rigor) 的代码严谨性说明。
* opendbc 为每一款受支持的车型都配备了软件在环 [安全测试](https://github.com/commaai/opendbc/tree/master/opendbc/safety/tests)。
* 在内部，我们拥有一套硬件在环 [测试套件](alfred.toml)，可在设备上构建并测试 openpilot。
* panda 还配备了额外的硬件在环 [测试](https://github.com/commaai/panda/tree/master/tests/hitl)。
* 我们在一个包含 10 台 comma 设备的测试机柜中运行最新的 openpilot，持续回放行驶路线。

<details>
<summary>MIT 许可证</summary>

openpilot 基于 MIT 许可证发布。软件中的部分组件按各自说明基于其他许可证发布。

本软件的任何用户均应赔偿 Comma.ai, Inc. 及其董事、高管、员工、代理人、股东、关联方、分包商和客户，并使其免受因用户使用本软件而引起、与之相关或由此导致的任何指控、索赔、诉讼、请求、损害赔偿、责任、义务、损失、和解、判决、成本和费用（包括但不限于律师费和诉讼费用）的损害。

**本软件为 Alpha 质量软件，仅供研究用途，并非正式产品。您有责任遵守当地法律法规。不提供任何明示或暗示的担保。**
</details>

<details>
<summary>用户数据与 comma 账户</summary>

默认情况下，openpilot 会将行驶数据上传至我们的服务器。你也可以通过 [comma connect](https://connect.comma.ai/) 访问自己的数据。我们使用你的数据来训练更好的模型，并为所有人持续改进 openpilot。

openpilot 是开源软件，用户可根据自身意愿禁用数据收集功能。

openpilot 会记录朝向道路的摄像头、CAN、GPS、IMU、磁力计、温度传感器、崩溃信息以及操作系统日志。朝向驾驶员的摄像头和麦克风仅在你在设置中明确选择开启时才会记录。

使用 openpilot 即表示你同意 [我们的隐私政策](https://comma.ai/privacy)。你理解使用本软件或其相关服务会生成特定类型的用户数据，comma 可自行决定记录和存储这些数据。接受本协议即表示你授予 comma 不可撤销的、永久的、全球范围的数据使用权。
</details>
