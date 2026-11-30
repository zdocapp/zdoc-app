# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Herramienta serverless para gestión de archivos y compartición de Markdown; admite agregación de múltiples almacenamientos, vista previa en línea de más de 30 formatos de archivo y montaje WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Demostración</a> •
  <a href="#-features">✨ Características</a> •
  <a href="#-deployment-guide">🚀 Guía de despliegue</a> •
  <a href="#-tech-stack">🔧 Stack tecnológico</a> •
  <a href="#-development">💻 Desarrollo</a> •
  <a href="#-license">📄 Licencia</a>
</p>

## 📸 Demostración

<table align="center">
  <tr>
    <td><img src="./images/image-1.png" width="400"/></td>
    <td><img src="./images/image-2.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-3.png" width="400"/></td>
    <td><img src="./images/image-4.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-5.png" width="400"/></td>
    <td><img src="./images/image-en1.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-mount1.png" width="400"/></td>
    <td><img src="./images/image-mount2.png" width="400"/></td>
  </tr>
</table>

## ✨ Características principales

### Arquitectura nativa de Cloudflare

- **Computación en el borde**: Basada en Cloudflare Workers, WorkFlow y base de datos D1, con más de 300 nodos globales para respuestas cercanas
- **Cero mantenimiento**: Sin gestión de servidores, escalado automático, facturación por solicitud
- **Despliegue integrado**: Frontend y backend empaquetados en el mismo Worker, ahorrando tiempo y esfuerzo
- **Despliegue separado**: Separación opcional entre frontend y backend, adaptable con flexibilidad a necesidades personales

### Soporte multialmacenamiento

- **Compatible con S3**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO, etc.
- **Integración con almacenamiento en la nube**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (solo lectura), etc.
- **Almacenamiento local**: El despliegue con Docker admite el sistema de archivos local
- **Subida inteligente**: Subida directa prefirmada en el frontend + subida en streaming + subida reanudable por fragmentos, con visualización de progreso en tiempo real para minimizar las limitaciones de CF
- **Vista previa de archivos**: Soporte de vista previa directa para más de 30 formatos (imágenes, vídeos, audio, PDF, Office, código, libros electrónicos, etc.); otros pueden previsualizarse mediante incrustación IFrame externa con [KKFileview](https://github.com/kekingcn/kkFileView)
- **Tareas programadas**: Soporte para tareas automatizadas como limpieza de sesiones de subida, sincronización de almacenamiento, reconstrucción del índice de búsqueda, etc.
- **Gestión unificada**: Configuración visual para múltiples almacenamientos, cambio flexible de las fuentes de almacenamiento predeterminadas

### Potente editor Markdown

- **Integración con Vditor**: Soporte para Markdown estilo GitHub, fórmulas matemáticas, diagramas de flujo y mapas mentales
- **Vista previa en tiempo real**: Experiencia de edición WYSIWYG
- **Exportación multiformato**: Exportación con un clic a PDF, HTML, PNG y Word
- **Compartición segura**: Protección por contraseña, tiempo de expiración y límites de número de accesos
- **Enlaces directos Raw**: Similar a GitHub Raw, adecuado para alojar archivos de configuración

### Soporte del protocolo WebDAV

- **Protocolo estándar**: Admite montaje como unidad de red con cualquier cliente WebDAV
- **Operaciones completas**: Creación de directorios, subida de archivos, eliminación, renombrado y movimiento
- **Control de permisos**: Autorización por clave API, control de acceso granular
- **Optimización de caché**: TTL configurable que reduce las solicitudes al origen

### Gestión flexible de permisos

- **Claves API**: Crea claves de lectura/escritura con múltiples permisos, vinculadas a rutas de almacenamiento específicas
- **Control temporal**: Periodo de validez personalizado, expiración automática y revocación manual
- **Autenticación JWT**: Sistema seguro de autenticación de administradores
- **Soporte PWA**: Se puede instalar como aplicación de escritorio y usar sin conexión

### Múltiples métodos de despliegue

- **Despliegue automático**: Despliegue con un clic mediante GitHub Actions, admite activación automática
- **Despliegue manual**: Despliegue mediante Wrangler CLI, flexible y controlable
- **Despliegue con Docker**: Imágenes de frontend y backend + arranque con un clic mediante Docker Compose
- **Multiplataforma**: Compatible con Cloudflare, Vercel, ClawCloud, HuggingFace, etc.

## 🚀 Guía de despliegue

### Requisitos previos

Antes de iniciar el despliegue, asegúrate de haber preparado lo siguiente:

- [ ] Cuenta de [Cloudflare](https://dash.cloudflare.com) (obligatoria)
- [ ] Si usas R2: Activar el servicio **Cloudflare R2** y crear un bucket (requiere método de pago)
- [ ] Si usas Vercel: Registrar una cuenta en [Vercel](https://vercel.com)
- [ ] Información de configuración para otros servicios de almacenamiento S3:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**El siguiente tutorial puede estar desactualizado. Para detalles específicos, consulta: [Documentación de despliegue en línea de Cloudpaste](https://doc.cloudpaste.qzz.io)**

<details>
<summary><b>👉 Ver guía completa de despliegue</b></summary>

### 📑 Tabla de contenidos

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Despliegue automatizado con Action

El uso de GitHub Actions permite el despliegue automático de tu aplicación tras hacer push del código. CloudPaste ofrece dos arquitecturas de despliegue para elegir.

### Selección de arquitectura de despliegue

#### 🔄 Despliegue unificado (recomendado)

**Frontend y backend desplegados en el mismo Cloudflare Worker**

✨ **Ventajas:**
- **Mismo origen (Same Origin)** - Sin problemas de CORS, configuración más sencilla
- **Menor costo** - Las solicitudes de navegación son gratuitas, ahorrando más del 60 % frente al despliegue separado
- **Despliegue más simple** - Despliega frontend y backend de una sola vez, sin gestionar múltiples servicios
- **Mejor rendimiento** - Frontend y backend en el mismo Worker, menor tiempo de respuesta

#### 🔀 Despliegue separado

**Backend desplegado en Cloudflare Workers, frontend desplegado en Cloudflare Pages**

✨ **Ventajas:**
- **Gestión flexible** - Despliegue independiente sin interferencias mutuas
- **Colaboración en equipo** - Frontend y backend pueden ser mantenidos por equipos distintos
- **Escalabilidad** - El frontend puede cambiar fácilmente a otras plataformas (p. ej., Vercel)

---

### Configurar el repositorio de GitHub

#### 1️⃣ Haz fork o clona el repositorio

Visita y haz fork del repositorio: [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ Configura los GitHub Secrets

Ve a la configuración de tu repositorio en GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Añade los siguientes Secrets:

| Nombre del Secret       | Requerido | Propósito                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Token de API de Cloudflare (requiere permisos de Workers, D1 y Pages)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | ID de cuenta de Cloudflare                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | Clave para cifrar datos sensibles (se generará automáticamente si no se proporciona)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | Token de GitHub para el panel de control de despliegue (necesario solo al usar el panel de control; de lo contrario, omitir) |

#### 3️⃣ Obtener el token de API de Cloudflare

**Obtener el token de API:**

1. Visita [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Haz clic en **Create Token**
3. Selecciona la plantilla **Edit Cloudflare Workers**
4. **Añade permisos adicionales**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (si usas despliegue separado)
5. Haz clic en **Continue to summary** → **Create Token**
6. **Copia el token** y guárdalo en GitHub Secrets

![D1 Permission](./images/D1.png)

**Obtener el Account ID:**

1. Visita [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Busca **Account ID** en la barra lateral derecha
3. Haz clic para copiarlo y guárdalo en GitHub Secrets

#### 4️⃣ (Opcional) Configurar el panel de control de despliegue

Si quieres usar el panel de control visual para gestionar los interruptores de autodespliegue, necesitas configuración adicional:

**Crear un GitHub Personal Access Token:**

1. Visita [GitHub Token Settings](https://github.com/settings/tokens)
2. Haz clic en **Generate new token** → **Generate new token (classic)**
3. Define el nombre del token (p. ej., `CloudPaste Deployment Control`)
4. Selecciona permisos:
    - ✅ **repo** (Acceso completo al repositorio)
    - ✅ **workflow** (Permisos de workflow)
5. Haz clic en **Generate token**
6. Copia el token y guárdalo como Secret `ACTIONS_VAR_TOKEN`

**Uso del panel de control:**

1. Ve a la pestaña **Actions** del repositorio
2. En la lista de workflows de la izquierda, haz clic en **🎛️ Deployment Control Panel**
3. Haz clic en **Run workflow** → **Run workflow** a la derecha
4. En la ventana emergente, selecciona el método de despliegue a habilitar/deshabilitar
5. Haz clic en **Run workflow** para aplicar la configuración
6. Tras actualizar el estado del interruptor, el panel de control activará automáticamente una vez el workflow de despliegue correspondiente (si realmente despliega o no lo decide el estado actual del interruptor)

---

### 🔄 Tutorial de despliegue unificado (recomendado)

#### Pasos de despliegue

1️⃣ **Configura los GitHub Secrets** (consulta la sección de configuración anterior)

2️⃣ **Activa el workflow de despliegue**

Método 1: Activación manual (recomendado para el primer despliegue)

- Ve a la pestaña **Actions** del repositorio
- Haz clic en **Deploy SPA CF Workers[一体化部署]** a la izquierda
- Haz clic en **Run workflow** a la derecha → selecciona la rama `main` → **Run workflow**

Método 2: Activación automática

- Usa el panel de control de despliegue para habilitar **SPA Unified Auto Deploy**
- A partir de ese momento, el despliegue se activará automáticamente al hacer push de código al directorio `frontend/` o `backend/` en la rama `main`

> Nota: Cuando ejecutas manualmente **Deploy SPA CF Workers[一体化部署]** desde la página de Actions, **siempre desplegará una vez sin importar el interruptor de autodespliegue**. El comportamiento automático (activado por push o por el panel de control) sigue controlado por el interruptor `SPA_DEPLOY`.

3️⃣ **Espera a que finalice el despliegue**

El proceso de despliegue tarda unos 3–5 minutos. El workflow completará automáticamente los siguientes pasos:

- ✅ Compilar los recursos estáticos del frontend
- ✅ Instalar dependencias del backend
- ✅ Crear/verificar la base de datos D1
- ✅ Inicializar el esquema de la base de datos
- ✅ Configurar el secreto de cifrado
- ✅ Desplegar en Cloudflare Workers

4️⃣ **Obtener la URL de despliegue**

Tras un despliegue exitoso, verás una salida similar a esta en el registro de Actions:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

¡Tu CloudPaste se ha desplegado correctamente! Visita la URL anterior para usarlo.

#### Despliegue completado

**Visita tu aplicación:** `https://cloudpaste-spa.your-account.workers.dev`

**Configuración posterior al despliegue:**

1. La base de datos se inicializará automáticamente en la primera visita
2. Inicia sesión con la cuenta de administrador predeterminada:
    - Nombre de usuario: `admin`
    - Contraseña: `admin123`
3. **⚠️ Importante: ¡Cambia la contraseña de administrador predeterminada de inmediato!**
4. Configura tu servicio de almacenamiento compatible con S3 en el panel de administración
5. (Opcional) Vincula un dominio personalizado en el panel de Cloudflare

**Resumen de ventajas:**
- ✅ Mismo origen para frontend y backend, sin problemas de CORS
- ✅ Las solicitudes de navegación son gratuitas, reduciendo costos en más de un 60 %
- ✅ Despliegue de una sola vez, gestión sencilla

---

### 🔀 Tutorial de despliegue separado

Si eliges el despliegue separado, sigue estos pasos:

#### Despliegue del backend

1️⃣ **Configura los GitHub Secrets** (consulta la sección de configuración anterior)

2️⃣ **Activa el despliegue del backend**

Método 1: Activación manual

- Ve a la pestaña **Actions** del repositorio
- Haz clic en **Deploy Backend CF Workers[Worker后端分离部署]** a la izquierda
- Haz clic en **Run workflow** → **Run workflow**

Método 2: Activación automática

- Usa el panel de control de despliegue para habilitar **Backend Separated Auto Deploy**
- El despliegue se activará automáticamente al hacer push de código del directorio `backend/`

3️⃣ **Espera a que finalice el despliegue**

El workflow completará automáticamente:

- ✅ Crear/verificar la base de datos D1
- ✅ Inicializar el esquema de la base de datos
- ✅ Configurar el secreto de cifrado
- ✅ Desplegar el Worker en Cloudflare

4️⃣ **Anota la URL del backend**

Tras un despliegue exitoso, anota la URL de tu Worker de backend:
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Importante: ¡Recuerda tu dominio de backend, lo necesitarás para el despliegue del frontend!</span>**

#### Despliegue del frontend

##### Cloudflare Pages

1️⃣ **Activa el despliegue del frontend**

Método 1: Activación manual

- Ve a la pestaña **Actions** del repositorio
- Haz clic en **Deploy Frontend CF Pages[Pages前端分离部署]** a la izquierda
- Haz clic en **Run workflow** → **Run workflow**

Método 2: Activación automática

- Usa el panel de control de despliegue para habilitar **Frontend Separated Auto Deploy**
- El despliegue se activará automáticamente al hacer push de código del directorio `frontend/`

> Nota: Cuando ejecutas manualmente los workflows de despliegue **Backend** o **Frontend** desde la página de Actions, **siempre desplegarán una vez sin importar el interruptor de autodespliegue**. El comportamiento automático está controlado por los interruptores `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Configura las variables de entorno**

**Paso obligatorio: Tras el despliegue del frontend, ¡debes configurar manualmente la dirección del backend!**

1. Inicia sesión en [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Ve a **Pages** → **cloudpaste-frontend**
3. Haz clic en **Settings** → **Environment variables**
4. Añade la variable de entorno:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: Tu URL del Worker de backend (p. ej., `https://cloudpaste-backend.your-account.workers.dev`)
    - **Nota**: Sin `/` final; se recomienda dominio personalizado

**<span style="color:red">⚠️ Debes introducir el dominio completo del backend, formato: https://xxxx.com</span>**

3️⃣ **Vuelve a desplegar el frontend**

**Importante: Tras configurar las variables de entorno, ¡debes volver a ejecutar el workflow del frontend!**

- Vuelve a GitHub Actions
- Activa manualmente de nuevo el workflow **Deploy Frontend CF Pages**
- Esto es necesario para cargar la configuración del dominio del backend

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Accede a la aplicación**

URL de despliegue del frontend: `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ Sigue estrictamente los pasos; de lo contrario, fallará la carga del dominio del backend!</span>**

##### Vercel (alternativa)

Pasos de despliegue en Vercel:

1. Importa el proyecto de GitHub en Vercel tras hacer fork
2. Configura los parámetros de despliegue:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Configura las variables de entorno:
    - Name: `VITE_BACKEND_URL`
    - Value: Tu URL del Worker de backend
4. Haz clic en el botón **Deploy** para desplegar

**☝️ Elige Cloudflare Pages o Vercel**

**<span style="color:red">⚠️ Aviso de seguridad: Por favor, cambia de inmediato la contraseña de administrador predeterminada tras inicializar el sistema (usuario: admin, contraseña: admin123).</span>**

---

## Despliegue manual

CloudPaste admite dos métodos de despliegue manual: despliegue unificado (recomendado) y despliegue separado.

### 🔄 Despliegue manual unificado (recomendado)

El despliegue unificado despliega tanto frontend como backend en el mismo Cloudflare Worker, ofreciendo una configuración más sencilla y menor costo.

#### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### Paso 2: Compilar el frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

**Verifica la salida de compilación:** Asegúrate de que exista el directorio `frontend/dist` y contenga `index.html`

#### Paso 3: Configurar el backend

```bash
cd backend
npm install
npx wrangler login
```

#### Paso 4: Crear la base de datos D1

```bash
npx wrangler d1 create cloudpaste-db
```

Anota el `database_id` de la salida (p. ej., `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Paso 5: Inicializar la base de datos

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### Paso 6: Configurar `wrangler.spa.toml`

Edita el archivo `backend/wrangler.spa.toml` y modifica el ID de la base de datos:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Paso 7: Desplegar en Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Tras un despliegue exitoso, verás la URL de tu aplicación:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### ¡Despliegue completado!

**Visita tu aplicación:** Abre la URL anterior para usar CloudPaste

**Configuración posterior al despliegue:**
1. La base de datos se inicializará automáticamente en la primera visita
2. Inicia sesión con la cuenta de administrador predeterminada (usuario: `admin`, contraseña: `admin123`)
3. **⚠️ ¡Cambia la contraseña de administrador predeterminada de inmediato!**
4. Configura el servicio de almacenamiento compatible con S3 en el panel de administración
5. (Opcional) Vincula un dominio personalizado en Cloudflare Dashboard

**<span style="color:red">⚠️ Aviso de seguridad: Por favor, cambia de inmediato la contraseña de administrador predeterminada tras inicializar el sistema.</span>**

---

### 🔀 Despliegue manual separado

Si necesitas desplegar y gestionar frontend y backend de forma independiente, puedes elegir el método de despliegue separado.

#### Despliegue manual del backend

1. Clona el repositorio

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
```

2. Instala dependencias

   ```bash
   npm install
   ```

3. Inicia sesión en Cloudflare

   ```bash
   npx wrangler login
   ```

4. Crea la base de datos D1

   ```bash
   npx wrangler d1 create cloudpaste-db
   ```

   Anota el ID de la base de datos de la salida.

5. Modifica la configuración de `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Despliega el Worker

   ```bash
   npx wrangler deploy
   ```

   Anota la URL de la salida; esta es tu dirección de API del backend.

7. Inicializa la base de datos (automático)
   Visita la URL de tu Worker para activar la inicialización:

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Importante: ¡Recuerda tu dominio de backend, lo necesitarás para el despliegue del frontend!</span>**

#### Despliegue manual del frontend

#### Cloudflare Pages

1. Prepara el código del frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Configura las variables de entorno
   Crea o modifica el archivo `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Compila el proyecto frontend

   ```bash
   npm run build
   ```

   [¡Ten cuidado al compilar!!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Despliega en Cloudflare Pages

   **Método 1**: Mediante Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **Método 2**: Mediante Cloudflare Dashboard

    1. Inicia sesión en [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Selecciona "Pages"
    3. Haz clic en "Create a project" → "Direct Upload"
    4. Sube los archivos del directorio `dist`
    5. Establece el nombre del proyecto (p. ej., "cloudpaste-frontend")
    6. Haz clic en "Save and Deploy"

#### Vercel

1. Prepara el código del frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Instala e inicia sesión en Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Configura las variables de entorno, igual que para Cloudflare Pages
4. Compila y despliega

   ```bash
   vercel --prod
   ```

   Sigue las indicaciones para configurar el proyecto.

---

## Tutorial de despliegue de CloudPaste en ClawCloud

#### 10 GB de tráfico gratuito al mes, apto solo para uso ligero

###### Paso 1:

Enlace de registro: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (sin #AFF)
No requiere tarjeta de crédito; siempre que la fecha de registro de tu cuenta de GitHub tenga más de 180 días, obtienes 5 $ de crédito cada mes.

###### Paso 2:

Tras registrarte, haz clic en APP Launchpad en la página principal y luego haz clic en create app en la esquina superior derecha

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Paso 3:

Primero despliega el backend, como se muestra en la figura (solo como referencia):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

El almacenamiento de datos del backend está aquí:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Paso 4:

Luego el frontend, como se muestra en la figura (solo como referencia):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### El despliegue está completo y listo para usar; se pueden configurar nombres de dominio personalizados según sea necesario

</details>

<details>
<summary><b>👉 Guía de despliegue con Docker</b></summary>

### 📑 Tabla de contenidos

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Despliegue mediante línea de comandos de Docker

### Despliegue Docker del backend

El backend de CloudPaste puede desplegarse rápidamente usando la imagen oficial de Docker.

1. Crea el directorio de almacenamiento de datos

   ```bash
   mkdir -p sql_data
   ```

2. Ejecuta el contenedor del backend

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   Anota la URL de despliegue (p. ej., `http://your-server-ip:8787`), que será necesaria para el despliegue del frontend.

**<span style="color:red">⚠️ Consejo de seguridad: Asegúrate de personalizar ENCRYPTION_SECRET y mantenerlo a salvo, ya que esta clave se usa para cifrar datos sensibles.</span>**

### Despliegue Docker del frontend

El frontend usa Nginx para servir y configura la dirección de la API del backend al iniciar.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ Nota: BACKEND_URL debe incluir la URL completa (incluido el protocolo http:// o https://)</span>**
**<span style="color:red">⚠️ Recordatorio de seguridad: Por favor, cambia de inmediato la contraseña de administrador predeterminada tras inicializar el sistema (Usuario: admin, Contraseña: admin123).</span>**

### Actualización de imagen Docker

Cuando se publique una nueva versión del proyecto, puedes actualizar tu despliegue Docker siguiendo estos pasos:

1. Descarga las imágenes más recientes

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. Detén y elimina los contenedores antiguos

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. Inicia nuevos contenedores usando los mismos comandos run anteriores (conservando el directorio de datos y la configuración)

## Despliegue en un clic con Docker Compose

Usar Docker Compose te permite desplegar los servicios de frontend y backend con un clic, siendo el método más sencillo recomendado.

1. Crea un archivo `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: dragon730/cloudpaste-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudpaste-network
    restart: unless-stopped

  backend:
    image: dragon730/cloudpaste-backend:latest
    environment:
      - NODE_ENV=production
      - PORT=8787
      - ENCRYPTION_SECRET=custom-key # Please modify this to your own security key
      - TASK_WORKER_POOL_SIZE=2
    volumes:
      - ./sql_data:/data # Data persistence
    ports:
      - "8787:8787" #"127.0.0.1:8787:8787"
    networks:
      - cloudpaste-network
    restart: unless-stopped

networks:
  cloudpaste-network:
    driver: bridge
```

2. Inicia los servicios

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Recordatorio de seguridad: Por favor, cambia de inmediato la contraseña de administrador predeterminada tras inicializar el sistema (Usuario: admin, Contraseña: admin123).</span>**

3. Accede a los servicios

Frontend: `http://your-server-ip:80`
Backend: `http://your-server-ip:8787`

### Actualización de Docker Compose

Cuando necesites actualizar a una nueva versión:

1. Descarga las imágenes más recientes

   ```bash
   docker-compose pull
   ```

2. Recrea los contenedores usando las nuevas imágenes (conservando los volúmenes de datos)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Consejo: Si hay cambios de configuración, es posible que necesites hacer copia de seguridad de los datos y modificar el archivo docker-compose.yml</span>**

### Ejemplo de proxy inverso Nginx

```nginx
server {
    listen 443 ssl;
    server_name paste.yourdomain.com;  # Replace with your domain name

    # SSL certificate configuration
    ssl_certificate     /path/to/cert.pem;  # Replace with certificate path
    ssl_certificate_key /path/to/key.pem;   # Replace with key path

    # Frontend proxy configuration
    location / {
        proxy_pass http://localhost:80;  # Docker frontend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Backend API proxy configuration
    location /api {
        proxy_pass http://localhost:8787;  # Docker backend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        client_max_body_size 0;

        # WebSocket support (if needed)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # WebDAV Configuration
    location /dav {
        proxy_pass http://localhost:8787/dav;  # Points to your backend service

        # WebDAV necessary headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebDAV method support
        proxy_pass_request_headers on;

        # Support all WebDAV methods
        proxy_method $request_method;

        # Necessary header processing
        proxy_set_header Destination $http_destination;
        proxy_set_header Overwrite $http_overwrite;

        # Handle large files
        client_max_body_size 0;

        # Timeout settings
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;
    }
}
```

**<span style="color:red">⚠️ Consejo de seguridad: Se recomienda configurar HTTPS y un proxy inverso (como Nginx) para mejorar la seguridad.</span>**

</details>

<details>
<summary><b>👉 Guía de configuración Cross-Origin de S3</b></summary>

## Obtención de API de R2 y configuración Cross-Origin

1. Inicia sesión en Cloudflare Dashboard
2. Haz clic en R2 Storage y crea un bucket.
3. Crea un token de API
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Guarda todos los datos tras la creación; los necesitarás más adelante
5. Configura las reglas cross-origin: haz clic en el bucket correspondiente, haz clic en Settings y edita la política CORS como se muestra abajo:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://replace-with-your-frontend-domain"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## Obtención de API de B2 y configuración Cross-Origin

1. Si no tienes cuenta de B2, [regístrate](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) primero y luego crea un bucket.
   ![B2账号注册](./images/B2/B2-1.png)
2. Haz clic en Application Key en la barra lateral, haz clic en Create Key y sigue la ilustración.
   ![B2key](./images/B2/B2-2.png)
3. Configura el cross-origin de B2; la configuración cross-origin de B2 es más compleja, toma nota
   ![B2cors](./images/B2/B2-3.png)
4. Puedes probar primero las opciones 1 o 2, ir a la página de subida y comprobar si puedes subir archivos. Si la consola F12 muestra errores de cross-origin, usa la opción 3. Para una solución permanente, usa directamente la opción 3.

   ![B21](./images/B2/B2-4.png)

Respecto a la configuración de la opción 3, dado que el panel no permite configurarla, debes configurarla manualmente [descargando la herramienta B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Para más detalles, consulta: "https://docs.cloudreve.org/zh/usage/storage/b2".

Tras descargar, en el directorio de descarga correspondiente en CMD, introduce los siguientes comandos:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Configuración en Windows, usa ".\b2-windows.exe xxx",
Python CLI sería similar:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Reemplaza <bucketName> por el nombre de tu bucket. Para `allowedOrigins` en la concesión cross-origin, puedes configurar según tus necesidades; aquí permite todo.

5. Configuración cross-origin completada

## Acceso API de MinIO y configuración Cross-Origin

1. **Desplegar servidor MinIO**

   Usa la siguiente configuración de Docker Compose (referencia) para desplegar MinIO rápidamente:

   ```yaml
   version: "3"

   services:
     minio:
       image: minio/minio:RELEASE.2025-02-18T16-25-55Z
       container_name: minio-server
       command: server /data --console-address :9001 --address :9000
       environment:
         - MINIO_ROOT_USER=minioadmin # Admin username
         - MINIO_ROOT_PASSWORD=minioadmin # Admin password
         - MINIO_BROWSER=on
         - MINIO_SERVER_URL=https://minio.example.com # S3 API access URL
         - MINIO_BROWSER_REDIRECT_URL=https://console.example.com # Console access URL
       ports:
         - "9000:9000" # S3 API port
         - "9001:9001" # Console port
       volumes:
         - ./data:/data
         - ./certs:/root/.minio/certs # SSL certificates (if needed)
       restart: always
   ```

   Ejecuta `docker-compose up -d` para iniciar el servicio.

2. **Configurar proxy inverso (referencia)**

   Para garantizar que MinIO funcione correctamente, especialmente la vista previa de archivos, configura bien el proxy inverso. Ajustes recomendados para OpenResty/Nginx:

   **Proxy inverso de la API S3 de MinIO (minio.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # HTTP optimization
       proxy_http_version 1.1;
       proxy_set_header Connection "";  # Enable HTTP/1.1 keepalive

       # Critical: Resolve 403 errors & preview issues
       proxy_cache off;
       proxy_buffering off;
       proxy_request_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

   **Proxy inverso de la consola de MinIO (console.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9001;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # WebSocket support
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";

       # Critical settings
       proxy_cache off;
       proxy_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

3. **Acceder a la consola para crear Buckets y Access Keys**

   Para una configuración detallada, consulta la documentación oficial:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Configuración adicional (opcional)**

   Allowed origins debe incluir tu dominio de frontend.  
   ![minio-2](./images/minio-2.png)

5. **Configurar MinIO en CloudPaste**

    - Inicia sesión en el panel de administración de CloudPaste
    - Ve a "S3 Storage Settings" → "Add Storage Configuration"
    - Selecciona "Other S3-compatible service" como proveedor
    - Introduce los detalles:
        - Name: Nombre personalizado
        - Endpoint URL: URL del servicio MinIO (p. ej., `https://minio.example.com`)
        - Bucket Name: Bucket creado previamente
        - Access Key ID: Tu Access Key
        - Secret Key: Tu Secret Key
        - Region: Dejar vacío
        - Path-Style Access: ¡DEBE HABILITARSE!
    - Haz clic en "Test Connection" para verificar
    - Guarda los ajustes

6. **Solución de problemas**

    - **Nota**: Si usas la CDN de Cloudflare, es posible que debas añadir `proxy_set_header Accept-Encoding "identity"`, y hay que tener en cuenta problemas de caché. Se recomienda usar solo resolución DNS.
    - **Error 403**: Asegúrate de que el proxy inverso incluya `proxy_cache off` y `proxy_buffering off`
    - **Problemas de vista previa**: Verifica que `MINIO_SERVER_URL` y `MINIO_BROWSER_REDIRECT_URL` estén correctamente definidos
    - **Fallos de subida**: Revisa la configuración CORS; allowed origins debe incluir el dominio del frontend
    - **Consola inaccesible**: Verifica la configuración WebSocket, especialmente `Connection "upgrade"`

## Próximamente más configuraciones relacionadas con S3......

</details>

<details>
<summary><b>👉 Guía de configuración de WebDAV</b></summary>

## Guía de configuración y uso de WebDAV

CloudPaste ofrece soporte sencillo para el protocolo WebDAV, permitiéndote montar espacios de almacenamiento como unidades de red para acceder y gestionar archivos cómodamente directamente desde exploradores de archivos.

### Información básica del servicio WebDAV

- **URL base de WebDAV**: `https://your-backend-domain/dav`
- **Métodos de autenticación compatibles**:
    - Autenticación básica (usuario+contraseña)
- **Tipos de permisos compatibles**:
    - Cuentas de administrador - Permisos completos de operación
    - Claves API - Requiere permiso de montaje habilitado (mount_permission)

### Configuración de permisos

#### 1. Acceso con cuenta de administrador

Usa la cuenta y contraseña de administrador para acceder directamente al servicio WebDAV:

- **Nombre de usuario**: Usuario administrador
- **Contraseña**: Contraseña del administrador

#### 2. Acceso con clave API (recomendado)

Para un método de acceso más seguro, se recomienda crear una clave API dedicada:

1. Inicia sesión en la interfaz de gestión
2. Ve a "API Key Management"
3. Crea una nueva clave API y **asegúrate de habilitar "Mount Permission"**
4. Modo de uso:
    - **Nombre de usuario**: Valor de la clave API
    - **Contraseña**: El mismo valor de la clave API que el nombre de usuario

### Configuración de proxy inverso NGINX

Si usas NGINX como proxy inverso, debes añadir una configuración WebDAV específica para asegurar que todos los métodos WebDAV funcionen correctamente:

```nginx
# WebDAV Configuration
location /dav {
    proxy_pass http://localhost:8787;  # Points to your backend service

    # WebDAV necessary headers
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    # WebDAV method support
    proxy_pass_request_headers on;

    # Support all WebDAV methods
    proxy_method $request_method;

    # Necessary header processing
    proxy_set_header Destination $http_destination;
    proxy_set_header Overwrite $http_overwrite;

    # Handle large files
    client_max_body_size 0;

    # Timeout settings
    proxy_connect_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_read_timeout 3600s;
}
```

### Problemas comunes y soluciones

1. **Problemas de conexión**:

    - Confirma que el formato de la URL de WebDAV sea correcto
    - Verifica que las credenciales de autenticación sean válidas
    - Comprueba si la clave API tiene permiso de montaje

2. **Errores de permisos**:

    - Confirma que la cuenta tenga los permisos requeridos
    - Las cuentas de administrador deben tener permisos completos
    - Las claves API necesitan tener el permiso de montaje habilitado específicamente

3. **⚠️⚠️ Problemas de subida WebDAV**:

    - El tamaño de subida para WebDAV desplegado mediante Workers puede estar limitado por las restricciones de la CDN de CF a alrededor de 100 MB, provocando un error 413.
    - Para despliegues Docker, solo presta atención a la configuración del proxy nginx; cualquier modo de subida es aceptable

</details>

## 🔧 Stack tecnológico

### Frontend

- **Framework**: Vue.js 3 + Vite
- **Estilos**: TailwindCSS
- **Editor**: Vditor
- **Internacionalización**: Vue-i18n
- **Gráficos**: Chart.js + Vue-chartjs

### Backend

- **Entorno de ejecución**: Cloudflare Workers
- **Framework**: Hono
- **Base de datos**: Cloudflare D1 (SQLite)
- **Almacenamiento**: Múltiples servicios compatibles con S3 (soporta R2, B2, AWS S3)
- **Autenticación**: Tokens JWT + claves API

## 💻 Desarrollo

### Documentación de API

[Documentación de API](Api-doc.md)

[Documentación de API de subida directa de archivos al servidor](Api-s3_direct.md) - Descripción detallada de la interfaz de subida directa de archivos al servidor

### Configuración de desarrollo local

1. **Clonar el repositorio del proyecto**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **Configuración del backend**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **Configuración del frontend**

   ```bash
   cd frontend
   npm install
   ```

4. **Configurar variables de entorno**

    - En el directorio `backend`, crea un archivo `wrangler.toml` para definir las variables de entorno de desarrollo
    - En el directorio `frontend`, configura el archivo `.env.development` para definir las variables de entorno del frontend

5. **Iniciar servidores de desarrollo**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### Estructura del proyecto

```
CloudPaste/
├── frontend/                         # Frontend Vite + Vue 3 SPA
│   ├── src/
│   │   ├── api/                      # HTTP client & API services (no domain semantics)
│   │   ├── modules/                  # Domain modules layer (by business area)
│   │   │   ├── paste/                # Text sharing (editor / public view / admin)
│   │   │   ├── fileshare/            # File sharing (public page / admin)
│   │   │   ├── fs/                   # Mounted file system explorer (MountExplorer)
│   │   │   ├── upload/               # Upload controller & upload views
│   │   │   ├── storage-core/         # Storage drivers & Uppy wiring (low-level abstraction)
│   │   │   ├── security/             # Frontend auth bridge & Authorization header helpers
│   │   │   ├── pwa-offline/          # PWA offline queue & state
│   │   │   └── admin/                # Admin panel (dashboard / settings / key management, etc.)
│   │   ├── components/               # Reusable, cross-module UI components (no module imports)
│   │   ├── composables/              # Shared composition APIs (file-system / preview / upload, etc.)
│   │   ├── stores/                   # Pinia stores (auth / fileSystem / siteConfig, etc.)
│   │   ├── router/                   # Vue Router configuration (single entry for all views)
│   │   ├── pwa/                      # PWA state & installation prompts
│   │   ├── utils/                    # Utilities (clipboard / time / file icons, etc.)
│   │   ├── styles/                   # Global styles & Tailwind config entry
│   │   └── assets/                   # Static assets
│   ├── eslint.config.cjs             # Frontend ESLint config (including import boundaries)
│   ├── vite.config.js                # Vite build configuration
│   └── package.json
├── backend/                          # Backend (Cloudflare Workers / Docker runtime)
│   ├── src/
│   │   ├── routes/                   # HTTP routing layer (fs / files / pastes / admin / system, etc.)
│   │   │   ├── fs/                   # Mount FS APIs (list / read / write / search / share)
│   │   │   ├── files/                # File sharing APIs (public / protected)
│   │   │   ├── pastes/               # Text sharing APIs (public / protected)
│   │   │   ├── adminRoutes.js        # Generic admin routes
│   │   │   ├── apiKeyRoutes.js       # API key management routes
│   │   │   ├── mountRoutes.js        # Mount configuration routes
│   │   │   ├── systemRoutes.js       # System settings & dashboard stats
│   │   │   └── fsRoutes.js           # Unified FS entry aggregation
│   │   ├── services/                 # Domain services (pastes / files / system / apiKey, etc.)
│   │   ├── security/                 # Auth + authorization (AuthService / securityContext / authorize / policies)
│   │   ├── webdav/                   # WebDAV implementation & path handling
│   │   ├── storage/                  # Storage abstraction (S3 drivers, mount manager, file system ops)
│   │   ├── repositories/             # Data access layer (D1 + SQLite repositories)
│   │   ├── cache/                    # Cache & invalidation (mainly FS)
│   │   ├── constants/                # Constants (ApiStatus / Permission / DbTables / UserType, etc.)
│   │   ├── http/                     # Unified error types & response helpers
│   │   └── utils/                    # Utilities (common / crypto / environment, etc.)
│   ├── schema.sql                    # D1 / SQLite schema bootstrap
│   ├── wrangler.toml                 # Cloudflare Workers / D1 configuration
│   └── package.json
├── docs/                             # Architecture & design docs
│   ├── frontend-architecture-implementation.md    # Frontend layering & modules/* design
│   ├── frontend-architecture-optimization-plan.md # Frontend optimization plan (Phase 2/3)
│   ├── auth-permissions-design.md                # Auth & permissions system design
│   └── backend-error-handling-refactor.md        # Backend error handling refactor design
├── docker/                           # Docker & Compose deployment configs
├── images/                           # Screenshots used in README
├── Api-doc.md                        # API overview
├── Api-s3_direct.md                  # S3 direct upload API docs
└── README.md                         # Main project README
```

### Compilación personalizada de Docker

Si deseas personalizar las imágenes Docker o depurar durante el desarrollo, puedes seguir estos pasos para compilar manualmente:

1. **Compilar imagen del backend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudpaste-backend:custom
   ```

2. **Compilar imagen del frontend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
   ```

3. **Docker Compose para entorno de desarrollo**

   Crea un archivo `docker-compose.dev.yml`:

   ```yaml
   version: "3.8"

   services:
     frontend:
       build:
         context: .
         dockerfile: docker/frontend/Dockerfile
       environment:
         - BACKEND_URL=http://backend:8787
       ports:
         - "80:80"
       depends_on:
         - backend

     backend:
       build:
         context: .
         dockerfile: docker/backend/Dockerfile
       environment:
         - NODE_ENV=development
         - RUNTIME_ENV=docker
         - PORT=8787
         - ENCRYPTION_SECRET=dev_secret_key
       volumes:
         - ./sql_data:/data
       ports:
         - "8787:8787"
   ```

   Inicia el entorno de desarrollo:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Licencia

Apache License 2.0

Este proyecto está licenciado bajo la Apache License 2.0 - consulta el archivo [LICENSE](LICENSE) para más detalles.

## ❤️ Contribución
- **Patrocinio**: Mantener el proyecto no es fácil. Si te gusta este proyecto, puedes dar un poco de ánimo al autor. Cada muestra de apoyo es la motivación para seguir adelante~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **Patrocinadores**: ¡¡Un enorme agradecimiento a los siguientes patrocinadores por su apoyo a este proyecto!!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **Colaboradores**: ¡Gracias a los siguientes colaboradores por su desinteresada aportación a este proyecto!

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**Si crees que el proyecto es bueno, espero que puedas darle una estrella gratis ✨✨, ¡Muchas gracias!**
