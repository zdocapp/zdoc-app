[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Ver datos de rendimiento en Skylight](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="El panel de Sure en dos columnas (flujo de caja, patrimonio neto, gastos y salidas) junto al asistente de IA respondiendo una pregunta sobre ahorros" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure: La aplicación de finanzas personales para todos

<b>Participa: [Discord](https://discord.gg/36ZGBsxYEK) • [Sitio web](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> Este repositorio es un fork comunitario del proyecto ahora abandonado Maybe Finance. <br />
> Obtén más información en su documento de [lanzamiento final](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0).

## Historia de origen

El equipo de [Maybe Finance](https://github.com/maybe-finance/maybe) (repositorio archivado/abandonado) dedicó la mayor parte de 2021–2022 a construir una aplicación completa de finanzas personales y gestión patrimonial. Incluso incluía una función de “Ask an Advisor” que conectaba a los usuarios con un CFP/CFA real, todo incluido con la suscripción.

La parte comercial no funcionó, por lo que dejaron de desarrollar la aplicación a mediados de 2023.

Tras gastar casi 1 millón de dólares en desarrollo (empleados, contratistas, proveedores de datos, infraestructura, etc.), el equipo liberó la aplicación como código abierto. Su objetivo era permitir a los usuarios autoalojarla gratis — y eventualmente lanzar una versión alojada por una pequeña tarifa.

De hecho, llegaron a lanzar esa versión alojada … brevemente.

Eso tampoco funcionó — al menos no como un negocio B2C sostenible — así que aquí estamos: manteniendo un fork gestionado por la comunidad para mantener viva la base de código y ver hasta dónde puede llegar.

¡Únete a nosotros!

## Alojamiento de Sure

Sure es una aplicación de finanzas personales completamente funcional que puede [autoalojarse con Docker](docs/hosting/docker.md).
Se puede acceder a Sure desde un navegador, la app de escritorio para macOS, la app móvil, clientes API y agentes LLM. Consulta [Clientes de Sure](docs/clients.md) para ver una descripción general.

## Forking y atribución

Este repositorio es un fork comunitario del repositorio archivado de Maybe Finance.
Eres libre de hacer un fork bajo la licencia AGPLv3 — pero nos encantaría que te quedaras y contribuyeras aquí en su lugar.

Para cumplir con las normas y evitar problemas de marcas registradas:

- Asegúrate de incluir la [licencia AGPLv3](https://github.com/maybe-finance/maybe/blob/main/LICENSE) original e indicar claramente en tu README que tu fork está basado en Maybe Finance pero **no está afiliado ni respaldado por** Maybe Finance Inc.
- "Maybe" es una marca registrada de Maybe Finance Inc. y, por lo tanto, NO está permitido usarla en repositorios bifurcados (ni el logotipo).

## Problemas de rendimiento

En aplicaciones con gran volumen de datos, inevitablemente surgen problemas de rendimiento. Hemos configurado un panel público que muestra las solicitudes problemáticas observadas en el sitio de demostración, junto con las trazas de pila para ayudar a depurarlas.

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

Cualquier contribución que ayude a mejorar el rendimiento es muy bienvenida.

## Configuración de desarrollo local

**Si estás intentando _autoalojar_ la aplicación, [lee esta guía para comenzar](docs/hosting/docker.md).**
Descarga los archivos compose desde la [última versión](https://github.com/we-promise/sure/releases/latest), tal como indica la guía. Los archivos `compose.example*.yml` en `main` siguen el desarrollo y pueden requerir una imagen más reciente que `stable`.

Las siguientes instrucciones son para que los desarrolladores comiencen a contribuir a la aplicación.

### Requisitos

- Consulta el archivo `.ruby-version` para ver la versión de Ruby requerida
- PostgreSQL 12 o posterior (se recomienda la última versión estable)
- Redis > 5.4 (se recomienda la última versión estable)

### Primeros pasos
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

Visita http://localhost:3000 para ver la aplicación.

Si cargaste los datos de demostración opcionales, inicia sesión con estas credenciales:

- Correo electrónico: `user@example.com`
- Contraseña: `Password1!`

Para más instrucciones, consulta las guías a continuación.

### Guías de configuración

- [Configuración de desarrollo en Mac](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Configuración de desarrollo en Linux](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Configuración de desarrollo en Windows](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers: visita [esta guía](https://code.visualstudio.com/docs/devcontainers/containers)

### Instalación en un clic

Render espera que cada rama destino del botón tenga un archivo `render.yaml` en la raíz del repositorio. Los archivos Blueprint listos por rama viven en `branches/<branch-name>/render.yaml` en un repositorio separado y pueden copiarse a la raíz de cada rama correspondiente.

[![Sure en CoreHost: desde US$2.30/mes](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| Opción | Qué despliega | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure web, worker de Sidekiq, Render Postgres y Render Key Value. Los tokens de IA quedan en blanco intencionalmente. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | Sure con configuración de IA respaldada por OpenAI, Postgres listo para pgvector, Sidekiq y Render Key Value. Render solicita el token de OpenAI. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | Sure con configuración de asistente externo más AlphaClaw, que gestiona la pasarela OpenClaw en Render. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Desplegar Sure en Weeny Cloud](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## Licencia y marcas comerciales

Tanto Maybe como Sure se distribuyen bajo una [licencia AGPLv3](https://github.com/we-promise/sure/blob/main/LICENSE).
- "Maybe" es una marca registrada de Maybe Finance, Inc.
- "Sure" no lo es, y se refiere a este fork comunitario.
