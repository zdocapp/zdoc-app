<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/wlt) | 
[English](https://zdoc.app/en/gaoyifan/wlt) | 
[Español](https://zdoc.app/es/gaoyifan/wlt) | 
[français](https://zdoc.app/fr/gaoyifan/wlt) | 
[日本語](https://zdoc.app/ja/gaoyifan/wlt) | 
[한국어](https://zdoc.app/ko/gaoyifan/wlt) | 
[Português](https://zdoc.app/pt/gaoyifan/wlt) | 
[Русский](https://zdoc.app/ru/gaoyifan/wlt) | 
[中文](https://zdoc.app/zh/gaoyifan/wlt)

# wlt (Gestor de salida de red)

wlt es un gestor ligero de salidas de red basado en Rust y Nftables, replicado a partir de [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn).

Permite a los usuarios seleccionar una salida de red específica (como China Telecom, China Unicom, CN2, etc.) para sus dispositivos (según la dirección IP) mediante una interfaz web o terminal SSH, y admite establecer la duración de acceso (expiración automática).

## Características

*   **Separación entre plano de control y plano de datos DNS**: `wlt` aloja el plano de control Web/SSH/persist; el proceso opcional `wlt-dns` es independiente y comparte la versión y la semántica de marcas de salida.
*   **Integración profunda con Nftables**: Opera directamente sobre Nftables Map mediante la API JSON de nftables como única fuente de datos, sin depender de ninguna base de datos externa, garantizando una coherencia de estado absoluta.
*   **Gestión mediante interfaz web**: Interfaz web limpia que muestra la IP actual, el nombre de host y el estado de salida conectado; admite gestión en columnas separadas para doble pila (IPv4/IPv6).
*   **Gestión por terminal SSH**: `ssh -p 2222 <host>` accede sin autenticación a un menú interactivo, ideal para entornos sin navegador.
*   **Cambio entre múltiples salidas**: Permite configurar múltiples salidas de red, implementando el enrutamiento del tráfico mediante `fwmark` combinado con enrutamiento basado en políticas.
*   **Expiración automática**: Aprovecha la función nativa de timeout de Nftables para establecer duraciones de acceso (como 1 hora, 4 horas o permanente), restaurando automáticamente la salida predeterminada al vencer.

![Screenshot](assets/screenshot.png)

## 📖 Principio de funcionamiento: Router Linux y este proyecto

Este proyecto suele ejecutarse en un servidor Linux que actúa como router. Su funcionamiento principal es el siguiente:

1.  **fwmark (Firewall Mark)**: El kernel de Linux permite añadir una marca entera (Mark) a los paquetes de red.
2.  **Nftables Map**: Este programa mantiene un Nftables Map (`src_ip : mark`). Cuando un paquete atraviesa el router, Nftables consulta automáticamente ese Map según la IP de origen y, si existe un registro, aplica el Mark correspondiente al paquete.
3.  **Enrutamiento por políticas (Policy Routing)**: El sistema operativo selecciona distintas tablas de enrutamiento según el Mark del paquete.
    *   Por ejemplo: los paquetes con Mark `0x1` salen por la puerta de enlace de China Telecom, y los paquetes con Mark `0x2` por la de China Mobile.
4.  **Expiración automática**: Nftables Map permite asignar un tiempo de expiración a los elementos. Al cumplirse el tiempo, el kernel elimina automáticamente el registro y el tráfico de esa IP deja de recibir el Mark específico, volviendo a la ruta predeterminada.

**El papel de este proyecto se limita únicamente al paso 2**: proporcionar una interfaz Web/SSH para que los usuarios modifiquen los registros en el Nftables Map. Debes configurar por tu cuenta el enrutamiento por políticas del paso 3.

## Guía de despliegue (Docker)

Se recomienda desplegar este proyecto con Docker Compose.

### 1. Preparar las reglas de Nftables

Debes precargar reglas básicas de Nftables en el host para asegurarte de que exista el Map donde se almacenarán las asignaciones.

Consulta `nft/demo.nft`:
```nft
table inet wlt {
    map src2mark {
        type ipv4_addr : mark
        flags interval, timeout
    }
    
    chain prerouting {
        type filter hook prerouting priority mangle - 1; policy accept;
        # 核心逻辑：查询 Map 并设置 fwmark
        meta mark set ip saddr map @src2mark
    }
}
```

Cargar las reglas:
```bash
nft -f nft/demo.nft
```

### 2. Archivo de configuración

Copia la configuración de ejemplo y modifícala:

```bash
cp config.example.toml config.toml
```

Los servicios se habilitan por sección de configuración: `[web]` habilita el portal web, `[ssh]` habilita la TUI SSH y `[persist]` habilita la persistencia, todo alojado en el mismo proceso:

```toml
time_limits = [1, 4, 8, 24, 0] # 0 代表永久

[web]
listen = "[::]:80"
# 可选 HTTPS（与 HTTP 提供相同路由）：
# [web.https]
# listen = "[::]:443"
# cert = "/etc/ssl/private/example/fullchain.pem"
# key = "/etc/ssl/private/example/privkey.pem"

[ssh]
listen = "[::]:2222"
host_key = "/data/ssh_host_key"   # 缺失时自动生成

[persist]
path = "/etc/nftables/wlt_src2mark.conf"
interval = 300

[[outlet_groups]]
title = "选择出口"
mask = 0xFF
[outlet_groups.outlets]
电信出口 = 0x1
移动出口 = 0x2

[[outlet_groups]]
title = "路由策略"
mask = 0xF00
[outlet_groups.outlets]
默认 = 0x0
覆盖CN路由 = 0x100
```

#### Directorio de configuración adicional

Puedes colocar cualquier cantidad de archivos complementarios `*.toml` en `config.d/`. El programa lee primero `config.toml` y luego los fusiona en profundidad por orden alfabético de nombre de archivo, por ejemplo:

```toml
# config.d/10-extra-outlets.toml
[[outlet_groups]]
title = "国内出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd00
"测试出口2" = 0xfe00

[[outlet_groups]]
title = "海外出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd
"测试出口2" = 0xfe
```

Los `outlet_groups` se fusionan por `title`, y los `outlets` dentro de un grupo por nombre de salida; los valores con el mismo nombre son sobrescritos por los archivos posteriores según el orden alfabético. Otros diccionarios se fusionan recursivamente, mientras que las listas simples (como `time_limits`) se reemplazan por completo. Los archivos que no sean `*.toml` y los subdirectorios se ignoran.

#### Desactivar el reenvío IPv6

Si en la configuración de salidas IPv6 se reservan `0xff00` y `0xff` como «Desactivar IPv6», el host debe dirigir el `fwmark 0xff` final hacia una tabla de enrutamiento de rechazo. Por ejemplo, añade en el script de enrutamiento por políticas IPv6:

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

La lógica actual de marcado IPv6 en nftables utiliza el byte alto del mark (`>> 8`) para destinos nacionales y el byte bajo (`& 0xff`) para destinos internacionales. Por ello, los usuarios pueden desactivar solo el IPv6 nacional, solo el IPv6 internacional o seleccionar «Desactivar IPv6» en ambos grupos.

#### Persistencia de la configuración de salidas

Al habilitar `[persist]`, el programa guarda `src2mark` en `path` (por defecto `/etc/nftables/wlt_src2mark.conf`) cada `interval` segundos (por defecto 5 minutos), escribiendo de forma atómica solo cuando el contenido cambia. Compose ya monta `/etc/nftables/` del host en el contenedor.

En el `/etc/nftables.conf` del host, la instantánea debe incluirse después de crear la tabla `inet wlt` y el mapa `src2mark`:

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

Los elementos con límite de tiempo conservan su `timeout` original y el `expires` restante actual. Tras reiniciar nftables o el host, el temporizador continúa desde el último tiempo restante guardado; mientras el host está apagado, el conteo se pausa. Una caída inesperada pierde como máximo los cambios de los últimos 5 minutos.

#### Detalles de configuración

| Opción | Predeterminado | Descripción |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Dirección de escucha del servicio web (`[::]:80` para doble pila) |
| `web.https.listen` | - | Dirección de escucha HTTPS (requiere proporcionar `cert` y `key`) |
| `ssh.listen` | `[::]:2222` | Dirección de escucha de la TUI SSH |
| `ssh.host_key` | `ssh_host_key` | Ruta de la clave de host SSH; se genera automáticamente si falta (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | Ruta del archivo de instantánea |
| `persist.interval` | `300` | Intervalo de instantánea (segundos) |
| `nftables.family` | `inet` | Familia de protocolos Nftables (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nombre de la tabla Nftables |
| `nftables.map` | `src2mark` | Nombre del Map que almacena las asignaciones IPv4 |
| `nftables.map_v6` | `None` | Nombre del Map que almacena las asignaciones IPv6; al configurarse permite elegir salida IPv6 o «Desactivar IPv6» |
| `portal.v4_host` / `portal.v6_host` | `None` | Nombres de host split-horizon para SPA de doble pila |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | Sobrescribe el host de la API split-horizon según el hostname de acceso al SPA; si no coincide, recurre a `portal.v4_host` / `portal.v6_host` |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | Dominios permitidos para acceso CORS a la API (incluidos subdominios); CORS desactivado por defecto |
| `outlet_groups` | **(Obligatorio)** | Lista de grupos de salida con `title`, `mask` y `outlets` |
| `outlet_groups[].cn_last` | `false` | Si es `true`, ordena al final de la lista del grupo las salidas cuyo nombre empieza por `CN ` (solo afecta al orden visual, no al mark) |
| `time_limits` | **(Obligatorio)** | Lista de duraciones seleccionables (horas); `0` significa permanente |

### 3. Iniciar el servicio

```bash
docker compose up -d
```

⚠️ **Notas**:
*   Debe usarse `network_mode: host`; de lo contrario, el programa no podrá obtener la IP real del usuario ni manipular Nftables del host.
*   El contenedor requiere el permiso `NET_ADMIN`.

## Desarrollo local

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` es un plano de datos DNS split-forwarding orientado a routers Linux. Se enlaza directamente a cada dirección LAN/WG/Nylon de la configuración (sin usar DNAT), lee en tiempo real el mapa nftables de WLT según la dirección del cliente y establece el `SO_MARK` correspondiente antes de conectarse al DNS público. Los dominios locales se enrutan preferentemente hacia dnsmasq u otros backends de IP literal; si la consulta local falla, continúa con la resolución pública. Las consultas públicas A y AAAA utilizan simultáneamente endpoints upstream IPv4 e IPv6; A prefiere resultados por transporte IPv4, AAAA prefiere resultados por transporte IPv6, y si el transporte preferido falla se utiliza la consulta de la otra familia ya lanzada en paralelo. Otros tipos de consulta siguen la familia de direcciones de la conexión del cliente. Con caché fría, cuando una consulta HTTPS/SVCB o AAAA no acierta un grupo de salida no predeterminado, se realiza una consulta complementaria de registro A con el mismo nombre para seleccionar la salida, evitando que CNAMEs extranjeros contaminen la caché de direcciones aguas abajo. Las consultas A no consultan AAAA a la inversa; la consulta complementaria solo sirve para elegir la salida y nunca se mezcla en la respuesta de la consulta original.
Los grupos de salida no predeterminados alcanzados por A/AAAA se cachean por dominio, familia de direcciones del cliente y selección WLT; mientras la caché sea válida, todos los tipos de consulta siguen ese grupo. La duración de caché es al menos `cache.learned_view_min_ttl_seconds` (por defecto 600 segundos), conservándose los TTL DNS más largos. El grupo predeterminado no se escribe en esta caché, y las consultas sin acierto siguen resolviéndose por el grupo predeterminado. Al igual que WLT, el enrutamiento DNS dividido también se describe mediante `outlet_groups`; cada grupo hereda `title`, `mask`, `outlets` y `outlets_v6`, y selecciona un `dns_server` con nombre. `[policy].family` usa los mismos valores `inet`, `ip`, `ip6` que `[nftables].family` de WLT; las tablas de una sola familia solo configuran el client map de su familia de direcciones, con valor predeterminado `inet`. Las marcas de enrutamiento se normalizan según el bit menos significativo de la máscara del grupo. `wlt-dns --config-dir` puede leer directamente el directorio de configuración adicional de WLT, importando únicamente `outlet_groups`, de modo que salidas dinámicas como Nylon no tengan que mantener una segunda lista de nombres y marcas.

Dentro de un grupo, `overrides` permite cambiar el servidor DNS según una expresión regular sobre el nombre de la salida seleccionada; las reglas se evalúan en orden de configuración y se aplica la primera coincidencia. Por ejemplo, para que en el grupo «海外出口» las salidas que empiezan por `CN ` usen Aliyun:

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

Un override solo sustituye el servidor DNS usado por ese grupo de salida y no modifica la máscara del grupo, la clasificación de direcciones ni la semántica del grupo predeterminado. `server.max_response_ttl` solo limita el TTL del registro devuelto al cliente; la caché interna sigue expirando según el TTL original del upstream, evitando que los clientes sigan usando resoluciones de una salida anterior mucho tiempo después de cambiar de salida.

Consulta un ejemplo de configuración en [`wlt-dns.example.toml`](wlt-dns.example.toml):

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

`nixosModules.default` del Flake proporciona `services.wlt` y `services.wltDns` independientes entre sí. Cuando ambos procesos deban compartir el paquete y el directorio de configuración adicional, configúralos explícitamente desde la misma fuente:

```nix
{config, inputs, ...}: {
  imports = [inputs.wlt.nixosModules.default];

  services.wlt.configDirectory = "/var/lib/wlt/config.d";
  services.wltDns = {
    enable = true;
    package = config.services.wlt.package;
    configFile = ./wlt-dns.toml;
    configDirectory = config.services.wlt.configDirectory;
    # 仅在 nftables/RPDB 规则需要匹配固定 UID 时设置。
    uid = 398;
  };
}
```

Los entornos de producción requieren `CAP_NET_BIND_SERVICE` (escuchar en el puerto 53) y `CAP_NET_ADMIN` (leer netfilter netlink y establecer `SO_MARK`). El alcance de exposición de las direcciones de escucha, las entradas de clientes y el backend 1053 debe gestionarse mediante el firewall perimetral; `wlt-dns` no reimplementa ACLs.

## Persistencia y notas

1.  **Pérdida al reiniciar**: Los datos del Map de Nftables (es decir, el estado de selección de salida de los usuarios) se almacenan en la memoria del kernel. **Tras reiniciar el servidor, estos estados se restablecen y todos los usuarios vuelven a la salida predeterminada**.
    *   Habilita `[persist]` e incluye el archivo de instantánea en la configuración de arranque de nftables para restaurar entre reinicios (ver arriba).
2.  **Configuración de rutas**: Asegúrate de que tu sistema Linux tenga configurados los correspondientes `ip rule` e `ip route`.
    *   Ejemplo: `ip rule add fwmark 0x1 table 100` (la tabla 100 contiene la ruta predeterminada por China Telecom)

## Licencia

MIT
