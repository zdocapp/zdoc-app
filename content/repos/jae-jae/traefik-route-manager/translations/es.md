[中文](https://zdoc.app/zh/jae-jae/traefik-route-manager) | 
[Deutsch](https://zdoc.app/de/jae-jae/traefik-route-manager) | 
[English](https://zdoc.app/en/jae-jae/traefik-route-manager) | 
[Español](https://zdoc.app/es/jae-jae/traefik-route-manager) | 
[français](https://zdoc.app/fr/jae-jae/traefik-route-manager) | 
[日本語](https://zdoc.app/ja/jae-jae/traefik-route-manager) | 
[한국어](https://zdoc.app/ko/jae-jae/traefik-route-manager) | 
[Português](https://zdoc.app/pt/jae-jae/traefik-route-manager) | 
[Русский](https://zdoc.app/ru/jae-jae/traefik-route-manager)


# Traefik Route Manager

Una interfaz web ligera y sin base de datos para gestionar rutas del File Provider de Traefik. Piénsalo como un Nginx Proxy Manager minimalista para Traefik.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Potente gestor de modelos de IA de Ollama.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## Por qué existe

El proveedor de archivos (file provider) de Traefik es potente, pero editar archivos YAML manualmente resulta tedioso. Soluciones existentes como Nginx Proxy Manager son excelentes, pero requieren una base de datos y están diseñadas para Nginx.

**Traefik Route Manager** cubre ese vacío:
- **Cero dependencias** - Sin base de datos, sin Redis, sin servicios externos
- **Basado en archivos** - Cada ruta es un único archivo YAML, legible por humanos y controlable por versiones
- **Nativo de Traefik** - Genera configuración dinámica estándar de Traefik

## Características

- 🗂️ **Un dominio, un archivo** - Las rutas se guardan como `trm-{domain}.yml` en tu directorio de configuración
- 🔐 **HTTPS y redirecciones** - Activa o desactiva HTTPS y redirecciones HTTP→HTTPS por ruta
- 🤖 **Listo para Agentes de IA** - Skill integrada para que asistentes de IA gestionen rutas en lenguaje natural
- 🪶 **Binario único** - Backend en Go + frontend en React integrado, imagen de ~15 MB
- 🔑 **Autenticación por token** - Autenticación sencilla mediante token compartido
- 📱 **Adaptado a móviles** - Interfaz responsiva que funciona muy bien en teléfonos

## Integración con Agentes de IA

Deja que los asistentes de IA gestionen tus rutas con comandos en lenguaje natural como "Add a route for my Plex server".

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

Consulta [SKILL.md](SKILL.md) para ver la documentación completa de la API.

## Inicio rápido

### Docker

```bash
docker run -d \
  --name traefik-route-manager \
  -p 8892:8892 \
  -v /path/to/traefik/dynamic:/data \
  -e AUTH_TOKEN=your-secret-token \
  -e CONFIG_DIR=/data \
  ghcr.io/jae-jae/traefik-route-manager:main
```

### Docker Compose

```yaml
services:
  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    ports:
      - "8892:8892"
    volumes:
      - ./data:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

### Con Traefik

Configura Traefik para observar el mismo directorio:

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

Monta el mismo volumen en ambos contenedores:

```yaml
services:
  traefik:
    image: traefik
    volumes:
      - ./dynamic:/etc/traefik/dynamic

  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    volumes:
      - ./dynamic:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

## Configuración

| Variable | Obligatoria | Por defecto | Descripción |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | Sí | - | Token para inicio de sesión y autenticación de API |
| `CONFIG_DIR` | Sí | - | Directorio para almacenar los archivos YAML de rutas |
| `ADDR` | No | `:8892` | Dirección de escucha del servidor |

## YAML generado

Cada ruta crea un archivo como `trm-plex.example.com.yml`:

```yaml
http:
  routers:
    plex-example-com:
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - websecure
      tls: {}
    plex-example-com-redirect:  # If redirectHttps is enabled
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - web
      middlewares:
        - plex-example-com-redirect-https
  services:
    plex-example-com-service:
      loadBalancer:
        servers:
          - url: http://192.168.1.100:32400
  middlewares:  # Only if redirectHttps is enabled
    plex-example-com-redirect-https:
      redirectScheme:
        scheme: https
        permanent: true
```

## Desarrollo local

```bash
# Backend
export AUTH_TOKEN=dev-token
export CONFIG_DIR=$(pwd)/data
go run .

# Frontend (in another terminal)
cd web
bun install
bun run dev
```

## Stack tecnológico

- **Backend**: Go, API compatible con Gin
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Despliegue**: Compilación Docker multietapa

## Licencia

MIT
