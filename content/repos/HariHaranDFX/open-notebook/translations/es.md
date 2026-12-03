<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/HariHaranDFX/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    ¡Una alternativa de código abierto y enfocada en la privacidad a Notebook LM de Google!
    <br /><strong>¡Únete a nuestro <a href="https://discord.gg/37XJPXfz2w">servidor de Discord</a> para obtener ayuda, compartir ideas de flujos de trabajo y sugerir funciones!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>Visita nuestro sitio web »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Primeros pasos</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 Guía del usuario</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Características</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Implementar</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="Open Notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/HariHaranDFX/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/HariHaranDFX/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/HariHaranDFX/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/HariHaranDFX/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/HariHaranDFX/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/HariHaranDFX/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/HariHaranDFX/open-notebook">Русский</a> | 
  <a href="https://zdoc.app/zh/HariHaranDFX/open-notebook">中文</a>
</div>

## Una alternativa privada, multimodelo, 100% local y con todas las funciones a Notebook LM

![New Notebook](docs/assets/asset_list.png)

En un mundo dominado por la Inteligencia Artificial, tener la capacidad de pensar 🧠 y adquirir nuevos conocimientos 💡 es una habilidad que no debe ser un privilegio para unos pocos ni estar restringida a un solo proveedor.

**open-notebook te permite:**
- 🔒 **Controla tus datos** - Mantén tu investigación privada y segura
- 🤖 **Elige tus modelos de IA** - Compatibilidad con más de 18 proveedores, incluidos OpenAI, Anthropic, Ollama, LM Studio y más
- 📚 **Organiza contenido multimodal** - archivos PDF, videos, audio, páginas web y más
- 🎙️ **Genera podcasts profesionales** - Generación avanzada de podcasts con múltiples locutores
- 🔍 **Busca de forma inteligente** - Búsqueda de texto completo y vectorial en todo tu contenido
- 💬 **Chatea con contexto** - Conversaciones con IA impulsadas por tu investigación
- 🌐 **Interfaz multilingüe** - Soporte para inglés, portugués, chino (simplificado y tradicional), japonés, ruso y bengalí

Obtén más información sobre nuestro proyecto en [https://www.open-notebook.ai](https://www.open-notebook.ai)

---

## 🆚 Open Notebook frente a Google Notebook LM

| Característica | Open Notebook | Google Notebook LM | Ventaja |
|---------|---------------|--------------------|-----------|
| **Privacidad y control** | Autohospedado, tus datos | Solo nube de Google | Soberanía total de los datos |
| **Elección de proveedor de IA** | Más de 18 proveedores (OpenAI, Anthropic, Ollama, LM Studio, etc.) | Solo modelos de Google | Flexibilidad y optimización de costos |
| **Locutores de podcast** | De 1 a 4 locutores con perfiles personalizados | Solo 2 locutores | Flexibilidad extrema |
| **Transformaciones de contenido** | Personalizadas e integradas | Opciones limitadas | Poder de procesamiento ilimitado |
| **Acceso API** | API REST completa | Sin API | Automatización completa |
| **Implementación** | Docker, nube o local | Solo alojamiento de Google | Implementación en cualquier lugar |
| **Citas** | Referencias básicas (mejorarán) | Exhaustivas con fuentes | Integridad en la investigación |
| **Personalización** | Código abierto, totalmente personalizable | Sistema cerrado | Extensibilidad ilimitada |
| **Costo** | Paga solo por el uso de la IA | Nivel gratuito + Suscripción mensual | Transparente y controlable |

**¿Por qué elegir open-notebook?**
- 🔒 **Privacidad primero**: Tu investigación confidencial se mantiene completamente privada
- 💰 **Control de costos**: Elige proveedores de IA más económicos o ejecútalo localmente con Ollama
- 🎙️ **Mejores podcasts**: Control total del guion y flexibilidad de múltiples locutores frente al formato limitado de análisis profundo de 2 locutores
- 🔧 **Personalización ilimitada**: Modifica, extiende e integra según sea necesario
- 🌐 **Sin dependencia de proveedores**: Cambia de proveedor, implementa en cualquier lugar y sé dueño de tus datos

### Construido con

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 Inicio rápido (2 minutos)

### Prerrequisitos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado
- ¡Eso es todo! (Las claves de API se configuran más tarde en la interfaz de usuario)

### Paso 1: Obtener docker-compose.yml

**Opción A:** Descargar directamente
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/HariHaranDFX/open-notebook/main/docker-compose.yml
```

**Opción B:** Crear el archivo manualmente
Copia esto en un nuevo archivo llamado `docker-compose.yml`:

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    # Credentials default to root:root for a zero-config local setup. Before
    # exposing this instance to a network, set SURREAL_USER / SURREAL_PASSWORD
    # in a .env file (see .env.example) — they are applied here and to the
    # open_notebook service below, so the two always stay in sync.
    # List (exec) form so each interpolated value stays a single argument —
    # a password containing spaces would otherwise be split into several.
    command: ["start", "--log", "info", "--user", "${SURREAL_USER:-root}", "--pass", "${SURREAL_PASSWORD:-root}", "rocksdb:/mydata/mydatabase.db"]
    user: root  # Required for bind mounts on Linux
    ports:
      # Bound to localhost only: the open_notebook service reaches this over
      # the internal compose network regardless, so the host port is purely
      # for local debugging (e.g. Surrealist, `surreal sql`). Exposing this
      # on 0.0.0.0 would let anyone who can reach the host connect with the
      # default root:root credentials.
      - "127.0.0.1:8000:8000"
    volumes:
      - ./surreal_data:/mydata
    environment:
      - SURREAL_EXPERIMENTAL_GRAPHQL=true
    restart: always
    pull_policy: always

  open_notebook:
    image: haribabudfx/open-notebook-commercial:latest
    ports:
      - "8502:8502"  # Web UI
      - "5055:5055"  # REST API
    environment:
      # REQUIRED: Change this to your own secret string
      # This encrypts your API keys in the database
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string

      # Database connection. SURREAL_USER / SURREAL_PASSWORD default to root:root
      # for local use; override them in a .env file before exposing the instance
      # (the same values configure the surrealdb service above).
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=${SURREAL_USER:-root}
      - SURREAL_PASSWORD=${SURREAL_PASSWORD:-root}
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
    pull_policy: always
```

### Paso 2: Configurar tu clave de cifrado
Edita `docker-compose.yml` y cambia esta línea:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
por cualquier valor secreto (p. ej., `my-super-secret-key-123`)

### Paso 3: Iniciar los servicios
```bash
docker compose up -d
```

Espera de 15 a 20 segundos y luego abre: **http://localhost:8502**

### Paso 4: Configurar el proveedor de IA
1. Ve a **Modelos** (Models) y elige tu proveedor (OpenAI, Anthropic, Google, etc.)
2. Haz clic en **+ Añadir configuración** (+ Add Configuration)
3. Pega tu clave de API y otra información según sea necesario y haz clic en **Añadir configuración** (Add Configuration)
4. Haz clic en **Probar** (Test) para probar la conexión
5. Haz clic en **Sincronizar modelos** (Sync Models) y marca los modelos que deseas incluir
6. En **Asignaciones de modelos predeterminados** (Default Model Assignments), haz clic en **Autoasignar valores predeterminados** (Auto-Assign Defaults) o especifica manualmente qué modelos usar para cada tarea 

¡Listo! Ya puedes crear tu primer cuaderno.

> **¿Necesitas una clave de API?** Consigue una en:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (nivel gratuito)

> **¿Quieres IA local gratuita?** Consulta [examples/docker-compose-ollama.yml](examples/) para la configuración de Ollama

---

### 📚 Más opciones de instalación

- **[Con Ollama (IA local gratuita)](examples/docker-compose-ollama.yml)** - Ejecuta modelos localmente sin costos de API
- **[Desde el código fuente (Desarrolladores)](docs/1-INSTALLATION/from-source.md)** - Para desarrollo y contribuciones
- **[Guía de instalación completa](docs/1-INSTALLATION/index.md)** - Todos los escenarios de implementación

---

### 📖 ¿Necesitas ayuda?

- **🤖 Asistente de instalación de IA**: [CustomGPT para ayudarte a instalar](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 Solución de problemas**: [Guía rápida de solución de problemas de 5 minutos](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 Soporte de la comunidad**: [Servidor de Discord](https://discord.gg/37XJPXfz2w)
- **🐛 Reportar problemas**: [Incidencias en GitHub](https://github.com/HariHaranDFX/open-notebook/issues)

---

## Historial de estrellas (Star History)

[![Star History Chart](https://api.star-history.com/svg?repos=HariHaranDFX/open-notebook&type=date&legend=top-left)](https://www.star-history.com/#HariHaranDFX/open-notebook&type=date&legend=top-left)


## Matriz de compatibilidad de proveedores

¡Gracias a la biblioteca [Esperanto](https://github.com/lfnovo/esperanto), ofrecemos compatibilidad inmediata con estos proveedores!

| Proveedor     | Soporte de LLM | Soporte de embeddings | Conversión de voz a texto | Conversión de texto a voz |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ❌             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |

*Compatible con LM Studio y cualquier extremo compatible con OpenAI. Se prefiere el proveedor nativo **oMLX** para [oMLX](https://omlx.ai/) (Apple Silicon); consulta [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md).

## ✨ Características principales

### Capacidades esenciales
- **🔒 Privacidad primero**: Tus datos permanecen bajo tu control, sin dependencias de la nube
- **🎯 Organización de múltiples cuadernos**: Gestiona varios proyectos de investigación sin problemas
- **📚 Soporte de contenido universal**: PDFs, videos, audio, páginas web, documentos de Office y más
- **🤖 Soporte de IA multimodelo**: Más de 18 proveedores, incluidos OpenAI, Anthropic, Ollama, Google, LM Studio y más
- **🎙️ Generación de podcasts profesionales**: Podcasts avanzados con múltiples locutores y perfiles de episodios
- **🔍 Búsqueda inteligente**: Búsqueda de texto completo y vectorial en todo tu contenido
- **💬 Chat con conciencia de contexto**: Conversaciones de IA impulsadas por tus materiales de investigación
- **📝 Notas asistidas por IA**: Genera perspectivas o escribe notas manualmente

### Funciones avanzadas
- **⚡ Soporte para modelos de razonamiento**: Soporte completo para modelos de razonamiento (thinking models) como DeepSeek-R1 y Qwen3
- **🔧 Transformaciones de contenido**: Potentes acciones personalizables para resumir y extraer perspectivas
- **🌐 API REST completa**: Acceso programático completo para integraciones personalizadas [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 Protección por contraseña opcional**: Asegura implementaciones públicas con autenticación
- **📊 Control de contexto detallado**: Elige exactamente qué compartir con los modelos de IA
- **📎 Citas**: Obtén respuestas con las citas de origen adecuadas


## Función de podcast

[![Mira nuestra muestra de podcast](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 Documentación

### Primeros pasos
- **[📖 Introducción](docs/0-START-HERE/index.md)** - Descubre lo que ofrece open-notebook
- **[⚡ Inicio rápido con OpenAI](docs/0-START-HERE/quick-start-openai.md)** - Comienza a funcionar en 5 minutos
- **[🔧 Instalación](docs/1-INSTALLATION/index.md)** - Guía de configuración completa
- **[🎯 Ejecutarlo de forma totalmente local](docs/0-START-HERE/quick-start-local.md)** - Ollama/LM Studio, completamente privado

### Guía del usuario
- **[📱 Descripción general de la interfaz](docs/3-USER-GUIDE/interface-overview.md)** - Comprende la distribución
- **[📚 Cuadernos, fuentes y notas](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - Organiza tu investigación
- **[📄 Adición de fuentes](docs/3-USER-GUIDE/adding-sources.md)** - Gestión de tipos de contenido
- **[📝 Trabajo con notas](docs/3-USER-GUIDE/working-with-notes.md)** - Creación y gestión de notas
- **[💬 Conversación eficaz](docs/3-USER-GUIDE/chat-effectively.md)** - Conversaciones con IA
- **[🔍 Búsqueda](docs/3-USER-GUIDE/search.md)** - Cómo encontrar información

### Temas avanzados
- **[🎙️ Generación de podcasts](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - Crea podcasts profesionales
- **[🔧 Transformaciones de contenido](docs/3-USER-GUIDE/transformations.md)** - Personaliza el procesamiento de contenido
- **[🤖 Modelos de IA](docs/4-AI-PROVIDERS/index.md)** - Configuración de modelos de IA
- **[🔌 Integración con MCP](docs/5-CONFIGURATION/mcp-integration.md)** - Conéctate con Claude Desktop, VS Code y otros clientes MCP
- **[🔧 Referencia de la API REST](docs/7-DEVELOPMENT/api-reference.md)** - Documentación completa de la API
- **[🔐 Seguridad](docs/5-CONFIGURATION/security.md)** - Protección con contraseña y privacidad
- **[🚀 Implementación](docs/1-INSTALLATION/index.md)** - Guías de implementación completas para todos los escenarios
- **[🧭 Visión y principios](VISION.md)** - Qué es open-notebook y hacia dónde se dirige
- **[🛠️ Documentación para desarrolladores](docs/7-DEVELOPMENT/index.md)** - Arquitectura, configuración, contribución y registros de decisiones

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🗺️ Hoja de ruta

### Próximas características
- **Actualizaciones de la interfaz en tiempo real**: Actualizaciones de la interfaz de usuario en tiempo real para una experiencia más fluida
- **Procesamiento asíncrono**: Interfaz más rápida mediante el procesamiento asíncrono de contenido
- **Fuentes entre cuadernos**: Reutiliza materiales de investigación en distintos proyectos
- **Integración de marcadores**: Conéctate con tus aplicaciones de marcadores favoritas

### Recientemente completado ✅
- **Interfaz de Next.js**: Interfaz moderna basada en React con mejor rendimiento
- **API REST completa**: Acceso programático completo a todas las funcionalidades
- **Soporte multimodelo**: Más de 18 proveedores de IA, incluidos OpenAI, Anthropic, Ollama, LM Studio
- **Generador de podcasts avanzado**: Podcasts profesionales con múltiples locutores y perfiles de episodios
- **Transformaciones de contenido**: Potentes acciones personalizables para el procesamiento de contenido
- **Citas mejoradas**: Diseño mejorado y control más preciso de las citas de origen
- **Múltiples sesiones de chat**: Gestiona diferentes conversaciones dentro de los cuadernos

Consulta las [incidencias abiertas](https://github.com/HariHaranDFX/open-notebook/issues) para ver una lista completa de las funciones propuestas y los problemas conocidos.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📖 ¿Necesitas ayuda?
- **🤖 Asistente de instalación de IA**: Tenemos un [CustomGPT creado para ayudarte a instalar open-notebook](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) — ¡te guiará en cada paso!
- **¿Eres nuevo en open-notebook?** Comienza con nuestra [Guía de inicio](docs/0-START-HERE/index.md)
- **¿Necesitas ayuda con la instalación?** Consulta nuestra [Guía de instalación](docs/1-INSTALLATION/index.md)
- **¿Quieres verlo en acción?** Prueba nuestro [Tutorial de inicio rápido](docs/0-START-HERE/index.md)

## 🤝 Comunidad y contribución

### Únete a la comunidad
- 💬 **[Servidor de Discord](https://discord.gg/37XJPXfz2w)** - Obtén ayuda, comparte ideas y conéctate con otros usuarios
- 🐛 **[Incidencias en GitHub](https://github.com/HariHaranDFX/open-notebook/issues)** - Reporta errores y solicita funciones
- ⭐ **Dale una estrella a este repositorio** - Muestra tu apoyo y ayuda a otros a descubrir open-notebook

### Contribución
¡Damos la bienvenida a las contribuciones! Buscamos especialmente ayuda con:
- **Desarrollo Frontend**: Ayuda a mejorar nuestra moderna interfaz de usuario en Next.js/React
- **Pruebas y corrección de errores**: Haz que open-notebook sea más robusto
- **Desarrollo de funciones**: Construyamos juntos la mejor herramienta de investigación
- **Documentación**: Mejora las guías y los tutoriales

**Pila tecnológica actual**: Python, FastAPI, Next.js, React, SurrealDB
**Hoja de ruta futura**: Actualizaciones en tiempo real, procesamiento asíncrono mejorado

Consulta nuestra [Guía de contribución](CONTRIBUTING.md) para obtener información detallada sobre cómo empezar, incluidas nuestras directrices para [contribuciones asistidas por IA](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs). Para entender qué estamos construyendo (y a qué diremos que no), lee [VISION.md](VISION.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>


## 📄 Licencia

Open Notebook cuenta con la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para obtener más detalles.


**Soporte de la comunidad**:
- 💬 [Servidor de Discord](https://discord.gg/37XJPXfz2w) - Obtén ayuda, comparte ideas y conéctate con los usuarios
- 🐛 [Incidencias en GitHub](https://github.com/HariHaranDFX/open-notebook/issues) - Reporta errores y solicita funciones
- 🌐 [Sitio web](https://www.open-notebook.ai) - Obtén más información sobre el proyecto

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/HariHaranDFX/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/HariHaranDFX/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HariHaranDFX/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/HariHaranDFX/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/HariHaranDFX/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/HariHaranDFX/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/HariHaranDFX/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/HariHaranDFX/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/HariHaranDFX/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/HariHaranDFX/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[product-screenshot]: images/screenshot.png
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
