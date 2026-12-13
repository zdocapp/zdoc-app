<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — 나무 찻상 위의 픽셀 아트 찻주전자와 찻잔" width="760">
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
  <strong>동양 다도를 디지털 인터랙션으로 풀어냈습니다.</strong><br>
  노브를 돌려 물 붓기, 차 따르기, 높은 위치에서 따르기를 체험하고, 화면을 스와이프해 다양한 각도에서 다기와 물줄기를 감상하세요.
</p>

</div>

## 개요
이 프로젝트의 하드웨어는 OSPTEK의 [`ESP32-S3 데모 보드`](https://github.com/osptek/devboard-esp32s3_demo)를 기반으로 AMOLED 어댑터 보드와 [`2.14인치 480×480 AMOLED`](https://github.com/osptek/display-tft-3.95inch-480x480) 디스플레이를 조합하여 별도의 납땜 없이 구성할 수 있습니다. 소프트웨어는 OSPTEK의 온라인 플랫폼으로 플래싱합니다.
인터랙션은 `ESP32-S3 데모 보드`에 탑재된 [`EC11 로터리 엔코더`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html)(누르기, 돌리기)를 사용합니다.

<details>
<summary><b>EC11 인터랙션 기능 및 공식 컴포넌트</b></summary>

아래는 일반적인 A/B 2상 증분형 EC11의 하드웨어 기능과 확장 가능한 인터랙션을 정리한 내용입니다. 이 프로젝트에 현재 구현된 동작은 [Basic Controls](#basic-controls)를 참고하세요. 누르기 관련 인터랙션은 독립 버튼이 내장되어 있고 GPIO에 연결된 모델이 필요하며, 회전당 펄스 수, 기계적 클릭 수, 버튼 구성은 실제 모델 사양에 따라 다릅니다. 참고 자료로 [Alps Alpine EC11E 시리즈 사양](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/)을 확인할 수 있습니다.

#### 직접 구현 가능: 기본 입력 수집

| 인터랙션 | 신호 및 한계 |
| --- | --- |
| 시계 / 반시계 방향 회전, 상대 스텝 증감 | A/B 2상 변화에 따라 방향을 디코딩하고 카운트를 누적합니다. 디바운싱과 정확한 디코딩이 필요하며, 기계적 1칸과 소프트웨어 1스텝의 대응 관계는 모델과 디코딩 방식에 따라 달라집니다. |
| 누르기 / 떼기 | 독립 버튼의 온/오프 상태를 읽습니다. 버튼이 내장되고 배선된 모델에만 적용되며 디바운싱이 필요합니다. |

#### 소프트웨어 조합 인식 필요

| 인터랙션 | 인식 방식 |
| --- | --- |
| 싱글 클릭, 더블 클릭, 멀티 클릭 | 누르기 / 떼기 시퀀스를 카운트하고 클릭 간격을 판별합니다. `espressif/button`의 해당 이벤트를 활용할 수 있습니다. |
| 짧게 누르기, 길게 누르기, 계속 누르기 | 누른 지속 시간과 임계값을 기준으로 인식합니다. `espressif/button`의 롱프레스 이벤트를 사용할 수 있습니다. |
| 누른 채 회전, 길게 누른 후 회전 | 애플리케이션 계층에서 버튼 상태, 누른 시간, 회전 이벤트를 조합합니다. 클릭·길게 누르기·회전 간 이벤트 우선순위 조율이 필요합니다. |
| 빠르게 / 천천히 회전, 거친 조절 / 미세 조절 | 단위 시간당 카운트나 인접 이벤트 간격으로 회전 속도를 추정해 스텝 크기를 매핑합니다. 샘플링 주기와 펄스 누락의 영향을 받습니다. |
| 연속 회전, 역방향 되돌리기, 회전 정지 | 방향, 누적 변화량, 새 회전 이벤트가 없는 타임아웃으로 판단합니다. 정지 감지는 소프트웨어에서 대기 시간을 정의해야 합니다. |
| 값 상한 / 하한, 상대 카운트 영점 복귀 | 소프트웨어 카운트와 범위 판별로 처리합니다. `knob`은 카운트 제한과 영점 복귀 이벤트를 제공하며, 여기서 0점은 소프트웨어 기준점입니다. |

#### 일반 EC11만으로 직접 구현 불가능

| 인터랙션 또는 기능 | 필요한 추가 하드웨어 또는 조건 |
| --- | --- |
| 노브 터치만 감지, 스와이프, 멀티터치, 호버링 | 정전식 터치 센서, 터치스크린 또는 기타 센서가 필요합니다. |
| 누르는 힘 감지, 약하게 / 세게 누르기 구분, 연속 누름 깊이 측정 | 일반 버튼은 온/오프 상태만 제공하므로 압력 또는 변위 센서가 필요합니다. |
| 측면 밀기, 조이스틱 기울기, 당기기 감지 | 다방향 스위치, 전용 기구 또는 센서가 필요합니다. |
| 전원 인가 즉시 절대 각도·물리적 영점 파악, 전원 꺼짐 중 회전 추적 | 증분 펄스는 상대 변화만 반영하므로 절대형 엔코더나 별도 기준 검출 방식이 필요합니다. |
| 능동 진동, 프로그래밍 가능한 댐핑, 능동 복원, 가변 기계적 스토퍼 | 모터 등 액추에이터와 구동 제어가 필요합니다. EC11의 고정 기계적 클릭감은 소프트웨어로 바꿀 수 없으며, 소프트웨어 수치 제한이 물리적 회전을 막지는 못합니다. |

위의 소프트웨어 조합 및 하드웨어 확장은 기능 참고용이며, 현재 펌웨어의 실제 지원 범위는 [Basic Controls](#basic-controls)를 기준으로 합니다.

#### Espressif 공식 소프트웨어 컴포넌트

| 컴포넌트 | 용도 | 공식 링크 |
| --- | --- | --- |
| `espressif/knob` | A/B 2상 소프트웨어 디코딩으로 좌/우 회전, 카운트 상/하한, 영점 복귀 이벤트를 제공합니다. | [컴포넌트 레지스트리](https://components.espressif.com/components/espressif/knob) · [소스 코드](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [문서](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | 독립 버튼을 처리하며 누르기, 떼기, 싱글/더블/멀티 클릭 및 길게 누르기 이벤트를 지원합니다. 회전과 결합한 제스처는 애플리케이션 계층에서 구현합니다. | [컴포넌트 레지스트리](https://components.espressif.com/components/espressif/button) · [소스 코드](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [문서](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob`은 저속 소프트웨어 디코딩 방식으로, 공식 문서상 적용 범위는 초당 30펄스 미만이며 100% 정확한 펄스 카운팅을 보장하지 않습니다. 더 빠르거나 정밀한 카운팅이 필요하면 ESP32-S3의 [하드웨어 PCNT](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html)를 사용하고 실제 신호에 맞게 필터링과 디코딩을 구성하세요. 위 컴포넌트는 개발 참고용이며, 연동 시 호환 버전을 선택해 검증해야 합니다.

</details>


## 새로운 기능

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · 높은 위치에서 따르기**<br>
  노브를 연속으로 돌리면 찻주전자가 찻잔 근처의 낮은 위치에서 높은 위치로 부드럽게 올라가며 차를 따르고, 노브를 반대로 돌리면 주전자를 거둡니다.

- **Water & Ripples · 물줄기와 잔물결**<br>
  차의 흐름, 물방울, 수면의 잔물결을 실시간으로 표현하며 조작에 따라 액체 상태가 동적으로 변합니다.

- **Interactive View · 인터랙티브 시점**<br>
  화면을 터치 드래그하여 관찰 각도를 바꾸고 다양한 시점에서 다도 장면을 감상할 수 있습니다.

- **Water State · 수량 상태 유지**<br>
  물 붓기 장면과 차 따르기 장면 사이를 전환할 때 현재 물의 양을 그대로 유지합니다.

## Basic Controls

| 조작                                    | 동작                                |
| --------------------------------------- | ----------------------------------- |
| 노브 돌리기 · Rotate                    | 물 붓기 및 차 따르기 제어           |
| 차 따르기 중 계속 돌리기 · Continue Rotating | 낮은 따르기에서 높은 따르기로 전환 |
| 노브 반대로 돌리기 · Reverse            | 찻주전자 거두기                     |
| 노브 짧게 누르기 · Short Press          | 물 붓기와 차 따르기 장면 전환       |
| 화면 탭 · Tap                           | 물 붓기와 차 따르기 장면 전환       |
| 화면 드래그 · Drag                      | 관찰 시점 변경                      |
| 노브 약 0.8초 길게 누르기 · Long Press  | 현재 장면 초기화                    |
| 화면 길게 누르기 · Touch & Hold         | 현재 장면 초기화                    |

기기는 기본적으로 차가 담긴 차 따르기 장면으로 시작합니다.

## 하드웨어

### 부품 목록 (BOM)

| 구성 요소   | 모델                              |
| ----------- | --------------------------------- |
| 개발 보드   | OSPTEK ESP32-S3-Display Demo V2.0 |
| 디스플레이  | AM214Q480480LK2                   |
| 어댑터 보드 | ADP-AMOLED-200-QSPI-24P-V2.0      |
| 입력 장치   | 버튼 내장 로터리 엔코더           |
| 전원        | USB 5V                            |

위는 이 프로젝트에 사용된 실제 구매 조합입니다.

### 하드웨어 사양

| 사양              | 세부 정보                     |
| ----------------- | ----------------------------- |
| MCU               | ESP32-S3                      |
| Flash             | 16 MiB                        |
| PSRAM             | 8 MiB Octal PSRAM             |
| 디스플레이        | 2.14인치 AMOLED               |
| 해상도            | 480 × 480                     |
| 디스플레이 드라이버 | ST7801N                      |
| 디스플레이 인터페이스 | QSPI                        |
| 터치 컨트롤러     | CST9220                       |
| 입력              | 로터리 엔코더 & 터치스크린    |

다른 ESP32-S3 개발 보드와 디스플레이를 사용할 경우 드라이버 및 핀 구성을 다시 맞춰야 할 수 있습니다.

하드웨어 핀 구성은 [main/main.c](main/main.c)를 참고하세요.

노브 버튼은 기본적으로 GPIO45를 사용하며, `menuconfig → Tea Ritual hardware`에서 GPIO46으로 전환할 수 있습니다. 실제 하드웨어 배선에 맞춰 설정하세요.

## 소프트웨어

| 의존성            | 버전  |
| ----------------- | ----- |
| ESP-IDF           | 5.5.5 |
| LVGL              | 9.4.0 |
| esp_lvgl_adapter  | 0.7.9 |
| CST9220 Component | 0.1.2 |

전체 의존성 및 버전 정보는 [idf_component.yml](main/idf_component.yml)과 [dependencies.lock](dependencies.lock)에서 확인할 수 있습니다.

### 성능

현재 버전의 기기 실측 프레임률은 약 **5.94–8.09 FPS**이며, 장면과 렌더링 복잡도에 따라 달라집니다.

## 시작하기

### 1. 저장소 클론

macOS 사용자는 미리 Git과 Python 3.10–3.13을 설치하세요.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. 펌웨어 빌드

프로젝트에 포함된 빌드 스크립트를 실행합니다:

```bash
bash build.command
```

최초 실행 시 ESP-IDF, 툴체인 및 관련 컴포넌트를 다운로드하기 위해 인터넷 연결이 필요합니다.

빌드가 완료되면 프로젝트 루트에 다음 파일이 생성됩니다:

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

이 스크립트는 펌웨어만 생성하며 기기에 자동으로 플래싱하지 않습니다.

### 3. 펌웨어 플래싱

개발 보드를 컴퓨터에 연결하고 ESP32-S3를 지원하는 플래싱 도구로 생성된 전체 병합 이미지를 기록합니다.

| 매개변수    | 값                                |
| ----------- | --------------------------------- |
| Target      | ESP32-S3                          |
| Firmware    | tea-ritual-v1.5.0-480x480-0x0.bin |
| 플래시 주소 | 0x0                               |

**중요:** 이 `.bin` 파일은 전체 병합 이미지이므로 플래시 주소는 `0x10000`이 아니라 `0x0`입니다.

### 4. ESP-IDF로 빌드

이미 ESP-IDF 5.5.5가 설치 및 활성화되어 있다면 ESP-IDF로 직접 빌드하고 플래싱할 수도 있습니다:

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

`PORT`를 실제 시리얼 포트로 바꿔 실행하세요:

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. 차를 즐기세요

플래싱이 끝나면 시리얼 도구를 종료하고 개발 보드의 RST / RESET 버튼을 눌러 시작합니다.

정상 동작 시 USB로 5V 전원만 공급하면 되며 컴퓨터나 네트워크 연결은 필요하지 않습니다.

## 프로젝트 구조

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

[tests/](tests/)에는 40개의 PC 호스트 테스트가 포함되어 있습니다.

[tools/](tools/)는 기기 Canvas 스크린샷, 성능 측정 및 데스크톱 미리보기 도구를 제공합니다. 시리얼 스크린샷 스크립트는 `pyserial`에 의존하며 현재 macOS / Linux를 지원합니다.

# 로드맵

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] 기본 다도 장면 및 찻주전자 애니메이션
- [x] ESP32-S3 하드웨어 적용
- [x] AMOLED 디스플레이 드라이버 적용
- [x] 펌웨어 빌드 및 실기기 구동

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] 물리 노브 인터랙션
- [x] 화면 터치 인터랙션
- [x] 물줄기, 물방울 및 잔물결 효과
- [x] 높은 위치에서 따르기 애니메이션
- [x] 수량 상태 관리
- [x] 다각도 관찰 및 장면 초기화
- [ ] 물 붓기와 차 따르기 장면 간 부드러운 전환

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] 애니메이션 렌더링 성능 최적화
- [ ] 액체 움직임 및 물리 표현 개선
- [ ] 더 다양한 다기와 다도 장면 탐색
- [ ] 독립형 기기 외장 케이스 설계
- [ ] 환경음 및 인터랙티브 피드백 탐색
- [ ] DIY 키트 및 완제품 기기 방안 탐색
</details>

## 피드백

[GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues)를 통해 사용 후기를 공유하거나 버그를 제보하고 새로운 인터랙션 아이디어를 제안해 주세요.

비상업적 DIY 버전을 직접 제작하셨다면 여러분의 작품도 함께 공유해 주세요.

## 감사의 말

- **Zongze Chen** — 원작 Knob and Tea의 시각적·인터랙티브 영감 제공. [원본 영상](https://www.instagram.com/reel/DerUQ3QOd0v/) · [프로젝트 아카이브](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — AMOLED 디스플레이 관련 드라이버 제공
- **Espressif & LVGL** — 임베디드 개발 프레임워크 및 그래픽 라이브러리 제공.

이 프로젝트는 원작의 연출을 참고해 구현한 비공식 버전이며, 원작자와 공식적인 협력 또는 승인 관계가 없습니다.

</details>

<details open>
<summary><h2>라이선스</h2></summary>
이 프로젝트는 개인 학습, 실험 및 비상업적 DIY를 위한 소스 공개(source-available) 프로젝트입니다.

### 오리지널 소프트웨어<br>
프로젝트 작성자가 라이선스를 부여할 권한을 가진 오리지널 소프트웨어 코드는 [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)을 따릅니다.
라이선스 조건을 준수하는 범위 내에서 개인 학습, 비상업적 사용, 수정 및 공유를 환영합니다.

### 오리지널 에셋<br>
별도 명시가 없는 한, 프로젝트 작성자가 라이선스 권한을 가진 오리지널 이미지, 전시 소재 및 문서는 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)을 따릅니다.

### 서드파티 자료<br>
서드파티 코드 및 컴포넌트는 각자의 라이선스를 계속 따릅니다.

- OSPTEK 관련 자료: [CC BY 4.0](LICENSE-OSPTEK.txt)
- 서드파티 디스플레이 드라이버: 해당 파일의 Apache-2.0 라이선스 고지를 따름
- 기타 의존성: 각자의 라이선스를 따름

원작의 영상, 이미지 및 기타 서드파티 예술 소재는 이 프로젝트의 재라이선스 범위에 포함되지 않습니다.

### 상업적 이용<br>
작성자의 오리지널 기여에 대한 상업적 권리는 유보됩니다. 적용 가능한 라이선스에서 허용하지 않는 상업적 이용에는 별도의 허가가 필요합니다.

별도 허가 없이 비상업적 라이선스가 적용된 본 프로젝트의 오리지널 콘텐츠를 상업 제품, 대량 생산, 펌웨어 판매 또는 라이선스 허용 범위를 벗어난 상업 활동에 사용할 수 없습니다.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
