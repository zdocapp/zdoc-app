[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

Un programador de tareas ligero y multiplataforma con funciones avanzadas.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Potente gestor de modelos de IA para Ollama.

## Introducción

Cronx es un programador de tareas ligero y multiplataforma diseñado para simplificar la gestión de tareas programadas. Desarrollado en Go, ofrece una solución moderna y eficiente para la automatización de tareas con funciones de nivel empresarial.

### Características principales

- **🚀 Soporte multiplataforma**: Funciona sin problemas en entornos Linux, macOS, Windows y Docker
- **📝 Configuración sencilla**: Archivos de configuración basados en YAML para definir y gestionar tareas fácilmente
- **⏰ Programación flexible**: Soporte para expresiones cron estándar, programaciones predefinidas (`@daily`, `@hourly`) y programación por intervalos (`@every 30s`)
- **🔄 Control inteligente de concurrencia**: Tres políticas de concurrencia: permitir múltiples instancias, omitir si está en ejecución o encolar ejecuciones
- **⚡ Mecanismo de reintentos**: Reintento automático con intentos y retrasos configurables para tareas fallidas
- **⏱️ Gestión de tiempos de espera**: Establece un tiempo máximo de ejecución para las tareas y evita procesos descontrolados
- **📊 Monitoreo en tiempo real**: Servidor HTTP API integrado para monitoreo de estado en vivo y comprobaciones de salud
- **📁 Gestión de salida**: Redirige la salida de las tareas a archivos de registro específicos para una mejor organización
- **🌍 Soporte de zonas horarias**: Configura tareas para ejecutarse en zonas horarias específicas
- **🔧 Variables de entorno**: Soporte para variables de entorno globales y específicas por tarea
- **🏃 Ejecución única**: Ejecuta tareas de inmediato para pruebas sin necesidad de programarlas
- **📋 Validación de tareas**: Validación de configuración integrada para detectar errores antes del despliegue
- **🐳 Listo para Docker**: Imágenes oficiales de Docker con soporte para Docker Compose para un despliegue sencillo
- **🔍 Gestión de versiones**: Detección automática de versión desde etiquetas Git con soporte para compilaciones de desarrollo

## Instalación

Puedes instalar Cronx usando uno de los siguientes métodos:

### Mediante `go install`

Asegúrate de tener Go instalado y luego ejecuta el siguiente comando:

```shell
go install github.com/jae-jae/cronx@latest
```

### Descarga desde GitHub Releases

Como alternativa, puedes descargar el binario precompilado desde la [página de lanzamientos](https://github.com/jae-jae/cronx/releases) en GitHub. Elige la versión adecuada para tu sistema operativo, descarga el binario y añádelo al `PATH` de tu sistema.

### Mediante Docker

Puedes ejecutar Cronx usando Docker con la imagen oficial de GitHub Container Registry:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Mediante Docker Compose

Para un despliegue más sencillo, puedes usar Docker Compose. Crea un archivo `docker-compose.yml`:

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

Luego ejecuta:

```shell
docker-compose up -d
```

Después de ejecutar el contenedor, puedes acceder a la API HTTP para monitorear el estado:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Uso

Ejecutar una tarea cron:

```shell
cronx
```

Especificar la ruta del archivo de configuración:

```shell
cronx -c cronx.yaml
```

Ejecutar tareas una sola vez, normalmente para pruebas:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

Listar todas las tareas configuradas con sus programaciones:

```shell
cronx list
```

Comprobar el estado de las tareas en ejecución y en cola (requiere que el demonio `cronx` esté ejecutándose):

```shell
cronx status
```

Validar tu archivo de configuración:

```shell
cronx validate
```

Mostrar información de la versión:

```shell
cronx version
```

### Ejecución en segundo plano con PM2

Para entornos de producción, puedes usar PM2 para ejecutar Cronx como servicio en segundo plano:

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## Configuración

El archivo de configuración `cronx.yaml` se utiliza para definir tareas y sus programaciones. Por defecto, Cronx busca este archivo en el directorio actual.

### Configuración básica

A continuación se muestra un ejemplo de configuración básica:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Configuración completa

Aquí tienes un ejemplo de una configuración más completa:

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### Instrucciones de configuración

La siguiente tabla describe los campos utilizados en el archivo de configuración `cronx.yaml`:

| Campo                                 | Predeterminado                  | Descripción                                   |
| ------------------------------------- | ------------------------------- | --------------------------------------------- |
| settings                              |                                 | Configuración global                          |
| settings.timezone                     | (zona horaria actual del servidor) | Establece la zona horaria del trabajo cron |
| settings.log_path                     |                                 | Ruta opcional del archivo de registro de cronx |
| settings.api_port                     | 8665                            | Puerto del servidor HTTP API para monitoreo   |
| env                                   |                                 | Variables de entorno globales                 |
| tasks                                 |                                 | Lista de tareas programadas                   |
| tasks.[taskID]                        |                                 | ID único de la tarea                          |
| tasks.[taskID].schedule               |                                 | Expresión cron                                |
| tasks.[taskID].dir                    | (directorio de trabajo actual)  | Directorio para la ejecución de comandos      |
| tasks.[taskID].commands               |                                 | Lista de comandos                             |
| tasks.[taskID].env                    |                                 | Variables de entorno para el comando actual   |
| tasks.[taskID].output                 |                                 | Redirige la salida de la tarea a un archivo   |
| tasks.[taskID].timeout                |                                 | Duración de tiempo límite de la tarea (p. ej., `"1h"`, `"30m"`) |
| tasks.[taskID].concurrency            | `"allow"`                       | Política de concurrencia: `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                                 | Configuración de manejo de fallos             |
| tasks.[taskID].on_failure.retries     | 0                               | Número de reintentos en caso de fallo         |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                          | Retraso entre intentos de reintento           |

### Políticas de concurrencia

- **allow**: Permite ejecutar simultáneamente múltiples instancias de la misma tarea (predeterminado)
- **skip**: Omite la ejecución si la tarea ya está ejecutándose
- **queue**: Encola la nueva ejecución hasta que termine la actual

### Control avanzado de tareas

- **Soporte de tiempo límite**: Establece un tiempo máximo de ejecución para las tareas
- **Mecanismo de reintentos**: Reintenta automáticamente tareas fallidas con retrasos configurables
- **Redirección de salida**: Redirige la salida de las tareas a archivos de registro específicos
- **Gestión de concurrencia**: Controla cómo se manejan las ejecuciones simultáneas

## Monitoreo de estado

cronx ofrece monitoreo de estado en tiempo real mediante un servidor HTTP API que se inicia automáticamente con el demonio.

### Configuración

Añade el puerto de la API a tu archivo de configuración:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Uso

1. **Iniciar el demonio `cronx`** (esto también inicia el servidor API):
   ```shell
   cronx -c cronx.yaml
   ```

2. **Comprobar el estado desde otra terminal**:
   ```shell
   cronx status -c cronx.yaml
   ```

### Endpoints de la API

La API HTTP ofrece los siguientes endpoints:

- `GET /status` - Obtiene información detallada del estado de las tareas
- `GET /health` - Endpoint de comprobación de salud

Ejemplo de uso de la API:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Información de estado

El comando `status` muestra:
- **Tareas en ejecución**: Tareas actualmente en ejecución con sus IDs de instancia, horas de inicio y duraciones
- **Tareas en cola**: Tareas esperando en la cola con sus tiempos de espera (al usar `concurrency: "queue"`)
- **Actualizaciones en tiempo real**: Datos en vivo del demonio `cronx` en ejecución

## Expresiones Cron

Para documentación detallada, consulta la [documentación de robfig/cron](https://pkg.go.dev/github.com/robfig/cron).

Una expresión cron consta de seis campos separados por espacios:

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### Programaciones predefinidas

Puedes usar programaciones predefinidas en lugar de una expresión cron:

| Entrada                | Descripción                                | Equivalente a   |
| ---------------------- | ------------------------------------------ | --------------- |
| @yearly (o @annually)  | Se ejecuta una vez al año, medianoche, 1 de enero | 0 0 0 1 1 \*    |
| @monthly               | Se ejecuta una vez al mes, medianoche, día 1 del mes | 0 0 0 1 \* \*   |
| @weekly                | Se ejecuta una vez a la semana, medianoche sáb/dom | 0 0 0 \* \* 0   |
| @daily (o @midnight)   | Se ejecuta una vez al día, medianoche      | 0 0 0 \* \* \*  |
| @hourly                | Se ejecuta una vez por hora, al inicio de la hora | 0 0 \* \* \* \* |

### Intervalos

También puedes programar trabajos para que se ejecuten a intervalos fijos:

```shell
@every <duration>
```

donde "duration" es una cadena aceptada por `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration).

Por ejemplo, `@every 1h30m10s` programa un trabajo para ejecutarse cada 1 hora, 30 minutos y 10 segundos.

Nota: El intervalo no tiene en cuenta el tiempo de ejecución del trabajo. Si un trabajo tarda 3 minutos en ejecutarse y está programado cada 5 minutos, habrá 2 minutos de tiempo inactivo entre ejecuciones.

## Compilar desde el código fuente

### Requisitos previos

- Go 1.24 o posterior
- Make (opcional)

### Comandos de compilación

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## Proyectos relacionados

- [robfig/cron](https://github.com/robfig/cron)
