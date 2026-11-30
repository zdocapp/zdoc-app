<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/gaoyifan/china-operator-ip) | 
[Deutsch](https://zdoc.app/de/gaoyifan/china-operator-ip) | 
[English](https://zdoc.app/en/gaoyifan/china-operator-ip) | 
[Español](https://zdoc.app/es/gaoyifan/china-operator-ip) | 
[français](https://zdoc.app/fr/gaoyifan/china-operator-ip) | 
[日本語](https://zdoc.app/ja/gaoyifan/china-operator-ip) | 
[한국어](https://zdoc.app/ko/gaoyifan/china-operator-ip) | 
[Português](https://zdoc.app/pt/gaoyifan/china-operator-ip) | 
[Русский](https://zdoc.app/ru/gaoyifan/china-operator-ip)

# Base de datos de direcciones IP de operadores de China

Base de datos de direcciones IP clasificada según los operadores de red chinos.

## Por qué se creó este proyecto

En el ámbito del análisis y la aplicación de datos BGP/ASN en China, existen principalmente servicios comerciales como [ipip.net](https://www.ipip.net), cuyas bases de datos de IP por operador ofrecen una alta precisión.

Con el desarrollo continuo de Internet, el Protocolo de Puerta de Enlace Fronteriza (BGP) se ha convertido en un protocolo base indispensable para procesar datos de enrutamiento a gran escala. Mediante BGP, las nuevas direcciones IP (o prefijos) pueden anunciarse en todo Internet y ser aprendidas y alcanzadas por otros sistemas autónomos. Por ello, los datos BGP proporcionan una base de datos valiosa para analizar la titularidad y clasificar las IP por operador.

Sin embargo, la mayoría de las bases de datos de IP en China dependen actualmente de la [base de datos WHOIS](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) como fuente de datos. Aunque WHOIS indica la entidad registrante de una IP, no refleja el uso real, lo que provoca que algunas direcciones IP que no son anunciadas directamente por un operador se clasifiquen de forma inexacta. Empresas como ipip.net, que comenzaron tempranamente a combinar datos BGP y ASN para su análisis, pueden ofrecer servicios de datos completos y precisos, pero sus datos de alta calidad son de pago.

Al haber utilizado datos BGP en otros proyectos, recopilé y publiqué el código correspondiente con espíritu de código abierto, dando origen a este proyecto. Esta base de datos de IP puede aplicarse de forma flexible a diversos escenarios; por ejemplo, [@ustclug](https://github.com/ustclug) la utiliza para resolución DNS dividida en servidores DNS autoritativos, o como referencia para enrutar el tráfico saliente según el operador.

Debido a las limitaciones de tiempo y esfuerzo personal, la cobertura de IP de este proyecto difícilmente puede igualar a la de los proveedores comerciales; en particular, pueden faltar direcciones asociadas a ciertos nodos troncales, aunque esto suele tener poco impacto para la mayoría de los usuarios.

Si tienes sugerencias o problemas, puedes enviar tus comentarios a través de un [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Operadores incluidos

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <obsoleto>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <experimental>
* Google China (googlecn) <experimental>

*P.D. Dado que China Mobile y China TieTong se fusionaron, el conjunto de TieTong ha quedado obsoleto; consulta [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10) para más detalles.*

*P.D. Las direcciones IP del grupo Dr. Peng (incluidos Dr. Peng Data, Beijing Telecom, Great Wall Broadband y Broadband Tong) no se anuncian todas desde un sistema autónomo independiente; la mayoría siguen siendo anunciadas en su nombre por China Telecom, China Unicom y CSTNET. Por lo tanto, las direcciones de esta [lista](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) son solo una parte de las IP propiedad de Dr. Peng, y dichas IP cuentan simultáneamente con salidas upstream tanto de China Telecom como de China Unicom. Consulta [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2) para más detalles.*

*P.D. `china` se genera a partir de datos BGP y puede utilizarse para dividir el tráfico DNS. `china-rir` lo complementa con direcciones registradas para China por los RIR en las que no se ha observado anuncio BGP. Si solo necesitas un conjunto independiente de direcciones de China generado a partir de datos de asignación RIR, consulta el proyecto [chnroutes2](https://github.com/misakaio/chnroutes2).*

Las listas de operadores se clasifican según la ruta BGP: desde el origen se comprueba hacia arriba el sufijo común de la ruta y se detiene en el operador conocido más cercano. Por lo tanto, las direcciones de CERNET que transitan por China Telecom siguen asignándose a CERNET, y las redes descendentes también pueden asignarse a su operador upstream común. Si un mismo prefijo es anunciado por varios ASN de origen, puede aparecer en varias listas; no se garantiza que estas listas sean estrictamente mutuamente excluyentes. Consulta el [algoritmo de clasificación](docs/algorithm.md#processing-steps) para ver las reglas detalladas.

## Cómo obtener los datos

### Método 1: Usar resultados pregenerados

Las listas de IP (en formato CIDR) se guardan en la rama [ip-lists](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) del repositorio y se actualizan automáticamente cada día mediante GitHub Actions.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

También se pueden obtener desde los siguientes sitios:

| Operador | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| China (solo BGP) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| China (BGP + respaldo de registro RIR) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Estadísticas | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Notas sobre los espejos:
* **EdgeOne Pages**: Espejo completo dentro de China continental
* **GitHub Pages**: Espejo completo fuera de China continental

### Método 2: Generar a partir de datos BGP

#### Instalar dependencias

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### Generar listas de IP

```shell
just
```

Nota: Ejecuta `just --list` para ver todos los comandos disponibles.

Para el conjunto `china`, `trusted_transit_operators` en `operators.yaml` define los operadores nacionales de confianza. Actualmente incluye China Telecom, China Mobile, China Unicom, CSTNET y CERNET. CERNET utiliza el conjunto completo de coincidencia por nombre `cernet`, que ya incluye AS4538 y AS23910, por lo que no es necesario configurar por separado los ASN troncales.

Durante la generación, se comprueba hacia arriba desde el extremo origin de cada `AS_PATH` un sufijo CN continuo. Para cada ASN de origen, siempre que al menos una ruta observada contenga un ASN de operador de confianza en su sufijo CN continuo, los prefijos anunciados por ese ASN se incluirán en el conjunto `china`; al encontrar el primer ASN que no sea CN o cuyo país sea desconocido se detiene de inmediato, sin cruzar tránsito extranjero para buscar operadores nacionales.

`exclude_asn` excluye AS142111 y AS45102, que tienen rutas nacionales de confianza y anuncian bloques de direcciones extranjeros conocidos.

`just gen china` genera la lista con clasificación únicamente por BGP. `just gen china-rir` también lee las extended delegated statistics de AFRINIC, APNIC, ARIN, LACNIC y RIPE NCC, complementando las direcciones IPv4/IPv6 registradas a organizaciones chinas para las que no se ha observado ningún anuncio específico en ninguna RIB. Una vez que se observa a cualquier ASN anunciando una de estas direcciones, se clasifica según las reglas BGP. La entrada de registro normalizada se guarda en `result/.china-rir.registered.txt`. Consulta las [notas de implementación del Issue #45](docs/issue-45-fallback-prefixes.md) para más detalles.

Puedes consultar el conjunto generado de ASN de confianza con el siguiente comando:

```shell
just trusted_transit_asn china
```

El código fuente en Rust del programa de clasificación BGP se encuentra en `src/` en el nivel superior del repositorio; al ejecutar `just dependency` se compila en el repositorio actual. Lee directamente las instantáneas locales `rib-*` y se modifica y verifica junto con las reglas de generación en el mismo commit y CI.

## Proyectos comunitarios relacionados

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Archivos GeoIP y conjuntos de reglas personalizables en múltiples formatos para software como Nginx, V2Ray, Clash, Surge, sing-box, etc.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): Conjuntos de reglas para sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): Conjuntos de reglas para dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): Conjuntos de reglas utilizados por smartdns

## Agradecimientos

* Gracias a [boj](https://ring0.me) por la [idea de diseño](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## Licencia

[MIT License](LICENSE)
