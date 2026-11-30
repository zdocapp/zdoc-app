<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**Construir agentes de IA es ingeniería, no magia. Deja de leer sobre agentes. Empieza a construirlos.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="El bucle agéntico: un prompt se une al prompt del sistema y los esquemas de herramientas en el contexto, el LLM razona, ejecuta herramientas, los resultados se añaden al contexto y el bucle se repite hasta poder responder" />

Este es el repositorio para ingenieros que quieren entender qué hay detrás de agentes populares como **Claude Code**, **Claude Cowork**, **Codex** y **GitHub Copilot** — y cómo construir uno tú mismo.

- 🔁 **Todo el recorrido** — desde tu primera llamada a un LLM hasta un entorno de evaluación en producción
- 🧱 **Sin frameworks complejos** — solo una API de LLM, algunas herramientas y un bucle
- 🌱 **Sin experiencia previa en IA/ML requerida** — conocimientos básicos de Python y **curiosidad** son suficientes

💡 **Construye uno este fin de semana.** Entenderás los agentes mejor que leyendo 100 publicaciones de blog.

Si te resulta útil, una ⭐️ estrella nos ayuda a saber que vamos por buen camino. Únete a la [💬 discusión](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) o reporta un [🐛 problema](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) — tus comentarios dan forma directamente a lo que construimos a continuación.

<br clear="both" />

## 🎯 ¿Por qué este repositorio?

- 📦 **Primeros principios, sin cajas negras.** Construyes el bucle del agente, el ejecutor de herramientas, la capa de memoria y el entorno de evaluación desde cero — _antes_ de introducir un solo framework. Aprende qué oculta cada abstracción antes de dejar que una lo oculte por ti.
- ⚡ **Ejecutable con un solo comando.** `uv run --directory <tutorial> python <script>.py`. Sin líos de conda. Sin buscar kernels de Jupyter.
- 🔬 **Desmontamos agentes en producción.** La serie de Substack [_Disassembling AI Agents_](https://agenticloopsai.substack.com) hace ingeniería inversa de Claude Code, GitHub Copilot y OpenCode. Lees cómo funcionan los agentes reales y luego reconstruyes las piezas aquí.

## ❓ ¿Por qué necesitas aprender esto?
El dominio de los agentes es la nueva entrevista de estructuras de datos. Lo enseñamos **desde primeros principios**: tú mismo construyes el bucle, las llamadas a herramientas, la memoria y las evaluaciones antes de introducir ningún framework. Sin magia. Sin cajas negras. Solo las primitivas, en el orden en que fueron inventadas.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub>creador de <a href="https://ghuntley.com/ralph/">Ralph Wiggum</a></sub>
</td>
<td width="78%" valign="middle">
<em>¿Cuántos de vosotros podéis sacar una pizarra y construirme un agente? ¿Podéis mostrarme el bucle de inferencia?</em>
<br/>
<b><em>Si no sabes esto, tu carrera está en peligro.</em></b>
<br/>
<em>¿Qué es una llamada a herramienta? Si no sabes lo que es, necesitas aprender qué es y todos estos fundamentos básicos. Prefiero candidatos que sepan qué es una llamada a herramienta, cómo funciona el bucle de inferencia y saquen una pizarra — igual que antes decíamos: muéstrame una lista enlazada, inviérteme esta estructura de datos.</em>
<br/>
<em><b>Esto ahora es conocimiento base</b> porque estamos recibiendo candidatos que saben responder estas cosas.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ Habilidades y conocimientos fundamentales que debes tener en 2026 para SWE</a>
</td>
</tr>
</table>

**Todas las respuestas están en este repositorio.** Qué es una llamada a herramienta, cómo funciona el bucle de inferencia, qué vive en el contexto — no solo leerás las respuestas, las construirás con tus propias manos, empezando en [01 - Fundamentos](01-foundations/README.md). En la próxima entrevista, tú serás quien dibuje el bucle en la pizarra.

## ⚡ Inicio rápido en 60 segundos

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

Eso es todo. Cada tutorial es autónomo e idempotente — puedes empezar en cualquier punto. Todos los detalles de configuración en [SETUP.md](SETUP.md). O [ábrelo en Codespaces](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) y omite por completo la configuración local.

---

### 🎓 [01 - Fundamentos](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Tus primeros pasos — desde una sola llamada a la API hasta un bucle de agente totalmente autónomo. Construye todo desde cero para entender qué ocurre realmente bajo el capó.

1. **[Llamada simple a LLM](01-foundations/01-simple-llm-call/)** — Primera llamada a la API con seguimiento de tokens
2. **[Ingeniería de prompts](01-foundations/02-prompt-engineering/)** — Guiar el comportamiento del modelo
3. **[Chat](01-foundations/03-chat/)** — Chat interactivo con historial de mensajes
4. **[Uso de herramientas](01-foundations/04-tool-use/)** — Habilitar la llamada a funciones
5. **[Bucle del agente](01-foundations/05-agent-loop/)** — Agentes autónomos que usan herramientas
6. **[Navegador de código base](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — El LLM aumentado con RAG, herramientas y memoria

### 🧩 [02 - Patrones de agentes efectivos](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Patrones arquitectónicos que separan las demos de juguete de los agentes reales. Basado en "[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)" de Anthropic — aprende cuándo encadenar, enrutar, paralelizar o delegar.

1. **[Encadenamiento de prompts](02-effective-agents/01-prompt-chaining/)** — Pipelines secuenciales multipaso
2. **[Enrutamiento](02-effective-agents/02-routing/)** — Clasificar la entrada y despachar a manejadores especializados
3. **[Paralelización](02-effective-agents/03-parallelization/)** — Fan-out/fan-in, llamadas paralelas a herramientas
4. **[Orquestador-Trabajadores](02-effective-agents/04-orchestrator-workers/)** — Descomposición dinámica de tareas
5. **[Evaluador-Optimizador](02-effective-agents/05-evaluator-optimizer/)** — Autocrítica y refinamiento iterativo
6. **[Humano en el bucle](02-effective-agents/06-human-in-the-loop/)** — Puertas de aprobación, escalado y retroalimentación
7. **[Redactor de contenido](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Agente completo que combina todos los patrones de flujo agéntico

### 🧬 [03 - Técnicas avanzadas](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Problemas prácticos de ingeniería que encontrarás en cuanto los agentes salgan de la fase de prototipo. Contexto, coste, memoria, multimodalidad, seguridad — resueltos un tutorial a la vez.

1. **[Salida estructurada](03-advanced-techniques/01-structured-output/)** — Modo JSON, esquemas y generación restringida
2. **[Streaming](03-advanced-techniques/02-streaming/)** — SSE, salida token a token y llamadas a herramientas en streaming
3. **[Ingeniería de contexto](03-advanced-techniques/03-context-engineering/)** — Estrategias de ventana, resumen y contexto de herramientas
4. **[Optimización de costes](03-advanced-techniques/04-cost-optimization/)** — Caché de prompts y enrutamiento de modelos
5. **[Memoria](03-advanced-techniques/05-memory/)** — Corto plazo, largo plazo e inspección de memoria
6. **[Técnicas RAG](03-advanced-techniques/06-rag-techniques/)** — Búsqueda híbrida y recuperación agéntica
7. **[Multimodal](03-advanced-techniques/07-multimodal/)** — Visión, generación de imágenes y audio
8. **[Guardrails](03-advanced-techniques/08-guardrails/)** — Filtrado de entrada/salida y patrones de seguridad

### 🧪 [04 - Pruebas y evaluación](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Los agentes son no deterministas — probarlos requiere pensar de otro modo. Mide la calidad, detecta regresiones y genera confianza antes de lanzar a producción.

1. **[Pruebas unitarias para agentes](04-testing-evaluation/01-unit-testing-agents/)** — Simulación de LLMs y pruebas deterministas
2. **[Evaluaciones (Evals)](04-testing-evaluation/02-evals/)** — Precisión, calidad y benchmarks de regresión
3. **[Trazado y depuración](04-testing-evaluation/03-tracing-debugging/)** — Observabilidad durante el desarrollo
4. **[Red Teaming y seguridad](04-testing-evaluation/04-red-teaming-safety/)** — Pruebas adversarias y guardrails
5. **[Benchmarking](04-testing-evaluation/05-benchmarking/)** — Comparación directa de modelos, prompts y arquitecturas
6. **[Frameworks de evaluación](04-testing-evaluation/06-eval-frameworks/)** — Integración con Promptfoo, Braintrust y Langfuse
7. **[Eval Harness](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Pipeline completo de evaluación combinando todas las técnicas

### 🔁 [05 - Ingeniería del bucle](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Toma el bucle básico del agente y dómalo. Habilidades, hooks, sandboxing, MCP, subagentes y compactación — una superficie de control a la vez — convierten un bucle ingenuo en un agente real y extensible.

1. **[Habilidades (Skills)](05-loop-engineering/01-skills/)** — Agent Skills en sistema de archivos y divulgación progresiva
2. **[Hooks y ciclo de vida](05-loop-engineering/02-hooks-lifecycle/)** — Interceptar eventos pre/post uso de herramientas y de parada
3. **[Sandboxing](05-loop-engineering/03-sandboxing/)** — Aislar código ejecutado por el agente con límites de recursos
4. **[Integración MCP](05-loop-engineering/04-mcp/)** — Descubrir herramientas de servidores MCP y publicar las tuyas
5. **[Subagentes y delegación](05-loop-engineering/05-subagents/)** — Lanzar bucles hijos con contexto aislado
6. **[Compactación de contexto](05-loop-engineering/06-context-compaction/)** — Compactar el historial en bucles de larga duración
7. **[Agente extensible](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Hooks + sandbox + MCP + subagentes + compactación combinados

### 🏗️ [06 - Frameworks](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Un agente, diez implementaciones. Construye el mismo sistema con cada framework y compara las ventajas y desventajas con tus propias manos.

1. **[Sin framework](06-frameworks/01-no-framework/)** — Línea base con SDK puro
2. **[Pi](06-frameworks/02-pi/)** - Entorno mínimo para agentes
3. **[LangGraph](06-frameworks/03-langgraph/)** — Orquestación basada en grafos
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — Agentes con seguridad de tipos
5. **[Google ADK](06-frameworks/05-google-adk/)** — Agent Development Kit de Google
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — SDK de agentes de AWS
7. **[CrewAI](06-frameworks/07-crewai/)** — Colaboración multiagente basada en roles
8. **[AutoGen](06-frameworks/08-autogen/)** — Conversaciones multiagente
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — Agentes centrados en datos
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Orquestación de IA de Microsoft

### 🏭 [07 - Producción](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

La brecha entre «funciona en mi portátil» y «funciona de forma fiable a escala». Principios, despliegue, monitorización, control de costes y seguridad.

1. **[Agentes de 12 factores](07-production/01-twelve-factor-agents/)** — Principios para agentes de nivel productivo
2. **[Estrategias de despliegue](07-production/02-deployment-strategies/)** — Contenedores, serverless y escalado
3. **[Monitorización y observabilidad](07-production/03-monitoring-observability/)** — Métricas, registros y trazas en producción
4. **[Optimización de costes](07-production/04-cost-optimization/)** — Presupuestos de tokens, caché y enrutamiento de modelos
5. **[Seguridad y guardrails](07-production/05-security-guardrails/)** — Autenticación, sandboxing y defensa contra inyecciones
6. **[Manejo de errores y resiliencia](07-production/06-error-handling-resilience/)** — Reintentos, respaldos y degradación elegante


## 🗂️ Estructura de los tutoriales

Los tutoriales están organizados en **módulos** (`01-foundations`, `02-effective-agents`) que progresan desde lo básico hasta conceptos avanzados. Cada módulo contiene **tutoriales** numerados que se construyen sobre las lecciones anteriores. Dentro de cada carpeta de tutorial encontrarás:

- **Scripts de Python** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - Ejemplos autónomos y ejecutables que demuestran conceptos clave
- **README.md** - Explicaciones detalladas, recorridos por el código y objetivos de aprendizaje

Puedes explorar scripts individuales de forma independiente o seguir la ruta de aprendizaje completa de principio a fin. Cada módulo termina con un proyecto ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) que combina todos los conceptos del módulo en un único agente con estilo de producción.

## 📚 Lectura complementaria

Los tutoriales te enseñan a construir. Nuestro [Substack](https://agenticloopsai.substack.com) te da primero el modelo mental: una introducción fundamental sobre cómo funcionan realmente los agentes, seguida de análisis detallados de agentes reales en producción que usas cada día. **Lee el artículo. Abre el tutorial. Reconstruye el patrón.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - el bucle agéntico central desde primeros principios. Los cuatro niveles de patrones (one-shot → herramienta única → ReAct → planificación), el papel del prompt del sistema como diseño de comportamiento y Ralph Mode como bucle externo. Si solo lees una cosa antes de abrir el repo, lee esto. Va junto con → `01-foundations`.

## 💜 Apóyanos

Si este proyecto te resulta útil, considera apoyarnos:

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 Preguntas frecuentes (FAQ)

**¿Módulo no encontrado?** Ejecuta `uv sync` en el directorio de la lección.

**¿Errores de API o fallos de autenticación?** Necesitas claves API de [Anthropic](https://console.anthropic.com/), [OpenAI](https://platform.openai.com/) o ambas, según los ejemplos que ejecutes. Consulta [SETUP.md](SETUP.md) para más detalles.


## ⚖️ Licencia

Este proyecto está licenciado bajo la Licencia MIT; consulta el archivo [LICENSE](LICENSE) para más detalles.
