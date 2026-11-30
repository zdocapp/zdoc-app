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

# China Operator IP Address Database

An IP address database categorized by Chinese network operators.

## Why Create This Project

In China, commercial services such as [ipip.net](https://www.ipip.net) are currently the main options for BGP/ASN data analysis and applications, offering high accuracy for operator IP databases.

As the Internet continues to evolve, the Border Gateway Protocol (BGP) has become an indispensable foundational protocol for handling large-scale routing data. Through BGP, new IP addresses (or prefixes) can be announced to the global Internet and learned and reached by other autonomous systems. Therefore, BGP data provides a valuable foundation for analyzing ownership and classifying operator IPs.

However, most IP databases in China currently rely on the [WHOIS database](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) as their data source. While WHOIS indicates the registering organization of an IP, it does not reflect actual usage, causing some IP addresses not directly announced by an operator to be inaccurately classified. Companies like ipip.net, which started combining BGP and ASN data early on, provide rich and accurate data services, though their high-quality data requires a paid subscription.

Having used BGP data in other projects, I organized and published the relevant code in the spirit of open source, forming this project. This IP database can be flexibly applied to various scenarios—for example, [@ustclug](https://github.com/ustclug) uses it for split-view DNS resolution in authoritative DNS servers, or as a reference for operator-based egress traffic routing.

Due to limited personal time and effort, the IP coverage of this project cannot match commercial providers, especially for addresses associated with certain backbone nodes, where omissions may occur; however, these cases generally have little impact on most users.

If you have suggestions or issues, feel free to share feedback via an [issue](https://github.com/gaoyifan/china-operator-ip/issues).

## Included Operators

* China Telecom (chinanet)
* China Mobile (cmcc)
* China Unicom (unicom)
* ~~China TieTong (tietong)~~ <deprecated>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <experimental>
* Google China (googlecn) <experimental>

*P.S. Because China Mobile and China TieTong merged, the TieTong set has been deprecated; see [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10) for details.*

*P.S. IP addresses belonging to the Dr. Peng Group (including Dr. Peng Data, Beijing Telecom, Great Wall Broadband, and Broadband Tong) are not all announced by an independent autonomous system; most are still announced on their behalf by China Telecom, China Unicom, and CSTNET. Therefore, the addresses in this [list](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) are only part of the IP addresses owned by Dr. Peng, and these IPs simultaneously have both China Telecom and China Unicom as upstream exits. See [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2) for details.*

*P.S. `china` is generated from BGP data and can be used for DNS traffic splitting. `china-rir` supplements it with addresses registered to China by RIRs for which no BGP announcement has been observed. If you only need a standalone China address set generated from RIR allocation data, refer to the [chnroutes2](https://github.com/misakaio/chnroutes2) project.*

Operator lists are classified based on BGP paths: starting from the origin, the common path suffix is checked upward and stops at the nearest known operator. Therefore, CERNET addresses transited through China Telecom are still attributed to CERNET, and downstream networks can also be attributed to their common upstream operator. If the same prefix is announced by multiple origin ASNs, it may still appear in multiple lists; these lists are not guaranteed to be strictly mutually exclusive. See [Classification Algorithm](docs/algorithm.md#processing-steps) for detailed rules.

## How to Obtain the Data

### Method 1: Use Pre-generated Results

The IP lists (in CIDR format) are stored in the [ip-lists branch](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) of the repository and are automatically updated daily by GitHub Actions.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

They can also be fetched from the following sites:

| Operator | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| China (BGP only) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| China (BGP + RIR registration fallback) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| China Telecom | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| China Mobile | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| China Unicom | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google China | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| Statistics | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

Mirror notes:
* **EdgeOne Pages**: Full mirror inside Mainland China
* **GitHub Pages**: Full mirror outside Mainland China

### Method 2: Generate from BGP Data

#### Install Dependencies

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### Generate IP Lists

```shell
just
```

Note: Run `just --list` to view all available commands.

For the `china` set, `trusted_transit_operators` in `operators.yaml` defines trusted domestic operators. Currently this includes China Telecom, China Mobile, China Unicom, CSTNET, and CERNET. CERNET uses the full `cernet` name-matching set, which already includes AS4538 and AS23910, so no separate backbone ASN configuration is needed.

During generation, each `AS_PATH` is checked upward from the origin end for a contiguous CN suffix. For each origin ASN, as long as at least one observed path contains a trusted operator ASN in its contiguous CN suffix, the prefixes announced by that ASN enter the `china` set; scanning stops immediately upon encountering the first non-CN or unknown-country ASN, and cannot cross overseas transit to look for domestic operators.

`exclude_asn` excludes AS142111 and AS45102, which have trusted domestic paths and announce known overseas address blocks.

`just gen china` generates the list containing only BGP classifications. `just gen china-rir` also reads the extended delegated statistics from AFRINIC, APNIC, ARIN, LACNIC, and RIPE NCC, supplementing IPv4/IPv6 addresses registered to Chinese organizations for which no specific announcement was observed in any RIB. Once any ASN is observed announcing one of these addresses, it is classified according to BGP rules. The normalized registration input is saved in `result/.china-rir.registered.txt`. See [Issue #45 Implementation Notes](docs/issue-45-fallback-prefixes.md) for details.

You can inspect the generated set of trusted ASNs with the following command:

```shell
just trusted_transit_asn china
```

The Rust source code for the BGP classifier is located in `src/` at the top level of the repository; running `just dependency` builds it in the current repository. It reads local `rib-*` snapshots directly and is modified and verified together with the generation rules in the same commit and CI.

## Related Community Projects

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Customizable GeoIP files and rulesets in multiple formats for software such as Nginx, V2Ray, Clash, Surge, sing-box, etc.
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): Rulesets for sing-box
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): Rulesets for dnsmasq
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): Rulesets used by smartdns

## Acknowledgments

* Thanks to [boj](https://ring0.me) for the [design idea](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## License

[MIT License](LICENSE)
