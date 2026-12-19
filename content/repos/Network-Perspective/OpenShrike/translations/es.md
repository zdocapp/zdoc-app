![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## Convierte las mejores prácticas de ingeniería en revisiones de código automatizadas y predecibles

La generación de código es rápida. La revisión de código es el nuevo cuello de botella. Los LLM producen pull requests en minutos; revisarlos a fondo sigue llevando horas. Los equipos se ahogan en revisiones o pasan al modo YOLO, y las herramientas actuales no cierran esa brecha. Los linters detectan errores de sintaxis. Las pruebas unitarias comprueban el comportamiento. El objetivo de OpenShrike es verificar sistemáticamente que un cambio siga las decisiones de arquitectura, las prácticas de seguridad y los estándares de ingeniería definidos por tu equipo.

OpenShrike es una herramienta de revisión de código autoalojada y centrada en la seguridad que cubre esa brecha. Tus estándares viven en el repositorio como comprobaciones y políticas en Markdown versionadas dentro de [best_practices/](best_practices/). `shrike init` copia las políticas seleccionadas como archivos Markdown locales en `.openshrike/checks/`, de modo que las comprobaciones que realmente se ejecutan puedan revisarse en el code review y editarse o ampliarse por los mantenedores. A continuación, OpenShrike ejecuta esas comprobaciones locales con [OpenCode](https://github.com/sst/opencode) y genera hallazgos con evidencia, justificación y solución, ya sea en local o en CI, utilizando el proveedor de LLM de tu elección.

> **Cómo funciona:** OpenShrike es la capa de políticas, no el entorno de ejecución del modelo. Orquesta [OpenCode](https://github.com/sst/opencode) para ejecutar tus comprobaciones locales sobre un diff y luego normaliza los resultados en un informe estructurado. Tú aportas el modelo (consulta [Seguridad y privacidad](#seguridad-y-privacidad)).

### Extensión de VS Code — [instalar desde el marketplace](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### Aplicación de terminal — instrucciones de instalación más abajo
![scan screenshot](docs/scan-screenshot.png)

## Por qué OpenShrike

- **Comprobaciones predecibles.** Sabes exactamente qué se verifica en cada PR, no lo que un prompt libre de `/review` haya decidido mirar esa vez.
- **Requisitos como Markdown.** Los estándares viven en el repositorio, versionados y revisables: sin DSL propietario ni paneles externos.
- **Más allá de linters y pruebas.** Haz cumplir límites arquitectónicos, disciplina de pruebas, validación en fronteras, higiene de secretos, tiempos de espera y cancelación, observabilidad y seguridad de API.
- **Corrección automática con agentes.** `shrike fix` lanza un agente para reparar las comprobaciones fallidas antes de que un PR llegue a un revisor humano.
- **BYOK.** Trae tu propia clave y modelo: OpenAI, Anthropic, Bedrock, Azure, Ollama, LMStudio y cualquier otro compatible con OpenCode.
- **Autoalojado.** Se ejecuta en local o en CI con los runtimes `native` y `docker`. Con un modelo local, nada sale de tu máquina; con un proveedor alojado, solo el diff y las definiciones de comprobación que decidas enviar van a ese proveedor bajo tu propia clave. Consulta [Seguridad y privacidad](#seguridad-y-privacidad).

## Instalación

Requisito previo: [Node.js 22+](https://nodejs.org/en/download).

Instala la CLI desde npm:

```bash
npm install -g @networkperspective/openshrike
```

Instala la extensión de VS Code:

```bash
code --install-extension networkperspective.openshrike
```

O instala el paquete de la última versión en GitHub:

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

En Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> Canalizar un script de instalación a tu shell ejecuta código remoto. Si eso no es aceptable en tu entorno, prefiere la instalación mediante npm anterior o [compila desde el código fuente](#compilar-desde-el-código-fuente) después de revisar el árbol de archivos.

## Flujo de trabajo sencillo

Supongamos que `shrike` está en tu `PATH`. Si ejecutas directamente desde este repositorio, usa `./shrike` en su lugar.

```bash
shrike init
shrike scan
```

- `shrike init` es interactivo. Detecta el proyecto, ayuda a configurar el acceso al proveedor de IA, te permite elegir valores predeterminados, escribe `.openshrike/project.json`, `.openshrike/opencode.json` e inicializa `.openshrike/checks/`.
- `shrike scan` utiliza automáticamente esos valores guardados y lee las comprobaciones en Markdown desde `.openshrike/checks/`. Por defecto analiza los cambios sin confirmar en el repositorio actual. Si no hay cambios sin confirmar, un `shrike scan` simple pregunta si debe ejecutar en su lugar un análisis completo del repositorio.
- Vuelve a ejecutar `shrike init` cuando quieras cargar comprobaciones de otras políticas o cambiar los valores predeterminados de modelo, modo de ejecución o paralelismo.

## Qué se comprueba

Las políticas de OpenShrike son conjuntos de comprobaciones para aspectos como:

- límites de arquitectura y dependencias,
- pruebas deterministas y que cubran el comportamiento,
- validación en fronteras e higiene de secretos,
- presupuestos de tiempo, reintentos y cancelación,
- desplegabilidad, señales de salud y observabilidad,
- seguridad de API y modelado de datos.

La biblioteca incluida está documentada en [best_practices/README.md](best_practices/README.md). El objetivo no es duplicar los linters, sino hacer cumplir las prácticas que realmente mantienen los sistemas seguros, mantenibles, observables y fiables.

## Política de ejemplo: baseline shared foundation

Las políticas son simplemente conjuntos de comprobaciones. La [baseline shared foundation](best_practices/policies/baseline-shared-foundation.md) es la base multiidioma que `shrike init` carga por defecto: 19 comprobaciones de alta señal e independientes del lenguaje que dan a un nuevo repositorio una cobertura sólida sin adoptar toda la biblioteca de golpe:

**Seguridad**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — Las operaciones protegidas aplican autenticación, autorización y alcance del principal en la frontera.
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — La entrada externa se valida en las fronteras de confianza.
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — Los datos sensibles no se emiten a registros ni trazas.
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — Los errores visibles para el cliente, las URL y las respuestas públicas no filtran secretos ni detalles internos.

**Fiabilidad**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — Las dependencias salientes tienen presupuestos de tiempo explícitos.
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — Los reintentos están acotados, son deliberados y seguros para la operación.
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — El trabajo reintentado o reentregado es idempotente o deduplicado.
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — Los efectos secundarios y los trabajos posteriores solo se ejecutan tras un commit duradero.
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — El trabajo que puede provocar sobrecarga y el consumo de recursos están acotados.

**Arquitectura**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — Los módulos dependen entre sí mediante límites explícitos y revisables.
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — La dirección de las dependencias sigue la arquitectura en lugar de saltársela.

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — Las operaciones mutables reintentadas son idempotentes de extremo a extremo.
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — Los contratos de API publicados mantienen compatibilidad hacia atrás dentro de una misma versión.
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — Las API externas devuelven contratos de error legibles por máquina.

**Datos**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — Las mutaciones de estado duradero son atómicas, seguras ante rollback y correctas frente a concurrencia.

**Operaciones**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — La configuración se valida semánticamente antes de aplicarse.
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — Los servicios exponen señales de salud significativas.
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — La telemetría de producción por unidad está estructurada y es completa.
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — El trabajo que cruza fronteras conserva la correlación y la atribución de dependencias.

Esta es una política entre muchas. Explora el conjunto completo de comprobaciones y políticas —incluidas las bases por lenguaje— en la **[biblioteca de mejores prácticas](https://openshrike.networkperspective.ai/library/)**.

### Cómo se ve un hallazgo

Cada comprobación ejecutada emite un resultado estructurado. Una comprobación fallida tiene aproximadamente este aspecto (ilustrativo):

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

Las comprobaciones se resuelven como `pass`, `fail` o `unknown`. Se usa `unknown` cuando una regla no aplica al diff o la evidencia es demasiado débil para justificar un `fail`: OpenShrike prioriza `unknown` frente a los falsos positivos.

## Referencia de comandos

Cada comando tiene la opción `--help` con la lista completa de parámetros. Los ejemplos siguientes cubren los casos habituales.

### `shrike init`

Inicializa de forma interactiva los valores predeterminados de Shrike en el directorio local `.openshrike`.

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

Ejecuta una comprobación o un paquete de políticas sobre un repositorio. Después de `shrike init`, un `shrike scan` simple usa los valores guardados en `.openshrike/project.json` y ejecuta las comprobaciones Markdown en `.openshrike/checks/`.

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

Corrige una por una las comprobaciones fallidas y vuelve a comprobarlas. Útil para cerrar la cola larga de infracciones mecánicas antes de una revisión humana.

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## Salida y códigos de salida

- `--output markdown` es el valor predeterminado y emite informes y mensajes de error legibles por humanos.
- `--output json` emite informes y sobres de error legibles por máquina.

Los escaneos sin interfaz (`shrike scan --no-ui`) también guardan una revisión de PR en `.openshrike/review.md` y `.openshrike/review.json`. La salida Markdown incluye la revisión; la salida JSON por stdout sigue siendo el informe de escaneo original. Un escaneo nativo con comprobaciones fallidas realiza una solicitud adicional al modelo configurado usando el Markdown del escaneo guardado. Los escaneos con Docker, los escaneos sin fallos y la síntesis fallida usan en su lugar un resumen local. `--last-scan` reproduce la salida guardada sin llamar al modelo.
- Código de salida `0`: sin comprobaciones fallidas.
- Código de salida `1`: error de comando o de tiempo de ejecución.
- Código de salida `2`: una o más comprobaciones fallidas.

## Seguridad y privacidad

OpenShrike es autoalojado y guarda su configuración y comprobaciones en tu repositorio bajo `.openshrike/`. Conviene dejar claros dos hechos:

- **Tu proveedor de modelos ve lo que le envías.** OpenShrike es BYOK. Cuando configuras un proveedor alojado (OpenAI, Anthropic, Bedrock, Azure, …), el diff en revisión y las definiciones de comprobación relevantes se envían a la API de ese proveedor bajo tu propia clave y sujetos a su política de datos. Para una revisión totalmente local en la que nada salga de la máquina, configura un modelo local como Ollama o LMStudio.
- **El runtime `docker` aísla la ejecución, no la salida de red.** Ejecuta las comprobaciones en un contenedor efímero; por sí solo no impide que la llamada al modelo llegue a un proveedor alojado.

Para informar de un problema de seguridad, consulta [SECURITY.md](SECURITY.md). <!-- TODO: add SECURITY.md with a contact/process -->

## Compilar desde el código fuente

Requisito previo: [Node.js 22+](https://nodejs.org/en/download).

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

Si `~/.local/bin` no está en tu `PATH`, añádelo en el perfil de tu shell. `shrike init` espera una terminal interactiva.

### Desarrollo

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

El lanzador `./shrike` usa `tsx src/cli.ts` cuando está disponible y recurre a `dist/cli.js` en caso contrario.

Mantén la lógica compartida de escaneo, corrección y configuración en `src/lib`. La CLI conecta `src/commands` con la interfaz de Ink en `src/ui`; los workers sin interfaz omiten la UI. La extensión de VS Code en `src/vscode` usa la biblioteca directamente, no la CLI. Ejecuta `npx vitest run tests/architecture.test.ts` para comprobar las importaciones y los ciclos.

### Publicar un paquete

Crea un paquete local del framework:

```bash
scripts/publish.sh
```

Instala desde el paquete del framework publicado:

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## Contribuir

Los issues y pull requests son bienvenidos. Si vas a añadir o modificar comprobaciones, consulta las reglas de autoría en [best_practices/README.md](best_practices/README.md).

## Licencia

Publicado bajo la [Licencia MIT](LICENSE).
