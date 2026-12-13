<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Computer use для Android и iOS: дайте ИИ-агенту смартфон.</h3>

<p>
  Фреймворк с открытым исходным кодом для мобильных агентов на локальных и облачных смартфонах.<br>
  Позвольте ИИ-агенту управлять любым приложением по цели на естественном языке: автоматизируйте тестирование, регистрацию и сбор данных.<br>
  Используйте MCP-сервер для смартфонов Android и iOS прямо из чата или описывайте каждое нажатие в скриптах на Python.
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

[MCP](#mcp-server-for-android-and-ios) · [Подключить телефон](#connect-a-phone) · [Возможности](#features) · [Примеры](#examples) · [Расширение Mobilerun](#extend-mobilerun) · [Документация](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Мобильный ИИ-агент выполняет инструкцию на естественном языке на экране смартфона" width="320">

</div>

## Что умеет агент для управления смартфоном?

Mobilerun — это фреймворк с открытым исходным кодом для управления реальными смартфонами Android и iPhone, локально или в облаке, изначально созданный для ИИ-агентов. Поставьте агенту задачу на естественном языке: он откроет приложение, проанализирует экран и решит, куда нажать или что ввести дальше. Он может [протестировать корзину покупок](#mobile-qa-with-a-cloud-agent) или [собрать данные из приложений без API](#mobile-scraping-check-prices-by-country). Этот же API устройств работает и без LLM: пишите скрипты нажатий и ввода напрямую или сохраните успешный запуск в виде [макроса](#macros) и воспроизводите его повторно.

Начните с [одного телефона](#connect-a-phone) или запускайте один и тот же сценарий на целом парке устройств. У каждого облачного смартфона может быть собственная идентичность:

- [Номер телефона](#phone-numbers) и [почтовый ящик](#mailboxes) позволяют агенту получать коды подтверждения и [завершать регистрацию](#sign-up-with-a-fresh-phone-number).
- [Сохранённые учётные данные](#credential-vault) позволяют облачному агенту повторно входить в аккаунт без передачи пароля в промпте.
- [Прокси](#proxies) назначает смартфону IP-адрес в выбранном регионе, чтобы агент мог сравнивать цены одного и того же приложения в разных странах.

## Установка

```bash
pip install mobilerun
```

Требуется Python 3.11–3.13. В проекте uv: `uv add mobilerun`.

Чтобы запускать локального ИИ-агента на телефоне, установите [дополнение `mobilerun-agents`](#agent-tasks). Оно предоставляет команду `mobilerun agent run` (ранее `mobilerun run`).

## MCP-сервер для Android и iOS

Предоставьте Claude доступ к смартфону через размещённый MCP-сервер. Эта команда настроит Claude Code и выведет шаг авторизации:

```bash
mobilerun mcp install --agent claude-code
```

Затем попросите агента: *«Открой Настройки на телефоне и включи тёмную тему.»*

| Клиент | Настройка |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Чтобы Codex мог управлять смартфоном Android или iPhone, выполните `mobilerun mcp install --agent codex`, а затем `codex mcp login mobilerun`. Плагин ChatGPT также работает в Codex. |
| Cursor | `mobilerun mcp install --agent cursor` или [плагин Mobilerun](https://cursor.directory/plugins/mobilerun) в Cursor Directory |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | [Предоставьте ChatGPT доступ к телефону](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db) с помощью плагина Mobilerun. |

Добавьте `--project`, чтобы установить только для одного проекта. Сервер запускает смартфоны в [Mobilerun Cloud](https://cloud.mobilerun.ai); использование телефонов и ИИ сначала расходует включённые кредиты, затем предоплаченные кредиты и допустимый платный перерасход. Подробнее в [настройке MCP](mobilerun/mcp/README.md).

### Навыки агентов для работы с мобильными устройствами

Установите навыки агентов Mobilerun в Claude Code, Codex, OpenCode или Cursor:

```bash
mobilerun skills install --all --agent claude-code
```

Для управления мобильным устройством прямо из редактора см. [mobile harness](https://github.com/droidrun/mobile-harness). Подробнее в [skills](mobilerun/skills/README.md).

## Подключить телефон

Для локальной автоматизации Android подключите смартфон или запустите эмулятор Android. Для автоматизации iPhone подключите iPhone по USB или используйте облачное устройство. В последующих примерах используется облачный смартфон.

### Локальный телефон

Запустите эмулятор Android. При первом запуске команда `mobilerun device setup emulator-5554` установит Portal, чтобы агент мог считывать подписи элементов на экране. Когда значок Settings виден на экране:

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### Подключение собственного телефона

**Android по USB.** Включите отладку по USB, подключите телефон и подтвердите запрос на отладку. Выполните `mobilerun device list`, чтобы узнать серийный номер. Замените `SERIAL` на это значение; для чтения меток экрана один раз выполните `mobilerun device setup SERIAL`.

```python
phone = Mobilerun().connect("SERIAL")
```

**Android по Wi-Fi (ADB).** Включите беспроводную отладку на телефоне. При первом сопряжении выберите **Подключить устройство с помощью кода подключения** и введите код по запросу ADB. Затем подключитесь по адресу с главного экрана беспроводной отладки — его порт отличается от порта сопряжения.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android через Portal HTTP.** Включите HTTP-сервер в приложении Android Portal. В доверенной сети используйте адрес телефона и обязательный токен с главного экрана Portal:

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iPhone через iOS Portal.** Подключите iPhone по USB и запустите [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) командой `mobilerun-ios --local UDID`. Подключитесь к локальному адресу ниже. Для iOS Simulator с запущенным Portal используйте порт `6643`.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### Облачный смартфон для ИИ-агентов

Начните с одного облачного смартфона для ИИ-агентов и добавляйте устройства по мере необходимости, не обслуживая собственную ферму телефонов.

**1. Вход в аккаунт**

```bash
mobilerun account login
```

**2. Создание телефона**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Вместо создания нового можно повторно использовать существующий Connect proxy ID; список доступных прокси выводит команда `mobilerun proxy list`. Для создания облачного телефона требуется именно Connect proxy ID, а не произвольный URL прокси.

Повторите `create` для каждого дополнительного телефона, чтобы собрать парк устройств.

Время работы телефона и резидентный трафик сначала расходуют включённые лимиты, затем предоплаченный баланс и допустимый платный перерасход.

**3. Подключение к нему**

Задайте [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys), затем подключитесь по ID. Доступные действия зависят от устройства и бэкенда:

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

Чтобы управлять несколькими телефонами, подключитесь к каждому ID:

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

CLI принимает тот же ID: `mobilerun device input tap 100 200 DEVICE_ID`.

**4. Остановка или удаление**

| Цель | Команда |
| --- | --- |
| Остановить Cloud Android и сохранить данные | `mobilerun device cloud stop DEVICE_ID` |
| Удалить телефон и все его данные | `mobilerun device cloud terminate DEVICE_ID` |

Подробнее в [руководстве по облачным устройствам](https://docs.mobilerun.ai/cloud-devices).
После удаления телефона освобождайте прокси только если он был создан специально для этого примера и больше не используется: `mobilerun proxy release PROXY_ID`. Никогда не освобождайте повторно используемый прокси.

## Возможности

В примерах используется подключённый облачный телефон, где `DEVICE` — его ID. Возможности зависят от устройства и бэкенда; примеры, специфичные для Android, помечены ниже.

| Возможность | Назначение |
| --- | --- |
| [Управление](#control) | Нажатия, ввод текста, прокрутка, запуск приложений, скриншоты, чтение экрана. |
| [Записи](#recordings) | Сохранение каждого действия запуска со скриншотами до и после. |
| [Макросы](#macros) | Повторное воспроизведение записанного запуска без LLM. |
| [Учётные данные](#credentials) | Ввод сохранённого пароля по имени; само значение не попадает в скрипт. |
| [Маскирование](#masking) | Скрытие сохранённых секретов в представлениях экрана и записях. |
| [Задачи агента](#agent-tasks) | Локальный или облачный агент выполняет цель, заданную на естественном языке. |
| [Номера телефонов](#phone-numbers) и [почтовые ящики](#mailboxes) | Получение кодов подтверждения. |
| [Прокси](#proxies) | Назначение облачному телефону IP-адреса и страны. |
| [Вебхуки](#webhooks) | Отправка результатов задач на бэкенд. |
| [Рабочее пространство](#workspace) | Хранение приложений и файлов для облачных телефонов. |
| [Хранилище учётных данных](#credential-vault) | Вход облачных агентов в аккаунты без доступа к самим паролям. |

### Управление

Пакет настроек ниже специфичен для Android:

```python
phone.start_app("com.android.settings")
phone.tap_text("Network")
phone.type("hello")
phone.scroll("down")
phone.key("back")
image = phone.screenshot()
```

Каждое действие также доступно как команда CLI:

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` находит элемент по видимой подписи, поэтому скрипты продолжают работать на экранах разных размеров. Полный список см. в [справочнике SDK](https://docs.mobilerun.ai/framework/sdk/reference) и [руководстве по CLI](mobilerun/cli/README.md).

> [!NOTE]
> Записи, макросы, учётные данные и маскирование используют асинхронный API. В примерах ниже применяется верхнеуровневый `await`: запускайте их в ноутбуке или через `python -m asyncio`. Для фрагментов с `phone` держите асинхронное соединение открытым с помощью `async with`, как показано ниже в разделе облачных ресурсов.

### Записи

Запишите действия на устройстве один раз, чтобы создать переиспользуемый [макрос](#macros). Рекордер фиксирует все действия, выполненные через подключённый объект `phone`:

```python
from mobilerun_core import AsyncMobilerun
from mobilerun.core.runs import ScreenRecording

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE")
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` сохраняет каждое действие вместе с экраном до и после него. `ActionRecording` сохраняет только действия. См. [runs](mobilerun/core/runs/README.md).

### Макросы

Преобразуйте запись в макрос:

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

Верните телефон на стартовый экран и запустите воспроизведение. Без LLM и без расхода токенов:

```bash
mobilerun macro replay open-settings DEVICE
```

Проверьте записанные действия перед воспроизведением или публикацией. См. [macros](mobilerun/macro/README.md).

### Учётные данные

Сохраните данные входа в [приватном файле `credentials.yaml`](mobilerun/core/credentials/README.md), переведите фокус в поле пароля и введите его по имени. В core 2.0 метод `type_secret` требует бэкенда Android Portal и поддерживается не на всех телефонах:

```python
from mobilerun.core.credentials import FileCredentials

vault = FileCredentials("credentials.yaml", device=phone)
await vault.type_secret("login")
```

Для входа в приложения используйте `FileCredentials` для локального приватного файла YAML/JSON (`chmod 600` в POSIX) или `EnvCredentials` для переменных окружения с префиксом `MOBILERUN_SECRET_`. Для облачных задач агентов используйте [CloudCredentials](#credential-vault): они получают ссылки на хранилище, а не значения из локальных файлов или переменных окружения. Эти учётные данные приложений отделены от аутентификации прокси.

### Маскирование

Передайте хранилище в провайдер экрана или запись и задайте `mask=True`. Сохранённые секреты и поля паролей заменяются в тексте экрана и закрашиваются чёрным на скриншотах:

```python
from mobilerun.core.credentials import FileCredentials
from mobilerun.core.screen import ScreenProvider

vault = FileCredentials("credentials.yaml", device=phone)
screen = ScreenProvider(phone, extensions=[vault], mask=True)
snapshot = await screen.observe(screenshot=True)
```

Маскирование включается явно и имеет [ограничения](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` всегда возвращает исходный экран.

Для дополнения локального агента аккаунт Mobilerun Cloud не требуется, а для облачных задач и ресурсов — требуется. Сначала используются включённые лимиты; платная аренда требует оформления оплаты, а использование может повлечь допустимый платный перерасход. Фрагменты Python с `phone` предполагают наличие подключённого асинхронного телефона. Запускайте их в асинхронном контексте, чтобы соединение закрывалось даже при ошибках:

```python
from mobilerun_core import AsyncMobilerun

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE_ID")
    # Run async phone examples here.
```

### Задачи агента

#### Локальный агент

Локальные LLM-агенты находятся в дополнении `mobilerun-agents` (`pip install mobilerun-agents`). Оно предоставляет команду `mobilerun agent run "goal"` (ранее `mobilerun run`). Поддержка передовых моделей вроде Claude и GPT, работающих напрямую со смартфоном в роли оператора, появится в ближайшее время.

#### Облачный агент

Поручите ИИ-агенту управление смартфоном Android или iPhone, описав желаемый результат. Облачный агент самостоятельно пройдёт по экранам:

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

`task trajectory` показывает каждый шаг агента. `expect` выбрасывает исключение, если условие не выполнено. См. [operators](mobilerun/core/operator/README.md).

Выберите [модель задачи](https://docs.mobilerun.ai/tasks#model-selection) флагом `--model`, например `--model mobilerun/mobile-agent-fast`. Добавьте `--vision` для задач, требующих анализа изображений на экране. Чтобы запускать задачу по расписанию, добавьте её шагом в [Cloud routine](https://docs.mobilerun.ai/routines). Шаг агента вызывает модель при каждом запуске, тогда как [воспроизведение макроса](#macros) повторяет записанные действия без модели.

### Номера телефонов

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    print(number.phone_number)
    code = await number.wait_for_code()
# The owned number is released on exit.
```

| Вариант | Python / CLI | Описание |
| --- | --- | --- |
| Сначала включённый лимит | `billing_preference="included"` / `--plan included` | Сначала использует включённую квоту, затем арендует. |
| Только включённый лимит | `billing_preference="included_only"` / `--plan included_only` | Использует только включённую квоту; никогда не арендует. |
| Аренда | `billing_preference="rent"` / `--plan rent` | Всегда арендует. |
| Существующий ID | `CloudPhoneNumber("NUMBER_ID")` / `number status NUMBER_ID` | Повторно использует существующий номер (не освобождается при выходе). |

Если параметр не указан, используется настройка сервера по умолчанию. Номера привязываются только к облачным телефонам с поддержкой телефонии.

См. [numbers](mobilerun/core/phone_number/README.md).

### Почтовые ящики

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

```python
from mobilerun.core.mailbox import CloudMailbox

async with CloudMailbox() as mailbox:
    print(mailbox.address)
    code = await mailbox.wait_for_code()
# The owned mailbox is released on exit.
```

| Вариант | Python / CLI | Описание |
| --- | --- | --- |
| Сначала включённый лимит | `billing_preference="included"` / `--plan included` | Сначала использует включённую квоту, затем арендует. |
| Только включённый лимит | `billing_preference="included_only"` / `--plan included_only` | Использует только включённую квоту; никогда не арендует. |
| Аренда | `billing_preference="rent"` / `--plan rent` | Всегда арендует. |
| Существующий ID | `CloudMailbox("MAILBOX_ID")` / `mailbox status MAILBOX_ID` | Повторно использует существующий ящик (не освобождается при выходе). |

Если параметр не указан, используется настройка сервера по умолчанию.

См. [mailboxes](mobilerun/core/mailbox/README.md).

> [!NOTE]
> Номер или почтовый ящик сверх включённой квоты требуют оплаты. Передайте `checkout="browser"`, чтобы открыть страницу оплаты и дождаться завершения; без этого при создании возникнет исключение `PaymentRequired`.

### Прокси

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Создайте стандартный резидентный прокси из Python. Возвращённый Connect ID можно использовать при создании облачного телефона:

```python
from mobilerun.core.proxy import CloudRotatingProxy

proxy = await CloudRotatingProxy(country="US")
print(proxy.id)
# Use the proxy while it is needed.
```

| Вариант | Создание через | Работает на |
| --- | --- | --- |
| Стандартный резидентный | `await CloudRotatingProxy(country="US")` / `proxy create --type residential` | Облачный телефон; создание облачного телефона |
| Выделенный резидентный | `await CloudFixedProxy(country="US")` / `proxy create --type dedicated_residential` | Облачный телефон; создание облачного телефона |
| Мобильный | `proxy create --type mobile` | Облачный телефон; создание облачного телефона |
| Существующий Connect ID | `CloudRotatingProxy("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Облачный телефон; создание облачного телефона |
| Пользовательский SOCKS5 | `CloudSocks5Proxy.from_url(...)` | Облачный телефон |
| Пользовательский HTTP | `await phone.set_proxy(HttpProxy(...))` | Локальный Android ADB |

См. [proxies](mobilerun/core/proxy/README.md).

### Вебхуки

Зарегистрируйте HTTPS-эндпоинт и отправьте подписанное тестовое уведомление:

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

Надёжно сохраните одноразовый секрет подписи (`registration.secret`). См. [webhooks](mobilerun/core/webhooks/README.md).

### Рабочее пространство

Загрузите приложение или файл один раз, чтобы они были доступны на всех облачных телефонах. APK и путь `/sdcard` ниже специфичны для Android:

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

См. [workspace](mobilerun/core/WORKSPACE.md).

### Хранилище учётных данных

Сохраните данные входа в облачное хранилище. Облачные агенты получают только ссылку на запись, но не само значение:

```bash
mobilerun credentials save com.example.shop login
```

```python
from mobilerun.core.credentials import CloudCredentials
from mobilerun.core.operator.cloud import CloudAgentOperator

vault = CloudCredentials()
agent = CloudAgentOperator(extensions=[vault])
await agent.do(phone, "Sign in to the Shop app")
```

| Источник | Класс / CLI | Совместимость | Когда выбирать |
| --- | --- | --- | --- |
| Облачное хранилище | `CloudCredentials` / `credentials save` | Облачные задачи; локальный ввод через Android Portal | Управляемые ссылки на хранилище. |
| Приватный локальный файл | `FileCredentials` / `credentials save --local` | Локальный ввод через Android Portal | Учётные данные в приватном файле. |
| Переменные окружения | `EnvCredentials` / переменные `MOBILERUN_SECRET_` | Локальный ввод через Android Portal | Учётные данные из окружения. |

См. [credentials](mobilerun/core/credentials/README.md).

## Примеры

Фрагменты Python используют верхнеуровневый `await`; если не указано иное, `phone` — существующее асинхронное облачное подключение, закрываемое так же, как в разделе [облачных ресурсов](#agent-tasks).

### Мобильное QA с облачным агентом

Для тестирования мобильных приложений на реальных устройствах задайте ИИ-агенту сценарий и ожидаемый результат. Этот пример сквозного тестирования использует ИИ-агента для Android, чтобы войти в аккаунт, добавить футболку в корзину и проверить, что в корзине 1 товар.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

```python
from mobilerun import Workspace
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator

async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.install_app") as run:
    phone = await run.connect("DEVICE_ID")
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

Задачи и хранилище сначала расходуют включённые лимиты; затем могут применяться предоплаченные ИИ-кредиты и допустимый платный перерасход; удалите загруженное приложение, когда оно больше не нужно.

### Мобильный скрапинг: проверка цен по странам

Мобильный скрапинг позволяет собирать данные из приложений без API. В этом примере мобильный ИИ-агент считывает цену в немецком магазине и возвращает название товара, цену и валюту отдельными полями.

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
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.proxy import CloudRotatingProxy

class Price(BaseModel):
    product: str
    price: str
    currency: str

proxy = await CloudRotatingProxy(country="DE")
async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.create_cloud") as run:
    phone = await run.create_cloud(country="DE", plan="minute", proxy=proxy.as_device_proxy())
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The owned phone is terminated on exit.
```

Время работы телефона, резидентный трафик и использование ИИ сначала расходуют включённые лимиты, затем предоплаченный баланс и допустимый платный перерасход.

### Регистрация с новым номером телефона

Получите SMS-код и поручите агенту ввести его.

```bash
mobilerun number create --country US
```

Запустите ожидание кода во втором терминале **до** запуска задачи регистрации:

```bash
mobilerun number code NUMBER_ID
```

Вернитесь в первый терминал, запустите регистрацию и затем введите код, выведенный во втором терминале:

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await number.wait_for_code(after=since)
    await agent.do(phone, f"Enter the code {code}")
```

Номера сначала используют включённую квоту или требуют оплаты; задачи расходуют включённые ИИ-кредиты, затем предоплаченные кредиты и допустимый платный перерасход; для чтения SMS-кода привязывать номер к телефону не требуется.

### Что агенты делают по одному промпту

Выберите видео, чтобы посмотреть полную демонстрацию.

**Бронирование жилья**

[![Мобильный агент ищет жильё на смартфоне](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Поиск трендового контента**

[![Mobilerun находит трендовый контент](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Сбор бизнес-лидов из Google Maps**

[![Mobilerun собирает бизнес-лиды в Google Maps на облачном устройстве](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Расширение Mobilerun

Mobilerun состоит из небольших модулей, которые можно заменять или расширять.

### Добавление инструмента

Расширение представляет собой класс. Каждый метод с декоратором `@function` становится инструментом, который могут вызывать операторы и воспроизводить макросы:

```python
from mobilerun.core.extensions import Extension, function

class Orders(Extension):
    default_name = "orders"

    @function
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

См. [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension).

### Написание оператора

Оператор определяет, как задача выполняется на телефоне. Реализуйте `_execute`; вызывающая сторона использует `await TapOperator().do(phone, "tap")`:

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=device.info().device_id)
```

См. [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Публикация CLI-команды

Зарегистрируйте команду [Click](https://click.palletsprojects.com) как точку входа в `pyproject.toml` плагина:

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

Теперь команда `mobilerun hello` выводит приветствие. См. [plugins](mobilerun/addons/README.md#write-a-plugin).

## Настройки

Настройки задаются через переменные окружения в shell или CI:

| Переменная | Назначение | По умолчанию |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Облачный API-ключ для Python и CI. | Сохранённый вход |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose` или `debug`. | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | Каталог для конфигурации, учётных данных, записей и макросов. | Каталог конфигурации пользователя |
| `MOBILERUN_CONFIG` | Путь к другому `config.yaml`. | `config.yaml` в каталоге конфигурации |
| `MOBILERUN_RUNS_DIR` | Куда сохраняются записи. | `runs` в каталоге конфигурации |
| `MOBILERUN_MACRO_DIRECTORY` | Куда сохраняются макросы. | `macros` в каталоге конфигурации |
| `MOBILERUN_MACRO_DELAY` | Задержка в секундах между действиями макроса при воспроизведении. | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | Локальный файл учётных данных. | `credentials.yaml` в каталоге конфигурации |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | Таймаут ожидания облачной задачи. | `1800` |

Чтобы не указывать аргумент `DEVICE`, сохраните устройство по умолчанию:

```bash
mobilerun device set-default DEVICE
```

Сам фреймворк не отправляет события телеметрии. См. [конфигурацию](mobilerun/config/README.md), [настройки макросов](mobilerun/macro/README.md) и [телеметрию](mobilerun/telemetry/README.md).

## Частые вопросы

- **Нужен ли физический телефон?** Нет. Начните с [локального эмулятора Android](#local-phone) или [облачного смартфона для ИИ-агентов](#cloud-phone-for-ai-agents).
- **Работает ли computer use для Android и iOS одинаково?** Обе платформы используют один интерфейс устройства, но набор поддерживаемых действий различается. Для реального iPhone [подключите существующее устройство](#connect-your-own-phone) или выберите выделенное облачное оборудование.
- **Как использовать чат-ассистента в роли computer use агента для Android и iOS?** [Подключите его по MCP](#mcp-server-for-android-and-ios), чтобы LLM могла управлять смартфоном Android или iPhone по промпту.
- **Где выполняется агент?** [Дополнение агента](#agent-tasks) работает локально; облачные задачи выполняются в Mobilerun Cloud и требуют облачного аккаунта.
- **Это бесплатно?** Фреймворк распространяется по [лицензии MIT](#license). Для локальных скриптов не нужны ни модель, ни облачный ключ. Облачные телефоны и облачные задачи сначала расходуют включённые кредиты, затем предоплаченные кредиты и допустимый платный перерасход.

## Документация

| Руководства | Справочник |
| --- | --- |
| [Быстрый старт фреймворка](https://docs.mobilerun.ai/framework/quickstart) | [Справочник SDK](https://docs.mobilerun.ai/framework/sdk/reference) |
| [Быстрый старт в облаке](https://docs.mobilerun.ai/quickstart) | [Руководство по CLI](mobilerun/cli/README.md) |
| [Настройка устройств](https://docs.mobilerun.ai/framework/guides/device-setup) | [Карта пакетов](mobilerun/README.md) · [История изменений](CHANGELOG.md) |

## Обратная связь и сообщество

Мы будем рады обратной связи: какие сценарии на телефонах сработали хорошо, а что вызвало сложности. Сообщайте об ошибках и предлагайте функции в [GitHub Issues](https://github.com/droidrun/mobilerun/issues) или присоединяйтесь к обсуждению в [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) или [X](https://x.com/mobilerun_ai).

## Участие в разработке

Инструкции по настройке среды разработки, тестам и проверкам безопасности (`bandit -r mobilerun`, `safety scan`) приведены в [CONTRIBUTING.md](CONTRIBUTING.md).

## Лицензия

Mobilerun распространяется под лицензией [MIT License](LICENSE).
