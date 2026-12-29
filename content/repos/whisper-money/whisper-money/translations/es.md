<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**La forma más segura de entender tus finanzas.**

Whisper Money es una aplicación de finanzas personales centrada en la privacidad que te ayuda a rastrear, categorizar y comprender tus gastos. No vendemos tus datos ni te creamos perfiles publicitarios. Todo el código base es público, por lo que puedes comprobar exactamente adónde van tus datos.

> 💬 **Únete a nuestra comunidad:** Tanto si eres un usuario que busca ayuda como un desarrollador que quiere contribuir, nos encantaría tenerte en nuestro [servidor de Discord](https://discord.gg/m8hUhx6D9D). Comparte comentarios, haz preguntas, discute nuevas funciones o simplemente pasa el rato con otros entusiastas de la privacidad.

## Ahora en Rust

Desde la v1.0.0, el backend se ejecuta sobre [Laravel Rust](https://laravel.com/rust/docs/0.x), un reemplazo 1:1 de la aplicación Laravel (PHP) con la que empezó. Medido en producción en el mismo servidor, base de datos y cuenta, las páginas principales responden un 31 % más rápido y terminan de cargar un 32 % antes: [las cifras, página por página](rust/README.md#performance-php-vs-rust).

¿Ya autohospedas una versión 0.x? Consulta [Actualizar desde 0.x](#upgrading-from-0x) antes de descargar la nueva imagen.

## Funciones

- 🔐 **Privacidad ante todo** — Tus datos te pertenecen y nunca los vendemos. Autohospédalo, apunta la IA a un [modelo local](#ai-provider) y [desactiva la telemetría](#telemetry) para mantenerlo completamente en tu propia infraestructura
- 🏦 **Gestión de cuentas bancarias** — Rastrea varias cuentas en un solo lugar, manualmente, desde una importación o sincronizadas directamente desde tu banco mediante [banca abierta](#bank-connections-open-banking)
- 📊 **Categorización de transacciones** — Categorización automática y manual
- 🤖 **Reglas de automatización** — Configura reglas para categorizar automáticamente las transacciones
- 📈 **Información financiera** — Comprende tus patrones de gasto

## Stack tecnológico

- **Backend:** [Laravel Rust](https://laravel.com/rust/docs/0.x) (Axum y Tokio), en [`rust/`](rust/README.md)
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Estilos:** Tailwind CSS v4
- **Base de datos:** MySQL 8, que también aloja la cola, la caché y, de forma predeterminada, las sesiones
- **Redis:** opcional, para las sesiones
- **Pruebas:** `cargo test` y Vitest

## Sistema de diseño

La interfaz sigue un pequeño sistema de diseño basado en shadcn/ui y tokens de Tailwind:

- [`docs/design-system.md`](docs/design-system.md): las reglas (tokens, componentes, importes, gráficos, patrones de página) y el catálogo de huecos conocidos.
- [whisper.money/design-system](https://whisper.money/design-system): vistas previas en vivo de los componentes reales, con conmutadores de tema claro/oscuro, modo de privacidad y tema de gráficos.

## Ejecución local

Para probar la aplicación, [ejecuta la imagen de Docker](#running-with-docker-production-image). Para trabajar en ella necesitas [Rust](https://rustup.rs) (rustup instala la cadena de herramientas fijada), [Bun](https://bun.sh), Node.js con npm (un script de instalación lo invoca), Docker para la base de datos y el cliente `mysql`, que carga el esquema.

1. **Clona el repositorio e inicia MySQL:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **Inicia el backend:**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Inicia Vite**, en otra terminal en la raíz del repositorio, para el frontend con recarga en caliente:

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

La aplicación está en **<http://localhost:8000>**. Los correos, como el que verifica una cuenta nueva, se escriben en la salida del backend. [`rust/README.md`](rust/README.md) contiene el resto: pruebas, trabajadores y programador, y el esquema de la base de datos.

## Ejecución con Docker (imagen de producción)

`ghcr.io/whisper-money/whisper-money` incluye todo en un solo contenedor: el servidor web, los trabajadores de cola y el programador. `latest` es la compilación más reciente; para quedarte en una versión, usa su etiqueta (`1.0.0`, `1.0` o `1`).

1. **Obtén el repositorio**, por su archivo Compose, y copia el archivo de entorno de producción:

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **Genera la clave de cifrado** y establécelo como `APP_KEY` en `.env`. Consérvala: sin ella no se pueden leer las credenciales bancarias ni los secretos de dos factores.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **Establece `DB_PASSWORD`** en `.env`, y `APP_URL` a la dirección en la que abrirás la aplicación. Cualquier otra, incluso `127.0.0.1` en lugar de `localhost`, muestra un `400 Bad request`.

4. **Inicia los servicios:**

```bash
docker compose -f docker-compose.production.yml up -d
```

La aplicación estará disponible en `http://localhost:8080`. Hasta que configures un proveedor de correo, los correos van al registro del contenedor. Eso incluye el enlace que verifica una cuenta nueva:

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

Para usar un puerto diferente, establécelo en `.env` como `APP_PORT` (`APP_PORT=3000`) y en `APP_URL`, y ejecuta `up -d` de nuevo.

Para mantener las sesiones en Redis en lugar de MySQL, establece `SESSION_DRIVER=redis` y `REDIS_HOST=redis` en `.env`, e inicia también el servicio opcional:

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Despliegue en Coolify

Whisper Money puede desplegarse fácilmente en [Coolify](https://coolify.io) usando nuestra plantilla de Docker Compose.

### Despliegue rápido

1. En Coolify, crea un nuevo recurso y selecciona **Docker Compose**
2. Elige **Empty Compose File** como fuente
3. Pega el contenido de nuestra plantilla:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Ejecuta `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` en cualquier máquina con Docker, guarda lo que imprime como `APP_KEY` en las **Environment Variables** de Coolify y ¡despliega!
5. Abre la aplicación y regístrate. Hasta que establezcas `MAIL_MAILER` y sus credenciales, no se envía ningún correo: el enlace que verifica tu cuenta está en los registros del contenedor `whisper-money` (busca `verify-email`)

La plantilla incluye:

- Contenedor de la aplicación Whisper Money
- Base de datos MySQL 8.0 con comprobaciones de salud
- Volúmenes persistentes para datos y almacenamiento
- Credenciales de base de datos generadas automáticamente

## Configuración

### Variables de entorno obligatorias

La plantilla de Coolify y `.env.production.example` ya establecen las marcadas con ✓.

| Variable           | Valor | |
| ------------------ | ----- | - |
| `APP_KEY`          | Lo que imprime `whisper-money key:generate --show`, ejecutado como en los pasos anteriores. Si se deja vacía, cada arranque crea una nueva y se pierde lo que cifró la última | |
| `APP_URL`          | La dirección en la que se sirve la aplicación. Otros hosts reciben un `400`, salvo sus subdominios | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | La base de datos MySQL | ✓ |
| `CACHE_STORE`      | `database`: el contenedor no arranca con otro | ✓ |
| `QUEUE_CONNECTION` | `database`: el contenedor no arranca con otro | ✓ |
| `MAIL_MAILER`      | `resend` (con `RESEND_API_KEY`), `smtp` (con `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME` y `MAIL_PASSWORD`), `ses` (con `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` y `AWS_DEFAULT_REGION`), o `log`, que solo los escribe en el registro del contenedor | ✓ |

### Variables de entorno opcionales

| Variable                | Valor predeterminado | Descripción                                                                                                                              |
| ----------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`               | Activar correos automáticos (bienvenida, incorporación, comentarios)                                                                    |
| `REGISTRATION_ENABLED`  | `true`               | Establécelo en `false` para cerrar los registros públicos (las rutas `/register` devuelven 403 y se ocultan todos los CTA de registro) manteniendo `/login` abierto |
| `SUBSCRIPTIONS_ENABLED` | `false`              | Activar suscripciones de Stripe                                                                                                          |
| `STRIPE_KEY`            | -                    | Clave pública de Stripe                                                                                                                  |
| `STRIPE_SECRET`         | -                    | Clave secreta de Stripe                                                                                                                  |
| `STRIPE_WEBHOOK_SECRET` | -                    | Secreto de firma de webhook de Stripe                                                                                                    |
| `AI_PROVIDER`           | `gemini`             | Proveedor de IA para todas las funciones de IA (`gemini`, `ollama` u `openai-compatible`)                                                |
| `ENABLEBANKING_APP_ID`  | -                    | Activa las [conexiones bancarias](#bank-connections-open-banking); en blanco las deja desactivadas                                       |
| `TELEMETRY_ENABLED`     | `true`               | Establécelo en `false` para no enviar eventos de uso a Whisper Money ([Telemetría](#telemetry))                                          |
| `EMAIL_VERIFICATION_ENABLED` | `true`          | Establécelo en `false` para permitir nuevos usuarios sin verificar su correo                                                             |
| `SESSION_DRIVER`        | `database`           | Dónde están las sesiones: `database`, `redis`, `file` o `cookie`                                                                         |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | El Redis de `SESSION_DRIVER=redis`; la imagen no ejecuta ninguno. `REDIS_URL` los reemplaza todos |
| `LOG_CHANNEL`           | `stderr`             | `stderr` (`docker logs`) o `daily` (archivos en `storage/logs`)                                                                          |
| `TRUSTED_PROXIES`       | todos                | IPs o CIDR separados por comas de los proxies cuyas cabeceras `X-Forwarded-*` se confían. Establécelo en un servidor público             |
| `RUN_MIGRATIONS`        | `true`               | Establécelo en `false` para solo comprobar el esquema al arrancar, sin migrar                                                           |
| `RUN_WORKERS`           | `true`               | Establécelo en `false` para no ejecutar trabajadores de cola en este contenedor                                                          |
| `RUN_SCHEDULER`         | `true`               | Establécelo en `false` para no ejecutar el programador en este contenedor. Solo un contenedor puede ejecutarlo                           |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Claves de firma de OAuth. En blanco: el contenedor usa el par de `storage/keys/oauth-*.key` o, si no existe, genera uno en `storage/oauth-*.key`, y lo reutiliza en cada despliegue. Para rotarlo, elimina ambos y luego reinicia |

[`docker/rust/README.md`](docker/rust/README.md) explica la imagen con más detalle.

### Telemetría

La telemetría está activada de forma predeterminada. La imagen publicada envía eventos de uso (vistas de página, clics sin el texto clicado y lo que se hace en la aplicación), etiquetados con tu dominio, al PostHog de Whisper Money, y los vincula al correo y al nombre de quien haya iniciado sesión. Para desactivarla, establece esto y ejecuta `up -d` de nuevo (en Coolify, vuelve a desplegar). PostHog entonces nunca se inicia. Un navegador que usó la aplicación antes puede abrir una página almacenada una vez más con la telemetría activada, hasta su siguiente solicitud al servidor:

```dotenv
TELEMETRY_ENABLED=false
```

### Actualizar desde 0.x

Estos pasos son para la imagen de Docker y Coolify. Una instalación hecha con `setup.sh` ejecuta el código PHP del repositorio, que la 1.0.1 eliminó junto con el script, y aún no tiene ruta de actualización: no ejecutes `whispermoney upgrade` en ella, ya que descargaría la eliminación y se detendría a mitad de camino. Fíjala en la última versión 0.x, lo que también evita que pida actualizar (si ya la descargaste, el mismo comando recupera el código; el volumen de la base de datos no se toca):

```bash
git checkout v0.2.16
```

La base de datos, el volumen de almacenamiento y `APP_KEY` se conservan: mantén los tres. Nuevo en esta imagen: la [telemetría](#telemetry), activada a menos que la desactives. La imagen 0.x ejecutaba PHP con un Redis dentro, y la nueva se niega a arrancar con algunos de sus ajustes:

1. Guarda tu `APP_KEY`. Si nunca estableciste una, la 0.x imprimía la que estaba en uso en su registro al arrancar: cópiala antes de recrear el contenedor y luego establécelo.
2. Haz una copia de seguridad de la base de datos.
3. Inicia la última imagen 0.x, `ghcr.io/whisper-money/whisper-money:v0.2.16-production`, una vez, aunque ya ejecutes la 0.2.16: con Compose, establece `WHISPER_IMAGE` a ella en `.env` y ejecuta `up -d`; en Coolify, cambia la línea `image:` y vuelve a desplegar. Aplica las últimas migraciones de PHP, que la nueva imagen no puede: se niega a arrancar sin ellas.
4. Déjala en ejecución hasta que este recuento deje de bajar. La nueva imagen no puede ejecutar lo que la 0.x encoló: lo mueve a `failed_jobs`.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. Cambia estas variables en tu `.env`. En Coolify, pega la plantilla de nuevo, o edita estas líneas en tu archivo compose:

| Variable                   | 0.x             | Ahora                                          |
| -------------------------- | --------------- | ---------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`, o elimínala                          |
| `LOG_LEVEL`                | `error`         | `info`, si `MAIL_MAILER=log`, o los correos no aparecen |
| `CACHE_STORE`              | `redis`         | `database`                                     |
| `SESSION_DRIVER`           | `redis`         | `database`, o `redis` con un Redis propio      |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Elimínalas, a menos que ejecutes un Redis      |
| `APP_URL`                  | Cualquier valor servía | La dirección en la que abres la aplicación. Cualquier otro host recibe un `400` |
| `APP_KEY`                  | Podía estar vacía | La que guardaste                              |
| `AI_PROVIDER`              | Cualquier proveedor de `laravel/ai` | `gemini`, `ollama` u `openai-compatible` ([Proveedor de IA](#ai-provider)) |

6. Vuelve a establecer la imagen en `ghcr.io/whisper-money/whisper-money:latest` (con Compose, elimina `WHISPER_IMAGE`), descárgala e iníciala. Los usuarios que no marcaron "recordarme" inician sesión de nuevo una vez.

Para quedarte en PHP, fija la última imagen 0.x: `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

## Conexiones bancarias (Banca abierta)

Conectar un banco —el flujo que extrae un año de movimientos y los mantiene
actualizados por sí solo— pasa por [EnableBanking](https://enablebanking.com), un
agregador de banca abierta con licencia. Es **opcional** y un servicio de
terceros de pago, por lo que una instalación autohospedada se envía con él
desactivado.

Sin él, la aplicación funciona perfectamente: las cuentas se crean manualmente
o se rellenan desde una importación CSV, y los brokers y exchanges (Indexa
Capital, Coinbase, Binance, Bitpanda, Wise, Interactive Brokers) se conectan con
su propia clave API y nunca tocan EnableBanking. La conexión bancaria
simplemente no se ofrece en ninguna parte de la interfaz.

Para activarlo necesitas dos cosas de EnableBanking: un **ID de aplicación** y
un **par de claves RSA** cuya mitad pública esté registrada contra esa
aplicación —cada llamada API es un JWT firmado con la mitad privada (`RS256`,
el ID de aplicación como `kid`). La URL de redirección de la aplicación debe ser
`<APP_URL>/open-banking/callback`, que es donde el banco devuelve al usuario.

| Variable                         | Valor predeterminado | Descripción                                                                                           |
| -------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -                    | El ID de aplicación                                                                                   |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -                    | Ruta a la clave privada RSA, relativa a `/app` en el contenedor (p. ej. `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -                    | `${APP_URL}/open-banking/callback`                                                                    |

Coloca la clave en el volumen de almacenamiento, donde el usuario de la aplicación pueda leerla:

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

Las tres son obligatorias juntas. Si falta cualquiera, la banca abierta permanece
desactivada y nada más se ve afectado.

## Proveedor de IA

Las funciones de IA de Whisper Money (categorización de transacciones,
sugerencias de reglas de automatización y resúmenes) usan por defecto Google
**Gemini**. El proveedor es configurable independientemente del modelo:

- `gemini`, el valor predeterminado;
- `ollama`, un servidor **[Ollama](https://ollama.com)** autohospedado, que mantiene el procesamiento de IA
  completamente local y privado: los datos nunca salen de tu infraestructura;
- `openai-compatible`, para [cualquier endpoint que hable la API de OpenAI](#any-openai-compatible-endpoint).

Cualquier otro nombre falla cuando se ejecuta la función de IA.

| Variable                     | Valor predeterminado | Descripción                                                                 |
| ---------------------------- | -------------------- | --------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`             | Proveedor para todas las funciones de IA. Configúralo una vez para cambiarlo todo. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`        | Anula el proveedor solo para sugerencias de reglas.                         |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`        | Anula el proveedor solo para la categorización de transacciones.            |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`        | Anula el proveedor solo para los resúmenes de informes estadísticos.        |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`        | Anula el proveedor solo para el resumen mensual.                            |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`| Modelo usado para sugerencias de reglas.                                    |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`| Modelo usado para la categorización de transacciones.                       |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`| Modelo usado para los resúmenes de informes estadísticos.                   |
| `AI_MONTHLY_SUMMARY_MODEL`   | `gemini-flash-latest`| Modelo usado para el resumen mensual.                                       |
| `AI_REPORTS_TIMEOUT`         | `30`                 | Segundos antes de que un informe se publique sin su resumen de IA.        |
| `GEMINI_API_KEY`             | -                    | Obligatorio cuando el proveedor es `gemini`.                                |
| `OLLAMA_URL`                 | `http://localhost:11434` | URL del servidor Ollama (usada cuando el proveedor es `ollama`).          |
| `OLLAMA_API_KEY`             | -                    | Opcional; solo necesario detrás de un proxy con autenticación.              |
| `OPENAI_COMPATIBLE_URL`      | -                    | URL base de un endpoint compatible con OpenAI (obligatoria cuando el proveedor es `openai-compatible`). |
| `OPENAI_COMPATIBLE_API_KEY`  | -                    | Opcional; se envía como token bearer cuando se establece.                    |

### Ejemplo: IA totalmente local con Ollama

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

Asegúrate de que el modelo se haya descargado primero en el servidor Ollama
(`ollama pull gemma3:12b`). Establece cada variable `*_MODEL` a un modelo que ese servidor tenga.

### Cualquier endpoint compatible con OpenAI

Muchos servicios y servidores locales hablan la API de Chat Completions de
OpenAI sin ser OpenAI: servicios de router/pasarela como
[OrcaRouter](https://www.orcarouter.ai/), runtime locales como LM Studio o vLLM,
inferencia alojada como Together o Fireworks, una instancia de LiteLLM o tu
propio proxy corporativo. Establece `AI_PROVIDER=openai-compatible` y apunta la
aplicación a uno de ellos.

- `OPENAI_COMPATIBLE_URL` es **obligatoria**: es la URL base a la que la aplicación
  añade `chat/completions`, así que dale la raíz versionada (p. ej. `.../v1`).
  Dejarla vacía provoca un fallo cuando se ejecuta la función de IA.
- `OPENAI_COMPATIBLE_API_KEY` es **opcional**: cuando se establece se envía como
  `Authorization: Bearer <key>`. Déjala vacía para un servidor local que no se
  autentique.
- Las variables `*_MODEL` deben nombrar un modelo **que ese endpoint sirva**. No
  hay valor predeterminado, y los valores predeterminados de Gemini no tienen
  sentido para él.
- Hay una única ranura `openai-compatible`, por lo que solo se puede configurar
  un endpoint de este tipo a la vez. Para alcanzar dos, coloca un router delante.

Ejemplo con OrcaRouter:

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` permite que OrcaRouter elija el modelo; nombrar uno
directamente (`provider/model-name`) también funciona. Cualquier otro endpoint
compatible con OpenAI sigue la misma forma: solo cambian la URL y los nombres de
los modelos.

## Licencia

Esta obra está licenciada bajo una
[Licencia Creative Commons Atribución-NoComercial 4.0 Internacional][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
