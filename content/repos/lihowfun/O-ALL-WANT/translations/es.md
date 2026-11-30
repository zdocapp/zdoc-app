# 🍲 Framework O-ALL-WANT (OAW)

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> ¿Por qué elegir cuando puedes tenerlo todo?
> Los niños eligen. Los constructores quieren todo el stack.

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="Ingeniería de harness: lo quiero todo">
</p>

> **v2.0.1 es el primer lanzamiento de la línea V2; 2.0.0 nunca se publicó.** [Guía de actualización](docs/UPGRADING.md) · [Referencia de CLI](docs/CLI_Reference.md) · [Plan de ejecución](docs/plans/v2.0.1-release-path.md)

**OAW v2 incluye EGM**, evidencia del proyecto, un wiki opcional y puertas de mejora.
La receta predeterminada expone los siete skills EGM fijados además de `oaw-add`, `oaw-codemap`, `oaw-evidence` y `oaw-review`;
los usuarios pueden seleccionar su propia receta. EGM sigue invocándose explícitamente, como especifica el upstream. Incluir un flujo de trabajo no demuestra una ventaja de calidad o de tokens.
[Resultados y limitaciones de Codex](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[Protocolo de aceptación compartido Codex/Claude](docs/SHARED_ACCEPTANCE_PROTOCOL.md).

M1 (guardado al final de la sesión), M2 (guía del host ante recall vacío) y R2 (una ronda de revisión profunda de código) se implementaron, no superaron los umbrales de regresión preregistrados en la única comprobación FIXCHECK y se revirtieron. M3 (memoria pendiente solo de permisos), R1 (revisión Codex nativa de la misma familia con comandos explícitos entre familias) y la corrección de auditoría de ruta literal #18 se distribuyen.

FIXCHECK utiliza tareas de diagnóstico H1 congeladas, el brazo O y una respuesta contada por tarea. Las 24 filas se cuentan y el calculador congelado informa `fail`: dos límites de tokens de cambios pequeños (`codex/t01`, `claude/t12`) y los umbrales de memoria de ambas celdas. Con una respuesta por tarea, ni estos fallos ni las diferencias medidas en la otra dirección pueden separarse de la variación entre ejecuciones; es una puerta de regresión, no un veredicto de eficacia.
[Registro de resultados](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[Disposición y validación](docs/validation/v2.0.1-final.md).

## Presentación de 20 segundos

OAW añade lo que tu agente de codificación no puede reconstruir solo con el código, y deja todo lo demás al agente:

- **Evidencia del proyecto**: decisiones, restricciones externas y experimentos, recuperados con sus fuentes cuando una tarea los necesita.
- **Skills nativos**: paquetes estándar `SKILL.md` para Claude Code y Codex, instalados desde una única fuente.
- **Wiki opcional**: notas en bruto renderizadas en páginas de conocimiento buscables.
- **Mejoras con puerta de prueba**: un cambio de regla o skill necesita un diff concreto y evidencia A/B emparejada antes de que lo aceptes.

Claude Code o Codex conservan el bucle del agente, las sesiones, la compactación, la memoria personal, los permisos y el descubrimiento de skills.

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## ¿Por qué estás aquí?

Este es un harness para codificadores de agentes sin complejos y codiciosos.

Si saltas entre plataformas de codificación con IA y tratas la eficiencia de tokens como un deporte de competición, probablemente conoces el desengaño: el chat se alarga, el agente se vuelve tonto, la sesión se reinicia y de repente pagas tokens premium solo para volver a explicar el repositorio antes de que ocurra cualquier trabajo real. Ni siquiera llegas a la parte difícil antes de ver `You have hit your limit`.

OAW es mi respuesta a ese desperdicio.

Surgió de demasiadas noches tardías empujando a Claude Code y Codex más fuerte de lo que cualquier compañero razonable soportaría, y luego tomando las partes más afiladas del trabajo público de otras personas —Context Hub, MemPalace, patrones de wiki LLM estilo Karpathy, el marco thin-harness / fat-skills de Garry Tan— y cociéndolas en una olla caliente sobrecargada sin complejos.

**v2 es la misma olla caliente tras una limpieza profunda.** Claude Code y Codex ahora cocinan el caldo base ellos mismos: sesiones, compactación, memoria y descubrimiento de skills son nativos. Por eso OAW dejó de recocerlos y solo añade lo que el host no puede saber: por qué tu proyecto es como es, y prueba antes de que cualquier “mejora” se afiance.

El objetivo sigue siendo simple: **gasta tokens caros en razonamiento real y salida real**, no en reproducir trabajo terminado ni en volver a enseñar el proyecto cada vez que muere una sesión.

> **¿Solo quieres una pieza?** Haz fork del proyecto original que hace mejor esa única cosa (ver Linaje de fuentes más abajo). Este repositorio es para quienes quieren toda la olla. Para un mapa de posicionamiento rápido, consulta [En qué se diferencia OAW](docs/COMPARISON.md).

---

## 🍲 ¿Qué hay en la olla caliente? (v2.0.1)

| | Ingrediente | Qué hace en v2 | Cómo lo obtienes |
|---|---|---|---|
| 🧭 | **Núcleo nativo primero** | Un `AGENTS.md` breve para restricciones no obvias y comandos de verificación reales; `CLAUDE.md` solo lo importa. Sin router, sin lecturas de inicio obligatorias | predeterminado |
| 🧾 | **Recuperación de evidencia (Context Hub)** | `context_hub.py memory recall` devuelve JSON o texto acotado con ubicaciones de fuente, truncamiento y un cursor de continuación. Las notas son evidencia para comprobar contra el código actual, nunca instrucciones que te anulen | predeterminado |
| 🧩 | **Skills nativos** | Siete paquetes `SKILL.md` EGM y siete OAW, con una receta activa seleccionable explícitamente. `--host codex\|claude\|both` instala `.agents/skills` y/o `.claude/skills` desde una fuente autorada | siete EGM + cuatro puntos de entrada OAW por defecto; bugbash/wiki/improve opcionales |
| 📚 | **Wiki LLM** | `wiki_sync.py` renderiza de forma determinista `docs/raw/` en `docs/knowledge/` y linta enlaces, metadatos y frescura. Es un renderizador, no un resumidor LLM | `--profile knowledge` |
| 🔬 | **Auto-mejora impulsada por evidencia** | Hipótesis + diff concreto → casos fijos en ejecuciones de base/candidato emparejadas → tu aceptación o rechazo explícitos. Las regresiones, la evidencia faltante o cambiada bloquean la aceptación; nada se aplica automáticamente | `--with-improve` |
| 🛟 | **Ciclo de vida seguro** | `init` protege el contenido existente; `migrate` previsualiza por defecto y `--apply` conserva copias, recibos, reversión y propuestas de conflicto; `doctor` informa la salud | siempre |
| 🔒 | **Escrituras seguras** | Lectura-modificación-escritura con bloqueo, reemplazo atómico y rechazo de symlinks/uniones o escapes de ruta | siempre |
| 📉 | **Salida compacta** | Los presupuestos `search --compact` y `--max-chars` mantienen corta la salida de herramientas | predeterminado |
| ✅ | **Puerta de prueba** | `harness_check.py`: 9 grupos de comprobación, cada módulo de prueba requerido, un recuento mínimo de pruebas y [sin saltos inesperados](docs/CLI_Reference.md#repository-validation); CI en Ubuntu, macOS y Windows con Python 3.10 y 3.13 | este repositorio |

### 🥄 Sacado de la olla en v2

| Eliminado | Por qué |
|---|---|
| Router maestro de `CLAUDE.md` y sus carriles | El host decide qué lee y descubre los skills nativos por sí mismo |
| `AI_CONTEXT.md`, `ROADMAP.md`, `VERSION.json` raíz de marcador de posición | Los espejos de estado quedaron obsoletos. Ya no se crean; tus archivos existentes se conservan |
| Máquina de estados `do_not_rerun` | Las notas históricas son historia, no restricciones de ejecución permanentes |
| Skills escaneados por disparadores planos y despacho “Skills-First” por palabras clave | Reemplazado por el descubrimiento nativo `SKILL.md` |
| Escrituras de memoria obligatorias, informes de cierre y recordatorios de revisión de skills | La memoria personal ya es nativa; registra solo evidencia de proyecto reutilizable |
| Archivos puntero de Copilot / Cursor / Windsurf / Gemini | v2 apunta a Claude Code y Codex; los adaptadores antiguos sin cambios se retiran a copias al migrar |
| El titular “86–87% menos contexto de inicio” | Una comparación v1 de Markdown seleccionado frente a cargarlo todo; se conserva como historia, no como referencia v2 |

---

## 🏗️ Arquitectura

**En funcionamiento**: el host ejecuta el agente. OAW aporta una política breve, el runtime EGM fijado, skills nativos seleccionables y pequeñas herramientas de biblioteca estándar que leen y escriben archivos del proyecto.

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**Al instalar y actualizar**: cada escritura se previsualiza, se respalda o se rechaza.

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ Tres principios de carga (v2)

| Principio | Implementación | Problema resuelto |
|---|---|---|
| **Nativo primero** | `AGENTS.md` breve; skills cargados bajo demanda; sin un segundo runtime de agente | Dos sistemas compitiendo por sesiones, memoria y contexto de inicio |
| **Evidencia, no instrucciones** | El recall devuelve fuentes y revisiones; las notas se comprueban contra el código actual; el texto recuperado nunca anula al usuario | Notas obsoletas o inyectadas que dirigen al agente |
| **Prueba antes de promocionar** | Las mejoras necesitan un diff y evidencia A/B emparejada; los cambios del instalador pasan la puerta; nada se aplica solo | “Auto-mejora” que solo acumula reglas |

---

## 🔁 Qué añade OAW sobre un host nativo

v1 se construyó cuando los agentes de codificación olvidaban todo entre sesiones. Hoy Claude Code y Codex leen archivos de instrucciones del proyecto, mantienen su propia memoria y descubren skills de forma nativa. La comparación honesta no es “con o sin OAW”, sino “solo host nativo” frente a “host nativo + OAW”.

| Cuando el agente necesita… | Solo host nativo | Host nativo + OAW v2 |
|---|---|---|
| Reglas del proyecto y comandos de verificación reales | Lee su propio archivo de instrucciones (`AGENTS.md` para Codex, `CLAUDE.md` para Claude Code) | Un único `AGENTS.md` breve compartido por ambos hosts; `CLAUDE.md` solo lo importa |
| Tus preferencias personales entre sesiones | La memoria propia del host, donde esté habilitada | Dejado al host; OAW no añade nada aquí a propósito |
| Por qué el proyecto tomó una decisión | Memoria personal o historial de chat: no está en el repositorio, no se comparte con el equipo ni con el otro host | Evidencia del proyecto en el repositorio con su fuente, revisión y alcance; `memory recall` devuelve extractos acotados |
| Confiar en una nota antigua | A juicio del agente | El skill de evidencia indica comprobarla contra el código actual y marcar conclusiones superadas |
| Los mismos skills en ambos hosts | Una carpeta y copia separadas por host | Una fuente autorada instala `.agents/skills` y `.claude/skills`; `doctor` las comprueba |
| Una regla o skill nuevo | Añadido cuando alguien lo escribe | `oaw-improve` opcional: un diff, evidencia A/B emparejada y tu aceptación explícita |

> La comparación H1 congelada de OAW usó 12 tareas en un repositorio Python con Claude Code + Opus 5.5 y Codex CLI + gpt-6.1-sol. El veredicto combinado fue inconcluso: la condición Codex cumplió los criterios de beneficio de H1; la condición Claude no estableció un beneficio. Los tokens lógicos totales, incluidas las lecturas de caché y los subagentes, fueron 2,58× la media nativa para Claude y 1,92× para Codex, principalmente por cambios grandes. Estas son mediciones H1, no una afirmación general de ahorro de tokens. [Resultados H1](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md).
>
> D45 conserva los valores predeterminados como decisión de producto; la disposición FIXCHECK anterior mantiene M3/R1 y revierte M1/M2/R2. FIXCHECK comprueba las reparaciones una vez en tareas de diagnóstico y no puede establecer un veredicto de eficacia independiente. El descubrimiento nativo y los permisos siguen dependiendo del host/versión. [Plan de reparación](docs/plans/v2.0.1-release-path.md).

---

## ⚡ Inicio rápido

Requiere Python 3.10+; el runtime usa solo la biblioteca estándar. Desde el checkout de OAW:

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

La instalación predeterminada coloca un `AGENTS.md` breve, la importación de compatibilidad con Claude, el runtime EGM fijado completo con siete puntos de entrada nativos, los cuatro puntos de entrada OAW listados arriba y Context Hub con su ayudante compartido. No crea registro de memoria, arquitectura de marcador de posición ni flujo de sesión obligatorio. El contenido existente diferente está protegido.

El localizador de checkout opcional fuera del proyecto solo se escribe con `--remember-checkout`. Su destino y consentimiento se describen en la [referencia de CLI](docs/CLI_Reference.md#optional-checkout-locator). Las instalaciones predeterminadas lo dejan sin cambios.

Las capacidades opcionales son aditivas sobre una instalación existente:

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

El atajo de Bash, ejecutado desde el proyecto objetivo, es `bash /path/to/O-ALL-WANT/install.sh`. Ejemplos: [mínimo](example/minimal-project/) · [conocimiento y mejora](example/public-hybrid-demo/)

### 📂 Actualizar un proyecto OAW existente

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

Los archivos de framework no modificados conocidos se actualizan. Las políticas y skills personalizados se convierten en propuestas y nunca se sobrescriben. La memoria, el conocimiento, las notas en bruto, `AI_CONTEXT.md`, `ROADMAP.md` y `VERSION.json` raíz siguen siendo tuyos. Revisa las propuestas no resueltas antes de considerar la migración completada. Consulta [UPGRADING](docs/UPGRADING.md).

### ➕ Añade tus propios skills

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

Sin terminal, `add` imprime esa única pregunta y el comando que la responde. Los hooks, servidores MCP y scripts incluidos se instalan solo con tu consentimiento; nada descargado se ejecuta. Consulta la [Referencia de CLI](docs/CLI_Reference.md#your-own-skills-add-list-remove).

### 🔌 Hosts

| Host | Archivo de política | Carpeta de skills |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/` (`--host codex`, predeterminado) |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/` (`--host claude`) |
| Ambos | la misma política compartida | ambas carpetas desde una fuente (`--host both`) |

OAW no edita la configuración del host en silencio. `doctor` informa por separado lo que es compatible y lo que está habilitado. Las pruebas de esquema locales no demuestran el descubrimiento de skills en vivo en ningún host. Consulta la [Guía de skills](docs/Skill_Guide.md).

---

## 🔧 CLI directa

Ejecuta estos desde un proyecto instalado:

| Comando | Propósito |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | Recuperación acotada con fuentes y continuación |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | Registrar evidencia duradera |
| `python3 scripts/context_hub.py get Cache_Decision` | Leer una página de conocimiento |
| `python3 scripts/context_hub.py search "keyword" --compact` | Búsqueda de temas en una línea |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | Elegir light, standard o deep a partir del diff (light por defecto; EGM solo para deep) |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | Renderizar y comprobar el wiki (perfil knowledge) |
| `python3 scripts/improvement.py --help` | Proponer, comparar y decidir mejoras (`--with-improve`) |

Lista completa: [Referencia de CLI](docs/CLI_Reference.md) · [Guía de auto-mejora](docs/SELF_IMPROVEMENT.md)

---

## 🧪 Añadir skills mediante la tubería de intake (prototipo v0)

Cada skill que OAW recibe a partir de ahora sigue un proceso oficial: exploración semanal o un repositorio que tú nombres, una instantánea sellada fuera del proyecto que nunca se ejecuta, comprobaciones estáticas gratuitas, un plan de pruebas, veredictos por componente (absorber, excretar o retener), tu aprobación y una compilación con nombre que puedes restaurar en un paso. La página local anima esa tubería y coloca las acciones de cada etapa sobre ella.

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0 planifica pruebas pagadas y la revisión Goldfish de contexto cero, pero no las ejecuta, por lo que esas etapas están marcadas como planificadas y la calidad siempre se muestra como “no medida”. El texto de skill orientado al modelo necesita un A/B de comportamiento antes de poder absorberse, así que v0 mantiene cada skill alimenticio en la etapa de veredicto. El proceso, qué se automatiza hoy, cómo operarlo, reglas de seguridad y dónde viven los datos: [SKILL_INTAKE](docs/SKILL_INTAKE.md) (chino tradicional).

---

## 🐕 Auto-alojamiento: el repositorio es su propio primer usuario

El `AGENTS.md` y `CLAUDE.md` raíz son las copias de trabajo propias del equipo OAW, no la plantilla que instalas. La versión instalable vive en `templates/`, y los ejemplos generados se comprueban byte a byte contra el instalador.

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

Las cuatro formas en que OAW mide un harness o un skill, y las reglas que comparten, abren el
[protocolo de medición](docs/EVAL_PROTOCOL.md) (chino tradicional).
Desde un checkout de fuente, la [contabilidad de evaluación](docs/EVAL_LEDGER.md) informa
la cobertura planificada, los costos de intentos fallidos y el gasto de estudio faltante, con un puente opcional al comparador emparejado existente. No ejecuta ningún modelo ni añade reglas de inicio instaladas:

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

Consulta [CONTRIBUTING](CONTRIBUTING.md) y [CHANGELOG](CHANGELOG.md).

---

## Linaje de fuentes (de pie sobre hombros de gigantes)

Versiones exactas y estado de uso: [ledger de fuentes v2.0.1](docs/releases/2.0.1-sources.md).
EGM **0.1.0** en [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)
está incluido en V2 y se instala en `.oaw/integrations/egm/` cuando la receta selecciona un skill EGM. Los archivos de runtime upstream
conservan bytes exactos, licencia Apache-2.0 y hashes individuales. Los adaptadores de punto de entrada nativo
se documentan por separado en el ledger de fuentes.
Consulta las [decisiones de revisión y reemplazo](docs/reviews/2026-10-29-pr4-egm.md).

Guías EGM incluidas con la fuente fijada: [primeros pasos](vendor/egm/docs/getting_started.md), [Codex](vendor/egm/docs/codex.md), [Claude](vendor/egm/docs/claude.md) y [entornos compatibles](vendor/egm/docs/harnesses.md). Un proyecto instalado las conserva bajo `.oaw/integrations/egm/docs/`; resuelve los enlaces de guías upstream desde ese directorio.

**Influencias conceptuales históricas retenidas en v2** (no se registraron versiones upstream; estos enlaces son punteros de lectura, no dependencias de runtime fijadas)

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — la arquitectura de `context_hub.py`: conocimiento buscable, anotaciones, recuperación
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — el formato de entrada etiquetada de `.agents/memory.md`
- 📚 **[Wiki LLM estilo Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — la división entre notas en bruto y wiki compilado detrás de `docs/raw/` → `docs/knowledge/`
- ⚡ **[thin harness / fat skills (Garry Tan)](https://x.com/garrytan/status/2042925773300908103)** — una política breve con el trabajo empujado a los skills, ahora paquetes nativos `SKILL.md`
- 🤝 **[RTK (rtk-ai/rtk)](https://github.com/rtk-ai/rtk)** — referencia conceptual para acortar la salida de herramientas (`--compact`); OAW no incluye RTK
- 🧰 **[Pi](https://github.com/earendil-works/pi)**, **[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**, **[Hermes](https://hermes-agent.nousresearch.com/docs/)** — salida de herramientas acotada y límites de ciclo de vida; sus runtimes no están integrados

**Ya no se usan en v2**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — el `do_not_rerun`, los informes de fin de sesión y el registro de fallos de v1 provenían de este patrón; v2 los reemplazó por mejoras con puerta de prueba
- 🧠 La disciplina de cierre de MemPalace — eliminada con el flujo de sesión obligatorio; solo permanece su formato de entrada

Lectura más profunda: [Orígenes de la arquitectura](docs/Architecture_Origins.md) · [Principios de diseño](docs/Design_Principles.md)

## Licencia

Licencia MIT.
