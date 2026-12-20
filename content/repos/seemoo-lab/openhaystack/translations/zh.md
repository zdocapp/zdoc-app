# <img src="Resources/Icon/OpenHaystackIcon.png" alt="OpenHaystack 应用图标" height=42 width=42 valign=bottom /> OpenHaystack

OpenHaystack 是一个借助 Apple 庞大的「查找（Find My）」网络来追踪个人蓝牙设备的框架。你可以使用它打造自己的追踪*标签*，挂在钥匙扣、背包等实体物品上，也可以将其集成到笔记本电脑等其他支持蓝牙的设备中。

<img src="Resources/OpenHaystack-Screenshot.png" alt="应用截图" width="701" />

## 目录

- [什么是 _OpenHaystack_？](#what-is-openhaystack)
  - [项目历史](#history)
  - [免责声明](#disclaimer)
- [如何使用 _OpenHaystack_？](#how-to-use-openhaystack)
  - [系统要求](#system-requirements)
  - [安装](#installation)
  - [使用方法](#usage)
- [Apple 的「查找」网络是如何工作的？](#how-does-apples-find-my-network-work)
  - [配对](#pairing-1)
  - [丢失](#losing-2)
  - [发现](#finding-3)
  - [搜索](#searching-4)
- [如何追踪其他蓝牙设备？](#how-to-track-other-bluetooth-devices)
- [OpenHaystack Mobile](#openhaystack-mobile)
- [作者](#authors)
- [参考文献](#references)
- [许可证](#license)

## 什么是 _OpenHaystack_？

OpenHaystack 是一款应用程序，可让你打造能被 Apple [「查找」网络](#how-does-apples-find-my-network-work)追踪的自制配件。你只需一台 Mac 和一块 [BBC micro:bit](https://microbit.org/)，或任意[其他支持蓝牙的设备](#how-to-track-other-bluetooth-devices)。借助该应用，即使没有蜂窝网络覆盖，你也能在全球任何角落追踪自己的配件：附近的 iPhone 会发现你的配件，并在有网络连接时将其位置上传至 Apple 服务器。

### 项目历史

OpenHaystack 源于对 Apple *「查找」网络*（又称*离线查找*）的逆向工程与安全分析工作。我们达姆施塔特工业大学（TU Darmstadt）[安全移动网络实验室（Secure Mobile Networking Lab）](https://seemoo.de)在 2019 年 6 月「离线查找」首次发布后便开始对其展开分析，并借此揭示了 Apple 设备即使处于离线状态也能被附近 iPhone 发现的原理。整个系统巧妙地结合了蓝牙广播、公钥密码学以及用于存储加密位置报告的中央数据库。我们公开了离线查找中封闭部分的规范，并进行了全面的安全与隐私分析。在此过程中，我们发现了两个不同的安全漏洞，其中最严重的一个允许恶意应用访问位置数据，目前 Apple 已修复该漏洞（[CVE-2020-9986](https://support.apple.com/en-us/HT211849)）。如需了解更多关于该安全分析的详情，请阅读[我们的论文](#references)。自发布以来，本项目获得了相当广泛的媒体报道。

### 免责声明

OpenHaystack 属于实验性软件，代码未经测试且尚不完整。例如，使用我们提供的[固件](Firmware)的 OpenHaystack 配件会广播固定的公钥，因此可能会被附近的其他设备追踪（未来版本可能会对此作出改进）。OpenHaystack 与 Apple Inc. 没有任何关联，也未获得其认可或背书。

## 如何使用 _OpenHaystack_？

OpenHaystack 由两个组件组成：第一，我们提供了一个 [macOS 应用程序](OpenHaystack)，用于展示你个人蓝牙设备的最近一次上报位置；第二，[固件镜像](Firmware)可让蓝牙设备广播信标，从而能够被附近的 iPhone 发现。

### 系统要求

OpenHaystack 需要 macOS 11 (Big Sur)。

### 安装

OpenHaystack 应用需要为 Apple Mail 安装一个自定义插件，用于通过私有 API 从 Apple 服务器下载位置报告（技术原理：该插件会继承 Apple Mail 使用此 API 所需的权限声明 entitlements）。因此，安装流程略有不同，需要你临时关闭 [Gatekeeper](https://support.apple.com/guide/security/gatekeeper-and-runtime-protection-sec5599b66df/1/web/1)。我们的插件不会访问邮件等任何其他隐私数据（详见[源代码](OpenHaystack/OpenHaystackMail)）。

1. 从我们的 <a href="https://github.com/seemoo-lab/openhaystack/releases">GitHub 页面</a>下载预编译的二进制发行版。  
   *备选方式：* 通过 Xcode 从源码构建应用。
2. 打开 OpenHaystack，系统会提示你将 Mail 插件安装到 `~/Library/Mail/Bundle`。
3. 打开终端并运行 `sudo spctl --master-disable`，以关闭 Gatekeeper 并允许我们的 Apple Mail 插件运行。
4. 打开 Apple Mail，依次前往 *偏好设置（Preferences）* → *通用（General）* → *管理插件…（Manage Plug-Ins...）*，并勾选 *OpenHaystackMail.mailbundle* 旁的复选框。
   * 如果没有出现 *管理插件…（Manage Plug-Ins...）* 按钮，请在终端中运行命令：`sudo defaults write "/Library/Preferences/com.apple.mail" EnableBundles 1`
5. 允许访问权限并重启 Apple Mail。
6. 打开终端并输入 `sudo spctl --master-enable`，重新启用 Gatekeeper。

### 使用方法

**添加新配件。** 要创建新配件，只需为其输入名称，并按需选择合适的图标和颜色。随后应用会生成一对新密钥，用于加密和解密位置报告，其中私钥保存在你 Mac 的钥匙串中。

**部署到设备。** 通过 USB 将[受支持的设备](#how-to-track-other-bluetooth-devices)连接到 Mac，点击配件名称旁的 *Deploy*（部署）按钮并选择对应的设备。除了使用 OpenHaystack 内置的部署功能外，你也可以复制用于广播的公钥（右键点击配件）并手动部署。

**查看设备位置。** 首次在右侧地图上看到位置报告可能需要最多 30 分钟。地图始终会显示你所有物品的最新位置，你可以点击任意物品查看最近一次收到更新的时间。点击刷新按钮即可更新位置报告。

## Apple 的「查找」网络是如何工作的？

下面我们简要介绍 Apple 的离线查找系统（即[*「查找」网络*](https://developer.apple.com/find-my/)）。更多细节请参阅我们的 [PETS 论文和 Apple 配件规范](#references)。下文提供了一张原理示意图（摘自我们的论文），并说明了 OpenHaystack 如何接入各个环节。

![「查找」网络原理概览](Resources/FindMyOverview.png)

### 配对 (1)

为了使用 Apple 的「查找」网络，我们在椭圆曲线（P-224）上生成一对公私钥。私钥安全地保存在 Mac 的钥匙串中，公钥则部署到配件上（例如连接的 micro:bit）。

### 丢失 (2)

简而言之，配件会将公钥作为低功耗蓝牙（BLE）广播发送出去（参见[固件](Firmware)）。附近的 iPhone 无法将我们的配件与真正的 Apple 设备或经认证的配件区分开来。

### 发现 (3)

当附近的 iPhone 收到一条 BLE 广播时，它会通过 GPS 获取当前位置，使用广播中的公钥对位置进行加密，并将加密后的报告上传至 Apple 服务器。所有运行 iOS 13 或更新版本的 iPhone 默认都会执行此操作，OpenHaystack 并不参与这一步。

### 搜索 (4)

Apple 并不知晓哪条加密位置报告属于哪个 Apple 账户或设备。因此，只要知道对应的公钥，任何 Apple 用户都可以下载任意位置报告。这并不会造成安全问题：所有报告均经过端到端加密，除非拥有对应的私钥（保存在钥匙串中），否则无法解密。我们正是利用这一特性，从 Apple 服务器下载为 OpenHaystack 配件生成的位置报告，再用私钥解密并在地图上展示最新位置。

为了防止数据库遭到任意访问，Apple 要求必须以已认证的 Apple 用户身份才能下载位置报告。我们通过具有更高权限的 Apple Mail 插件获取所需的认证信息，OpenHaystack 应用在下载报告时会与该插件通信。这也是为什么使用 OpenHaystack 时需要保持 Apple Mail 处于打开状态。

## 如何追踪其他蓝牙设备？

原则上，任何蓝牙设备都可以改造成可通过 Apple「查找」网络追踪的 OpenHaystack 配件。目前，我们为少量嵌入式设备提供了便捷的 OpenHaystack 固件部署方式（见下表），同时也通过通用 HCI 脚本支持 Linux 设备。欢迎基于我们的[固件源代码](Firmware)以及[论文](#references)中的规范，将 OpenHaystack 移植到其他支持低功耗蓝牙的设备上，并与我们分享你的成果！

| 平台 | 测试设备 | 支持应用内直接部署 | 备注 |
|----------|-----------|:--------------:|---------|
| [Nordic nRF51](Firmware/Microbit_v1) | BBC micro:bit v1 | ✓ | 目前仅支持 nRF51822（参见 issue #6）。 |
| [Espressif ESP32](Firmware/ESP32) | SP32-WROOM, ESP32-WROVER | ✓ | 部署最多可能需要 3 分钟，需要 Python 3。感谢 **@fhessel**。 |
| [Linux HCI](Firmware/Linux_HCI) | Raspberry Pi 4（Raspbian） | | 应支持任意 Linux 设备。 |

![设备搭建示例](Resources/Setup.jpg)

## OpenHaystack Mobile

OpenHaystack Mobile 是 OpenHaystack macOS 应用在智能手机上的完整重新实现。该应用同样提供创建和追踪配件的功能，旨在提升易用性，尤其方便新用户上手。与 macOS 应用不同，智能手机无法直接获取位置报告，因此需要一台运行在 Mac 硬件上的代理服务器来访问「查找」网络。该代理服务器可通过网络供多名用户同时访问。

如需连接到你的代理服务器，请在以下文件中设置正确的 URL：openhaystack-mobile/lib/findMy/reports_fetcher.dart

<img width="300" src="./Resources/mobile-map-view.png"> <img width="300" src="./Resources/mobile-accessory-history.png">

OpenHaystack Mobile 基于跨平台的 [Flutter 框架](https://flutter.dev/)构建，目前可在 Android 和 iOS 上运行。关于该应用的更多信息及使用说明，请查看本仓库中的 [openhaystack-mobile](openhaystack-mobile) 目录。

## 作者

- **Alexander Heinrich**（[@Sn0wfreezeDev](https://github.com/Sn0wfreezeDev)，[邮箱](mailto:aheinrich@seemoo.tu-darmstadt.de)）
- **Milan Stute**（[@schmittner](https://github.com/schmittner)，[邮箱](mailto:mstute@seemoo.tu-darmstadt.de)，[个人主页](https://seemoo.de/mstute)）

## 参考文献

- Alexander Heinrich, Milan Stute, Tim Kornhuber, Matthias Hollick. **Who Can _Find My_ Devices? Security and Privacy of Apple's Crowd-Sourced Bluetooth Location Tracking System.** _Proceedings on Privacy Enhancing Technologies (PoPETs)_, 2021. [doi:10.2478/popets-2021-0045](https://doi.org/10.2478/popets-2021-0045) [📄 论文](https://www.petsymposium.org/2021/files/papers/issue3/popets-2021-0045.pdf) [📄 预印本](https://arxiv.org/abs/2103.02282).
- Alexander Heinrich, Milan Stute, and Matthias Hollick. **DEMO: OpenHaystack: A Framework for Tracking Personal Bluetooth Devices via Apple’s Massive Find My Network.** _14th ACM Conference on Security and Privacy in Wireless and Mobile (WiSec ’21)_, 2021.
- Tim Kornhuber. **Analysis of Apple's Crowd-Sourced Location Tracking System.** _Technical University of Darmstadt_, 硕士论文, 2020.
- Apple Inc. **Find My Network Accessory Specification – Developer Preview – Release R3.** 2020. [📄 下载](https://developer.apple.com/find-my/).

## 许可证

OpenHaystack 基于 [**GNU Affero General Public License v3.0**](LICENSE) 协议开源。
