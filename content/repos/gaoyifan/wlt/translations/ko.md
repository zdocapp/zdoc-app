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

# 네트워크 통 (wlt)

wlt는 Rust와 Nftables를 기반으로 구축된 경량 네트워크 출구 관리자입니다. [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn)에서 복제되었습니다.

사용자가 웹 인터페이스나 SSH 터미널을 통해 자신의 장치(IP 주소 기반)에 특정 네트워크 출구(예: 차이나 텔레콤, 차이나 유니콤, CN2 등)를 선택하고, 접속 기간(자동 만료)을 설정할 수 있습니다.

## 주요 기능

*   **제어 평면과 DNS 데이터 평면 분리**: `wlt`는 웹/SSH/persist 제어 평면을 담당하며, 선택 사항인 `wlt-dns`는 버전과 출구 mark 의미를 공유하는 독립 프로세스입니다.
*   **Nftables 심층 통합**: nftables JSON API를 통해 Nftables Map을 직접 조작하여 유일한 데이터 소스로 사용하므로 외부 데이터베이스에 의존하지 않고 상태의 절대적 일관성을 보장합니다.
*   **웹 인터페이스 관리**: 현재 IP, 호스트 이름 및 연결된 출구 상태를 표시하는 깔끔한 웹 UI와 듀얼 스택(IPv4/IPv6) 분할 열 관리를 지원합니다.
*   **SSH 터미널 관리**: `ssh -p 2222 <host>`로 인증 없이 대화형 메뉴에 진입할 수 있어 브라우저가 없는 환경에 적합합니다.
*   **다중 출구 전환**: 여러 네트워크 출구 구성을 지원하며, fwmark 설정과 정책 라우팅을 결합하여 트래픽 라우팅을 구현합니다.
*   **자동 만료**: Nftables의 기본 timeout 기능을 활용하여 접속 기간(예: 1시간, 4시간, 영구)을 설정하고 만료 시 자동으로 기본값으로 복원합니다.

![Screenshot](assets/screenshot.png)

## 📖 원리 설명: Linux 라우터와 본 프로젝트

이 프로젝트는 일반적으로 라우터 역할을 하는 Linux 서버에서 실행됩니다. 핵심 동작 원리는 다음과 같습니다:

1.  **fwmark (Firewall Mark)**: Linux 커널은 네트워크 패킷에 정수 마크(Mark)를 부여할 수 있습니다.
2.  **Nftables Map**: 본 프로그램은 Nftables Map(`src_ip : mark`)을 유지 관리합니다. 패킷이 라우터를 통과할 때 Nftables는 출발지 IP를 기준으로 해당 Map을 자동 조회하며, 레코드가 존재하면 해당하는 Mark를 패킷에 부여합니다.
3.  **정책 라우팅 (Policy Routing)**: 운영체제는 패킷의 Mark에 따라 서로 다른 라우팅 테이블을 선택합니다.
    *   예: Mark가 `0x1`인 패킷은 차이나 텔레콤 게이트웨이로, Mark가 `0x2`인 패킷은 차이나 모바일 게이트웨이로 전달됩니다.
4.  **자동 만료**: Nftables Map은 요소에 타임아웃 시간을 설정할 수 있습니다. 시간이 만료되면 커널이 해당 레코드를 자동으로 제거하며, 해당 IP의 트래픽에는 더 이상 특정 Mark가 부여되지 않아 기본 경로로 되돌아갑니다.

**본 프로젝트의 역할은 2단계에만 국한됩니다**: 사용자가 Nftables Map의 레코드를 수정할 수 있는 웹/SSH 인터페이스를 제공합니다. 3단계의 정책 라우팅은 직접 구성해야 합니다.

## 배포 가이드 (Docker)

이 프로젝트는 Docker Compose로 배포하는 것을 권장합니다.

### 1. Nftables 규칙 준비

매핑 관계를 저장할 Map이 존재하도록 호스트에 Nftables 기본 규칙을 미리 로드해야 합니다.

`nft/demo.nft` 참고:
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

규칙 로드:
```bash
nft -f nft/demo.nft
```

### 2. 설정 파일

예제 설정을 복사하고 수정합니다:

```bash
cp config.example.toml config.toml
```

서비스는 설정 섹션에 따라 활성화됩니다: `[web]`이 있으면 웹 포털이, `[ssh]`가 있으면 SSH TUI가, `[persist]`가 있으면 영속화가 활성화되며 모두 동일한 프로세스에서 실행됩니다:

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

#### 보충 설정 디렉터리

`config.d/`에 원하는 만큼 `*.toml` 보충 설정 파일을 둘 수 있습니다. 프로그램은 먼저 `config.toml`을 읽은 뒤 파일 이름의 사전순으로 차례로 딥 머지합니다. 예:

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

`outlet_groups`는 `title` 기준으로 병합되고 그룹 내 `outlets`는 출구 이름 기준으로 병합되며, 동일한 이름의 값은 파일 이름 정렬상 뒤쪽 설정으로 덮어씁니다. 다른 딕셔너리는 재귀적으로 병합되고 일반 리스트(`time_limits` 등)는 전체가 덮어쓰여집니다. `*.toml`이 아닌 파일과 하위 디렉터리는 무시됩니다.

#### IPv6 전달 비활성화

IPv6 출구 설정에서 `0xff00`과 `0xff`를 "IPv6 비활성화"로 예약하는 경우, 호스트는 최종 `fwmark 0xff`를 거부 라우팅 테이블로 가리켜야 합니다. 예를 들어 IPv6 정책 라우팅 스크립트에 다음을 추가합니다:

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

현재 nftables의 IPv6 마킹 로직은 국내 목적지 주소에 mark 상위 바이트(`>> 8`)를, 해외 목적지 주소에 mark 하위 바이트(`& 0xff`)를 사용합니다. 따라서 사용자는 국내 IPv6만 비활성화하거나, 해외 IPv6만 비활성화하거나, 두 그룹 모두 "IPv6 비활성화"를 선택할 수 있습니다.

#### 출구 설정 영속화

`[persist]`를 활성화하면 프로그램은 `interval`초(기본 5분)마다 `src2mark`를 `path`(기본 `/etc/nftables/wlt_src2mark.conf`)에 저장하며, 내용이 변경된 경우에만 원자적으로 기록합니다. Compose는 이미 호스트의 `/etc/nftables/`를 컨테이너에 마운트하고 있습니다.

호스트의 `/etc/nftables.conf`에서는 `inet wlt` 테이블과 `src2mark` map이 생성된 후에 스냅샷을 포함해야 합니다:

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

시간 제한 요소는 원래 `timeout`과 현재 남은 `expires`를 저장합니다. nftables 또는 호스트 재시작 후 타이머는 마지막으로 저장된 남은 시간부터 이어서 진행되며, 호스트 정지 중에는 타이머가 일시 중지됩니다. 예기치 않은 장애 시 최대 최근 5분 이내의 설정 변경만 손실됩니다.

#### 설정 상세

| 설정 항목 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | 웹 서비스 수신 대기 주소 (`[::]:80`은 듀얼 스택) |
| `web.https.listen` | - | HTTPS 수신 대기 주소 (`cert`/`key` 함께 제공 필요) |
| `ssh.listen` | `[::]:2222` | SSH TUI 수신 대기 주소 |
| `ssh.host_key` | `ssh_host_key` | SSH host key 경로, 없을 시 자동 생성 (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | 스냅샷 파일 경로 |
| `persist.interval` | `300` | 스냅샷 간격 (초) |
| `nftables.family` | `inet` | Nftables 프로토콜 패밀리 (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nftables 테이블 이름 |
| `nftables.map` | `src2mark` | IPv4 매핑 관계를 저장하는 Map 이름 |
| `nftables.map_v6` | `None` | IPv6 매핑 관계를 저장하는 Map 이름; 설정 시 IPv6 출구 또는 "IPv6 비활성화" 선택 가능 |
| `portal.v4_host` / `portal.v6_host` | `None` | 듀얼 스택 SPA의 스플릿 호라이즌(split-horizon) 호스트 이름 |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | SPA 접속 호스트 이름에 따라 스플릿 호라이즌 API 호스트 재정의; 일치하지 않으면 `portal.v4_host` / `portal.v6_host`로 폴백 |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | API 크로스 오리진 접근이 허용된 도메인 (서브도메인 포함); 기본값은 CORS 비활성화 |
| `outlet_groups` | **(필수)** | `title`, `mask`, `outlets`를 포함한 출구 그룹 목록 |
| `outlet_groups[].cn_last` | `false` | `true`일 때 이름이 `CN `으로 시작하는 출구를 해당 그룹 목록의 맨 뒤로 정렬 (표시 순서에만 영향, mark는 변경 안 함) |
| `time_limits` | **(필수)** | 선택 가능한 기간 목록 (시간 단위), `0`은 영구를 의미 |

### 3. 서비스 시작

```bash
docker compose up -d
```

⚠️ **주의**:
*   반드시 `network_mode: host`를 사용해야 하며, 그렇지 않으면 프로그램이 사용자의 실제 IP를 얻거나 호스트의 Nftables를 조작할 수 없습니다.
*   컨테이너에는 `NET_ADMIN` 권한이 필요합니다.

## 로컬 개발

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns`는 Linux 라우터를 위한 split-forwarding DNS 데이터 평면입니다. 설정의 각 LAN/WG/Nylon 주소에 직접 바인딩하며(DNAT 미사용), 클라이언트 주소에 따라 WLT nftables map을 실시간으로 읽고 공인 DNS에 연결하기 전에 해당하는 `SO_MARK`를 설정합니다. 로컬 도메인은 dnsmasq 또는 기타 리터럴 IP 백엔드로 우선 라우팅되며, 로컬 조회 실패 시 공인 해석을 계속 진행합니다. 공인 A 및 AAAA 쿼리는 IPv4와 IPv6 업스트림 엔드포인트를 동시에 사용하며, A는 IPv4 전송 결과를, AAAA는 IPv6 전송 결과를 우선 채택하고 우선 전송이 실패하면 병렬로 이미 시작된 다른 주소 패밀리 쿼리 결과를 사용합니다. 기타 쿼리 유형은 클라이언트 연결의 주소 패밀리를 따릅니다. 콜드 캐시에서 HTTPS/SVCB 또는 AAAA 쿼리가 비기본 출구 그룹에 적중하지 않은 경우 동일 이름의 A 레코드를 보충 조회하여 출구를 선택함으로써 해외 CNAME이 하위 주소 캐시를 오염시키는 것을 방지합니다. A 쿼리는 역으로 AAAA를 조회하지 않으며, 보충 조회는 출구 선택에만 사용되고 원래 쿼리 응답에 섞이지 않습니다.
A/AAAA가 적중한 비기본 출구 그룹은 도메인, 클라이언트 주소 패밀리 및 WLT 선택별로 캐시되며, 캐시가 유효한 동안 모든 쿼리 유형이 해당 그룹을 따릅니다. 캐시 기간은 최소 `cache.learned_view_min_ttl_seconds`(기본 600초)이며 더 긴 DNS TTL은 그대로 유지됩니다. 기본 그룹은 이 캐시에 기록되지 않으며 미적중 쿼리는 계속 기본 그룹으로 해석됩니다. WLT와 마찬가지로 DNS 분할 라우팅도 `outlet_groups`로 기술되며, 각 그룹은 `title`, `mask`, `outlets`, `outlets_v6`를 이어받고 명명된 `dns_server`를 선택합니다. `[policy].family`는 WLT의 `[nftables].family`와 동일한 `inet`, `ip`, `ip6` 값을 사용하며, 단일 패밀리 테이블은 해당 주소 패밀리의 client map만 설정하고 기본값은 `inet`입니다. 라우팅 mark는 그룹 mask의 최하위 비트로 정규화됩니다. `wlt-dns --config-dir`는 WLT의 보충 설정 디렉터리를 직접 읽을 수 있지만 그중 `outlet_groups`만 가져오므로 Nylon과 같은 동적 출구가 이름과 mark 목록을 이중으로 유지할 필요가 없습니다.

그룹 내 `overrides`는 선택된 출구 이름의 정규표현식에 따라 DNS 서버를 교체할 수 있으며, 규칙은 설정 순서대로 일치시켜 첫 번째 적중 항목이 적용됩니다. 예를 들어 "海外出口" 그룹에서 이름이 `CN `으로 시작하는 출구가 Aliyun을 사용하도록 하려면:

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

override는 해당 출구 그룹이 사용하는 DNS 서버만 교체하며 그룹의 mask, 주소 분류 또는 기본 그룹 의미는 변경하지 않습니다. `server.max_response_ttl`은 클라이언트에 반환되는 레코드 TTL만 제한하고, 내부 캐시는 업스트림의 원래 TTL에 따라 만료되므로 클라이언트가 출구를 전환한 뒤에도 이전 출구에 해당하는 해석 결과를 오래 사용하는 것을 방지합니다.

설정 예시는 [`wlt-dns.example.toml`](wlt-dns.example.toml)을 참조하세요:

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

Flake의 `nixosModules.default`는 서로 독립적인 `services.wlt`와 `services.wltDns`를 함께 제공합니다. 두 프로세스가 패키지와 보충 설정 디렉터리를 공유해야 할 때는 명시적으로 동일 소스로 설정하세요:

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

프로덕션 환경에서는 `CAP_NET_BIND_SERVICE`(53번 포트 수신 대기)와 `CAP_NET_ADMIN`(netfilter netlink 읽기 및 `SO_MARK` 설정)이 필요합니다. 수신 대기 주소, 클라이언트 진입점 및 1053 백엔드의 노출 범위는 엣지 방화벽으로 관리해야 하며, `wlt-dns`는 ACL을 중복 구현하지 않습니다.

## 영속화 및 주의 사항

1.  **재시작 시 손실 문제**: Nftables의 Map 데이터(즉, 사용자의 출구 선택 상태)는 커널 메모리에 저장됩니다. **서버를 재시작하면 이러한 상태가 초기화되어 모든 사용자가 기본 출구로 복원됩니다**.
    *   `[persist]`를 활성화하고 nftables 시작 설정에 스냅샷 파일을 include하면 재시작 후에도 복원할 수 있습니다(위 내용 참조).
2.  **라우팅 설정**: Linux 시스템에 해당하는 `ip rule`과 `ip route`가 이미 설정되어 있는지 반드시 확인하세요.
    *   예: `ip rule add fwmark 0x1 table 100` (테이블 100에는 차이나 텔레콤을 경유하는 기본 경로가 포함됨)

## 라이선스

MIT
