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

# wlt (Network Egress Manager)

wlt is a lightweight network egress manager built with Rust and Nftables, cloned from [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn).

It allows users to select a specific network egress (such as China Telecom, China Unicom, CN2, etc.) for their devices (based on IP address) via a Web UI or SSH terminal, with support for access duration limits (automatic expiration).

## Features

*   **Control Plane & DNS Data Plane Separation**: `wlt` hosts the Web/SSH/persist control plane; the optional `wlt-dns` is a standalone process sharing the same version and egress mark semantics.
*   **Deep Nftables Integration**: Directly manipulates Nftables Maps via the nftables JSON API as the single source of truth, without relying on any external database, ensuring absolute state consistency.
*   **Web UI Management**: Clean web UI showing current IP, hostname, and active egress status; supports dual-stack (IPv4/IPv6) split-column management.
*   **SSH Terminal Management**: `ssh -p 2222 <host>` enters an interactive menu without authentication, ideal for browserless environments.
*   **Multi-Egress Switching**: Supports configuring multiple network egresses, achieving traffic routing via `fwmark` combined with policy routing.
*   **Automatic Expiration**: Leverages Nftables' native timeout feature to support access durations (such as 1 hour, 4 hours, permanent), automatically reverting to default upon expiration.

![Screenshot](assets/screenshot.png)

## 📖 How It Works: Linux Router & This Project

This project typically runs on a Linux server acting as a router. Its core workflow is as follows:

1.  **fwmark (Firewall Mark)**: The Linux kernel allows attaching an integer mark to network packets.
2.  **Nftables Map**: This program maintains an Nftables Map (`src_ip : mark`). When a packet passes through the router, Nftables automatically looks up this Map by source IP and, if a record exists, applies the corresponding Mark to the packet.
3.  **Policy Routing**: The OS selects different routing tables based on the Mark on the packet.
    *   For example: packets with Mark `0x1` go through the China Telecom gateway; packets with Mark `0x2` go through the China Mobile gateway.
4.  **Automatic Expiration**: Nftables Map supports setting timeouts for elements. When time expires, the kernel automatically removes the record, and traffic from that IP will no longer receive the specific Mark, falling back to the default route.

**This project's role is strictly limited to Step 2**: providing a Web/SSH interface for users to modify records in the Nftables Map. You must configure Step 3's policy routing yourself.

## Deployment Guide (Docker)

This project recommends deploying with Docker Compose.

### 1. Prepare Nftables Rules

You need to pre-load basic Nftables rules on the host to ensure the Map for storing mappings exists.

Refer to `nft/demo.nft`:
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

Load the rules:
```bash
nft -f nft/demo.nft
```

### 2. Configuration File

Copy the example configuration and modify it:

```bash
cp config.example.toml config.toml
```

Services are enabled by configuration section: `[web]` enables the Web portal, `[ssh]` enables the SSH TUI, and `[persist]` enables persistence, all hosted by the same process:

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

#### Drop-in Configuration Directory

Any number of `*.toml` drop-in files can be placed in `config.d/`. The program reads `config.toml` first, then deep-merges them in lexicographical filename order, for example:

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

`outlet_groups` are merged by `title`, and `outlets` within a group are merged by outlet name; values with the same name are overridden by files later in filename order. Other dictionaries are merged recursively, and plain lists (such as `time_limits`) are replaced as a whole. Non-`*.toml` files and subdirectories are ignored.

#### Disabling IPv6 Forwarding

If `0xff00` and `0xff` are reserved as "Disable IPv6" in the IPv6 egress configuration, the host needs to point the final `fwmark 0xff` to a reject routing table. For example, add to the IPv6 policy routing script:

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

The current nftables IPv6 marking logic uses the high byte of the mark (`>> 8`) for domestic destinations and the low byte (`& 0xff`) for overseas destinations. Therefore, users can disable only domestic IPv6, only overseas IPv6, or select "Disable IPv6" for both groups.

#### Persisting Egress Settings

When `[persist]` is enabled, the program saves `src2mark` to `path` (default `/etc/nftables/wlt_src2mark.conf`) every `interval` seconds (default 5 minutes), performing an atomic write only when the content changes. Compose already mounts the host's `/etc/nftables/` into the container.

In the host's `/etc/nftables.conf`, the snapshot must be included after the `inet wlt` table and `src2mark` map have been created:

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

Timed elements preserve their original `timeout` and current remaining `expires`. After an nftables or host restart, timing resumes from the last saved remaining time; timing pauses while the host is powered off. An unexpected crash loses at most the last 5 minutes of setting changes.

#### Configuration Details

| Option | Default | Description |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Web service listen address (`[::]:80` for dual-stack) |
| `web.https.listen` | - | HTTPS listen address (requires both `cert`/`key`) |
| `ssh.listen` | `[::]:2222` | SSH TUI listen address |
| `ssh.host_key` | `ssh_host_key` | SSH host key path; auto-generated if missing (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | Snapshot file path |
| `persist.interval` | `300` | Snapshot interval (seconds) |
| `nftables.family` | `inet` | Nftables family (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nftables table name |
| `nftables.map` | `src2mark` | Map name storing IPv4 mappings |
| `nftables.map_v6` | `None` | Map name storing IPv6 mappings; when configured, enables selecting IPv6 egress or "Disable IPv6" |
| `portal.v4_host` / `portal.v6_host` | `None` | Split-horizon hostnames for dual-stack SPA |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | Override split-horizon API hosts by SPA access hostname; falls back to `portal.v4_host` / `portal.v6_host` if unmatched |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | Domains allowed for cross-origin API access (including subdomains); CORS is disabled by default |
| `outlet_groups` | **(Required)** | List of egress groups, containing `title`, `mask`, and `outlets` |
| `outlet_groups[].cn_last` | `false` | When `true`, sorts outlets whose names start with `CN ` to the end of that group's list (affects display order only, does not change mark) |
| `time_limits` | **(Required)** | List of selectable durations (hours); `0` means permanent |

### 3. Start the Service

```bash
docker compose up -d
```

⚠️ **Notes**:
*   `network_mode: host` must be used, otherwise the program cannot obtain the user's real IP or manipulate the host's Nftables.
*   The container requires `NET_ADMIN` capability.

## Local Development

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` is a split-forwarding DNS data plane for Linux routers. It binds directly to each LAN/WG/Nylon address in the configuration (without using DNAT), reads the WLT nftables map in real time by client address, and sets the corresponding `SO_MARK` before connecting to public DNS. Local domains are routed preferentially to dnsmasq or other literal-IP backends; if local lookup fails, public resolution continues. Public A and AAAA queries use both IPv4 and IPv6 upstream endpoints simultaneously; A prefers results from IPv4 transport, AAAA prefers results from IPv6 transport, and if the preferred transport fails, the result from the other address family queried in parallel is used. Other query types follow the address family of the client connection. On a cold cache, when an HTTPS/SVCB or AAAA query misses a non-default egress group, a supplementary A record query for the same name is issued to select the egress, preventing overseas CNAMEs from polluting downstream address caches. A queries do not reverse-query AAAA; the supplementary query is used solely for egress selection and is never mixed into the original query's response.
Non-default egress groups hit by A/AAAA are cached by domain, client address family, and WLT selection; while the cache is valid, all query types follow that group. The cache duration is at least `cache.learned_view_min_ttl_seconds` (default 600 seconds), while longer DNS TTLs are still preserved. The default group is not written to this cache, and missed queries continue to resolve via the default group. Like WLT, DNS split-routing is also described by `outlet_groups`; each group inherits `title`, `mask`, `outlets`, and `outlets_v6`, and selects a named `dns_server`. `[policy].family` uses the same `inet`, `ip`, `ip6` values as WLT's `[nftables].family`; single-family tables only configure the client map for the corresponding address family, defaulting to `inet`. Routing marks are normalized by the least significant bit of the group mask. `wlt-dns --config-dir` can directly read WLT's drop-in config directory, importing only `outlet_groups` from it, so dynamic egresses like Nylon do not need to maintain a second list of names and marks.

Within a group, `overrides` can switch the DNS server based on a regular expression matching the selected egress name; rules are matched in configuration order, with the first match taking effect. For example, to make egresses in the "海外出口" group starting with `CN ` use Aliyun:

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

Overrides only replace the DNS server used by that egress group and do not change the group's mask, address classification, or default-group semantics. `server.max_response_ttl` only caps the record TTL returned to clients; the internal cache still expires according to the upstream's original TTL, preventing clients from continuing to use old egress resolution results long after switching egresses.

See [`wlt-dns.example.toml`](wlt-dns.example.toml) for a configuration example:

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

The Flake's `nixosModules.default` provides mutually independent `services.wlt` and `services.wltDns`. When both processes need to share the package and drop-in config directory, configure them from the same source explicitly:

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

Production environments require `CAP_NET_BIND_SERVICE` (to listen on port 53) and `CAP_NET_ADMIN` (to read netfilter netlink and set `SO_MARK`). The exposure scope of listen addresses, client entrypoints, and the 1053 backend should be managed by the edge firewall; `wlt-dns` does not re-implement ACLs.

## Persistence & Notes

1.  **Loss on Restart**: Nftables Map data (i.e., users' egress selection state) is stored in kernel memory. **After a server restart, these states are reset and all users revert to the default egress**.
    *   Enable `[persist]` and include the snapshot file in your nftables startup configuration to restore across restarts (see above).
2.  **Routing Configuration**: Make sure your Linux system has the corresponding `ip rule` and `ip route` configured.
    *   Example: `ip rule add fwmark 0x1 table 100` (table 100 contains the default route via China Telecom)

## License

MIT
