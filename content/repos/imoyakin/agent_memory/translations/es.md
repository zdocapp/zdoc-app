# Agent Memory

Agent Memory es un sistema de memoria local-first para agentes de programación. Proporciona al agente una memoria de proyecto persistente que sobrevive a reinicios de contexto, nuevas sesiones y distintos días de trabajo sin enviar la base de datos de memoria a un servicio alojado.

Úsalo cuando quieras que un agente recuerde convenciones del proyecto, decisiones, fallos conocidos, preferencias del usuario, datos del entorno y conclusiones de investigación, y recupere ese contexto antes de futuros trabajos.

## Qué hace

- Almacena recuerdos persistentes como registros estructurados con contenido, resumen, claves, etiquetas, fuente, confianza, metadatos de fiabilidad y estado de embedding.
- Busca en la memoria mediante coincidencia exacta más búsqueda vectorial, devolviendo resultados orientativos que el agente debe contrastar con el estado real del repositorio.
- Ejecuta un servicio residente por raíz de proyecto para supervisar las tareas de embedding, Qdrant, el estado de IPC y el descubrimiento de procesos locales.
- Utiliza almacenamiento local de Qdrant por defecto. No requiere Docker.
- Se instala como una skill de Codex con un punto de entrada estable `bin/agent-memory`.
- Inyecta un bloque gestionado en `AGENTS.md` para que futuros agentes sepan cómo descubrir, buscar y escribir en la memoria del repositorio actual.
- Proporciona una pasarela local y un proxy del panel de Qdrant para inspección visual.
- Admite instalaciones binarias desde GitHub Releases o compilaciones locales desde el código fuente con Cargo.

La memoria es orientativa. Las instrucciones actuales del usuario, el contenido vivo del repositorio, la documentación oficial y la salida reciente de herramientas siempre tienen prioridad sobre la memoria almacenada.

## Instalación

Clona este repositorio como directorio de skill:

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

El instalador ofrece dos modos:

- La instalación binaria descarga `agent-memory-<platform>` desde GitHub Releases en `bin/`.
- La instalación desde fuente compila este checkout localmente con Cargo.

Ambos modos convergen en:

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

El modo seleccionado, la etiqueta de lanzamiento, la plataforma y la fecha de comprobación semanal de actualizaciones se guardan en `bin/install-state.json`. Este archivo contiene metadatos locales de ejecución y no se sube al repositorio.

Después de instalar o actualizar la skill, reinicia Codex para que se cargue la `SKILL.md` actualizada.

## Inicializar un proyecto

Ejecuta la configuración desde el repositorio que recibirá la memoria:

```bash
agent-memory setup
```

Edita el archivo `memory.yaml` generado con tu proveedor de embeddings, modelo, dimensión y endpoint. Luego inicializa el estado de ejecución e inicia el servicio supervisado:

```bash
agent-memory init --start-service
```

Por defecto, la configuración escribe `.agents/agent_memory/memory.yaml` y registra esa ruta en un bloque gestionado de `AGENTS.md`. El descubrimiento comprueba este orden:

1. Puntero de configuración de memoria en `AGENTS.md`
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

Usa `--config` cuando quieras ubicar la configuración en otra ruta compatible. Haz commit de `assets/memory.example.yaml` como ejemplo compartido; mantén los archivos reales `memory.yaml` en local salvo que tu proyecto desee compartirlos intencionadamente.

## Flujo diario del agente

Descubrir la configuración activa:

```bash
agent-memory --agent memory discover
```

Buscar antes de tareas sensibles al historial:

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

Añadir memoria persistente tras hallazgos respaldados por evidencia:

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

Generar embeddings para registros pendientes:

```bash
agent-memory --agent service worker --once
```

La salida legible por humanos es la predeterminada. Los agentes, scripts, pruebas e integraciones deben pasar `--agent` y analizar JSON en lugar de raspar tablas de terminal.

## Modelo de ejecución

El estado de ejecución es local a la raíz del proyecto salvo que `--root` o `memory_root` apunte a otra ubicación:

- `.memory/config.json` almacena la configuración de ejecución normalizada.
- `.memory/service.json`, `.memory/service.lock` y `.memory/service.log` rastrean el servicio residente.
- `.memory/qdrant/<project>-<storage.instance_uuid>/` almacena los datos locales de Qdrant.
- `.memory/qdrant-server.json` y `.memory/qdrant-server.log` rastrean el proceso de Qdrant propiedad del servicio.

Los registros viven únicamente en la base de datos vectorial configurada. No existe ninguna base de datos activa en JSONL, SQLite ni archivos ad hoc. Los nuevos registros se insertan con `embedding_status: pending`; el worker actualiza el mismo punto pasando por `embedding`, `embedded` o `failed`.

Qdrant solo lo inicia el servicio residente `agent-memory`. Si el endpoint configurado ya está ocupado por un proceso de Qdrant que no depende del servicio de esta raíz, el arranque falla en lugar de reutilizar silenciosamente la base de datos equivocada.

## Servicio e interfaz

Iniciar o reutilizar el servicio residente:

```bash
agent-memory service start
agent-memory service status
```

Listar procesos locales de Agent Memory:

```bash
agent-memory ps
```

Abrir el panel local de Qdrant a través de la pasarela de Agent Memory:

```bash
agent-memory service ui start
```

La URL devuelta tiene este aspecto:

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

La pasarela también puede adjuntar pasarelas remotas reenviadas explícitamente por SSH:

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory no crea túneles SSH ni inicia devoluciones de llamada desde hosts remotos.

## Actualizaciones

Ejecuta una comprobación semanal de versiones desde la raíz de la skill:

```bash
scripts/install-agent-memory.sh --check-updates
```

Las instalaciones binarias se actualizan en silencio reemplazando `bin/agent-memory` y refrescando los archivos de la skill empaquetados en el lanzamiento. Las instalaciones desde fuente no se recompilan en silencio; el script indica al agente que pregunte al usuario si desea actualizar, ya que las recompilaciones con Cargo pueden tardar.

Las comprobaciones de actualización y las actualizaciones de paquetes no sobrescriben `memory.yaml`, `.memory/` ni `.agents/agent_memory/` del repositorio de destino.

## Lanzamientos

Los GitHub Releases se generan mediante CI a partir de etiquetas de versión:

```bash
git tag v0.1.0
git push origin v0.1.0
```

El flujo de lanzamiento compila y sube:

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- archivos `.sha256` correspondientes
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

El paquete de lanzamiento de la skill contiene el texto de la skill, los scripts de instalación, el código fuente en Rust, recursos, referencias y documentos de diseño. No contiene el estado local de ejecución de `memory.yaml`, `.memory/`, `.agents/` ni `bin/`.

Los binarios de lanzamiento utilizan el perfil release de Cargo de este repositorio, que prioriza un tamaño de paquete reducido con `opt-level = "z"`, LTO, una sola unidad de generación de código, símbolos eliminados y `panic = "abort"`.

## Configuración

Configuración local predeterminada de embeddings con Ollama:

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

Embeddings compatibles con OpenAI:

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

Para proveedores compatibles con OpenAI, pasa las credenciales mediante variables de entorno como `OPENAI_API_KEY`. No guardes claves de API en `memory.yaml`.

Para consultar el contrato completo de configuración, revisa `references/configuration.md`.

## Desinstalación

Eliminar la integración de un proyecto:

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

El script de desinstalación elimina únicamente el bloque gestionado exacto de AGENTS generado por Agent Memory. Si un usuario editó ese bloque marcado, la desinstalación lo deja intacto.

## README multilingüe

zdoc se describe actualmente como una herramienta gratuita que traduce los README de GitHub a varios idiomas y los mantiene actualizados:

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

Mientras zdoc siga siendo gratuito para este repositorio, úsalo como punto de entrada público para el README multilingüe. Si introduce requisitos de pago o deja de dar servicio a este repositorio, mantén el README en inglés como fuente de verdad y publica las traducciones desde archivos Markdown gestionados en el propio repositorio.
