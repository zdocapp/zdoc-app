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

# База данных IP-адресов китайских операторов связи

База данных IP-адресов, классифицированная по китайским сетевым операторам.

## Зачем создан этот проект

В Китае в области анализа и применения данных BGP/ASN в настоящее время в основном используются коммерческие сервисы, такие как [ipip.net](https://www.ipip.net), чьи базы IP по операторам обладают высокой точностью.

По мере дальнейшего развития Интернета протокол Border Gateway Protocol (BGP) стал одним из незаменимых базовых протоколов для обработки крупномасштабных данных маршрутизации. Через BGP новые IP-адреса (или префиксы) могут анонсироваться по всему Интернету и изучаться другими автономными системами. Таким образом, данные BGP обеспечивают ценную основу для анализа принадлежности и классификации операторских IP.

Однако большинство баз IP в Китае в настоящее время опираются на [базу данных WHOIS](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) в качестве источника данных. Хотя WHOIS указывает организацию, зарегистрировавшую IP, он не отражает фактического использования, из-за чего некоторые IP-адреса, не анонсируемые напрямую оператором, классифицируются неточно. Компании вроде ipip.net, которые рано начали комбинировать данные BGP и ASN для анализа, предоставляют богатые и точные сервисы данных, однако их высококачественные данные являются платными.

Поскольку я уже использовал данные BGP в других проектах, в духе открытого исходного кода я упорядочил и опубликовал соответствующий код, что и привело к созданию этого проекта. Эту базу IP можно гибко применять в различных сценариях: например, [@ustclug](https://github.com/ustclug) использует её для раздельного разрешения DNS на авторитетных DNS-серверах, а также она может служить ориентиром для маршрутизации исходящего трафика по операторам.

Из-за ограниченных личных ресурсов охват IP в этом проекте вряд ли сможет сравниться с коммерческими провайдерами, особенно в части адресов, связанных с некоторыми магистральными узлами, где возможны пропуски, однако для большинства пользователей это обычно не оказывает существенного влияния.

Если у вас есть предложения или вы обнаружили проблему, пожалуйста, сообщите об этом через [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Включённые операторы

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <устарело>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <экспериментальный>
* Google China (googlecn) <экспериментальный>

*P.S. Поскольку China Mobile и China TieTong объединились, набор TieTong устарел; подробности см. в [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10).*

*P.S. Не все IP-адреса группы Dr. Peng (включая Dr. Peng Data, Beijing Telecom, Great Wall Broadband и Broadband Tong) анонсируются из собственной автономной системы; большая часть адресов по-прежнему анонсируется от их имени через China Telecom, China Unicom и CSTNET. Поэтому в этом [списке](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) представлена лишь часть IP-адресов, принадлежащих Dr. Peng, и эти IP одновременно имеют два вышестоящих выхода — China Telecom и China Unicom. Подробности см. в [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2).*

*P.S. Набор `china` формируется на основе данных BGP и может использоваться для разделения DNS-трафика. Набор `china-rir` дополняет его адресами, зарегистрированными за Китаем в RIR, для которых не наблюдалось BGP-анонсов. Если вам нужен только отдельный набор адресов Китая, сформированный на основе данных распределения RIR, обратитесь к проекту [chnroutes2](https://github.com/misakaio/chnroutes2).*

Списки операторов классифицируются по пути BGP: начиная от origin, вверх проверяется общий суффикс пути и останавливается на ближайшем известном операторе. Поэтому адреса CERNET, проходящие транзитом через China Telecom, по-прежнему относятся к CERNET, а нижестоящие сети также могут быть отнесены к их общему вышестоящему оператору. Если один и тот же префикс анонсируется несколькими origin ASN, он может попасть в несколько списков; строгая взаимная исключительность списков не гарантируется. Подробные правила см. в [алгоритме классификации](docs/algorithm.md#processing-steps).

## Как получить данные

### Способ 1: Использовать готовые результаты

Списки IP (в формате CIDR) хранятся в ветке [ip-lists](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) репозитория и ежедневно автоматически обновляются с помощью GitHub Actions.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

Их также можно получить на следующих сайтах:

| Оператор | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| Китай (только BGP) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| Китай (BGP + резерв по данным RIR) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Статистика | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Примечания к зеркалам:
* **EdgeOne Pages**: Полное зеркало в материковом Китае
* **GitHub Pages**: Полное зеркало за пределами материкового Китая

### Способ 2: Сгенерировать из данных BGP

#### Установка зависимостей

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### Генерация списков IP

```shell
just
```

Примечание: выполните `just --list`, чтобы посмотреть все доступные команды.

Для набора `china` параметр `trusted_transit_operators` в `operators.yaml` определяет доверенных внутренних операторов. В настоящее время сюда входят China Telecom, China Mobile, China Unicom, CSTNET и CERNET. CERNET использует полный набор сопоставления по имени `cernet`, который уже включает AS4538 и AS23910, поэтому отдельно настраивать магистральные ASN не требуется.

При генерации от конца origin каждого `AS_PATH` вверх проверяется непрерывный суффикс CN. Для каждого origin ASN, если хотя бы один наблюдаемый путь содержит доверенного операторского ASN в своём непрерывном суффиксе CN, префиксы, анонсируемые этим ASN, включаются в набор `china`; при встрече первого ASN не из CN или с неизвестной страной проверка немедленно прекращается, и пересекать зарубежный транзит в поиске внутренних операторов нельзя.

`exclude_asn` исключает AS142111 и AS45102, которые имеют доверенные внутренние пути и анонсируют известные зарубежные адресные блоки.

`just gen china` формирует список только на основе BGP-классификации. `just gen china-rir` также считывает extended delegated statistics от AFRINIC, APNIC, ARIN, LACNIC и RIPE NCC, дополняя IPv4/IPv6-адреса, зарегистрированные за китайскими организациями, для которых ни в одном RIB не наблюдалось конкретного анонса. Как только любой ASN будет замечен в анонсировании одного из этих адресов, он классифицируется по правилам BGP. Нормализованные регистрационные данные сохраняются в `result/.china-rir.registered.txt`. Подробности см. в [описании реализации Issue #45](docs/issue-45-fallback-prefixes.md).

Посмотреть сгенерированный набор доверенных ASN можно следующей командой:

```shell
just trusted_transit_asn china
```

Исходный код программы BGP-классификации на Rust находится в каталоге `src/` на верхнем уровне репозитория; выполнение `just dependency` собирает её в текущем репозитории. Она напрямую читает локальные снимки `rib-*` и изменяется и проверяется вместе с правилами генерации в одном коммите и CI.

## Связанные проекты сообщества

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Настраиваемые файлы GeoIP и наборы правил в различных форматах для ПО вроде Nginx, V2Ray, Clash, Surge, sing-box и т.д.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): Наборы правил для sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): Наборы правил для dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): Наборы правил для smartdns

## Благодарности

* Благодарность [boj](https://ring0.me) за [идею проектирования](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## Лицензия

[MIT License](LICENSE)
