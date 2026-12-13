<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>Servidor TURN implementado en ❤️ Rust</strong>
    <p>El servidor TURN es un servidor y pasarela de cruce NAT para tráfico multimedia VoIP.</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

Una implementación pura en Rust de un servidor de reenvío aprovecha la seguridad de memoria y concurrencia de Rust para procesar 40 millones de mensajes de reenvío de datos de canal y 600.000 solicitudes de asignación por segundo en un solo hilo (sin contar la sobrecarga de la pila de red). La latencia de reenvío se mantiene por debajo de 35 microsegundos (equivalente a un retardo completo de envío/recepción en red local entre los puntos A y B). Este proyecto prioriza la funcionalidad principal, requiriendo una configuración mínima para su uso y ofreciendo una experiencia prácticamente lista para usar.

Es una implementación muy ligera, y turn-rs hará que tus datos fluyan rápidamente si solo inicias la funcionalidad básica; aunque utiliza memoria preasignada en muchos lugares para afrontar picos de rendimiento, en general ofrece un rendimiento excelente (brinda una velocidad de reenvío muy alta en mi Raspberry Pi 4 y sigue rindiendo bien ante un gran número de clientes).

Si solo necesitas un servidor TURN puro para atender tráfico WebRTC y requieres un excelente rendimiento de reenvío, este proyecto cumplirá tus expectativas.

## ¿Diferencias con coturn?

Antes que nada, mantengo un profundo respeto y admiración por coturn, que es una implementación mucho más madura y cuenta con un soporte muy completo para una amplia variedad de características.

Sin embargo, turn-rs no es una simple implementación duplicada, y este proyecto no es un «RIIR» ciego. Dado que el mayor escenario de uso actual de un servidor TURN es WebRTC, y para los casos de WebRTC muchas funcionalidades no son necesarias, mantenerlo simple y rápido es la mejor opción.

## Tabla de contenidos

Para obtener información detallada, lee directamente la documentación: [AGENTS.md](./AGENTS.md)

-   [características](#features)
-   [uso](#usage)
    -   [docker](#docker)
    -   [servicio linux](#linux-service)
-   [compilación](#building)
-   [documentación](./docs)
    -   [instalar](./docs/install.md)
    -   [compilar](./docs/build.md)
    -   [iniciar el servidor](./docs/start-the-server.md)
    -   [configurar](./docs/configure.md)
    -   [api](./sdk/protos/server.proto)

## Características

-   Solo se utilizan mecanismos de credenciales a largo plazo.
-   Se pueden usar listas de autenticación estáticas en los archivos de configuración.
-   Siempre se asignan únicamente puertos virtuales y no se ocupan puertos reales del sistema.
-   La capa de transporte admite los protocolos TCP y UDP, y permite vincular múltiples tarjetas o interfaces de red.
-   Se puede utilizar la API gRPC para que el servidor TURN notifique proactivamente eventos al servicio externo, y el servicio externo también pueda controlar proactivamente el servidor TURN y gestionar la sesión.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - STUN «clásico», solo solicitudes Binding
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - STUN actual, incluyendo MESSAGE-INTEGRITY-SHA256 y negociación de algoritmo de contraseña
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - especificaciones base del «nuevo» STUN, reemplazada por RFC 8489
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - vectores de prueba para pruebas del protocolo STUN
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - TURN actual: permisos por IP de par, tiempos de vida de canales y permisos, manejo de nonce y errores
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - especificaciones base de TURN, reemplazada por RFC 8656
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - extensión IPv6 para TURN
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

Las asignaciones de retransmisión TCP ([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)) no son compatibles: las retransmisiones son virtuales y conectan entre sí a los clientes TURN de este servidor. Los clientes TURN aún pueden conectarse al servidor mediante TCP o TLS.

## Uso

Primero, obtén los binarios compilados desde [github release](https://github.com/mycrl/turn-rs/releases).

Inicia con el archivo de configuración:

```bash
turn-server --config=/etc/turn-server/config.toml
```

Consulta el archivo de configuración de ejemplo para más detalles: [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

El archivo de configuración personalizado sobrescribe la ruta `/etc/turn-server/config.toml` dentro de la imagen mediante `-v`.

#### Servicio Linux

```
./install-service.sh
```

Esto compilará el proyecto e instalará e iniciará el servicio.

## Compilación

#### Requisitos previos

Debes instalar la cadena de herramientas de Rust; si ya la tienes instalada puedes omitirlo: [Instalar Rust](https://www.rust-lang.org/tools/install), y luego obtener el código fuente:

```bash
git clone https://github.com/mycrl/turn-rs
```

#### Compilar el workspace

Compila todo el workspace en modo release:

```bash
cd turn-rs
cargo build --release
```

#### Características (Features)

Si no necesitas una característica concreta, puedes reducir el tamaño del paquete habilitando solo las que requieras.

-   `udp` - Habilita el soporte de la capa de transporte UDP.
-   `tcp` - Habilita el soporte de la capa de transporte TCP.
-   `ssl` - Habilita el soporte de cifrado TLS.
-   `api` - Habilita la funcionalidad del servidor API gRPC.
-   `prometheus` - Habilita el soporte de Prometheus.

> [!NOTE]
> Para el plano de datos, habilitar `server.interfaces.ssl` en una interfaz TCP la convierte en TLS; el transporte UDP no admite ssl.

Todas las características están habilitadas por defecto.

```bash
cargo build --release
```

Una vez completada la compilación, encontrarás el archivo binario en el directorio `"target/release"`.

## Licencia

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
