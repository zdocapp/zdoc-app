<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Kit de inicio rápido de Claude (Edición en chino)

Kit de configuración inicial para Claude en chino que incluye plantillas de configuración global de Claude, plantillas de configuración a nivel de proyecto y plantillas de configuración `.claude` (hooks, rules, skills, etc.), permitiéndote configurar rápidamente desde cero las reglas de Claude de tu proyecto.

## Instalación

1. **Reglas globales**: Copia el contenido de `global-CLAUDE.md` al directorio de configuración global y renómbralo a `~/.claude/CLAUDE.md` [Opcional]
2. **Reglas del proyecto**: Copia toda la carpeta `.claude/` completa en el directorio raíz del proyecto
3. **Reglas del proyecto**: Copia `CLAUDE.md` en el directorio raíz del proyecto
4. [**Instalar Superpowers**](https://github.com/obra/superpowers): Superpowers incluye una colección de skills e instrucciones (por ejemplo, lluvia de ideas, revisión de código, TDD, depuración, etc.) que mejoran enormemente las capacidades y la eficiencia de Claude Code [Recomendado]
5. [**Instalar planning-with-files**](https://github.com/OthmanAdi/planning-with-files): planning-with-files es una herramienta de planificación de proyectos basada en archivos que te ayuda a gestionar los planes del proyecto más cómodamente [Recomendado]
> Esta herramienta está basada en la tecnología principal de Manus y vale la pena probarla
6. Instalación completada

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. Modifica los archivos de configuración según la situación de tu proyecto, especialmente la sección "Stack tecnológico" en `CLAUDE.md`
7. Tras ejecutar Claude Code, las reglas se aplicarán automáticamente

## Descripción de cada archivo

| Archivo | Función | Descripción |
|------|------|------|
| `global-CLAUDE.md` | Configuración global | Incluye reglas globales como el nombre del proyecto, descripción del proyecto, stack tecnológico, etc. |
| `CLAUDE.md` | Configuración a nivel de proyecto | Incluye reglas en 8 grandes bloques: idioma del proyecto, stack tecnológico, calidad, seguridad, arquitectura, etc. |
| `settings.json` | Configuración de hooks | Configura la detección automática de palabras clave de PRD |
| `prd-detector.py` | Hook de detección de PRD | Identifica palabras clave relacionadas con PRD en la entrada del usuario y ofrece orientación de uso |
| `SKILL.md` | Skill de generación de PRD | Escribe `/prd-create` para activar el flujo de redacción de PRD en cinco pasos |
| `coding-style.md` | Normas de estilo de código | 8 normas sobre nomenclatura, definición de constantes, restricciones de tipos, manejo de errores, etc. |
| `project-rules.md` | Normas de flujo de desarrollo | 10 reglas sobre TDD, verificación previa de riesgos, normas de commit, manejo de errores, etc. |
| `date-rules.md` | Reglas de cálculo de fechas | El cálculo de fechas debe implementarse por código; se prohíbe que el LLM lo infiera mentalmente (4 reglas en total) |
| `execution-rules.md` | Reglas de integridad de ejecución | 4 normas de ejecución: verificación tras cambios, búsqueda global, búsqueda de variantes, etc. |
| `security-rules.md` | Reglas de seguridad | 6 grandes bloques: autenticación y autorización, OWASP Top 10, gestión de claves, etc. |
| `prd-guide.md` | Referencia de redacción de PRD | Guía de referencia en cinco pasos para convertir ideas de producto en un documento PRD estándar |

## Cómo usar la función de documento de requisitos de producto (PRD)

Escribe directamente frases como «Quiero crear una app así» y el sistema te guiará automáticamente al flujo de redacción de PRD.

### Método 1: Detección automática (activada por hook)

Escribe con naturalidad como en una conversación cotidiana:
- "Ayúdame a crear una app de recomendación deportiva"
- "Ayúdame a escribir un documento de requisitos"
- "Genérame una propuesta de servicio"

Cuando se detecten palabras clave relacionadas con PRD, te sugerirá automáticamente usar el comando `/prd-create`.

### Método 2: Invocación manual (comando de skill)

Escribe directamente `/prd-create` en Claude Code para iniciar de inmediato el flujo estándar de redacción de PRD en cinco pasos.

### Flujo de cinco etapas

| Etapa | Tema | Función específica |
|------|------|--------|
| Etapa 1 | Concretización de la idea | Mediante 4 preguntas clave, convierte una idea difusa en requisitos claros |
| Etapa 2 | Evaluación de viabilidad comercial | Evaluación con 5 criterios para aprobar el proyecto + análisis de 3 competidores |
| Etapa 3 | Investigación técnica | Definir el stack tecnológico + recopilar referencias y soluciones de implementación |
| Etapa 4 | Generar documento PRD | Genera automáticamente un documento PRD completo según 10 secciones estándar |
| Etapa 5 | Acciones posteriores | Elegir guardar en `docs/PRD.md`, modificar el documento o comenzar el desarrollo directamente |

## Descripción del sistema de hooks

### ¿Qué es un hook?
Un hook es un script que se ejecuta automáticamente cuando se activa un evento específico en Claude Code.
Este proyecto incluye un hook que detecta automáticamente palabras clave relacionadas con PRD **cuando el usuario envía un mensaje**.

### Cómo funciona
1. Envías un mensaje a Claude Code
2. `prd-detector.py` busca palabras clave de PRD en el mensaje
3. Si hay coincidencia, muestra automáticamente la sugerencia: se recomienda usar `/prd-create`
4. Si no hay coincidencia, se ejecuta en silencio sin afectar la conversación normal

### Personalizar palabras clave
Abre el archivo `.claude/hooks/prd-detector.py` y modifica `POSITIVE_KEYWORDS` y `NEGATIVE_KEYWORDS` a tu gusto.

## Los 5 grandes puntos de dolor del desarrollo que resuelve esta configuración

| Escenario | Causa | Solución de configuración | Dirección de optimización avanzada |
|------|------|----------------|---------------|
| Cambias un sitio y fallan muchos | La misma configuración dispersa en varios lugares | Sigue el principio SSOT (única fuente de verdad), definido en un solo lugar | Validación automática para evitar omisiones al modificar |
| El estilo de código de la IA cambia cada vez | Sin reglas unificadas, la IA decide al azar | `CLAUDE.md` aporta normas obligatorias unificadas | Reglas detalladas personalizables por proyecto |
| Los mismos errores se repiten | La IA no recuerda fallos anteriores | Prevenidos de antemano con reglas de manejo de errores y seguridad | Base de conocimiento de errores acumulada automáticamente |
| El código se vuelve cada vez más inflado y caótico | Archivos demasiado grandes, responsabilidades mezcladas | Sigue el principio SRP (responsabilidad única) + límite de líneas por archivo | Soporte para herramientas automáticas de refactorización y división de código |
| No se sabe por dónde empezar a modificar | No se ve clara la estructura global del proyecto | Impone verificación previa a cambios y flujo TDD | Análisis automático de estructura del proyecto con IA + flujos avanzados |

## Cómo verificar que la configuración está activa
1. Escribe en Claude Code: `告诉我这个项目的所有规则`
2. Confirma que la respuesta esté en chino simplificado
3. Comprueba si identifica con precisión el stack tecnológico del proyecto (Next.js, TypeScript, etc.)
4. Escribe: `写代码需要遵守哪些规范？`; si menciona principios como SSOT y SRP, significa que la configuración funciona correctamente

## Preguntas frecuentes (FAQ)

**P: ¿Cómo debo modificar el stack tecnológico?**
R: Modifica la sección "技术栈" de `CLAUDE.md` según tu proyecto. Puedes usar React, Vue, Python o cualquier otra tecnología.

**P: ¿Se puede usar en el editor Cursor?**
R: Cursor utiliza el archivo `.cursorrules`. Copiar el contenido de `CLAUDE.md` en `.cursorrules` produce un efecto similar.

**P: ¿No noto cambios después de configurar?**
R: Reinicia Claude Code y vuelve a escribir «告诉我项目规则». Si sigue sin reconocerlo, comprueba que las rutas de las carpetas estén bien ubicadas.

**P: ¿El comando `/prd-create` no responde?**
R: Comprueba si existe el archivo `.claude/skills/prd-create/SKILL.md`. Tras reiniciar Claude Code reconocerá el skill. Los skills solo funcionan en Claude Code (no son compatibles con otros editores como Cursor).

**P: ¿Qué hago si el hook no funciona?**
R: Comprueba en este orden:
1. Verifica si existe `.claude/settings.json`
2. Verifica si Python 3 está instalado (`python3 --version`)
3. Ejecuta el comando de prueba: `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. Si hay salida funciona correctamente; si no hay salida, no coincide ninguna palabra clave

**P: Quiero desactivar el hook**
R: Basta con eliminar la sección `"hooks"` de `.claude/settings.json`. Los archivos de reglas (`rules/`) y el skill (`/prd-create`) funcionan de forma independiente sin el hook.

**P: Las pruebas pasan pero siguen apareciendo errores**
R: Las pruebas solo cubren los escenarios que escribiste; debes añadir casos límite como valores nulos, cortes de red y grandes volúmenes de datos. Las reglas de verificación previa de riesgos en `project-rules.md` sirven precisamente para evitar estas omisiones.

## Limitaciones de este kit

Este conjunto es una **configuración básica de reglas estáticas** y no incluye las siguientes capacidades avanzadas:

- **No muestra alertas emergentes aunque se incumplan las reglas** — Si la IA ignora las reglas al escribir código, no lo detecta ni revierte automáticamente
- **No puede interceptar ni revertir automáticamente operaciones peligrosas de la IA (borrar archivos, force push, etc.)** — No existe un mecanismo que bloquee automáticamente comandos peligrosos antes de su ejecución
- **No admite automatización en una sola línea de tareas repetitivas complejas** — No hay flujos para automatizar tareas repetitivas como creación de componentes o configuración de páginas
- **No permite organizar colaboración multi-IA con división de roles** — No puede formar un equipo de IA con responsables separados de diseño, desarrollo y verificación
