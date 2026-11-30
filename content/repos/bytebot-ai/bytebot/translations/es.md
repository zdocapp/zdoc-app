<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot: Agente de escritorio de IA de código abierto

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**Una IA que tiene su propia computadora para completar tareas por ti**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 Sitio web](https://bytebot.ai) • [📚 Documentación](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## ¿Qué es un agente de escritorio?

Un agente de escritorio es una IA que tiene su propia computadora. A diferencia de los agentes que solo funcionan en el navegador o las herramientas RPA tradicionales, Bytebot incluye un escritorio virtual completo donde puede:

- Usar cualquier aplicación (navegadores, clientes de correo, herramientas de oficina, IDEs)
- Descargar y organizar archivos con su propio sistema de archivos
- Iniciar sesión en sitios web y aplicaciones usando gestores de contraseñas
- Leer y procesar documentos, PDFs y hojas de cálculo
- Completar flujos de trabajo complejos de varios pasos entre distintos programas

Piensa en él como un empleado virtual con su propia computadora que puede ver la pantalla, mover el ratón, escribir en el teclado y completar tareas igual que lo haría un humano.

## ¿Por qué darle a la IA su propia computadora?

Cuando la IA tiene acceso a un entorno de escritorio completo, desbloquea capacidades que no son posibles con agentes solo de navegador o integraciones mediante API:

### Autonomía total en tareas

Dale a Bytebot una tarea como "Descarga todas las facturas de nuestros portales de proveedores y organízalas en una carpeta" y hará lo siguiente:

- Abrir el navegador
- Navegar a cada portal
- Gestionar la autenticación (incluyendo 2FA mediante gestores de contraseñas)
- Descargar los archivos a su sistema de archivos local
- Organizarlos en una carpeta

### Procesar documentos

Sube archivos directamente al escritorio de Bytebot y podrá:

- Leer PDFs completos en su contexto
- Extraer datos de documentos complejos
- Cruzar información entre múltiples archivos
- Crear nuevos documentos basados en el análisis
- Manejar formatos a los que las APIs no pueden acceder

### Usar aplicaciones reales

Bytebot no está limitado a interfaces web. Puede:

- Usar aplicaciones de escritorio como editores de texto, VS Code o clientes de correo
- Ejecutar scripts y herramientas de línea de comandos
- Instalar nuevo software según sea necesario
- Configurar aplicaciones para flujos de trabajo específicos

## Inicio rápido

### Despliegue en 2 minutos

**Opción 1: Railway (Más fácil)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

Solo haz clic y añade la clave API de tu proveedor de IA.

**Opción 2: Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[Guía completa de despliegue →](https://docs.bytebot.ai/quickstart)

## Cómo funciona

Bytebot consta de cuatro componentes integrados:

1. **Escritorio virtual**: Un entorno completo de Ubuntu Linux con aplicaciones preinstaladas
2. **Agente de IA**: Comprende tus tareas y controla el escritorio para completarlas
3. **Interfaz de tareas**: Interfaz web donde creas tareas y observas trabajar a Bytebot
4. **APIs**: Endpoints REST para la creación programática de tareas y el control del escritorio

### Características principales

- **Tareas en lenguaje natural**: Solo describe lo que necesitas hacer
- **Carga de archivos**: Arrastra archivos a las tareas para que Bytebot los procese
- **Vista en vivo del escritorio**: Observa a Bytebot trabajar en tiempo real
- **Modo de control manual (Takeover)**: Toma el control cuando necesites ayudar o configurar algo
- **Soporte para gestores de contraseñas**: Instala 1Password, Bitwarden, etc. para autenticación automática
- **Entorno persistente**: Instala programas y permanecerán disponibles para futuras tareas

## Tareas de ejemplo

### Ejemplos básicos

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### Procesamiento de documentos

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### Flujos de trabajo multiaplicación

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## Control programático

### Crear tareas mediante API

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### Control directo del escritorio

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[Documentación completa de la API →](https://docs.bytebot.ai/api-reference/introduction)

## Configuración de tu agente de escritorio

### 1. Despliega Bytebot

Usa uno de los métodos de despliegue anteriores para poner en marcha Bytebot.

### 2. Configura el escritorio

Usa la pestaña Desktop en la interfaz para:

- Instalar programas adicionales que necesites
- Configurar gestores de contraseñas para autenticación
- Configurar aplicaciones según tus preferencias
- Iniciar sesión en los sitios web a los que quieras que acceda Bytebot

### 3. Comienza a asignar tareas

Crea tareas en lenguaje natural y observa cómo Bytebot las completa usando el escritorio configurado.

## Casos de uso

### Automatización de procesos de negocio

- Procesamiento de facturas y extracción de datos
- Sincronización de datos entre múltiples sistemas
- Generación de informes desde múltiples fuentes
- Verificación de cumplimiento normativo entre plataformas

### Desarrollo y pruebas

- Pruebas automatizadas de interfaz de usuario
- Comprobaciones de compatibilidad entre navegadores
- Generación de documentación con capturas de pantalla
- Verificación de despliegues de código

### Investigación y análisis

- Análisis competitivo en sitios web
- Recopilación de datos de múltiples fuentes
- Análisis y resumen de documentos
- Compilación de estudios de mercado

## Arquitectura

Bytebot está construido con:

- **Escritorio**: Ubuntu 22.04 con XFCE, Firefox, VS Code y otras herramientas
- **Agente**: Servicio NestJS que coordina la IA y las acciones del escritorio
- **Interfaz**: Aplicación Next.js para la gestión de tareas
- **Soporte de IA**: Funciona con Anthropic Claude, OpenAI GPT y Google Gemini
- **Despliegue**: Contenedores Docker para un autoalojamiento sencillo

## ¿Por qué autoalojar?

- **Privacidad de datos**: Todo se ejecuta en tu propia infraestructura
- **Control total**: Personaliza el entorno de escritorio según tus necesidades
- **Sin límites**: Usa tus propias claves API de IA sin restricciones de plataforma
- **Flexibilidad**: Instala cualquier software y accede a cualquier sistema

## Funciones avanzadas

### Múltiples proveedores de IA

Usa cualquier proveedor de IA a través de nuestra [integración con LiteLLM](https://docs.bytebot.ai/deployment/litellm):

- Azure OpenAI
- AWS Bedrock
- Modelos locales mediante Ollama
- Más de 100 proveedores adicionales

### Despliegue empresarial

Despliega en Kubernetes con Helm:

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[Guía de despliegue empresarial →](https://docs.bytebot.ai/deployment/helm)

## Comunidad y soporte

- **Discord**: [Únete a nuestra comunidad](https://discord.com/invite/d9ewZkWPTP) para ayuda y debates
- **Documentación**: Guías completas en [docs.bytebot.ai](https://docs.bytebot.ai)
- **GitHub Issues**: Reporta errores y solicita funciones

## Contribuir

¡Damos la bienvenida a las contribuciones! Ya sea:

- 🐛 Corrección de errores
- ✨ Nuevas funciones
- 📚 Mejoras en la documentación
- 🌐 Traducciones

Por favor:

1. Revisa primero los [issues](https://github.com/bytebot-ai/bytebot/issues) existentes
2. Abre un issue para discutir cambios importantes
3. Envía PRs con descripciones claras
4. Únete a nuestro [Discord](https://discord.com/invite/d9ewZkWPTP) para debatir ideas

## Licencia

Bytebot es código abierto bajo la licencia Apache 2.0.

---

<div align="center">

**Dale a tu IA su propia computadora. Mira lo que puede hacer.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>Construido por [Tantl Labs](https://tantl.com) y la comunidad de código abierto</sub>

</div>
