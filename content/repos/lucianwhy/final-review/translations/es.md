# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent: de los materiales del curso a apuntes con fuentes, cuestionarios simulados y repaso de puntos débiles" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="Organiza los materiales del curso en apuntes de repaso con fuentes. Genera cuestionarios simulados centrados en los puntos clave del examen. Haz seguimiento de errores y puntos débiles para orientar mejor tu próximo repaso." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
</picture>

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](pyproject.toml)
[![LangGraph](https://img.shields.io/badge/LangGraph-%E6%99%BA%E8%83%BD%E5%B7%A5%E4%BD%9C%E6%B5%81-286B59?style=flat-square)](docs/architecture.md)
[![PostgreSQL + pgvector](https://img.shields.io/badge/PostgreSQL-pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docs/local-postgres.md)
[![FastAPI](https://img.shields.io/badge/FastAPI-%E6%8E%A5%E5%8F%A3%E6%9C%8D%E5%8A%A1-009688?style=flat-square&logo=fastapi&logoColor=white)](src/final_review/api.py)
[![Docker Compose](https://img.shields.io/badge/Docker-%E5%AE%B9%E5%99%A8%E9%83%A8%E7%BD%B2-2496ED?style=flat-square&logo=docker&logoColor=white)](compose.yaml)

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](README.md) |
[English](https://zdoc.app/en/lucianwhy/final-review) |
[Deutsch](https://zdoc.app/de/lucianwhy/final-review) |
[Español](https://zdoc.app/es/lucianwhy/final-review) |
[français](https://zdoc.app/fr/lucianwhy/final-review) |
[日本語](https://zdoc.app/ja/lucianwhy/final-review) |
[한국어](https://zdoc.app/ko/lucianwhy/final-review) |
[Português](https://zdoc.app/pt/lucianwhy/final-review) |
[Русский](https://zdoc.app/ru/lucianwhy/final-review)

<sub>Otros idiomas disponibles mediante traducción automática en zdoc.</sub>

[Inicio rápido](#快速启动) · [Capacidades e implementación](#能力与实现) · [Ejemplo de uso](#跑通一次复习) · [Pruebas](#测试) · [Arquitectura](docs/architecture.md)

Backend de agente de repaso para exámenes finales basado en **LangChain + LangGraph + PostgreSQL/pgvector**. Puede ejecutarse de forma independiente o integrarse como un módulo de agente dentro de un sistema de aprendizaje.

Recibe materiales del curso y realiza la ingesta de documentos, preguntas y respuestas con fuentes, generación de exámenes simulados, evaluación de respuestas y retroalimentación sobre puntos débiles. El archivo original [SKILL.md](SKILL.md) se conserva como especificación de dominio; [policy.py](src/final_review/policy.py) y el flujo de trabajo implementan las reglas clave en código.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="Stack tecnológico: Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## Capacidades e implementación

| Capacidad | Implementación |
| --- | --- |
| Procesamiento de materiales | PDF/DOCX mediante MarkItDown; PPT/PPTX conservan texto nativo y se convierten página a página a PDF e imágenes para OCR complementario en chino/inglés; DOC antiguos mediante LibreOffice; PNG/JPG/WebP mediante OCR; después limpieza, fragmentación (chunking), Embedding e ingesta transaccional |
| RAG | Filtrado por curso/capítulo → recuperación en PostgreSQL/pgvector → umbral de relevancia → reordenación ponderada por fuente |
| Autenticación y aislamiento | Contraseñas Argon2id gestionadas por FastAPI, cookies de sesión HttpOnly; todas las consultas de negocio vinculadas al `user_id` de la sesión |
| Tool Calling | El modelo invoca `search_course_material`, ejecuta realmente el Retriever de LangChain y recibe `ToolMessage`; hasta dos rondas |
| Salida estructurada | ChatModel + PromptTemplate + Pydantic, con reintentos limitados ante errores de estructura |
| Flujo de trabajo | LangGraph `StateGraph`, enrutamiento condicional, bucle de verificación de evidencias, interrupción para entrada humana |
| Estrategia de repaso | Prioriza preguntas reales de examen; asigna 1–6 preguntas por punto de conocimiento; valida tipos y cantidad de preguntas; conserva explicaciones de puntuación |
| Bucle de retroalimentación | Generación de preguntas → respuesta del usuario → calificación → actualización de puntos débiles de la sesión → priorización en la siguiente ronda |
| Recuperación | PostgreSQL Checkpointer personalizado que guarda estado del grafo, checkpoint padre y escrituras pendientes (`pending writes`) |
| Revisión de apuntes | Recuperar borradores en «Mis apuntes», editar Markdown y citas por punto de examen, vista previa de diferencias, confirmación para archivar e historial de versiones oficiales inmutables; ver [Edición y confirmación de apuntes](docs/note-review.md) |
| Borradores oficiales de examen | Generación en segundo plano tras confirmar configuración, validación de tipos/puntuación/citas y revisión pregunta por pregunta; persistencia de revisiones de Quiz/Question, recuperación y vista previa de respuestas y fuentes en el chat original y en «Cuestionarios simulados»; ver [Generación de borradores de examen](docs/quiz-draft-generation.md) |
| Edición y realización oficial del examen | Edición de borradores, revisión semántica, confirmación y dos versiones imprimibles; realización en línea desde la versión confirmada, calificación, vista pregunta por pregunta y preguntas de seguimiento. Aceptación de ingeniería local: 350 pruebas de backend aprobadas, 12 en PostgreSQL aislado aprobadas, 43 de navegador aprobadas; ver [Informe de desarrollo M3](docs/m3-development-report-2026-10-12.md) |
| Gestión de errores (M4 Ronda 1) | La calificación oficial genera automáticamente errores trazables; filtrado combinado por curso, examen, capítulo, punto de conocimiento, tipo de pregunta y estado de dominio; marcado manual y creación de práctica registrada de una sola pregunta; ver [Informe de desarrollo y lista de verificación manual](docs/m4-round1-development-report-2026-10-21.md). El informe y la planificación quedan pendientes de desarrollo posterior. |
| Entrega | FastAPI `/docs`, respuestas JSON, exportación Markdown con preguntas y respuestas separadas, Docker Compose |

Los resultados reales de verificación de M3 están en el [Registro completo de aceptación](docs/m3-acceptance-2026-10-12.md); el arranque local y las comprobaciones de extremo a extremo están en el [Manual de operaciones M3](docs/m3-local-runbook.md), y el orden de autoestudio del código fuente en la [Ruta de aprendizaje del código M3](docs/m3-source-learning-route.md).

```mermaid
flowchart TD
    A[Carga de material] --> B[MarkItDown / Limpieza / Fragmentación]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[Solicitud del usuario] --> E[Enrutamiento de intención]
    E -->|Generar examen| F[Confirmación de info del examen / interrupt]
    E -->|Preguntas y respuestas| G[El modelo invoca la herramienta de búsqueda de material]
    F --> G
    C --> G
    G --> H[Q&A / Puntos de conocimiento y generación de preguntas]
    H --> I[Verificación de citas y contenido]
    I -->|Fallo con reintentos disponibles| G
    I -->|Q&A aprobado| J[Devolver respuesta con fuentes]
    I -->|Examen aprobado| K[Esperar respuestas / interrupt]
    K --> L[Calificación → Actualizar puntos débiles]
    L --> M[Devolver explicación y sugerencias de repaso]
    L -.Leer estado en la siguiente ronda.-> H
```

Solo existe un `FinalReviewAgent`; el resto de pasos del diagrama son nodos deterministas o llamadas al modelo. Ver detalles de diseño en [Arquitectura](docs/architecture.md).

## Inicio rápido

El banco de trabajo de cursos y exámenes requiere Python 3.11+, [uv](https://docs.astral.sh/uv/) y Docker (o PostgreSQL + pgvector local). Las preguntas y respuestas con IA y la generación requieren además un modelo de chat compatible con Tool Calling y un modelo de Embedding; ambos modelos pueden provenir de distintos proveedores compatibles con OpenAI.

El procesamiento local de PPT/PPTX/DOC requiere LibreOffice; el renderizado de páginas PPT requiere `pdftoppm` de Poppler; el OCR de imágenes requiere Tesseract con los paquetes de idioma `chi_sim` y `eng`. Al iniciar el Agent con Docker Compose, estas dependencias se instalan en la imagen. Si faltan herramientas o paquetes de idioma, la carga mostrará un motivo claro de fallo. Los PPT procesan hasta 80 páginas y los resultados de búsqueda conservan la posición de la diapositiva.

La comprensión visual de PPT/PPTX se activa con `MATERIAL_VISION_ENABLED=true`. `MATERIAL_VISION_MODEL_ID` selecciona un ID de proveedor existente en `CHAT_MODELS`; `MATERIAL_VISION_MODEL` especifica el modelo visual disponible en esa cuenta, por ejemplo [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus). Esta configuración solo afecta al procesamiento de materiales y no cambia el modelo de chat. El worker numera por separado el texto nativo, las notas del docente y las imágenes originales de cada página, organiza bloques de conocimiento página por página vinculados a extractos fuente y verifica cada bloque contra la evidencia; el OCR local solo aporta pistas auxiliares y no puede usarse como hecho primario ni indexarse directamente. Solo se indexan los bloques verificados; cuando un bloque queda pendiente de revisión, se conserva el resto del contenido aprobado de la misma página, la página se marca como «Parcialmente aprobada» y la vista previa lista el estado, tipo de fuente y problemas de cada bloque. Las dudas de la fase de organización deben resolverse explícitamente en la fase de verificación; las páginas de índice pasan por una verificación de navegación aparte y no participan en la recuperación. Los fragmentos finales son texto plano conservando los símbolos válidos de código. Desactivar esta opción usa el flujo de extracción anterior y la vista previa indica claramente que no ha sido verificado visualmente.

El tiempo de espera por solicitud del modelo se controla con `MATERIAL_VISION_TIMEOUT`, los intentos de reparación con `MATERIAL_VISION_REPAIRS` y por documento se procesan simultáneamente hasta `MATERIAL_VISION_CONCURRENCY` páginas (1–4). La caché por página se ubica en el directorio `.analysis` con el mismo nombre del archivo original subido; cambios en el modelo, prompt o fuente invalidan la caché. Las páginas ya verificadas pueden reutilizarse al reintentar tras fallos; la falta de saldo o un canal no disponible fallan de forma explícita sin recurrir al OCR sin procesar.

Los materiales antiguos no cambian automáticamente. Puede usar `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` para inspeccionar páginas candidatas; las candidatas se guardan en `.analysis/candidate.json` y la inspección parcial no puede publicarse. La reconstrucción completa usa `--publish`, reemplazando transaccionalmente el índice tras la verificación y el Embedding mientras conserva la versión anterior durante el proceso; los bloques pendientes de revisión se excluyen de la recuperación y los fragmentos de citas históricas se conservan por separado. La reconstrucción por lotes usa `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`. Ejecute estos comandos desde la raíz del proyecto y reinicie después el worker de materiales y el backend para activar el nuevo flujo y el endpoint de vista previa de páginas originales.

Si las herramientas no están en el `PATH` del worker, configure las rutas absolutas de los ejecutables en el `.env` del proyecto: `POPPLER_EXECUTABLE` (`pdftoppm`), `LIBREOFFICE_EXECUTABLE` (`soffice`), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX` apunta al directorio que contiene `chi_sim.traineddata` y `eng.traineddata`. En Windows se recomienda usar `/`; la configuración explícita tiene prioridad sobre `PATH` y una configuración inválida informa del parámetro correspondiente. Tras modificarlo, reinicie el worker de procesamiento de materiales desde la raíz del proyecto y haga clic en «Reintentar» en los materiales fallidos. Las cargas duplicadas con el mismo nombre y contenido reutilizan el material existente y no reintentan automáticamente las tareas fallidas.

```powershell
uv sync --frozen
Copy-Item .env.example .env
# 编辑 .env，填入 POSTGRES_PASSWORD 和 DATABASE_URL；使用 AI 功能时再配置模型
docker compose up -d postgres
uv run python -m final_review.migrations
uv run uvicorn final_review.api:create_app --factory --host 127.0.0.1 --port 8080 --workers 1
# 在另一个终端启动资料处理 worker
uv run python -m final_review.material_jobs
# 在第三个终端启动笔记生成 worker
uv run python -m final_review.note_jobs
# 在独立终端启动正式试卷生成 worker（使用用户选择的聊天模型）
uv run python -m final_review.quiz_jobs
# 首次使用 PDF 导出先安装 Chromium
uv run playwright install chromium
# 在第四个终端启动笔记导出 worker（无需模型 Key）
uv run python -m final_review.export_jobs
```

Abra la [documentación de la API](http://127.0.0.1:8080/docs). El comando de migración lee `DATABASE_URL` de `.env`, por lo que las bases de datos existentes también se actualizan; en Compose, el Agent ejecuta las migraciones automáticamente al iniciar. Más detalles en [Despliegue local con PostgreSQL](docs/local-postgres.md).

Arranque completo con Docker:

```powershell
docker compose up --build -d
```

La base de datos escribe en un volumen con nombre de Compose. Por defecto solo se mapean puertos locales. La implementación actual usa un bloqueo de sesión de proceso único; **mantenga `--workers 1` y no ejecute múltiples réplicas del backend**.

La carga de archivos `POST /knowledge/upload` guarda el archivo original y devuelve inmediatamente `202`, `job_id` y `document_id`. Un worker independiente realiza el análisis/OCR, limpieza e indexación; el progreso se consulta en `GET /api/courses/{course_id}/material-jobs/{job_id}` y tras un fallo se vuelve a encolar mediante `POST .../retry`. Cargas idénticas pueden incluir `Idempotency-Key` para evitar registros duplicados. El endpoint de ingesta directa de Markdown `/knowledge/ingest` sigue ejecutándose de forma síncrona.

Al generar apuntes en el chat de IA, el usuario debe seleccionar explícitamente al menos un material consultable del curso actual (selección única, múltiple o todos); las instrucciones de redacción pueden dejarse en blanco. Los apuntes solo toman evidencia de los materiales seleccionados y conservan el fragmento de origen de cada elemento. Si se solicita un capítulo concreto y no se encuentra en los materiales seleccionados, el sistema pide ajustar los materiales o las instrucciones y no rellena con otros capítulos.
Si el modelo de apuntes ocasionalmente no responde en el formato estructurado, el sistema reintenta dentro de la tarea actual; si la respuesta del modelo o la verificación de fuentes de un lote sigue fallando, ese lote genera un borrador con extractos literales de los materiales seleccionados y lo etiqueta como «Extracto de material» en el título y en la respuesta del chat. Solo cuando los materiales seleccionados no contienen fragmentos de texto utilizables no se pueden generar apuntes.
La entrada del chat es clasificada primero por intención en el backend por el modelo seleccionado; solicitudes para generar material memorizable o apuntes previos al examen pasan a la configuración de apuntes, las preguntas normales continúan en el chat y las solicitudes ambiguas piden aclaración al usuario. Los apuntes en cola o en generación pueden cancelarse con el botón «Cancelar generación» junto al estado o enviando el comando «Cancelar generación»; una llamada al modelo en curso puede continuar hasta el final del lote actual, pero tras cancelar con éxito no se publicará el borrador. Si el borrador ya entró en la fase final de guardado, la cancelación pide esperar a que finalice.
El selector de materiales de apuntes admite arrastrar y soltar o hacer clic para subir. Los archivos nuevos allí subidos se marcan por defecto como «Carga externa», con el nombre del archivo como título por defecto y capítulo opcional; la selección original en «Mis materiales» no cambia. Tras completarse el procesamiento y quedar indexado, se selecciona automáticamente, aunque el usuario debe seguir haciendo clic en «Generar apuntes». Dentro del mismo usuario y curso, solo se reutiliza un material si coinciden tanto el nombre del archivo como el contenido original; distinto nombre con igual contenido o igual nombre con distinto contenido se conservan como materiales independientes. Los archivos seleccionados en proceso o fallidos deben esperarse, reintentarse o retirarse, y no pueden ignorarse en silencio.
El cuadro de entrada del chat admite arrastrar directamente uno o varios archivos, o añadir varios con «+», subiéndose automáticamente al curso actual. Muestra los nombres de archivo y su estado de procesamiento; al finalizar, pueden enviarse con una pregunta o usarse para generar apuntes; quitar un adjunto solo anula la selección actual y conserva el material en «Mis materiales». Las preguntas y respuestas normales usan el texto limpio de los adjuntos actuales, hasta 12.000 caracteres por archivo y 60.000 en total, indicando claramente cuando solo se proporciona la parte inicial al superar el límite.
La configuración de apuntes se realiza en un modal independiente sin alterar la posición del cuadro de entrada del chat; el tipo de apunte usa el mismo menú de selección de la página. Antes de generar se puede cancelar la configuración; el registro de cancelación permanece en el chat, la tarea antigua ya no puede continuarse y el usuario puede iniciar una nueva en la misma conversación.

| Configuración | Significado |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | Modelo de chat; debe admitir Tool Calling |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | Tiempo de espera por solicitud del worker de apuntes (por defecto 120 s) y reintentos subyacentes (por defecto 1); independiente de `MODEL_TIMEOUT` del chat web |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | Presupuesto de salida por llamada (por defecto 16384 tokens), tamaño de lote objetivo (por defecto 5) y subjetivo (por defecto 2); exámenes oficiales de hasta 100 preguntas |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | Tiempo de espera por solicitud para exámenes oficiales (por defecto 120 s) y presupuesto acotado de reparación (por defecto 2); generación por lotes guardando progreso verificado, reanudable tras fallo |
| EXPORTS_DIR | Directorio privado de exportación (por defecto `exports`); backend y worker de exportación deben apuntar al mismo directorio y no debe exponerse como directorio estático |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | Rutas absolutas opcionales a los conversores; por defecto usa Pandoc y Playwright Chromium instalados con las dependencias |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Proveedor de Embedding |
| EMBEDDING_DIMENSIONS | Debe coincidir con la dimensión real; la API del proveedor debe aceptar el parámetro `dimensions` |
| DATABASE_URL | Cadena de conexión local a PostgreSQL |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | Interruptor de cookie HTTPS / vigencia de sesión (por defecto 30 días) |
| API_TOKEN | Bearer Token opcional; configurar en despliegues compartidos |
| TOP_K / RETRIEVAL_CANDIDATES | Número final de contexto / recuperación inicial, por defecto 5 / 20 |
| MIN_SIMILARITY / MAX_REPAIRS | Umbral de relevancia / máximo de reparaciones de verificación, por defecto 0.25 / 1 |

Al iniciar se verifica la configuración de Embedding en la base de datos. Al cambiar de modelo, dimensión o URL del proveedor, debe reingestarse en una nueva base de datos para evitar mezclar espacios vectoriales.

## Completar un ciclo de repaso

```powershell
uv run python examples/demo.py
```

El ejemplo sube [material didáctico](examples/course.md), ejecuta preguntas y respuestas y generación de examen, y luego solicita respuestas en la terminal para devolver retroalimentación. El material didáctico es un **ejemplo complementario generado por IA** y no se etiqueta falsamente como material real de clase. El script usa el backend y el modelo reales; si `API_TOKEN` está activado, también debe proporcionarse en el entorno del script.

Demostración manual en `/docs`:

1. `POST /knowledge/ingest` para subir Markdown; o `/knowledge/upload` para subir un archivo.
2. `POST /agent/invoke` para preguntas y respuestas o generación de examen.
3. Cuando devuelva `needs_input`, enviar la información del examen mediante `/agent/resume`.
4. Cuando devuelva `awaiting_answers`, enviar todas las respuestas mediante `/assessment/evaluate`.
5. `GET /agent/export` exporta Markdown, con todas las preguntas primero y las respuestas y explicaciones juntas al final.

Solicitud de ingesta de material:

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

Solicitud de generación de examen:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "intent": "quiz",
  "message": "围绕 TCP 三次握手出题，重点练习原因分析",
  "chapter": "TCP",
  "exam_profile": {
    "question_types": ["short_answer", "fill_blank"],
    "emphasis": ["三次握手"],
    "excluded_topics": []
  }
}
```

`intent` admite `auto` / `ask` / `quiz`. Si no se proporciona `exam_profile`, el flujo de examen se pausa a la espera de confirmación del usuario. Los turnos posteriores de la misma sesión reutilizan la información confirmada o aceptan actualizaciones explícitas.

Solicitud de envío de respuestas:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

Las claves de `answers` deben cubrir todos los ID de pregunta de la ronda actual. Los ID son independientes por ronda para que respuestas antiguas no se apliquen por error a preguntas nuevas. La respuesta de calificación incluye `assessment.score`, retroalimentación por pregunta, respuestas de referencia, `weak_points` y `suggestions`. Reintentar con las mismas respuestas en la misma ronda devuelve directamente el resultado existente.

| Endpoint | Uso |
| --- | --- |
| GET /health | Comprobación de vida del proceso; no indica disponibilidad del modelo |
| POST /knowledge/ingest | Ingesta de Markdown |
| POST /knowledge/upload | Conversión e ingesta de archivos |
| POST /agent/invoke | Inicia una ronda de preguntas y respuestas o evaluación |
| POST /agent/resume | Completa información del examen y reanuda la interrupción |
| POST /assessment/evaluate | Envía respuestas completas, califica y da retroalimentación |
| GET /agent/session?course_id=...&session_id=... | Lee el estado público |
| POST /agent/recover?course_id=...&session_id=... | Recupera nodos incompletos tras un fallo |
| GET /agent/export?course_id=...&session_id=... | Exporta el resultado a Markdown |

Mientras se esperan respuestas no se devuelven respuestas de referencia, criterios de puntuación ni textos de material que contengan la respuesta. Sesión desconocida devuelve `404`, orden de operación incorrecto devuelve `409`, entrada no válida devuelve `422` y fallo de modelo/base de datos devuelve `502`/`503`.

## Pruebas

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

Las pruebas por defecto usan un adaptador de prueba explícito y no requieren clave de modelo. Cubren la codificación/decodificación real de solicitudes de LangGraph y LangChain, pero no constituyen una evaluación de precisión del modelo.

Para evaluación con modelos reales, ver [eval/README.md](eval/README.md). No se rellenan previamente porcentajes de precisión ni de mejora en recuperación.

## Alcance y limitaciones

- Backend de proceso único; los usuarios se registran con correo electrónico y contraseña, y los datos se aíslan por el `user_id` obtenido en el backend desde una sesión válida. Los puntos débiles se acumulan dentro del mismo `session_id`.
- La recuperación utiliza cálculo exacto de coseno en la base de datos, no HNSW, búsqueda híbrida ni Reranker entrenado. Los pesos por fuente y umbrales son heurísticos y requieren ajuste con datos reales de cursos.
- La coincidencia de ID de cita y texto literal es una verificación determinista; el respaldo semántico es revisado por el modelo. La revisión del modelo, generación de preguntas y calificación aún pueden fallar y no deben tomarse como demostración formal ni calificación oficial de examen.
- Los corpus pequeños usan fragmentación por caracteres, limpieza ligera y deduplicación de fragmentos. Los documentos escaneados pasan primero por OCR; fórmulas complejas y maquetaciones deben revisarse por muestreo tras la conversión.
- Los pasos completados son recuperables; los nodos fallidos pueden volver a invocar al modelo y generar costes. Aún faltan bloqueos distribuidos, limpieza automática de checkpoints e interfaz de cancelación de tareas.
- El backend genera JSON/Markdown; la especificación completa de interacción HTML se mantiene en el Skill y el backend actual no incluye generador de páginas HTML.

## Estructura del repositorio

```text
src/final_review/
  agent.py          # 图、状态、中断、反馈闭环
  llm.py            # LangChain 模型、工具循环、结构化输出
  rag.py            # 清洗、Embedding、Retriever、题源重排
  postgres.py       # PostgreSQL 事务、向量查询、按用户隔离的业务记录
  auth.py           # Argon2id 密码与服务端 Session
  checkpoints.py    # LangGraph Checkpointer
  schemas.py        # 请求、证据、知识点、题目、评分模型
  policy.py         # Skill 对应的可执行规则
  api.py            # FastAPI
  rendering.py      # 题答分离 Markdown
tests/              # 工作流、接口、模型协议、真实数据库测试
eval/               # 可运行的真实模型评测
examples/           # 教学资料与端到端演示
docs/               # 架构与取舍
SKILL.md            # 完整领域规范，可继续独立作为 Skill 使用
AGENTS.md           # 仓库长期复习规则
```

Referencias técnicas: [Persistencia en LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence), [Interrupciones humanas](https://docs.langchain.com/oss/python/langgraph/interrupts), [Modelos en LangChain](https://docs.langchain.com/oss/python/langchain/models).
