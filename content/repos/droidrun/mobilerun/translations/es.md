<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun es un framework de código abierto para pruebas de aplicaciones móviles, QA y ejecución de agentes de IA en dispositivos Android e iOS reales.</strong><br>
  Proporciona a los agentes herramientas nativas móviles para inspeccionar el estado de la interfaz, entender capturas de pantalla, tocar, deslizar, escribir, planificar flujos de trabajo de varios pasos y devolver resultados a través de una CLI o una API de Python.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 Documentación</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - Da a la IA control nativo de teléfonos físicos y virtuales. | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun automatizando un teléfono con lenguaje natural" width="320">
</p>

- 🤖 Controla dispositivos Android e iOS con comandos en lenguaje natural
- 🔀 Usa modelos de OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter y compatibles con OpenAI
- 🧠 Ejecuta tareas directas o habilita el modo de razonamiento para automatizaciones complejas de varios pasos
- 💻 Automatiza desde la CLI, una interfaz de terminal, Docker o código Python
- 🐍 Extiende los agentes con herramientas personalizadas, salida estructurada, tarjetas de aplicaciones y credenciales
- 📸 Combina árboles de accesibilidad con capturas de pantalla para comprensión visual
- 🫆 Traza la ejecución con Arize Phoenix o Langfuse

Usa el framework cuando quieras ejecutar el agente en tu propia máquina. Usa [Mobilerun Cloud](https://cloud.mobilerun.ai) cuando quieras una solución lista para usar para tus teléfonos locales o teléfonos virtuales/físicos alojados en la nube, infraestructura gestionada y flujos de trabajo de dispositivos mediante API sin ejecutar el agente en tu máquina local. [Consulta nuestros resultados de benchmark](https://mobilerun.ai/benchmark).

## 🎯 Soporte de plataformas

| Objetivo | Soportado | Configuración |
| --- | :---: | --- |
| Dispositivo Android real | ✅ | `adb` o la aplicación [Portal](https://github.com/droidrun/mobilerun-portal) |
| Emulador de Android | ✅ | Emulador en ejecución (`adb`) |
| Dispositivo iOS real | ✅ | [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) por USB |
| Simulador de iOS | ✅ | Aplicación [iOS Portal](https://github.com/droidrun/ios-portal) |
| Android en [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Teléfonos alojados o los tuyos propios |
| iOS en [Mobilerun Cloud](https://mobilerun.ai) | ✅ | iPhones alojados o los tuyos propios |

## 📦 Instalación

> **Nota:** Python 3.14 no es compatible actualmente. Por favor usa Python `>=3.11,<3.14`.

Instala Mobilerun con [`uv`](https://docs.astral.sh/uv/):

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

La mayoría de los proveedores de LLM están incluidos por defecto. Para soporte de Anthropic, instala el extra opcional:

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 Inicio rápido

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

Antes de comenzar, asegúrate de tener instalado [ADB](https://developer.android.com/studio/releases/platform-tools) y un dispositivo Android con las opciones de desarrollador y la depuración USB habilitadas. Para iOS, configura [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) para un iPhone o la aplicación [iOS Portal](https://github.com/droidrun/ios-portal) para el simulador.

### 1. Instala el Portal en tu dispositivo

```bash
mobilerun setup
```

Esto instala la aplicación Mobilerun Portal, habilita su servicio de accesibilidad y prepara el dispositivo para el control local.

### 2. Verifica la conexión

```bash
mobilerun ping
```

Deberías ver la confirmación de que el Portal está instalado y accesible.

### 3. Configura tu proveedor de LLM

```bash
mobilerun configure
```

El asistente te guía para elegir un proveedor, un método de autenticación y un modelo. También puedes usar variables de entorno del proveedor como `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` o `MINIMAX_API_KEY`.

### 4. Ejecuta tu primer comando

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

Opciones útiles de ejecución:

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

Lee la [documentación completa del framework](https://docs.mobilerun.ai/framework/quickstart).

## ⚙️ Características

- **CLI:** Ejecuta tareas puntuales en lenguaje natural, inspecciona dispositivos, reproduce macros y depura desde la terminal.
- **API de Python:** Crea flujos de trabajo personalizados de automatización móvil con Python y usa herramientas personalizadas.
- **Soporte para Android e iOS:** Controla Android a través de la app Portal, iPhones mediante `mobilerun-ios` o el Simulador de iOS mediante la app iOS Portal.
- **Control basado en Portal:** Usa árboles de UI, capturas de pantalla, entrada de texto, gestos, lanzamiento de apps y estado del dispositivo desde el runtime de Portal.
- **Modo visión:** Envía capturas de pantalla al LLM con `--vision`, o usa control solo por capturas de pantalla con `--vision-only` (útil para apps que no tienen información del árbol de accesibilidad).
- **Modo razonamiento:** Usa `--reasoning` para planificación gestor-ejecutor en tareas más largas o complejas.
- **Trazado y telemetría:** Depura la ejecución con Arize Phoenix, Langfuse, trayectorias guardadas y registros detallados.
- **Salida estructurada:** Devuelve datos estructurados desde flujos de trabajo móviles.
- **Tarjetas de aplicaciones y herramientas personalizadas:** Añade guías específicas de cada app para que el agente rinda mejor en tus casos de uso.
- **Docker:** Ejecuta Mobilerun en un contenedor para entornos locales reproducibles.

## ☁️ Framework vs Cloud

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| Ideal para | Ejecutar agentes localmente en tu propia máquina y dispositivos | Control de teléfonos locales listo para usar, dispositivos reales o virtuales alojados, flujos API y operaciones gestionadas de dispositivos |
| Entorno de ejecución | Tu máquina | Infraestructura gestionada por Mobilerun |
| Interfaz | CLI, Docker y API de Python | Panel de control, API REST, SDKs y dispositivos alojados |

Usa el framework cuando quieras control local completo del entorno de ejecución del agente. Usa [Mobilerun Cloud](https://cloud.mobilerun.ai) cuando quieras dispositivos gestionados, flujos de flotas o APIs en la nube sin ejecutar el agente localmente. Obtén más información en la [descripción general del framework](https://docs.mobilerun.ai/framework/overview) y en la [documentación de la nube](https://docs.mobilerun.ai).

### ¿Cuál debo elegir?

- Elige **Mobilerun Framework** para ejecución local de agentes y control a nivel de código.
- Elige **Mobilerun Cloud** para teléfonos gestionados, APIs y escala sin ejecutar agentes localmente.

### Tipos de dispositivos en la nube

| Tipo de dispositivo | Qué es | Ideal para |
| --- | --- | --- |
| Personal | Tu propio hardware conectado a Mobilerun Cloud | Automatización rápida en dispositivos que posees |
| Cloud Phone (Alojado) | Teléfono alojado en la nube disponible al instante | Automatización alojada escalable |
| Physical Phone (Alojado) | Hardware real, no emulado | QA y flujos que necesitan comportamiento de dispositivo real (sensores, cámara, notificaciones push, pagos) |

### Ejecutar un agente en un Cloud Phone

Pide a un agente que pruebe el flujo de bienvenida de tu aplicación: abrir la app, completar las pantallas iniciales, iniciar sesión con una cuenta de prueba y confirmar que carga la pantalla principal. Observa cada paso en vivo e inspecciona los resultados para diagnosticar fallos.

### Generar leads con Google Maps en un Cloud Phone

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun generando leads comerciales con Google Maps en un dispositivo en la nube" width="800">
</a>

## 🧩 Skill para agentes

Dale a Claude Code, Codex u otro agente de programación control directo de dispositivos Android e iOS con la skill [mobile-harness](https://github.com/droidrun/mobile-harness). Copia y pega esto en tu agente:

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

La skill enseña al agente a controlar dispositivos locales (ADB, Portal, iPhones, Simulador de iOS) y teléfonos de Mobilerun Cloud.

## 🎬 Videos de demostración

### Reservar alojamiento desde un prompt

Muestra navegación de varios pasos, entrada de texto y razonamiento sobre el estado de la app mientras Mobilerun busca alojamiento.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun reservando alojamiento desde un prompt" width="800">
</a>

### Encontrar contenido en tendencia

Muestra navegación, uso de aplicaciones y extracción de resultados a partir de una tarea en lenguaje natural.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun encontrando contenido en tendencia desde un prompt" width="800">
</a>

## 💡 Casos de uso de ejemplo

- QA de aplicaciones móviles y pruebas de regresión
- Flujos guiados para usuarios no técnicos
- Automatización de tareas repetitivas en dispositivos móviles
- Automatización basada en eventos mediante programaciones, notificaciones o activadores personalizados
- Extracción de datos desde aplicaciones móviles nativas
- Pruebas del mismo flujo en muchos dispositivos y versiones de SO en paralelo

## 🌐 Parte de Mobilerun

Mobilerun es una pieza de un conjunto de herramientas para controlar teléfonos reales con agentes de IA:

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**: la aplicación Android que te permite controlar y automatizar tu teléfono.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**: conecta un iPhone por USB, ya sea a este framework (`--local`) o a Mobilerun Cloud.
- **[iOS Portal](https://github.com/droidrun/ios-portal)**: la aplicación iOS que permite al framework controlar el Simulador de iOS.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**: una skill para agentes que permite a Claude Code, Codex y OpenClaw controlar dispositivos Android, iOS y teléfonos en la nube. Las tarjetas de aplicaciones enseñan al agente cómo funciona cada app, y la memoria compartida conserva lo aprendido entre tareas. Alcanza el 100% en AndroidWorld y el 98.34% en iOSWorld ([resultados de benchmark](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)**: teléfonos en la nube para agentes de IA. Teléfonos Android alojados e iPhones dedicados para probar y ejecutar tus agentes en dispositivos reales, con números de teléfono y buzones para que flujos completos como inicio de sesión y verificación funcionen en tus propias apps, dispositivos en múltiples regiones para pruebas localizadas y activadores programados y por eventos. Contrólalo mediante la API REST, los SDKs de [Python](https://github.com/droidrun/mobilerun-sdk-python) y [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript), o MCP, y observa cada paso en vivo.

## 📚 Documentación

- [Inicio rápido del framework](https://docs.mobilerun.ai/framework/quickstart)
- [Inicio rápido de Mobilerun Cloud](https://docs.mobilerun.ai/quickstart)
- [Configuración de dispositivos](https://docs.mobilerun.ai/framework/guides/device-setup)
- [Guía de la CLI](https://docs.mobilerun.ai/framework/guides/cli)
- [Referencia del SDK](https://docs.mobilerun.ai/framework/sdk/reference)
- [Herramientas personalizadas](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Arquitectura del agente](https://docs.mobilerun.ai/framework/concepts/architecture)
- [Salida estructurada](https://docs.mobilerun.ai/framework/features/structured-output)
- [Trazado](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 Contribuir

Las contribuciones son bienvenidas. No dudes en enviar un pull request o abrir un issue.

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT. Consulta [LICENSE](./LICENSE) para más detalles.

## Comprobaciones de seguridad

Para ayudar a detectar problemas de seguridad antes de enviar cambios, ejecuta:

```bash
bandit -r mobilerun
safety scan
```
