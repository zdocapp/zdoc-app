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

# 중국 통신사별 IP 주소 데이터베이스

중국 네트워크 통신사를 기준으로 분류한 IP 주소 데이터베이스입니다.

## 이 프로젝트를 만든 이유

중국 내 BGP/ASN 데이터 분석 및 활용 분야에서는 현재 주로 [ipip.net](https://www.ipip.net) 같은 상용 서비스가 사용되며, 통신사별 IP 데이터베이스의 정확도가 높은 편입니다.

인터넷이 지속적으로 발전하면서 Border Gateway Protocol(BGP)은 대규모 라우팅 데이터를 처리하는 데 필수적인 기반 프로토콜 중 하나가 되었습니다. BGP를 통해 새로운 IP 주소(또는 프리픽스)가 전 세계 인터넷에 공표되고, 다른 자율 시스템(AS)이 이를 학습하여 접근할 수 있습니다. 따라서 BGP 데이터는 소유권 분석과 통신사별 IP 분류를 위한 귀중한 데이터 기반을 제공합니다.

하지만 현재 중국 내 대부분의 IP 데이터베이스는 [WHOIS 데이터베이스](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz)를 데이터 소스로 의존하고 있습니다. WHOIS는 IP의 등록 기관을 표시할 수는 있지만 실제 사용 현황을 반영하지 못하므로, 통신사가 직접 공표하지 않은 일부 IP 주소가 부정확하게 분류되는 문제가 발생합니다. ipip.net처럼 일찍부터 BGP와 ASN 데이터를 결합해 분석한 기업들은 비교적 풍부하고 정확한 데이터 서비스를 제공하지만, 고품질 데이터는 유료로 제공됩니다.

다른 프로젝트에서 BGP 데이터를 활용한 경험이 있어 오픈 소스 정신에 따라 관련 코드를 정리하고 공개하면서 본 프로젝트가 만들어졌습니다. 이 IP 데이터베이스는 다양한 시나리오에 유연하게 적용할 수 있으며, 예를 들어 [@ustclug](https://github.com/ustclug)에서는 권한 있는 DNS 서버의 분할 뷰(split-view) 해석에 활용하거나, 통신사별 아웃바운드 트래픽 분산의 참고 자료로 사용하고 있습니다.

개인의 여력 한계로 인해 본 프로젝트의 IP 커버리지는 상용 서비스 수준에 미치기 어려우며, 특히 일부 백본 노드와 관련된 주소에서 누락이 발생할 수 있으나 대부분의 사용자에게는 큰 영향이 없습니다.

제안이나 문제가 있다면 [issue](https://github.com/gaoyifan/china-operator-ip/issues)를 통해 피드백을 남겨 주세요.

## 수록된 통신사

* 차이나 텔레콤 (chinanet)
* 차이나 모바일 (cmcc)
* 차이나 유니콤 (unicom)
* ~~차이나 톄퉁 (tietong)~~ <지원 중단>
* CERNET (cernet)
* CSTNET (cstnet)
* Dr. Peng (drpeng) <실험 단계>
* Google 차이나 (googlecn) <실험 단계>

*P.S. 차이나 모바일과 차이나 톄퉁이 합병됨에 따라 톄퉁 집합은 폐기되었습니다. 자세한 내용은 [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10)을 참고하세요.*

*P.S. 펑보스(Dr. Peng) 그룹(Dr. Peng Data, 베이징 텔레콤통, 창청 브로드밴드, 브로드밴드통 포함)의 IP 주소는 모두 독립적인 AS에서 공표되는 것이 아니며, 현재 대부분 차이나 텔레콤, 차이나 유니콤, CSTNET이 대리 공표하고 있습니다. 따라서 [목록](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt)의 주소는 펑보스가 보유한 일부 IP 주소에 해당하며, 이 IP들은 차이나 텔레콤과 차이나 유니콤 두 개의 업스트림 출구를 동시에 가집니다. 자세한 내용은 [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2)를 참고하세요.*

*P.S. `china`는 BGP 데이터를 기반으로 생성되며 DNS 트래픽 분기에 사용할 수 있습니다. `china-rir`은 여기에 RIR에 중국으로 등록되어 있으나 BGP 공표가 관측되지 않은 주소를 보완합니다. RIR 할당 데이터만을 기반으로 독립 생성된 중국 주소 집합이 필요하다면 [chnroutes2](https://github.com/misakaio/chnroutes2) 프로젝트를 참고하세요.*

통신사 목록은 BGP 경로를 기준으로 분류됩니다. origin에서 위쪽으로 공통 경로 접미사를 검사하다가 가장 가까운 알려진 통신사를 만나면 중단합니다. 따라서 차이나 텔레콤을 경유하는 CERNET 주소도 여전히 CERNET에 속하며, 하위 네트워크 역시 공통 업스트림 통신사에 귀속될 수 있습니다. 동일한 프리픽스가 여러 origin ASN에서 공표되는 경우 여러 목록에 동시에 포함될 수 있으며, 목록 간 엄격한 상호 배타성은 보장되지 않습니다. 자세한 규칙은 [분류 알고리즘](docs/algorithm.md#processing-steps)을 참고하세요.

## 데이터 받는 방법

### 방법 1: 사전 생성된 결과 사용

IP 목록(CIDR 형식)은 저장소의 [ip-lists 브랜치](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists)에 저장되며, GitHub Actions를 통해 매일 자동 업데이트됩니다.

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

다음 사이트에서도 받을 수 있습니다:

| 통신사 | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| 중국 (BGP만) | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| 중국 (BGP + RIR 등록 폴백) | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| 차이나 텔레콤 | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| 차이나 모바일 | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| 차이나 유니콤 | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| CERNET | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| CSTNET | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| Dr. Peng | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google 차이나 | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| 통계 | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

미러 안내:
* **EdgeOne Pages**: 중국 본토 내 전체 미러
* **GitHub Pages**: 해외 전체 미러

### 방법 2: BGP 데이터에서 생성

#### 의존성 설치

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### IP 목록 생성

```shell
just
```

참고: 사용 가능한 모든 명령을 보려면 `just --list`를 실행하세요.

`china` 집합의 경우 `operators.yaml`의 `trusted_transit_operators`가 신뢰할 수 있는 국내 통신사를 정의합니다. 현재 차이나 텔레콤, 차이나 모바일, 차이나 유니콤, CSTNET, CERNET이 포함됩니다. CERNET은 전체 `cernet` 이름 매칭 집합을 사용하며 여기에 AS4538과 AS23910이 이미 포함되어 있으므로 백본 ASN을 별도로 설정할 필요가 없습니다.

생성 시 각 `AS_PATH`의 origin 끝에서 위쪽으로 연속된 CN 접미사를 검사합니다. 각 origin ASN에 대해 관측된 경로 중 하나 이상의 연속 CN 접미사에 신뢰할 수 있는 통신사 ASN이 포함되어 있으면 해당 ASN이 공표하는 프리픽스가 `china` 집합에 포함됩니다. 첫 번째 비-CN 또는 국가 미상 ASN을 만나면 즉시 중단하며, 해외 트랜짓을 넘어 국내 통신사를 탐색할 수 없습니다.

`exclude_asn`은 신뢰할 수 있는 국내 경로를 가지면서 알려진 해외 주소 대역을 공표하는 AS142111과 AS45102를 제외합니다.

`just gen china`는 BGP 분류만 포함된 목록을 생성합니다. `just gen china-rir`은 AFRINIC, APNIC, ARIN, LACNIC, RIPE NCC의 extended delegated statistics를 추가로 읽어, 중국 기관에 등록되어 있으나 모든 RIB에서 구체적인 공표가 관측되지 않은 IPv4/IPv6 주소를 보완합니다. 임의의 ASN이 해당 주소를 공표하는 것이 관측되면 BGP 규칙에 따라 분류됩니다. 정규화된 등록 입력은 `result/.china-rir.registered.txt`에 저장됩니다. 자세한 내용은 [Issue #45 구현 설명](docs/issue-45-fallback-prefixes.md)을 참고하세요.

다음 명령으로 생성된 신뢰할 수 있는 ASN 집합을 확인할 수 있습니다:

```shell
just trusted_transit_asn china
```

BGP 분류 프로그램의 Rust 소스 코드는 저장소 최상위 `src/`에 있으며, `just dependency`를 실행하면 현재 저장소에서 빌드됩니다. 로컬 `rib-*` 스냅샷을 직접 읽으며, 생성 규칙과 함께 동일한 커밋 및 CI에서 동기화되어 수정 및 검증됩니다.

## 커뮤니티 관련 프로젝트

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Nginx, V2Ray, Clash, Surge, sing-box 등 소프트웨어에 맞게 커스터마이징 가능한 다양한 형식의 GeoIP 파일 및 규칙 세트
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): sing-box용 규칙 세트
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): dnsmasq용 규칙 세트
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): smartdns에서 사용하는 규칙 세트

## 감사의 말

* [설계 아이디어](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775)를 제안해 준 [boj](https://ring0.me) 선배님께 감사드립니다
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## 라이선스

[MIT License](LICENSE)
