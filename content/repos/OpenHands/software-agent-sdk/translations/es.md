<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

El OpenHands Software Agent SDK proporciona APIs de Python, TypeScript y REST para **construir agentes que trabajan con código**.

Puedes usar el OpenHands Software Agent SDK para:
* Tareas puntuales, como crear un README para tu repositorio
* Tareas de mantenimiento rutinarias, como actualizar dependencias
* Tareas complejas que involucran múltiples agentes, como refactorizaciones y reescrituras

De manera importante, los agentes pueden usar la máquina local como su espacio de trabajo o ejecutarse dentro de espacios de trabajo efímeros (por ejemplo, en Docker o Kubernetes) mediante el Agent Server.

Incluso puedes usar el SDK para crear nuevas experiencias de desarrollo: es el motor detrás de [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) y [OpenHands Cloud](https://github.com/OpenHands/OpenHands).

Comienza con algunos [ejemplos](https://docs.openhands.dev/sdk/guides/hello-world) o [consulta la documentación](https://docs.openhands.dev/sdk) para obtener más información.

## Inicio rápido

Así es como se ve construir con el SDK:

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

Para ver las instrucciones de instalación y configuración detallada, consulta la [Guía de inicio](https://docs.openhands.dev/sdk/getting-started).
Para desarrollo local desde este repositorio, ejecuta `make build` para instalar las dependencias del espacio de trabajo y los hooks de pre-commit.

## Límites del repositorio

Este repositorio contiene el SDK canónico de Python y la implementación del Agent Server, así como el [cliente TypeScript](clients/typescript/) compatible con navegadores. Gestiona agentes, herramientas, conversaciones, espacios de trabajo, eventos, la API REST/WebSocket y el acceso tipado del cliente a esa API. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) consume el cliente TypeScript como Agent Canvas, mientras que [`OpenHands/automation`](https://github.com/OpenHands/automation) gestiona la programación, webhooks, historial de ejecuciones y despacho. El SDK/Agent Server ejecuta las conversaciones despachadas por automation.

El flujo habitual es SDK/Agent Server → contrato OpenAPI → `clients/typescript` → Agent Canvas. El comportamiento del backend y los endpoints pertenecen a los paquetes del SDK de Python o del Agent Server; el acceso de cliente compatible con navegadores pertenece a `clients/typescript`, la interfaz de usuario a Agent Canvas y el comportamiento del ciclo de vida de automatización a `automation`.

## Documentación

Para obtener documentación detallada, tutoriales y referencia de la API, visita:

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

La documentación incluye:
- [Guía de inicio](https://docs.openhands.dev/sdk/getting-started) - Instalación y configuración
- [Arquitectura y conceptos fundamentales](https://docs.openhands.dev/sdk/arch/overview) - Agentes, herramientas, espacios de trabajo y más
- [Guías](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World, herramientas personalizadas, MCP, habilidades y más
- [Referencia de la API del Agent Server](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - Referencia de la API REST para el servidor de agentes remoto

## Ejemplos

El directorio `examples/` contiene ejemplos de uso completos:

- **SDK independiente** (`examples/01_standalone_sdk/`) - Uso básico de agentes, herramientas personalizadas y flujos de trabajo principales
- **Agent Server remoto** (`examples/02_remote_agent_server/`) - Arquitectura cliente-servidor y conexiones WebSocket
- **Flujos de trabajo de GitHub** (`examples/03_github_workflows/`) - Integración CI/CD y flujos automatizados
- **Habilidades y plugins** (`examples/05_skills_and_plugins/`) - Ejemplos de AgentSkills, plugins y marketplace

## Habilidades para herramientas modernas de paquetes

Si habilitas las habilidades públicas con `AgentContext(load_public_skills=True)`, el marketplace predeterminado `OpenHands/extensions` incluye, por ejemplo, habilidades para `uv` y `deno`.
Los agentes pueden adoptar automáticamente las guías actuales de gestión de paquetes para repositorios que usan marcadores como `uv.lock`, `deno.json`, `deno.jsonc` o `deno.lock`.

Consulta `examples/01_standalone_sdk/03_activate_skill.py` para ver un ejemplo mínimo que activa la carga de habilidades públicas.

## Contribuir

Para configuración de desarrollo, pruebas y pautas de contribución, consulta [DEVELOPMENT.md](DEVELOPMENT.md).

## Comunidad

- [Únete a Slack](https://openhands.dev/joinslack) - Conecta con la comunidad de OpenHands
- [Repositorio de GitHub](https://github.com/OpenHands/software-agent-sdk) - Código fuente e incidencias
- [Documentación](https://docs.openhands.dev/sdk) - Documentación completa

## Citar

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### Gracias a nuestros colaboradores

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

<hr>

### Con la confianza de ingenieros en

<div align="center">
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
  <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
  <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
  <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
  <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
  <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
  <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
  <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
  <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
  <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
  <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
</picture>
</div>
