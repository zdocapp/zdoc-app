<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Logotipo de Cognee" width="260">
  </a>

  <br />

  <p>Cognee: la plataforma de memoria de IA gratuita y de código abierto para agentes</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">Demo</a>
  .
  <a href="https://docs.cognee.ai/">Documentación</a>
  .
  <a href="https://cognee.ai">Saber más</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Unirse a Discord</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">Unirse a r/AIMemory</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">Plugins y complementos de la comunidad</a>
  </p>


  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="Forks de GitHub"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="Estrellas de GitHub"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="Commits de GitHub"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="Etiqueta de GitHub"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="Descargas"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Licencia"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Colaboradores"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="Patrocinar"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee es una plataforma de memoria de IA gratuita y de código abierto que ofrece a los agentes de IA memoria persistente a largo plazo entre sesiones. Convierte documentos, código y conversaciones en un grafo de conocimiento autoalojado que tus agentes pueden buscar y reutilizar.</p>

  <p><strong>Se ejecuta localmente de forma gratuita, sin clave de API.</strong><br />
  Utilizamos pequeños modelos gratuitos que usan tu CPU.</p>

  <p align="center">
  🌐 Este README también está disponible en:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-demo.gif" alt="Demo de Cognee" width="80%" />
</p>
</div>

📄 Lee el artículo de investigación: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic et al., 2025

## Cuándo usar Cognee

- **Construye un Cerebro de Empresa (Company Brain).** Incorpora documentación, conversaciones, tickets, código y trabajo de agentes a la memoria compartida. Ayuda a tu equipo y a tus agentes a conectar una decisión con la discusión y la implementación que hay detrás. [Explora Company Brain](https://www.cognee.ai/company-brain).
- **Dota a los agentes de memoria entre ejecuciones.** Conserva el contexto del proyecto, decisiones pasadas, correcciones y reglas aprendidas. Destila las lecciones útiles de una sesión en conocimiento duradero que otra sesión pueda recuperar. [Conecta tu agente](#connect-your-agent).
- **Fundamenta a los agentes en tu dominio.** Estructura la memoria en torno a las entidades y relaciones que tu aplicación necesita, con modelos de datos y ontologías personalizados. [Explora las ontologías](https://docs.cognee.ai/guides/ontology-support).

## Elige tu punto de partida

| Quiero… | Empieza aquí |
| --- | --- |
| Construir memoria sin un LLM | [Inicio rápido de Python local](#run-locally-without-an-llm) |
| Explorar un grafo preconstruido sin descargar modelos | [Demo integrada](#explore-the-bundled-demo) |
| Generar respuestas con un LLM local o alojado | [Configuración opcional del LLM](#optional-configure-the-llm) |
| Dar memoria a un agente existente | [Plugins y MCP](#connect-your-agent) |
| Ejecutar Cognee en mi infraestructura | [Opciones de despliegue](#deploy-cognee) |
| Usar un servicio gestionado | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## Inicio rápido

Requiere **Python 3.10–3.14**.

**1. Instala Cognee** con **pip**, **uv** o tu gestor de paquetes de Python preferido. El extra `gliner` aporta el modelo de extracción local que se usa cuando no hay ninguna clave de LLM configurada:

```bash
uv pip install "cognee[gliner]"
```

### Ejecutar localmente sin un LLM

**2. Construye y consulta la memoria.** Sin una clave de LLM configurada, Cognee extrae el grafo con el modelo local GLiNER y genera embeddings con un modelo de embedding local; ambos se descargan en el primer uso.

Guarda esto como `quickstart.py` y ejecuta `python quickstart.py` si prefieres lo clásico, o pídele a tu LLM que lo haga:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

El mismo flujo de trabajo está disponible desde la CLI:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

La ingesta de texto, la recuperación y el almacenamiento de sesiones funcionan sin un LLM. Las etapas de mejora que dependen del LLM se omiten automáticamente.

Las respuestas generadas y el procesamiento de medios que requieren un modelo de visión o transcripción necesitan configuración adicional del LLM.

El extractor GLiNER integrado es una demo del pipeline de modelos pequeños de Cognee. Para una versión lista para producción con mayor precisión y cobertura de etiquetas más amplia, [contáctanos](mailto:social@cognee.ai).

### Opcional: Configura el LLM

**3. Añade un LLM** para obtener respuestas generadas en lugar de pasajes recuperados:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
Alternativamente, crea un archivo `.env` usando nuestra [plantilla](https://github.com/topoteretes/cognee/blob/main/.env.template).

Una vez establecida la clave, Cognee usa OpenAI para los modelos de lenguaje y los embeddings, y el procesamiento y las respuestas generadas realizan llamadas al proveedor. Consulta [instalación](https://docs.cognee.ai/getting-started/installation), [otros proveedores](https://docs.cognee.ai/setup-configuration/llm-providers) o [modelos Ollama locales](https://docs.cognee.ai/guides/local-ollama) para otras configuraciones.



### Explora la demo integrada

Para explorar un grafo preconstruido sin descargar modelos de extracción o embedding:

```bash
cognee-cli demo
```

Este comando funciona con el paquete base `pip install cognee`. Carga datos de ejemplo integrados y ejecuta búsqueda por palabras clave sin una clave de API. Usa el inicio rápido local anterior para construir un grafo a partir de tu propio texto.



## Cómo funciona Cognee

Cognee construye memoria conectada a partir de distintas fuentes. El texto se convierte en entidades, relaciones y fragmentos buscables; el código se convierte en un grafo de símbolos y dependencias. La destilación de sesiones cura las lecciones aceptadas en memoria permanente.

<p align="center">
  <img src="assets/remember.svg" alt="El texto, el código y la orientación de sesiones siguen sus rutas de ingesta hacia la memoria persistente de Cognee" width="100%">
</p>

En el momento de la consulta, la recuperación selecciona el contexto relevante de grafo, vectorial o de código. Tu aplicación puede inspeccionar la evidencia recuperada y usarla para responder una pregunta o continuar una tarea del agente.

<p align="center">
  <img src="assets/recall.svg" alt="Recall recupera un hecho de un documento, un símbolo de código y una regla de lanzamiento aprendida para la siguiente tarea del agente" width="100%">
</p>

| Operación | Qué hace | Saber más |
| --- | --- | --- |
| `remember` | Almacena contenido o código en la memoria permanente, o en una sesión si se proporciona un ID de sesión. | [Almacenar memoria](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | Recupera contexto y respuestas, mediante enrutamiento automático o una estrategia de búsqueda elegida. | [Consultar memoria](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | Enriquece la memoria, aplica comentarios y conecta el conocimiento de la sesión con el grafo. | [Mejorar memoria](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | Elimina un elemento o conjunto de datos específico. | [Eliminar memoria](https://docs.cognee.ai/core-concepts/main-operations/forget) |

Explora la [arquitectura](https://docs.cognee.ai/core-concepts/architecture) y el [ciclo de vida de las sesiones](https://docs.cognee.ai/core-concepts/sessions-and-caching).

## Conecta tu agente

Instala el plugin de Claude Code:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

O instala el plugin de Codex. Habilita primero los hooks, ya sea con la CLI:

```bash
codex features enable hooks
```

o en `~/.codex/config.toml`:

```toml
[features]
hooks = true
```

Luego añade el marketplace y el plugin:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

Sigue la guía de configuración de [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) o [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) para configurar la memoria local o remota.

| Interfaz | Empieza aquí |
| --- | --- |
| Plugin de memoria de Claude Code | [Instala y configura el plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Plugin de memoria de Codex | [Instala y configura el plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| Plugin de memoria de OpenClaw | [Instala `@cognee/cognee-openclaw`](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline y otros clientes MCP | [Guía de MCP de Cognee](https://docs.cognee.ai/cognee-mcp/mcp-overview) y [README del servidor](cognee-mcp/README.md) |
| Aplicaciones Python | [Referencia de la API de Python](https://docs.cognee.ai/python-api) |
| Aplicaciones TypeScript | [SDK de TypeScript](https://docs.cognee.ai/typescript/getting-started) |
| Aplicaciones Rust | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| Aplicaciones que usan HTTP | [Referencia de la API REST](https://docs.cognee.ai/api-reference/introduction) |

Explora el [repositorio de integraciones](https://github.com/topoteretes/cognee-integrations) para ver frameworks de agentes, plugins y conectores de origen. Cada guía describe su configuración y su comportamiento de captura de memoria.

Para inspeccionar una instalación local en la UI:

```bash
cognee-cli -ui
```

El lanzador de la UI requiere Node.js/npm; su servicio MCP necesita Docker. Consulta la [configuración local de la UI](https://docs.cognee.ai/cognee-cli/overview).

## Explora ejemplos

- Construye un pequeño Company Brain a partir de texto, código y lecciones de sesiones: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- Construye un Company Brain a partir de tu base de datos, exportación de tickets y documentación (o una empresa de muestra), luego explóralo en la UI y consulta desde Claude Code o Codex: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- [Importa memoria](https://docs.cognee.ai/examples/migrate-memory-systems) desde Mem0, Letta, Zep o Graphiti usando el formato de intercambio COGX.
- Ejecuta con [modelos Ollama locales](https://docs.cognee.ai/guides/local-ollama), incluido un modelo de embedding local.
- [Visualiza tu grafo de conocimiento](https://docs.cognee.ai/guides/graph-visualization) e inspecciona sus conexiones.
- Explora ejemplos ejecutables: [examples/README.md](examples/README.md) para ingesta, sesiones, comentarios y pipelines personalizados.
- Ejecuta la API preconstruida con Docker Compose: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) o usa las [plantillas de despliegue](distributed/deploy/README.md).
- [Explora adaptadores y complementos de la comunidad](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Despliega Cognee

Para una demo local de API usando una imagen preconstruida, sigue la [guía mínima de Docker Compose](docs/minimal-docker-compose.md). Incluye una configuración de volumen persistente y explica los ajustes de la demo de un solo usuario. O ejecuta la imagen directamente:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` es la postura de un solo usuario/local; sin ella, la API usa por defecto el modo multiinquilino y cada llamada a `/api/v1` requiere un usuario autenticado. Para mantener la autenticación activada, define `DEFAULT_USER_PASSWORD` para que la cuenta predeterminada pueda iniciar sesión (consulta la [guía de compose](docs/minimal-docker-compose.md)). Ten en cuenta que `--rm` descarta los datos locales del contenedor al salir; el volumen con nombre `-v cognee_storage:/cognee-storage` conserva tu memoria entre ejecuciones.

Para ejecutar la API, la UI y el servidor MCP desde un checkout de código fuente, clona este repositorio, entra en su directorio, copia [`.env.template`](.env.template) a `.env` y configura tus proveedores. Luego ejecuta:

```bash
docker compose --profile ui --profile mcp up
```

Los puertos por defecto son API **8000**, UI **3000** y MCP **8001**. Para un despliegue más allá de una demo local, configura la autenticación, el almacenamiento persistente y los backends compatibles usando la [guía de permisos](https://docs.cognee.ai/setup-configuration/permissions) y las [plantillas de despliegue](distributed/deploy/README.md). [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) ofrece la opción gestionada.

La imagen `cognee/cognee` incluye el runtime de GLiNER integrado, por lo que la ingesta y la recuperación de texto funcionan en Docker sin una clave de LLM; los modelos locales de extracción y embedding se descargan en el primer uso. Define `LLM_API_KEY` (como se indicó arriba) cuando quieras respuestas generadas.

## Ejecuta toda la capa de memoria en Postgres

La memoria de grafos tradicionalmente significa operar un conjunto de tecnologías: una base de datos de grafos para las relaciones, una base de datos vectorial para los embeddings, Redis para las sesiones y una base de datos relacional para los metadatos, todo desplegado, protegido y pagado antes de que un agente recuerde algo. Desde cognee 1.0 puedes ejecutar toda la capa de memoria en una única instancia de Postgres.

> **⚠️ Advertencia:** El uso de Postgres como almacén de grafos se publica actualmente como una función de demo. La versión lista para producción está disponible como producto con licencia. Usa la demo para mantener juntos los metadatos relacionales, PGVector y el estado del grafo en un único servicio Postgres.

<a id="benchmarks"></a>

## Benchmarks e investigación

La [evaluación BEAM](cognee/eval_framework/beam/REPORT.md) mide la memoria conversacional usando conversaciones sintéticas de contexto largo y un juez LLM. Las ejecuciones reportadas usan los componentes de memoria de Cognee con formato de datos, prompts y configuración de recuperación específicos del benchmark.

| Contexto BEAM | Puntuación reportada (0–1) | Alcance |
| --- | --- | --- |
| 100K tokens | **0.79** | Recuperación híbrida fija; cuatro rondas de evaluación sobre 20 preguntas de una conversación reservada. |
| 10M tokens | **0.67** | Resultado exploratorio; el enrutamiento por tipo de pregunta se seleccionó y puntuó en el mismo conjunto de preguntas, promediado en cinco rondas. |

Los dos ajustes usan conversaciones, modelos de ingesta y procedimientos de selección de recuperación diferentes. Lee la [metodología, modelos, limitaciones e instrucciones de reproducción](cognee/eval_framework/beam/REPORT.md) antes de comparar estas puntuaciones con otros sistemas. El informe también documenta la brecha de reproducción restante para la ingesta distribuida de 10M.

Para la investigación detrás de la interfaz grafo/LLM de Cognee, consulta [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025).

## Últimas noticias

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Sincronización con Google y visualización](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)** (24 de septiembre de 2026): conectores OAuth de Google Drive y Gmail incluidos en el SDK, `/visualize/json` transmitido en fragmentos para grafos grandes, y el instalador de GLiNER movido fuera del bucle de eventos con torch para CPU instalado en el primer uso.
- El `external_metadata` del documento se estampa en cada fragmento y se muestra en la recuperación híbrida. **Cambio importante:** `dlt` ahora es una dependencia central; asegúrate de que esté instalado si gestionas las dependencias manualmente.
- **[v1.6.0 — Flujos de trabajo sin claves y fiabilidad de la pipeline](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 de septiembre de 2026): construye y busca memoria de texto con modelos locales y sin clave de LLM en la nube; las etapas de mejora dependientes del LLM se omiten cuando no hay ningún LLM configurado, y la recuperación de la pipeline conserva los documentos completados tras los fallos.


## Comunidad y soporte

### Contribuir
¡Damos la bienvenida a las contribuciones de la comunidad! Tu opinión ayuda a que Cognee sea mejor para todos. Consulta [`CONTRIBUTING.md`](CONTRIBUTING.md) para empezar.

### Código de conducta

Estamos comprometidos a fomentar una comunidad inclusiva y respetuosa. Lee nuestro [Código de conducta](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) para conocer las directrices.

## Investigación y citación

Recientemente publicamos un artículo de investigación sobre la optimización de grafos de conocimiento para el razonamiento de LLM:

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
