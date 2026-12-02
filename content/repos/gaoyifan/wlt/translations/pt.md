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

# wlt (Gerenciador de saída de rede)

wlt é um gerenciador leve de saída de rede baseado em Rust e Nftables, clonado de [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn).

Ele permite que os usuários escolham uma saída de rede específica (como China Telecom, China Unicom, CN2 etc.) para seus dispositivos (com base no endereço IP) por meio de uma interface Web ou terminal SSH, com suporte à definição de duração de acesso (expiração automática).

## Recursos

*   **Separação entre plano de controle e plano de dados DNS**: `wlt` hospeda o plano de controle Web/SSH/persist; o processo opcional `wlt-dns` é independente e compartilha a versão e a semântica de marcas de saída.
*   **Integração profunda com Nftables**: Manipula diretamente o Nftables Map por meio da API JSON do nftables como única fonte de verdade, sem depender de nenhum banco de dados externo, garantindo consistência absoluta de estado.
*   **Gerenciamento via interface Web**: Interface Web limpa exibindo o IP atual, nome do host e status da saída conectada; suporta gerenciamento em colunas separadas para pilha dupla (IPv4/IPv6).
*   **Gerenciamento via terminal SSH**: `ssh -p 2222 <host>` entra sem autenticação em um menu interativo, ideal para ambientes sem navegador.
*   **Alternância de múltiplas saídas**: Suporta configurar várias saídas de rede, realizando o roteamento de tráfego por meio de `fwmark` combinado com roteamento por política.
*   **Expiração automática**: Aproveita o recurso nativo de timeout do Nftables para definir durações de acesso (como 1 hora, 4 horas, permanente), retornando automaticamente ao padrão ao expirar.

![Screenshot](assets/screenshot.png)

## 📖 Princípio de funcionamento: Roteador Linux e este projeto

Este projeto normalmente roda em um servidor Linux que atua como roteador. Seu princípio central de funcionamento é o seguinte:

1.  **fwmark (Firewall Mark)**: O kernel Linux permite adicionar uma marca inteira (Mark) aos pacotes de rede.
2.  **Nftables Map**: Este programa mantém um Nftables Map (`src_ip : mark`). Quando um pacote passa pelo roteador, o Nftables consulta automaticamente esse Map pelo IP de origem e, se houver registro, aplica o Mark correspondente ao pacote.
3.  **Roteamento por política (Policy Routing)**: O sistema operacional seleciona tabelas de roteamento diferentes com base no Mark do pacote.
    *   Por exemplo: pacotes com Mark `0x1` seguem pelo gateway da China Telecom, pacotes com Mark `0x2` pelo gateway da China Mobile.
4.  **Expiração automática**: O Nftables Map suporta definir tempo limite nos elementos. Ao expirar, o kernel remove o registro automaticamente e o tráfego desse IP deixa de receber o Mark específico, voltando à rota padrão.

**O papel deste projeto limita-se apenas à etapa 2**: fornecer uma interface Web/SSH para os usuários modificarem registros no Nftables Map. Você precisa configurar por conta própria o roteamento por política da etapa 3.

## Guia de implantação (Docker)

Recomenda-se implantar este projeto usando Docker Compose.

### 1. Preparar regras Nftables

Você precisa pré-carregar regras básicas do Nftables no host para garantir que o Map que armazena os mapeamentos exista.

Consulte `nft/demo.nft`:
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

Carregar as regras:
```bash
nft -f nft/demo.nft
```

### 2. Arquivo de configuração

Copie a configuração de exemplo e edite:

```bash
cp config.example.toml config.toml
```

Os serviços são ativados por seção de configuração: `[web]` ativa o portal Web, `[ssh]` ativa a TUI SSH e `[persist]` ativa a persistência, todos hospedados pelo mesmo processo:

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

#### Diretório de configuração suplementar

É possível colocar quantos arquivos suplementares `*.toml` desejar em `config.d/`. O programa lê primeiro `config.toml` e depois faz mesclagem profunda em ordem lexicográfica dos nomes de arquivo, por exemplo:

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

`outlet_groups` são mesclados por `title`, e `outlets` dentro de um grupo são mesclados pelo nome da saída; valores com o mesmo nome são sobrescritos pela configuração mais adiante na ordem alfabética dos arquivos. Outros dicionários são mesclados recursivamente, e listas comuns (como `time_limits`) são substituídas por inteiro. Arquivos que não sejam `*.toml` e subdiretórios são ignorados.

#### Desativar encaminhamento IPv6

Se `0xff00` e `0xff` forem reservados como "Desativar IPv6" na configuração de saídas IPv6, o host precisa apontar o `fwmark 0xff` final para uma tabela de roteamento de rejeição. Por exemplo, adicione ao script de roteamento por política IPv6:

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

A lógica atual de marcação IPv6 do nftables usa o byte alto do mark (`>> 8`) para destinos domésticos e o byte baixo (`& 0xff`) para destinos internacionais. Assim, os usuários podem desativar apenas o IPv6 doméstico, apenas o IPv6 internacional ou selecionar "Desativar IPv6" nos dois grupos.

#### Persistir configurações de saída

Quando `[persist]` está ativado, o programa salva `src2mark` em `path` (padrão `/etc/nftables/wlt_src2mark.conf`) a cada `interval` segundos (padrão 5 minutos), gravando de forma atômica apenas quando o conteúdo muda. O Compose já monta `/etc/nftables/` do host no contêiner.

No `/etc/nftables.conf` do host, o snapshot deve ser incluído após a criação da tabela `inet wlt` e do mapa `src2mark`:

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

Elementos com limite de tempo preservam seu `timeout` original e o `expires` restante atual. Após reinicialização do nftables ou do host, a contagem continua a partir do último tempo restante salvo; enquanto o host está desligado, o temporizador fica pausado. Uma queda inesperada perde no máximo as alterações feitas nos últimos 5 minutos.

#### Detalhes da configuração

| Opção | Padrão | Descrição |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Endereço de escuta do serviço Web (`[::]:80` para pilha dupla) |
| `web.https.listen` | - | Endereço de escuta HTTPS (requer fornecer `cert` e `key`) |
| `ssh.listen` | `[::]:2222` | Endereço de escuta da TUI SSH |
| `ssh.host_key` | `ssh_host_key` | Caminho da chave de host SSH; gerada automaticamente se ausente (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | Caminho do arquivo de snapshot |
| `persist.interval` | `300` | Intervalo de snapshot (segundos) |
| `nftables.family` | `inet` | Família de protocolos Nftables (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nome da tabela Nftables |
| `nftables.map` | `src2mark` | Nome do Map que armazena mapeamentos IPv4 |
| `nftables.map_v6` | `None` | Nome do Map que armazena mapeamentos IPv6; quando configurado, permite escolher saída IPv6 ou "Desativar IPv6" |
| `portal.v4_host` / `portal.v6_host` | `None` | Nomes de host split-horizon para SPA de pilha dupla |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | Sobrescreve os hosts de API split-horizon conforme o hostname de acesso ao SPA; recorre a `portal.v4_host` / `portal.v6_host` se não houver correspondência |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | Domínios permitidos para acesso CORS à API (incluindo subdomínios); CORS desativado por padrão |
| `outlet_groups` | **(Obrigatório)** | Lista de grupos de saída contendo `title`, `mask` e `outlets` |
| `outlet_groups[].cn_last` | `false` | Quando `true`, ordena saídas cujo nome começa com `CN ` para o final da lista desse grupo (afeta apenas a ordem de exibição, não altera o mark) |
| `time_limits` | **(Obrigatório)** | Lista de durações selecionáveis (horas); `0` significa permanente |

### 3. Iniciar o serviço

```bash
docker compose up -d
```

⚠️ **Atenção**:
*   É obrigatório usar `network_mode: host`, caso contrário o programa não conseguirá obter o IP real do usuário nem manipular o Nftables do host.
*   O contêiner requer a permissão `NET_ADMIN`.

## Desenvolvimento local

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` é um plano de dados DNS split-forwarding voltado para roteadores Linux. Ele faz bind diretamente em cada endereço LAN/WG/Nylon da configuração (sem usar DNAT), lê em tempo real o mapa nftables do WLT pelo endereço do cliente e define o `SO_MARK` correspondente antes de conectar ao DNS público. Domínios locais são roteados preferencialmente para dnsmasq ou outros backends de IP literal; se a consulta local falhar, prossegue com a resolução pública. Consultas públicas A e AAAA usam simultaneamente endpoints upstream IPv4 e IPv6; A prefere resultados via transporte IPv4, AAAA prefere resultados via transporte IPv6, e se o transporte preferido falhar, utiliza-se a consulta da outra família já iniciada em paralelo. Outros tipos de consulta seguem a família de endereços da conexão do cliente. Em cache frio, quando uma consulta HTTPS/SVCB ou AAAA não acerta um grupo de saída não padrão, faz-se uma consulta suplementar do registro A homônimo para selecionar a saída, evitando que CNAMEs internacionais poluam o cache de endereços a jusante. Consultas A não consultam AAAA de volta; a consulta suplementar serve apenas para selecionar a saída e nunca é misturada na resposta da consulta original.
Grupos de saída não padrão acertados por A/AAAA são armazenados em cache por domínio, família de endereço do cliente e seleção WLT; enquanto o cache for válido, todos os tipos de consulta seguem esse grupo. A duração do cache é de pelo menos `cache.learned_view_min_ttl_seconds` (padrão 600 segundos), mantendo TTLs de DNS mais longos. O grupo padrão não é gravado nesse cache, e consultas sem acerto continuam sendo resolvidas pelo grupo padrão. Assim como no WLT, o roteamento dividido de DNS também é descrito por `outlet_groups`; cada grupo herda `title`, `mask`, `outlets` e `outlets_v6`, e escolhe um `dns_server` nomeado. `[policy].family` usa os mesmos valores `inet`, `ip`, `ip6` que `[nftables].family` do WLT; tabelas de família única configuram apenas o client map da família correspondente, com padrão `inet`. Os marks de roteamento são normalizados pelo bit menos significativo da máscara do grupo. `wlt-dns --config-dir` pode ler diretamente o diretório de configuração suplementar do WLT, importando dele apenas `outlet_groups`, de modo que saídas dinâmicas como Nylon não precisem manter uma segunda lista de nomes e marks.

Dentro de um grupo, `overrides` pode trocar o servidor DNS com base em uma expressão regular sobre o nome da saída selecionada; as regras são avaliadas na ordem de configuração, valendo a primeira correspondência. Por exemplo, para fazer as saídas do grupo "海外出口" cujos nomes começam com `CN ` usarem Aliyun:

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

Um override substitui apenas o servidor DNS usado por esse grupo de saída, não alterando a máscara do grupo, a classificação de endereços ou a semântica do grupo padrão. `server.max_response_ttl` limita apenas o TTL do registro retornado aos clientes; o cache interno continua expirando pelo TTL original do upstream, evitando que clientes continuem usando resultados da saída antiga por muito tempo após trocar de saída.

Veja um exemplo de configuração em [`wlt-dns.example.toml`](wlt-dns.example.toml):

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

O `nixosModules.default` do Flake fornece `services.wlt` e `services.wltDns` independentes entre si. Quando ambos os processos precisarem compartilhar o pacote e o diretório de configuração suplementar, configure-os explicitamente a partir da mesma fonte:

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

O ambiente de produção exige `CAP_NET_BIND_SERVICE` (escutar na porta 53) e `CAP_NET_ADMIN` (ler netfilter netlink e definir `SO_MARK`). O escopo de exposição dos endereços de escuta, pontos de entrada de clientes e do backend 1053 deve ser gerenciado pelo firewall de borda; o `wlt-dns` não reimplementa ACLs.

## Persistência e observações

1.  **Perda ao reiniciar**: Os dados do Map do Nftables (isto é, o estado de seleção de saída dos usuários) ficam armazenados na memória do kernel. **Após reiniciar o servidor, esses estados são redefinidos e todos os usuários voltam para a saída padrão**.
    *   Ative `[persist]` e inclua o arquivo de snapshot na configuração de inicialização do nftables para restaurar entre reinicializações (veja acima).
2.  **Configuração de roteamento**: Certifique-se de que seu sistema Linux já tenha os respectivos `ip rule` e `ip route` configurados.
    *   Exemplo: `ip rule add fwmark 0x1 table 100` (a tabela 100 contém a rota padrão pela China Telecom)

## Licença

MIT
