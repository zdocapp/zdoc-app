<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>Servidor TURN implementado em ❤️ Rust</strong>
    <p>O servidor TURN é um servidor e gateway de travessia NAT para tráfego de mídia VoIP.</p>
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

Uma implementação pura em Rust de um servidor de encaminhamento aproveita a segurança de memória e concorrência do Rust para processar 40 milhões de mensagens de encaminhamento de dados de canal e 600.000 requisições de alocação por segundo em uma única thread (excluindo a sobrecarga da pilha de rede). A latência de encaminhamento permanece abaixo de 35 microssegundos (equivalente a um atraso completo de envio/recebimento em rede local entre os pontos A e B). Este projeto prioriza a funcionalidade principal, exigindo configuração mínima para uso e oferecendo praticidade quase imediata.

Esta é uma implementação muito leve, e o turn-rs fará seus dados fluírem rapidamente se você iniciar apenas a funcionalidade básica; embora utilize memória pré-alocada em muitos pontos para lidar com picos de desempenho, no geral apresenta ótimo rendimento (oferece altíssima velocidade de encaminhamento no meu Raspberry Pi 4 e continua respondendo bem diante de um grande número de clientes).

Se você precisa apenas de um servidor TURN puro para atender demandas de WebRTC e exige excelente desempenho de encaminhamento, este projeto irá satisfazê-lo.

## Diferenças em relação ao coturn?

Antes de tudo, mantenho grande admiração e respeito pelo coturn, que é uma implementação muito mais madura e oferece suporte muito abrangente a uma ampla variedade de recursos.

No entanto, o turn-rs não é uma simples implementação duplicada, e este projeto não é um “RIIR” cego. Como o maior cenário de uso atual de um servidor TURN é WebRTC, e para aplicações WebRTC muitos recursos não são tão necessários, mantê-lo simples e rápido é a melhor escolha.

## Índice

Para informações detalhadas, leia diretamente a documentação: [AGENTS.md](./AGENTS.md)

-   [recursos](#features)
-   [uso](#usage)
    -   [docker](#docker)
    -   [serviço linux](#linux-service)
-   [compilação](#building)
-   [documentação](./docs)
    -   [instalar](./docs/install.md)
    -   [compilar](./docs/build.md)
    -   [iniciar o servidor](./docs/start-the-server.md)
    -   [configurar](./docs/configure.md)
    -   [api](./sdk/protos/server.proto)

## Recursos

-   Apenas mecanismos de credenciais de longo prazo são utilizados.
-   Listas de autenticação estáticas podem ser usadas nos arquivos de configuração.
-   Apenas portas virtuais são sempre alocadas e nenhuma porta real do sistema é ocupada.
-   A camada de transporte suporta os protocolos TCP e UDP, e suporta vincular múltiplas placas ou interfaces de rede.
-   A API gRPC pode ser usada para que o servidor TURN notifique proativamente o serviço externo sobre eventos, e o serviço externo também possa controlar proativamente o servidor TURN e gerenciar a sessão.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - STUN "clássico", apenas solicitações Binding
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - STUN atual, incluindo MESSAGE-INTEGRITY-SHA256 e negociação de algoritmo de senha
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - especificações base do "novo" STUN, substituída pela RFC 8489
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - vetores de teste para testes do protocolo STUN
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - TURN atual: permissões por IP de par, tempos de vida de canais e permissões, tratamento de nonce e erros
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - especificações base do TURN, substituída pela RFC 8656
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - extensão IPv6 para TURN
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

Alocações de retransmissão TCP ([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)) não são suportadas: os relays são virtuais e conectam entre si os clientes TURN deste servidor. Os clientes TURN ainda podem se conectar ao servidor por TCP ou TLS.

## Uso

Primeiro, obtenha os binários compilados em [github release](https://github.com/mycrl/turn-rs/releases).

Iniciar com arquivo de configuração:

```bash
turn-server --config=/etc/turn-server/config.toml
```

Consulte o arquivo de configuração de exemplo para mais detalhes: [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

O arquivo de configuração personalizado sobrescreve o caminho `/etc/turn-server/config.toml` dentro da imagem por meio de `-v`.

#### Serviço Linux

```
./install-service.sh
```

Isso compilará o projeto e instalará e iniciará o serviço.

## Compilação

#### Pré-requisitos

Você precisa instalar a toolchain do Rust; caso já tenha instalado, pode pular esta etapa: [Instalar Rust](https://www.rust-lang.org/tools/install), depois obtenha o código-fonte:

```bash
git clone https://github.com/mycrl/turn-rs
```

#### Compilar o workspace

Compile todo o workspace em modo release:

```bash
cd turn-rs
cargo build --release
```

#### Recursos (Features)

Se você não precisar de um recurso específico, pode reduzir o tamanho do pacote habilitando apenas os recursos necessários.

-   `udp` - Habilita o suporte à camada de transporte UDP.
-   `tcp` - Habilita o suporte à camada de transporte TCP.
-   `ssl` - Habilita o suporte à criptografia TLS.
-   `api` - Habilita o recurso de servidor API gRPC.
-   `prometheus` - Habilita o suporte ao Prometheus.

> [!NOTE]
> Para o plano de dados, habilitar `server.interfaces.ssl` em uma interface TCP a transforma em TLS; o transporte UDP não suporta ssl.

Todos os recursos são habilitados por padrão.

```bash
cargo build --release
```

Após a conclusão da compilação, você encontrará o arquivo binário no diretório `"target/release"`.

## Licença

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
