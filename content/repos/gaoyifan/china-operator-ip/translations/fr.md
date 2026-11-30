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

# Base de données d'adresses IP des opérateurs chinois

Base de données d'adresses IP classées selon les opérateurs réseau chinois.

## Pourquoi créer ce projet

Dans le domaine de l'analyse et de l'exploitation des données BGP/ASN en Chine, il existe principalement des services commerciaux tels que [ipip.net](https://www.ipip.net), dont les bases d'IP par opérateur offrent une grande précision.

Avec le développement continu d'Internet, le protocole Border Gateway Protocol (BGP) est devenu un protocole fondamental indispensable pour traiter des données de routage à grande échelle. Grâce au BGP, de nouvelles adresses IP (ou préfixes) peuvent être annoncées sur l'Internet mondial et apprises puis jointes par d'autres systèmes autonomes. Les données BGP constituent ainsi une base précieuse pour analyser l'appartenance et classer les IP des opérateurs.

Cependant, la plupart des bases d'IP en Chine s'appuient actuellement sur la [base de données WHOIS](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) comme source de données. Bien que WHOIS indique l'organisme d'enregistrement d'une IP, il ne reflète pas l'utilisation réelle, ce qui entraîne une classification inexacte de certaines adresses IP qui ne sont pas annoncées directement par un opérateur. Des entreprises comme ipip.net, qui ont commencé tôt à combiner les données BGP et ASN pour leurs analyses, fournissent des services riches et précis, mais leurs données de haute qualité sont payantes.

Ayant déjà utilisé des données BGP dans d'autres projets, j'ai structuré et publié le code associé dans un esprit open source, donnant naissance à ce projet. Cette base d'IP peut être utilisée avec souplesse dans de nombreux scénarios : par exemple, [@ustclug](https://github.com/ustclug) l'utilise pour la résolution DNS scindée (split-view) sur des serveurs DNS faisant autorité, ou comme référence pour le routage du trafic sortant par opérateur.

En raison des limites de temps et d'efforts personnels, la couverture IP de ce projet peut difficilement égaler celle des fournisseurs commerciaux, en particulier pour les adresses liées à certains nœuds dorsaux où des omissions peuvent exister, bien que cela ait généralement peu d'impact pour la majorité des utilisateurs.

Pour toute suggestion ou problème, n'hésitez pas à nous faire part de vos retours via une [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Opérateurs inclus

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <obsolète>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <expérimental>
* Google China (googlecn) <expérimental>

*P.S. En raison de la fusion entre China Mobile et China TieTong, l'ensemble TieTong est obsolète ; voir l'[issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10).*

*P.S. Les adresses IP du groupe Dr. Peng (y compris Dr. Peng Data, Beijing Telecom, Great Wall Broadband et Broadband Tong) ne sont pas toutes annoncées par un système autonome indépendant ; la majorité sont encore annoncées pour son compte par China Telecom, China Unicom et CSTNET. Ainsi, les adresses figurant dans cette [liste](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) ne représentent qu'une partie des adresses IP détenues par Dr. Peng, et ces IP disposent simultanément des deux sorties amont China Telecom et China Unicom. Voir l'[issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2).*

*P.S. `china` est généré à partir des données BGP et peut être utilisé pour le partage de trafic DNS. `china-rir` le complète avec les adresses enregistrées en Chine auprès des RIR pour lesquelles aucune annonce BGP n'a été observée. Si vous avez uniquement besoin d'un ensemble autonome d'adresses chinoises généré à partir des données d'allocation RIR, consultez le projet [chnroutes2](https://github.com/misakaio/chnroutes2).*

Les listes d'opérateurs sont classées selon le chemin BGP : en remontant depuis l'origine, on vérifie le suffixe commun du chemin et on s'arrête au premier opérateur connu rencontré. Par conséquent, les adresses CERNET transitant par China Telecom restent attribuées à CERNET, et les réseaux en aval peuvent également être rattachés à leur opérateur amont commun. Si un même préfixe est annoncé par plusieurs ASN d'origine, il peut apparaître dans plusieurs listes ; ces listes ne sont pas garanties comme strictement mutuellement exclusives. Pour les règles détaillées, voir [l'algorithme de classification](docs/algorithm.md#processing-steps).

## Comment obtenir les données

### Méthode 1 : Utiliser les résultats pré-générés

Les listes d'IP (au format CIDR) sont conservées dans la branche [ip-lists](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) du dépôt et mises à jour automatiquement chaque jour via GitHub Actions.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

Elles sont également accessibles depuis les sites suivants :

| Opérateur | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| Chine (BGP uniquement) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| Chine (BGP + repli sur enregistrements RIR) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Statistiques | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Notes sur les miroirs :
* **EdgeOne Pages** : Miroir complet en Chine continentale
* **GitHub Pages** : Miroir complet hors de Chine continentale

### Méthode 2 : Générer à partir des données BGP

#### Installer les dépendances

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### Générer les listes d'IP

```shell
just
```

Remarque : exécutez `just --list` pour afficher toutes les commandes disponibles.

Pour l'ensemble `china`, `trusted_transit_operators` dans `operators.yaml` définit les opérateurs nationaux de confiance. Cela inclut actuellement China Telecom, China Mobile, China Unicom, CSTNET et CERNET. CERNET utilise l'ensemble complet de correspondance de nom `cernet`, qui inclut déjà AS4538 et AS23910, il n'est donc pas nécessaire de configurer séparément les ASN dorsaux.

Lors de la génération, on vérifie en remontant depuis l'extrémité origin de chaque `AS_PATH` un suffixe CN contigu. Pour chaque ASN d'origine, dès qu'au moins un chemin observé contient un ASN d'opérateur de confiance dans son suffixe CN contigu, les préfixes annoncés par cet ASN sont intégrés à l'ensemble `china` ; l'analyse s'arrête immédiatement au premier ASN non-CN ou de pays inconnu, sans traverser un transit étranger pour rechercher des opérateurs nationaux.

`exclude_asn` exclut AS142111 et AS45102, qui disposent de chemins nationaux de confiance et annoncent des plages d'adresses étrangères connues.

`just gen china` génère la liste contenant uniquement la classification BGP. `just gen china-rir` lit également les extended delegated statistics d'AFRINIC, APNIC, ARIN, LACNIC et RIPE NCC, afin de compléter avec les adresses IPv4/IPv6 enregistrées pour des organisations chinoises dont aucune annonce spécifique n'a été observée dans aucune RIB. Dès qu'un ASN quelconque est observé annonçant l'une de ces adresses, celle-ci est classée selon les règles BGP. L'entrée d'enregistrement normalisée est enregistrée dans `result/.china-rir.registered.txt`. Voir les [notes d'implémentation de l'Issue #45](docs/issue-45-fallback-prefixes.md) pour plus de détails.

Vous pouvez consulter l'ensemble généré des ASN de confiance avec la commande suivante :

```shell
just trusted_transit_asn china
```

Le code source Rust du programme de classification BGP se trouve dans `src/` à la racine du dépôt ; l'exécution de `just dependency` le compile dans le dépôt actuel. Il lit directement les instantanés locaux `rib-*` et est modifié et vérifié avec les règles de génération dans le même commit et la même CI.

## Projets communautaires associés

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip) : Fichiers GeoIP personnalisables et ensembles de règles en plusieurs formats pour des logiciels comme Nginx, V2Ray, Clash, Surge, sing-box, etc.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip) : Ensembles de règles pour sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list) : Ensembles de règles pour dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts) : Ensembles de règles utilisés par smartdns

## Remerciements

* Merci à [boj](https://ring0.me) pour l'[idée de conception](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## Licence

[MIT License](LICENSE)
