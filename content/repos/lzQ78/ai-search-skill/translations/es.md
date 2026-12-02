<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill es una CLI local de orquestación de búsqueda multiproveedor para agentes de IA.

No intenta ser otro motor de respuestas tipo chatbot. Su trabajo es recopilar evidencia: buscar en varios proveedores, obtener las páginas originales cuando sea posible, deduplicar URLs, puntuar fuentes, señalar conflictos simples y devolver un paquete JSON estable que un agente pueda usar para redactar una respuesta respaldada por fuentes.

El proyecto es autónomo. La raíz del repositorio incluye `SKILL.md`, por lo que el propio repositorio actúa como el directorio de la skill tras la configuración.

La instalación del directorio de la skill es independiente de la instalación del paquete de Python. El directorio de la skill contiene el árbol de código fuente, pero Python no importa automáticamente los directorios de skills de Codex. Los comandos orientados al agente deben ejecutarse desde la raíz de la skill con `python aisearch.py ...`; `python -m aisearch ...` está pensado para entornos donde el paquete se ha instalado con `python -m pip install -e .`.

## Por qué existe esto

Los agentes de IA a menudo necesitan información externa actualizada, pero la búsqueda web sin procesar no es suficiente. Los fragmentos de búsqueda pueden estar desactualizados, duplicados, sesgados por el proveedor o generados por modelos. Este proyecto separa la recuperación de la síntesis.

La idea central es sencilla:

1. Planificar la consulta.
2. Buscar a través de los mejores proveedores disponibles.
3. Obtener las fuentes originales cuando sea posible.
4. Puntuar la evidencia por relevancia, actualidad, autoridad y señal del proveedor.
5. Devolver JSON, no prosa.

El agente sigue siendo responsable de la respuesta final. `aisearch` proporciona la capa de evidencia debajo.

## Qué hace

- Búsqueda multiproveedor a través de Tavily, Brave, Exa, Jina y Perplexity.
- Obtención de páginas originales a través de Firecrawl, Jina, Tavily, Exa y opcionalmente MinerU.
- Detección de intención de consulta para entradas factuales, de estado, comparación, tutorial, exploratorias, noticias, recursos, técnicas, académicas y URLs.
- Presupuestos de búsqueda basados en perfiles: `quick`, `balanced` y `deep`.
- Canonicalización y deduplicación de URLs.
- Puntuación de fuentes con palabras clave, actualidad, autoridad, impulso de dominio, señal del proveedor y bonificación por obtención completa.
- Detección de conflictos para discrepancias simples de año entre fuentes.
- Extracción de referencias de hilos de issues/PR de GitHub.
- Salida JSON estable para agentes posteriores.

Perplexity se trata como `ai_synthesis`. Puede aportar pistas, pero no basta por sí solo para afirmaciones de alta confianza.

## Proveedores

| Proveedor | Búsqueda | Obtención | Notas |
|---|---:|---:|---|
| Tavily | Sí | Sí | Web general y consultas sensibles a la actualidad. |
| Brave | Sí | No | Búsqueda web amplia. |
| Exa | Sí | Sí | Descubrimiento técnico, semántico, académico y de recursos. |
| Firecrawl | No | Sí | Respaldo para raspado de páginas. |
| Jina | Sí | Sí | La búsqueda requiere `JINA_API_KEY`; la obtención puede ejecutarse sin clave. |
| Perplexity | Sí | No | Solo síntesis de IA; se trata como pistas. |
| MinerU | No | Sí | Respaldo opcional para páginas con alta fricción. |

Se permiten claves de proveedor faltantes. Los proveedores sin credenciales se omiten a menos que admitan acceso sin autenticación.

## Estructura del proyecto

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para ver el diseño a nivel de módulo.

## Instalación

Se requiere Python 3.11 o superior.

Para uso como skill:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Para desarrollo y pruebas:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

En macOS o Linux:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` significa instalación editable. Vincula el árbol de código fuente local en el entorno de Python, por lo que los cambios en el código surten efecto de inmediato. `[dev]` solo añade dependencias de desarrollo como `pytest`.

Ejecuta desde la raíz del repositorio a través del shim cuando uses esto como skill de agente:

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Aún necesitas las dependencias de Python de `pyproject.toml` en tu entorno.

Rellena solo las claves que quieras usar. La plantilla agrupa las variables por propósito y marca todas las claves de proveedor como opcionales:

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

Comprueba el estado local de los proveedores:

```bash
python aisearch.py doctor
```

## Uso como Skill

Este repositorio tiene un `SKILL.md` en la raíz. Después de clonar el repositorio e instalar las dependencias de Python, un agente puede usar el propio repositorio como directorio de skill. El agente debe ejecutar comandos desde esa raíz de la skill para que `aisearch.py` pueda cargar el árbol de código fuente local y `.env`.

Flujo mínimo de trabajo:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

Luego expón este repositorio al sistema de skills de tu agente.

Instala todo el directorio del repositorio, no solo `SKILL.md`. La skill llama a la CLI local y necesita el árbol de código fuente y `.env` junto a ella.

Consulta [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md) para ver las rutas de instalación en Cursor, Claude Code y Codex.

## Uso de la CLI

Ejecutar investigación completa:

```bash
python aisearch.py research --query "latest Python release" --format json
```

Ejecutar una consulta de comparación con impulso explícito de puntuación:

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

Investigar un issue de GitHub y extraer referencias del hilo:

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

Solo buscar, sin obtención ni verificación:

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

Obtener una URL:

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## Opciones de investigación

Los perfiles controlan el costo y la profundidad:

| Perfil | Comportamiento |
|---|---|
| `quick` | Menos proveedores, las 2 mejores obtenciones. |
| `balanced` | Predeterminado, como máximo 4 proveedores de búsqueda, las 5 mejores obtenciones. |
| `deep` | Uso más amplio de proveedores, las 10 mejores obtenciones. |

Opciones útiles:

| Opción | Significado |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | Anular la detección automática de intención. |
| `--domain-boost github.com,docs.example.com` | Aumentar la puntuación de autoridad para los dominios seleccionados. |
| `--thread-depth 0|1|2|3` | Seguir referencias de hilos. |
| `--max-thread-fetches 3` | Limitar las obtenciones de hilos. |
| `--content-fallback auto|off|mineru` | Controlar la extracción de respaldo. |

La intención afecta a la expansión de consultas, el enrutamiento de proveedores, el manejo de la actualidad y la puntuación de fuentes.

## Contrato de salida

`research` devuelve JSON con esta estructura de nivel superior:

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

Campos importantes:

| Campo | Significado |
|---|---|
| `plan` | Intención detectada, ángulos de consulta generados, actualidad y presupuestos. |
| `sources` | Candidatos de evidencia deduplicados. Prefiere fuentes obtenidas frente a fragmentos. |
| `claims` | Resumen mínimo de evidencia para el agente. No es prosa final. |
| `conflicts` | Conflictos simples detectados entre fuentes. |
| `thread_refs` | Referencias encontradas en issues de GitHub, PRs o páginas tipo hilo. Tratar como pistas hasta obtenerlas. |
| `content_artifacts` | Salidas trazables de extractores de respaldo como MinerU. |
| `provider_runs` | Estado, tiempos y errores por proveedor. |

## Diagnóstico de respuesta

Cuando un agente usa esta skill, la respuesta final debe comenzar con un bloque de diagnóstico en chino construido a partir de `provider_runs`, por ejemplo:

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

Si ningún proveedor devolvió evidencia utilizable, el agente debe indicarlo explícitamente antes de responder:

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

Esto es intencional. Hace visibles para el usuario las claves faltantes, las claves caducadas, los fallos de proveedores y las búsquedas vacías.

## Principios de diseño

- La evidencia primero. La CLI devuelve datos estructurados en lugar de redactar la respuesta final.
- Los fallos de proveedores están aislados. Un proveedor fallido no debe hacer fallar toda la ejecución.
- La síntesis de IA no es prueba. La salida de búsqueda generada por modelos se trata como una pista.
- La obtención de la fuente importa. Los fragmentos son útiles, pero las páginas obtenidas tienen mayor peso.
- Los contratos permanecen estables. Los nuevos campos deben ser aditivos siempre que sea posible.
- El `SKILL.md` raíz es el único punto de entrada oficial de la skill.

## Pruebas

```bash
python -m pytest
```

La suite de pruebas cubre el enrutamiento del planificador, las cargas útiles de los proveedores, el respaldo del lector, la verificación, el comportamiento de la CLI, la puntuación y la extracción de referencias de hilos.

Las pruebas con proveedores en vivo no están habilitadas por defecto. Úsalas solo al añadir comprobaciones reales de API:

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell:

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## Limitaciones actuales

- La detección de conflictos es intencionadamente simple. Detecta discrepancias obvias de año, no contradicciones completas a nivel de afirmación.
- La compatibilidad con MinerU es opcional y depende de un `MINERU_API_TOKEN` válido.
- La extracción de hilos se centra primero en referencias de issues/PR de GitHub. HN, Reddit, V2EX y páginas genéricas utilizan una extracción más ligera de URLs/referencias.
- La salida está diseñada para agentes. Por defecto no es un informe legible por humanos.
