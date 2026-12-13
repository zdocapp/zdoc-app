<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — pixel-art teapot and cup on a wooden tea stand" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>Bringing Eastern tea artistry into digital interaction.</strong><br>
  Turn the knob to experience filling, pouring, and high-pour brewing; swipe the screen to observe the teaware and water stream from different angles.
</p>

</div>

## Overview
This project's hardware is based on OSPTEK's [`ESP32-S3 Demo Board`](https://github.com/osptek/devboard-esp32s3_demo) paired with an AMOLED adapter board and a [`2.14-inch 480×480 AMOLED`](https://github.com/osptek/display-tft-3.95inch-480x480) display, requiring no additional soldering. Firmware can be flashed via OSPTEK's online platform.
Interaction uses the [`EC11 rotary encoder`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) (press and rotate) on the `ESP32-S3 Demo Board`.

<details>
<summary><b>EC11 Interaction Capabilities &amp; Official Components</b></summary>

The following outlines the hardware capabilities and extensible interactions of a standard A/B two-phase incremental EC11 encoder. For operations currently implemented in this project, see [Basic Controls](#basic-controls). Press-related interactions require a model with an integrated push switch wired to a GPIO; pulses per revolution, mechanical detents, and switch configurations vary by model—refer to the [Alps Alpine EC11E Series specifications](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) for reference.

#### Directly Supported: Basic Input Capture

| Interaction | Signal &amp; Boundaries |
| --- | --- |
| Clockwise / counterclockwise rotation, relative step increment/decrement | Decodes direction and accumulates counts from A/B phase transitions; still requires debouncing and proper decoding. The mapping between mechanical detents and software steps depends on the encoder model and decoding method. |
| Press / release | Reads the on/off state of the integrated switch; only applies to models with a wired push switch, and still requires debouncing. |

#### Requires Software-Combined Recognition

| Interaction | Recognition Method |
| --- | --- |
| Single click, double click, multi-click | Counts press/release sequences and evaluates click intervals; can use the corresponding events in `espressif/button`. |
| Short press, long press, hold | Detects based on press duration and thresholds; can use long-press events in `espressif/button`. |
| Press-and-rotate, rotate after long press | Combines switch state, press duration, and rotation events at the application layer; requires coordinating event priorities among click, long press, and rotation. |
| Fast / slow rotation, coarse / fine adjustment | Estimates rotational speed from counts per unit time or intervals between adjacent events and maps to step size; accuracy is affected by sampling rate and missed pulses. |
| Continuous rotation, reverse turn, stop rotation | Determined by direction, cumulative delta, and timeout with no new rotation events; stop detection requires a software-defined wait duration. |
| Upper / lower value limits, relative count zeroing | Handled via software counting and range checks; `knob` provides count limits and zero-crossing events, where zero is a software reference point. |

#### Not Directly Achievable with a Standard EC11 Alone

| Interaction or Capability | Additional Hardware or Conditions Required |
| --- | --- |
| Touch-only knob, swipe, multi-touch, hover | Requires capacitive touch, a touchscreen, or other sensors. |
| Sensing press force, distinguishing light / heavy press, continuous press depth | A standard switch only provides an on/off state; requires a force or displacement sensor. |
| Side push, joystick tilt, pull detection | Requires a multi-directional switch, dedicated mechanism, or sensor. |
| Knowing absolute angle or physical zero on power-up, or tracking rotation while powered off | Incremental pulses only reflect relative changes; requires an absolute encoder or additional homing/reference hardware. |
| Active haptics, programmable damping, active spring-back, variable mechanical stops | Requires a motor or other actuator with drive control; the EC11's fixed mechanical detents cannot be altered in software, and software limits will not physically stop the knob from turning. |

The software combinations and hardware extensions above are for capability reference only; actual features supported by the current firmware are listed in [Basic Controls](#basic-controls).

#### Official Espressif Software Components

| Component | Purpose | Official Links |
| --- | --- | --- |
| `espressif/knob` | Software A/B two-phase decoding providing left/right rotation, upper/lower count limits, and count-to-zero events. | [Component Registry](https://components.espressif.com/components/espressif/knob) · [Source](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [Docs](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | Handles push switches with press, release, single/double/multi-click, and long-press events; gestures combined with rotation are implemented at the application layer. | [Component Registry](https://components.espressif.com/components/espressif/button) · [Source](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [Docs](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` is a low-speed software decoding solution; official documentation specifies an applicable range of fewer than 30 pulses per second and does not guarantee 100% pulse-counting accuracy. For faster or more accurate counting, use the ESP32-S3's [hardware PCNT](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) and configure filtering and decoding according to actual signals. These components are provided as development references; choose compatible versions and verify when integrating.

</details>


## New Features

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour**<br>
  Continuously turn the knob to smoothly raise the teapot from a low pour near the cup to a high pour; reverse the knob to retract the teapot.

- **Water & Ripples**<br>
  Real-time rendering of flowing tea, dripping, and surface ripples, with liquid state responding dynamically to your actions.

- **Interactive View**<br>
  Drag on the touchscreen to change the viewing angle and experience the tea scene from different perspectives.

- **Water State**<br>
  Preserves the current water level when switching between the filling and pouring scenes.

## Basic Controls

| Interaction                 | Action     |
| --------------------------- | ---------- |
| Rotate Knob                 | Control filling and pouring |
| Continue Rotating (Pouring) | Transition from low pour to high pour |
| Reverse Knob                | Retract the teapot |
| Short Press Knob            | Switch between filling and pouring scenes |
| Tap Screen                  | Switch between filling and pouring scenes |
| Drag Screen                 | Change viewing angle |
| Long Press Knob (~0.8 s)    | Reset current scene |
| Touch & Hold Screen         | Reset current scene |

By default, the device boots into the pouring scene with tea already in the pot.

## Hardware

### Bill of Materials

| Component     | Model                             |
| ------------- | --------------------------------- |
| Dev Board     | OSPTEK ESP32-S3-Display Demo V2.0 |
| Display       | AM214Q480480LK2                   |
| Adapter Board | ADP-AMOLED-200-QSPI-24P-V2.0      |
| Input         | Rotary encoder with push switch   |
| Power         | USB 5V                            |

The above is the exact hardware combination used in this project.

### Hardware Specifications

| Specification     | Details                      |
| ----------------- | ---------------------------- |
| MCU               | ESP32-S3                     |
| Flash             | 16 MiB                       |
| PSRAM             | 8 MiB Octal PSRAM            |
| Display           | 2.14-inch AMOLED             |
| Resolution        | 480 × 480                    |
| Display Driver    | ST7801N                      |
| Display Interface | QSPI                         |
| Touch Controller  | CST9220                      |
| Input             | Rotary Encoder & Touchscreen |

Other ESP32-S3 development boards and displays may require adapting the display driver and pin assignments.

See [main/main.c](main/main.c) for hardware pin configuration.

The knob button defaults to GPIO45 and can be switched to GPIO46 via `menuconfig → Tea Ritual hardware`; match this to your actual wiring.

## Software

| Dependency        | Version |
| ----------------- | ------- |
| ESP-IDF           | 5.5.5   |
| LVGL              | 9.4.0   |
| esp_lvgl_adapter  | 0.7.9   |
| CST9220 Component | 0.1.2   |

See [idf_component.yml](main/idf_component.yml) and [dependencies.lock](dependencies.lock) for full dependency and version details.

### Performance

Measured on-device frame rate for the current version is approximately **5.94–8.09 FPS**, varying with scene and rendering complexity.

## Getting Started

### 1. Clone the Repository

macOS users should install Git and Python 3.10–3.13 beforehand.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. Build the Firmware

Run the provided build script:

```bash
bash build.command
```

The first run requires an internet connection to download ESP-IDF, toolchains, and related components.

Once built, the following file is generated in the project root:

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

This script only builds the firmware and does not automatically flash the device.

### 3. Flash the Firmware

Connect the development board to your computer and flash the merged binary image using an ESP32-S3-compatible flashing tool.

| Parameter     | Value                             |
| ------------- | --------------------------------- |
| Target        | ESP32-S3                          |
| Firmware      | tea-ritual-v1.5.0-480x480-0x0.bin |
| Flash Address | 0x0                               |

**Important:** This `.bin` file is a complete merged image and must be flashed at address `0x0`, not `0x10000`.

### 4. Build with ESP-IDF

If you already have ESP-IDF 5.5.5 installed and activated, you can also build and flash directly with ESP-IDF:

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

Replace `PORT` with your actual serial port:

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. Enjoy Your Tea

After flashing, exit the serial monitor and press the board's RST / RESET button to start.

During normal operation, the device only needs 5V power over USB—no computer or network connection is required.

## Project Structure

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) contains 40 host-side tests.

[tools/](tools/) provides device canvas capture, performance measurement, and desktop preview tools. The serial capture script depends on `pyserial` and currently supports macOS / Linux.

# Roadmap

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] Basic tea scene and teapot animation
- [x] ESP32-S3 hardware adaptation
- [x] AMOLED display driver adaptation
- [x] Firmware build and on-device execution

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] Physical knob interaction
- [x] Touchscreen interaction
- [x] Water flow, dripping, and ripple effects
- [x] High-pour animation
- [x] Water level state management
- [x] Multi-angle viewing and scene reset
- [ ] Smooth transitions between filling and pouring scenes

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] Optimize animation rendering performance
- [ ] Improve liquid motion and physics
- [ ] Explore more teaware and tea ritual scenes
- [ ] Design a standalone enclosure
- [ ] Explore ambient audio and interactive feedback
- [ ] Explore DIY kits and complete hardware builds
</details>

## Feedback

Feel free to share your experience, report bugs, or suggest new interaction ideas via [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues).

If you build your own non-commercial DIY version, we'd love to see what you made.

## Acknowledgements

- **Zongze Chen** — Visual and interactive inspiration from the original Knob and Tea work. [Original Video](https://www.instagram.com/reel/DerUQ3QOd0v/) · [Project Archive](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — AMOLED display drivers
- **Espressif & LVGL** — Embedded development framework and graphics library.

This project is an unofficial implementation inspired by the original work and has no official affiliation, collaboration, or endorsement from the original author.

</details>

<details open>
<summary><h2>License</h2></summary>
This is a source-available project for personal learning, experimentation and non-commercial DIY.

### Original Software<br>
Original software code licensable by the project author is licensed under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Personal learning, non-commercial use, modification, and sharing are welcome in compliance with the license terms.

### Original Assets<br>
Original images, showcase assets, and documentation licensable by the project author are licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), unless otherwise stated.

### Third-party Materials<br>
Third-party code and components remain under their respective licenses.

- OSPTEK materials: [CC BY 4.0](LICENSE-OSPTEK.txt)
- Third-party display driver: subject to the Apache-2.0 license notice in the corresponding files
- Other dependencies: subject to their respective licenses

Videos, images, and other third-party artistic assets from the original work are not covered by this project's relicensing.

### Commercial Use<br>
Commercial rights to the author's original contributions are reserved. Separate permission is required for commercial use not permitted by the applicable licenses.

Without separate authorization, original content in this project governed by non-commercial licenses may not be used in commercial products, mass production, firmware sales, or any other commercial activities beyond the scope permitted by the licenses.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
