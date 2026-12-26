<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

Andamiaje base de agentes basado en **AgentScope Java 2.0.5** y **Spring Boot 3.1.12**, que cubre los componentes principales y las capacidades de Harness.
El ensamblado del agente se apoya principalmente en la Builder API de la documentación oficial de AgentScope 2.0.5, mientras que Spring se encarga del enlace de configuración y la gestión del ciclo de vida de los Beans.
Incluye una página de chat y una consola de administración sin paso de compilación (adaptación automática al tema claro/oscuro del sistema), con soporte para conversaciones en streaming, proceso de razonamiento, llamadas a herramientas, confirmación HITL, carga de archivos adjuntos y 6 niveles de permisos; el backend ofrece una Run API asíncrona + SSE, cola Kafka, cambio en caliente de la configuración de modelos y escalado multinodo.

El proyecto se divide en dos capas según su responsabilidad, **sin mezclar las capacidades del andamiaje con la inicialización de demostración**:

- `org.example.scaffold.*`: Capa de andamiaje. Aquí residen el ensamblado del agente (enlace de configuración, modelos, herramientas, middleware, permisos, almacenamiento de estado, `HarnessAgent`), persistencia en base de datos, recorte de AgentState y hooks de preparación del espacio de trabajo; las herramientas y middlewares incluidos son implementaciones de ejemplo del andamiaje que puedes reemplazar según tu negocio, y no forman parte de la inicialización de demostración.
- `org.example.demo.*`: Inicialización y ejecución de demostración. Contiene únicamente los datos/flujos de inicialización necesarios para ejecutar el ejemplo y los controladores de demostración: copia de plantilla de espacio de trabajo de ejemplo (`DemoWorkspaceInitializer`), plantilla de permisos por defecto de ejemplo (`DemoPermissionConfiguration` / `DemoPermissionPolicy`), ejecutor de demostración (`AgentDemoRunner`) y demostración de canales (`ChannelDemo`). En producción, estos espacios de trabajo y permisos deben estar preconfigurados (o distribuidos mediante despliegue/centro de configuración), por lo que este paquete puede eliminarse directamente.

## Tabla de contenidos

- [Vista previa de la interfaz](#界面预览)
- [Documentación](#文档)
- [Ejecución](#运行)
  - [0. Dependencias externas e inicialización de la base de datos (obligatorio antes del primer inicio)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. Configuración del modelo](#1-配置模型)
  - [2. Inicio](#2-启动)
  - [3. Run API asíncrona y SSE](#3-异步-run-api-与-sse)
  - [4. Página de chat](#4-聊天页面)
  - [5. Consola de administración](#5-管理后台)
  - [6. Capacidades de extensión y configuración para producción](#6-扩展能力与生产化配置)
- [Estructura de directorios](#目录结构)
- [Mapeo de componentes y código](#组件与代码映射)
- [Gestión en Spring](#spring-管理方式)
- [Persistencia en base de datos (SQLite por defecto, soporte multibases)](#数据库持久化默认-sqlite支持多数据库)
- [Notas](#说明)

## Vista previa de la interfaz

La página de chat y la consola de administración comparten el mismo lenguaje de diseño, siguen automáticamente el tema claro/oscuro del sistema y se empaquetan directamente con la aplicación sin compilación previa.

| Página de chat (escritorio claro) | Página de chat (escritorio oscuro) |
| - | - |
| ![Página de chat (escritorio claro)](docs/images/chat-light-desktop.jpg) | ![Página de chat (escritorio oscuro)](docs/images/chat-dark-desktop.jpg) |

| Inicio de sesión del panel de administración (claro) | Configuración de modelos en administración (oscuro) |
| - | - |
| ![Inicio de sesión del panel de administración (claro)](docs/images/admin-login-light.jpg) | ![Configuración de modelos en administración (oscuro)](docs/images/admin-model-dark.jpg) |

Página de chat móvil:

<img src="docs/images/chat-light-mobile.jpg" alt="Página de chat (móvil)" width="320" />

## Documentación

| Documento | Contenido |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | Documentación completa de arquitectura por capas y módulos: función de cada componente, cadena de llamadas y problemas resueltos, con explicación de código fuente y diagramas de arquitectura/secuencia/máquina de estados, además de modelos de datos, lista de diseño de estabilidad y seguridad, puntos de extensión y recomendaciones para producción |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | Preparación del entorno local, inicialización de la base de datos, cuatro formas de inicio, verificación de API y páginas, pruebas automatizadas y guía de solución de problemas; pasos de desarrollo secundario (añadir herramientas/middleware/subagentes/proveedores de modelos/endpoints/tablas, autenticación personalizada, reemplazo de cola y registro de eventos, personalización de permisos y espacio de trabajo) y lista de verificación previa al commit |

## Ejecución

Requisito: **JDK 17+** (requisito mínimo de AgentScope Java 2.0.5).

> Nota: **Maven también debe ejecutarse sobre JDK 17+** (no basta con fijar el destino de compilación). Si `JAVA_HOME` en el terminal apunta a JDK 8,
> cargar `spring-boot-maven-plugin:3.1.12` (class file version 61) fallará inmediatamente:
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> En entornos con múltiples JDK, utiliza `scripts/dev-up.sh` (el script fija automáticamente JDK 17),
> o indícalo manualmente: `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. Dependencias externas e inicialización de la base de datos (obligatorio antes del primer inicio)

El orden de inicio local es fijo: **inicializar/verificar la base de datos SQLite → iniciar Kafka y esperar a que pase la comprobación de salud → iniciar la aplicación**.
Al arrancar, la aplicación **no crea tablas automáticamente**, solo comprueba que existan; si falta alguna tabla, falla rápidamente e indica ejecutar el script de inicialización.
Kafka es la implementación por defecto para la cola de comandos y el registro de eventos (`demo.run.queue=kafka`, `demo.run.event-log=kafka`); si Kafka no está iniciado, la aplicación puede arrancar igualmente, pero la creación de un run devolverá `503 RUNTIME_UNAVAILABLE`.

#### 0.1 Inicialización y copia de seguridad de la base de datos

Las sentencias de creación de tablas se mantienen por separado en `starter/src/main/resources/db/`; elige el archivo correspondiente según el motor de base de datos (los scripts son idempotentes):

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| Script | Base de datos compatible |
| - | - |
| `db/schema-sqlite.sql` | SQLite (por defecto) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

El script de inicialización crea 9 tablas: estado de sesiones `agentscope_sessions`, permisos `agentscope_permission_state`, configuración de modelos `agentscope_model_config`, ejecuciones `agent_run`, mensajes `conversation_message`, las tablas de la consola de administración `agentscope_admin_config` (sobrescrituras en tiempo de ejecución), `agentscope_custom_tool` (herramientas HTTP personalizadas) y `agentscope_custom_skill` (habilidades personalizadas), así como los metadatos de adjuntos del chat `agentscope_attachment` (los bytes no se guardan en la base de datos).

> Actualización de bases de datos existentes: vuelve a ejecutar el script una vez para añadir las 3 tablas de administración (todas usan `CREATE TABLE IF NOT EXISTS` y pueden reejecutarse con seguridad).
> La columna de nivel de permisos `agentscope_permission_state.chat_level` es una **columna nueva** y el script no añade columnas a tablas existentes; en bases de datos antiguas ejecútalo manualmente una vez:
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);` (si falta la columna, la aplicación arranca y las reglas de permisos siguen funcionando, pero no se recordará el nivel seleccionado).

El archivo SQLite por defecto es `.agentscope/agentscope.db` (ignorado en Git, no se incluye en commits). Para hacer copias de seguridad se recomienda el comando de respaldo en línea de SQLite, evitando copiar directamente un archivo en escritura:

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> Al compartir base de datos entre múltiples instancias, el archivo local de SQLite solo sirve para pruebas en una sola máquina; para despliegues multihost cambia a una base de datos compartida como MySQL o PostgreSQL según la sección «Persistencia en base de datos → Cambiar a otra base de datos».

#### 0.2 Iniciar Kafka con Docker Compose (solo desarrollo local)

La raíz del repositorio incluye `docker-compose.yml`, que levanta únicamente un nodo único de Kafka mediante Docker Compose (modo KRaft, sin ZooKeeper), con comprobación de salud y persistencia en volumen con nombre; la base de datos sigue siendo SQLite local y no se inicia con Compose.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` solo almacena valores locales por defecto no sensibles (puertos, nombre del contenedor, configuración de Topics, etc.); las credenciales de Kafka SASL/SSL deben inyectarse únicamente mediante variables de entorno, un `.env` sin confirmar o un gestor de secretos, y nunca deben guardarse en el repositorio.
- `application-docker.yml` solo sobrescribe `spring.kafka.bootstrap-servers` (por defecto `localhost:9092`) y `demo.run.role=all`, sin cambiar el origen de datos SQLite.
- Compose es solo para desarrollo y validación local; un único broker con factor de replicación 1 no es apto para producción. Consulta «Consideraciones de despliegue de Kafka en producción» más abajo.

### 1. Configuración del modelo

La configuración de modelos utiliza un enfoque por capas de **base de datos primero + respaldo en configuración de Spring**:

- Si existe una configuración por defecto habilitada en la tabla `agentscope_model_config` (`id=1, enabled=1`), tiene prioridad;
  cuando `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` están vacíos, se heredan campo por campo desde `demo.model.*`.
- Si no hay registro en la base de datos o está deshabilitado, se recurre por completo a `demo.model.*`.
- Al iniciar, `ModelConfigService` carga la configuración e inicializa el modelo; si faltan tablas, la configuración es inválida o el texto cifrado no puede descifrarse, la aplicación falla rápidamente.
- Si ninguna de las dos fuentes dispone de una API Key válida, la aplicación aún puede iniciar y el Runner muestra un mapa de componentes en modo sin conexión.

#### 1.1 Respaldo de configuración de Spring (`demo.model.*`)

Spring Properties con prefijo `demo.model`; incluso sin configurar una API Key, la aplicación puede arrancar y mostrar la descripción de componentes sin conexión:

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 Configuración en base de datos y cifrado de API Key

La tabla `agentscope_model_config` almacena una sola configuración por defecto. La API Key se guarda cifrada con AES-256-GCM en formato `ENC1:` dentro de `api_key_encrypted`, nunca en texto plano. La frase de contraseña maestra y la sal se inyectan mediante variables de entorno (no las subas al repositorio):

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- Escritura/actualización: inyecta `ModelConfigService` y llama a `saveConfig(ModelConfigInput)`; la API Key recibida se cifra antes de guardarse.
  Si no se pasa una nueva clave, se conserva el texto cifrado existente; con `clearApiKey=true` se borra el texto cifrado y se pasa a heredar `demo.model.api-key`.
- Actualización en tiempo de ejecución: tras modificar la base de datos externamente, llama a `ModelConfigService#refresh()`; el modelo actual solo se reemplaza de forma atómica cuando la nueva configuración supera la validación y la construcción del modelo tiene éxito; si falla, se conserva el modelo anterior y se registra el error.
- Reversión al respaldo: `ModelConfigService#clearConfig()` elimina la configuración en base de datos y vuelve a usar `demo.model.*`.
- Durante el arranque no se exige una prueba de conectividad remota con el modelo para evitar que inestabilidades del proveedor bloqueen el inicio de la aplicación.

#### 1.3 API HTTP de administración

Al arrancar, el servicio escucha por defecto en el puerto `8081` (sobrescribible con `SERVER_PORT` o `server.port`) y expone los endpoints de gestión de configuración del modelo:

| Método | Ruta | Descripción |
| - | - | - |
| `GET` | `/api/model/config` | Consulta la configuración activa actual (la API Key solo devuelve un resumen enmascarado) |
| `PUT` | `/api/model/config` | Guarda/actualiza la configuración por defecto en base de datos y aplica el cambio en caliente de inmediato |
| `DELETE` | `/api/model/config` | Elimina la configuración en base de datos y vuelve a `demo.model.*` |
| `POST` | `/api/model/config/refresh` | Vuelve a leer la base de datos y actualiza el modelo de forma atómica |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- Si la API Key se deja vacía y no se envía `clearApiKey`, se conserva el texto cifrado actual; al enviar `"clearApiKey": true` se borra el texto cifrado y se hereda `demo.model.api-key`.
- Los parámetros inválidos devuelven `400`; los errores de estado del servidor (como clave de cifrado sin configurar o fallo de persistencia) devuelven `500`, con cuerpo de error uniforme:
  `{"code":"...","message":"...","traceId":"..."}`.
- Por defecto (con la autenticación desactivada) esta API no está protegida y solo está pensada para administración interna o pruebas locales; en producción debe habilitarse la autenticación y protegerla en la pasarela o capa de seguridad.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 `/refresh` multinodo y adaptación con MQ

La implementación actual solo actualiza el nodo que recibe la petición HTTP. La base de datos compartida almacena la fuente de verdad de la configuración, pero no notifica proactivamente a otros nodos;
`Model` solo reside en la caché local de cada nodo y no debe serializarse para enviarse por Redis ni MQ.

Para producción se recomienda el patrón **«escritura en base de datos + mensaje de cambio de configuración + recarga local en cada nodo»**:

1. Tras completar la escritura en base de datos, el nodo actualizador publica un evento ligero, por ejemplo `agentscope-model-config-changed`;
   el evento solo debe contener `eventId`, `configId` y `occurredAt`, nunca la API Key, el texto cifrado ni el objeto `Model`.
2. Cada nodo de aplicación consume el evento y llama a su propio `ModelConfigService#refresh()`, releyendo la última configuración de la base de datos,
   y `ModelProvider` reutiliza o crea el `Model` local según dicha configuración.
3. Los mensajes duplicados son idempotentes: el consumidor siempre vuelve a leer el último valor de la base de datos en lugar de sobrescribir con el contenido del mensaje; ante un fallo de consumo se conserva el modelo anterior,
   y la capa adaptadora de MQ gestiona reintentos, alertas y cola de mensajes muertos.
4. El nodo actualizador puede aplicar su cambio en caliente de inmediato y después emitir el evento para notificar al resto; los fallos de envío deben registrarse y contar con compensación,
   añadiendo además una recarga periódica de baja frecuencia como respaldo para evitar que un nodo quede bloqueado en una configuración antigua.

Al integrar MQ, haz que la capa de aplicación dependa únicamente de un «publicador de cambios de configuración» y un «manejador de eventos de cambio de configuración», dejando el MQ concreto en el adaptador;
así las implementaciones locales y las de producción (RocketMQ / Kafka / RabbitMQ, etc.) son intercambiables sin tocar la lógica de creación ni caché de modelos.

Para pruebas locales puedes elegir según el objetivo:

- **Validar solo el flujo publicación/consumo (una JVM)**: usa directamente `ApplicationEventPublisher` + `@EventListener` de Spring,
  sin middleware adicional; no es un MQ entre procesos y no sirve para validar notificaciones multinodo.
- **Validar dos nodos de aplicación (entre procesos)**: una opción sencilla es Redis Pub/Sub local, por ejemplo
  `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`, levantando luego dos instancias con distinto
  `SERVER_PORT`. Redis Pub/Sub no persiste mensajes y es adecuado para probar notificaciones de refresco de caché; al arrancar, cada nodo ya lee
  la configuración más reciente de la base de datos. Si necesitas garantizar que no se pierdan mensajes, usa un MQ con persistencia y reintentos y mantén la recarga periódica de respaldo.

### 2. Inicio

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

En entornos con múltiples JDK puedes usar `scripts/dev-up.sh`: el script cambia automáticamente a JDK 17 (`/usr/libexec/java_home -v 17`),
ejecuta `docker compose up -d --wait` para levantar Kafka y verificar su estado saludable, y finalmente arranca la aplicación con el perfil `local`.

```bash
scripts/dev-up.sh
```

El ejecutor de demostración por línea de comandos `AgentDemoRunner` (junto con el `HarnessAgent` persistente de demostración) se controla mediante `demo.runner.enabled` y viene **desactivado por defecto** (`DEMO_RUNNER_ENABLED=false`): al estar desactivado, ninguno de estos dos Beans se registra en el contenedor y la aplicación no invoca modelos automáticamente al arrancar;
se activa con `--demo.runner.enabled=true` o la variable de entorno `DEMO_RUNNER_ENABLED=true`.

Cualquier propiedad bajo `demo.agent.*` puede sobrescribirse mediante variables de entorno o argumentos de línea de comandos; consulta sus definiciones en
`starter/src/main/resources/application.yml` y `AgentProperties`. El perfil `local` está activo por defecto y puede cambiarse con
`--spring.profiles.active=xxx` o `SPRING_PROFILES_ACTIVE`; la configuración sensible local va en
`starter/src/main/resources/application-local.yml` (ignorado en Git, no se incluye en commits).

Una vez iniciado el servicio, abre <http://localhost:8081/chat> (la ruta raíz `/` redirige automáticamente) para usar la página de chat integrada;
consulta «4. Página de chat» más abajo para más detalles.

### 3. Run API asíncrona y SSE

WebFlux proporciona la Run API para tareas largas: `POST` crea un run y devuelve inmediatamente `runId + streamUrl`; el Worker consume desde la cola de comandos de Kafka y
ejecuta `AgentRuntime` usando arrendamientos (leases)/CAS en base de datos; SSE reproduce y sigue en vivo (`tail`) el registro de eventos de Kafka por `{partition}:{offset}`,
y finalmente los mensajes y el estado del run se persisten en SQLite. Por defecto `demo.run.role=all` (API + Worker), y en despliegues multiinstancia puede dividirse en `api` y `worker`.

#### 3.1 Endpoints REST

| Método | Ruta | Descripción | Estado de éxito |
| - | - | - | - |
| `POST` | `/api/chat/runs` | Crea un run (la repetición de clave de idempotencia devuelve el run existente) | Nuevo `202`; coincidencia idempotente `200` |
| `GET` | `/api/chat/runs/{runId}` | Consulta estado del run, código/mensaje seguro de error, consumo y referencia al mensaje de salida | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | Suscripción SSE / reanudación tras desconexión | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | Cancelación explícita del run (idempotente) | Cancelación directa en cola / ya terminal `200`; aceptada en ejecución `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | Paginación por cursor del historial de mensajes (`before={createdAt}:{messageId}`, `limit=1..100`, por defecto 20) | `200` |
| `GET` | `/api/chat/sessions` | Lista paginada de sesiones (`limit=1..100` por defecto 50, `offset` no negativo, por defecto 0), ordenada por actividad reciente descendente | `200` |
| `POST` | `/api/chat/sessions` | Asigna un nuevo identificador de sesión (la sesión se persiste al crear el primer run) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | Elimina una sesión y sus mensajes; `404` si no existe o no pertenece al usuario, `409` si aún tiene un run activo | `204` |
| `POST` | `/api/chat/attachments` | Sube un adjunto (multipart, nombre de campo `file`; opcional `?sessionId=`) y devuelve la referencia del adjunto | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | Lee los bytes del adjunto (imágenes inline para miniaturas e historial) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | Elimina un adjunto todavía no enviado | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | Consulta las llamadas a herramientas en espera de confirmación humana (permiso ASK) en la sesión | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | Consulta el nivel de permisos actual de la sesión y todos los niveles disponibles | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | Cambia el nivel de permisos de la sesión (`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, persistido por sesión, efectivo en el siguiente run) | `200` |
| `GET` | `/api/me` | Identificador del usuario actual, rol y estado de autenticación | `200` |
| `GET` | `/chat` | Entrada de la página de chat (`/` redirige a `/chat`) | `200 text/html` |

Ejemplo de petición y respuesta al crear un run:

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

Convenciones y códigos de error:

- La clave de idempotencia es única por `(userId, idempotencyKey)`; la misma clave con el mismo `sessionId/input` devuelve el run original (`200`), mientras que una petición distinta devuelve `409 IDEMPOTENCY_CONFLICT`.
- Solo se permite un run activo (`QUEUED/RUNNING`) por sesión; un conflicto devuelve `409 RUN_ALREADY_ACTIVE` e incluye el run activo en `details.activeRunId`;
  superar el límite de runs activos por usuario devuelve `429 ACTIVE_RUN_LIMIT_EXCEEDED`, y superar la tasa de creación devuelve `429 RATE_LIMITED`.
- Una entrada vacía, demasiado larga (`demo.run.max-input-chars`) o con formato de parámetros inválido devuelve `400 INVALID_ARGUMENT`; los recursos inexistentes o ajenos devuelven siempre `404 RUN_NOT_FOUND` para no filtrar su existencia.
- Semántica de cancelación: `QUEUED` pasa directamente por CAS a `CANCELLED` y escribe el evento terminal; `RUNNING` marca `cancel_requested=1`, el Worker lo detecta en ≤1s, cancela la ejecución, guarda la salida parcial no vacía generada y persiste `CANCELLED`; repetir la cancelación en estado terminal es idempotente.
- El comando de Kafka se envía de forma síncrona tras confirmar la transacción en base de datos; si el envío falla, el run converge a `FAILED / ENQUEUE_FAILED` y devuelve `503 RUNTIME_UNAVAILABLE`, sin dejar registros colgados en `QUEUED`.
- La respuesta de error uniforme es JSON: `{"code":"...","message":"...","traceId":"...","details":{...}}` (`details` opcional); los endpoints de consulta no devuelven la entrada del usuario, el cuerpo de salida del modelo ni el texto cifrado.

Respuesta de paginación del historial de mensajes: `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"contenido descifrado","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}`, ordenada por fecha de creación descendente; `nextBefore=null` indica que no hay mensajes anteriores.

#### 3.2 Contrato de eventos SSE

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` utiliza directamente `{partition}:{offset}` del registro del evento (la partición se determina por hash de `runId`, sin mantener un `seq` adicional); `event` toma el nombre del tipo de evento en el protocolo: `run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled`; `data` es el JSON de `RunEvent`.
- Los deltas consecutivos de `content`/`thinking` son agregados por el publicador según `demo.run.event-coalesce-window` y `demo.run.event-coalesce-max-chars` antes de escribirse en el registro de eventos; el resto de tipos se escriben de inmediato.
- La reanudación del flujo lee primero la cabecera `Last-Event-ID` y acepta el parámetro de consulta `?lastEventId=` como compatibilidad (el `EventSource` nativo no admite cabeceras personalizadas); un cursor con formato inválido, partición incoherente o superior al límite devuelve `400 INVALID_EVENT_CURSOR`; un cursor anterior al offset más antiguo disponible en la partición (fuera de la ventana de retención) devuelve `410 EVENT_CURSOR_EXPIRED`, incluso si el run ya está en estado terminal, en cuyo caso el cliente debe consultar `GET /api/chat/runs/{runId}` o el historial de mensajes sin perder eventos silenciosamente.
- Sin cursor y con el run activo: lee y sigue (`tail`) filtrando por `runId` desde el offset más antiguo disponible en la partición; sin cursor y con el run ya terminal: emite directamente un evento terminal sintético en la marca actual sin reproducir deltas históricos.
- El latido es una línea de comentario SSE `: heartbeat` (sin `id`, no se escribe en el registro de eventos y no actualiza `Last-Event-ID` del cliente), con intervalo `demo.run.sse-heartbeat` (por defecto 15s, `0` para desactivar).
- En inactividad comprueba el estado del run en base de datos cada `demo.run.sse-idle-db-check` (por defecto 5s); si la base de datos ya marca estado terminal pero el flujo no recibió el evento terminal (cubriendo caídas entre el commit en DB y la escritura del evento), emite un evento terminal sintético y cierra el flujo.
- Los errores previos al inicio del flujo (`400/401/404/410/503`) devuelven HTTP JSON normal; los fallos de lectura una vez iniciado el flujo se convierten en un evento `run_failed` y cierran el flujo sin exponer trazas internas. La desconexión del cliente solo cancela la suscripción y **no cambia el estado del run**; para detener la generación debe llamarse al endpoint independiente de cancelación.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 Diferencias de autenticación entre EventSource y fetch streaming

Con la autenticación habilitada (`demo.auth.enabled=true`), `/api/chat/**` es una ruta protegida que admite `Authorization: Bearer <key>` o `X-API-Key: <key>`. El `EventSource` nativo **no permite cabeceras personalizadas**, por lo que existen dos modos de integración:

1. **Recomendado: `fetch` + `ReadableStream` (o `@microsoft/fetch-event-source`)**, que permite enviar cabeceras de autenticación y `Last-Event-ID` sin exponer claves en la URL:

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **`EventSource` nativo** solo es adecuado cuando la autenticación la gestionan una pasarela o cookies de sesión; se puede reanudar con `?lastEventId=0:12` en la URL.
   **No** incluyas API Keys de larga duración en los parámetros de consulta (quedarían en registros de proxy/acceso e historial del navegador) ni dependas de cabeceras `Authorization` personalizadas con `EventSource`.

#### 3.4 Consideraciones sobre proxies inversos y pasarelas

SSE requiere conexiones persistentes y entrega trama a trama; al desplegar, desactiva el almacenamiento en búfer y la compresión de respuestas y asegúrate de que el tiempo de espera de lectura supere el intervalo de latido:

- Las respuestas ya incluyen `Cache-Control: no-cache` y `X-Accel-Buffering: no`; en Nginx sigue siendo recomendable configurar explícitamente: `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` (`proxy_read_timeout` debe ser mayor que `demo.run.sse-heartbeat` y, si se activa el respaldo de DB en inactividad, también mayor que su intervalo).
- En pasarelas cloud/CDN/balanceadores de carga, desactiva el buffering, la compresión y el caché para `text/event-stream`; no apliques `Content-Encoding: gzip` a SSE.
- Antes de que un proxy o pasarela cierre una conexión por tiempo de espera, el cliente puede reanudar automáticamente con `Last-Event-ID`; tras finalizar el flujo conviene guardar `lastEventId`, pero si el run ya es terminal los eventos pueden expirar y recibir `410`, en cuyo caso se debe consultar el estado o el historial de mensajes.
- Si el proxy limita la duración máxima por conexión, asegúrate de que supere `demo.run.run-timeout` o combínalo con latidos y reconexión con reanudación.

#### 3.5 Tabla completa de configuración

Además de `spring.kafka.*`, todas las opciones de ejecuciones asíncronas se declaran en `RunProperties` (prefijo `demo.run`) y `RetentionProperties` (prefijo `demo.retention`), con sus valores por defecto en `application.yml`:

| Propiedad | Valor por defecto | Descripción |
| - | - | - |
| `demo.run.role` | `all` | Rol de ejecución: `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | Implementación de cola de comandos: `kafka` / `memory` (`memory` solo para local/pruebas) |
| `demo.run.event-log` | `kafka` | Implementación de registro de eventos: `kafka` / `memory` (`memory` solo para local/pruebas) |
| `demo.run.default-user-id` | `local-user` | Usuario por defecto cuando la autenticación está desactivada |
| `demo.run.max-active-per-user` | `2` | Límite de runs activos por usuario |
| `demo.run.create-rate-limit-per-minute` | `30` | Límite de creación de runs por minuto y usuario |
| `demo.run.max-input-chars` | `8000` | Límite de caracteres por entrada |
| `demo.run.max-attempts` | `3` | Número máximo de intentos por run (incluido el primero) |
| `demo.run.run-timeout` | `30m` | Duración máxima de ejecución por run; al expirar pasa a `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Duración del arrendamiento (lease) del Worker |
| `demo.run.lease-renew-interval` | `15s` | Intervalo de renovación del arrendamiento |
| `demo.run.reaper-interval` | `15s` | Ciclo de escaneo de conciliación del Reaper |
| `demo.run.queued-stale-threshold` | `30s` | Umbral para reenviar comandos atascados en `QUEUED` |
| `demo.run.shutdown-grace` | `20s` | Ventana de espera de apagado ordenado del Worker; al expirar libera el lease de vuelta a `QUEUED` sin escribir estado terminal |
| `demo.run.sse-heartbeat` | `15s` | Intervalo de latido SSE; `0` desactiva |
| `demo.run.sse-idle-db-check` | `5s` | Intervalo de verificación de estado terminal en DB durante inactividad SSE; `0` desactiva |
| `demo.run.event-coalesce-window` | `80ms` | Ventana temporal de agregación para `content`/`thinking` |
| `demo.run.event-coalesce-max-chars` | `512` | Umbral de caracteres para agregación de deltas; al alcanzarse se escribe de inmediato |
| `demo.run.memory-queue-capacity` | `1000` | Capacidad de la cola en memoria (`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | Número máximo de eventos en el registro en memoria (`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | Ventana de retención del registro de eventos en memoria (`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | Topic de comandos de tareas |
| `demo.run.kafka.events-topic` | `agent.runs.events` | Topic del registro de eventos |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | Topic de mensajes muertos (DLT) para comandos inválidos |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | Grupo de consumidores de comandos |
| `demo.run.kafka.topic-partitions` | `6` | Número de particiones para nuevos Topics |
| `demo.run.kafka.topic-replicas` | `1` | Factor de replicación para nuevos Topics (1 en local; en producción debe ser ≥3) |
| `demo.run.kafka.commands-retention` | `7d` | Tiempo de retención del Topic de comandos |
| `demo.run.kafka.events-retention` | `2h` | Tiempo de retención del Topic de eventos; debe cubrir la ventana de reconexión |
| `demo.run.kafka.dlt-retention` | `14d` | Tiempo de retención del Topic DLT |
| `demo.run.kafka.produce-timeout` | `10s` | Tiempo de espera de metadatos/confirmación al producir |
| `demo.run.kafka.consumer-concurrency` | `2` | Concurrencia de consumo por Worker |
| `demo.run.kafka.max-poll-records` | `1` | Número de comandos por consulta (`poll`) |
| `demo.run.kafka.auto-create-topics` | `true` | Si la aplicación crea Topics automáticamente (en producción conviene desactivarlo y precrearlos por operaciones) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | Si se usa la política de limpieza `compact,delete` |
| `demo.retention.enabled` | `false` | Interruptor de limpieza por retención de datos de sesión |
| `demo.retention.cron` | `0 30 3 * * *` | Expresión cron de programación de limpieza |
| `demo.retention.message-days` | `90` | Días de retención de mensajes |
| `demo.retention.run-days` | `30` | Días de retención de runs en estado terminal |
| `demo.retention.batch-size` | `500` | Número de registros eliminados por lote |

`spring.kafka.producer.*` usa por defecto `acks=all`, `retries=5`, `enable.idempotence=true` y `compression.type=lz4`;
`spring.kafka.consumer.enable-auto-commit=false` y `auto-offset-reset=earliest`, usando un consumidor independiente con confirmación manual de offsets en la cola Kafka.
Al habilitar `demo.retention.enabled=true`, la tarea de limpieza solo borra mensajes y runs terminales anteriores al periodo de retención y nunca elimina runs `QUEUED` ni `RUNNING`; `db/schema-mysql.sql` se mantiene sincronizado.

#### 3.6 Consideraciones de despliegue de Kafka en producción

- El Docker Compose local es solo un nodo KRaft único (factor de replicación 1) para desarrollo y pruebas; en producción se requiere un clúster Kafka con ≥ 3 brokers, factor de replicación de Topics ≥ 3, `min.insync.replicas=2`, `unclean.leader.election.enable=false`, manteniendo `acks=all` y productor idempotente habilitado.
- En producción desactiva la creación automática de Topics en el broker (`auto.create.topics.enable=false`) y configura `demo.run.kafka.auto-create-topics=false`, para que el equipo de operaciones precreé los Topics de comandos, eventos y DLT con las particiones, réplicas, retención y política de limpieza adecuadas.
- Semántica de Topics: Topic de comandos con key=`sessionId` (entrega persistente de tareas; los comandos duplicados se deduplican de forma idempotente por CAS en DB y los comandos inválidos o no deserializables van a DLT); Topic de eventos con key=`runId` (reproducción y reanudación por `{partition}:{offset}`); la retención de eventos debe cubrir la duración típica de un run y la ventana de reconexión del cliente; cuando expiran, SSE devuelve `410` y el resultado se consulta en base de datos.
- Conviene monitorizar el lag de consumo, fallos de producción, reintentos, conteo de DLT y conexiones SSE activas; la autenticación Kafka SASL/SSL, las ACL y las claves deben inyectarse únicamente desde variables de entorno o un gestor de secretos, sin subirse al repositorio ni escribirse en `.env.example`.
- Multiinstancia: el rol `api` atiende HTTP/SSE y encolado, mientras que el rol `worker` consume comandos, ejecuta con arrendamiento y corre el Reaper; ambos comparten Kafka y base de datos (para múltiples hosts cambia a MySQL/PostgreSQL, ya que SQLite local solo sirve para validación en una máquina). El arrendamiento se garantiza mediante CAS en base de datos + fencing por `attempt`, y el Reaper recupera arrendamientos expirados según la base de datos y reenvía comandos estancados en `QUEUED`.

### 4. Página de chat

Incluye una página de chat sin paso de compilación cuyo código fuente está en `starter/src/main/resources/static/` (`chat.html` / `chat.css` / `chat.js`),
empaquetada junto con la aplicación, **sin necesidad de Node ni despliegue independiente del frontend**. `ChatPageController` mapea `/chat` a `static/chat.html`
y la ruta raíz `/` redirige a `/chat`.

| Página de chat (escritorio claro) | Página de chat (escritorio oscuro) |
| - | - |
| ![Página de chat (escritorio claro)](docs/images/chat-light-desktop.jpg) | ![Página de chat (escritorio oscuro)](docs/images/chat-dark-desktop.jpg) |

Consulta la captura móvil en «Vista previa de la interfaz» arriba.

Capacidades de la página:

- **Estética y animaciones**: resplandor aurora + cuadrícula fina + textura de ruido de fondo, barra lateral y área de entrada con efecto glassmorphism, iconos lineales uniformes y símbolo de marca; sigue las Chrome Modern Web Guidance (contraste, `prefers-reduced-motion`, `:has()`, anidamiento CSS, `@starting-style`, `<dialog>` nativo, foco visible y enlaces para saltar la navegación), sin dependencias externas y utilizable sin conexión.
- Lista de sesiones a la izquierda: carga paginada de sesiones (el título toma el primer mensaje del usuario), búsqueda y filtrado, nueva conversación y eliminación de sesiones (si hay un run activo, avisa de cancelarlo primero).
- Flujo de mensajes a la derecha: burbujas de usuario, respuestas del asistente (renderizado Markdown), panel plegable de proceso de razonamiento, lista de pasos de llamadas a herramientas (estados en ejecución/éxito/error y duración) y botón para copiar la respuesta (muestra brevemente «Copiado»).
- **Área de bienvenida**: las sesiones vacías muestran el símbolo de marca, texto de orientación y prompts rápidos (un clic los rellena en el cuadro de entrada).
- **Proceso de razonamiento (plegado por defecto)**: al desplegarlo se ve todo el contenido inyectado en un ciclo ReAct: inyección de prompts (prompt del sistema / hints en tiempo de ejecución),
  mensajes históricos y lista de herramientas disponibles inyectados en cada llamada al modelo, además de parámetros y deltas de resultado de cada herramienta.
- **Interrupción y reanudación**: puedes seguir enviando mensajes durante el streaming; enviar normalmente los pone en cola para ejecutarse automáticamente al terminar el run actual,
  mientras que pulsar «Interrumpir y enviar» cancela primero el run actual y envía el nuevo mensaje en cuanto alcanza estado terminal.
- **Barra inferior de tokens**: muestra en tiempo real el consumo desglosado de tokens (entrada / salida / acierto de caché / escritura en caché / razonamiento / prompt de herramientas / total) y el número de llamadas al modelo,
  mientras el backend registra los logs `[token] 模型调用用量` y `[token] run 汇总`.
- **Adjuntos**: admite **pegar imágenes/archivos**, **arrastrar y soltar en el diálogo** y pulsar «Adjunto» para seleccionar archivos; tras subirlos aparecen sobre el campo de entrada como miniaturas (imágenes) o tarjetas de archivo que pueden retirarse individualmente; al enviar, las imágenes se muestran en la burbuja del usuario y el historial también conserva los adjuntos. Las imágenes entran al modelo como `ImageBlock` multimodal, los archivos de texto se truncan e insertan en línea, y el resto solo aporta nombre, tipo y tamaño.
- **Confirmación de herramientas (HITL)**: las herramientas cuya decisión de permiso es ASK (en la plantilla de demostración, el shell `execute` y `delete_note`) no se ejecutan directamente;
  el agente se pausa y envía un evento `confirm_required`, mostrando una tarjeta de confirmación (nombre de herramienta + parámetros + Permitir / Rechazar).
  La decisión se envía mediante `confirmations` en `POST /api/chat/runs` para reanudar la ejecución. Al recargar o cambiar de sesión, la tarjeta se restaura mediante
  `GET /api/chat/sessions/{sessionId}/pending-confirmations`; enviar un mensaje normal mientras hay confirmaciones pendientes devuelve un aviso claro
  `CONFIRMATION_REQUIRED` sin provocar fallos. El estado en pausa se persiste en `agentscope_sessions` y sobrevive a reinicios.
- **Niveles de permisos**: el desplegable «Permisos» en la barra del campo de entrada ofrece 6 niveles (**Preguntar por defecto / Edición automática / Sin preguntar / Exploración de solo lectura / Desatendido / Acceso completo**), persistidos por sesión y efectivos en el siguiente run.
  «Edición automática» permite modificar archivos dentro del directorio de trabajo; «Exploración de solo lectura» permite leer y rechaza escrituras/comandos; «Desatendido» rechaza directamente cualquier operación que requiera confirmación;
  «Sin preguntar» mantiene las reglas de denegación y las comprobaciones de seguridad internas de las herramientas; «Acceso completo» deja pasar incluso las reglas de denegación (las comprobaciones de seguridad integradas en las herramientas siguen sin poder omitirse). Cambiar de nivel no resuelve implícitamente llamadas ya pendientes de confirmación.
- Flujo en streaming: tras crear un run con `POST /api/chat/runs`, se suscribe a `GET /api/chat/runs/{runId}/stream` usando `fetch` + `ReadableStream`
  y consume los eventos `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` /
  `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled`,
  con soporte para «Detener generación» (`POST /api/chat/runs/{runId}/cancel`) y reanudación tras desconexión (cabecera `Last-Event-ID` + respaldo `?lastEventId=`).
- Reproducción de historial: al cambiar de sesión carga los mensajes históricos mediante paginación por cursor con `GET /api/chat/sessions/{sessionId}/messages`.
- **Tema y diseño responsivo**: utiliza `color-scheme: light dark` y CSS `light-dark()` para seguir automáticamente el tema claro/oscuro del sistema sin botón manual; en pantallas estrechas pliega la barra lateral automáticamente, admitiendo cierre al pulsar la superposición, tecla `Esc` y gestión de foco.
- **Versionado y caché de recursos estáticos**: la página referencia `chat.css` y `chat.js` con el parámetro de versión `?v=`; el servidor devuelve `Cache-Control: no-cache` para todos los recursos estáticos (`spring.web.resources.cache.cachecontrol.no-cache=true`), de modo que el navegador revalida en cada carga y evita mezclar HTML actualizado con CSS/JS obsoletos.

Nota de autenticación: la página y sus recursos estáticos ya figuran en `demo.auth.public-paths` (el navegador no puede enviar una API Key al cargar la página),
pero las peticiones `/api/**` que lanza la página siguen añadiendo `X-API-Key` cuando es necesario; con la autenticación desactivada se usa `demo.run.default-user-id` como usuario local por defecto.
Si se activa la autenticación (`demo.auth.enabled=true`), ante un `401` la página abre el diálogo «Se requieren credenciales»,
guarda la API Key introducida (correspondiente a `demo.auth.api-key`) únicamente en el `localStorage` del navegador local y reintenta automáticamente.

#### Estrategia de carga y almacenamiento de adjuntos

Los adjuntos se suben primero y luego se referencian en el run; sus bytes **no se almacenan en la base de datos**:

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

Configuración (`demo.attachment.*`):

| Propiedad | Valor por defecto | Descripción |
| - | - | - |
| `enabled` | `true` | Habilita o deshabilita la carga de adjuntos |
| `storage` | `local` | Nombre de la estrategia de almacenamiento; falla al arrancar si no coincide con ninguna estrategia |
| `local-dir` | `.agentscope/uploads` | Directorio raíz de la estrategia local, guardado como `{yyyy-MM-dd}/{attachmentId}{ext}` |
| `max-file-size` | `10MB` | Límite por archivo; excederlo devuelve 400 |
| `max-files-per-message` | `6` | Límite de adjuntos por mensaje; excederlo devuelve 400 |
| `inline-text-max-chars` | `20000` | Longitud de truncado al insertar adjuntos de texto en línea para el modelo |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | vacío / vacío / `attachments` | Endpoint OSS, bucket y prefijo de objeto cuando `storage=oss` |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | vacío | Credenciales OSS, inyectadas únicamente desde variables de entorno o `application-local.yml` |

Mapeo a la entrada del modelo: imágenes → `ImageBlock(Base64)`; archivos de texto (`text/*`, JSON/XML/YAML/CSV…) → truncados en línea;
otros tipos (PDF, Office, archivos comprimidos…) → solo descripción con nombre, tipo y tamaño.

**Extender la estrategia de almacenamiento**: implementa `org.example.scaffold.attachment.AttachmentStorage`, regístralo como Spring Bean
y apunta `demo.attachment.storage` a ese nombre de estrategia (almacenamiento de objetos, NAS, disco cifrado, etc.)
sin modificar los flujos de carga, vista previa, resolución en run ni eliminación.

> Con la autenticación activada (`demo.auth.enabled=true`), el frontend descarga las imágenes del historial mediante `fetch` con `X-API-Key` y crea
> una URL `blob:` para mostrarlas (`<img src>` no puede enviar cabeceras personalizadas); las miniaturas del campo de entrada usan `objectURL` local y no se ven afectadas.
> El almacenamiento de adjuntos puede cambiarse a Alibaba Cloud OSS (`demo.attachment.storage=oss`), manteniendo los metadatos en la tabla de la base de datos local.

### 5. Consola de administración

Disponible en <http://localhost:8081/admin> (también accesible desde la esquina superior derecha de la página de chat); su código fuente está en `starter/src/main/resources/static/admin.*`,
igualmente sin compilación y empaquetado con la aplicación. **Es obligatorio configurar una contraseña**, de lo contrario todas las rutas `/api/admin/**` devuelven `403`:

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

Al iniciar sesión se emite un token en memoria (válido por 8 horas; tras reiniciar la aplicación hay que volver a iniciar sesión), que se envía en las peticiones posteriores mediante la cabecera `X-Admin-Token`.

| Inicio de sesión del panel de administración (claro) | Configuración de modelos en administración (oscuro) |
| - | - |
| ![Inicio de sesión del panel de administración (claro)](docs/images/admin-login-light.jpg) | ![Configuración de modelos en administración (oscuro)](docs/images/admin-model-dark.jpg) |

Comparte el mismo lenguaje visual y tokens de diseño que la página de chat (fondo aurora + cuadrícula fina + ruido, glassmorphism, iconos lineales, símbolo de marca uniforme) y sigue igualmente el tema claro/oscuro del sistema mediante `color-scheme: light dark` y `light-dark()`, sin botón de cambio manual; en pantallas estrechas la navegación se desplaza horizontalmente y centra automáticamente el módulo activo. La página enlaza `admin.css` y `admin.js` con `?v=`, y los recursos estáticos también emplean `Cache-Control: no-cache`.

| Módulo | Capacidades |
| - | - |
| Configuración de modelos | Consultar/cambiar provider, modelo, base-url y API Key (solo se muestra enmascarada) con cambio en caliente inmediato |
| Prompt del sistema | Sobrescribir el prompt del sistema en base de datos; «Restaurar por defecto» elimina la sobrescritura y vuelve a `demo.agent.system-prompt` |
| Gestión de sesiones | Lista de sesiones de todos los usuarios y eliminación (limpia también mensajes y registros de run) |
| Historial de conversaciones | Consultar mensajes de cualquier sesión (si falla el descifrado del cuerpo, muestra un texto alternativo) |
| Permisos de usuario | Consultar y actualizar modos y reglas de permisos |
| Estrategia de compactación | Activar/desactivar la compactación de contexto y ajustar umbrales de disparo y retención |
| Montaje de habilidades | Activar/desactivar habilidades integradas por nombre; CRUD de **habilidades personalizadas** (nombre + descripción + cuerpo Markdown) |
| Configuración de herramientas | Activar/desactivar herramientas integradas por nombre; CRUD de **herramientas HTTP personalizadas** (método / plantilla URL / cabeceras / esquema de entrada / timeout) |
| Registro de auditoría | Lectura de las últimas N líneas de `logs/agent.log` con filtrado por palabra clave |
| Monitorización de métricas | Métricas de la JVM + estadísticas de runs + medidores Micrometer |

**Momento de aplicación**: todas las sobrescrituras y herramientas/habilidades personalizadas se leen de la base de datos cada vez que se crea un Agent,
por lo que **entran en vigor en el siguiente run tras guardar**, sin reiniciar; los runs en curso no se ven afectados.

**Límite de seguridad de herramientas personalizadas**: se limita estrictamente a «renderizado de plantilla URL + una llamada HTTP», sin ejecutar código dinámico;
la URL solo admite http/https, el nombre no puede colisionar con herramientas integradas, el esquema de entrada debe tener `type=object`,
las respuestas mayores de 10000 caracteres se truncan, y los códigos distintos de 2xx, timeouts o errores de red se devuelven al modelo como resultado de error sin abortar el run.

Endpoints principales:

| Método | Ruta | Descripción |
| - | - | - |
| `POST` | `/api/admin/login` | Intercambia contraseña por token (público) |
| `GET` | `/api/admin/session` | Consulta si hay contraseña configurada / si hay sesión iniciada (público) |
| `POST` | `/api/admin/logout` | Invalida el token |
| `GET/PUT/DELETE` | `/api/admin/model/config` | Consulta / actualización / eliminación de configuración del modelo |
| `POST` | `/api/admin/model/config/refresh` | Recarga este nodo tras cambios externos en base de datos |
| `GET/PUT` | `/api/admin/agent/config` | Prompt del sistema, estrategia de compactación y activación de herramientas/habilidades integradas |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | Listado y creación de herramientas/habilidades personalizadas |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | Actualización y eliminación |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | Sesiones e historial |
| `GET/PUT` | `/api/admin/permissions` | Permisos |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | Registros de auditoría |
| `GET` | `/api/admin/metrics` | Métricas |

### 6. Capacidades de extensión y configuración para producción

Manteniendo intacto el comportamiento por defecto, el andamiaje incorpora las extensiones oficiales de AgentScope Java 2.0.5 y capacidades listas para producción; todas vienen desactivadas o con valores compatibles por defecto y se habilitan bajo demanda mediante `application.yml` o variables de entorno.

#### 6.1 Extensiones oficiales

| Capacidad | Prefijo de configuración | Descripción |
| - | - | - |
| Herramientas MCP | `demo.agent.mcp.*` | Soporta `stdio` / `sse` / `streamable-http`, con ciclo de vida de conexión gestionado por Harness; incluye allow/deny/strict-allow, filtrado de herramientas y listeners de registro |
| Base de conocimiento RAG | `demo.agent.rag.*` | `provider=simple` (almacén vectorial en memoria + embeddings de DashScope/OpenAI) o `bailian`; `mode=tool` expone herramienta de búsqueda y `mode=auto` recupera e inyecta contexto antes de cada llamada; importación opcional de directorio al inicio |
| Memoria a largo plazo Mem0 | `demo.agent.long-term-memory.*` | Integración en capa de aplicación basada en `Mem0Client`, con caché acotada por userId; `mode=record/retrieve/both`, recupera e inyecta antes de invocar y registra al finalizar |
| Sandbox y sistema de archivos | `demo.agent.filesystem.*` | Soporta `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote`; `isolation-scope` unificado (por defecto `USER` para particionado multiinquilino); compatible con la opción anterior `demo.agent.sandbox-enabled` |
| Mercado de habilidades | `demo.agent.skills.market.*` | Soporta repositorios oficiales de habilidades en Git / MySQL / PostgreSQL; los repositorios en DB no crean tablas automáticamente y requieren ejecutar antes `db/schema-skill-mysql.sql` o `db/schema-skill-postgresql.sql` |
| Autoaprendizaje y organización de habilidades | `demo.agent.skills.learning.*` | Herramientas de gestión de habilidades, puertas de promoción (`reject-all` / `local`) y filtrado por entorno/despliegue gradual/lista blanca; la organización en segundo plano la ejecuta un agente de mantenimiento de ciclo de vida largo |
| Canales externos | `demo.channel.*` | Soporta Feishu / DingTalk / GitHub / GitLab / WeCom; la ruta de callback `/api/channels/**` queda abierta por defecto (cada canal verifica su firma) y `GatewayBootstrap` inicia la pasarela al habilitarse |

#### 6.2 Capacidades principales del SDK

| Capacidad | Entrada / Configuración | Descripción |
| - | - | - |
| Salida estructurada | `POST /api/chat/structured` | Cuerpo `{sessionId, input, schema}`, devuelve síncronamente `{runId, replyId, data}` según JSON Schema; no pasa por la cola asíncrona ni por la tabla de historial |
| Respaldo de modelo (fallback) | `demo.model.fallback.*` | Tras fallar los reintentos del modelo principal, cambia automáticamente mediante el `fallbackModel` oficial; el modelo de respaldo se valida al inicio con fallo rápido |
| Mensajes multimodales | Carga de adjuntos + `attachmentIds` | Imágenes → `ImageBlock(Base64)`, audio/vídeo → `DataBlock(Base64)`, texto truncado en línea |
| Grupos de herramientas | `demo.agent.tool-groups.*` | Activa herramientas por grupo, soportando los grupos `META` / `SKILL`; al activarse registra automáticamente la metaherramienta `reset_equipped_tools` |
| Herramientas por petición | `requestTools` en `POST /api/chat/runs` | Permite enviar esquemas de herramientas en una sola petición, inyectados vía `RequestToolProvider` y `RuntimeContext` únicamente para ese run |
| Herramientas de ejecución externa | `demo.agent.external-tools.enabled=true` | La herramienta de ejemplo `external_sync` pausa y emite `external_execution_required`; la siguiente petición reanuda devolviendo el resultado en `externalExecutions` |
| Middleware integrado | `demo.agent.middleware.final-answer-filter-enabled` | Activa por configuración el middleware oficial de filtrado de respuesta final |
| 6 niveles de permisos | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Sesiones y almacenamiento distribuido en Redis | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | Comparte `JedisPooled`; soporta almacenamiento de estado de sesión en Redis y `RedisDistributedStore`; `demo.run.rate-limit-backend=redis` habilita limitación de tasa con ventana deslizante multinodo |
| Aislamiento multiinquilino | `demo.agent.filesystem.isolation-scope=USER` | Particiona el espacio de trabajo por usuario; el modo `remote` requiere almacenamiento distribuido y `kubernetes` exige `warm-pool-name` |

#### 6.3 Capacidades de ingeniería

- **Limitación de tasa con Redis**: `docker-compose.yml` incluye servicio Redis con comprobación de salud; `scripts/dev-up.sh` espera a que Kafka y Redis estén listos; `demo.run.rate-limit-backend=redis` utiliza ventana deslizante con Lua ZSET para compartir cuotas entre nodos (requiere sincronización de reloj).
- **Difusión multinodo de configuración de modelos**: con `demo.model.broadcast.enabled=true` difunde eventos ligeros `SAVE/CLEAR/REFRESH` (sin secretos) por un Topic dedicado de Kafka; cada nodo consume con un consumer group único, relee la base de datos y actualiza su modelo local.
- **Observabilidad**: `demo.observability.otel.enabled=true` activa la exportación OTLP HTTP (`service-name` / `timeout` configurables); `demo.observability.metrics.prometheus-enabled=true` registra `PrometheusMeterRegistry` y expone `/actuator/prometheus` junto con Actuator.
- **Almacenamiento de adjuntos en OSS**: `demo.attachment.storage=oss` usa el SDK de Alibaba Cloud OSS para guardar, leer y eliminar con clave de objeto `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}`; las credenciales solo se inyectan mediante variables de entorno o archivos locales ignorados.
- **Nuevos endpoints**: `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions`; `POST /api/chat/runs` añade los campos opcionales `requestTools` y `externalExecutions`.

## Estructura de directorios

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

Estructura adicional relacionada con Run asíncrono / SSE / Kafka / observabilidad (en la capa `scaffold`):

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

Directorio de recursos:

- `starter/src/main/resources/application.yml`: toda la configuración externalizada (incluidos los valores por defecto de `demo.run.*` / `demo.retention.*`)
- `starter/src/main/resources/application-docker.yml`: ejemplo de perfil docker (solo sobrescribe la dirección de Kafka y el rol de ejecución)
- `starter/src/main/resources/db/`: scripts de inicialización de base de datos (`schema-*.sql`)
- `starter/src/main/resources/workspace-template/`: plantilla de espacio de trabajo (AGENTS.md, MEMORY.md, knowledge/, skills/, subagents/, tools.json)
- `starter/src/main/resources/skills/`: ejemplo de repositorio de habilidades en classpath
- `starter/src/main/resources/static/`: página de chat integrada (`chat.html` / `chat.css` / `chat.js`) y consola de administración (`admin.html` / `admin.css` / `admin.js`), empaquetadas sin compilación dentro del jar
- `docs/images/`: capturas de pantalla de la interfaz para el README (página de chat y consola de administración)
- En la raíz del repositorio `docker-compose.yml` (solo Kafka KRaft), `.env.example`, `scripts/dev-up.sh`: orquestación de dependencias locales y script de inicio

## Mapeo de componentes y código

| Capacidad | Ubicación en código | Descripción |
| - | - | - |
| Agente | `AgentConfiguration#harnessAgent` | Ensamblado con `HarnessAgent.builder()`, `destroyMethod = "close"` |
| Mensajes y eventos | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` y eventos en streaming `AgentEvent` |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5 hooks: onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration` (`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | Prioridad a tabla `agentscope_model_config`, respaldo en `demo.model.*`; cifrado AES-GCM de claves; carga al inicio + recarga en caliente; modo descriptivo sin conexión si no hay clave |
| Permission System | `DemoPermissionPolicy` (inicialización demo), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | Reglas (ALLOW/ASK/DENY) + modo + comprobación interna de herramienta + confirmación HITL; la plantilla de permisos por defecto pertenece a la demo y el contexto de permisos se persiste por sesión |
| Tool | `WorkspaceTools` (anotaciones), `DeleteNoteTool` (ToolBase) | Registradas en `Toolkit`; el enfoque basado en anotaciones inyecta automáticamente `RuntimeContext` |
| Contexto y AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | Aislamiento por `(userId, sessionId)`; AgentState recortado y persistido en `agentscope_sessions` |
| Arquitectura Harness | `AgentConfiguration#harnessAgent` | Harness añade espacio de trabajo, memoria, compactación y sistema de archivos sobre el ciclo ReAct |
| Compactación de contexto | `CompactionConfig` + `ToolResultEvictionConfig` | Resumen automático al superar el umbral de mensajes; resultados de herramientas muy grandes se vuelcan a disco con vista previa |
| Espacio de trabajo Workspace | Hook `WorkspaceInitializer` + `DemoWorkspaceInitializer` + `workspace-template/` | El andamiaje solo define el punto «preparar antes de construir el Agent»; los archivos de ejemplo los copia la inicialización demo |
| Memoria Memory | `MemoryConfig` | Registro diario `memory/YYYY-MM-DD.md` + memoria a largo plazo `MEMORY.md` |
| Sistema de archivos Filesystem | `LocalFilesystemSpec` (por defecto) | Semántica Overlay + restricción de ruta `ROOTED` + timeout de shell y límite de salida configurables |
| Sandbox | `DockerFilesystemSpec` (`sandbox-enabled=true`) | Ejecución aislada de operaciones de archivos y shell en contenedor, `IsolationScope.USER` |
| Subagente Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | Declarado en espacio de trabajo + `reviewer` declarado en código + `general-purpose` integrado |
| Habilidad Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | Descubrimiento automático en espacio de trabajo + `ClasspathSkillRepository` |
| Modo de planificación Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` y `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Gestión en Spring

Todos los componentes se gestionan como Beans para facilitar su sustitución o ampliación futura:

- Modelo: ensamblado centralmente por `ModelConfiguration`:
  - `ModelConfigService` lee al iniciar la tabla `agentscope_model_config` (prioritaria si existe un registro habilitado, heredando campos vacíos desde `demo.model.*`) o recurre por completo a `demo.model.*` si no hay registro habilitado, realizando validación, descifrado de la API Key e inicialización del modelo.
  - `ModelProvider` selecciona la implementación del proveedor mediante el registro de `ModelStrategy` y cachea el cliente del modelo: `provider=dashscope` usa `DashScopeChatModel`, `provider=openai` usa `OpenAIChatModel` (`base-url` obligatorio); las estrategias concretas se registran automáticamente vía `@Component` y `ModelConfiguration` solo inyecta la lista de estrategias, permitiendo añadir proveedores sin modificar `ModelConfiguration` ni `ModelProvider`.
  - `ReloadableModel` implementa `Model` y se inyecta como único Bean `Model` en `HarnessAgent`; al llamar a `ModelConfigService#refresh()`, reemplaza atómicamente el modelo subyacente y conserva el anterior si falla.
  - `SensitiveTextCipher` (utilidad común en `scaffold.common.crypto`) cifra con AES-256-GCM la API Key en base de datos (prefijo `ENC1:`), mostrando solo un resumen enmascarado en logs y `toString`.
  - `ModelConfigController` (`scaffold.controller.model`) expone `/api/model/config` para consultar, actualizar, eliminar y refrescar, devolviendo siempre la clave enmascarada.
- Despliegue multinodo: `Model` solo se cachea en memoria dentro de cada proceso y la configuración en base de datos es la fuente de verdad compartida; actualmente guardar y `/refresh` solo actualizan el nodo que recibe la petición; consulta «1.4 `/refresh` multinodo y adaptación con MQ» para notificaciones entre nodos y pruebas locales.
- Herramientas: `WorkspaceTools` y `DeleteNoteTool` son Beans inyectados en el método `harnessAgent` y registrados en el mismo `Toolkit`.
- Middleware: `AuditLogMiddleware` y `StopOnAllDeniedMiddleware` son Beans que pueden añadirse o quitarse según necesidad.
- Permisos: la plantilla por defecto de `PermissionContextState` la aporta un Bean opcional; en la capa demo la construyen `DemoPermissionConfiguration` + `DemoPermissionPolicy` según `demo.agent.permission-mode`; la capa de andamiaje no incluye reglas de demostración y, sin ese Bean, usa una plantilla neutral de «reglas vacías + modo DEFAULT».
- Estado y permisos: la cadena de Beans `AgentStateStore` es `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore`, compartiendo el mismo `DataSource` con `JdbcPermissionStateStore`, sobre SQLite por defecto.
- Espacio de trabajo: `AgentConfiguration` prepara el espacio de trabajo antes de construir `HarnessAgent` mediante el hook opcional `WorkspaceInitializer`; en la capa demo `DemoWorkspaceInitializer` copia la plantilla de ejemplo al arrancar el contenedor (sin sobrescribir archivos existentes) para que el espacio de trabajo completo sea visible incluso sin conexión; sin el hook, el andamiaje solo crea el directorio (en producción suele prepararse previamente).
- Interruptores de capacidades Harness: `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## Persistencia en base de datos (SQLite por defecto, soporte multibases)

### Inicialización y esquema de tablas

**Las sentencias DDL no se construyen en código Java**, sino que se mantienen unificadas en `starter/src/main/resources/db/schema-*.sql` y deben ser ejecutadas por quien despliega antes del primer arranque (ver «0.1 Inicialización y copia de seguridad de la base de datos»). La aplicación solo comprueba si existen las tablas y falla rápidamente si falta alguna.

| Tabla | Responsable | Contenido |
| - | - | - |
| `agentscope_sessions` | Oficial `JdbcAgentStateStore` (`agentscope-extensions-jdbc`) | JSON de estado como AgentState, almacenado por `(session_id, state_key, item_index)`, con columna `version` para concurrencia optimista CAS |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | Guarda por clave primaria `(user_id, session_id)` el modo de permisos `mode` y el JSON completo de `PermissionContextState` (reglas + directorio de trabajo); `updated_at` es marca de tiempo epoch en milisegundos |
| `agentscope_model_config` | `JdbcModelConfigStore` | Única configuración por defecto del modelo (`id=1` fijo); los campos vacíos heredan `demo.model.*`, `api_key_encrypted` solo guarda texto cifrado AES-256-GCM con prefijo `ENC1:`, `updated_at` en epoch milisegundos |
| `agent_run` | `JdbcAgentRunStore` | Estado de runs largos (`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), arrendamiento `lease_owner/lease_until`, fencing por `attempt`, `cancel_requested`, clave de idempotencia y resumen de consumo; restricciones únicas `(user_id, idempotency_key)` y `(session_id, active_key)` garantizan idempotencia y un solo run activo por sesión |
| `conversation_message` | `JdbcConversationMessageStore` | Mensajes de entrada y del asistente; `content_encrypted` solo almacena texto cifrado `ENC1:`; índice por `(session_id, created_at)` para paginación por cursor, limpieza por retención y API de historial |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | Sobrescrituras en tiempo de ejecución desde la consola de administración (prompt del sistema, interruptor y umbrales de compactación, herramientas/habilidades deshabilitadas), almacenadas como pares clave-valor de texto y leídas al crear cada Agent |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | Herramientas HTTP personalizadas creadas en el panel de administración: descripción, JSON Schema de entrada, método HTTP, plantilla URL, cabeceras estáticas, timeout e indicador de habilitación |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | Habilidades personalizadas creadas en el panel de administración: descripción + cuerpo Markdown + indicador de habilitación; si coincide el nombre con una integrada, la sobrescribe en tiempo de ejecución |
| `agentscope_attachment` | `JdbcAttachmentStore` | Metadatos de adjuntos del chat: nombre original, MIME, tamaño, estrategia de almacenamiento y clave de ubicación; los bytes los gestiona la estrategia `AttachmentStorage` (actualmente directorio local fijo) |

El esquema de `agentscope_sessions` debe coincidir con el dialecto de la versión empleada de `agentscope-extensions-jdbc` (detallado en la cabecera del archivo SQL) y revisarse al actualizar la extensión. El archivo SQLite por defecto se ubica en `.agentscope/agentscope.db`; consulta «0.1 Inicialización y copia de seguridad de la base de datos» para respaldo y restauración.

### Configuración

El origen de datos se configura en `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- Al iniciar crea automáticamente el directorio del archivo SQLite (solo el directorio, sin crear tablas).
- El pool de conexiones SQLite se fija a una sola conexión (`maximumPoolSize=1`) para evitar errores `SQLITE_BUSY` por escrituras concurrentes.

### Convenciones de gestión SQL

- **DDL**: existe únicamente en `resources/db/schema-*.sql`; el código Java no contiene sentencias `CREATE / ALTER / DROP`.
- **DML**: centralizado en las constantes `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` (SQL completo, sin concatenación de cadenas en métodos), usando siempre marcadores `?` vinculados con `PreparedStatement`.
- **Almacenamiento oficial**: el DML de `agentscope_sessions` lo gestiona la implementación de dialecto de `agentscope-extensions-jdbc` (también con parámetros preparados) y este proyecto no lo duplica.
- **Escrituras multibases**: las tablas de permisos y configuración de modelos usan un patrón portable dentro de transacción («primero `UPDATE`, y si no hay coincidencias `INSERT`»), sin depender de sintaxis upsert propietarias.

### Configuración de persistencia y recorte de AgentState

Harness ya aplica compactación de contexto en tiempo de ejecución (`triggerMessages=30`, `keepMessages=10`); la capa de persistencia añade un respaldo adicional
para evitar que el JSON de estado crezca sin límite si la compactación se desactiva, falla o el contexto se dispara:

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **Cuándo se recorta**: solo se aplica cuando `context` supera `context-keep-messages`; recorta en `save` y `saveIfVersion`, nunca en lectura; por debajo del límite se guarda íntegro y `0` desactiva el recorte.
- **Reglas de recorte** (`TrimmingAgentStateStore`): solo selecciona mensajes sin alterar su contenido: conserva el último mensaje de resumen de compactación + los últimos N mensajes; intenta mantener el mensaje de usuario más reciente dentro del presupuesto; el sufijo recortado nunca empieza por un mensaje TOOL para evitar resultados de herramientas huérfanos. Los bloques thinking y el cuerpo de los resúmenes se conservan intactos.
- **Campos preservados**: permissionContext, toolContext, tasksContext, planModeContext, summary, replyId, curIter, shutdownInterrupted, etc. se conservan íntegramente. Este proyecto habilita modo de planificación, lista de tareas y subagentes; el recorte solo reemplaza `context` y no debe vaciar estos campos o rompería la recuperación del estado en ejecución.
- **Soporte de versiones**: `TrimmingAgentStateStore` delega completamente `supportsVersioning` / `getVersioned` / `saveIfVersion` sin perder la concurrencia optimista CAS al envolver el store.

### Flujo de lectura y escritura

1. **Sesión nueva**: cuando `getVersioned` no encuentra `agent_state`, consulta primero la tabla de permisos; si tampoco existe, usa el Bean `PermissionContextState` de la capa demo (construido por `DemoPermissionConfiguration` / `DemoPermissionPolicy` según `demo.agent.permission-mode`) como permisos por defecto y devuelve un AgentState inicial con version=0.
2. **Persistencia de cambios de permisos**: tras cambiar el modo con `/perm` o añadir una regla ALLOW mediante confirmación HITL, el framework guarda `agent_state` y `PermissionAwareAgentStateStore` sincroniza `permissionContext` en la tabla de permisos una vez confirmada la escritura (incluido éxito de CAS); si `saveIfVersion` falla por conflicto, no sincroniza.
3. **Sesión existente**: tras cargar `agent_state`, rellena el contexto de permisos tomando la tabla de permisos como fuente autoritativa para evitar que la plantilla estática sobrescriba los permisos tras un reinicio; los registros históricos que solo tengan `agent_state` completan la tabla de permisos, y aquellos con contexto de permisos vacío se completan con la plantilla por defecto.
4. **Eliminación de sesión**: `delete(userId, sessionId)` borra simultáneamente `agent_state` y el registro de la tabla de permisos.
5. **No configurar `builder.permissionContext`**: en AgentScope 2.0.5, si `ReActAgent` recibe permisos iniciales en el builder, sobrescribe los de la base de datos al cargar la sesión por primera vez; los permisos iniciales se inyectan únicamente a través del decorador para sesiones nuevas, garantizando que cambios en tiempo de ejecución como `BYPASS` persistan tras reinicios.

### Cambiar a otra base de datos

1. Cambia `spring.datasource.*` por la URL, el controlador, el usuario y la contraseña de la base de datos destino y añade la dependencia del controlador JDBC correspondiente en `starter/pom.xml`.
2. Ejecuta el script de inicialización correspondiente para crear las tablas: el repositorio ofrece `db/schema-mysql.sql`; para PostgreSQL, H2 u otros motores, toma ese script como referencia ajustando los tipos de columna al dialecto destino (el esquema de `agentscope_sessions` debe coincidir con el dialecto oficial de la extensión).

- AgentState: la clase oficial `AbstractJdbcDialect` detecta automáticamente SQLite / MySQL / PostgreSQL / H2 vía SPI y usa el dialecto correspondiente para leer y escribir `agentscope_sessions`.
- Tabla de permisos: el SQL de `JdbcPermissionStateStore` es portable entre motores; los tipos de columna se eligen en cada `schema-*.sql` según la base de datos (`LONGTEXT` en MySQL, `CLOB` en H2, `TEXT` en SQLite/PostgreSQL).
- Tabla de configuración de modelos: `JdbcModelConfigStore` también usa SQL portable; `stream` / `enabled` usan semántica booleana `INTEGER` / `TINYINT` en SQLite/MySQL y pueden ajustarse a `BOOLEAN` en otros motores.

### Pruebas

```bash
mvn -pl starter test
```

Las bases de datos de prueba ejecutan primero `db/schema-sqlite.sql` para simular el paso de creación de tablas del despliegue (la aplicación no crea tablas automáticamente):

- `SqlitePersistenceTest`: autodetección del dialecto oficial, CRUD de AgentState + versionado CAS, CRUD de tabla de permisos, recuperación tras reinicio y aislamiento de permisos por defecto.
- `TrimmingAgentStateStoreTest`: recorte al superar límite, guardado intacto bajo límite, conservación de resúmenes y último mensaje de usuario, limpieza de sufijo TOOL, desactivación del recorte, delegación de versiones y paso transparente de CAS.
- `HarnessAgentPersistenceIntegrationTest`: `HarnessAgent` real cambiando el modo de permisos, modificando AgentState y reconstruyéndose desde SQLite.
- `PersistenceConfigurationTest`: ensamblado Spring (origen de datos SQLite, creación de tablas con script, lectura/escritura y CAS del Store Bean, recorte dirigido por `agentscope.state.*`, aviso de fallo rápido por tabla faltante).
- `SensitiveTextCipherTest`: ida y vuelta de cifrado/descifrado AES-GCM, IV aleatorio, clave incorrecta / manipulación de texto cifrado, clave sin configurar, rechazo de texto plano y parámetros inválidos.
- `JdbcModelConfigStoreTest`: CRUD de la tabla de configuración del modelo, campos anulables y fallo rápido ante tabla faltante.
- `ModelConfigServiceTest`: prioridad de base de datos y herencia de campos, respaldo a `demo.model.*` al deshabilitar o sin registro, modo sin conexión, recarga en caliente exitosa y conservación del modelo previo ante error, cifrado/conservación/borrado de clave y rechazo de configuraciones inválidas.
- `ModelConfigurationTest`: carga de configuración desde base de datos al arrancar con Spring, inicio sin conexión y fallo rápido si falta la tabla.
- `ModelProviderTest`: selección de estrategia, registro de estrategias personalizadas, validaciones específicas por proveedor, reutilización de caché en nodo para igual configuración y aislamiento entre instancias de distintos proveedores.
- `ModelConfigControllerTest`: endpoints HTTP de consulta, actualización, recarga y eliminación, respuestas enmascaradas, `400` por parámetros inválidos y respuesta en modo sin conexión.
- Pruebas de capacidades de extensión: `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- Pruebas de run asíncrono / SSE (todas utilizan cola y registro de eventos en memoria por defecto, sin depender de Kafka externo ni red):
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest`: máquina de estados del run, CAS/arrendamiento/restricciones únicas de idempotencia, cifrado/descifrado de mensajes y paginación por cursor;
  - `ChatRunServiceTest`: creación, repetición idempotente, conflicto idempotente, 409 por run activo en sesión, 429 por límite activo y limitación de tasa, convergencia ante fallo de encolado, cancelación idempotente, paginación de historial y verificación de propiedad;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest`: mapeo de eventos, orden terminal, timeout, cancelación, guardado de salida parcial, renovación/fencing de arrendamiento y recuperación de arrendamientos expirados / reenvío de comandos atascados por el Reaper;
  - `RunEventPublisherTest`: ventana y umbral de caracteres de agregación de deltas, orden de eventos, cierre terminal y reintentos/omisión ante fallos de escritura;
  - `RunSseServiceTest`: reproducción por offset + tail, prioridad de `Last-Event-ID`, cursor 400/410, latido sin id, desconexión sin cancelar el run, síntesis de evento terminal y respaldo en DB, conversión de errores en flujo a `run_failed`;
  - `ChatRunControllerTest`: cobertura WebTestClient de creación 202/200, consulta, cancelación 202/200, paginación de historial, autenticación 401/propiedad 404, cabeceras SSE y errores JSON previos al flujo;
  - `WorkerLifecycleTest`: inicio/parada idempotentes, espera de periodo de gracia, liberación de arrendamiento de vuelta a `QUEUED` sin estado terminal al agotar el periodo de gracia y arranque/parada de Reaper y cola;
  - `SessionRetentionServiceTest`, `RunPropertiesTest`: borrado por lotes de limpieza de retención con preservación de runs activos, valores por defecto, enlace kebab-case y validación de valores inválidos.

La prueba de integración con clúster Kafka real (`RunSseKafkaIT`) se omite por defecto; tras iniciar el Kafka local con Compose puede habilitarse explícitamente:

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## Notas

- Cuando `agentscope_model_config` no tiene ninguna configuración habilitada y la propiedad Spring `demo.model.api-key` está vacía (por defecto lee `DASHSCOPE_API_KEY`),
  `ModelConfigService` marca el modelo como inactivo y `ReloadableModel` sigue inyectándose como Bean `Model` en `HarnessAgent`; la aplicación arranca igualmente, inicializa el espacio de trabajo e imprime el mapa de componentes sin conexión para facilitar la lectura del código.
  En ese estado, invocar realmente el modelo lanza una excepción con instrucciones de configuración; al completarla y llamar a `ModelConfigService#refresh()` se realiza el cambio atómico a un modelo operativo.
- El espacio de trabajo, el estado y la memoria se generan por defecto en `.agentscope/` dentro del directorio de inicio (incluido en `.gitignore`).
- La plantilla de espacio de trabajo de demostración (`resources/workspace-template/`) y su inicializador (`DemoWorkspaceInitializer`) pertenecen al contenido de demostración; en producción prepara los archivos del espacio de trabajo de antemano o elimina el paquete `org.example.demo`.
- El uso de la API está estrictamente alineado con AgentScope Java 2.0.5 (documentación oficial: <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
