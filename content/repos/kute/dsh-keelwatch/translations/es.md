<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![panel](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> La imagen anterior utiliza el modo de datos de muestra del panel (`?demo=1`) para mostrar el diseño; una página real muestra tus propias sesiones.

Keelwatch te ayuda a responder una pregunta práctica antes de actualizar DeepSeek Harness (DSH): **¿seguirán funcionando las herramientas de las que dependen tus sesiones?** La versión 2 combina la supervisión de plugins en vivo con una CLI local para inspección, ensayos de actualización y recuperación.

| Problema | Lo que ves | Lo que hace keelwatch |
|:---|:---|:---|
| Un plugin deja de funcionar silenciosamente | DSH arranca bien, pero falta una capacidad | Lee el resultado de carga de cada bundle e informa el paquete exacto que falló |
| Una sesión pierde una herramienta tras actualizar | Una llamada que antes funcionaba desaparece o cambia de forma | Compara las llamadas directas previas con los nombres de herramientas y esquemas de entrada del encabezado de solicitud más reciente |
| DSH no puede arrancar | La GUI y el informe del chat no están disponibles | Inspecciona los manifiestos y parches locales, compara con un punto de control y puede restaurar la configuración gestionada por Keelwatch |
| El repositorio upstream cambió y la próxima reinstalación fallará | Funciona hoy, falla tras actualizar | Compara los rangos de dependencias declarados con el registro y clasifica la deriva (major / minor / patch) |
| Una herramienta dañada se reintenta sin parar | Se queman tokens y los turnos se vuelven lentos | Aplica opcionalmente un enfriamiento por sesión y herramienta. Se excluyen las cancelaciones del usuario y los bloqueos del freno |
| El coste de tokens es un misterio | Facturas altas sin atribución | Atribuye los tokens visibles por origen (`user` / `model` / `tool` / `plugin:xxx`) y enumera los mensajes individuales más costosos |

## Primero, ¿qué es un bundle?

Un **perfil (profile)** de DSH (`~/.dsh/profiles/<name>/`) es una composición de plugins. La unidad que instalas es un **bundle**: un paquete npm más un parche de configuración (`cordis.patch.yml`) que inserta varias *filas (rows)* de plugins en tu perfil. Por lo tanto, «un plugin está roto» puede significar que el paquete falló al cargarse o que una fila está mal configurada. La línea `bundles:` del informe corresponde a la capa de paquetes; `row` corresponde a la capa de configuración.

## Instalación

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**En el mercado de plugins de DSH**: no existe un índice central — añade esta URL en Plugins → Discover → Add index source:

```
https://kute.github.io/dsh-keelwatch/index.json
```

Rango de DSH compatible: `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. El paquete requiere Node `>=22.19`. Los lanzadores de DSH utilizados en CI requieren `^24.22.3 || >=26.13.1`. Para DSH 0.2.x usa Keelwatch 0.4.3.

## CLI: comprobar una actualización

Desde una copia clonada, sustituye `keelwatch` por `node lib/cli.js` en los comandos siguientes. En un proyecto npm con el paquete instalado, usa `./node_modules/.bin/keelwatch`. El perfil predeterminado es `web`; pasa `--profile` explícitamente para trabajar con otro. La salida es JSON. `--out file.json` crea un archivo nuevo y se niega a sobrescribir uno existente.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor` (alias `inspect`) y `preflight` inspeccionan los archivos sin importar código candidato. Una comprobación de destino cubre rangos de motor, dependencias, filas de parche e indicios de compatibilidad seleccionados. `preflight` termina con **0** en comprobaciones estáticas sin hallazgos, **1** ante una incompatibilidad bloqueante y **2** por riesgos, evidencia insuficiente o entrada no válida. `doctor` también informa hallazgos no bloqueantes en JSON con código de salida 0.
- Los demás comandos requieren una observación guardada. `sessions --from-profile old --profile new` relaciona el mismo seudónimo de sesión entre perfiles. `missing` y `changed` comparan con llamadas directas exitosas anteriores; `unknown` indica que no hay evidencia actual disponible. La presencia por sí sola no demuestra la ejecución. `impact` se basa en preajustes observados y asignaciones explícitas de `toolToBundle`.
- `simulate` reproduce los resultados registrados frente a la política predeterminada con el umbral de errores consecutivos indicado (2–100). `successes` cuenta las llamadas exitosas que habría bloqueado.

### Ejecutar un ensayo local

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

Usa rutas absolutas a archivos `lib/bin.js` de DSH de confianza y bundles locales con las dependencias instaladas. Cada prueba ejecuta código en un perfil headless temporal con un modelo simulado en loopback. **Esto no proporciona ningún sandbox del sistema operativo.** El modelo solo solicita el estado de `keelwatch_report`. `--tool` comprueba una declaración; nunca vuelve a ejecutar una llamada de herramienta capturada. `--profile` compara los requisitos observados con el encabezado headless, que puede diferir de un preajuste Web. Una comparación con línea base marca las herramientas eliminadas o modificadas. `isolate` necesita una base que funcione y una combinación reproducible que falle; mantiene juntas las dependencias declaradas.

### Guardar una línea base y recuperar

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

Crea el punto de control **antes** de realizar cambios, tras observar una fila activa y una llamada directa exitosa en esta ejecución. El perfil tiene un único punto de control. `verify` comprueba en la última sesión o en `--session <pseudonym>` si hay esquemas coincidentes y resultados directos exitosos desde el inicio. Termina con 1 si falta evidencia o falla alguna comprobación.

Revisa `configChanges` y `canRestoreRow`. Para aplicar la vista previa, ejecuta `keelwatch recover --profile keelwatch-verify --confirm <patch>` usando el identificador de `patch` **actual**. La recuperación hace copia de seguridad del parche y modifica únicamente la `config` gestionada por Keelwatch. Las versiones de paquetes, el resto de filas y el YAML escrito a mano permanecen intactos. Reinicia y vuelve a verificar.

## Configuración

Elige cómo gestionar la sobrescritura del perfil:

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. Al guardar se validan los valores y se reemplaza la `config` de la fila por un mapeo JSON de una sola línea tras crear una copia de seguridad.
2. **YAML** — edita directamente `~/.dsh/profiles/<profile>/cordis.patch.yml`. La GUI trata un mapeo de bloque escrito a mano como de solo lectura.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## Panel (opcional, desactivado por defecto)

Actívalo en la página de configuración del plugin o en YAML:

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

Abre **打开仪表盘 ↗** desde la página de configuración o visita `/keelwatch/dashboard` en el mismo origen de DSH. Usa `?demo=1` para datos sintéticos o `?lang=en` para inglés.

Las ocho pestañas cubren capacidades, sesiones, trazas, uso, incidentes, cambios, protección y actualización/recuperación. Filtra por sesión o herramienta y exporta un resumen de incidentes con marcas de tiempo, recuentos, tipos de eventos, códigos y duraciones. Debajo de las pestañas figuran el estado de los bundles, la deriva, el estado del freno, los tiempos de herramientas, las fuentes de tokens, los mensajes más costosos, una tendencia de siete días y el historial reciente.

Mantén DSH vinculado a loopback. Las rutas de panel, estado, configuración e historial requieren el token de la GUI cuando el host lo anuncia. De lo contrario, comparan el host de `Origin` con `Host` cuando está presente; las solicitudes sin `Origin` pueden pasar. Desactivar el panel solo elimina las rutas del panel y de estado.

## Cómo se ejecuta la detección

| Comprobación | Cuándo |
|:---|:---|
| Estado de bundles (¿algún fallo de carga?) | 5 s tras el arranque y luego según la programación del radar si está activado |
| Deriva de dependencias | Al arrancar y después cada `checkIntervalHours` |
| Freno de fallos | En tiempo real: se cuenta tras cada llamada y se aplica antes de la siguiente |
| Tokens / latencia | Acumulados en tiempo real, resumidos bajo demanda |

`checkIntervalHours` (por defecto 24, `0` = solo al arrancar) define las comprobaciones periódicas. Los informes y las solicitudes del panel comparten una caché de escaneo de corta duración y pueden desencadenar un nuevo escaneo.

## Cómo recibes los avisos

1. **Registros (logs)** — los hallazgos graves también van a `stderr` (p. ej., `~/Library/Logs/dsh-web.err.log`), de modo que persisten sin abrir una sesión.
2. **Página del plugin** — una lista de *recent detections* con hora, nivel y una línea bilingüe por entrada.
3. **Chat** — `keelwatch_report` para obtener el informe completo junto con una conclusión.

Nunca inyecta ruido de supervisión en tu conversación: el envío automático consume contexto; consultar bajo demanda es más limpio.

## Dónde se guarda el historial

| Ubicación | Contenido |
|:---|:---|
| Página del plugin → recent detections | Últimas 20 entradas: hora, nivel, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | Registros sin procesar (`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | Los mismos datos por HTTP |

`DSH_HOME` apunta por defecto a `~/.dsh`. En 2.0 cada perfil tiene su propio directorio. Los archivos antiguos de historial compartido y freno se ignoran. El historial se compacta a 500 entradas y `retentionDays` (7 por defecto). `runtime.json` conserva hasta 64 sesiones y 512 eventos recientes. El estado de ejecución y del freno (`brake.json`) se vuelca a disco cada 30 segundos y durante la descarga normal. Un `checkpoint.json` explícito permanece hasta que se reemplaza o elimina.

El grabador almacena seudónimos de sesiones y llamadas, nombres, huellas de esquema, uso y resultados. Omite prompts, argumentos de herramientas y resultados. Configura `captureRuntime: false` para dejar de grabar instantáneas de ejecución; desactivar solo la atribución de costes puede mantener activa la grabación si el radar o el panel están habilitados. Los archivos existentes se conservan. `previews: true` puede exponer extractos de mensajes en los informes en vivo y en el panel. Trata los puntos de control, las copias de seguridad de configuración y las exportaciones como información privada.

## El informe

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

Cada sección incluye una lectura `EN:` y otra `ZH:`, y el informe concluye con una única `Conclusion` que te indica si debes actuar:

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

Notas para leerlo:

- `bundles` es la capa de paquetes (incluidos los bundles incluidos pero desactivados); `drift` escanea los paquetes cuyo `package.json` existe realmente en disco, por lo que los recuentos difieren.
- `no findings` con `alertLevel: major` solo significa que nada cruzó un límite de versión mayor; establece `all` para ver también los menores.
- `unattributed` significa que el origen no estaba disponible, por ejemplo porque un mensaje es anterior al arranque o su registro expiró.

## Lo que deliberadamente no hace

El host controla los tiempos de espera, las cancelaciones y los recordatorios de llamadas repetidas. Keelwatch no interfiere con las llamadas en curso ni modifica el código fuente de los plugins.

## Precisión de la atribución

| Dimensión | Precisión |
|:---|:---|
| Total de sesión, presión de contexto | Exacta (`ctx.tokenMeter` del host) |
| Tokens por tipo de origen del mensaje | Exacta para eventos observados tras cargar keelwatch |
| Latencia y tasa de error por herramienta | Llamadas con ejecución y resultado final emparejados; p95 utiliza las últimas 200 muestras por herramienta |
| Atribución a un paquete npm | Asignaciones explícitas de herramientas o etiquetas de origen proporcionadas por el plugin |

## Desarrollo

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

Usa pnpm 11 para desarrollo. `test/e2e-cordis.test.mjs` monta el plugin con Cordis real. Solo `tools` se inyecta estáticamente. Los temporizadores se resuelven mediante `std:timer`, el servicio heredado `timer` o un temporizador de Node vinculado al ciclo de vida.

Verificación y reversión: [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## Licencia

[MITNC-1.1](LICENSE) (MIT + No Capture License) — código disponible, no es código abierto OSI.
