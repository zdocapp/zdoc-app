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

  <p><strong>Usa una clave de API de LLM para la experiencia completa.</strong><br />
  ¿Sin clave? Cognee también funciona gratis en tu CPU con pequeños modelos locales.</p>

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
  <img src="assets/cognee-memory-demo.gif" alt="Una sesión de Claude Code en la que el plugin de Cognee detecta un cambio conflictivo de un compañero y una regla de cola de la ontología, y después el editor de ontologías aplica el cambio propuesto por el plugin" width="100%" />
</p>
</div>

**La investigación detrás de Cognee**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Cuándo usar Cognee

- **Construye un Cerebro de Empresa (Company Brain).** Incorpora documentación, conversaciones, tickets, código y trabajo de agentes a la memoria compartida. Ayuda a tu equipo y a tus agentes a conectar una decisión con la discusión y la implementación que hay detrás. [Explora Company Brain](https://www.cognee.ai/company-brain).
- **Dota a los agentes de memoria entre ejecuciones.** Conserva el contexto del proyecto, decisiones pasadas, correcciones y reglas aprendidas. Destila las lecciones útiles de una sesión en conocimiento duradero que otra sesión pueda recuperar. [Conecta tu agente](#connect-your-agent).
- **Fundamenta a los agentes en tu dominio.** Estructura la memoria en torno a las entidades y relaciones que tu aplicación necesita, con modelos de datos y ontologías personalizados. [Explora las ontologías](https://docs.cognee.ai/guides/ontology-support).

## Inicio rápido

Prueba Cognee con unas pocas líneas de código. Requiere **Python 3.10–3.14**.

### Paso 1: Instalar Cognee

Usa **pip**, **uv** o tu gestor de paquetes de Python preferido:

```bash
uv pip install cognee
```

### Paso 2: Añadir tu clave de API de LLM

Crea un archivo `.env` en el directorio desde el que ejecutas y añade tu clave. OpenAI es el valor por defecto:

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee lee `.env` al importarse, desde el directorio de trabajo o cualquier directorio superior. También puedes exportar `LLM_API_KEY` en tu shell.

Funciona cualquier proveedor: Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter y otros endpoints compatibles con OpenAI. Consulta [proveedores de LLM](https://docs.cognee.ai/setup-configuration/llm-providers) y el [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template) completo.

### Paso 3: Ejecutar la canalización

La API de Cognee ofrece cuatro operaciones: `remember`, `recall`, `forget` e `improve`:

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

El mismo flujo de trabajo está disponible desde la CLI:

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

Para abrir la interfaz local, ejecuta `cognee-cli -ui`. El lanzador de la UI requiere Node.js/npm; su servicio MCP necesita Docker. Consulta la [configuración local de la UI](https://docs.cognee.ai/cognee-cli/overview).

### Alternativa gratuita: ejecutar sin clave de API

¿Sin clave de LLM? Cognee sigue construyendo y buscando memoria con modelos pequeños que se ejecutan en tu CPU. Instala el extra `gliner`:

```bash
uv pip install "cognee[gliner]"
```

Después omite el Paso 2 y ejecuta el código del Paso 3 tal cual. Sin `LLM_API_KEY` definida, las mismas llamadas a `remember` y `recall` extraen el grafo con el modelo GLiNER local y generan embeddings con un modelo local; ambos se descargan en el primer uso. La única diferencia visible: `recall` devuelve los pasajes coincidentes en lugar de una respuesta generada.

Lo que obtienes sin clave: ingesta de texto, extracción de grafo, recuperación de pasajes coincidentes y almacenamiento de sesión; las etapas de mejora que dependen de un LLM se omiten automáticamente. Lo que necesita clave: respuestas generadas y medios que requieren un modelo de visión o transcripción. Añade `LLM_API_KEY` en cualquier momento para pasar a la canalización completa.

El extractor GLiNER incluido es una demo de la canalización de modelos pequeños de Cognee. Para una versión lista para producción, con mayor precisión y cobertura de etiquetas más amplia, [contáctanos](mailto:social@cognee.ai).

### Explorar la demo incluida

Para ver un grafo preconstruido sin descargar ningún modelo ni configurar una clave:

```bash
cognee-cli demo
```

Esto funciona con el paquete base `pip install cognee`. Carga datos de ejemplo incluidos y ejecuta búsqueda por palabras clave. Usa el inicio rápido anterior para construir un grafo con tu propio texto.

## Cómo funciona Cognee

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="Las fuentes de datos se ingieren en la memoria permanente, los agentes recuperan de ella y la memoria de cada sesión se destila de vuelta a la memoria permanente al terminar la sesión" width="100%">
</p>

Tu agente guarda en Cognee lo que aprende; Cognee lo procesa, lo destila y le devuelve lo que necesita a continuación.

1. **Almacenar.** `remember` acepta documentos, conversaciones, código y registros de bases de datos, y todo lo que un agente capta mientras trabaja. Con un `session_id`, la escritura va primero a la memoria de sesión rápida.
2. **Procesar.** La ingesta convierte el texto en entidades, relaciones y fragmentos buscables, y el código en un grafo de símbolos y dependencias, en una memoria permanente por conjunto de datos.
3. **Destilar.** Al terminar una sesión, `improve` lee lo que ocurrió en ella —preguntas, respuestas y correcciones— y escribe las lecciones en la memoria permanente, de modo que la siguiente sesión parte de lo aprendido en la anterior.
4. **Comprender.** `recall` elige una estrategia de recuperación para la pregunta, extrae el contexto de grafo, vectorial o de código relevante y lo devuelve, o una respuesta generada, al agente.

Los plugins de Claude Code y Codex ejecutan este bucle por ti: cada turno entra en la memoria de sesión, de ahí se destilan lecciones, y vuelven al inicio de la siguiente sesión y en los prompts con los que coinciden.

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

La imagen `cognee/cognee` incluye el runtime de GLiNER, así que la [alternativa local gratuita](#free-alternative-run-without-an-api-key) también funciona en Docker: deja `LLM_API_KEY` sin definir y los modelos locales de extracción y embeddings se descargan en el primer uso.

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

Para la investigación detrás de la recuperación de Cognee, consulta [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410) (Santi et al., 2026), que incorpora la estructura del grafo a los embeddings en modo offline para que la búsqueda vectorial recupere evidencia vinculada por entidades intermedias sin tocar el grafo en tiempo de consulta, y [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025) sobre la interfaz grafo/LLM.

## Últimas noticias

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — Backends de almacenamiento y fiabilidad de integraciones](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)** (4 de diciembre de 2026): backend de Azure Blob Storage, migraciones de grafo en Postgres más seguras, conectores de Slack y Asana más fiables. **Cambio incompatible:** las bases de datos alojadas en un almacén de objetos se limitan a LanceDB y bases de datos de servidor.
- **[v1.6.11 — Mejoras de recuperación y conectores](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)** (26 de noviembre de 2026): conector Granola, recuperación BROAD fuera del bucle de eventos, embeddings locales por defecto en `pplx-embed-v1-0.6b`, manejo robusto de codificaciones de texto, particionado del pipeline entre procesos de trabajo.
- **[v1.6.10 — Fiabilidad y observabilidad](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)** (18 de noviembre de 2026): pools de conexión de Postgres acotados por conjunto de datos, captura de llamadas LLM anidadas con metadatos del llamador, validación de chunks más estricta.
- **[v1.6.0 — Flujos sin clave](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 de septiembre de 2026): construir y buscar memoria de texto con modelos locales y sin clave de LLM en la nube; las etapas de mejora dependientes del LLM se omiten cuando no hay LLM configurado.

## Comunidad y soporte

### Contribuir
¡Damos la bienvenida a las contribuciones de la comunidad! Tu opinión ayuda a que Cognee sea mejor para todos. Consulta [`CONTRIBUTING.md`](CONTRIBUTING.md) para empezar.

### Código de conducta

Estamos comprometidos a fomentar una comunidad inclusiva y respetuosa. Lee nuestro [Código de conducta](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) para conocer las directrices.

## Investigación y citación

Dos artículos describen la investigación detrás de Cognee. El primero incorpora la estructura del grafo a los embeddings para que la búsqueda vectorial simple encuentre evidencia vinculada por entidades intermedias:

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

El segundo trata de optimizar grafos de conocimiento para el razonamiento de LLM:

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
