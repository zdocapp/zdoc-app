[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS es un sistema de almacenamiento de objetos distribuido de alto rendimiento desarrollado en Rust.</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">Primeros pasos</a>
  · <a href="https://docs.rustfs.com/">Documentación</a>
  · <a href="https://github.com/rustfs/rustfs/issues">Reportar errores</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">Discusiones</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS es un sistema de almacenamiento de objetos distribuido de alto rendimiento escrito en Rust, uno de los lenguajes de programación más apreciados del mundo. RustFS combina la simplicidad de MinIO con la seguridad de memoria y el rendimiento nativo de Rust. Ofrece amplia compatibilidad con la API S3 en las funciones admitidas, es completamente de código abierto y está optimizado para lagos de datos (data lakes), IA y cargas de trabajo de big data.

A diferencia de otros sistemas de almacenamiento, RustFS se publica bajo la licencia permisiva Apache 2.0, evitando las restricciones de AGPL. Con Rust como base, RustFS ofrece velocidad superior y capacidades distribuidas seguras para el almacenamiento de objetos de nueva generación.

## Características y estado

- **Alto rendimiento**: Desarrollado en Rust para garantizar la máxima velocidad y eficiencia de recursos.
- **Arquitectura distribuida**: Diseño escalable y tolerante a fallos adecuado para despliegues a gran escala.
- **Compatibilidad con S3**: Integración fluida con aplicaciones y herramientas compatibles con S3; la cobertura actual se detalla en la [matriz de compatibilidad S3](docs/architecture/s3-compatibility-matrix.md).
- **OpenStack Swift API**: Soporte nativo del protocolo Swift con autenticación Keystone.
- **Integración con OpenStack Keystone**: Soporte nativo para autenticación OpenStack Keystone mediante cabeceras `X-Auth-Token`.
- **Soporte para Data Lakes**: Optimizado para cargas de trabajo de big data e IA de alto rendimiento.
- **Código abierto**: Licenciado bajo Apache 2.0, fomentando contribuciones comunitarias y uso comercial sin restricciones.
- **Fácil de usar**: Diseñado con foco en la simplicidad para facilitar su despliegue y administración.

Leyenda de estado: ✅ Disponible — lanzado y cubierto por controles de CI; 🧪 Vista previa — disponible tras una opción de activación o con un alcance de compatibilidad acotado; 🧬 Alpha — funcionalidad temprana que puede cambiar.

| Característica                    | Estado        | Característica                     | Estado        |
| :-------------------------------- | :------------ | :--------------------------------- | :------------ |
| **Funciones principales S3**      | ✅ Disponible | **Modo distribuido**               | ✅ Disponible |
| **Subida / Descarga**             | ✅ Disponible | **Modo de nodo único**             | ✅ Disponible |
| **Versionado**                    | ✅ Disponible | **Protección contra bitrot**       | ✅ Disponible |
| **Object Lock (WORM)**            | ✅ Disponible | **Reparación y escáner**           | ✅ Disponible |
| **Cifrado del lado del servidor** | ✅ Disponible | **Expansión / retiro de pools**    | ✅ Disponible |
| **RustFS KMS**                    | ✅ Disponible | **Replicación de buckets**         | ✅ Disponible |
| **Gestión del ciclo de vida (ILM)** | ✅ Disponible | **Replicación entre sitios**     | ✅ Disponible |
| **ILM Tiering (S3 remoto)**       | ✅ Disponible | **Cuota de bucket**                | ✅ Disponible |
| **S3 Select**                     | ✅ Disponible | **Notificaciones de eventos**      | ✅ Disponible |
| **S3 Tables (Iceberg REST)**      | ✅ Disponible | **Registro de auditoría**        | ✅ Disponible |
| **IAM / Políticas**               | ✅ Disponible | **Logging y observabilidad**       | ✅ Disponible |
| **OIDC / SSO**                    | ✅ Disponible | **Consola web**                    | ✅ Disponible |
| **Autenticación Keystone**        | ✅ Disponible | **K8s Helm Charts**                | ✅ Disponible |
| **Swift API**                     | ✅ Disponible | **FTPS / WebDAV**                  | ✅ Disponible |
| **Multitenencia**                 | ✅ Disponible | **SFTP**                           | ✅ Disponible |
| **Migración de MinIO**            | ✅ Disponible | **Expansión sin tiempo de inactividad** | ✅ Disponible |
| **S3 sobre RDMA**                 | 🧬 Alpha      | **KV Bucket**                      | 🧬 Alpha     |
| **S3 Vector**                     | 🧬 Alpha      | **Erasure Code**                   | ✅ Disponible |
| **CLI nativa (rc)**               | ✅ Disponible |                                    |              |

Notas:

- **RustFS KMS**: Se admiten backends Vault (KV2 / Transit) y AWS KMS para producción. Los backends `Local` y `Static` son solo para desarrollo y pruebas. Consulta [propiedades de seguridad de backends KMS](docs/operations/kms-backend-security.md).
- **Swift API / SFTP**: características opcionales de Cargo (`--features swift`, `--features sftp` o `full`). FTPS y WebDAV están habilitados en la compilación predeterminada.
- **S3 Tables**: se distribuye como un Iceberg REST Catalog con cobertura automatizada de PyIceberg y DuckDB; otros motores y perfiles de proveedores tienen garantías acotadas recogidas en la [matriz de soporte de S3 Tables](docs/architecture/s3-tables-support-matrix.md).
- **Migración de MinIO**: las compilaciones predeterminadas leen archivos `xl.meta` sin cifrar de MinIO (meta_ver 1–3) e importan de forma unidireccional en `.rustfs.sys` los metadatos de buckets de `.minio.sys` y los registros IAM en texto plano o cifrados con credenciales root, fallando de forma segura (fail-closed) ante objetos cifrados por MinIO. Las compilaciones desde código fuente con `--features m-compatible` (ausente en `default`, `full` y binarios/imágenes de lanzamiento) leen además objetos con KMS estático integrado de MinIO (`SSE-S3` / `SSE-KMS` con clave maestra compartida), objetos `SSE-C` y registros IAM con KMS estático; los objetos sellados con KES / MinKMS no son compatibles en ninguna compilación. Consulta [interoperabilidad de formatos de archivo MinIO](docs/architecture/minio-file-format-compat.md).

## Rendimiento: RustFS frente a MinIO

**Entorno de pruebas de estrés:**

| Tipo    | Parámetro | Observación                                              |
| ------- | --------- | -------------------------------------------------------- |
| CPU     | 2 Core    | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| Memoria | 4GB       |                                                          |
| Red     | 15Gbps    |                                                          |
| Disco   | 40GB x 4  | IOPS 3800 / Disco                                        |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS frente a otros sistemas de almacenamiento de objetos

| Característica         | RustFS                                                                                                                                                 | Otros almacenamientos de objetos                                                           |
| :--------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **Experiencia de consola** | **Consola potente**<br>Interfaz de administración completa.                                                                                        | **Consola básica / limitada**<br>A menudo demasiado simple o sin funciones críticas.       |
| **Lenguaje y seguridad** | **Basado en Rust**<br>Seguridad de memoria por diseño.                                                                                               | **Basado en Go o C**<br>Posibles pausas del recolector de basura o fugas de memoria.       |
| **Soberanía de datos** | **Sin telemetría / cumplimiento total**<br>Protege frente a transferencias transfronterizas no autorizadas. Cumple con RGPD (UE/UK), CCPA (EE. UU.) y APPI (Japón). | **Riesgo potencial**<br>Posible exposición legal y telemetría de datos no deseada.         |
| **Licencia**           | **Apache 2.0 permisiva**<br>Amigable para empresas, sin cláusulas trampa.                                                                              | **AGPL v3 restrictiva**<br>Riesgo de trampas de licencia y contaminación de propiedad intelectual. |
| **Compatibilidad**     | **Núcleo compatible con S3**<br>Funciona con clientes S3 habituales, con cobertura documentada en la matriz de compatibilidad.                         | **Compatibilidad variable**<br>Puede carecer de soporte para proveedores locales o APIs específicas. |
| **Edge e IoT**         | **Sólido soporte Edge**<br>Ideal para dispositivos Edge seguros e innovadores.                                                                         | **Débil soporte Edge**<br>A menudo demasiado pesado para pasarelas Edge.                   |
| **Perfil de riesgo**   | **Mitigación de riesgos empresariales**<br>Derechos de PI claros y seguro para uso comercial.                                                          | **Riesgos legales**<br>Ambigüedad en propiedad intelectual y restricciones de uso.         |

## Mantente al día

Dale estrella a RustFS en GitHub y recibe notificaciones instantáneas de nuevos lanzamientos.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## Inicio rápido

> [!IMPORTANT]
> **Aviso sobre expansión de pools:**
>
> - Un despliegue de un solo nodo y un solo disco (SNSD) solo se admite como ruta local independiente. No puede expandirse en caliente ni añadirse como Pool. Para migrar a una topología multidisco, crea un nuevo despliegue y migra los datos a través de S3.
> - Mantén sin cambios los endpoints y el ancho del Erasure Set de un Pool multidisco existente; expande añadiendo un nuevo Pool. Con la expansión basada en puntos suspensivos (`...`), cada argumento de Pool debe contener una expresión con puntos suspensivos y expandirse al menos a dos endpoints de disco.
> - Se permiten Pools multidisco en un solo nodo y Pools multinodo con un disco por nodo, siempre que la geometría del Erasure Set y la configuración de EC sean válidas; su aceptación no garantiza tolerancia a fallos de host.
>
> Estas reglas de topología siguen a MinIO, pero la selección automática de paridad difiere entre ambos proyectos. Consulta [compatibilidad de disposición de pools y pruebas de regresión](docs/testing/pool-layout-compatibility.md) antes de expandir un despliegue.

Para empezar con RustFS, sigue estos pasos:

### 1. Instalación en un clic (Opción 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Inicio rápido con Docker (Opción 2)

El contenedor de RustFS se ejecuta como usuario no root `rustfs` (UID/GID `10001:10001`). Si montas directorios del host mediante bind-mount en Docker o Compose, cada ruta montada debe tener permisos de escritura para ese usuario; de lo contrario, el arranque puede fallar con errores de permiso denegado. Esto aplica a los directorios de datos, registros y certificados TLS cuando `RUSTFS_TLS_PATH` está habilitado.

**Actualización de un volumen de datos existente:** algunas imágenes anteriores se ejecutaban como root. Reemplazar la imagen no cambia la propiedad de los archivos montados. Antes de actualizar a una imagen no root, detén las instancias que usen el volumen, confirma las rutas reales de montaje en el host y el UID/GID en ejecución, y concede acceso a esa identidad sobre todos los directorios de datos y registros existentes. Para bind-mounts habituales de Docker con la identidad predeterminada, ejecuta `sudo chown -R 10001:10001 /actual/data /actual/logs` en el host. Repite esto para cada montaje de datos; no lo apliques de forma recursiva a directorios compartidos ajenos. Kubernetes, NFS, ACL y mapeos de UID rootless pueden requerir ajustes distintos de propiedad o control de acceso.

Al abrir un disco local, RustFS verifica la creación, escritura y eliminación de un pequeño archivo temporal en cada raíz de datos y en los directorios internos fijos de metadatos. Si una comprobación falla, el disco se rechaza según las reglas actuales de inicio y quórum y se registra el error del sistema de archivos; los diagnósticos de permisos en Unix incluyen el UID/GID en ejecución y el propietario de la ruta. Esto no es un escaneo recursivo de buckets u objetos existentes: los permisos también deben permitir acceder a su contenido. RustFS no cambia la propiedad automáticamente. Tras la migración, verifica subida, descarga y borrado en lugar de confiar únicamente en un endpoint de salud en verde.

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

Las imágenes oficiales de lanzamiento publicadas con el pipeline de lanzamiento actual están firmadas por digest con firma sin clave de Cosign e incluyen atestaciones de procedencia SLSA y SBOM de CycloneDX. Verifica el digest exacto de la imagen en las notas de lanzamiento antes de desplegar:

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

Consulta [verificación de lanzamientos](docs/operations/release-pipeline.md#verify-a-published-release) para ver los comandos de verificación de procedencia, SBOM y artefactos de lanzamiento.

Si utilizas [podman](https://github.com/containers/podman) en lugar de Docker, puedes instalar RustFS con el siguiente comando:

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

Si habilitas TLS con un directorio de certificados montado por bind-mount, prepáralo de la misma manera:

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

También puedes usar Docker Compose con el archivo `docker-compose-simple.yml` en el directorio raíz:

```bash
docker compose -f docker-compose-simple.yml up -d
```

Abre la Console local en `http://127.0.0.1:9001/rustfs/console/`. El navegador utiliza `http://127.0.0.1:9000` para S3 y STS. Usa `127.0.0.1` de forma coherente porque `localhost` es un origen de navegador distinto. El perfil `dev` en `docker-compose.yml` usa los puertos 9011 y 9010 para su instancia adicional. El perfil opcional `proxy` sirve S3, STS y los recursos de la Console. Usa el puerto de administración restringido para la Console completa y Admin V5.

Los ejemplos de Compose publican S3 en el host y vinculan la administración al loopback del host. Con `docker-compose-simple.yml`, `RUSTFS_CONSOLE_PORT` establece el puerto de administración del host mientras el contenedor sigue escuchando en 9001. Establece `RUSTFS_MANAGEMENT_HOST_IP` en una dirección privada explícita del host cuando un cliente de administración remoto necesite acceso. Un proxy en una red de contenedores restringida puede alcanzar `rustfs:9001` sin un mapeo de puerto de administración del host.

Para TLS o navegadores remotos, sobrescribe `RUSTFS_CONSOLE_S3_ENDPOINT` y `RUSTFS_CONSOLE_STS_ENDPOINT` con [URL accesibles desde el navegador](crates/config/README.md#browser-endpoints-for-the-embedded-console) y establece `RUSTFS_CORS_ALLOWED_ORIGINS` en el origen exacto de la Console, incluido cualquier puerto no predeterminado. Si un proxy de confianza del mismo origen ya enruta S3 y STS, establece las tres variables de Compose como cadenas vacías para desactivar los valores locales predeterminados.

El ejemplo de desmantelamiento publica la API S3 de RustFS en `http://127.0.0.1:9100` y la administración en `http://127.0.0.1:9101`. El ejemplo de observabilidad las publica en `http://127.0.0.1:9000` y `http://127.0.0.1:9001`. Ambos usan los puertos de contenedor 9000 y 9001. El [ejemplo de replicación entre sitios](.docker/test/site-replication/README.md#ports) mapea esos puertos de contenedor por separado para cada sitio.

Las imágenes de lanzamiento y de desarrollo desde código fuente anuncian solo el puerto S3 para publicación automática (`-P`). Publica la administración explícitamente con `-p 127.0.0.1:9001:9001` cuando el host necesite acceso. `RUSTFS_CONSOLE_ENABLE=false` desactiva la interfaz web mientras conserva el listener de administración. Con redes de host, establece `RUSTFS_CONSOLE_ADDRESS` en una dirección de loopback o privada del host porque el contenedor se vincula directamente en la red del host. Limita el acceso al puerto 9001 en redes de contenedores o Pod compartidas.

Recrea los contenedores con `compose up -d` después de cambiar una dirección o puerto publicados. Para revertir, restaura el digest de imagen y la configuración de Compose anteriores, y luego recrea los contenedores con los montajes de datos existentes.

Antes de ejecutar Compose con bind-mounts del host:

- Asegúrate de que cada ruta del host montada tenga permisos de escritura para `10001:10001`.
- Si habilitas TLS, asegúrate de que el montaje de certificados para `/opt/tls` también sea legible por `10001:10001`.
- Si igualar la propiedad en el host no resulta práctico, ejecuta en su lugar el servicio `rustfs` con `user: "<host-uid>:<host-gid>"`.
- `docker-compose-simple.yml` incluye un servicio `volume-permission-helper` para volúmenes con nombre. Para rutas bind-mount del host, `docker-compose-simple.yml` requiere que las prepares previamente.

De igual forma, puedes ejecutar el comando con podman:

```bash
podman compose -f docker-compose-simple.yml up -d
```

Inicio rápido de notificaciones por webhook (Docker):

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

Notas:
- `RUSTFS_NOTIFY_ENABLE=true` habilita el interruptor global del módulo de notificaciones.
- Para el ARN `arn:rustfs:sqs::primary:webhook`, utiliza variables de entorno específicas de instancia con `_PRIMARY`.
- Si se omite el directorio de cola, la imagen oficial mapea `/opt/rustfs/events` dentro del volumen persistente `/data`, de modo que el usuario en ejecución pueda escribir en él y los eventos pendientes sobrevivan a la recreación del contenedor. Sobrescribe `queue_dir` si usas otra disposición de despliegue, o define `RUSTFS_TARGET_STORE_DIR` para mover todas las colas predeterminadas; en Windows nativo el valor predeterminado es `%ProgramData%\RustFS`. Consulta [Target queue storage](docs/operations/target-queue-storage.md).
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` tiene el valor predeterminado `false`; habilitarlo omite la verificación del certificado TLS del webhook, permite ataques MITM y emite una advertencia al iniciar. Para CA privadas, usa preferiblemente `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY`.
- Desde `1.0.0-beta.11`, los endpoints de webhook en redes privadas o de contenedores (`Docker Compose service names`, `host.docker.internal`, direcciones RFC 1918) quedan bloqueados a menos que su origen exacto `scheme://host:port` figure en `RUSTFS_OUTBOUND_ALLOW_ORIGINS` (solo el origen, sin la ruta). Consulta [Política de conexiones salientes](docs/operations/outbound-connection-policy.md).

**NOTA**: Recomendamos revisar el archivo `docker-compose.yml` antes de ejecutarlo. Define varios servicios como Grafana, Prometheus y Jaeger, útiles para la observabilidad de RustFS. Si deseas iniciar contenedores de Redis o Nginx, puedes especificar los perfiles correspondientes.

### 3\. Compilar desde el código fuente (Opción 3) – Usuarios avanzados

Para desarrolladores que desean compilar imágenes Docker de RustFS desde el código fuente con soporte multiarquitectura:

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

El script `docker-buildx.sh` admite:

- **Compilaciones multiarquitectura**: `linux/amd64`, `linux/arm64`
- **Detección automática de versión**: Usa etiquetas de Git o hashes de commit
- **Flexibilidad de registro**: Compatible con Docker Hub, GitHub Container Registry, etc.
- **Optimización de compilación**: Incluye caché y compilaciones paralelas

También puedes usar objetivos de Make por comodidad:

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **Aviso (compilación cruzada en macOS)**: macOS mantiene `ulimit -n` por defecto en 256, por lo que `cargo zigbuild` o `./build-rustfs.sh --platform ...` pueden fallar con `ProcessFdQuotaExceeded` al compilar para Linux. El script intenta elevar el límite automáticamente, pero si sigues viendo la advertencia, ejecuta `ulimit -n 4096` (o superior) en tu shell antes de compilar.

### 4\. Desplegar con Helm Chart (Opción 4) – Cloud Native

Sigue las instrucciones del [Helm Chart README](https://charts.rustfs.com/) para instalar RustFS en un clúster de Kubernetes.

Para el ritmo del escáner, presupuestos de ciclo, cadencia de bitrot, estado de transiciones de ciclo de vida y ajuste de CPU en reposo para un solo nodo y un solo disco, consulta [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md). Para una validación reproducible de presión del escáner, consulta [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md). Para parámetros de timeout de disco en almacenamiento lento —incluido el margen de bloqueo de recorrido que rige `ListObjects` en prefijos grandes— consulta [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md).

### 5\. Nix Flake (Opción 5)

Si tienes [Nix con flakes habilitados](https://nixos.wiki/wiki/Flakes#Enable_flakes):

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

El flake también exporta un módulo de NixOS y el cliente `rc` de RustFS. El módulo del flake reemplaza al módulo integrado de RustFS para NixOS cuando ambos están disponibles.

Proporciona credenciales mediante archivos en tiempo de ejecución, por ejemplo con `sops-nix` o `agenix`, para mantener los secretos fuera del Nix store:

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

Instala el cliente compatible con S3 mediante `nix profile install github:rustfs/rustfs#rustfs-client` (el ejecutable se llama `rc`), o usa `inputs.rustfs.packages.${pkgs.system}.rustfs-client` en una configuración del sistema.

### 6\. X-CMD (Opción 6)

Si eres usuario de [x-cmd](https://www.x-cmd.com/install/rustfs):

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. Docker Swarm con el chart de SwarmCLI (Opción 7)

Sigue la [guía del chart SwarmCLI](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart) para ejecutar RustFS en Docker Swarm —como servicio de nodo único o como clúster distribuido con erasure coding y un peer por nodo— utilizando el [chart `rustfs` de SwarmCLI](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs) de código abierto. El chart guarda las credenciales root en Docker secrets y rechaza las claves predeterminadas `rustfsadmin`, actualiza y revierte como despliegues versionados, y puede exponer la API S3 por HTTPS mediante Traefik. Su consola permanece desactivada hasta que la habilites. El chart y [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) son mantenidos por Eldara Tech, no por el proyecto RustFS.

---

### Acceso a RustFS

1. **Abre la Console** en `http://127.0.0.1:9001/rustfs/console/` para los ejemplos de contenedores locales anteriores. Para otros despliegues, usa la URL de administración configurada.
    - Credenciales predeterminadas: `rustfsadmin` / `rustfsadmin`
2. **Crear un bucket**: Usa la consola para crear un nuevo bucket para tus objetos.
3. **Subir objetos**: Puedes subir archivos directamente desde la consola o usar APIs/clientes compatibles con S3 para interactuar con tu instancia de RustFS.

**NOTA**: Para acceder a la instancia de RustFS mediante `https`, consulta la [documentación de configuración TLS](https://docs.rustfs.com/integration/tls-configured).

### OIDC Roles Claim (Microsoft Entra ID)

RustFS admite mapear un claim OIDC con valores de rol dentro de la tubería de autorización existente. El ajuste `roles_claim` es **opcional**: si no se configura o está vacío, solo el claim `groups` contribuye a la autorización (igual que en versiones anteriores de RustFS). Para roles de aplicación de Microsoft Entra ID, establece `roles_claim=roles` para que tanto las comprobaciones de administrador de consola como las políticas IAM de buckets evalúen esos roles.

Ejemplo de configuración de entorno (roles claim opcional):

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

Ejemplo de condición de política (evalúa roles de aplicación directamente con `jwt:roles`; cuando `roles_claim` está configurado, RustFS también fusiona esos valores en `jwt:groups` para mantener compatibilidad con políticas anteriores):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## Documentación

Para consultar documentación detallada —incluidas opciones de configuración, referencias de API y uso avanzado— visita nuestra [Documentación](https://docs.rustfs.com).

## Obtener ayuda

Si tienes preguntas o necesitas asistencia:

- Consulta las [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) para dudas y soluciones habituales.
- Únete a nuestras [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) para hacer preguntas y compartir experiencias.
- Abre un issue en [GitHub Issues](https://github.com/rustfs/rustfs/issues) para informar errores o solicitar funciones.

## Enlaces

- [Documentación](https://docs.rustfs.com) - El manual que deberías leer
- [Changelog](https://github.com/rustfs/rustfs/releases) - Lo que cambiamos y corregimos
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - Chatea con la comunidad de RustFS

## Contacto

- **Errores**: [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **Negocios**: [hello@rustfs.com](mailto:hello@rustfs.com)
- **Empleo**: [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Canal de Slack**: [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **Contribuir**: [CONTRIBUTING.md](CONTRIBUTING.md)

## Colaboradores

RustFS es un proyecto impulsado por la comunidad y agradecemos todas las contribuciones. Visita la página de [Colaboradores](https://github.com/rustfs/rustfs/graphs/contributors) para ver a las personas increíbles que han ayudado a mejorar RustFS.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="Colaboradores de RustFS">
</picture>
</a>

## Historial de estrellas

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="Gráfico de historial de estrellas de RustFS">
</picture>

## Licencia

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** es una marca registrada de RustFS, Inc. Todas las demás marcas son propiedad de sus respectivos titulares.
