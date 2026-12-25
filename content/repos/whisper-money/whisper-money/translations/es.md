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

## Funciones

- 🔐 **Privacidad ante todo** — Tus datos te pertenecen y nunca los vendemos. Autohospédalo y apunta la IA a un [modelo local](#ai-provider) para mantenerlo completamente en tu propia infraestructura
- 🏦 **Gestión de cuentas bancarias** — Rastrea varias cuentas en un solo lugar, manualmente, desde una importación o sincronizadas directamente desde tu banco mediante [banca abierta](#bank-connections-open-banking)
- 📊 **Categorización de transacciones** — Categorización automática y manual
- 🤖 **Reglas de automatización** — Configura reglas para categorizar automáticamente las transacciones
- 📈 **Información financiera** — Comprende tus patrones de gasto

## Stack tecnológico

- **Backend:** Laravel 13, PHP 8.5
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Estilos:** Tailwind CSS v4
- **Base de datos:** MySQL
- **Caché/Cola:** Redis
- **Pruebas:** Pest v4

## Sistema de diseño

La interfaz sigue un pequeño sistema de diseño basado en shadcn/ui y tokens de Tailwind:

- [`docs/design-system.md`](docs/design-system.md): las reglas (tokens, componentes, importes, gráficos, patrones de página) y el catálogo de huecos conocidos.
- [whisper.money/design-system](https://whisper.money/design-system): vistas previas en vivo de los componentes reales, con conmutadores de tema claro/oscuro, modo de privacidad y tema de gráficos.

## Ejecución local

### Inicio rápido (recomendado)

La forma más fácil de empezar es usar nuestro script de configuración automatizado:

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

Después de la instalación, simplemente visita **<https://whisper.money.localhost>** en tu navegador.

### Configuración manual

Si prefieres configurarlo manualmente:

1. **Clona el repositorio:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **Ejecuta el script de configuración:**

```bash
whispermoney install
```

### Comandos disponibles

> **Importante:** Debes ejecutar `whispermoney install` antes de usar cualquier otro comando. Si omites el paso de instalación, comandos como `start` no funcionarán.

Una vez instalado, puedes usar el comando `whispermoney` para tareas comunes:

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### Servidor de desarrollo

Para desarrollo activo con recarga en caliente:

```bash
composer run dev
```

Esto iniciará simultáneamente:

- Servidor de desarrollo de PHP (a través del proxy HTTPS [Portless](https://portless.sh))
- Trabajador de cola
- Visor de registros (Pail)
- Servidor de desarrollo de Vite

La aplicación estará disponible en **<https://dev.whisper.money.localhost>**. En los worktrees de git, el nombre de la rama se añade automáticamente como prefijo (p. ej. `https://fix-ui.dev.whisper.money.localhost`).

## Ejecución con Docker (imagen de producción)

Para probar localmente la imagen de producción de Docker:

1. **Copia el archivo de entorno de producción:**

```bash
cp .env.production.example .env
```

1. **Inicia los servicios:**

```bash
docker compose -f docker-compose.production.yml up -d
```

La aplicación estará disponible en `http://localhost:8080`.

Para usar un puerto diferente, establece `APP_PORT`:

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Despliegue en Coolify

Whisper Money puede desplegarse fácilmente en [Coolify](https://coolify.io) usando nuestra plantilla de Docker Compose.

### Despliegue rápido

1. En Coolify, crea un nuevo recurso y selecciona **Docker Compose**
2. Elige **Empty Compose File** como fuente
3. Pega el contenido de nuestra plantilla:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. ¡Despliega!

La plantilla incluye:

- Contenedor de la aplicación Whisper Money
- Base de datos MySQL 8.0 con comprobaciones de salud
- Volúmenes persistentes para datos y almacenamiento
- Credenciales de base de datos generadas automáticamente

### Variables de entorno obligatorias

| Variable         | Descripción                                              |
| ---------------- | -------------------------------------------------------- |
| `RESEND_API_KEY` | Clave API del servicio de correo (para restablecer contraseñas, notificaciones) |

> **Nota**: `APP_KEY` y `APP_URL` se configuran automáticamente. El contenedor genera un `APP_KEY` en el primer arranque si no se proporciona.

### Variables de entorno opcionales

| Variable                | Valor predeterminado | Descripción                                                                                                                              |
| ----------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`               | Activar correos automáticos (bienvenida, incorporación, comentarios)                                                                    |
| `REGISTRATION_ENABLED`  | `true`               | Establécelo en `false` para cerrar los registros públicos (las rutas `/register` devuelven 403 y se ocultan todos los CTA de registro) manteniendo `/login` abierto |
| `SUBSCRIPTIONS_ENABLED` | `false`              | Activar suscripciones de Stripe                                                                                                          |
| `STRIPE_KEY`            | -                    | Clave pública de Stripe                                                                                                                  |
| `STRIPE_SECRET`         | -                    | Clave secreta de Stripe                                                                                                                  |
| `STRIPE_WEBHOOK_SECRET` | -                    | Secreto de firma de webhook de Stripe                                                                                                    |
| `AI_PROVIDER`           | `gemini`             | Proveedor de IA para todas las funciones de IA (`gemini`, `ollama`, `openai`, ...)                                                       |
| `ENABLEBANKING_APP_ID`  | -                    | Activa las [conexiones bancarias](#bank-connections-open-banking); en blanco las deja desactivadas                                       |
| `RUN_SCHEDULER`         | `true`               | Establécelo en `false` para mantener el programador detenido en este contenedor (los trabajadores de cola siguen ejecutándose). Solo `true` o `false` |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Claves de firma de OAuth. En blanco: el contenedor conserva un par generado en `storage/keys/oauth-*.key` y lo reutiliza en cada despliegue. Para rotarlo, elimina `storage/keys/oauth-*.key` y `storage/oauth-*.key`, y luego reinicia |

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -                    | Ruta a la clave privada RSA, relativa a la raíz del proyecto (p. ej. `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -                    | `${APP_URL}/open-banking/callback`                                                                    |

Las tres son obligatorias juntas. Si falta cualquiera, la banca abierta permanece
desactivada y nada más se ve afectado.

## Proveedor de IA

Las funciones de IA de Whisper Money (categorización de transacciones y
sugerencias de reglas de automatización) se ejecutan sobre
[`laravel/ai`](https://github.com/laravel/ai) y usan por defecto Google **Gemini**.
El proveedor es configurable independientemente del modelo, por lo que puedes
apuntar la aplicación a **cualquier proveedor de texto que `laravel/ai`
admita** —`gemini`, `openai`, `anthropic`, `azure`, `groq`, `xai`, `deepseek`,
`mistral`, un servidor **[Ollama](https://ollama.com)** autohospedado, o
`openai-compatible` para cualquier endpoint que hable la API de OpenAI. Ollama
es el caso principal porque mantiene el procesamiento de IA completamente local
y privado: los datos nunca salen de tu infraestructura, pero el interruptor es
genérico.

Cada proveedor necesita sus propias credenciales configuradas para `laravel/ai`
(p. ej. `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` o `OLLAMA_URL`).
Un proveedor desconocido o no textual falla rápidamente cuando se ejecuta la
función de IA.

| Variable                     | Valor predeterminado | Descripción                                                                 |
| ---------------------------- | -------------------- | --------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`             | Proveedor para todas las funciones de IA. Configúralo una vez para cambiarlo todo. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`        | Anula el proveedor solo para sugerencias de reglas.                         |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`        | Anula el proveedor solo para la categorización de transacciones.            |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`        | Anula el proveedor solo para los resúmenes de informes estadísticos.        |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`| Modelo usado para sugerencias de reglas.                                    |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`| Modelo usado para la categorización de transacciones.                       |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`| Modelo usado para los resúmenes de informes estadísticos.                   |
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
```

Asegúrate de que el modelo se haya descargado primero en el servidor Ollama
(`ollama pull gemma3:12b`). Cualquier otro proveedor sigue el mismo patrón:
establece `AI_PROVIDER`, las credenciales de ese proveedor y las variables
`*_MODEL` a uno de sus modelos. Gemini sigue siendo el valor predeterminado, por
lo que los despliegues existentes no se ven afectados.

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
