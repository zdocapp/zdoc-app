<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

Un asistente automatizado de revisión de código basado en LLM. Escucha los cambios de PR/MR a través de webhooks de GitHub/GitLab, invoca a la IA para analizar el código, comenta automáticamente las sugerencias de revisión en el PR/MR y admite múltiples canales de notificación.

[Haz clic para ver el vídeo de demostración en Bilibili](https://www.bilibili.com/video/BV1TF7ozaEPv)
> Debido a las limitaciones de GitHub, no es posible incrustar directamente un reproductor de vídeo.

## Funciones principales

- **Soporte multiplataforma**: Integra webhooks de GitHub y GitLab para escuchar eventos de Pull Request / Merge Request.
- **Modos de revisión inteligentes**:
    - **Revisión detallada (`/github_webhook`, `/gitlab_webhook`)**: La IA analiza cada archivo modificado para detectar problemas concretos. Los comentarios de revisión se publican en el PR/MR uno por uno en un formato estructurado (por ejemplo, apuntando a líneas de código específicas, categoría del problema, gravedad, análisis y sugerencias). El modelo de IA genera resultados de análisis en formato JSON, que luego el sistema convierte en múltiples comentarios independientes.
    - **Revisión general (`/github_webhook_general`, `/gitlab_webhook_general`)**: La IA realiza un análisis global de cada archivo modificado y genera un comentario resumen en formato Markdown para cada archivo.
- **Flujo automatizado**:
    - Publica automáticamente los comentarios de revisión de la IA (múltiples en modo detallado, uno por archivo en modo general) en el PR/MR.
    - Tras revisar todos los archivos, publica automáticamente un comentario resumen en el PR/MR.
    - Incluso si la IA no encuentra ningún problema digno de mención, publicará los avisos cordiales correspondientes y un comentario resumen.
    - Procesa las tareas de revisión de forma asíncrona para responder rápidamente al webhook.
    - Evita revisiones duplicadas del mismo commit mediante Redis.
- **Configuración flexible**:
    - Configura los ajustes básicos mediante variables de entorno.
    - Proporciona un panel de administración web (`/admin`) y una API (`/config/*`) para gestionar:
        - Webhook Secret y Access Token de repositorios/proyectos de GitHub/GitLab.
        - Parámetros del LLM (API Key, Base URL, Model).
        - URLs de Webhook de notificación (WeCom, Webhook personalizado).
        - Consultar el historial de revisiones de IA.
    - Utiliza Redis para almacenar de forma persistente la configuración y los resultados de las revisiones.
- **Notificaciones y registro**:
    - Envía resúmenes de revisión (incluyendo enlace al PR/MR, información de rama y resumen de resultados) a WeCom y Webhooks personalizados.
    - Almacena los resultados de revisión en Redis (expiración de 7 días por defecto), permite consultarlos desde el panel de administración y limpia automáticamente los registros de PR/MR cerrados o fusionados.
- **Despliegue**: Admite despliegue con Docker o ejecución directa de la aplicación Python.

## 🚀 Inicio rápido

### 🐳 Despliegue rápido
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 Variables de entorno obligatorias:
> - `ADMIN_API_KEY` - Contraseña del panel de administración. Valor por defecto: `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - Clave del servicio de IA  
> - `REDIS_HOST` - Dirección de Redis

## Configuración

### 1. Variables de entorno (principales)
-   `ADMIN_API_KEY`: **Obligatoria**. Clave para proteger la interfaz de administración; el valor por defecto es `change_this_unified_secret_key`, asegúrese de cambiarlo.
-   `OPENAI_API_KEY`: **Obligatoria**. Clave de API de OpenAI.
-   `OPENAI_MODEL`: (Por defecto: `gpt-4o`) Modelo de OpenAI utilizado.
-   `OPENAI_API_BASE_URL`: (Opcional) URL base de la API de OpenAI con formato `http(s)://xxxx/v1`. Valor por defecto: https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`: (Opcional) URL de webhook del bot de WeCom.
-   `REDIS_HOST`: **Obligatoria**. Dirección del servidor Redis. Si no se configura o no se puede conectar, el servicio no se iniciará.
-   `REDIS_PORT`: (Por defecto: `6379`) Puerto del servidor Redis.
-   `REDIS_PASSWORD`: (Opcional) Contraseña de Redis.
-   `REDIS_DB`: (Por defecto: `0`) Número de base de datos Redis.
-   `REDIS_SSL_ENABLED`: (Por defecto: `true`) Si se habilita SSL para la conexión a Redis. Establezca en `false` para deshabilitar SSL.
-   (Para más variables como `SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL`, etc., consulte los registros de inicio o el código fuente.)

### 2. Panel de administración y API
- **Panel de administración (`/admin`)**: Proporciona una interfaz web para:
    - Configurar Webhook Secret y Access Token de repositorios de GitHub y proyectos de GitLab.
    - Gestionar los parámetros globales del LLM (OpenAI API Key, Base URL, Model).
    - Configurar las URLs globales de Webhook de notificación (bot de WeCom, Webhook personalizado).
    - Ver y gestionar los registros históricos de revisión de IA.
    - Todas las operaciones de administración deben autenticarse con la clave definida en la variable de entorno `ADMIN_API_KEY`.
- **API de configuración**: Proporciona una API RESTful (`/config/*`) para gestionar programáticamente la configuración anterior, requiriendo igualmente la cabecera `X-Admin-API-Key` para la autenticación.

**Persistencia de la configuración**:
- **Redis (Obligatorio)**: Almacena la configuración de repositorios/proyectos, los Commit SHA procesados y los resultados de revisión de IA (expiración de 7 días por defecto; tras cerrar/fusionar un PR/MR también se limpian sus registros asociados). El servicio depende estrechamente de Redis para funcionar.
- **Variables de entorno**: Se utilizan principalmente para cargar la configuración global (como LLM Key/URL, datos de conexión a Redis, Admin API Key). Los cambios en esta configuración global realizados desde el panel de administración entran en vigor de inmediato en tiempo de ejecución, pero si el servicio se reinicia se volverán a cargar desde las variables de entorno. Por lo tanto, se recomienda gestionar la configuración global persistente mediante variables de entorno.

## Modo de uso

1.  **Iniciar el servicio**: Use Docker o ejecute directamente la aplicación Python, asegurándose de haber configurado las variables de entorno necesarias (`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST`, etc.).
2.  **Configurar repositorio/proyecto**: Añada la configuración del repositorio de GitHub o proyecto de GitLab objetivo desde el panel de administración (`/admin`) o la API, incluyendo el Webhook Secret y un Access Token con permisos de lectura y escritura de comentarios en PR/MR.
3.  **Configurar Webhook**: Añada un webhook en los ajustes del repositorio/proyecto en GitHub/GitLab:
    - **Payload URL**: Apunta a la dirección de su servicio y al endpoint de webhook correspondiente (véase más abajo).
    - **Content type**: `application/json`.
    - **Secret**: Introduzca el Webhook Secret configurado en el panel de administración en el paso anterior.
    - **Events**: En GitHub seleccione «Pull requests», en GitLab marque «Merge request events».
4.  **Activar revisión**: Cree o actualice un PR/MR y el servicio realizará la revisión de código automáticamente.

### Selección del modo de revisión
- **Revisión detallada** (Endpoints: `/github_webhook`, `/gitlab_webhook`):
    - La IA intenta analizar en detalle los cambios de cada archivo, con el objetivo de generar comentarios de revisión estructurados dirigidos a líneas de código concretas (si la IA puede localizarlas).
    - Cada problema se publica como un comentario independiente en la línea correspondiente del PR/MR (si es posible) o como parte de un comentario general.
    - En este modo, se instruye al modelo de IA para que emita resultados de análisis en formato JSON, que luego el sistema analiza y convierte en comentarios en el PR/MR.
    - Adecuado para modelos con gran capacidad de seguimiento de instrucciones y salida JSON estable (como la serie GPT-4). Si los comentarios no son satisfactorios o faltan, revise en los registros de la aplicación si la salida sin procesar del LLM cumple con el formato JSON esperado.
- **Revisión general** (Endpoints: `/github_webhook_general`, `/gitlab_webhook_general`):
    - La IA analiza el contenido completo de cada archivo modificado y genera un único comentario de revisión en formato Markdown para ese archivo.
    - Este modo es adecuado para una evaluación macroscópica de los cambios de archivo, o cuando la salida del modelo en el modo de revisión detallada es inestable.

### Modo de desarrollo
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## Precauciones
- **Seguridad**: Asegúrese de usar un `ADMIN_API_KEY` robusto y de guardar todos los Tokens y Secrets de forma segura.
- **Costes**: Tenga en cuenta los costes de llamadas a la API del servicio LLM utilizado.
- **Registros**: El servicio muestra registros detallados de ejecución en la consola para facilitar la depuración.
- **Dependencia de Redis**: El servicio depende estrechamente de Redis para almacenar configuraciones y resultados.

## Contribución
El 90 % de este código se realizó en colaboración con [Aider](https://github.com/Aider-AI/aider) + Gemini.
Se agradecen Pull Requests o Issues.
