<div align="center">

<h1>Dish AI Commit Gen</h1>

Una potente extensión de VSCode que utiliza tecnología de IA para generar mensajes de commit Git/SVN estandarizados. Admite múltiples proveedores de IA con análisis inteligente de código e indexación semántica.

[Reportar error][github-issues-link] · [Solicitar función][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **¿Por qué elegirnos?** En comparación con otras herramientas de commit con IA, ofrecemos el soporte más completo de proveedores de IA, análisis semántico de código pionero y funciones de generación inteligente multidimensional, lo que nos convierte en la mejor opción para desarrolladores.

## 🚀 Resumen de funciones principales

- **Generación de commits impulsada por IA**: Creación inteligente de mensajes de commit a partir de cambios de código con análisis consciente del contexto
- **Soporte multi-VCS**: Funciona tanto con los sistemas de control de versiones Git como SVN
- **Más de 20 proveedores de IA**: OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI y más (incluidas opciones gratuitas, despliegue local con Ollama y soluciones empresariales como Azure OpenAI, Vertex AI, Cloudflare Workers AI)
- **Análisis semántico de código**: Tree-sitter + base de datos vectorial Qdrant para proporcionar contexto preciso al generar mensajes de commit
- **Soporte multilingüe**: 19 idiomas incluidos inglés y chino
- **Formato de commit estandarizado**: Sigue la especificación Conventional Commits con emparejamiento inteligente de emojis
- **Generación de resúmenes de PR**: Generación automática de títulos y descripciones de PR a partir del historial de commits
- **Generación de nombres de rama**: Nomenclatura inteligente de ramas basada en requisitos o cambios de código
- **Generación de informes semanales**: Resúmenes de trabajo y seguimiento del progreso impulsados por IA
- **Revisión de código**: Revisión de código asistida por IA con comentarios detallados
- **Interfaz de chat interactiva**: Generación de commits en tiempo real mediante lenguaje natural
- **UI de configuración dinámica**: Interfaz de configuración generada automáticamente a partir de esquemas
- **Soporte multirrepositorio**: Gestiona múltiples repositorios en un único espacio de trabajo

## 🎯 Ventajas únicas frente a la competencia

### 1. **Soporte más completo de proveedores de IA**
- Soporte para más de 10 servicios de IA principales, incluidas opciones gratuitas
- Cambio con un clic entre distintos modelos de IA para adaptarse a diferentes escenarios

### 2. **Análisis semántico inteligente**
- Indexación semántica de código pionera basada en tree-sitter
- Proporciona una comprensión más precisa de los cambios de código y análisis contextual

### 3. **Generación inteligente multidimensional**
- No solo genera mensajes de commit, sino que también admite resúmenes de PR, nombres de rama e informes semanales
- Solución integral para las necesidades de documentación de los desarrolladores

### 4. **Funciones de nivel empresarial**
- Soporte tanto para sistemas de control de versiones SVN como Git
- Interfaz de configuración dinámica adecuada para la colaboración en equipo
- Manejo integral de errores y mecanismos de retroalimentación al usuario

## ✨ Novedades

- **Generación de resúmenes de PR**: Genera automáticamente títulos y descripciones de PR basados en el historial de commits de Git.
- **Indexación y búsqueda semántica de código**: Utiliza `tree-sitter` y una base de datos vectorial (Qdrant) para indexar semánticamente el código base, proporcionando un contexto más rico para generar mensajes de commit y revisiones de código.
- **Modo Function Calling**: Una función experimental que genera mensajes de commit estructurados mediante las capacidades de llamada a funciones de la IA.
- **UI de configuración dinámica**: La interfaz de configuración del plugin ahora se genera dinámicamente a partir de definiciones de configuración, ofreciendo opciones más flexibles y detalladas.

## Funciones

### 🤖 Soporte integral de proveedores de IA

Nuestra extensión admite más de 20 proveedores de IA, lo que la convierte en el generador de mensajes de commit con IA más completo disponible:

| Categoría | Proveedores | Características clave | Ideal para |
|----------|-----------|--------------|----------|
| **IA Premium** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | Máxima calidad, modelos más recientes | Uso en producción, requisitos de alta calidad |
| **Despliegue local** | Ollama, LM Studio | Más de 100 modelos de código abierto, privacidad total | Entornos sensibles a los datos, uso sin conexión |
| **Integración con VSCode** | GitHub Copilot | Servicio de IA integrado en VSCode | Suscriptores de Copilot |
| **Servicios de IA chinos** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | Excelente procesamiento en chino, soporte empresarial | Usuarios chinos, aplicaciones empresariales |
| **Servicios internacionales** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | Alcance global, diversas opciones de modelos | Equipos internacionales, flexibilidad de modelos |
| **Soluciones empresariales** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | Seguridad y cumplimiento de nivel empresarial | Grandes organizaciones, requisitos de cumplimiento |
| **Código abierto** | Together AI, X.AI (Grok), Groq, Prem AI | Rentable, impulsado por la comunidad | Usuarios con presupuesto ajustado, proyectos de código abierto |

#### 🆓 Modelos de IA gratuitos

- **Zhipu AI (GLM-4-Flash)**: Cuota gratuita mensual fija ([Obtener clave API](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI**: 1.500 solicitudes gratuitas al día ([Obtener clave API](https://makersuite.google.com/app/apikey))
- **Ollama**: Despliegue local completamente gratuito con más de 100 modelos
- **LM Studio**: Alojamiento y gestión local gratuita de modelos

### 📝 Soporte de sistemas de control de versiones

- **Git**: Soporte completo para repositorios Git con funciones avanzadas
- **SVN**: Integración completa con SVN con generación de mensajes de commit
- **Multirrepositorio**: Gestiona múltiples repositorios en un solo espacio de trabajo
- **Entornos mixtos**: Trabaja sin problemas tanto con proyectos Git como SVN

### 📊 Generación de informes semanales

- **Resúmenes impulsados por IA**: Genera automáticamente informes de trabajo semanales completos
- **Seguimiento del progreso**: Analiza el historial de commits y los cambios de código para resumir el avance
- **Plantillas personalizables**: Crea formatos y estructuras de informes personalizados
- **Soporte multiproveedor**: Usa cualquier proveedor de IA compatible para generar informes
- **Opciones de exportación**: Genera informes en varios formatos para compartir

### 🌿 Generación de nombres de rama

- **Nomenclatura inteligente de ramas**: Genera automáticamente nombres de rama estandarizados según los requisitos
- **Múltiples modos de entrada**: Genera a partir de descripciones de funciones o cambios de código
- **Convenciones de nomenclatura**: Admite diversos patrones y formatos de nombres de rama
- **Integración con IA**: Integración fluida con todos los proveedores de IA compatibles
- **Consistencia de equipo**: Garantiza una nomenclatura uniforme entre los equipos de desarrollo

### 🧠 Análisis avanzado de código e indexación semántica

- **Integración con Tree-sitter**: Análisis profundo de código para más de 30 lenguajes de programación
- **Base de datos vectorial**: Indexación semántica de código con Qdrant para una comprensión inteligente del contexto
- **Extracción de bloques semánticos**: Identifica y extrae funciones, clases, interfaces y métodos
- **Recopilación inteligente de contexto**: Análisis automático de cambios de código y construcción de contexto
- **Soporte multi-embedding**: Servicios de embedding de OpenAI, Ollama y compatibles con OpenAI
- **Indexación incremental**: Actualizaciones inteligentes solo para archivos modificados, mejorando el rendimiento

### 🎨 Interfaz WebView moderna

- **Interfaz de chat interactiva**: Generación de mensajes de commit en tiempo real mediante conversación en lenguaje natural
- **UI de configuración dinámica**: Interfaz de configuración autogenerada basada en definiciones de esquemas
- **Soporte de temas**: Cambio entre tema claro y oscuro integrado con VS Code
- **Diseño adaptable**: UI moderna basada en React con estilos de Tailwind CSS
- **Vista previa en tiempo real**: Vista previa en vivo y edición de mensajes de commit
- **Integración con la paleta de comandos**: Acceso rápido a todas las funciones desde la paleta de comandos de VSCode

### ⚙️ Configuración de nivel empresarial

- **Configuración dinámica**: Ajustes guiados por esquema con validación automática
- **Selección de modelo**: Cambio rápido de proveedor y modelo de IA con actualizaciones en tiempo real
- **Estadísticas de tokens**: Seguimiento integral de uso y control de costes
- **Prompts personalizados**: Prompts de sistema personalizados para distintos escenarios y casos de uso
- **Integración con el espacio de trabajo**: Gestión y herencia de configuraciones específicas por proyecto
- **Validación de configuración**: Validación automática de ajustes y claves API

### 🌍 Generación multilingüe de mensajes de commit

Admite los siguientes 19 idiomas:

- Chino simplificado (简体中文)
- Chino tradicional (繁體中文)
- Japonés (日本語)
- Coreano (한국어)
- Checo (Čeština)
- Alemán (Deutsch)
- Francés (Français)
- Italiano (Italiano)
- Neerlandés (Nederlands)
- Portugués (Português)
- Vietnamita (Tiếng Việt)
- Inglés
- Español (Español)
- Sueco (Svenska)
- Ruso (Русский)
- Indonesio (Bahasa Indonesia)
- Polaco (Polski)
- Turco (Türkçe)
- Tailandés (ไทย)

### 🎨 Compatible con Conventional Commits

Genera mensajes de commit siguiendo la especificación [Conventional Commits](https://www.conventionalcommits.org/):

- Formato del mensaje de commit:

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- Tipos de commit compatibles:

  - `feat`: Nueva función
  - `fix`: Corrección de error
  - `docs`: Cambios en la documentación
  - `style`: Ajustes de estilo de código
  - `refactor`: Refactorización de código
  - `perf`: Mejoras de rendimiento
  - `test`: Cambios relacionados con pruebas
  - `build`: Cambios relacionados con la compilación
  - `ci`: Cambios relacionados con CI/CD
  - `chore`: Otros cambios
  - `revert`: Revertir commits

- Detección automática de alcance (scope):

  - Inferido automáticamente a partir de las rutas de archivos modificados
  - Categorización inteligente para cambios en múltiples archivos
  - Reglas de alcance personalizables mediante configuración

- Soporte para Breaking Changes:

  - Marca los cambios incompatibles con `!`
  - Descripción detallada del impacto en el cuerpo
  - Ejemplo: `feat!: Restructure authentication system`

- Generación inteligente de descripciones:
  - Análisis automático de cambios de código
  - Extracción de puntos clave de modificación
  - Generación de descripciones claras y concisas

### 😄 Adición automática de emojis

- Añade emojis automáticamente a los mensajes de commit
- Puede activarse/desactivarse mediante configuración:

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- Los emojis coinciden automáticamente con los tipos de commit:
  - ✨ feat: Nuevas funciones
  - 🐛 fix: Corrección de errores
  - 📝 docs: Documentación
  - 💄 style: Estilo
  - ♻️ refactor: Refactorización
  - ⚡️ perf: Rendimiento
  - ✅ test: Pruebas
  - 🔧 chore: Otros cambios

### 📊 Funciones de análisis de código

- Análisis inteligente de diferencias de código
- Simplificación automática de cambios de código complejos
- Conservación de información clave de contexto

### 🔄 Soporte para Merge Commits

Al habilitar la opción enableMergeCommit puedes:

- Combinar cambios de múltiples archivos relacionados en un único mensaje de commit
- Analizar automáticamente las asociaciones entre archivos
- Generar registros de commit más concisos

### 📋 Mensajes de commit solo con asunto

Al deshabilitar la opción enableBody puedes:

- Generar mensajes de commit solo con la línea de asunto (sin contenido en el cuerpo)
- Crear un historial de commits más conciso
- Centrarte en la información esencial

Activar/desactivar mediante configuración:

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 Plantillas de informes semanales

La generación de informes semanales admite plantillas personalizadas:

- Personaliza los prompts mediante la configuración de systemPrompt
- Resume por proyecto/tarea
- Personaliza el formato del informe y el contenido clave

### 🚀 Generación de resúmenes de PR

- **Generación automática de resúmenes de PR**: Genera automáticamente títulos y descripciones de PR basados en el historial de commits de Git.
- **Soporte multiproveedor de IA**: Admite múltiples proveedores de IA para la generación de resúmenes.
- **Personalizable**: Plantillas de resumen personalizables.

### 🧠 Indexación y búsqueda semántica de código

- **Indexación semántica**: Utiliza `tree-sitter` y una base de datos vectorial (Qdrant) para indexar semánticamente el código base.
- **Mejora de contexto**: Proporciona un contexto más rico para generar mensajes de commit y revisiones de código.
- **Soporte multi-servicio de embedding**: Admite múltiples servicios de embedding como Ollama y Qdrant.

### 📞 Modo Function Calling

- **Commits estructurados**: Una función experimental que genera mensajes de commit estructurados mediante las capacidades de llamada a funciones de la IA.
- **Integración de herramientas**: Permite que el modelo de IA devuelva datos estructurados de mensajes de commit mediante herramientas especificadas.

### ⚙️ UI de configuración dinámica

- **Generación dinámica**: La interfaz de configuración del plugin ahora se genera dinámicamente a partir de definiciones de configuración.
- **Configuración flexible**: Ofrece opciones de configuración más flexibles y detalladas.

### 📢 Notificaciones del sistema

- **Retroalimentación instantánea**: Recibe notificaciones a nivel de sistema tras generar con éxito mensajes de commit o informes semanales.
- **Multiplataforma**: Utiliza `node-notifier` para admitir notificaciones nativas en macOS, Windows y Linux.
- **Dependencias**: Esta función depende de bibliotecas nativas del sistema. Asegúrate de que tu sistema cuente con los componentes necesarios para que las notificaciones funcionen correctamente (por ejemplo, `SnoreToast` en Windows, `terminal-notifier` en macOS).

## Configuración

| Configuración                                          | Tipo    | Predeterminado            | Descripción                                         |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | Idioma del mensaje de commit                        |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | Prompt de sistema personalizado                     |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | Proveedor de IA                                     |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | Modelo de IA                                        |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | Clave API de OpenAI                                 |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | URL base de la API de OpenAI                        |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Clave API de Zhipu AI                               |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | Clave API de DashScope                              |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Clave API de Doubao                                 |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | URL base de la API de Ollama                        |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Clave API de Gemini AI                              |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Clave API de Deepseek AI                            |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | Clave API de SiliconFlow                            |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | Clave API de OpenRouter                             |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | Habilitar simplificación de contenido diff          |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | Permitir combinar cambios de varios archivos en un commit |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | Usar emojis en mensajes de commit                   |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | Incluir contenido del cuerpo en mensajes de commit  |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | Prompt de sistema personalizado para informes semanales |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | Prompt de sistema personalizado para resúmenes de PR |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | Habilitar indexación semántica de código            |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | Proveedor de embeddings para indexación de código   |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | Modelo de embeddings para indexación de código      |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | URL de la base de datos vectorial Qdrant            |

### Comandos

| ID del comando                       | Categoría        | Título                                      | Descripción                                                        |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | Seleccionar el modelo de IA para generar mensajes de commit        |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | Generar informe de trabajo semanal impulsado por IA                |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | Generar nombre de rama estandarizado según descripción de requisitos |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | Generar un mensaje de commit que cumpla con la especificación      |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | Revisión de código asistida por IA                                 |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Generar resumen de PR basado en el historial de commits de Git     |

## Instrucciones de configuración

1. Configuración de OpenAI

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Configuración de Ollama

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. Configuración de VSCode

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Configuración de Deepseek AI

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. Configuración de SiliconFlow

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. Configuración de OpenRouter

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 Cómo usar

- Selecciona el archivo a enviar desde el administrador de código fuente
- Haz clic en el icono "Dish AI Commit" en la barra de título del administrador de código fuente
- O ejecuta el comando "Dish AI Commit" en la paleta de comandos
- La IA generará automáticamente un mensaje de envío que cumple con las especificaciones

## 📥 Instalar

1. Busca "Dish AI Commit" en el mercado de extensiones de VS Code
2. Haz clic para instalar
3. Reinicia VS Code
4. Configura los parámetros del servicio de IA según tus necesidades reales

## 📝 Registro de cambios

Consulta [CHANGELOG.md](CHANGELOG.md) para ver el historial detallado de versiones.

## 📋 Requisitos de dependencias

- VS Code 1.80.0+
- [SVN Command Line Tool](http://subversion.apache.org/packages.html)
- SVN SCM (Opcional) - Instala [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) si necesitas introducir mensajes de commit en el cuadro de entrada SCM de VSCode
  - Descarga la última versión de la extensión SVN SCM desde la [página de lanzamientos](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)
- Git SCM (Opcional) - Instala [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git) si necesitas introducir mensajes de commit en el cuadro de entrada SCM de VSCode
- Configuración válida del servicio de IA (clave API de OpenAI o servicio Ollama)

## 💡 Preguntas frecuentes

- Asegúrate de que la herramienta de línea de comandos de SVN esté correctamente instalada y accesible
- Asegúrate de que la extensión SVN SCM esté correctamente instalada y habilitada
- Configura los parámetros correctos del servicio de IA
- Asegúrate de que la red pueda acceder al servicio de IA seleccionado

## 🛠️ Guía de desarrollo

Puedes usar GitHub Codespaces para desarrollo en línea:

[![github-codespace][github-codespace-shield]][github-codespace-link]

También puedes clonar el repositorio y ejecutar el siguiente comando para desarrollo local:

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

Abre la carpeta del proyecto en VSCode. Pulsa F5 para ejecutar el proyecto. Se abrirá una nueva ventana de Extension Development Host y se iniciará la extensión.

## 🤝 Pautas de contribución

Damos la bienvenida a todas las formas de contribución, incluidas entre otras:

- Enviar [Issues][github-issues-link] para informar de errores
- Proponer nuevas funciones
- Enviar Pull Requests para mejorar el código
- Mejorar la documentación

Asegúrate antes de enviar un PR de:

1. Que el código haya sido probado

2. Actualizar los documentos pertinentes

3. Seguir las especificaciones de código del proyecto

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 Gracias a nuestros colaboradores

[![][github-contrib-shield]][github-contrib-link]

## 🙏 Agradecimientos

Este proyecto está inspirado y hace referencia a estos excelentes proyectos de código abierto:

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - Gestión de control de código fuente SVN para VSCode
- [vscode](https://github.com/microsoft/vscode) - Editor Visual Studio Code
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - Git potenciado para VSCode
- [ai-commit](https://github.com/Sitoi/ai-commit) - Generación de mensajes de commit Git asistida por IA
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - Funciones de chat de IA impulsadas por Copilot

## 📄 Licencia

Este proyecto está bajo la licencia [MIT](./LICENSE).

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
