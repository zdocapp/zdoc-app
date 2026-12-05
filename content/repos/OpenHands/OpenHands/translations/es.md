<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>El centro de control autoalojado para desarrolladores de agentes de código y automatizaciones.</strong>
  </p>
  <p align="center">
    Ejecuta OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode o cualquier agente compatible con ACP en backends locales, remotos y en la nube.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">Inicio rápido</a> |
  <a href="./docs/README.md">Documentación</a> |
  <a href="./docs/SELF_HOSTING.md">Autoalojamiento</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">Agentes ACP</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">Automatizaciones</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Vista previa de automatización de Agent Canvas" width="100%">
</p>
<hr>

OpenHands Agent Canvas convierte a tus agentes de código en un equipo de ingeniería autoalojado y siempre activo. Es un centro de control para desarrolladores que permite iniciar conversaciones y automatizar tareas cotidianas, como generar informes que se publican en Slack o descomponer automáticamente issues de GitHub en tareas.

Por defecto se ejecuta localmente en tu máquina, pero puede conectarse a múltiples «backends de agentes», como agentes en contenedores Docker, máquinas virtuales o dentro de la infraestructura de tu empresa. También puedes optar por ejecutar agentes en OpenHands Cloud o en la infraestructura de OpenHands Enterprise.

Agent Canvas ejecuta el agente de código abierto OpenHands de forma inmediata, pero puede utilizar agentes de terceros como Claude Code, Codex, Gemini CLI, Pi y OpenCode.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**Autoalójalo a tu manera**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)              | Ejecuta agentes en local, en Docker, en máquinas virtuales o en cualquier lugar donde puedas ejecutar un backend de Agent Server         |
| [**Cambia entre distintos backends**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)              | Alterna entre agentes locales, remotos y en la nube sin perder el foco                                                                   |
| [**Crea automatizaciones**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)            | Crea automatizaciones y flujos de trabajo integrados con Slack, GitHub, Linear y más, de forma programada o mediante eventos webhook     |
| [**Intégralo con tus herramientas**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)   | Conecta tus automatizaciones con servicios externos como Slack, GitHub, Notion y otros para automatizar flujos de trabajo                |
| [**Trae tu propio modelo**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)           | Úsalo con cualquier LLM                                                                                                                  |
| [**Úsalo con cualquier agente**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                 | Úsalo con OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode o cualquier agente con Agent-Client Protocol (ACP).                        |

Si tienes preguntas o comentarios, abre un issue en GitHub o únete al [canal #proj-agent-canvas en Slack](https://openhands.dev/joinslack).

## Inicio rápido

Puedes instalar OpenHands para ejecutar agentes en cualquier equipo: en tu portátil, en un ordenador dedicado como un Mac Mini o en un servidor en la nube.

La forma más potente de ejecutar OpenHands es en un servidor en la nube. Esto permite que tus agentes sigan funcionando incluso cuando tu portátil está apagado y facilita activarlos desde servicios externos como Slack, GitHub y Datadog. Consulta [SELF_HOSTING.md](docs/SELF_HOSTING.md) para más detalles, especialmente sobre el endurecimiento de seguridad.

Cabe destacar que puedes ejecutar el backend en _múltiples entornos diferentes_ y cambiar entre ellos desde el mismo frontend de Agent Canvas. Por ejemplo, puedes compartir un Agent Server con tu equipo para revisiones de código y actualizaciones de dependencias, y mantener tus agentes personales corriendo en tu portátil.

### Opción 1: Sin sandbox

> [!WARNING]
> Esto ejecuta el agent-server directamente en la máquina donde lo instalas: ¡el agente tendrá acceso completo a tu sistema de archivos!

**Requisitos previos**: [Node.js](https://nodejs.org/) 24 o superior, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

El comando `agent-canvas` inicia por defecto toda la pila local. También puedes dividirlo si deseas ejecutar los componentes por separado:

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

Cuando el resumen de inicio muestre `Main UI: http://localhost:8000/`, abre [http://localhost:8000](http://localhost:8000).

### Opción 2: Con sandbox de Docker

Instala Docker Desktop en macOS/Windows, o Docker Engine/Docker Desktop en Linux.
Los usuarios de Windows pueden seguir el [inicio rápido en PowerShell](./README.windows.md).

Los pasos siguientes son para macOS y Linux. Un volumen con nombre de Docker almacena la configuración, los secretos y las conversaciones; los proyectos se montan en `/projects`.

**1. Prepara un espacio de trabajo**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

En **Linux Docker Engine**, el uid 10001 dentro del contenedor debe poder leer y escribir en el espacio de trabajo y sus archivos existentes. Concede acceso a ese usuario mediante los permisos de propiedad o ACL adecuados para tu sistema. Para un espacio de trabajo dedicado que no te importe compartir con todos los usuarios locales, esta es otra opción:

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

Estos comandos conceden acceso al espacio de trabajo a todos los usuarios del host. Mantenlo separado de `~/.openhands` y otros datos sensibles. Docker Desktop en macOS/Windows gestiona los permisos de bind-mount, por lo que estos comandos normalmente no son necesarios.

**2. Inicia Agent Canvas**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

Abre [http://localhost:8000/canvas](http://localhost:8000/canvas). Reutiliza `openhands-state` para conservar el estado al eliminar contenedores. Un volumen nuevo no contiene los datos existentes en `~/.openhands`; inspecciónalo o haz copias de seguridad con `docker volume inspect openhands-state`.

<details>
<summary>Solución de problemas de permisos en Linux y estado existente</summary>

Si el inicio informa de `Permission denied`, comprueba el acceso a la ruta indicada en el error. En hosts con SELinux, verifica si el bind mount necesita una etiqueta `:z` o `:Z`. Si montas un estado existente de `~/.openhands` en lugar del volumen con nombre, el uid 10001 necesita acceso a sus directorios, archivos de claves existentes y base de datos de automatizaciones. Concede acceso mediante propiedad o ACL manteniendo las claves privadas. Hacer que los directorios de estado sean escribibles por todos los usuarios puede permitir que otro usuario local reemplace la clave de sesión; no utilices permisos recursivos de escritura pública allí.

Conserva el usuario predeterminado del contenedor. Sobrescribirlo puede hacer inaccesible el directorio de configuración del navegador. Si cambias el usuario, configura un `XDG_CONFIG_HOME` con permisos de escritura y asegúrate de que los montajes de estado y espacio de trabajo sean accesibles.

</details>

> [!NOTE]
> El entrypoint detiene el contenedor con el código de salida 1 cuando el Agent Server deja de responder a su comprobación `/alive` durante unos 30 segundos, de modo que un fallo o bloqueo resulte visible en lugar de dejar un contenedor devolviendo 502 en cada solicitud.
> La recuperación automática requiere una política de reinicio: usa `--restart unless-stopped` en lugar de `--rm`, o `restart: unless-stopped` en Docker Compose.

El agente podrá acceder a cualquier proyecto ubicado bajo `PROJECTS_PATH`.

Cuando los registros del contenedor indiquen `All services started`, OpenHands estará listo. Abre [http://localhost:8000/canvas](http://localhost:8000/canvas).

### Opción 3: Con múltiples sandboxes de Docker

Ejecuta cada nueva conversación en su propio contenedor Docker, con su propio Agent Server y herramientas. Esto resulta útil para ejecutar varios agentes de forma concurrente. Canvas y el Agent Server externo se ejecutan en tu host y enrutan las solicitudes de conversación hacia los contenedores.

**Requisitos previos**: Node.js 24 o superior, `uv` y Docker Desktop (macOS) o Docker Engine/Desktop (Linux) en ejecución. El usuario que inicia Canvas debe poder ejecutar comandos `docker`.

**macOS / Linux:**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Abre [http://localhost:8000](http://localhost:8000) e inicia una nueva conversación. Las conversaciones locales existentes no se convierten. Cada contenedor monta el espacio de trabajo y el estado persistente de su conversación, por lo que los archivos del espacio de trabajo y el historial sobreviven al reemplazo del contenedor. Las conversaciones que usan el mismo espacio de trabajo del host siguen compartiendo esos archivos; elige directorios o worktrees separados para evitar ediciones en conflicto.

Esta configuración aísla la ejecución de las conversaciones; no traslada todo Canvas ni el servicio de automatización a un sandbox. Para Windows, consulta [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2).

### Opción 4: Desde el código fuente

> [!WARNING]
> Esto ejecuta el agent-server directamente en la máquina donde lo instalas: ¡el agente tendrá acceso completo a tu sistema de archivos!

**Requisitos previos**: [Node.js](https://nodejs.org/) 24 o superior, npm 11.12.1 (versión fijada en el repositorio), `uv` (para ejecutar el agent server mediante `uvx`)

Comprueba `npm --version` antes de resolver dependencias. El filtro de antigüedad de siete días (`npm install --min-release-age=7`) requiere npm >=11.10; las versiones anteriores no lo aplican. Usa `npm ci` para reproducir el archivo de bloqueo confirmado. Este requisito de npm es para la resolución de dependencias de colaboradores, no para instalar el paquete publicado de Canvas.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

Cuando el resumen de inicio muestre `Main UI: http://localhost:8000/`, abre [http://localhost:8000](http://localhost:8000).

---

### Siguientes pasos

1. Sigue la [guía de configuración inicial](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup) para elegir un agente, verificar tu backend, configurar un LLM y empezar a trabajar.
2. Opcionalmente, [configura perfiles de LLM adicionales](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles) o [añade otro backend](https://docs.openhands.dev/openhands/usage/agent-canvas/backends), como un Agent Server remoto u OpenHands Cloud.

Los listeners locales (`npx` / `npm run dev`) escuchan **únicamente en loopback** (`127.0.0.1`) para que la clave de sesión inyectada automáticamente no sea accesible desde otras máquinas de la red. Para escuchar en todas las interfaces, pasa `--host 0.0.0.0` (o configura `OH_BIND_HOST`); en ese caso la clave de sesión **no** se inyecta y la interfaz muestra la misma pantalla de introducción de clave API que `--public`. Un listener en loopback solo responde a nombres `Host` y `Origin` de loopback (protección contra DNS rebinding); para acceder mediante ngrok o un proxy inverso que reenvíe su nombre de host público, incluye ese nombre en `OH_ALLOWED_HOSTS` (separado por comas, p. ej. `OH_ALLOWED_HOSTS=abc.ngrok.app`).

Docker escucha en todas las interfaces del contenedor para que funcione la publicación de puertos, pero por defecto no inyecta su clave de sesión en el HTML. El inicio rápido anterior habilita explícitamente la inyección mientras publica el puerto del host solo en `127.0.0.1`. Si publicas Docker en una LAN o interfaz pública, omite `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` e introduce la clave API en la interfaz. Configura `LOCAL_BACKEND_API_KEY` con un valor seguro o consulta el valor generado con `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'`. Para instalaciones expuestas a Internet, sigue [autoalojamiento](./docs/SELF_HOSTING.md).

# Arquitectura

Agent Canvas funciona sobre el [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server), una API REST para ejecutar múltiples agentes en una misma máquina. Cada Agent Server corre en un host/puerto; Agent Canvas puede conectarse a múltiples Agent Servers y cambiar fácilmente entre ellos.

Puedes ejecutar un Agent Server en cualquier lugar:

- Directamente en tu portátil (¡ten cuidado!)
- En una máquina dedicada como un Mac Mini
- En una máquina virtual en la nube
- Dentro de OpenHands Cloud (nuestra oferta comercial)

El Agent Server suele combinarse con un [Automation Server](https://github.com/OpenHands/automation), que permite configurar agentes programados o activados por eventos.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### Límites entre repositorios

Agent Canvas forma parte de un sistema OpenHands multirrepositorio. Los cambios deben dirigirse al repositorio propietario del comportamiento:

| Repositorio                                                                       | Responsabilidad                                                                                               |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Frontend de Agent Canvas, centro de control orientado al usuario, selección de backend y orquestación local.  |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | SDK de Python, Agent Server, agentes, herramientas, conversaciones, espacios de trabajo, eventos y API canónica del servidor. |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Cliente TypeScript compatible con navegador para la API de Agent Server.                                      |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | Definiciones de automatizaciones, programación, webhooks, historial de ejecuciones y despacho.                |

La API de Agent Server la implementa el SDK y la consume Agent Canvas a través del cliente TypeScript. El servicio de automatización decide cuándo se ejecuta el trabajo y envía conversaciones al Agent Server/SDK, que decide qué se ejecuta. Consulta [`AGENTS.md`](./AGENTS.md) para conocer los límites específicos para colaboradores y la guía obligatoria de revisión de código.

## Más documentación

- [Índice de documentación](./docs/README.md)
- [Resumen de arquitectura](./docs/architecture.md)
- [Guía de desarrollo](./docs/DEVELOPMENT.md), incluida la [integración de componentes de Canvas en una aplicación anfitriona](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) (carga `@openhands/agent-canvas/styles.css` una vez junto a las importaciones de componentes)
- [Guía de autoalojamiento](./docs/SELF_HOSTING.md)
