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

# IP-Adressdatenbank chinesischer Netzbetreiber

Eine nach chinesischen Netzbetreibern klassifizierte IP-Adressdatenbank.

## Warum dieses Projekt entstanden ist

Im Bereich der BGP/ASN-Datenanalyse und -anwendung in China gibt es derzeit hauptsächlich kommerzielle Dienste wie [ipip.net](https://www.ipip.net), deren betreiberbasierte IP-Datenbanken eine hohe Genauigkeit aufweisen.

Mit der kontinuierlichen Weiterentwicklung des Internets hat sich das Border Gateway Protocol (BGP) zu einem unverzichtbaren Basisprotokoll für die Verarbeitung großskaliger Routing-Daten entwickelt. Über BGP können neue IP-Adressen (oder Präfixe) weltweit im Internet angekündigt und von anderen autonomen Systemen gelernt und erreicht werden. Daher liefern BGP-Daten eine wertvolle Datengrundlage für die Analyse von Zugehörigkeiten und die Klassifizierung von Betreiber-IPs.

Allerdings stützen sich die meisten IP-Datenbanken in China derzeit auf die [WHOIS-Datenbank](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) als Datenquelle. WHOIS gibt zwar die Registrierungsstelle einer IP an, spiegelt jedoch nicht die tatsächliche Nutzung wider, was dazu führt, dass einige IP-Adressen, die nicht direkt von einem Betreiber angekündigt werden, ungenau klassifiziert werden. Unternehmen wie ipip.net, die frühzeitig damit begonnen haben, BGP- und ASN-Daten kombiniert auszuwerten, können vergleichsweise umfangreiche und genaue Datendienste anbieten, doch die hochwertigen Daten sind kostenpflichtig.

Da ich in anderen Projekten bereits BGP-Daten verwendet habe, habe ich aus dem Open-Source-Gedanken heraus den entsprechenden Code aufbereitet und veröffentlicht, woraus dieses Projekt entstanden ist. Diese IP-Datenbank lässt sich flexibel in verschiedenen Szenarien einsetzen – beispielsweise nutzt [@ustclug](https://github.com/ustclug) sie für Split-Horizon-DNS-Auflösung in autoritativen DNS-Servern oder als Referenz für betreiberbasiertes Egress-Traffic-Routing.

Aufgrund begrenzter persönlicher Kapazitäten kann die IP-Abdeckung dieses Projekts kaum mit kommerziellen Anbietern mithalten; insbesondere bei Adressen im Zusammenhang mit einigen Backbone-Knoten kann es Lücken geben, die jedoch für die meisten Nutzer kaum ins Gewicht fallen.

Bei Vorschlägen oder Problemen freuen wir uns über Feedback über ein [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Enthaltenen Netzbetreiber

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <veraltet>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <experimentell>
* Google China (googlecn) <experimentell>

*P.S. Da China Mobile und China TieTong fusioniert haben, ist das TieTong-Set veraltet; Details siehe [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10).*

*P.S. Die IP-Adressen der Dr. Peng Group (einschließlich Dr. Peng Data, Beijing Telecom, Great Wall Broadband, Broadband Tong) werden nicht alle über ein eigenes autonomes System angekündigt; ein Großteil der Adressen wird weiterhin stellvertretend von China Telecom, China Unicom und CSTNET angekündigt. Daher enthält die [Liste](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) nur einen Teil der IP-Adressen im Besitz von Dr. Peng, und diese IPs verfügen gleichzeitig über Upstream-Ausgänge über China Telecom und China Unicom. Details siehe [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2).*

*P.S. `china` wird auf Basis von BGP-Daten generiert und eignet sich für DNS-Traffic-Splitting. `china-rir` ergänzt dies um Adressen, die bei RIRs für China registriert sind, für die jedoch keine BGP-Ankündigung beobachtet wurde. Wenn lediglich ein eigenständiges, auf RIR-Zuweisungsdaten basierendes China-Adressset benötigt wird, sei auf das Projekt [chnroutes2](https://github.com/misakaio/chnroutes2) verwiesen.*

Die Betreiberlisten werden anhand des BGP-Pfads klassifiziert: Vom Origin ausgehend wird das gemeinsame Pfadsuffix aufwärts geprüft und beim nächstgelegenen bekannten Betreiber angehalten. Daher bleiben über China Telecom geroutete CERNET-Adressen weiterhin CERNET zugeordnet, und nachgelagerte Netze können ebenfalls ihrem gemeinsamen Upstream-Betreiber zugeordnet werden. Wird dasselbe Präfix von mehreren Origin-ASNs angekündigt, kann es weiterhin in mehreren Listen erscheinen; eine strikte Disjunktheit der Listen wird nicht garantiert. Ausführliche Regeln siehe [Klassifizierungsalgorithmus](docs/algorithm.md#processing-steps).

## So erhalten Sie die Daten

### Methode 1: Vorgefertigte Ergebnisse verwenden

Die IP-Listen (im CIDR-Format) werden im [ip-lists-Branch](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) des Repositorys gespeichert und täglich automatisch über GitHub Actions aktualisiert.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

Sie können auch über folgende Seiten abgerufen werden:

| Netzbetreiber | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| China (nur BGP) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| China (BGP + RIR-Registrierungs-Fallback) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Statistik | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Hinweise zu den Mirrors:
* **EdgeOne Pages**: Vollständiger Mirror innerhalb Festlandchinas
* **GitHub Pages**: Vollständiger Mirror außerhalb Festlandchinas

### Methode 2: Aus BGP-Daten generieren

#### Abhängigkeiten installieren

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### IP-Listen generieren

```shell
just
```

Hinweis: Führen Sie `just --list` aus, um alle verfügbaren Befehle anzuzeigen.

Für das `china`-Set definiert `trusted_transit_operators` in `operators.yaml` vertrauenswürdige inländische Betreiber. Derzeit umfasst dies China Telecom, China Mobile, China Unicom, CSTNET und CERNET. CERNET verwendet das vollständige `cernet`-Namensabgleich-Set, das AS4538 und AS23910 bereits enthält, sodass keine separate Konfiguration von Backbone-ASNs erforderlich ist.

Bei der Generierung wird vom Origin-Ende jedes `AS_PATH` aus aufwärts nach einem zusammenhängenden CN-Suffix gesucht. Für jede Origin-ASN gilt: Sobald mindestens ein beobachteter Pfad im zusammenhängenden CN-Suffix eine vertrauenswürdige Betreiber-ASN enthält, werden die von dieser ASN angekündigten Präfixe in das `china`-Set aufgenommen; beim ersten Nicht-CN-ASN oder ASN mit unbekanntem Land wird sofort abgebrochen, ohne über ausländischen Transit weiter nach inländischen Betreibern zu suchen.

`exclude_asn` schließt AS142111 und AS45102 aus, die über vertrauenswürdige inländische Pfade verfügen und bekannte ausländische Adressbereiche ankündigen.

`just gen china` erzeugt die Liste ausschließlich mit BGP-Klassifizierung. `just gen china-rir` liest zusätzlich die Extended Delegated Statistics von AFRINIC, APNIC, ARIN, LACNIC und RIPE NCC ein und ergänzt IPv4/IPv6-Adressen, die für chinesische Organisationen registriert sind und für die in keinem RIB eine konkrete Ankündigung beobachtet wurde. Sobald beobachtet wird, dass eine beliebige ASN eine dieser Adressen ankündigt, wird diese nach den BGP-Regeln klassifiziert. Die normalisierten Registrierungsdaten werden in `result/.china-rir.registered.txt` gespeichert. Details siehe [Erläuterung zur Implementierung von Issue #45](docs/issue-45-fallback-prefixes.md).

Mit folgendem Befehl lässt sich das generierte Set vertrauenswürdiger ASNs anzeigen:

```shell
just trusted_transit_asn china
```

Der Rust-Quellcode des BGP-Klassifizierungsprogramms befindet sich in `src/` auf oberster Ebene des Repositorys; durch Ausführen von `just dependency` wird er im aktuellen Repository gebaut. Es liest direkt lokale `rib-*`-Snapshots und wird zusammen mit den Generierungsregeln im selben Commit und in derselben CI geändert und verifiziert.

## Verwandte Community-Projekte

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Anpassbare GeoIP-Dateien und Regelsets in verschiedenen Formaten für Software wie Nginx, V2Ray, Clash, Surge, sing-box usw.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): Regelsets für sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): Regelsets für dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): Regelsets für smartdns

## Danksagung

* Vielen Dank an [boj](https://ring0.me) für die [Design-Idee](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## Lizenz

[MIT License](LICENSE)
