<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>TURN-Server, implementiert in ❤️ Rust</strong>
    <p>Der TURN-Server ist ein NAT-Traversal-Server und Gateway für VoIP-Medienverkehr.</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

Eine vollständig in Rust implementierte Weiterleitungsserver-Lösung nutzt die Speicher- und Nebenläufigkeitssicherheit von Rust, um in einem einzigen Thread 40 Millionen Channel-Data-Weiterleitungsnachrichten und 600.000 Allokationsanfragen pro Sekunde zu verarbeiten (ohne Overhead des Netzwerk-Stacks). Die Weiterleitungslatenz bleibt unter 35 Mikrosekunden (entspricht einer vollständigen lokalen Netzwerk-Sende-/Empfangsverzögerung zwischen Punkt A und B). Dieses Projekt konzentriert sich auf die Kernfunktionalität, erfordert nur minimale Konfiguration und ist nahezu sofort einsatzbereit.

Es handelt sich um eine sehr leichtgewichtige Implementierung. turn-rs leitet Ihre Daten schnell weiter, wenn Sie nur die Basisfunktionalität starten, und nutzt an vielen Stellen vorab allokierten Speicher, um Lastspitzen abzufangen. Dadurch liefert es insgesamt eine hohe Leistung (es erreicht sowohl auf meinem Raspberry Pi 4 eine sehr hohe Weiterleitungsgeschwindigkeit als auch bei einer großen Anzahl von Clients eine stabile Performance).

Wenn Sie lediglich einen reinen TURN-Server für WebRTC-Anwendungen benötigen und eine hervorragende Weiterleitungsleistung erwarten, wird dieses Projekt Ihre Anforderungen erfüllen.

## Unterschiede zu coturn?

Zunächst einmal habe ich großen Respekt vor coturn, das eine deutlich ausgereiftere Implementierung darstellt und ein sehr breites Spektrum an Funktionen umfassend unterstützt.

Allerdings ist turn-rs keine bloße Kopie, und dieses Projekt ist kein blindes „RIIR“. Da das größte Einsatzgebiet eines TURN-Servers derzeit WebRTC ist und für WebRTC-Anwendungen viele Funktionen gar nicht erforderlich sind, ist eine einfache und schnelle Lösung die beste Wahl.

## Inhaltsverzeichnis

Ausführliche Informationen finden Sie direkt in der Dokumentation: [AGENTS.md](./AGENTS.md)

-   [Funktionen](#features)
-   [Verwendung](#usage)
    -   [Docker](#docker)
    -   [Linux-Dienst](#linux-service)
-   [Kompilieren](#building)
-   [Dokumentation](./docs)
    -   [Installation](./docs/install.md)
    -   [Build](./docs/build.md)
    -   [Server starten](./docs/start-the-server.md)
    -   [Konfiguration](./docs/configure.md)
    -   [API](./sdk/protos/server.proto)

## Funktionen

-   Es werden ausschließlich langfristige Anmeldeinformationen (Long-Term Credentials) verwendet.
-   Statische Authentifizierungslisten können in Konfigurationsdateien genutzt werden.
-   Es werden stets nur virtuelle Ports zugewiesen und keine echten Systemports belegt.
-   Die Transportschicht unterstützt die Protokolle TCP und UDP sowie das Binden mehrerer Netzwerkkarten oder Schnittstellen.
-   Über die gRPC-API kann der TURN-Server externe Dienste aktiv über Ereignisse benachrichtigen, und externe Dienste können den TURN-Server aktiv steuern und Sitzungen verwalten.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) – „klassisches“ STUN, nur Binding-Anfragen
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) – aktuelles STUN, einschließlich MESSAGE-INTEGRITY-SHA256 und Aushandlung des Passwortalgorithmus
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) – grundlegende „neue“ STUN-Spezifikation, abgelöst durch RFC 8489
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) – Testvektoren für STUN-Protokolltests
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) – aktuelles TURN: Berechtigungen pro Peer-IP, Lebensdauern von Kanälen und Berechtigungen, Nonce- und Fehlerbehandlung
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) – grundlegende TURN-Spezifikation, abgelöst durch RFC 8656
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) – IPv6-Erweiterung für TURN
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

TCP-Relay-Allokationen ([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)) werden nicht unterstützt: Relays sind virtuell und verbinden TURN-Clients dieses Servers miteinander. TURN-Clients können den Server dennoch über TCP oder TLS erreichen.

## Verwendung

Laden Sie zunächst die kompilierten Binärdateien von [github release](https://github.com/mycrl/turn-rs/releases) herunter.

Mit Konfigurationsdatei starten:

```bash
turn-server --config=/etc/turn-server/config.toml
```

Details entnehmen Sie bitte der Beispielkonfigurationsdatei: [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

Die benutzerdefinierte Konfigurationsdatei überschreibt den Pfad `/etc/turn-server/config.toml` im Image über `-v`.

#### Linux-Dienst

```
./install-service.sh
```

Dadurch wird das Projekt kompiliert sowie der Dienst installiert und gestartet.

## Kompilieren

#### Voraussetzungen

Sie müssen die Rust-Toolchain installieren; falls sie bereits installiert ist, können Sie diesen Schritt überspringen: [Rust installieren](https://www.rust-lang.org/tools/install). Laden Sie anschließend den Quellcode herunter:

```bash
git clone https://github.com/mycrl/turn-rs
```

#### Workspace kompilieren

Kompilieren Sie den gesamten Workspace im Release-Modus:

```bash
cd turn-rs
cargo build --release
```

#### Features

Wenn Sie eine bestimmte Funktion nicht benötigen, können Sie die Paketgröße reduzieren, indem Sie nur die benötigten Features aktivieren.

-   `udp` – Aktiviert die Unterstützung für die UDP-Transportschicht.
-   `tcp` – Aktiviert die Unterstützung für die TCP-Transportschicht.
-   `ssl` – Aktiviert die TLS-Verschlüsselungsunterstützung.
-   `api` – Aktiviert die gRPC-API-Server-Funktion.
-   `prometheus` – Aktiviert die Prometheus-Unterstützung.

> [!NOTE]
> Für die Datenebene wandelt das Aktivieren von `server.interfaces.ssl` auf einer TCP-Schnittstelle diese in TLS um; der UDP-Transport unterstützt kein ssl.

Alle Features sind standardmäßig aktiviert.

```bash
cargo build --release
```

Nach Abschluss der Kompilierung finden Sie die Binärdatei im Verzeichnis `"target/release"`.

## Lizenz

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
