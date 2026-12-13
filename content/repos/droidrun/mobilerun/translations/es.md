<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Computer use para Android e iOS: dale un teléfono a un agente de IA.</h3>

<p>
  Un framework de código abierto de agentes móviles para teléfonos locales y en la nube.<br>
  Deja que un agente de IA navegue por cualquier app a partir de un objetivo en lenguaje natural: automatiza pruebas, registros y recopilación de datos.<br>
  Usa el servidor MCP para teléfonos Android e iOS desde un chat, o programa cada toque en Python.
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

[MCP](#mcp-server-for-android-and-ios) · [Conectar un teléfono](#connect-a-phone) · [Características](#features) · [Ejemplos](#examples) · [Extender Mobilerun](#extend-mobilerun) · [Documentación](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Un agente móvil de IA siguiendo una instrucción en lenguaje natural en la pantalla de un teléfono" width="320">

</div>

## ¿Qué hace un agente de uso de teléfonos?

Mobilerun es un framework de código abierto para controlar teléfonos Android y iPhone reales, en local o en la nube, diseñado desde el principio para agentes de IA. Dale a un agente un objetivo en lenguaje natural: abre la app, lee la pantalla y decide dónde tocar o qué escribir a continuación. Puede [probar un carrito de compras](#mobile-qa-with-a-cloud-agent) o [recopilar datos de apps sin API](#mobile-scraping-check-prices-by-country). La misma API de dispositivos también funciona sin un LLM: programa toques y escritura directamente, o guarda una ejecución exitosa como [macro](#macros) y reprodúcela.

Empieza con [un teléfono](#connect-a-phone) o ejecuta el mismo flujo de trabajo en una flota de dispositivos. Cada teléfono en la nube puede tener su propia identidad:

- Un [número de teléfono](#phone-numbers) y un [buzón de correo](#mailboxes) permiten al agente recibir códigos de verificación y [completar registros](#sign-up-with-a-fresh-phone-number).
- Las [credenciales guardadas](#credential-vault) permiten que un agente alojado vuelva a iniciar sesión sin incluir contraseñas en el prompt.
- Un [proxy](#proxies) asigna al teléfono una dirección IP en la región elegida, para que el agente pueda comparar precios de la misma app en distintos países.

## Instalación

```bash
pip install mobilerun
```

Requiere Python 3.11–3.13. En un proyecto uv: `uv add mobilerun`.

Para ejecutar un agente de IA local en tu teléfono, instala el [complemento `mobilerun-agents`](#agent-tasks). Proporciona `mobilerun agent run`, anteriormente `mobilerun run`.

## Servidor MCP para Android e iOS

Dale a Claude acceso a un teléfono mediante el servidor MCP alojado. Este comando configura Claude Code y muestra el paso de inicio de sesión:

```bash
mobilerun mcp install --agent claude-code
```

Luego pídele al agente: *«Abre Ajustes en el teléfono y activa el modo oscuro.»*

| Cliente | Configuración |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Para que Codex controle un teléfono Android o un iPhone, ejecuta `mobilerun mcp install --agent codex` y después `codex mcp login mobilerun`. El complemento de ChatGPT también funciona en Codex. |
| Cursor | `mobilerun mcp install --agent cursor`, o el [complemento de Mobilerun](https://cursor.directory/plugins/mobilerun) en Cursor Directory |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | [Dale acceso a un teléfono a ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db) con el complemento de Mobilerun. |

Añade `--project` para instalarlo solo en un proyecto. El servidor ejecuta teléfonos en [Mobilerun Cloud](https://cloud.mobilerun.ai); el uso de teléfono e IA consume primero los créditos incluidos y luego créditos prepago y el excedente de pago permitido. Consulta la [configuración de MCP](mobilerun/mcp/README.md).

### Agent skills para uso móvil

Instala las agent skills de Mobilerun en Claude Code, Codex, OpenCode o Cursor:

```bash
mobilerun skills install --all --agent claude-code
```

Para usar dispositivos móviles directamente desde un editor, consulta [mobile harness](https://github.com/droidrun/mobile-harness). Más información en [skills](mobilerun/skills/README.md).

## Conectar un teléfono

Para automatización local en Android, conecta un teléfono o inicia un emulador de Android. Para automatización en iPhone, conecta un iPhone por USB o utiliza un dispositivo en la nube. Los ejemplos posteriores usan un teléfono en la nube.

### Teléfono local

Inicia un emulador de Android. En la primera ejecución, `mobilerun device setup emulator-5554` instala Portal para que el agente pueda leer las etiquetas de la pantalla. Con el icono Settings visible:

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### Conectar tu propio teléfono

**Android por USB.** Activa la depuración USB, conecta el teléfono y acepta el aviso de depuración. Ejecuta `mobilerun device list` para obtener su número de serie. Reemplaza `SERIAL` por ese valor; para leer etiquetas de pantalla, ejecuta `mobilerun device setup SERIAL` una vez.

```python
phone = Mobilerun().connect("SERIAL")
```

**Android por Wi-Fi (ADB).** Activa la depuración inalámbrica en el teléfono. Para el primer emparejamiento, elige **Emparejar dispositivo con código de emparejamiento** e introduce el código cuando ADB lo solicite. Después conéctate usando la dirección de la pantalla principal de depuración inalámbrica; su puerto es distinto del puerto de emparejamiento.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android por Portal HTTP.** Activa el servidor HTTP en la app Android Portal. En una red de confianza, usa la dirección del teléfono y el token obligatorio que aparece en la pantalla principal de Portal:

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iPhone por iOS Portal.** Conecta el iPhone por USB e inicia [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) con `mobilerun-ios --local UDID`. Conéctate al endpoint local siguiente. Para un iOS Simulator que ejecute Portal, usa en su lugar el puerto `6643`.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### Teléfono en la nube para agentes de IA

Empieza con un teléfono en la nube para agentes de IA y añade más según lo necesites sin mantener una granja de dispositivos.

**1. Iniciar sesión**

```bash
mobilerun account login
```

**2. Crear un teléfono**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Se puede reutilizar un ID de proxy Connect existente en lugar de crear uno nuevo; `mobilerun proxy list` muestra los proxies disponibles. La creación de un teléfono en la nube requiere un ID de proxy Connect, no una URL de proxy personalizada.

Ejecuta `create` de nuevo por cada teléfono adicional para formar una flota de dispositivos.

El tiempo de teléfono y el tráfico residencial consumen primero las cuotas incluidas y después los saldos prepago y el excedente de pago permitido.

**3. Conectarse a él**

Configura [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys) y conéctate por ID. Las acciones disponibles dependen del teléfono y del backend:

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

Para controlar varios teléfonos, conéctate a cada ID:

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

La CLI acepta el mismo ID: `mobilerun device input tap 100 200 DEVICE_ID`.

**4. Detener o eliminar**

| Objetivo | Comando |
| --- | --- |
| Detener Cloud Android y conservar sus datos | `mobilerun device cloud stop DEVICE_ID` |
| Eliminar el teléfono y sus datos | `mobilerun device cloud terminate DEVICE_ID` |

Más información en la [guía de dispositivos en la nube](https://docs.mobilerun.ai/cloud-devices).
Después de eliminar el teléfono, libera el proxy solo si fue creado para este ejemplo y ya no se utiliza: `mobilerun proxy release PROXY_ID`. Nunca liberes un proxy reutilizado.

## Características

Los ejemplos utilizan un teléfono en la nube conectado. `DEVICE` es su ID de teléfono en la nube. Las capacidades varían según el dispositivo y el backend; los ejemplos específicos de Android se indican a continuación.

| Característica | Qué hace |
| --- | --- |
| [Control](#control) | Tocar, escribir, desplazarse, abrir apps, tomar capturas y leer la pantalla. |
| [Grabaciones](#recordings) | Guardar cada acción de una ejecución con capturas antes y después. |
| [Macros](#macros) | Reproducir una ejecución grabada sin un LLM. |
| [Credenciales](#credentials) | Escribir una contraseña guardada por nombre; el valor queda fuera del script. |
| [Enmascaramiento](#masking) | Ocultar secretos guardados en vistas de pantalla y grabaciones. |
| [Tareas de agente](#agent-tasks) | Un agente local o alojado completa un objetivo escrito en lenguaje natural. |
| [Números de teléfono](#phone-numbers) y [buzones](#mailboxes) | Recibir códigos de verificación. |
| [Proxies](#proxies) | Asignar una dirección IP y un país a un teléfono en la nube. |
| [Webhooks](#webhooks) | Enviar resultados de tareas a un backend. |
| [Workspace](#workspace) | Mantener apps y archivos listos para teléfonos en la nube. |
| [Bóveda de credenciales](#credential-vault) | Permitir que agentes alojados inicien sesión sin ver la contraseña. |

### Control

El paquete de ajustes mostrado abajo es específico de Android:

```python
phone.start_app("com.android.settings")
phone.tap_text("Network")
phone.type("hello")
phone.scroll("down")
phone.key("back")
image = phone.screenshot()
```

Cada acción también existe como comando de CLI:

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` localiza elementos por su etiqueta visible, de modo que los scripts siguen funcionando en distintos tamaños de pantalla. Consulta la lista completa en la [referencia del SDK](https://docs.mobilerun.ai/framework/sdk/reference) y en la [guía de CLI](mobilerun/cli/README.md).

> [!NOTE]
> Las grabaciones, macros, credenciales y enmascaramiento utilizan la API asíncrona. Los ejemplos siguientes emplean `await` de nivel superior: ejecútalos en un notebook o con `python -m asyncio`. Para los fragmentos que usan `phone`, mantén abierta una conexión asíncrona con `async with`, como se muestra más abajo en recursos alojados.

### Grabaciones

Graba las acciones del dispositivo una sola vez para crear una [macro](#macros) reutilizable. El grabador captura las acciones realizadas mediante el manejador conectado `phone`:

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

`ScreenRecording` guarda cada acción junto con la pantalla anterior y posterior. `ActionRecording` guarda solo las acciones. Consulta [runs](mobilerun/core/runs/README.md).

### Macros

Convierte una grabación en una macro:

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

Devuelve el teléfono a la pantalla inicial y reprodúcela. Sin LLM ni tokens:

```bash
mobilerun macro replay open-settings DEVICE
```

Revisa las acciones grabadas antes de reproducirlas o compartirlas. Consulta [macros](mobilerun/macro/README.md).

### Credenciales

Guarda un inicio de sesión en un [`credentials.yaml` privado](mobilerun/core/credentials/README.md), enfoca el campo de contraseña y escríbelo por nombre. Con core 2.0, `type_secret` requiere un backend Android Portal; no es compatible con todos los teléfonos:

```python
from mobilerun.core.credentials import FileCredentials

vault = FileCredentials("credentials.yaml", device=phone)
await vault.type_secret("login")
```

Para inicios de sesión de apps, usa `FileCredentials` con un archivo local privado YAML/JSON (`chmod 600` en POSIX) o `EnvCredentials` para variables de entorno con prefijo `MOBILERUN_SECRET_`. Usa [CloudCredentials](#credential-vault) para tareas de agentes alojados: reciben referencias a la bóveda, no valores de archivos locales ni de variables de entorno. Estas credenciales de app son independientes de la autenticación de proxy.

### Enmascaramiento

Pasa la bóveda a una vista de pantalla o grabación y establece `mask=True`. Los secretos guardados y los campos de contraseña se reemplazan en el texto de pantalla y se cubren en negro en las capturas:

```python
from mobilerun.core.credentials import FileCredentials
from mobilerun.core.screen import ScreenProvider

vault = FileCredentials("credentials.yaml", device=phone)
screen = ScreenProvider(phone, extensions=[vault], mask=True)
snapshot = await screen.observe(screenshot=True)
```

El enmascaramiento es opcional y tiene [límites](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` siempre devuelve la pantalla sin procesar.

El complemento de agente local no necesita una cuenta de Mobilerun Cloud. Las tareas alojadas y los recursos en la nube sí la requieren. Las cuotas incluidas se utilizan primero; los alquileres de pago requieren completar el pago y el uso puede generar excedentes de pago permitidos. Los fragmentos de Python que usan `phone` suponen un teléfono asíncrono conectado. Ejecútalos dentro de un contexto asíncrono para cerrar el manejador incluso ante errores:

```python
from mobilerun_core import AsyncMobilerun

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE_ID")
    # Run async phone examples here.
```

### Tareas de agente

#### Agente local

Los agentes LLM locales viven en el complemento `mobilerun-agents` (`pip install mobilerun-agents`). Proporciona `mobilerun agent run "goal"`, anteriormente `mobilerun run`. Próximamente llegará soporte para modelos de última generación como Claude y GPT operando el teléfono directamente.

#### Agente alojado

Deja que un agente de IA controle un teléfono Android o iPhone describiendo el resultado deseado. El agente alojado avanza pantalla por pantalla:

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

`task trajectory` muestra cada paso que dio el agente. `expect` lanza un error cuando no se cumple la condición. Consulta [operators](mobilerun/core/operator/README.md).

Elige un [modelo de tarea](https://docs.mobilerun.ai/tasks#model-selection) con `--model`, por ejemplo `--model mobilerun/mobile-agent-fast`. Añade `--vision` para tareas que necesiten interpretar imágenes en pantalla. Para volver a ejecutar una tarea de forma programada, añádela como paso en una [Cloud routine](https://docs.mobilerun.ai/routines). Un paso de agente usa un modelo en cada ejecución; la [reproducción de macros](#macros) repite acciones grabadas del dispositivo sin usar uno.

### Números de teléfono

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

| Opción | Python / CLI | Qué hace |
| --- | --- | --- |
| Incluido primero | `billing_preference="included"` / `--plan included` | Usa la cuota incluida y luego alquila. |
| Solo incluido | `billing_preference="included_only"` / `--plan included_only` | Usa solo la cuota incluida; nunca alquila. |
| Alquilar | `billing_preference="rent"` / `--plan rent` | Siempre alquila. |
| ID existente | `CloudPhoneNumber("NUMBER_ID")` / `number status NUMBER_ID` | Reutiliza un número existente (no se libera al salir). |

Si se omite la preferencia, se usa el valor predeterminado del servidor. Los números solo se adjuntan a teléfonos en la nube con telefonía.

Consulta [numbers](mobilerun/core/phone_number/README.md).

### Buzones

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

| Opción | Python / CLI | Qué hace |
| --- | --- | --- |
| Incluido primero | `billing_preference="included"` / `--plan included` | Usa la cuota incluida y luego alquila. |
| Solo incluido | `billing_preference="included_only"` / `--plan included_only` | Usa solo la cuota incluida; nunca alquila. |
| Alquilar | `billing_preference="rent"` / `--plan rent` | Siempre alquila. |
| ID existente | `CloudMailbox("MAILBOX_ID")` / `mailbox status MAILBOX_ID` | Reutiliza un buzón existente (no se libera al salir). |

Si se omite la preferencia, se usa el valor predeterminado del servidor.

Consulta [mailboxes](mobilerun/core/mailbox/README.md).

> [!NOTE]
> Un número o buzón fuera de la cuota incluida requiere pago. Pasa `checkout="browser"` para abrir la página de pago y esperar; sin ello, la creación lanza `PaymentRequired`.

### Proxies

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Crea un proxy residencial estándar desde Python. El ID de Connect devuelto puede usarse al crear un teléfono en la nube:

```python
from mobilerun.core.proxy import CloudRotatingProxy

proxy = await CloudRotatingProxy(country="US")
print(proxy.id)
# Use the proxy while it is needed.
```

| Opción | Crear con | Se ejecuta en |
| --- | --- | --- |
| Residencial estándar | `await CloudRotatingProxy(country="US")` / `proxy create --type residential` | Teléfono en la nube; creación de teléfonos en la nube |
| Residencial dedicado | `await CloudFixedProxy(country="US")` / `proxy create --type dedicated_residential` | Teléfono en la nube; creación de teléfonos en la nube |
| Móvil | `proxy create --type mobile` | Teléfono en la nube; creación de teléfonos en la nube |
| ID de Connect existente | `CloudRotatingProxy("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Teléfono en la nube; creación de teléfonos en la nube |
| SOCKS5 personalizado | `CloudSocks5Proxy.from_url(...)` | Teléfono en la nube |
| HTTP personalizado | `await phone.set_proxy(HttpProxy(...))` | Android ADB local |

Consulta [proxies](mobilerun/core/proxy/README.md).

### Webhooks

Registra un endpoint HTTPS y luego envía una entrega de prueba firmada:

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

Guarda el secreto de firma de un solo uso (`registration.secret`) de forma segura. Consulta [webhooks](mobilerun/core/webhooks/README.md).

### Workspace

Sube una app o un archivo una sola vez para tenerlos disponibles en todos los teléfonos en la nube. El APK y el destino `/sdcard` siguientes son específicos de Android:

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

Consulta [workspace](mobilerun/core/WORKSPACE.md).

### Bóveda de credenciales

Guarda un inicio de sesión en la bóveda en la nube. Los agentes alojados reciben una referencia a él, nunca el valor:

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

| Origen | Clase / CLI | Funciona con | Cuándo elegirlo |
| --- | --- | --- | --- |
| Bóveda en la nube | `CloudCredentials` / `credentials save` | Tareas alojadas en la nube; escritura local vía Android Portal | Referencias gestionadas en bóveda. |
| Archivo local privado | `FileCredentials` / `credentials save --local` | Escritura local vía Android Portal | Credenciales almacenadas en un archivo privado. |
| Variables de entorno | `EnvCredentials` / variables `MOBILERUN_SECRET_` | Escritura local vía Android Portal | Credenciales suministradas por el entorno. |

Consulta [credentials](mobilerun/core/credentials/README.md).

## Ejemplos

Los fragmentos de Python usan `await` de nivel superior; salvo que se indique lo contrario, `phone` es una conexión asíncrona en la nube existente, cerrada como en [recursos alojados](#agent-tasks).

### QA móvil con un agente en la nube

Para pruebas de apps móviles en dispositivos reales, dale a un agente de IA un recorrido y un resultado esperado. Este ejemplo de prueba end-to-end utiliza un agente de IA para Android que inicia sesión, añade una camiseta al carrito y comprueba que el carrito contiene un artículo.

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

Las tareas y el almacenamiento utilizan primero las cuotas incluidas; después pueden aplicarse créditos prepago de IA y excedentes de pago permitidos; elimina la app subida cuando ya no sea necesaria.

### Scraping móvil: consultar precios por país

El scraping móvil permite recopilar datos de apps sin API. Aquí el agente móvil de IA lee un precio en la tienda alemana y devuelve el producto, el precio y la moneda en campos separados.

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

El tiempo de teléfono, el tráfico residencial y el uso de IA consumen primero las cuotas incluidas y después los saldos prepago y el excedente de pago permitido.

### Registrarse con un número de teléfono nuevo

Recibe un código SMS y deja que el agente lo introduzca.

```bash
mobilerun number create --country US
```

Inicia el listener de códigos en una segunda terminal **antes** de ejecutar la tarea de registro:

```bash
mobilerun number code NUMBER_ID
```

De vuelta en la primera terminal, ejecuta el registro y luego introduce el código impreso en la segunda terminal:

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

Los números utilizan primero la capacidad incluida o requieren pago; las tareas consumen créditos de IA incluidos, después créditos prepago y excedentes de pago permitidos; no es necesario adjuntar el número al teléfono para leer el código SMS.

### Qué hacen los agentes con un prompt

Selecciona un vídeo para ver el recorrido completo.

**Reservar alojamiento**

[![Un agente móvil buscando alojamiento en un teléfono](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Encontrar contenido en tendencia**

[![Mobilerun encontrando contenido en tendencia](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Generar clientes potenciales desde Google Maps**

[![Mobilerun generando clientes potenciales con Google Maps en un dispositivo en la nube](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Extender Mobilerun

Mobilerun está compuesto por pequeñas piezas que pueden reemplazarse o ampliarse.

### Añadir una herramienta

Una extensión es una clase. Cada método decorado con `@function` se convierte en una herramienta que los operadores pueden invocar y las macros pueden reproducir:

```python
from mobilerun.core.extensions import Extension, function

class Orders(Extension):
    default_name = "orders"

    @function
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

Consulta [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension).

### Escribir un operador

Un operador decide cómo se ejecuta una tarea en un teléfono. Implementa `_execute`; quienes lo llamen usarán `await TapOperator().do(phone, "tap")`:

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=device.info().device_id)
```

Consulta [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Publicar un comando de CLI

Registra un comando de [Click](https://click.palletsprojects.com) como punto de entrada en el `pyproject.toml` del complemento:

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

Ahora `mobilerun hello` muestra el saludo. Consulta [plugins](mobilerun/addons/README.md#write-a-plugin).

## Configuración

Los ajustes son variables de entorno. Defínelas en la shell o en CI:

| Variable | Efecto | Valor predeterminado |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Clave de API en la nube para Python y CI. | Inicio de sesión guardado |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose` o `debug`. | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | Carpeta para configuración, credenciales, grabaciones y macros. | Carpeta de configuración de usuario |
| `MOBILERUN_CONFIG` | Ruta a otro archivo `config.yaml`. | `config.yaml` en la carpeta de configuración |
| `MOBILERUN_RUNS_DIR` | Dónde se guardan las grabaciones. | `runs` en la carpeta de configuración |
| `MOBILERUN_MACRO_DIRECTORY` | Dónde se guardan las macros. | `macros` en la carpeta de configuración |
| `MOBILERUN_MACRO_DELAY` | Segundos entre acciones reproducidas de una macro. | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | Archivo local de credenciales. | `credentials.yaml` en la carpeta de configuración |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | Tiempo máximo de espera para una tarea en la nube. | `1800` |

Para omitir el argumento `DEVICE`, guarda un dispositivo predeterminado:

```bash
mobilerun device set-default DEVICE
```

El framework en sí no envía eventos de telemetría. Consulta [configuración](mobilerun/config/README.md), [ajustes de macros](mobilerun/macro/README.md) y [telemetría](mobilerun/telemetry/README.md).

## Preguntas frecuentes

- **¿Se necesita un teléfono físico?** No. Empieza con un [emulador de Android local](#local-phone) o un [teléfono en la nube para agentes de IA](#cloud-phone-for-ai-agents).
- **¿El computer use funciona igual en Android e iOS?** Ambas plataformas usan la misma interfaz de dispositivo, pero las acciones compatibles varían. Para un iPhone real, [conecta un dispositivo existente](#connect-your-own-phone) o elige hardware dedicado en la nube.
- **¿Cómo puede un asistente de chat actuar como agente de computer use para Android e iOS?** [Conéctalo por MCP](#mcp-server-for-android-and-ios) para permitir que un LLM controle un teléfono Android o iPhone a partir de un prompt.
- **¿Dónde se ejecuta el agente?** El [complemento de agente](#agent-tasks) se ejecuta en local; las tareas alojadas se ejecutan en Mobilerun Cloud y requieren una cuenta en la nube.
- **¿Es gratuito?** El framework cuenta con [licencia MIT](#license). Los scripts de dispositivos locales no requieren modelo ni clave en la nube. Los teléfonos en la nube y las tareas alojadas consumen primero los créditos incluidos y luego créditos prepago y excedentes de pago permitidos.

## Documentación

| Guías | Referencia |
| --- | --- |
| [Inicio rápido del framework](https://docs.mobilerun.ai/framework/quickstart) | [Referencia del SDK](https://docs.mobilerun.ai/framework/sdk/reference) |
| [Inicio rápido en la nube](https://docs.mobilerun.ai/quickstart) | [Guía de CLI](mobilerun/cli/README.md) |
| [Configuración de dispositivos](https://docs.mobilerun.ai/framework/guides/device-setup) | [Mapa de paquetes](mobilerun/README.md) · [Registro de cambios](CHANGELOG.md) |

## Comentarios y comunidad

Tus comentarios son muy bienvenidos: qué flujos móviles funcionaron y qué obstáculos encontraste. Informa de errores o sugiere funciones en [GitHub Issues](https://github.com/droidrun/mobilerun/issues), o únete a la conversación en [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) o [X](https://x.com/mobilerun_ai).

## Contribuir

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para la configuración del entorno de desarrollo, pruebas y comprobaciones de seguridad (`bandit -r mobilerun`, `safety scan`).

## Licencia

Mobilerun se distribuye bajo la [MIT License](LICENSE).
