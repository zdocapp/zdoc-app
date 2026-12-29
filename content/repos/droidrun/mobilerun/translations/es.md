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

Usa [`mobilerun agent run`](#agent-tasks) con cualquier operador instalado. El complemento `mobilerun-agents` proporciona el operador predeterminado.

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

Escanea el código QR o abre el enlace e introduce el código. El paso 2 compra un proxy residencial y un teléfono en la nube, así que aprueba el acceso completo o permisos que incluyan compras. Ejecuta `mobilerun account status` para comprobar la sesión guardada.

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

Los ejemplos utilizan un teléfono en la nube conectado salvo que se indique lo contrario. `DEVICE` es su ID de teléfono en la nube. Las capacidades varían según el dispositivo y el backend; los ejemplos específicos de Android se indican a continuación.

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

Este ejemplo usa un emulador de Android con Portal habilitado. Reemplaza `emulator-5554` por el número de serie de tu teléfono si es necesario.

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

La CLI también admite acciones directas sobre el dispositivo.

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` localiza elementos por su etiqueta visible, de modo que los scripts siguen funcionando en distintos tamaños de pantalla. Consulta la lista completa en la [referencia del SDK](https://docs.mobilerun.ai/framework/sdk/reference) y en la [guía de CLI](mobilerun/cli/README.md).

> [!NOTE]
> Las grabaciones, macros, credenciales y enmascaramiento utilizan la API asíncrona. Los ejemplos siguientes emplean `await` de nivel superior: ejecútalos en un notebook o con `python -m asyncio`. Para los fragmentos que usan `phone`, mantén abierta una conexión asíncrona con `async with`, como se muestra más abajo en recursos alojados.

### Actualización desde 1.0

Consulta la [tabla de migración a 2.0](CHANGELOG.md#upgrading-to-20). Esta versión requiere Core 3. Revisa tus complementos y versiones fijadas de dependencias antes de actualizar.
Los programas que importan `AsyncMobilerun` o `AsyncDevice` desde `mobilerun_core` siguen necesitando Core 2.
El ejemplo de grabación de abajo muestra cómo abrir un teléfono en la nube con Core 3.
Los resultados en la nube y de macros conservan el nombre de la clase del dispositivo en `ExecutionResult.device`.
Core 3 puede usar nombres de clase distintos para el mismo dispositivo. Lee `phone.id` para obtener el identificador real.
Los enlaces de Functions son [opcionales](#functions).

Cuando un recurso en la nube acepta `client=`, el cliente SDK proporcionado selecciona la cuenta y el endpoint.
Pasar `api_key=` o `base_url=` junto con él emite un `DeprecationWarning`, incluso si son cadenas vacías.
Omite esas anulaciones y cierra el cliente tú mismo al terminar.

### Grabaciones

Graba las acciones del dispositivo una sola vez para crear una [macro](#macros) reutilizable. El grabador captura las acciones realizadas mediante el manejador conectado `phone`:

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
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

Core requiere una app en primer plano conocida y un campo editable enfocado. Para una credencial local vinculada a un paquete, la app en primer plano debe coincidir con su paquete. Si alguna comprobación falla, Core se niega a escribir.

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

Mantén privados los archivos locales YAML o JSON (`chmod 600` en POSIX). Para agentes alojados, consulta la [bóveda de credenciales](#credential-vault).

### Enmascaramiento

Pasa las credenciales de Core seleccionadas en `resources=`. La captura enmascarada rechaza los manejadores respaldados por archivos. Core mantiene privados los valores en la nube, por lo que el framework no puede encontrarlos en campos de texto normales. Los manejadores individuales en la nube de Core dependen únicamente de la detección de campos de contraseña.

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

El enmascaramiento es opcional y tiene [límites](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` siempre devuelve la pantalla sin procesar.

El complemento de agente local no necesita una cuenta de Mobilerun Cloud. Las tareas alojadas y los recursos en la nube sí la requieren. Las cuotas incluidas se utilizan primero; los alquileres de pago requieren completar el pago y el uso puede generar excedentes de pago permitidos. Los fragmentos de Python que usan `phone` suponen un teléfono asíncrono conectado. Ejecútalos dentro de un contexto asíncrono para cerrar el manejador incluso ante errores:

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### Tareas de agente

#### Agente local

El Framework proporciona `mobilerun agent run` (anteriormente `mobilerun run`). Lista los operadores instalados e inspecciona las opciones predeterminadas sin usar un teléfono.

```sh
mobilerun plugins list
mobilerun agent run --help
```

Con el [plugin de ejemplo echo](mobilerun/addons/README.md#add-options-to-an-installed-operator) y un emulador de Android ejecutándose como `emulator-5554`, prueba lo siguiente. Este operador funciona sin `mobilerun-agents`.

```sh
mobilerun agent run --operator echo --help
mobilerun agent run "hello" --operator echo --uppercase --android -d emulator-5554
```

Coloca `--operator NAME` antes de las opciones del plugin. La CLI primero selecciona el operador y luego analiza sus opciones. De lo contrario, un valor del plugin como `-d` podría confundirse con una opción de dispositivo durante la primera pasada.

Omite `--operator` para seleccionar el operador llamado `agent`. Con un complemento `mobilerun-agents` compatible instalado y configurado, esto puede consumir tokens de LLM.

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

Cada operador controla su propio enmascaramiento. Revisa la ayuda del operador seleccionado antes de enviar datos sensibles. Usa `--no-record` para desactivar la grabación. El comando imprime la respuesta o el motivo del fallo, además del número de pasos y la ruta de grabación cuando están disponibles. El éxito se escribe en stdout (código 0) y el fallo en stderr (código 1). Ctrl-C sale con el código 130.

El siguiente ejemplo de Python utiliza el complemento `mobilerun-agents` configurado.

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

Usa `Tasks` cuando quieras listar o consultar varias ejecuciones. Con el mismo teléfono abierto y el agente configurado:

```python
from mobilerun import Tasks

tasks = Tasks(device=phone, agent=agent)
task = await tasks.run(task="Open the newest order")
```

Todo lo que pases se suma a las acciones estándar del teléfono. Indica acciones concretas del teléfono, como `phone.tap`, para limitarlo a esas acciones. Incluye el teléfono completo en la lista para darle todas sus acciones. Pasa tus funciones directamente sin decorador. Si tienes un buzón abierto, puedes incluirlo en la misma lista:

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

Un modelo configurado puede consumir tokens de LLM.

Prueba la [guía local de Tasks](tests/demos/LOCAL_TASKS.md) para ejecutar una tarea sin conexión, conectar un teléfono Android o integrar tu propio bucle de agente. El ejemplo sin conexión no necesita modelo, cuenta ni dispositivo.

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
from mobilerun_core import PhoneNumbers
from mobilerun.core.phone_number import wait_for_code

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    code = await wait_for_code(number)
# The number stays; release it with `mobilerun number release NUMBER_ID`.
```

| Opción | CLI | Qué hace |
| --- | --- | --- |
| Incluido primero | `number create --plan included` | Usa la cuota incluida y luego alquila. |
| Solo incluido | `number create --plan included_only` | Usa solo la cuota incluida; nunca alquila. |
| Alquilar | `number create --plan rent` | Siempre alquila. |
| ID existente | `number status NUMBER_ID` | Comprueba un número que ya tienes. |

Si se omite el plan, se usa el valor predeterminado del servidor.

Usa `numbers.get("NUMBER_ID")` para leer un número existente.
`PhoneNumbers.create()` de Core está deshabilitado.
Usa `mobilerun number create` para aprovisionar un número nuevo. Pueden aplicarse cargos.

Consulta [numbers](mobilerun/core/phone_number/README.md).

### Buzones

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

Para un operador local, selecciona un buzón o solo su método de obtención de códigos. Usa el operador mientras la colección esté abierta.

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

| Opción | CLI | Qué hace |
| --- | --- | --- |
| Incluido primero | `mailbox create --plan included` | Usa la cuota incluida y luego alquila. |
| Solo incluido | `mailbox create --plan included_only` | Usa solo la cuota incluida; nunca alquila. |
| Alquilar | `mailbox create --plan rent` | Siempre alquila. |
| ID existente | `mailbox status MAILBOX_ID` | Inspecciona un buzón antes de vincularlo. |

Si se omite el plan, se usa el valor predeterminado del servidor.

Consulta el [adaptador de recursos](mobilerun/core/extensions/README.md#resources).

> [!NOTE]
> Cuando se requiere pago, `mobilerun number create` abre la página de pago y espera (`--payment-timeout`).
> El adaptador de buzones del Framework lanza `PaymentRequired` de forma predeterminada cuando es necesario pagar.
> `Mailboxes.create()` de Core está deshabilitado. Usa `mobilerun mailbox create` para aprovisionar un buzón nuevo. Pueden aplicarse cargos.

### Proxies

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Crea el proxy con la CLI y luego usa su ID de Connect desde Python:

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

| Opción | Crear con | Se ejecuta en |
| --- | --- | --- |
| Residencial estándar | `proxy create --type residential` | Teléfono en la nube; creación de teléfonos en la nube |
| Residencial dedicado | `proxy create --type dedicated_residential` | Teléfono en la nube; creación de teléfonos en la nube |
| Móvil | `proxy create --type mobile` | Teléfono en la nube; creación de teléfonos en la nube |
| ID de Connect existente | `ConnectProxyRef("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Teléfono en la nube; creación de teléfonos en la nube |
| SOCKS5 personalizado | `mobilerun.core.proxy.socks5_from_url(...)` | Teléfono en la nube |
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

Las tareas alojadas pueden generar cargos. Usa la misma cuenta para el teléfono en la nube, la credencial y la tarea. Este ejemplo selecciona un inicio de sesión mediante su UUID de propietario.

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

La solicitud agrupa los nombres seleccionados por paquete en `credentials`. Las credenciales locales, otros tipos de recursos y operaciones fallan antes del envío.

| Origen | Clase / CLI | Funciona con | Cuándo elegirlo |
| --- | --- | --- | --- |
| Bóveda en la nube | `tools=[login]` / `credentials save` | Tareas alojadas | Referencias de bóveda. |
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

La CLI solicita confirmación antes de instalar la app. Usa `--yes` para instalaciones desatendidas.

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

Los números utilizan primero la capacidad incluida o requieren pago; las tareas consumen créditos de IA incluidos, después créditos prepago y excedentes de pago permitidos.

### Qué hacen los agentes con un prompt

Selecciona un vídeo para ver el recorrido completo.

**Reservar alojamiento**

[![Un agente móvil buscando alojamiento en un teléfono](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Encontrar contenido en tendencia**

[![Mobilerun encontrando contenido en tendencia](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Generar clientes potenciales desde Google Maps**

[![Mobilerun generando clientes potenciales con Google Maps en un dispositivo en la nube](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Una Function es un pequeño script de Python con un punto de entrada tipado que la plataforma Mobilerun ejecuta por ti, por ejemplo como rutina. Instala el paquete opcional [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) con sus enlaces de dispositivo para ejecutar el siguiente ejemplo.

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

Un script importa únicamente desde `mobilerun_functions`. `@script` (Functions, el punto de entrada que se ejecuta en cada ejecución) y `@tool` (este framework, un método de `Extension` invocable por agentes) son independientes: `@tool` nunca marca un punto de entrada de Function, y el código propio de Mobilerun nunca importa `mobilerun_functions`.

## Extender Mobilerun

Mobilerun está compuesto por pequeñas piezas que pueden reemplazarse o ampliarse.

### Añadir una herramienta

Una extensión es una clase. Cada método decorado con `@tool` se convierte en una herramienta que los operadores pueden invocar y las macros pueden reproducir:

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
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
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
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
