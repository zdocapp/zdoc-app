<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**Auditoría · Observabilidad · Conflicto · Intención · Razonamiento — para equipos agénticos entre proveedores.**
Una sesión de Synapse, diez SDK de frameworks diferentes, un registro unificado de sobres.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **Audite lo que hicieron. Obsérvelos en vivo. Detecte sus conflictos. Persista cada intención. Capture su razonamiento. En cualquier SDK de proveedor.** Synapse se sitúa por encima de AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK y Hermes — y emite un registro unificado de sobres sin importar en cuál hayan corrido sus agentes.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## El problema

Los equipos agénticos de IA actuales abarcan múltiples SDK de proveedores. No existe una capa de auditoría que los cruce a todos.

- ❌ **Trazas específicas por proveedor** — LangSmith registra LangChain; Phoenix registra OpenInference; Helicone registra OpenAI. Ninguno abarca diez SDK en una sola sesión.
- ❌ **Sin `who did what` unificado** — cuando un agente de AutoGen y un agente de CrewAI colaboran en la misma tarea, ninguna herramienta le ofrece ambos en un solo registro.
- ❌ **Colisiones silenciosas** — dos agentes escriben en el mismo ámbito; gana el último en escribir; nadie lo nota hasta que producción falla.
- ❌ **Sin artefacto de cumplimiento** — cuando un regulador pregunta «¿qué hizo el equipo agéntico?», no puede entregarles una única fuente de verdad.
- ❌ **Sin captura de razonamiento** — incluso cuando los modelos emiten bloques de pensamiento (pensamiento extendido de Anthropic, razonamiento de la serie o), la mayoría de los pipelines los descartan.

## La solución

Synapse es un protocolo ligero de coordinación + auditoría que añade **por encima** de sus SDK de frameworks existentes.

- ✅ **Un registro de sobres entre proveedores** — los sobres INTENTION, THOUGHT, RESOLUTION, CONFLICT, PIVOT, BELIEF y COST_REPORT de cada adaptador llegan a un único par Postgres + Redis.
- ✅ **10 SDK de proveedores cooperando de forma demostrada** — consulte el [paquete de compilación cooperativa v32](bench/results/v32_app_bundle/), donde 10 agentes de frameworks construyeron de forma colaborativa una app Flask que realmente funciona.
- ✅ **Razonamiento de LLM capturado de forma nativa** — pensamiento extendido de Anthropic + razonamiento de la serie o + respaldo PSEUDO_THOUGHT para modelos de texto plano. Logits/atención/estados ocultos de HuggingFace para autoalojamiento.
- ✅ **Detección de conflictos + fusión automática** — el router L2 intercepta colisiones antes de que corrompan su salida. `MergePolicy.auto_merge` usa su LLM para conciliarlas.
- ✅ **Audite también trazas existentes** — `synapse audit ./traces.json` lee OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL.

> Se sitúa junto a — no en contra de — las herramientas de observabilidad que ya utiliza. Ellas son la capa de trazas a nivel de llamada; nosotros somos la capa de sobres entre proveedores (auditoría · observabilidad · conflicto · intención · razonamiento). Son complementarios.

---

## Lo que acaba de llegar (v0.2.8)

**Diez agentes de diez SDK de frameworks diferentes colaboraron en una sesión de Synapse
para construir una app Todo en Flask — y la app realmente funciona.**

El archivo generado [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
responde `GET /todos → 200`. El archivo [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
contiene sobres INTENTION de `autogen_default`, `backend_engineer`
(crewai), `tools` (langgraph), `agent` (pydantic_ai) y otros — un
registro de auditoría unificado entre proveedores. La cronología completa está en
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12).

| | Resultado |
|---|---|
| SDK de proveedores cooperando | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| Archivos generados | **10/10** (8 directos + 2 mediante respaldo) |
| INTENTIONs de Synapse persistidas | **8** en Postgres, todas etiquetadas por proveedor |
| La app funciona (Flask test_client) | ✅ `GET /todos → 200` |
| Benchmark de convergencia (v26 ↔ v27) | **10/10 V1_PASS determinista, reproducible byte a byte** |

Reprodúzcalo localmente en ~10 segundos:

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## Pruébelo en 60 segundos — sin infraestructura, sin variables de entorno

```bash
pip install synapse-protocol-py

# Terminal 1: panel de coordinación en vivo, el navegador se abre automáticamente
synapse watch --session demo

# Terminal 2: ejecute cualquier código de agente en el mismo árbol de proyecto
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

Eso es todo. **Sin Redis, sin Postgres, sin variables de entorno.** Modo sin infraestructura (bus en memoria + SQLite automático en `~/.synapse/state.db` + router L2 en proceso iniciado automáticamente) para que un usuario nuevo vea valor real de coordinación con dos comandos de terminal.

El panel se actualiza en vivo: aparece cada llamada `synapse.intend()`; cada colisión entre agentes que intercepta el router en proceso se muestra con atribución completa e información de ámbito.

Para coordinación multiproceso configure `SYNAPSE_REDIS_URL` y `SYNAPSE_POSTGRES_DSN` y obtendrá el modo en vivo. El mismo código.

### O bien: audite exportaciones de trazas existentes

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

Compatible con OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · JSONL plano — detectado automáticamente.

¿No tiene una traza? Pruebe la [herramienta de auditoría alojada](launch/hosted-audit/) (arrastre y suelte un JSON de traza en su navegador, sin instalación).

### Detecte una colisión real en su propio código (demo de 60 segundos)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: pierde silenciosamente el texto de un escritor
python crew.py               # con synapse: el trabajo de AMBOS escritores sobrevive
```

`crew.py` ejecuta tres agentes (Researcher → Writer → Editor) sobre un directorio compartido `drafts/`. Sin Synapse, el Editor sobrescribe silenciosamente al Writer. Con Synapse, el router en proceso detecta la colisión de archivos, `IntentionHandle.has_conflicts` del segundo escritor es `True`, y la demo cambia a una variante por agente mediante `MergePolicy.work_on_different_scope`.

---

## Antecedentes y en qué se diferencia Synapse

**Synapse es una implementación de código abierto de nivel productivo en la categoría de *consenso semántico* formalizada recientemente por Vivek Acharya** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, marzo de 2026).

Compartimos la taxonomía de conflictos y métricas alineadas con SCF:
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ ruta de divergencia BELIEF
- Además de la sugerencia de nivel de resolución SCF (política / capacidad / temporal) y la puntuación de deriva SAS en cada auditoría.

Nos diferenciamos en tres aspectos:
1. **Auditoría sobre exportaciones de trazas existentes** sin despliegue de middleware, sin parchear el runtime del agente y sin un modelo de procesos redactado a mano. SCF requiere bloqueo en línea; Synapse se ejecuta a posteriori sobre lo que sus agentes ya emiten.
2. **Ruta de observador de sistema de archivos para agentes de IDE/CLI** (Claude Code, Cursor, Codex CLI, Aider) que no exponen hooks de coordinación en vivo.
3. **Evidencia real sobre SDK reales publicados.** Los 11 adaptadores de frameworks (10 Python + 1 Node) fueron verificados mediante despacho real impulsado por LLM con INTENTIONs persistidas de extremo a extremo en un sandbox de Modal — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). La prueba de compilación cooperativa entre proveedores en [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) muestra a los 10 adaptadores de Python colaborando en una sesión de Synapse para producir una app Flask ejecutable, con reproducibilidad byte a byte entre ejecuciones (v26 ↔ v27). Historial completo en [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md). En cambio, la evaluación de SCF utiliza agentes simulados.

### Cobertura de frameworks (10 Python + 1 Node)

| Framework | Synapse v0.2.8 | Punto de hook |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ publicado | `FunctionTool.run` |
| **CrewAI** | ✅ publicado | `Task.execute` |
| **LangGraph** (LangChain) | ✅ publicado | `register_configure_hook` + parche `Runnable.ainvoke` |
| **smolagents** (HuggingFace) | ✅ publicado | `Tool.__call__` |
| **Agno** | ✅ publicado | `FunctionCall.execute` |
| **LlamaIndex** | ✅ publicado | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ publicado | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ publicado | `function_tool` (con `tool_choice="required"`) |
| **Google ADK** | ✅ publicado | `BaseTool.run_async` |
| **Hermes Agent** | ✅ publicado | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ publicado | Hook de SDK Node |

Los 10 adaptadores de Python alcanzaron **10/10 V1_PASS determinista** con reproducibilidad byte a byte
entre ejecuciones (v26 ↔ v27 confirmado). Los conteos de intenciones por adaptador
coinciden exactamente: `autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — 23 en total, 9 sobres THOUGHT
capturados en la ruta de Anthropic. Historial completo de benchmarks:
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

También evaluamos con el conjunto de datos **AgenticFlict** (Allamanis et al., arXiv 2604.03551 — 142.652 PR reales de agentes de programación con IA, 29.609 en conflicto). En 5.408 PR emparejados, Synapse alcanza **F1 = 0.865, recall = 1.000, precision = 0.763** en la subtarea estructural de solapamiento de ámbito. Por agente: Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. Resultados completos: [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## El caso empírico (multiorquestador)

Dos ingenieros, cada uno ejecutando su propio agente de IA sobre el mismo repositorio, se sobrescribirán silenciosamente y discreparán sin darse cuenta en el esquema. **Ninguna de las alternativas lo detecta. Synapse sí.**

Mantenga constante el comportamiento de los agentes (ejecución real multiorquestador con LangGraph, 8 de mayo de 2026). Varíe la estrategia de coordinación.

| Estrategia | Pérdida silenciosa de archivos | Conflictos ruidosos | Divergencias de creencia detectadas |
|---|---|---|---|
| Sin coordinación | **4 de 8 archivos** | 0 | 0 de 3 |
| Ramas Git + fusión ingenua | 0 | 4 (ruidosos) | **0 de 3** |
| PR + CI con pytest en bucle | 3 | 1 | **1 de 3** (solo con forma de esquema) |
| coordination.md compartido | 2 | 0 | 0 de 3 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 fusionados automáticamente** | **3 de 3** |

Datos fuente + oráculo de puntuación: [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). Verificación honesta de confianza en mundo real sobre cada afirmación: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## Para qué sirve Synapse

Cuando los agentes de IA comparten estado — el mismo repositorio, la misma base de datos, el mismo cliente — colisionan. Dos agentes reescriben el mismo archivo con ideas distintas. Tres agentes deciden de forma independiente tres fórmulas de ingresos diferentes. Gana el último en escribir, las contribuciones desaparecen en silencio y nadie lo nota hasta que producción falla.

Synapse es el protocolo + bibliotecas de código abierto que **detectan, auditan y resuelven esas colisiones** antes de que corrompan su salida.

Se sitúa junto a — no en contra de — las herramientas de observabilidad que ya utiliza. Las colisiones que LangSmith / Arize Phoenix / Langfuse registran, Synapse las intercepta y las resuelve.

## Qué NO es Synapse

- No es otra herramienta de observabilidad de llamadas a LLM. Use [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) para trazas y evaluaciones. Nosotros nos situamos encima.
- No es un framework de grafo de conocimiento / GraphRAG / ontología. Use [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) para eso — Synapse coordina los *agentes* que consultan esos grafos, no los grafos en sí. Son capas complementarias.
- No es un estándar de interoperabilidad de agentes entre proveedores. Eso lo cubre [A2A](https://github.com/a2aproject/A2A).
- No es un estándar de acceso a herramientas. Eso lo cubre [MCP](https://modelcontextprotocol.io).
- No es un nuevo framework de agentes. Envolvemos los que ya utiliza ([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) y 7 más).

## Tres capas, un producto

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## Hola mundo en 60 segundos

### 1. Audite sus registros existentes (sin necesidad de infraestructura)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

La CLI de auditoría lee OpenInference OTel JSON, exportación JSON de LangSmith o JSONL genérico. **Sin Redis. Sin Postgres. Sin integración en vivo.** Solo apúntela a los datos de traza que ya tiene.

### 2. Conéctelo a su stack en vivo (3 líneas)

Una vez que vea el problema, instale el runtime en vivo y añada 3 líneas a su código de agente existente:

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. Active la fusión automática para el caso que importa

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

Esa es toda la superficie. **Traiga su propio LLM**, autoalojado por diseño, nunca realiza cargos automáticos a su cuenta.

## Dónde ayuda Synapse (y dónde no)

Cinco capacidades, un sustrato agnóstico al framework. Alcance honesto a partir de los benchmarks de v0.2.8:

### Lo que ofrece Synapse

| Capacidad | Qué le aporta | Prueba en este repositorio |
|---|---|---|
| 🔎 **Auditoría** | Lee trazas existentes de OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL y saca a la luz colisiones silenciosas. Cero infraestructura. | `synapse audit ./traces.json` — consulte [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) (F1 = 0.865 en 5.408 PR emparejados) |
| 📡 **Observabilidad** | Un registro unificado de sobres entre todos los SDK de proveedores. Panel en vivo + REST + WebSocket + MCP. | La página [`/builds/v32`](ui/src/app/builds/v32/) renderiza la compilación cooperativa de 10 proveedores a partir de un registro de sobres estático |
| ⚠️ **Detección de conflictos** | L1 (reglas) + L2 (router) + L3 (semántico) intercepta solapamientos de ámbito, sobrescrituras sobre base obsoleta y divergencias BELIEF antes de que corrompan la salida. | 10/10 V1_PASS determinista en 10 adaptadores de frameworks (v26 ↔ v27 reproducible byte a byte — 23 intenciones, 9 THOUGHTs) |
| 🎯 **Captura de intenciones** | Cada sobre INTENTION del agente persiste con ámbito, acción y resultado esperado — etiquetado por proveedor. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 8 INTENTIONs de 4 SDK de proveedores distintos en una sesión |
| 🧠 **Captura de NLA / razonamiento** | Pensamiento extendido de Anthropic + razonamiento de la serie o + respaldo PSEUDO_THOUGHT para modelos simples + logits/atención/estados ocultos de HuggingFace para autoalojamiento. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### Dónde encaja en su stack

| Patrón | Valor de Synapse |
|---|---|
| **Equipos agénticos entre proveedores** (10 SDK diferentes en una sesión) | ✅ **El caso de uso principal.** El [paquete v32](bench/results/v32_app_bundle/) es la prueba de existencia. |
| **Multiequipo / multiorquestador** compartiendo una base de código | ✅ **Seguridad real.** Benchmark SDLC: coherencia 0.33 → 0.93 con `auto_merge`. |
| **Generación de subagentes** (estilo Hermes, patrones de enjambre) | ✅ **Seguridad real + auditoría.** Los hijos no se conocen entre sí; Synapse ofrece al padre + a cada hijo un único registro. |
| **Auditar datos de trazas existentes** en busca de colisiones pasadas | ✅ **Auditoría real.** Sin falsos positivos, funciona sin infraestructura. |
| **Orquestador jerárquico + trabajadores** (supervisor LangGraph, jerarquía CrewAI) | ✅ **Observabilidad + intención + NLA.** Un orquestador competente gestiona la mayor parte de la desconflictivización; Synapse añade el registro unificado de sobres, la persistencia de intenciones y la captura de razonamiento entre todos los SDK de proveedores en los que se ejecuten los trabajadores. |
| **Agente único** | ❌ **No lo instale.** Synapse correctamente no hace nada en flujos de un solo agente. Úselo cuando ≥2 agentes compartan estado. |

El historial completo de benchmarks — incluyendo cada iteración que no funcionó y la corrección que la hizo funcionar — está en [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

## Instalaciones

| Instalación | Qué obtiene | Dependencias pesadas |
|---|---|---|
| `pip install synapse-protocol-py` | CLI `synapse audit` + pipeline de auditoría de solo lectura | ninguna (solo pydantic + jsonschema) |
| `pip install 'synapse-protocol-py[live]'` | Lo anterior + Bus + StateGraph + adaptadores de frameworks + panel | cliente Redis, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | Lo anterior + puentes Anthropic / OpenAI / Gemini | + SDK de proveedores |
| `pip install 'synapse-protocol-py[all]'` | Todo | todo lo anterior |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## Frameworks compatibles (11 adaptadores entre Python + TypeScript)

| Framework | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

¿No ve el suyo? `synapse.intend()` (Python) y `synapse.intendWith()` (TypeScript) son APIs universales de gestor de contexto que funcionan en *cualquier* base de código.

## Estado

**v0.2.9 — versión actual publicada en PyPI + npm.**

La versión v0.2.8 entregó la prueba de compilación cooperativa entre proveedores (consulte el
[paquete v32](bench/results/v32_app_bundle/)). v0.2.9 es el primer parche:
mueve `python-ulid` de los extras `[live]` a las dependencias base
para que el modo sin infraestructura (bus en memoria + SQLite automático) realmente funcione tras
un simple `pip install synapse-protocol-py` sin necesitar los extras `[live]`.

- Especificación del protocolo: [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (congelada en v1.0)
- SDK de Python: 374 pruebas aprobadas
- 11 adaptadores de frameworks verificados de extremo a extremo (10 Python + 1 Node)
- Prueba de compilación cooperativa entre proveedores: [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10 agentes de proveedores → 1 app Flask en ejecución
- Historial público de benchmarks: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- Decisiones de arquitectura en [`spec/adr/`](spec/adr/)
- Hoja de ruta: [`docs/roadmap/`](docs/roadmap/)

## Pruebas

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

Ejecútelas con `cd sdk-python && python -m pytest -q`.

## Benchmarks en vivo (llamadas reales a LLM, sandboxes reales de Modal)

| # | Demo | Titular |
|---|---|---|
| 1 | **Compilación cooperativa de app entre proveedores (v32)** | **10 SDK de proveedores → 1 app Flask, `GET /todos → 200`** |
| 2 | **Benchmark de convergencia en 10 adaptadores (v26 ↔ v27)** | **10/10 V1_PASS determinista, reproducible byte a byte** |
| 3 | Backend clon de Instagram (4 ingenieros) | 3 sobrescrituras sobre base obsoleta detectadas |
| 4 | Pipeline de análisis de datos (3 agentes, archivos disjuntos) | 2 divergencias BELIEF detectadas (conflictos semánticos que el solapamiento de ámbito no ve) |
| 5 | Demo de fusión automática (3 ingenieros + mismo archivo) | 3/3 campos preservados (frente a 2/3 de referencia) |
| 6 | Prueba entre frameworks (LangGraph + CrewAI en una sesión) | 3 conflictos, incluidos 2 entre frameworks |
| 7 | **Benchmark SDLC — plataforma SaaS de facturación multiinquilino (6 agentes, 4 etapas)** | **Coherencia 0.33 → 0.93** (mejora de 2.8x) |
| 8 | Benchmark AgenticFlict (5.408 PR reales de agentes de programación con IA) | **F1 = 0.865, recall = 1.000** en solapamiento estructural de ámbito |

Cifras completas + artefactos de captura: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md) y [`bench/results/`](bench/results/).

## Autoalojado por diseño

Synapse nunca realiza una llamada de pago a un LLM sin su configuración explícita de `set_llm()`. No existe un SaaS de Synapse. Ejecútelo en su propia infraestructura con `synapse up`.

## Licencia

Apache 2.0 — consulte [`LICENSE`](LICENSE).

## Contribuir

Issues + PR bienvenidos. Consulte [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Los cambios en la especificación del protocolo pasan por [`spec/adr/`](spec/adr/) — abra un ADR antes de proponer cambios incompatibles.

Para problemas de seguridad, consulte [`SECURITY.md`](SECURITY.md). Para ayuda, consulte [`SUPPORT.md`](SUPPORT.md).

---

Creado por Aadit Rajgor · v0.2.9 · 2026
