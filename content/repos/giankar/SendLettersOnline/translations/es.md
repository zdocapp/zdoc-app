# Send Letters Online: API y MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**Sitio web oficial: [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

Documentación para desarrolladores y ejemplos para enviar cartas físicas a través de [Send Letters Online](https://sendlettersonline.co.uk).

Este repositorio documenta el servicio alojado. No contiene la aplicación privada, un servidor autohospedable ni un SDK oficial.

## Elige tu integración

| Integración | Endpoint | Úsala para |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | Integración HTTP directa |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | Asistentes de IA compatibles |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | Plataformas de agentes compatibles |

Las tres utilizan la misma cuenta de cliente habilitada, el mismo Account Credit y el mismo historial de pedidos. Añadir saldo no habilita por sí solo el acceso a la API.

## Empieza de forma segura

1. Crea una cuenta en [Send Letters Online](https://sendlettersonline.co.uk).
2. Abre [Acceso a la API](https://sendlettersonline.co.uk/app/api-access) y solicita la habilitación del acceso. Obtén tu clave de API de forma privada.
3. Proporciona la clave mediante el mecanismo seguro de variables de entorno o secretos de tu shell como `SLO_API_KEY`. Nunca la pongas en un repositorio, captura de pantalla, chat o issue.
4. Prueba la solicitud de solo lectura del saldo:

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

La respuesta contiene `balanceCents` (peniques enteros) y `currency: "GBP"`.

Como alternativa, con Node.js 20 o superior:

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

Los ejemplos ejecutables solo leen datos. Nunca realizan un pedido.

## Documentación

- [Solicitudes REST, subidas y errores](docs/rest-api.md)
- [Configuración de MCP para Claude y Cursor](docs/mcp.md)
- [Entradas compartidas de herramientas de agentes y confirmación](docs/agent-tools.md)
- [Mensajería A2A](docs/a2a.md)
- [Seguridad e integración segura](SECURITY.md)

## Salvaguardas importantes de gasto

- REST `POST /orders` crea y paga un pedido de inmediato. No tiene un paso previo de confirmación de presupuesto.
- MCP y A2A ofrecen `preview_letter_price`. Llamar a `create_letter_order` sin `confirmed: true` devuelve un presupuesto y no crea nada.
- Un pedido confirmado por un agente también requiere `expectedTotalPence` coincidente con el presupuesto actual. Tu cliente debe obtener aprobación humana para esa carta, dirección y total específicos.
- Las operaciones de la API son reales (en producción). No asumas un entorno sandbox ni credenciales en modo de prueba.
- No reintentes automáticamente una solicitud de creación de pedido incierta. Comprueba primero el historial de pedidos para evitar cartas y cargos duplicados.

Los servicios en el Reino Unido incluyen las opciones Second Class, First Class, Signed For, Tracked y Special Delivery. La disponibilidad depende del destino y las reglas vigentes del servicio. Los plazos postales estimados no constituyen garantías incondicionales de entrega.

## Enlaces útiles

- [Sitio web para desarrolladores](https://sendlettersonline.co.uk/developers)
- [Sitio web de MCP](https://sendlettersonline.co.uk/mcp)
- [Precios](https://sendlettersonline.co.uk/pricing)
- [Términos](https://sendlettersonline.co.uk/terms)
- [Soporte](mailto:hello@sendlettersonline.co.uk)

Documentación verificada frente a la implementación el 24 de noviembre de 2026.
Para conocer los precios, solicita un presupuesto actual del agente en lugar de fijar importes en el código.
