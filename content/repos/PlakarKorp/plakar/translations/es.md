<div align="center">

<img src="./docs/banner.png" alt="Plakar: motor de copias de seguridad de código abierto" />

# Plakar: motor de copias de seguridad de código abierto

**Cifrado, deduplicado, verificable y escalable.**

Haz copias de seguridad de cualquier cosa, almacénalas en cualquier lugar y restáuralas en cualquier sitio, con cifrado zero-trust y sin dependencia de proveedores.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## ¿Qué es Plakar?

Plakar es una solución de copias de seguridad de código abierto impulsada por [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) y [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/). Crea instantáneas de tus datos, las almacena en un repositorio cifrado y deduplicado, y te permite inspeccionarlas, verificarlas y restaurarlas más adelante.

Plakar se desarrolla en abierto desde marzo de 2021. Las versiones publicadas figuran en la [página de lanzamientos](https://github.com/PlakarKorp/plakar/releases), con notas en [CHANGELOG.md](./CHANGELOG.md).

Plakar guarda las copias de seguridad en un [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store), un almacén de datos inmutable de código abierto que permite implementar escenarios avanzados de protección de datos.

Mediante [integraciones](https://www.plakar.io/integrations), Plakar puede respaldar y restaurar bases de datos, cargas de trabajo de Kubernetes, almacenes de objetos y otras fuentes junto con archivos convencionales.

Lo que distingue a Plakar:

- las instantáneas son navegables: puedes inspeccionar su contenido, comparar dos instantáneas o restaurar un solo archivo sin tocar el resto;
- cada instantánea es verificable de forma independiente sin restaurar nada;
- las copias de seguridad se deduplican y comprimen, de modo que conservar muchas instantáneas no multiplica los costos de almacenamiento;
- el cifrado cubre tanto los datos como los metadatos, con una [implementación criptográfica auditada](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/);
- Plakar es extensible mediante integraciones para fuentes adicionales, backends de almacenamiento y destinos.

Plakar puede usarse desde la línea de comandos o mediante su interfaz web integrada.

## Inicio rápido

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

También hay binarios precompilados y un repositorio apt de Debian/Ubuntu disponibles: consulta [Instalación](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/). Para una guía completa paso a paso, consulta la [guía de inicio rápido](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup).

## Copia de seguridad en S3

Un almacén puede residir directamente en cualquier bucket compatible con S3:

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

Los paquetes precompilados requieren `plakar login`. Sin cuenta, `plakar pkg build s3` compila la integración de código abierto desde las fuentes. Consulta la [página de integración de S3](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/).

## Instalación

### Homebrew

```sh
brew install plakar
```

### Debian y Ubuntu

Plakar publica un repositorio apt. Consulta la [guía de instalación](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/) para ver los comandos de configuración.

### Binarios precompilados

Descarga un binario para tu plataforma: https://www.plakar.io/download

### Compilar desde el código fuente

Plakar requiere Go 1.23.3 o superior.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` instala el último lanzamiento, que incluye la interfaz web. Una compilación de la rama `main` no la incluye: con `go install github.com/PlakarKorp/plakar@main`, o `make` en un clon, `plakar ui` sirve la API y una página que explica cómo obtener la interfaz. Para compilar la interfaz en un clon, ejecuta `make ui` antes de `make`; requiere Node.js y pnpm.

## Más con Plakar

**Archivos.** Puedes exportar una o más instantáneas como un archivo `.ptar` usando `plakar ptar`. Un archivo `.ptar` es un archivo autónomo, deduplicado, comprimido y cifrado.

**Integraciones.** Plakar admite fuentes de copia de seguridad y backends de almacenamiento adicionales mediante su gestor de paquetes. Las integraciones disponibles incluyen PostgreSQL, MySQL, etcd, Kubernetes, almacenes de objetos compatibles con S3 y más.

```sh
plakar pkg add <integration>
```

**Almacenes distribuidos.** Los almacenes Kloset pueden sincronizarse entre ubicaciones para implementar estrategias de respaldo 3-2-1 o flujos de trabajo más avanzados de push, pull y sync en entornos heterogéneos.

```sh
plakar at /var/backups sync to @s3
```

**Retención.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` conserva una instantánea al día durante una semana y una al mes durante un año. Solo muestra lo que eliminaría hasta que añadas `-apply`. Después, `plakar maintenance` libera el espacio tras un periodo de espera de 7 días.

**Copias de seguridad programadas.** Plakar no se ejecuta como un demonio. Para respaldar según un horario, ejecuta `plakar backup` desde un temporizador de systemd o cron. Consulta [Programar copias de seguridad](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/).

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**Dónde terminan los archivos restaurados.** `restore -to` escribe el contenido de la ruta respaldada directamente en el directorio de destino. Si la instantánea se tomó de `/etc`, `plakar at /var/backups restore -to /tmp/restore <id>` genera `/tmp/restore/hosts`, no `/tmp/restore/etc/hosts`. Para restaurar un directorio o archivo concreto, añade su ruta al ID de la instantánea: `<id>:/etc/ssh`.

Consulta la [documentación](https://www.plakar.io/docs/community) para ver la lista completa de flujos de trabajo compatibles.

## Documentación

https://www.plakar.io/docs/community

La documentación se versiona por lanzamiento menor: las páginas bajo `v1.1.0` cubren cada versión 1.1.x, incluida la más reciente.

- [Inicio rápido](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [Referencia de comandos](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [Integraciones](https://www.plakar.io/integrations)

## Contribuir e informar problemas

Por favor lee las [pautas de contribución](./CONTRIBUTING.md) y el [código de conducta](./CODE_OF_CONDUCT.md) antes de abrir un pull request.

Si encuentras un error o quieres solicitar un cambio, abre un issue:

https://github.com/PlakarKorp/plakar/issues

## Publicación de versiones

Las etiquetas de lanzamiento incluyen la interfaz web compilada; `main` no. Los lanzamientos se crean desde una rama `release/vX.Y`: créala desde `main` para una nueva versión menor y reutilízala para sus versiones de parche. Para lanzar `vX.Y.Z`:

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

Ejecuta `make release-ui` en cada lanzamiento, incluidos los de parche: la rama ya contiene la interfaz del lanzamiento anterior, y el flujo de lanzamiento rechaza una etiqueta cuya interfaz no se haya compilado desde su propio `ui/web/src`.

## Comunidad

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## Registro de cambios

Consulta [CHANGELOG.md](./CHANGELOG.md) para ver las notas de lanzamiento y el historial de versiones.
