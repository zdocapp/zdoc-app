[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

Un servicio de API HTTP local acompañado de un cliente CLI ligero, diseñado para controlar Microsoft Excel mediante APIs RESTful, especialmente adaptado para agentes de IA.

La arquitectura se detalla a continuación:

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## Filosofía de diseño: Lo que ves es lo que ve la IA

AgentExcel se basa en el principio de colaboración fluida y en tiempo real entre humanos e IA sobre hojas de cálculo en vivo:

- **Instancia compartida de Excel**: La IA opera directamente dentro del mismo proceso de Excel y los mismos libros activos en los que estás trabajando, eliminando copias desconectadas en segundo plano o problemas de sincronización de archivos.
- **Transparencia visual (`Visible = true`)**: Al operar deliberadamente con `Visible = true`, puedes observar visualmente cada acción que la IA realiza en Excel en tiempo real. Esto ofrece total transparencia, retroalimentación instantánea y te permite intervenir o tomar el control sin problemas en cualquier momento.

## Instalación

Descarga [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) y extráelo en la carpeta de skills de tu agente (por ejemplo, `.agents/skills`).
Una vez instalado, puedes hacerle preguntas a tu agente como:
```
What workbooks are currently open?
```

## Características principales

- **Control de alta frecuencia**: Permite a los agentes de IA leer y escribir hojas de Excel actualmente abiertas y operadas por el usuario a velocidades extremas.
- **Arquitectura Cliente-Daemon**:
  - **Daemon**: Un servicio persistente en segundo plano que mantiene los manejadores de objetos COM de Excel a largo plazo y expone endpoints HTTP locales.
  - **Cliente**: Un disparador CLI ligero para iniciar, detener o comprobar el estado del daemon.
- **Seguridad COM**: Se centra en acoplarse a instancias existentes de Excel y prevenir fugas de memoria o procesos zombis.
- **Liberación por inactividad**: Libera automáticamente la instancia COM de Excel tras 5 minutos de inactividad (sin solicitudes a Excel). Antes de liberar, si no hay libros abiertos, también cerrará el proceso de Excel. Esto evita que procesos zombis de Excel sigan ejecutándose indefinidamente en segundo plano y bloqueen el apagado del sistema.

## Stack tecnológico

- **Lenguaje/Framework**: C# 13 / .NET 10 (solo plataforma Windows)
- **Framework**: ASP.NET Core Minimal APIs
- **Dependencia**: Microsoft Office Excel COM Interop

## Inicio rápido

### Gestión del ciclo de vida por CLI

**Iniciar el servicio** (ejecuta el daemon en segundo plano de forma silenciosa):
```powershell
AgentExcel.exe start
```

**Comprobar estado**:
```powershell
AgentExcel.exe status
```

**Detener el servicio**:
```powershell
AgentExcel.exe stop
```

**Mostrar documentación de la API**:
```powershell
AgentExcel.exe api
```
> Consulta [SKILL.md](skills/use-agent-excel/SKILL.md) para ver detalles de uso de la API.

## Guía para desarrolladores

Para pautas detalladas, estándares de estilo de código y reglas de gestión de memoria COM, consulta [AGENTS.md](AGENTS.md).

### Scripts de desarrollo

El proyecto incluye scripts de PowerShell en el directorio `scripts/` para automatizar tareas comunes de desarrollo:

*   **`build.ps1`**: Detiene cualquier daemon en ejecución en segundo plano para evitar bloqueos de archivos y luego compila la solución.
*   **`cli.ps1`**: Un wrapper para ejecutar comandos CLI de `AgentExcel.exe`. Recompila automáticamente el proyecto si los archivos fuente han sido actualizados.
*   **`format.ps1`**: Formatea los archivos fuente C# usando `dotnet format`.
*   **`publish.ps1`**: Publica el proyecto como un ejecutable autocontenido de un solo archivo en `skills/use-agent-excel/bin/`.
*   **`start.ps1`**: Inicia el servidor daemon en el puerto `4869` mediante el wrapper CLI.
*   **`stop.ps1`**: Detiene de forma ordenada el servidor daemon en ejecución.
*   **`test.ps1`**: Se asegura de que Microsoft Excel esté en ejecución (lo inicia si es necesario) y ejecuta las pruebas unitarias/de integración con `dotnet test`. Puedes pasar argumentos adicionales (por ejemplo, `--filter`).
*   **`version.ps1 <version>`**: Actualiza el número de versión en `AgentExcel.csproj` y en el manifiesto de skill `SKILL.md`.

### Publicar una nueva versión

Sigue estos pasos para publicar una nueva versión de AgentExcel:

1.  Actualiza el número de versión en todo el repositorio usando el script de versionado:
```powershell
.\scripts\version.ps1 x.y.z
```
2.  Publica en la carpeta de skills:
```powershell
.\scripts\publish.ps1
```
3.  Prepara los cambios:
```powershell
git add .
```
4.  Haz commit de los cambios (por ejemplo, usando un mensaje de commit convencional):
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  Crea una etiqueta Git para la nueva versión:
```powershell
git tag vx.y.z
```
6.  Sube el commit y la etiqueta al repositorio remoto:
```powershell
git push
git push --tags
```
