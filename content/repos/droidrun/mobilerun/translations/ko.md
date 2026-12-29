<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Android 및 iOS용 Computer Use: AI 에이전트에게 스마트폰을 맡기세요.</h3>

<p>
  로컬 및 클라우드 폰을 위한 오픈소스 모바일 에이전트 프레임워크입니다.<br>
  자연어 목표만으로 AI 에이전트가 모든 앱을 탐색하여 테스트, 회원가입, 데이터 수집을 자동화할 수 있습니다.<br>
  채팅에서 Android 및 iOS용 MCP 서버를 사용하거나 Python으로 각 탭 동작을 직접 스크립트로 작성할 수 있습니다.
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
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

[MCP](#mcp-server-for-android-and-ios) · [폰 연결](#connect-a-phone) · [기능](#features) · [예제](#examples) · [Mobilerun 확장](#extend-mobilerun) · [문서](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="스마트폰 화면에서 자연어 지시를 수행하는 AI 모바일 에이전트" width="320">

</div>

## 폰 제어 에이전트는 무엇을 할 수 있나요?

Mobilerun은 로컬 또는 클라우드 환경에서 실제 Android 스마트폰과 iPhone을 제어하기 위한 오픈소스 프레임워크로, AI 에이전트를 최우선으로 설계되었습니다. 폰 제어 에이전트에게 자연어로 목표를 전달하면 앱을 열고, 화면을 읽고, 다음에 어디를 탭하거나 무엇을 입력할지 스스로 결정합니다. [장바구니 테스트](#mobile-qa-with-a-cloud-agent)를 수행하거나 [API가 없는 앱에서 데이터를 수집](#mobile-scraping-check-prices-by-country)할 수 있습니다. 동일한 디바이스 API는 LLM 없이도 작동합니다. 탭과 입력을 직접 스크립트로 작성하거나, 성공한 실행을 [매크로](#macros)로 저장해 반복 재생할 수 있습니다.

[스마트폰 1대](#connect-a-phone)로 시작하거나 동일한 워크플로를 대규모 기기 플릿에서 실행하세요. 각 클라우드 폰은 고유한 신원을 가질 수 있습니다.

- [전화번호](#phone-numbers)와 [메일함](#mailboxes)을 통해 에이전트가 인증 코드를 수신하고 [회원가입을 완료](#sign-up-with-a-fresh-phone-number)할 수 있습니다.
- [저장된 자격 증명](#credential-vault)을 사용하면 호스팅 에이전트가 프롬프트에 비밀번호를 노출하지 않고 다시 로그인할 수 있습니다.
- [프록시](#proxies)로 원하는 지역의 IP 주소를 폰에 부여해 동일한 앱의 국가별 가격을 비교할 수 있습니다.

## 설치

```bash
pip install mobilerun
```

Python 3.11–3.13이 필요합니다. uv 프로젝트에서는 `uv add mobilerun`을 사용하세요.

설치된 모든 오퍼레이터와 함께 [`mobilerun agent run`](#agent-tasks)을 사용할 수 있습니다. 기본 오퍼레이터는 `mobilerun-agents` 애드온이 제공합니다.

## Android 및 iOS용 MCP 서버

호스팅된 MCP 서버를 통해 Claude에게 스마트폰 접근 권한을 부여하세요. 아래 명령은 Claude Code를 설정하고 로그인 단계를 출력합니다.

```bash
mobilerun mcp install --agent claude-code
```

그런 다음 에이전트에게 *“폰에서 설정을 열고 다크 모드를 켜 줘.”*라고 요청해 보세요.

| 클라이언트 | 설정 방법 |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Codex가 Android 폰이나 iPhone을 제어하도록 하려면 `mobilerun mcp install --agent codex`를 실행한 뒤 `codex mcp login mobilerun`을 실행하세요. ChatGPT 플러그인도 Codex에서 작동합니다. |
| Cursor | `mobilerun mcp install --agent cursor`, 또는 Cursor Directory의 [Mobilerun 플러그인](https://cursor.directory/plugins/mobilerun) |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | Mobilerun 플러그인으로 [ChatGPT에 스마트폰 접근 권한 부여](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db)하기. |

단일 프로젝트에만 설치하려면 `--project`를 추가하세요. 이 서버는 [Mobilerun Cloud](https://cloud.mobilerun.ai)에서 폰을 실행하며, 폰 및 AI 사용량은 포함 크레딧을 먼저 차감한 뒤 선불 크레딧과 허용된 유료 초과 사용량이 적용됩니다. 자세한 내용은 [MCP 설정](mobilerun/mcp/README.md)을 참고하세요.

### 모바일 사용을 위한 에이전트 스킬

Claude Code, Codex, OpenCode 또는 Cursor에 Mobilerun용 에이전트 스킬을 설치하세요.

```bash
mobilerun skills install --all --agent claude-code
```

에디터에서 바로 모바일을 제어하려면 [mobile harness](https://github.com/droidrun/mobile-harness)를 참고하세요. 자세한 내용은 [skills](mobilerun/skills/README.md)에서 확인할 수 있습니다.

## 폰 연결

로컬 Android 자동화를 위해서는 실기기 폰을 연결하거나 Android 에뮬레이터를 시작하세요. iPhone 자동화는 USB로 iPhone을 연결하거나 클라우드 기기를 사용합니다. 이후 예제에서는 클라우드 폰을 사용합니다.

### 로컬 폰

Android 에뮬레이터를 시작합니다. 최초 실행 시 `mobilerun device setup emulator-5554`가 에이전트가 화면 라벨을 읽을 수 있도록 Portal을 설치합니다. Settings 아이콘이 화면에 보이는 상태에서 다음을 실행하세요.

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### 내 스마트폰 연결

**USB로 Android 연결.** USB 디버깅을 활성화하고 폰을 연결한 뒤 디버깅 허용 프롬프트를 수락합니다. `mobilerun device list`를 실행해 시리얼 번호를 확인하고 `SERIAL`을 해당 값으로 바꿉니다. 화면 라벨을 읽으려면 `mobilerun device setup SERIAL`을 한 번 실행하세요.

```python
phone = Mobilerun().connect("SERIAL")
```

**Wi-Fi(ADB)로 Android 연결.** 폰에서 무선 디버깅을 활성화합니다. 최초 페어링 시 **페어링 코드로 기기 페어링**을 선택하고 ADB 프롬프트에 코드를 입력하세요. 그런 다음 무선 디버깅 기본 화면에 표시된 주소로 연결합니다(포트는 페어링 포트와 다릅니다).

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Portal HTTP로 Android 연결.** Android Portal 앱에서 HTTP 서버를 활성화합니다. 신뢰할 수 있는 네트워크에서 폰 주소와 Portal 기본 화면의 필수 토큰을 사용해 연결하세요.

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iOS Portal로 iPhone 연결.** iPhone을 USB로 연결하고 `mobilerun-ios --local UDID`로 [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)를 시작한 뒤 아래 로컬 엔드포인트에 연결하세요. Portal이 실행 중인 iOS Simulator의 경우 포트 `6643`을 사용합니다.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### AI 에이전트용 클라우드 폰

AI 에이전트용 클라우드 폰 1대로 시작하고, 별도의 디바이스 팜을 관리하지 않고도 필요에 따라 폰을 추가하세요.

**1. 로그인**

```bash
mobilerun account login
```

QR 코드를 스캔하거나 링크를 열어 코드를 입력하세요. 2단계에서는 레지덴셜 프록시와 클라우드 폰을 구매하므로 전체 액세스 또는 구매 권한이 포함된 권한을 승인하세요. 저장된 로그인 상태를 확인하려면 `mobilerun account status`를 실행하세요.

**2. 폰 생성**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

새로 생성하는 대신 기존 Connect 프록시 ID를 재사용할 수 있으며, `mobilerun proxy list`로 사용 가능한 프록시를 확인할 수 있습니다. 클라우드 폰 생성에는 사용자 지정 프록시 URL이 아닌 Connect 프록시 ID가 필요합니다.

추가 폰이 필요할 때마다 `create`를 다시 실행해 디바이스 플릿을 구성하세요.

폰 사용 시간과 레지덴셜 트래픽은 포함 할당량을 먼저 소진한 뒤 선불 잔액과 허용된 유료 초과 사용량이 적용됩니다.

**3. 클라우드 폰에 연결**

[`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys)를 설정한 뒤 ID로 연결합니다. 지원되는 동작은 폰과 백엔드에 따라 다릅니다.

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

여러 대의 폰을 제어하려면 각 ID에 연결하세요.

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

CLI에서도 동일한 ID를 사용합니다: `mobilerun device input tap 100 200 DEVICE_ID`.

**4. 중지 또는 삭제**

| 목표 | 명령 |
| --- | --- |
| Cloud Android 중지 및 데이터 유지 | `mobilerun device cloud stop DEVICE_ID` |
| 폰 및 데이터 영구 삭제 | `mobilerun device cloud terminate DEVICE_ID` |

자세한 내용은 [클라우드 디바이스 가이드](https://docs.mobilerun.ai/cloud-devices)를 참고하세요.
폰을 종료한 후, 이 예제를 위해 새로 만들었고 더 이상 사용하지 않는 프록시인 경우에만 `mobilerun proxy release PROXY_ID`로 해제하세요. 재사용한 프록시는 절대 해제하지 마세요.

## 기능

별도로 명시하지 않는 한 예제에서는 연결된 클라우드 폰을 사용하며, `DEVICE`는 해당 클라우드 폰 ID입니다. 기능은 기기와 백엔드에 따라 다르며, Android 전용 예제는 아래에 별도로 표시되어 있습니다.

| 기능 | 설명 |
| --- | --- |
| [제어(Control)](#control) | 탭, 입력, 스크롤, 앱 실행, 스크린샷 촬영, 화면 읽기. |
| [녹화(Recordings)](#recordings) | 실행의 모든 동작을 전후 스크린샷과 함께 저장. |
| [매크로(Macros)](#macros) | 녹화된 실행을 LLM 없이 재생. |
| [자격 증명(Credentials)](#credentials) | 저장된 비밀번호를 이름으로 입력하여 스크립트에 값이 노출되지 않도록 보호. |
| [마스킹(Masking)](#masking) | 화면 뷰와 녹화에서 저장된 비밀 정보를 가림. |
| [에이전트 작업](#agent-tasks) | 로컬 또는 호스팅 에이전트가 자연어 목표를 완료. |
| [전화번호](#phone-numbers) 및 [메일함](#mailboxes) | 인증 코드 수신. |
| [프록시](#proxies) | 클라우드 폰에 원하는 국가의 IP 주소 할당. |
| [Webhooks](#webhooks) | 작업 결과를 백엔드로 전송. |
| [워크스페이스](#workspace) | 클라우드 폰에서 사용할 앱과 파일을 미리 준비. |
| [자격 증명 볼트](#credential-vault) | 호스팅 에이전트가 비밀번호를 보지 않고 로그인할 수 있도록 지원. |

### 제어(Control)

이 예제는 Portal이 활성화된 Android 에뮬레이터를 사용합니다. 필요하면 `emulator-5554`를 내 스마트폰의 시리얼 번호로 바꾸세요.

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("emulator-5554")
    phone.start_app("com.android.settings")
    if not phone.wait_for_text("Network"):
        raise SystemExit("Network did not appear in Android Settings.")
    phone.tap_text("Network")
    phone.scroll("down")
    phone.key("back")
    image = phone.screenshot()
```

CLI에서도 기기 동작을 직접 실행할 수 있습니다.

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text`는 화면에 표시된 라벨로 요소를 찾으므로 화면 크기가 달라도 스크립트가 안정적으로 동작합니다. 전체 목록은 [SDK 레퍼런스](https://docs.mobilerun.ai/framework/sdk/reference)와 [CLI 가이드](mobilerun/cli/README.md)에서 확인하세요.

> [!NOTE]
> 녹화, 매크로, 자격 증명, 마스킹은 비동기 API를 사용합니다. 아래 예제는 최상위 `await`를 사용하므로 노트북이나 `python -m asyncio`에서 실행하세요. `phone`을 사용하는 코드 조각에서는 아래 호스팅 리소스 섹션처럼 `async with`로 비동기 연결을 유지해야 합니다.

### 1.0에서 업그레이드

[2.0 마이그레이션 표](CHANGELOG.md#upgrading-to-20)를 참고하세요. 이 버전은 Core 3가 필요합니다. 업그레이드하기 전에 애드온과 고정된 의존성 버전을 확인하세요.
`mobilerun_core`에서 `AsyncMobilerun` 또는 `AsyncDevice`를 임포트하는 프로그램은 여전히 Core 2가 필요합니다.
아래 녹화 예제에서 Core 3로 클라우드 폰을 여는 방법을 확인할 수 있습니다.
클라우드 및 매크로 결과는 `ExecutionResult.device`에 기기 클래스 이름을 유지합니다.
Core 3에서는 동일한 기기에 다른 클래스 이름이 사용될 수 있습니다. 실제 식별자는 `phone.id`에서 읽으세요.
Functions 바인딩은 [선택 사항](#functions)입니다.

클라우드 리소스가 `client=`를 허용하는 경우 전달된 SDK 클라이언트가 계정과 엔드포인트를 결정합니다.
여기에 `api_key=`나 `base_url=`을 함께 전달하면 빈 문자열이더라도 `DeprecationWarning`이 발생합니다.
이러한 재정의 인자는 생략하고, 사용이 끝나면 클라이언트를 직접 닫으세요.

### 녹화(Recordings)

기기 동작을 한 번 녹화해 재사용 가능한 [매크로](#macros)를 만들 수 있습니다. 레코더는 연결된 `phone` 핸들을 통해 수행된 모든 동작을 기록합니다.

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording`은 각 동작과 전후 화면을 함께 저장합니다. `ActionRecording`은 동작만 저장합니다. 자세한 내용은 [runs](mobilerun/core/runs/README.md)를 참고하세요.

### 매크로(Macros)

녹화를 매크로로 변환합니다.

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

폰을 시작 화면으로 되돌린 뒤 재생하세요. LLM도 토큰도 필요 없습니다.

```bash
mobilerun macro replay open-settings DEVICE
```

재생하거나 공유하기 전에 녹화된 동작을 검토하세요. 자세한 내용은 [macros](mobilerun/macro/README.md)를 참고하세요.

### 자격 증명(Credentials)

Core는 알려진 포그라운드 앱과 포커스된 편집 가능한 입력란이 필요합니다. 패키지 범위가 지정된 로컬 자격 증명의 경우 포그라운드 앱이 해당 패키지와 일치해야 합니다. 검사에 실패하면 Core는 입력을 거부합니다.

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

로컬 YAML 또는 JSON 파일은 비공개로 유지하세요(POSIX에서는 `chmod 600`). 호스팅 에이전트는 [자격 증명 볼트](#credential-vault)를 참고하세요.

### 마스킹(Masking)

선택한 Core 자격 증명을 `resources=`로 전달하세요. 마스킹 캡처는 파일 기반 핸들을 거부합니다. Core는 클라우드 값을 비공개로 유지하므로 프레임워크가 일반 텍스트 입력란에서 해당 값을 찾을 수 없습니다. 개별 Core 클라우드 핸들은 비밀번호 필드 감지에만 의존합니다.

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

마스킹은 선택적 기능이며 [제한 사항](mobilerun/core/credentials/README.md#limits)이 있습니다. `phone.screenshot()`은 항상 원본 화면을 반환합니다.

로컬 에이전트 애드온은 Mobilerun Cloud 계정이 필요하지 않지만, 호스팅 작업과 클라우드 리소스에는 계정이 필요합니다. 포함 할당량이 먼저 사용되며, 유료 대여에는 결제가 필요하고 사용량에 따라 허용된 초과 요금이 발생할 수 있습니다. `phone`을 사용하는 Python 코드 조각은 연결된 비동기 폰을 전제로 합니다. 오류가 발생해도 핸들이 정상적으로 닫히도록 비동기 컨텍스트 안에서 실행하세요.

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### 에이전트 작업

#### 로컬 에이전트

Framework는 `mobilerun agent run`(구 `mobilerun run`)을 제공합니다. 스마트폰 없이도 설치된 오퍼레이터 목록과 기본 옵션을 확인할 수 있습니다.

```sh
mobilerun plugins list
mobilerun agent run --help
```

[예제 echo 플러그인](mobilerun/addons/README.md#add-options-to-an-installed-operator)과 `emulator-5554`로 실행 중인 Android 에뮬레이터가 있다면 아래 명령을 시도해 보세요. 이 오퍼레이터는 `mobilerun-agents` 없이도 동작합니다.

```sh
mobilerun agent run --operator echo --help
mobilerun agent run "hello" --operator echo --uppercase --android -d emulator-5554
```

플러그인 옵션보다 먼저 `--operator NAME`을 지정하세요. CLI는 먼저 오퍼레이터를 선택한 뒤 해당 오퍼레이터의 옵션을 파싱합니다. 그렇지 않으면 첫 번째 파싱 단계에서 `-d` 같은 플러그인 값이 기기 옵션으로 오인될 수 있습니다.

`--operator`를 생략하면 `agent`라는 이름의 오퍼레이터가 선택됩니다. 호환되는 `mobilerun-agents` 애드온이 설치·구성되어 있으면 LLM 토큰이 소비될 수 있습니다.

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

마스킹은 각 오퍼레이터가 자체적으로 제어합니다. 민감한 데이터를 보내기 전에 선택한 오퍼레이터의 도움말을 확인하세요. 녹화를 끄려면 `--no-record`를 사용하세요. 이 명령은 응답 또는 실패 원인과 함께, 사용 가능한 경우 단계 수와 녹화 경로를 출력합니다. 성공은 stdout(종료 코드 0), 실패는 stderr(종료 코드 1)로 출력되며 Ctrl-C는 코드 130으로 종료됩니다.

아래 Python 예제는 구성된 `mobilerun-agents` 애드온을 사용합니다.

```python
from mobilerun_agents import MobilerunAgent
from mobilerun_core import LocalDevices


async def lookup_order(email: str) -> str:
    """Find the newest order for an email address."""
    return "A-17"


async with await LocalDevices().get("emulator-5554") as phone:
    agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type])

    task = await agent.run(device=phone, task="Open the newest order")
    result = await task.wait()
    print(result.message)
```

여러 실행을 나열하거나 조회하려면 `Tasks`를 사용하세요. 동일한 열린 폰과 구성된 에이전트를 사용합니다.

```python
from mobilerun import Tasks

tasks = Tasks(device=phone, agent=agent)
task = await tasks.run(task="Open the newest order")
```

전달한 항목은 모두 폰의 기본 동작에 추가됩니다. `phone.tap`처럼 개별 폰 동작을 지정하면 폰이 해당 동작만 수행하도록 제한할 수 있으며, 폰 객체 전체를 목록에 넣으면 모든 폰 동작을 사용할 수 있습니다. 사용자 함수는 데코레이터 없이 직접 전달하세요. 열려 있는 메일함이 있다면 같은 목록에 함께 넣을 수 있습니다.

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

구성된 모델은 LLM 토큰을 소비할 수 있습니다.

오프라인 작업 실행, Android 폰 연결 또는 자체 에이전트 루프 연동 방법은 [로컬 Tasks 가이드](tests/demos/LOCAL_TASKS.md)를 참고하세요. 오프라인 예제는 모델, 계정, 기기 없이 실행할 수 있습니다.

#### 호스팅 에이전트

원하는 결과를 설명하는 것만으로 AI 에이전트가 Android 폰이나 iPhone을 제어하도록 하세요. 호스팅 에이전트가 화면을 단계별로 탐색합니다.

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

`task trajectory`는 에이전트가 수행한 모든 단계를 보여 줍니다. `expect`는 조건이 충족되지 않으면 예외를 발생시킵니다. 자세한 내용은 [operators](mobilerun/core/operator/README.md)를 참고하세요.

`--model`로 [작업 모델](https://docs.mobilerun.ai/tasks#model-selection)(예: `--model mobilerun/mobile-agent-fast`)을 선택할 수 있습니다. 화면의 이미지를 해석해야 하는 작업에는 `--vision`을 추가하세요. 작업을 주기적으로 반복 실행하려면 [Cloud routine](https://docs.mobilerun.ai/routines)의 단계로 추가하세요. 에이전트 단계는 실행할 때마다 모델을 사용하지만, [매크로 재생](#macros)은 모델 없이 녹화된 기기 동작을 반복합니다.

### 전화번호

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

| 옵션 | CLI | 동작 |
| --- | --- | --- |
| 포함 할당량 우선 | `number create --plan included` | 포함 할당량을 먼저 사용하고 이후 대여. |
| 포함 할당량만 사용 | `number create --plan included_only` | 포함 할당량만 사용하며 대여하지 않음. |
| 대여 | `number create --plan rent` | 항상 대여. |
| 기존 ID | `number status NUMBER_ID` | 이미 보유한 번호 확인. |

플랜을 생략하면 서버 기본값이 적용됩니다.

기존 번호를 읽으려면 `numbers.get("NUMBER_ID")`를 사용하세요.
Core의 `PhoneNumbers.create()`는 비활성화되어 있습니다.
새 번호를 프로비저닝하려면 `mobilerun number create`를 사용하세요. 요금이 부과될 수 있습니다.

자세한 내용은 [numbers](mobilerun/core/phone_number/README.md)를 참고하세요.

### 메일함

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

로컬 오퍼레이터에서는 메일함 전체 또는 코드 조회 메서드만 선택할 수 있습니다. 컬렉션이 열려 있는 동안 오퍼레이터를 사용하세요.

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

| 옵션 | CLI | 동작 |
| --- | --- | --- |
| 포함 할당량 우선 | `mailbox create --plan included` | 포함 할당량을 먼저 사용하고 이후 대여. |
| 포함 할당량만 사용 | `mailbox create --plan included_only` | 포함 할당량만 사용하며 대여하지 않음. |
| 대여 | `mailbox create --plan rent` | 항상 대여. |
| 기존 ID | `mailbox status MAILBOX_ID` | 바인딩 전에 메일함 상태 확인. |

플랜을 생략하면 서버 기본값이 적용됩니다.

자세한 내용은 [리소스 어댑터](mobilerun/core/extensions/README.md#resources)를 참고하세요.

> [!NOTE]
> 결제가 필요한 경우 `mobilerun number create`가 결제 페이지를 열고 완료를 대기합니다(`--payment-timeout`).
> Framework 메일함 어댑터는 결제가 필요할 때 기본적으로 `PaymentRequired`를 발생시킵니다.
> Core의 `Mailboxes.create()`는 비활성화되어 있습니다. 새 메일함을 프로비저닝하려면 `mobilerun mailbox create`를 사용하세요. 요금이 부과될 수 있습니다.

### 프록시

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

CLI로 프록시를 생성한 뒤 Python에서 해당 Connect ID를 사용하세요.

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

| 옵션 | 생성 방법 | 실행 대상 |
| --- | --- | --- |
| 표준 레지덴셜 | `proxy create --type residential` | 클라우드 폰, 클라우드 폰 생성 |
| 전용 레지덴셜 | `proxy create --type dedicated_residential` | 클라우드 폰, 클라우드 폰 생성 |
| 모바일 | `proxy create --type mobile` | 클라우드 폰, 클라우드 폰 생성 |
| 기존 Connect ID | `ConnectProxyRef("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | 클라우드 폰, 클라우드 폰 생성 |
| 사용자 지정 SOCKS5 | `mobilerun.core.proxy.socks5_from_url(...)` | 클라우드 폰 |
| 사용자 지정 HTTP | `await phone.set_proxy(HttpProxy(...))` | 로컬 Android ADB |

자세한 내용은 [proxies](mobilerun/core/proxy/README.md)를 참고하세요.

### Webhooks

HTTPS 엔드포인트를 등록한 뒤 서명된 테스트 전송을 보냅니다.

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

일회성 서명 시크릿(`registration.secret`)을 안전하게 보관하세요. 자세한 내용은 [webhooks](mobilerun/core/webhooks/README.md)를 참고하세요.

### 워크스페이스

앱이나 파일을 한 번 업로드해 두면 여러 클라우드 폰에서 바로 사용할 수 있습니다. 아래의 APK와 `/sdcard` 경로는 Android 전용입니다.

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

자세한 내용은 [workspace](mobilerun/core/WORKSPACE.md)를 참고하세요.

### 자격 증명 볼트

로그인 정보를 클라우드 볼트에 저장합니다. 호스팅 에이전트는 실제 값이 아닌 참조만 전달받습니다.

```bash
mobilerun credentials save com.example.shop login
```

호스팅 작업은 요금이 부과될 수 있습니다. 클라우드 폰, 자격 증명, 작업에는 동일한 계정을 사용하세요. 이 예제는 소유자 UUID로 로그인 항목 하나를 선택합니다.

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

요청은 선택한 이름을 패키지별로 `credentials`에 그룹화합니다. 로컬 자격 증명이나 다른 리소스 종류 및 작업은 제출 전에 실패합니다.

| 소스 | 클래스 / CLI | 사용 가능 환경 | 선택 기준 |
| --- | --- | --- | --- |
| 클라우드 볼트 | `tools=[login]` / `credentials save` | 호스팅 작업 | 볼트 참조. |
| 비공개 로컬 파일 | `FileCredentials` / `credentials save --local` | Android Portal을 통한 로컬 입력 | 비공개 파일에 저장된 자격 증명. |
| 환경 변수 | `EnvCredentials` / `MOBILERUN_SECRET_` 변수 | Android Portal을 통한 로컬 입력 | 환경 변수로 제공되는 자격 증명. |

자세한 내용은 [credentials](mobilerun/core/credentials/README.md)를 참고하세요.

## 예제

Python 코드 조각은 최상위 `await`를 사용합니다. 별도 표시가 없는 한 `phone`은 연결된 비동기 클라우드 연결이며 [호스팅 리소스](#agent-tasks)와 동일하게 닫힙니다.

### 클라우드 에이전트를 활용한 모바일 QA

실기기에서 모바일 앱을 테스트할 때 AI 에이전트에게 사용자 여정과 기대 결과를 전달하세요. 이 E2E 테스트 예제는 Android용 AI 에이전트로 로그인하고, 티셔츠를 장바구니에 추가한 뒤, 장바구니에 상품 1개가 담겼는지 확인합니다.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

CLI는 앱을 설치하기 전에 확인을 요청합니다. 무인 설치에는 `--yes`를 사용하세요.

```python
from mobilerun import Workspace
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

async with (
    Devices() as devices,
    await devices.get("DEVICE_ID") as phone,
):
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

작업 및 스토리지는 포함 할당량을 먼저 사용한 뒤 선불 AI 크레딧과 허용된 유료 초과 사용량이 적용됩니다. 더 이상 필요하지 않은 업로드 앱은 삭제하세요.

### 모바일 스크래핑: 국가별 가격 확인

모바일 스크래핑으로 API가 없는 앱에서도 데이터를 수집할 수 있습니다. 여기서는 AI 폰 에이전트가 독일 스토어에서 가격을 읽고 상품명, 가격, 통화를 개별 필드로 반환합니다.

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

```python
from pydantic import BaseModel
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

class Price(BaseModel):
    product: str
    price: str
    currency: str

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:  # from `device cloud create`
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The phone keeps running until `mobilerun device cloud terminate DEVICE_ID`.
```

폰 사용 시간, 레지덴셜 트래픽, AI 사용량은 포함 할당량을 먼저 소진한 뒤 선불 잔액과 허용된 유료 초과 사용량이 적용됩니다.

### 새 전화번호로 회원가입

SMS 인증 코드를 수신하고 에이전트가 이를 입력하도록 합니다.

```bash
mobilerun number create --country US
```

회원가입 작업을 실행하기 **전에** 두 번째 터미널에서 코드 수신 대기를 시작하세요.

```bash
mobilerun number code NUMBER_ID
```

첫 번째 터미널로 돌아와 회원가입을 실행한 뒤, 두 번째 터미널에 출력된 코드를 입력합니다.

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import wait_for_code
from mobilerun_core import PhoneNumbers

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await wait_for_code(number, after=since)
    await agent.do(phone, f"Enter the code {code}")
```

전화번호는 포함 용량을 먼저 사용하거나 유료 결제가 필요하며, 작업은 포함 AI 크레딧을 먼저 사용한 뒤 선불 크레딧과 허용된 유료 초과 사용량이 적용됩니다.

### 프롬프트만으로 에이전트가 수행하는 작업

영상을 선택해 전체 실행 과정을 확인하세요.

**숙소 예약**

[![스마트폰에서 숙소를 검색하는 모바일 에이전트](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**트렌드 콘텐츠 찾기**

[![트렌드 콘텐츠를 찾는 Mobilerun](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Google Maps에서 비즈니스 리드 생성**

[![클라우드 기기에서 Google Maps로 비즈니스 리드를 생성하는 Mobilerun](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Function은 Mobilerun 플랫폼이 루틴 등으로 대신 실행해 주는, 타입이 지정된 단일 진입점을 가진 작은 Python 스크립트입니다. 아래 예제를 실행하려면 선택적 [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) 패키지를 기기 바인딩과 함께 설치하세요.

```bash
pip install 'mobilerun[functions]'
```

```python
from pydantic import BaseModel

from mobilerun_functions import script


class Input(BaseModel):
    name: str = "world"


class Output(BaseModel):
    message: str


@script
def main(input: Input) -> Output:
    return Output(message=f"Hello, {input.name}!")
```

스크립트는 `mobilerun_functions`에서만 임포트합니다. `@script`(Functions의 실행 진입점)와 `@tool`(이 프레임워크에서 에이전트가 호출할 수 있는 `Extension` 메서드)은 서로 분리되어 있습니다. `@tool`은 Function 진입점을 표시하지 않으며, Mobilerun 자체 코드도 `mobilerun_functions`를 임포트하지 않습니다.

## Mobilerun 확장

Mobilerun은 교체하거나 확장할 수 있는 작은 구성 요소들로 이루어져 있습니다.

### 도구 추가

확장(Extension)은 하나의 클래스입니다. `@tool` 메서드는 모두 오퍼레이터가 호출하고 매크로로 재생할 수 있는 도구가 됩니다.

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

자세한 내용은 [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension)를 참고하세요.

### 오퍼레이터 작성

오퍼레이터는 폰에서 작업이 실행되는 방식을 결정합니다. `_execute`를 구현하면 호출자는 `await TapOperator().do(phone, "tap")`으로 실행할 수 있습니다.

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
```

자세한 내용은 [operators](mobilerun/core/operator/README.md#build-your-own-operator)를 참고하세요.

### CLI 명령 배포

플러그인의 `pyproject.toml`에 [Click](https://click.palletsprojects.com) 명령을 엔트리 포인트로 등록하세요.

```toml
[project.entry-points."mobilerun.cli"]
hello = "example_plugin.cli:hello"
```

```python
# example_plugin/cli.py
import click

PLUGIN_API_VERSION = 1

@click.command()
def hello():
    click.echo("Hello from a plugin")
```

이제 `mobilerun hello`를 실행하면 인사말이 출력됩니다. 자세한 내용은 [plugins](mobilerun/addons/README.md#write-a-plugin)를 참고하세요.

## 설정

설정은 환경 변수로 관리합니다. 셸이나 CI에서 설정하세요.

| 변수 | 역할 | 기본값 |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Python 및 CI용 클라우드 API 키. | 저장된 로그인 |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose`, 또는 `debug`. | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | 설정, 자격 증명, 녹화, 매크로 저장 폴더. | 사용자 설정 폴더 |
| `MOBILERUN_CONFIG` | 다른 `config.yaml` 파일 경로. | 설정 폴더 내 `config.yaml` |
| `MOBILERUN_RUNS_DIR` | 녹화 파일 저장 위치. | 설정 폴더 내 `runs` |
| `MOBILERUN_MACRO_DIRECTORY` | 매크로 저장 위치. | 설정 폴더 내 `macros` |
| `MOBILERUN_MACRO_DELAY` | 매크로 재생 시 동작 간 대기 시간(초). | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | 로컬 자격 증명 파일. | 설정 폴더 내 `credentials.yaml` |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | 클라우드 작업 최대 대기 시간. | `1800` |

`DEVICE` 인자를 생략하려면 기본 기기를 저장하세요.

```bash
mobilerun device set-default DEVICE
```

프레임워크 자체는 어떤 텔레메트리 이벤트도 전송하지 않습니다. 자세한 내용은 [설정](mobilerun/config/README.md), [매크로 설정](mobilerun/macro/README.md), [텔레메트리](mobilerun/telemetry/README.md)를 참고하세요.

## 자주 묻는 질문

- **실제 스마트폰이 꼭 필요한가요?** 아니요. [로컬 Android 에뮬레이터](#local-phone)나 [AI 에이전트용 클라우드 폰](#cloud-phone-for-ai-agents)으로 시작할 수 있습니다.
- **Android와 iOS의 Computer Use는 동일하게 작동하나요?** 두 플랫폼 모두 동일한 디바이스 인터페이스를 사용하지만 지원하는 동작에는 차이가 있습니다. 실제 iPhone을 사용하려면 [기존 기기를 연결](#connect-your-own-phone)하거나 전용 클라우드 하드웨어를 선택하세요.
- **채팅 어시스턴트가 Android 및 iOS용 Computer Use 에이전트 역할을 하려면 어떻게 해야 하나요?** [MCP로 연결](#mcp-server-for-android-and-ios)하면 LLM이 프롬프트만으로 Android 폰이나 iPhone을 제어할 수 있습니다.
- **에이전트는 어디에서 실행되나요?** [에이전트 애드온](#agent-tasks)은 로컬에서 실행되며, 호스팅 작업은 Mobilerun Cloud에서 실행되므로 클라우드 계정이 필요합니다.
- **무료인가요?** 프레임워크는 [MIT 라이선스](#license)로 제공됩니다. 로컬 기기 스크립트에는 모델이나 클라우드 키가 필요하지 않습니다. 클라우드 폰과 호스팅 작업은 포함 크레딧을 먼저 사용한 뒤 선불 크레딧과 허용된 유료 초과 사용량이 적용됩니다.

## 문서

| 가이드 | 레퍼런스 |
| --- | --- |
| [프레임워크 빠른 시작](https://docs.mobilerun.ai/framework/quickstart) | [SDK 레퍼런스](https://docs.mobilerun.ai/framework/sdk/reference) |
| [클라우드 빠른 시작](https://docs.mobilerun.ai/quickstart) | [CLI 가이드](mobilerun/cli/README.md) |
| [디바이스 설정](https://docs.mobilerun.ai/framework/guides/device-setup) | [패키지 맵](mobilerun/README.md) · [변경 로그](CHANGELOG.md) |

## 피드백 및 커뮤니티

어떤 모바일 워크플로가 잘 작동했고 어떤 점이 불편했는지 피드백을 환영합니다. 버그 제보나 기능 제안은 [GitHub Issues](https://github.com/droidrun/mobilerun/issues)에 남겨 주시고, [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy), 또는 [X](https://x.com/mobilerun_ai)에서 대화에 참여하세요.

## 기여하기

개발 환경 설정, 테스트 및 보안 검사(`bandit -r mobilerun`, `safety scan`)는 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

## 라이선스

Mobilerun은 [MIT License](LICENSE)로 라이선스가 부여됩니다.
