> [!WARNING]
> **此 GitHub 仓库 (<https://github.com/Genymobile/scrcpy>) 是本项目的唯一官方来源。请勿从任意网站下载发行版，即使其名称包含 `scrcpy`。**

# scrcpy (v5.2)

<img src="app/data/scrcpy.svg" width="128" height="128" alt="scrcpy" align="right" />

_读作“**scr**een **c**o**py**”_

本应用可投屏显示通过 USB 或 [TCP/IP](doc/connection.md#tcpip-wireless) 连接的 Android 设备（视频和音频），并支持使用电脑的键盘和鼠标进行控制。它无需 _root_ 权限，也无需在设备上安装任何应用，支持 _Linux_、_Windows_ 和 _macOS_。

[![Linux](https://img.shields.io/badge/Linux-download-orange?style=for-the-badge&logo=linux)](doc/linux.md)&nbsp;
[![Windows](https://img.shields.io/badge/Windows-download-blue?style=for-the-badge&logo=windows)](doc/windows.md)&nbsp;
[![macOS](https://img.shields.io/badge/macOS-download-brightgreen?style=for-the-badge&logo=apple)](doc/macos.md)&nbsp;

![截图](assets/screenshot-debian-600.jpg)

它专注于：

 - **轻量**：原生运行，仅显示设备屏幕
 - **高性能**：30~120fps，取决于设备性能
 - **高画质**：1920×1080 或更高分辨率
 - **低延迟**：[35~70ms][lowlatency]
 - **快速启动**：约 1 秒即可显示首帧画面
 - **无侵入性**：不会在 Android 设备上残留任何已安装应用
 - **用户友好**：无需账号、无广告、无需联网
 - **自由**：自由开源软件

[lowlatency]: https://github.com/Genymobile/scrcpy/pull/646

其功能包括：
 - [音频转发](doc/audio.md)（Android 11+）
 - [录屏](doc/recording.md)
 - [虚拟显示](doc/virtual-display.md)
 - [关闭 Android 设备屏幕](doc/device.md#turn-screen-off)时保持投屏
 - 双向[复制粘贴](doc/control.md#copy-paste)
 - [可配置画质](doc/video.md)
 - [摄像头投屏](doc/camera.md)（Android 12+）
 - [作为网络摄像头投屏（V4L2）](doc/v4l2.md)（仅限 Linux）
 - 物理[键盘][hid-keyboard]和[鼠标][hid-mouse]模拟（HID）
 - [游戏手柄](doc/gamepad.md)支持
 - [OTG 模式](doc/otg.md)
 - 以及更多……

[hid-keyboard]: doc/keyboard.md#physical-keyboard-simulation
[hid-mouse]: doc/mouse.md#physical-mouse-simulation

## 先决条件

Android 设备至少需要 API 21（Android 5.0）。

[音频转发](doc/audio.md)支持 API >= 30（Android 11+）。

请确保你已在设备上[启用 USB 调试][enable-adb]。

[enable-adb]: https://developer.android.com/studio/debug/dev-options#enable

在部分设备（尤其是小米设备）上，你可能会遇到以下错误：

```
Injecting input events requires the caller (or the source of the instrumentation, if any) to have the INJECT_EVENTS permission.
```

在这种情况下，你需要启用[一项额外选项][control] `USB debugging (Security Settings)`（即“USB 调试（安全设置）”，与 `USB debugging` 不同）才能使用键盘和鼠标控制设备。设置此选项后必须重启设备。

[control]: https://github.com/Genymobile/scrcpy/issues/70#issuecomment-373286323

请注意，在 [OTG 模式](doc/otg.md)下运行 scrcpy 不需要开启 USB 调试。


## 获取应用

 - [Linux](doc/linux.md)
 - [Windows](doc/windows.md)（请阅读[如何运行](doc/windows.md#run)）
 - [macOS](doc/macos.md)


## 必知技巧

 - [降低分辨率](doc/video.md#size)可大幅提升性能（`scrcpy -m1024`）
 - [_右键单击_](doc/mouse.md#mouse-bindings)触发 `BACK`（返回）
 - [_中键单击_](doc/mouse.md#mouse-bindings)触发 `HOME`（主屏幕）
 - <kbd>Alt</kbd>+<kbd>f</kbd> 切换[全屏](doc/window.md#fullscreen)
 - 还有许多其他[快捷键](doc/shortcuts.md)


## 使用示例

本应用提供大量选项，均已在独立页面中[提供文档](#用户文档)。以下仅列举一些常见示例。

 - 使用 H.265 编码捕获屏幕（画质更佳），将分辨率限制为 1920，帧率限制为 60fps，禁用音频，并通过模拟物理键盘来控制设备：

    ```bash
    scrcpy --video-codec=h265 --max-size=1920 --max-fps=60 --no-audio --keyboard=uhid
    scrcpy --video-codec=h265 -m1920 --max-fps=60 --no-audio -K  # short version
    ```

 - 在新的虚拟显示屏（独立于设备主屏幕）中启动 VLC：

    ```bash
    scrcpy --new-display=1920x1080 --start-app=org.videolan.vlc
    ```

 - 在新的 _flex_ 显示屏中启动 VLC，使用 H.265 编码、16 Mbps 码率，同时保持屏幕常亮不熄屏：

    ```bash
    scrcpy --new-display -x --keep-active --start-app=org.videolan.vlc --video-codec=h265 -b16M
    ```

 - 以 H.265 编码、1920x1080 分辨率录制设备摄像头（及麦克风）并保存为 MP4 文件：

    ```bash
    scrcpy --video-source=camera --video-codec=h265 --camera-size=1920x1080 --record=file.mp4
    ```

 - 捕获设备前置摄像头并将其作为网络摄像头暴露给电脑（仅限 Linux）：

    ```bash
    scrcpy --video-source=camera --camera-size=1920x1080 --camera-facing=front --v4l2-sink=/dev/video2 --no-playback
    ```

 - 在不投屏的情况下通过模拟物理键盘和鼠标来控制设备（无需开启 USB 调试）：

    ```bash
    scrcpy --otg
    ```

 - 使用插入电脑的游戏手柄控制设备：

    ```bash
    scrcpy --gamepad=uhid
    scrcpy -G  # short version
    ```

## 用户文档

本应用提供了丰富的功能与配置选项，详见以下文档页面：

 - [连接](doc/connection.md)
 - [视频](doc/video.md)
 - [音频](doc/audio.md)
 - [控制](doc/control.md)
 - [键盘](doc/keyboard.md)
 - [鼠标](doc/mouse.md)
 - [游戏手柄](doc/gamepad.md)
 - [设备](doc/device.md)
 - [窗口](doc/window.md)
 - [录屏](doc/recording.md)
 - [虚拟显示](doc/virtual-display.md)
 - [隧道](doc/tunnels.md)
 - [OTG](doc/otg.md)
 - [摄像头](doc/camera.md)
 - [Video4Linux](doc/v4l2.md)
 - [快捷键](doc/shortcuts.md)


## 相关资源

 - [常见问题（FAQ）](FAQ.md)
 - [多语言翻译][wiki]（不一定保持最新）
 - [构建说明](doc/build.md)
 - [开发者文档](doc/develop.md)
 - [验证发行版签名](doc/verify-release.md)

[wiki]: https://github.com/Genymobile/scrcpy/wiki


## 相关文章

- [scrcpy 简介][article-intro]
- [scrcpy 现已支持无线连接][article-tcpip]
- [scrcpy 2.0，支持音频][article-scrcpy2]

[article-intro]: https://blog.rom1v.com/2018/03/introducing-scrcpy/
[article-tcpip]: https://www.genymotion.com/blog/open-source-project-scrcpy-now-works-wirelessly/
[article-scrcpy2]: https://blog.rom1v.com/2023/03/scrcpy-2-0-with-audio/

## 联系方式

你可以提交 [issue] 来反馈 Bug、提出功能请求或咨询一般性问题。

提交 Bug 报告前，请先阅读[常见问题（FAQ）](FAQ.md)，你可能可以直接找到问题的解决方案。

[issue]: https://github.com/Genymobile/scrcpy/issues

你也可以通过以下渠道联系：

 - Reddit：[`r/scrcpy`](https://www.reddit.com/r/scrcpy)
 - BlueSky：[`@scrcpy.bsky.social`](https://bsky.app/profile/scrcpy.bsky.social)
 - Twitter：[`@scrcpy_app`](https://twitter.com/scrcpy_app)


## 捐赠支持

我是 [@rom1v](https://github.com/rom1v)，_scrcpy_ 的作者兼维护者。

如果你喜欢这个应用，可以[支持我的开源工作][donate]：
 - [GitHub Sponsors](https://github.com/sponsors/rom1v)
 - [Liberapay](https://liberapay.com/rom1v/)
 - [PayPal](https://paypal.me/rom2v)

[donate]: https://blog.rom1v.com/about/#support-my-open-source-work

## 许可证

    Copyright (C) 2018 Genymobile
    Copyright (C) 2018-2026 Romain Vimont

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
