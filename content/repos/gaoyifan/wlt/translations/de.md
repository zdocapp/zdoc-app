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

# wlt (Netzwerk-Egress-Manager)

wlt ist ein leichtgewichtiger Netzwerk-Egress-Manager auf Basis von Rust und Nftables, nachgebildet nach [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn).

Er ermöglicht es Benutzern, über eine Weboberfläche oder ein SSH-Terminal für ihre Geräte (basierend auf der IP-Adresse) einen bestimmten Netzwerkausgang (wie China Telecom, China Unicom, CN2 usw.) auszuwählen und eine Zugriffsdauer festzulegen (automatischer Ablauf).

## Funktionen

*   **Trennung von Control Plane und DNS Data Plane**: `wlt` hostet die Web-/SSH-/persist-Control-Plane; das optionale `wlt-dns` ist ein eigenständiger Prozess, der Version und Egress-Mark-Semantik teilt.
*   **Tiefe Nftables-Integration**: Manipuliert Nftables Maps direkt über die nftables JSON API als einzige Datenquelle ohne externe Datenbank und garantiert so absolute Zustandskonsistenz.
*   **Weboberflächen-Verwaltung**: Übersichtliche Web-UI mit aktueller IP, Hostname und aktivem Egress-Status; unterstützt Dual-Stack-Verwaltung (IPv4/IPv6) in getrennten Spalten.
*   **SSH-Terminal-Verwaltung**: `ssh -p 2222 <host>` öffnet ohne Authentifizierung ein interaktives Menü, ideal für Umgebungen ohne Browser.
*   **Multi-Egress-Umschaltung**: Unterstützt die Konfiguration mehrerer Netzwerkausgänge und steuert den Datenverkehr über `fwmark` in Kombination mit Policy Routing.
*   **Automatischer Ablauf**: Nutzt die native Timeout-Funktion von Nftables, um Zugriffsdauern (z. B. 1 Stunde, 4 Stunden, dauerhaft) festzulegen und nach Ablauf automatisch auf den Standard zurückzusetzen.

![Screenshot](assets/screenshot.png)

## 📖 Funktionsprinzip: Linux-Router & dieses Projekt

Dieses Projekt läuft typischerweise auf einem Linux-Server, der als Router fungiert. Das Grundprinzip lautet wie folgt:

1.  **fwmark (Firewall Mark)**: Der Linux-Kernel erlaubt es, Netzwerkpakete mit einer Ganzzahl-Markierung (Mark) zu versehen.
2.  **Nftables Map**: Dieses Programm verwaltet eine Nftables Map (`src_ip : mark`). Wenn ein Paket den Router passiert, schlägt Nftables automatisch anhand der Quell-IP in dieser Map nach und setzt bei vorhandenem Eintrag das entsprechende Mark auf das Paket.
3.  **Policy Routing**: Das Betriebssystem wählt anhand des Marks auf dem Paket unterschiedliche Routing-Tabellen aus.
    *   Beispiel: Pakete mit Mark `0x1` gehen über das China-Telecom-Gateway, Pakete mit Mark `0x2` über das China-Mobile-Gateway.
4.  **Automatischer Ablauf**: Nftables Map unterstützt Timeouts für Elemente. Nach Ablauf entfernt der Kernel den Eintrag automatisch; der Traffic dieser IP erhält kein spezifisches Mark mehr und fällt auf die Standardroute zurück.

**Die Rolle dieses Projekts beschränkt sich auf Schritt 2**: Es stellt eine Web-/SSH-Oberfläche bereit, mit der Benutzer Einträge in der Nftables Map ändern können. Das Policy Routing in Schritt 3 müssen Sie selbst konfigurieren.

## Bereitstellungsanleitung (Docker)

Für dieses Projekt wird die Bereitstellung mit Docker Compose empfohlen.

### 1. Nftables-Regeln vorbereiten

Sie müssen vorab grundlegende Nftables-Regeln auf dem Host laden, um sicherzustellen, dass die Map zur Speicherung der Zuordnungen existiert.

Siehe `nft/demo.nft`:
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

Regeln laden:
```bash
nft -f nft/demo.nft
```

### 2. Konfigurationsdatei

Beispielkonfiguration kopieren und anpassen:

```bash
cp config.example.toml config.toml
```

Dienste werden abschnittsweise aktiviert: `[web]` aktiviert das Webportal, `[ssh]` aktiviert die SSH-TUI und `[persist]` aktiviert die Persistenz – alles im selben Prozess:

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

#### Ergänzendes Konfigurationsverzeichnis

In `config.d/` können beliebig viele `*.toml`-Ergänzungsdateien abgelegt werden. Das Programm liest zuerst `config.toml` und führt dann die Dateien in lexikografischer Reihenfolge der Dateinamen tief zusammen, zum Beispiel:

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

`outlet_groups` werden nach `title` zusammengeführt, `outlets` innerhalb einer Gruppe nach Ausgangsnamen; gleichnamige Werte werden durch alphabetisch spätere Dateien überschrieben. Andere Dictionaries werden rekursiv zusammengeführt, einfache Listen (wie `time_limits`) vollständig ersetzt. Nicht-`*.toml`-Dateien und Unterverzeichnisse werden ignoriert.

#### IPv6-Weiterleitung deaktivieren

Wenn in der IPv6-Egress-Konfiguration `0xff00` und `0xff` als „IPv6 deaktivieren“ reserviert sind, muss der Host das finale `fwmark 0xff` auf eine Ablehnungs-Routing-Tabelle verweisen. Zum Beispiel im IPv6-Policy-Routing-Skript hinzufügen:

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

Die aktuelle nftables-IPv6-Markierungslogik verwendet für inländische Zieladressen das High-Byte des Marks (`>> 8`) und für ausländische Zieladressen das Low-Byte (`& 0xff`). Daher können Benutzer nur inländisches IPv6 deaktivieren, nur ausländisches IPv6 deaktivieren oder für beide Gruppen „IPv6 deaktivieren“ wählen.

#### Egress-Einstellungen persistieren

Wenn `[persist]` aktiviert ist, speichert das Programm alle `interval` Sekunden (Standard 5 Minuten) `src2mark` in `path` (Standard `/etc/nftables/wlt_src2mark.conf`) und schreibt nur bei Inhaltsänderungen atomar. Compose bindet `/etc/nftables/` des Hosts bereits in den Container ein.

In `/etc/nftables.conf` des Hosts muss der Snapshot eingebunden werden, nachdem die Tabelle `inet wlt` und die Map `src2mark` erstellt wurden:

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

Zeitlich begrenzte Elemente speichern ihren ursprünglichen `timeout` und die aktuell verbleibenden `expires`. Nach einem Neustart von nftables oder des Hosts läuft der Timer ab der zuletzt gespeicherten Restzeit weiter; während der Host ausgeschaltet ist, pausiert der Timer. Bei einem unerwarteten Absturz gehen maximal die Änderungen der letzten 5 Minuten verloren.

#### Konfigurationsdetails

| Option | Standard | Beschreibung |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Listen-Adresse des Webdienstes (`[::]:80` für Dual-Stack) |
| `web.https.listen` | - | HTTPS-Listen-Adresse (erfordert `cert` und `key`) |
| `ssh.listen` | `[::]:2222` | Listen-Adresse der SSH-TUI |
| `ssh.host_key` | `ssh_host_key` | Pfad zum SSH-Host-Key; wird bei Fehlen automatisch erzeugt (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | Pfad zur Snapshot-Datei |
| `persist.interval` | `300` | Snapshot-Intervall (Sekunden) |
| `nftables.family` | `inet` | Nftables-Protokollfamilie (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nftables-Tabellenname |
| `nftables.map` | `src2mark` | Name der Map für IPv4-Zuordnungen |
| `nftables.map_v6` | `None` | Name der Map für IPv6-Zuordnungen; wenn konfiguriert, ermöglicht dies die Auswahl von IPv6-Ausgängen oder „IPv6 deaktivieren“ |
| `portal.v4_host` / `portal.v6_host` | `None` | Split-Horizon-Hostnamen für Dual-Stack-SPA |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | Überschreibt Split-Horizon-API-Hosts nach SPA-Zugriffshostname; fällt bei fehlender Übereinstimmung auf `portal.v4_host` / `portal.v6_host` zurück |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | Domains, denen Cross-Origin-API-Zugriff erlaubt ist (inkl. Subdomains); CORS ist standardmäßig deaktiviert |
| `outlet_groups` | **(Erforderlich)** | Liste der Ausgangsgruppen mit `title`, `mask` und `outlets` |
| `outlet_groups[].cn_last` | `false` | Wenn `true`, werden Ausgänge, deren Namen mit `CN ` beginnen, ans Ende der Gruppenliste sortiert (beeinflusst nur die Anzeigereihenfolge, nicht das Mark) |
| `time_limits` | **(Erforderlich)** | Liste auswählbarer Dauern (Stunden), `0` bedeutet dauerhaft |

### 3. Dienst starten

```bash
docker compose up -d
```

⚠️ **Hinweise**:
*   Es muss `network_mode: host` verwendet werden, da das Programm sonst weder die echte IP des Benutzers ermitteln noch Nftables auf dem Host steuern kann.
*   Der Container benötigt die Berechtigung `NET_ADMIN`.

## Lokale Entwicklung

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` ist eine Split-Forwarding-DNS-Data-Plane für Linux-Router. Sie bindet direkt an jede LAN-/WG-/Nylon-Adresse in der Konfiguration (ohne DNAT), liest die WLT-nftables-Map in Echtzeit anhand der Client-Adresse aus und setzt vor der Verbindung zu öffentlichem DNS das entsprechende `SO_MARK`. Lokale Domains werden bevorzugt an dnsmasq oder andere Literal-IP-Backends geroutet; schlägt die lokale Auflösung fehl, wird öffentlich weiter aufgelöst. Öffentliche A- und AAAA-Anfragen nutzen gleichzeitig IPv4- und IPv6-Upstream-Endpunkte; A bevorzugt Ergebnisse über IPv4-Transport, AAAA bevorzugt Ergebnisse über IPv6-Transport, und bei Fehlschlagen des bevorzugten Transports wird das parallel angefragte Ergebnis der anderen Adressfamilie verwendet. Andere Anfragetypen folgen der Adressfamilie der Client-Verbindung. Bei kaltem Cache wird, wenn eine HTTPS/SVCB- oder AAAA-Anfrage keine nicht-standardmäßige Ausgangsgruppe trifft, ein ergänzender A-Record desselben Namens abgefragt, um den Ausgang auszuwählen und zu verhindern, dass ausländische CNAMEs den nachgelagerten Adress-Cache verunreinigen. A-Anfragen fragen nicht umgekehrt AAAA ab; die ergänzende Abfrage dient nur der Ausgangswahl und wird nie in die Antwort der ursprünglichen Anfrage gemischt.
Von A/AAAA getroffene nicht-standardmäßige Ausgangsgruppen werden nach Domain, Client-Adressfamilie und WLT-Auswahl zwischengespeichert; solange der Cache gültig ist, folgen alle Anfragetypen dieser Gruppe. Die Cache-Dauer beträgt mindestens `cache.learned_view_min_ttl_seconds` (Standard 600 Sekunden), längere DNS-TTLs bleiben erhalten. Die Standardgruppe wird nicht in diesen Cache geschrieben, und nicht getroffene Anfragen werden weiterhin über die Standardgruppe aufgelöst. Wie bei WLT wird auch das DNS-Split-Routing durch `outlet_groups` beschrieben; jede Gruppe übernimmt `title`, `mask`, `outlets` sowie `outlets_v6` und wählt einen benannten `dns_server`. `[policy].family` verwendet dieselben Werte `inet`, `ip`, `ip6` wie WLTs `[nftables].family`; Single-Family-Tabellen konfigurieren nur die Client-Map der jeweiligen Adressfamilie, Standardwert ist `inet`. Routing-Marks werden anhand des niedrigstwertigen Bits der Gruppenmaske normalisiert. `wlt-dns --config-dir` kann direkt das ergänzende Konfigurationsverzeichnis von WLT einlesen, importiert daraus aber nur `outlet_groups`, sodass dynamische Ausgänge wie Nylon keine zweite Liste von Namen und Marks pflegen müssen.

Innerhalb einer Gruppe können `overrides` den DNS-Server anhand eines regulären Ausdrucks für den gewählten Ausgangsnamen wechseln; Regeln werden in Konfigurationsreihenfolge geprüft, der erste Treffer gilt. Beispielsweise um in der Gruppe „海外出口“ Ausgänge mit dem Präfix `CN ` auf Aliyun umzuleiten:

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

Overrides ersetzen nur den von dieser Ausgangsgruppe verwendeten DNS-Server und ändern weder Gruppenmaske, Adressklassifizierung noch die Semantik der Standardgruppe. `server.max_response_ttl` begrenzt nur die an Clients zurückgegebene Record-TTL; der interne Cache läuft weiterhin gemäß der ursprünglichen Upstream-TTL ab, damit Clients nach einem Ausgangswechsel nicht lange alte Auflösungsergebnisse weiterverwenden.

Ein Konfigurationsbeispiel finden Sie in [`wlt-dns.example.toml`](wlt-dns.example.toml):

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

`nixosModules.default` des Flakes stellt die voneinander unabhängigen `services.wlt` und `services.wltDns` bereit. Wenn beide Prozesse dasselbe Paket und ergänzende Konfigurationsverzeichnis teilen sollen, konfigurieren Sie diese explizit aus derselben Quelle:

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

Produktionsumgebungen erfordern `CAP_NET_BIND_SERVICE` (Lauschen auf Port 53) und `CAP_NET_ADMIN` (Lesen von netfilter netlink und Setzen von `SO_MARK`). Die Freigabe von Listen-Adressen, Client-Einstiegspunkten und dem 1053-Backend sollte durch die Edge-Firewall verwaltet werden; `wlt-dns` implementiert keine eigenen ACLs.

## Persistenz & Hinweise

1.  **Verlust bei Neustart**: Die Map-Daten von Nftables (also der gewählte Ausgangszustand der Benutzer) werden im Kernel-Speicher gehalten. **Nach einem Serverneustart werden diese Zustände zurückgesetzt und alle Benutzer fallen auf den Standardausgang zurück**.
    *   Aktivieren Sie `[persist]` und binden Sie die Snapshot-Datei in die Nftables-Startkonfiguration ein, um den Zustand über Neustarts hinweg wiederherzustellen (siehe oben).
2.  **Routing-Konfiguration**: Stellen Sie sicher, dass auf Ihrem Linux-System die entsprechenden `ip rule`- und `ip route`-Einträge konfiguriert sind.
    *   Beispiel: `ip rule add fwmark 0x1 table 100` (Tabelle 100 enthält die Standardroute über China Telecom)

## Lizenz

MIT
