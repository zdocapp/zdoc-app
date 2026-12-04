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
  <a href="https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    ¡Una alternativa de código abierto y centrada en la privacidad a Notebook LM de Google!
    <br /><strong>¡Únete a nuestro <a href="https://discord.gg/37XJPXfz2w">servidor de Discord</a> para obtener ayuda, compartir ideas de flujos de trabajo y sugerir funciones!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>Visita nuestro sitio web »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Primeros pasos</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 Guía del usuario</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Funciones</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Desplegar</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="myhearwillgoon/Open-notebook-Knowledge-Base | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/myhearwillgoon/Open-notebook-Knowledge-Base">Deutsch</a> | 
  <a href="https://zdoc.app/es/myhearwillgoon/Open-notebook-Knowledge-Base">Español</a> | 
  <a href="https://zdoc.app/fr/myhearwillgoon/Open-notebook-Knowledge-Base">français</a> | 
  <a href="https://zdoc.app/ja/myhearwillgoon/Open-notebook-Knowledge-Base">日本語</a> | 
  <a href="https://zdoc.app/ko/myhearwillgoon/Open-notebook-Knowledge-Base">한국어</a> | 
  <a href="https://zdoc.app/pt/myhearwillgoon/Open-notebook-Knowledge-Base">Português</a> | 
  <a href="https://zdoc.app/ru/myhearwillgoon/Open-notebook-Knowledge-Base">Русский</a> | 
  <a href="https://zdoc.app/zh/myhearwillgoon/Open-notebook-Knowledge-Base">中文</a>
</div>

## Una alternativa privada, multimodelo, 100 % local y con todas las funciones a Notebook LM

![New Notebook](docs/assets/asset_list.png)

En un mundo dominado por la Inteligencia Artificial, tener la capacidad de pensar 🧠 y adquirir nuevos conocimientos 💡 es una habilidad que no debería ser un privilegio de unos pocos ni estar restringida a un único proveedor.

**Open Notebook te permite:**
- 🔒 **Controlar tus datos** - Mantén tu investigación privada y segura
- 🤖 **Elegir tus modelos de IA** - Soporte para más de 16 proveedores, incluidos OpenAI, Anthropic, Ollama, LM Studio y más
- 📚 **Organizar contenido multimodal** - PDFs, videos, audio, páginas web y más
- 🎙️ **Generar pódcasts profesionales** - Generación avanzada de pódcasts con múltiples locutores
- 🔍 **Buscar de forma inteligente** - Búsqueda de texto completo y vectorial en todo tu contenido
- 💬 **Chatear con contexto** - Conversaciones con IA basadas en tu investigación
- 🌐 **Interfaz multilingüe** - Soporte para inglés, portugués, chino (simplificado y tradicional), japonés y ruso

Obtén más información sobre nuestro proyecto en [https://www.open-notebook.ai](https://www.open-notebook.ai)

---

## 🆚 Open Notebook vs Google Notebook LM

| Función | Open Notebook | Google Notebook LM | Ventaja |
|---------|---------------|--------------------|---------|
| **Privacidad y control** | Autoalojado, tus datos | Solo nube de Google | Soberanía total de los datos |
| **Elección de proveedor de IA** | Más de 16 proveedores (OpenAI, Anthropic, Ollama, LM Studio, etc.) | Solo modelos de Google | Flexibilidad y optimización de costos |
| **Locutores de pódcast** | 1-4 locutores con perfiles personalizados | Solo 2 locutores | Flexibilidad extrema |
| **Transformaciones de contenido** | Personalizadas e integradas | Opciones limitadas | Capacidad de procesamiento ilimitada |
| **Acceso a la API** | API REST completa | Sin API | Automatización completa |
| **Despliegue** | Docker, nube o local | Solo alojado en Google | Despliega en cualquier lugar |
| **Citas** | Referencias básicas (mejorará) | Completas con fuentes | Integridad de la investigación |
| **Personalización** | Código abierto, totalmente personalizable | Sistema cerrado | Extensibilidad ilimitada |
| **Costo** | Paga solo por el uso de IA | Nivel gratuito + suscripción mensual | Transparente y controlable |

**¿Por qué elegir Open Notebook?**
- 🔒 **Privacidad primero**: Tu investigación sensible permanece completamente privada
- 💰 **Control de costos**: Elige proveedores de IA más económicos o ejecútalo localmente con Ollama
- 🎙️ **Mejores pódcasts**: Control total del guion y flexibilidad multilocutor frente al formato limitado de 2 locutores
- 🔧 **Personalización ilimitada**: Modifica, amplía e integra según sea necesario
- 🌐 **Sin dependencia de proveedores**: Cambia de proveedor, despliega en cualquier lugar y mantén la propiedad de tus datos

### Desarrollado con

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 Inicio rápido (2 minutos)

### Requisitos previos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado
- ¡Eso es todo! (Las claves API se configuran después en la interfaz)

### Paso 1: Obtener docker-compose.yml

**Opción A:** Descargar directamente
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/myhearwillgoon/Open-notebook-Knowledge-Base/main/docker-compose.yml
```

**Opción B:** Crear el archivo manualmente
Copia esto en un nuevo archivo llamado `docker-compose.yml`:

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    command: start --log info --user root --pass root rocksdb:/mydata/mydatabase.db
    user: root
    ports:
      - "8000:8000"
    volumes:
      - ./surreal_data:/mydata
    restart: always

  open_notebook:
    image: lfnovo/open_notebook:v1-latest
    ports:
      - "8502:8502"
      - "5055:5055"
    environment:
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=root
      - SURREAL_PASSWORD=root
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
```

### Paso 2: Configura tu clave de cifrado
Edita `docker-compose.yml` y cambia esta línea:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
por cualquier valor secreto (por ejemplo, `my-super-secret-key-123`)

### Paso 3: Iniciar los servicios
```bash
docker compose up -d
```

Espera 15-20 segundos y luego abre: **http://localhost:8502**

> **URLs de conexión:**
> - **Interfaz web**: http://localhost:8502 (interfaz principal de la aplicación)
> - **API REST**: http://localhost:5055 (acceso programático y documentación de la API)

### Paso 4: Configurar el proveedor de IA
1. Ve a **Settings** → **API Keys**
2. Haz clic en **Add Credential**
3. Elige tu proveedor (OpenAI, Anthropic, Google, etc.)
4. Pega tu clave API y haz clic en **Save**
5. Haz clic en **Test Connection** → **Discover Models** → **Register Models**

¡Listo! Ya puedes crear tu primer cuaderno.

> **¿Necesitas una clave API?** Consigue una en:
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (nivel gratuito)

> **¿Quieres IA local gratuita?** Consulta [examples/docker-compose-ollama.yml](examples/) para configurar Ollama

---

### 📚 Más opciones de instalación

- **[Ejecutar en otro ordenador](docs/1-INSTALLATION/run-from-zero.md)** - Script de inicio desde cero para máquinas nuevas
- **[Con Ollama (IA local gratuita)](examples/docker-compose-ollama.yml)** - Ejecuta modelos localmente sin costos de API
- **[Desde el código fuente (Desarrolladores)](docs/1-INSTALLATION/from-source.md)** - Para desarrollo y contribuciones
- **[Guía de instalación completa](docs/1-INSTALLATION/index.md)** - Todos los escenarios de despliegue

---

### 📖 ¿Necesitas ayuda?

- **🤖 Asistente de instalación con IA**: [CustomGPT para ayudarte a instalar](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 Solución de problemas**: [Guía rápida de solución de problemas en 5 minutos](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 Soporte de la comunidad**: [Servidor de Discord](https://discord.gg/37XJPXfz2w)
- **🐛 Reportar problemas**: [GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)](https://www.star-history.com/#myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)


## Matriz de soporte de proveedores

Gracias a la biblioteca [Esperanto](https://github.com/lfnovo/esperanto), ¡soportamos estos proveedores de forma nativa!

| Proveedor    | Soporte LLM | Soporte Embeddings | Voz a texto | Texto a voz |
|--------------|-------------|--------------------|-------------|-------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ❌             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ❌             | ❌             |
| Mistral      | ✅          | ✅               | ❌             | ❌             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ❌             |
| OpenRouter   | ✅          | ❌               | ❌             | ❌             |
| Compatible con OpenAI* | ✅          | ❌               | ❌             | ❌             |

*Soporta LM Studio y cualquier endpoint compatible con OpenAI

## ✨ Funciones principales

### Capacidades centrales
- **🔒 Privacidad primero**: Tus datos permanecen bajo tu control, sin dependencias de la nube
- **🎯 Organización multicuaderno**: Gestiona múltiples proyectos de investigación sin esfuerzo
- **📚 Soporte universal de contenido**: PDFs, videos, audio, páginas web, documentos de Office y más
- **🤖 Soporte de IA multimodelo**: Más de 16 proveedores, incluidos OpenAI, Anthropic, Ollama, Google, LM Studio y más
- **🎙️ Generación profesional de pódcasts**: Pódcasts avanzados con múltiples locutores y Episode Profiles
- **🔍 Búsqueda inteligente**: Búsqueda de texto completo y vectorial en todo tu contenido
- **💬 Chat consciente del contexto**: Conversaciones con IA basadas en tus materiales de investigación
- **📝 Notas asistidas por IA**: Genera ideas o escribe notas manualmente

### Funciones avanzadas
- **⚡ Soporte para modelos de razonamiento**: Soporte completo para modelos de pensamiento como DeepSeek-R1 y Qwen3
- **🔧 Transformaciones de contenido**: Potentes acciones personalizables para resumir y extraer ideas
- **🌐 API REST completa**: Acceso programático total para integraciones personalizadas [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 Protección opcional con contraseña**: Asegura despliegues públicos con autenticación
- **📊 Control granular del contexto**: Elige exactamente qué compartir con los modelos de IA
- **📎 Citas**: Obtén respuestas con citas de fuentes adecuadas


## Función de Pódcast

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 Documentación

### Primeros pasos
- **[📖 Introducción](docs/0-START-HERE/index.md)** - Conoce lo que ofrece Open Notebook
- **[⚡ Inicio rápido](docs/0-START-HERE/quick-start.md)** - Ponte en marcha en 5 minutos
- **[🔧 Instalación](docs/1-INSTALLATION/index.md)** - Guía completa de configuración
- **[🎯 Tu primer cuaderno](docs/0-START-HERE/first-notebook.md)** - Tutorial paso a paso

### Guía del usuario
- **[📱 Visión general de la interfaz](docs/3-USER-GUIDE/interface-overview.md)** - Comprende el diseño
- **[📚 Cuadernos](docs/3-USER-GUIDE/notebooks.md)** - Organiza tu investigación
- **[📄 Fuentes](docs/3-USER-GUIDE/sources.md)** - Gestiona los tipos de contenido
- **[📝 Notas](docs/3-USER-GUIDE/notes.md)** - Crea y gestiona notas
- **[💬 Chat](docs/3-USER-GUIDE/chat.md)** - Conversaciones con IA
- **[🔍 Búsqueda](docs/3-USER-GUIDE/search.md)** - Encuentra información

### Temas avanzados
- **[🎙️ Generación de pódcasts](docs/2-CORE-CONCEPTS/podcasts.md)** - Crea pódcasts profesionales
- **[🔧 Transformaciones de contenido](docs/2-CORE-CONCEPTS/transformations.md)** - Personaliza el procesamiento de contenido
- **[🤖 Modelos de IA](docs/4-AI-PROVIDERS/index.md)** - Configuración de modelos de IA
- **[🔌 Integración MCP](docs/5-CONFIGURATION/mcp-integration.md)** - Conecta con Claude Desktop, VS Code y otros clientes MCP
- **[🔧 Referencia de API REST](docs/7-DEVELOPMENT/api-reference.md)** - Documentación completa de la API
- **[🔐 Seguridad](docs/5-CONFIGURATION/security.md)** - Protección con contraseña y privacidad
- **[🚀 Despliegue](docs/1-INSTALLATION/index.md)** - Guías completas de despliegue para todos los escenarios

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>

## 🗺️ Hoja de ruta

### Próximas funciones
- **Actualizaciones en vivo del front-end**: Actualizaciones de la interfaz en tiempo real para una experiencia más fluida
- **Procesamiento asíncrono**: Interfaz más rápida mediante procesamiento asíncrono de contenido
- **Fuentes entre cuadernos**: Reutiliza materiales de investigación entre proyectos
- **Integración de marcadores**: Conecta con tus aplicaciones de marcadores favoritas

### Completado recientemente ✅
- **Frontend en Next.js**: Interfaz moderna basada en React con rendimiento mejorado
- **API REST completa**: Acceso programático completo a todas las funcionalidades
- **Soporte multimodelo**: Más de 16 proveedores de IA, incluidos OpenAI, Anthropic, Ollama, LM Studio
- **Generador avanzado de pódcasts**: Pódcasts profesionales con múltiples locutores y Episode Profiles
- **Transformaciones de contenido**: Potentes acciones personalizables para el procesamiento de contenido
- **Citas mejoradas**: Diseño mejorado y control más fino para citas de fuentes
- **Múltiples sesiones de chat**: Gestiona diferentes conversaciones dentro de los cuadernos

Consulta los [issues abiertos](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues) para ver la lista completa de funciones propuestas y problemas conocidos.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>


## 📖 ¿Necesitas ayuda?
- **🤖 Asistente de instalación con IA**: Tenemos un [CustomGPT creado para ayudarte a instalar Open Notebook](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) - ¡te guiará en cada paso!
- **¿Nuevo en Open Notebook?** Empieza con nuestra [Guía de primeros pasos](docs/0-START-HERE/index.md)
- **¿Necesitas ayuda con la instalación?** Consulta nuestra [Guía de instalación](docs/1-INSTALLATION/index.md)
- **¿Quieres verlo en acción?** Prueba nuestro [Tutorial de inicio rápido](docs/0-START-HERE/quick-start.md)

## 🤝 Comunidad y contribuciones

### Únete a la comunidad
- 💬 **[Servidor de Discord](https://discord.gg/37XJPXfz2w)** - Obtén ayuda, comparte ideas y conéctate con otros usuarios
- 🐛 **[GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)** - Reporta errores y solicita funciones
- ⭐ **Dale una estrella a este repositorio** - Muestra tu apoyo y ayuda a otros a descubrir Open Notebook

### Contribuir
¡Damos la bienvenida a las contribuciones! Buscamos especialmente ayuda con:
- **Desarrollo Frontend**: Ayuda a mejorar nuestra moderna interfaz en Next.js/React
- **Pruebas y corrección de errores**: Haz que Open Notebook sea más robusto
- **Desarrollo de funciones**: Construyamos juntos la herramienta de investigación más genial
- **Documentación**: Mejora guías y tutoriales

**Stack tecnológico actual**: Python, FastAPI, Next.js, React, SurrealDB
**Hoja de ruta futura**: Actualizaciones en tiempo real, procesamiento asíncrono mejorado

Consulta nuestra [Guía de contribución](CONTRIBUTING.md) para obtener información detallada sobre cómo empezar.

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>


## 📄 Licencia

Open Notebook tiene licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.


**Soporte de la comunidad**:
- 💬 [Servidor de Discord](https://discord.gg/37XJPXfz2w) - Obtén ayuda, comparte ideas y conéctate con usuarios
- 🐛 [GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues) - Reporta errores y solicita funciones
- 🌐 [Sitio web](https://www.open-notebook.ai) - Obtén más información sobre el proyecto

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[contributors-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[forks-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/network/members
[stars-shield]: https://img.shields.io/github/stars/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[stars-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/stargazers
[issues-shield]: https://img.shields.io/github/issues/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[issues-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues
[license-shield]: https://img.shields.io/github/license/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[license-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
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
