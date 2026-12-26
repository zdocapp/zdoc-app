# Send Letters Online: API e MCP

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

**Site oficial: [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

Documentação para desenvolvedores e exemplos para enviar cartas físicas através do [Send Letters Online](https://sendlettersonline.co.uk).

Este repositório documenta o serviço hospedado. Ele não contém a aplicação privada, um servidor auto-hospedável nem um SDK oficial.

## Escolha sua integração

| Integração | Endpoint | Use para |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | Integração HTTP direta |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | Assistentes de IA compatíveis |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | Plataformas de agentes compatíveis |

Todas as três utilizam a mesma conta de cliente habilitada, o mesmo Account Credit e o mesmo histórico de pedidos. Adicionar crédito por si só não habilita o acesso à API.

## Comece com segurança

1. Crie uma conta em [Send Letters Online](https://sendlettersonline.co.uk).
2. Abra [Acesso à API](https://sendlettersonline.co.uk/app/api-access) e solicite a habilitação do acesso. Obtenha sua chave de API de forma privada.
3. Forneça a chave usando o recurso seguro de variáveis de ambiente/segredos do seu shell como `SLO_API_KEY`. Nunca a coloque em um repositório, captura de tela, chat ou issue.
4. Experimente a requisição somente leitura de saldo:

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

A resposta contém `balanceCents` (pence inteiro) e `currency: "GBP"`.

Como alternativa, com Node.js 20 ou posterior:

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

Os exemplos executáveis apenas leem dados. Eles nunca realizam um pedido.

## Documentação

- [Requisições REST, uploads e erros](docs/rest-api.md)
- [Configuração do MCP para Claude e Cursor](docs/mcp.md)
- [Entradas compartilhadas de ferramentas de agente e confirmação](docs/agent-tools.md)
- [Mensageria A2A](docs/a2a.md)
- [Segurança e integração segura](SECURITY.md)

## Proteções importantes contra gastos

- REST `POST /orders` cria e paga imediatamente um pedido. Não há etapa prévia de confirmação de orçamento.
- MCP e A2A oferecem `preview_letter_price`. Chamar `create_letter_order` sem `confirmed: true` retorna um orçamento e não cria nada.
- Um pedido confirmado por agente também exige `expectedTotalPence` correspondente ao orçamento atual. Seu cliente deve obter aprovação humana para aquela carta, endereço e total específicos.
- As operações da API são em produção. Não presuma a existência de um sandbox ou credencial de modo de teste.
- Não tente novamente de forma automática uma requisição incerta de criação de pedido. Verifique o histórico de pedidos primeiro para evitar cartas e cobranças duplicadas.

Os serviços no Reino Unido incluem as opções Second Class, First Class, Signed For, Tracked e Special Delivery. A disponibilidade depende do destino e das regras vigentes do serviço. Prazos postais estimados não são garantias incondicionais de entrega.

## Links úteis

- [Site para desenvolvedores](https://sendlettersonline.co.uk/developers)
- [Site do MCP](https://sendlettersonline.co.uk/mcp)
- [Preços](https://sendlettersonline.co.uk/pricing)
- [Termos](https://sendlettersonline.co.uk/terms)
- [Suporte](mailto:hello@sendlettersonline.co.uk)

Documentação verificada em relação à implementação em 24 de novembro de 2026.
Para preços, solicite um orçamento atual do agente em vez de codificar valores fixos.
