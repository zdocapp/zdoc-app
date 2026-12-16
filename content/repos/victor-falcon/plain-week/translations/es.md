<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week: tu semana, clara y sencilla. Un planificador semanal minimalista y lista de tareas." width="100%">
  </picture>
</p>

<p align="center">
  <strong>Tu semana, clara y sencilla.</strong><br>
  <strong>Una semana en una pantalla. Local-first y privada: no necesita cuenta, tus tareas permanecen en tu navegador y
  funciona sin conexión. Gratuita y con licencia MIT.</strong><br>
  Gratis en tu navegador y en tu propio servidor; la sincronización entre dispositivos en plainweek.eu es gratuita para 5 tareas nuevas a la semana,
  y un plan elimina el límite.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week en acción: escribiendo tareas directamente en los días de la semana y arrastrándolas entre días" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="Licencia: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="Última versión"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="Pruebas"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="Imagen Docker en GHCR"></a>
</p>

## Primeros pasos

- 🌐 **Úsalo ahora en [plainweek.eu](https://plainweek.eu).** Ábrelo y empieza a planificar, sin necesidad de registro.
- 🐳 **Ejecútalo con Docker.** Un contenedor, SQLite en un volumen, sin otros servicios. Luego abre http://localhost:8080.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **Despliega en [Coolify](https://coolify.io).** Crea un recurso **Docker Compose Empty**, pega
  [la plantilla](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml), configura el
  dominio del servicio `plainweek` y despliega ([detalles](./docs/self-hosting.md#coolify)).

> ⭐ **Si Plain Week te resulta útil, una estrella ayuda a que otros lo encuentren.** ¿Ideas, preguntas o comentarios? Saluda en
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions).

## Características

- ⚡ **Entrada rápida.** Haz clic en una fila vacía, escribe, pulsa Enter y sigue escribiendo. «17:30 Gym» configura la hora por ti.
- 🔁 **Tareas recurrentes.** Repite cada N días, semanalmente en cualquier día de la semana o mensualmente en un día, con fecha de fin opcional.
  Cambia o mueve una ocurrencia, o esta y todas las siguientes.
- 🎨 **Colores, notas y subtareas.** Ocho colores, notas de texto plano y una lista de verificación, todo en un solo diálogo de tarea.
- ↔️ **Arrastrar y soltar.** Reordena dentro de un día, mueve entre días y hacia «Algún día», o suelta en el borde de la pantalla para enviar una tarea a
  otra semana. Ratón, táctil y teclado.
- 🖱️ **Clic derecho para el resto.** Un menú contextual para colorear, duplicar, eliminar o mover una tarea a mañana, la próxima semana o
  «Algún día», con opción de deshacer.
- ⌨️ **Atajos de teclado.** h / j / k / l o las flechas para moverte, H / L o Shift ← / → para cambiar de semana, T para volver a hoy.
- 📴 **Offline-first e instalable.** Los datos viven en IndexedDB; la aplicación carga y funciona sin conexión y se instala
  como aplicación (PWA).
- 🔄 **Cuenta y sincronización opcionales.** Empieza como invitado, totalmente en local. Crea una cuenta en tu propio servidor o en
  [plainweek.eu](https://plainweek.eu) (gratis para 5 tareas nuevas por semana, ilimitado con un plan) para sincronizar entre dispositivos;
  tu trabajo local se mantiene contigo.
- 📦 **Exportar e importar.** Con una cuenta, descarga todas tus tareas como JSON desde Ajustes › Datos y restáuralas en
  cualquier instancia.
- 🌗 **Modo claro y oscuro, diseños de derecha a izquierda.**
- 🏠 **Autoalojamiento en un solo contenedor.** Una imagen Docker en GHCR, una plantilla de Coolify, SQLite y ningún otro
  servicio.

![Plain Week: la vista semanal en modo claro](./docs/images/desktop-light.png)

| Modo oscuro                                                         | Diálogo de tarea                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------- |
| ![La vista semanal en modo oscuro](./docs/images/desktop-dark.png)  | ![El diálogo de tarea](./docs/images/dialog-light.png)  |

| Repetir cada N días                                                    | Menú contextual                                                  |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Las opciones de repetición de una tarea](./docs/images/repeat-light.png) | ![El menú contextual de la tarea](./docs/images/context-menu-light.png) |

| Exportar e importar                                                            | Diálogo de tarea, oscuro                                         |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| ![Ajustes › Datos: exportar e importar](./docs/images/settings-data-light.png) | ![El diálogo de tarea en modo oscuro](./docs/images/dialog-dark.png) |

| Teléfono, claro                                                             | Teléfono, oscuro                                                            |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="Teléfono, claro" width="300"> | <img src="./docs/images/mobile-dark.png" alt="Teléfono, oscuro" width="300"> |

## Desarrollo local

Requisitos: PHP 8.3+ (se recomienda 8.5), Composer, bun 1.3+ y Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

Luego abre http://127.0.0.1:8000.

Antes de hacer push, ejecuta lo mismo que ejecuta la CI:

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## Autoalojamiento

Un contenedor, SQLite en un volumen, sin otros servicios: la línea `docker run` en [Primeros pasos](#get-started) es todo lo que
necesitas. También hay una plantilla de [Coolify](https://coolify.io), un `docker-compose.yml` para cualquier servidor y una
guía para ejecutarlo sin Docker, además de todas las variables de entorno (correo, Google Calendar, notificaciones): consulta
[docs/self-hosting.md](./docs/self-hosting.md).

## Documentación

Consulta [docs/](./docs/README.md) para la arquitectura (offline-first y el contrato de sincronización), la guía de estilo, el stack
y las convenciones, y [CHANGELOG.md](./CHANGELOG.md) para ver qué cambió en cada versión.

## Licencia

[MIT](./LICENSE)
