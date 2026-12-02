# LangMap

LangMap es una plataforma de mapa lingüístico en línea, de código abierto e impulsada por la comunidad, dedicada a recopilar frases y expresiones de idiomas de todo el mundo, mostrar las diferencias entre lenguas y ofrecer un valioso recurso de aprendizaje para los entusiastas de los idiomas.

**[→ Empieza a usar langmap.io](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## Funciones principales

- **Mapa de idiomas** — Mapa de calor en la página principal que visualiza la distribución global y la riqueza del corpus de cada idioma (Leaflet + OpenStreetMap)
- **Búsqueda de expresiones** — Admite búsqueda y filtrado multidimensional por palabra clave, idioma, región, etc., para comparar traducciones entre idiomas dentro de un grupo de expresiones (Expression Group)
- **Contribuir expresiones** — Los usuarios pueden enviar nuevas expresiones o enviar en lote expresiones multilingües con el mismo significado; el sistema las agrupa automáticamente en un Expression Group
- **Manual de aprendizaje (Handbook)** — Notas de estudio estructuradas basadas en Markdown; al incrustar grupos de expresiones se puede cambiar dinámicamente el idioma de destino y renderizar las traducciones en tiempo real
- **Colecciones** — Crea colecciones públicas o privadas de expresiones para organizarlas y compartirlas fácilmente
- **Lista de idiomas** — Explora todas las entradas por idioma y consulta las estadísticas del corpus de cada idioma
- **Interfaz multilingüe** — Admite el cambio dinámico del idioma de la interfaz, y la comunidad puede contribuir con traducciones en línea

> Para la planificación detallada de funciones, consulta el [PRD](./docs/specs/PRD.md); para la arquitectura técnica, consulta el [Diseño de arquitectura del sistema](./docs/design/system/architecture.md).

## Stack tecnológico

| Capa | Tecnología |
|------|------|
| Frontend | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Backend | Hono + TypeScript + Cloudflare Workers |
| Base de datos | PostgreSQL + R2 (almacenamiento de objetos) |
| Despliegue | Cloudflare Workers + Assets |

## Desarrollo

### Preparación del entorno

- Node.js >= 22
- npm

### Desarrollo del frontend

```bash
cd web
npm install
npm run dev
```

### Desarrollo del backend

```bash
cd backend
npm install
npm run dev
```

El backend se ejecuta localmente con Wrangler y se conecta a PostgreSQL local o de pruebas mediante `DATABASE_URL`; R2 utiliza emulación local. Las traducciones llaman a la API compatible con OpenAI de Cloudflare Workers AI mediante el SDK oficial `openai` en el lado del servidor Worker.

### Desarrollo local full-stack

```bash
./dev.sh
```

`./dev.sh` inicia el frontend y el Worker, y comprueba `DATABASE_URL` en `backend/.dev.vars` o en las variables de entorno. El esquema y las migraciones de la base de datos se gestionan mediante `scripts/postgres/manage.py`, y no se reconstruyen ni eliminan datos en el script de desarrollo.

- `./dev.sh`: Inicia los servicios locales full-stack.
- `./dev.sh --port=8790`: Vincula la API local al puerto especificado, mientras el frontend sigue redirigiendo a ese puerto.
- En macOS se puede instalar PostgreSQL con Homebrew; la aplicación y el importador no dependen de Homebrew ni de `psql`.

La traducción requiere configurar credenciales de Cloudflare en `backend/.dev.vars` (este archivo no se envía al repositorio):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

Wrangler local carga automáticamente `.dev.vars` en el Worker; los tokens sin el prefijo `VITE_` no se expondrán al navegador mediante `import.meta.env` de Vite. Al desplegar en Cloudflare, el ID de cuenta ya está configurado en `backend/wrangler.jsonc`; configura el token de API como secreto del Worker:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Compilación completa

```bash
./build.sh
```

Este script instala las dependencias del frontend, compila la aplicación frontend y copia los artefactos generados al directorio `backend/public`.

### Configuración de la base de datos

Tras crear una base de datos PostgreSQL vacía, inicializa la línea base con `DATABASE_URL`:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

En macOS puedes instalar e iniciar PostgreSQL local con Homebrew:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

El archivo local `.dev.vars` necesita como mínimo:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Los CSV canónicos del diccionario se validan primero con `--check` y luego se aplican con `--apply` usando la misma `DATABASE_URL`; los puntos de entrada y contratos de campos están documentados en el [inventario de scripts](./docs/runbooks/scripts-inventory.md).

### Guía de contribución

1. Haz un fork de este repositorio
2. Crea una rama de funcionalidad (`git checkout -b feat/your-feature`)
3. Haz commit de los cambios (`git commit -m 'feat: add your feature'`)
4. Sube la rama (`git push origin feat/your-feature`)
5. Abre un Pull Request

## Despliegue

Después de subir código a la rama `main`, Cloudflare compila y despliega automáticamente sin intervención manual.

Para desplegar manualmente:

```bash
./deploy.sh
```

Este comando compila primero el frontend y luego utiliza Wrangler para desplegar tanto los recursos estáticos del frontend (mediante Cloudflare Assets) como la API del backend (mediante Cloudflare Workers) en la red perimetral de Cloudflare.

Para validar el contenido del despliegue sin publicarlo en producción:

```bash
./deploy.sh --dry-run
```

Cuando el backend no ha cambiado, puedes omitir la compilación del frontend:

```bash
./deploy.sh --skip-build
```

## Documentación

- [Documento de requisitos de negocio (BRD)](./docs/specs/BRD.md)
- [Documento de requisitos de producto (PRD)](./docs/specs/PRD.md)
- [Diseño de arquitectura del sistema](./docs/design/system/architecture.md)
- [Documentación de la API](./docs/api/)
- [Diseño de módulos funcionales](./docs/design/features/)

## Licencia

[Apache-2.0](./LICENSE)
