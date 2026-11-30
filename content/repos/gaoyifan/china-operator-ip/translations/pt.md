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

# Banco de dados de endereços IP de operadoras da China

Banco de dados de endereços IP classificados por operadoras de rede chinesas.

## Por que criar este projeto

Na área de análise e aplicação de dados BGP/ASN na China, existem atualmente principalmente serviços comerciais como o [ipip.net](https://www.ipip.net), cujos bancos de dados de IP por operadora apresentam alta precisão.

Com o desenvolvimento contínuo da Internet, o Border Gateway Protocol (BGP) tornou-se um dos protocolos fundamentais indispensáveis para lidar com dados de roteamento em larga escala. Por meio do BGP, novos endereços IP (ou prefixos) podem ser anunciados globalmente na Internet e aprendidos e alcançados por outros sistemas autônomos. Portanto, os dados BGP fornecem uma base valiosa para analisar a titularidade e classificar IPs de operadoras.

No entanto, a maioria dos bancos de dados de IP na China atualmente depende do [banco de dados WHOIS](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) como fonte de dados. Embora o WHOIS indique a organização registrante de um IP, ele não reflete o uso real, o que faz com que alguns endereços IP que não são anunciados diretamente por uma operadora sejam classificados de forma imprecisa. Empresas como a ipip.net, que começaram cedo a combinar dados BGP e ASN para análise, oferecem serviços de dados ricos e precisos, mas seus dados de alta qualidade são pagos.

Como já utilizei dados BGP em outros projetos, organizei e publiquei o código relacionado com base na ideia de código aberto, dando origem a este projeto. Este banco de dados de IP pode ser aplicado de forma flexível em diversos cenários; por exemplo, o [@ustclug](https://github.com/ustclug) o utiliza para resolução DNS dividida em servidores DNS autoritativos, ou como referência para roteamento de tráfego de saída por operadora.

Devido às limitações de tempo e esforço pessoal, a cobertura de IPs deste projeto dificilmente se equipara à de provedores comerciais, especialmente em endereços relacionados a alguns nós de backbone, onde podem ocorrer omissões; no entanto, esses casos geralmente têm pouco impacto para a maioria dos usuários.

Se você tiver sugestões ou problemas, sinta-se à vontade para enviar feedback por meio de uma [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Operadoras incluídas

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <descontinuado>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <experimental>
* Google China (googlecn) <experimental>

*P.S. Como a China Mobile e a China TieTong se fundiram, o conjunto da TieTong foi descontinuado; veja os detalhes na [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10).*

*P.S. Os endereços IP do grupo Dr. Peng (incluindo Dr. Peng Data, Beijing Telecom, Great Wall Broadband e Broadband Tong) não são todos anunciados por um sistema autônomo independente; a maioria ainda é anunciada em seu nome pela China Telecom, China Unicom e CSTNET. Portanto, os endereços na [lista](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) representam apenas parte dos endereços IP pertencentes à Dr. Peng, e esses IPs possuem simultaneamente saídas upstream tanto pela China Telecom quanto pela China Unicom. Veja os detalhes na [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2).*

*P.S. `china` é gerado a partir de dados BGP e pode ser usado para divisão de tráfego DNS. `china-rir` complementa isso com endereços registrados para a China pelos RIRs para os quais não foi observado anúncio BGP. Se você precisar apenas de um conjunto independente de endereços da China gerado a partir dos dados de alocação dos RIRs, consulte o projeto [chnroutes2](https://github.com/misakaio/chnroutes2).*

As listas de operadoras são classificadas com base no caminho BGP: a partir da origem, verifica-se o sufixo comum do caminho para cima, parando na operadora conhecida mais próxima. Assim, endereços da CERNET transitados pela China Telecom continuam atribuídos à CERNET, e redes downstream também podem ser atribuídas à sua operadora upstream comum. Se o mesmo prefixo for anunciado por múltiplos ASNs de origem, ele ainda poderá aparecer em múltiplas listas; não há garantia de que essas listas sejam estritamente mutuamente exclusivas. Para regras detalhadas, consulte o [algoritmo de classificação](docs/algorithm.md#processing-steps).

## Como obter os dados

### Método 1: Usar resultados pré-gerados

As listas de IPs (em formato CIDR) são armazenadas na branch [ip-lists](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) do repositório e atualizadas automaticamente todos os dias pelo GitHub Actions.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

Também podem ser obtidas nos seguintes sites:

| Operadora | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| China (apenas BGP) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| China (BGP + fallback de registro RIR) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Estatísticas | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Notas sobre os espelhos:
* **EdgeOne Pages**: Espelho completo na China continental
* **GitHub Pages**: Espelho completo fora da China continental

### Método 2: Gerar a partir de dados BGP

#### Instalar dependências

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### Gerar listas de IPs

```shell
just
```

Nota: Execute `just --list` para ver todos os comandos disponíveis.

Para o conjunto `china`, `trusted_transit_operators` em `operators.yaml` define as operadoras domésticas confiáveis. Atualmente inclui China Telecom, China Mobile, China Unicom, CSTNET e CERNET. A CERNET utiliza o conjunto completo de correspondência por nome `cernet`, que já inclui AS4538 e AS23910, não sendo necessário configurar ASNs de backbone separadamente.

Durante a geração, verifica-se para cima a partir da extremidade origin de cada `AS_PATH` um sufixo CN contínuo. Para cada ASN de origem, desde que pelo menos um caminho observado contenha um ASN de operadora confiável em seu sufixo CN contínuo, os prefixos anunciados por esse ASN entram no conjunto `china`; ao encontrar o primeiro ASN que não seja CN ou cujo país seja desconhecido, a verificação para imediatamente, não podendo atravessar trânsito internacional para buscar operadoras domésticas.

`exclude_asn` exclui AS142111 e AS45102, que possuem caminhos domésticos confiáveis e anunciam blocos de endereços estrangeiros conhecidos.

`just gen china` gera a lista contendo apenas a classificação BGP. `just gen china-rir` também lê as extended delegated statistics de AFRINIC, APNIC, ARIN, LACNIC e RIPE NCC, complementando os endereços IPv4/IPv6 registrados para organizações chinesas para os quais nenhum anúncio específico foi observado em nenhuma RIB. Assim que qualquer ASN for observado anunciando um desses endereços, ele será classificado de acordo com as regras BGP. A entrada de registro normalizada é salva em `result/.china-rir.registered.txt`. Consulte as [notas de implementação da Issue #45](docs/issue-45-fallback-prefixes.md) para mais detalhes.

Você pode visualizar o conjunto gerado de ASNs confiáveis com o seguinte comando:

```shell
just trusted_transit_asn china
```

O código-fonte em Rust do programa de classificação BGP fica em `src/` no nível superior do repositório; executar `just dependency` o compila no repositório atual. Ele lê diretamente os snapshots locais `rib-*` e é modificado e verificado em conjunto com as regras de geração no mesmo commit e CI.

## Projetos relacionados da comunidade

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Arquivos GeoIP e conjuntos de regras personalizáveis em vários formatos para softwares como Nginx, V2Ray, Clash, Surge, sing-box, etc.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): Conjuntos de regras para sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): Conjuntos de regras para dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): Conjuntos de regras usados pelo smartdns

## Agradecimentos

* Agradecimentos a [boj](https://ring0.me) pela [ideia de design](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## Licença

[MIT License](LICENSE)
