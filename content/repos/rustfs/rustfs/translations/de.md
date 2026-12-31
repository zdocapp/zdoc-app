[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS ist ein leistungsstarkes, verteiltes Objektspeichersystem, entwickelt in Rust.</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">Erste Schritte</a>
  · <a href="https://docs.rustfs.com/">Dokumentation</a>
  · <a href="https://github.com/rustfs/rustfs/issues">Fehlerberichte</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">Diskussionen</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS ist ein leistungsstarkes, verteiltes Objektspeichersystem, das in Rust – einer der weltweit beliebtesten Programmiersprachen – entwickelt wurde. RustFS verbindet die Einfachheit von MinIO mit der Speichersicherheit und rohen Leistungsfähigkeit von Rust. Es bietet umfassende S3-API-Kompatibilität für unterstützte Funktionen, ist vollständig Open Source und speziell für Data-Lake-, KI- und Big-Data-Workloads optimiert.

Im Gegensatz zu anderen Speichersystemen wird RustFS unter der freizügigen Apache-2.0-Lizenz veröffentlicht und vermeidet damit die Einschränkungen der AGPL. Mit Rust als Fundament bietet RustFS hohe Geschwindigkeit und sichere verteilte Funktionen für Objektspeicher der nächsten Generation.

## Funktionen & Status

- **Hohe Leistung**: In Rust entwickelt für maximale Geschwindigkeit und Ressourceneffizienz.
- **Verteilte Architektur**: Skalierbares und fehlertolerantes Design für groß angelegte Deployments.
- **S3-Kompatibilität**: Nahtlose Integration in gängige S3-kompatible Anwendungen und Tools; der aktuelle Abdeckungsgrad wird in der [S3-Kompatibilitätsmatrix](docs/architecture/s3-compatibility-matrix.md) geführt.
- **OpenStack Swift API**: Native Unterstützung für das Swift-Protokoll mit Keystone-Authentifizierung.
- **OpenStack Keystone Integration**: Native Unterstützung für OpenStack-Keystone-Authentifizierung über `X-Auth-Token`-Header.
- **Data-Lake-Unterstützung**: Optimiert für Big-Data- und KI-Workloads mit hohem Durchsatz.
- **Open Source**: Unter Apache 2.0 lizenziert – fördert uneingeschränkte Community-Beiträge und kommerzielle Nutzung.
- **Benutzerfreundlich**: Auf Einfachheit ausgelegt für unkomplizierte Bereitstellung und Verwaltung.

Statuslegende: ✅ Verfügbar — ausgeliefert und durch CI-Gates abgedeckt; 🧪 Vorschau — hinter einem Opt-in-Flag oder mit begrenzter Kompatibilitätszusage ausgeliefert; 🧬 Alpha — frühe Funktionalität, die sich noch ändern kann.

| Funktion                         | Status       | Funktion                           | Status       |
| :------------------------------- | :----------- | :--------------------------------- | :----------- |
| **S3-Kernfunktionen**            | ✅ Verfügbar | **Verteilter Modus**               | ✅ Verfügbar |
| **Upload / Download**            | ✅ Verfügbar | **Single-Node-Modus**              | ✅ Verfügbar |
| **Versionierung**                | ✅ Verfügbar | **Bitrot-Schutz**                  | ✅ Verfügbar |
| **Object Lock (WORM)**           | ✅ Verfügbar | **Healing & Scanner**              | ✅ Verfügbar |
| **Serverseitige Verschlüsselung**| ✅ Verfügbar | **Pool-Erweiterung / Stilllegung** | ✅ Verfügbar |
| **RustFS KMS**                   | ✅ Verfügbar | **Bucket-Replikation**             | ✅ Verfügbar |
| **Lifecycle Management (ILM)**   | ✅ Verfügbar | **Site-Replikation**               | ✅ Verfügbar |
| **ILM Tiering (Remote S3)**      | ✅ Verfügbar | **Bucket-Kontingent**              | ✅ Verfügbar |
| **S3 Select**                    | ✅ Verfügbar | **Event-Benachrichtigungen**       | ✅ Verfügbar |
| **S3 Tables (Iceberg REST)**     | ✅ Verfügbar | **Audit-Protokollierung**          | ✅ Verfügbar |
| **IAM / Richtlinien**            | ✅ Verfügbar | **Logging & Observability**        | ✅ Verfügbar |
| **OIDC / SSO**                   | ✅ Verfügbar | **Web-Konsole**                    | ✅ Verfügbar |
| **Keystone Auth**                | ✅ Verfügbar | **K8s Helm Charts**                | ✅ Verfügbar |
| **Swift API**                    | ✅ Verfügbar | **FTPS / WebDAV**                  | ✅ Verfügbar |
| **Mandantenfähigkeit**           | ✅ Verfügbar | **SFTP**                           | ✅ Verfügbar |
| **MinIO-Migration**              | ✅ Verfügbar | **Zero-Downtime-Erweiterung**      | ✅ Verfügbar |
| **S3 über RDMA**                 | 🧬 Alpha     | **KV-Bucket**                      | 🧬 Alpha     |
| **S3 Vector**                    | 🧬 Alpha     | **Erasure Coding**                 | ✅ Verfügbar |
| **Native CLI(rc)**               | ✅ Verfügbar |                                    |              |

Hinweise:

- **RustFS KMS**: Für den Produktivbetrieb werden Vault- (KV2 / Transit) und AWS-KMS-Backends unterstützt. Die Backends `Local` und `Static` sind nur für Entwicklung und Tests gedacht. Siehe [KMS-Backend-Sicherheitseigenschaften](docs/operations/kms-backend-security.md).
- **Swift API / SFTP**: optionale Cargo-Features (`--features swift`, `--features sftp` oder `full`). FTPS und WebDAV sind im Standard-Build aktiviert.
- **S3 Tables**: wird als Iceberg REST Catalog mit automatisierter PyIceberg- und DuckDB-Abdeckung ausgeliefert; für andere Engines und Anbieterprofile gelten die begrenzten Zusagen in der [S3-Tables-Unterstützungsmatrix](docs/architecture/s3-tables-support-matrix.md).
- **MinIO-Migration**: Standard-Builds lesen unverschlüsselte MinIO-`xl.meta`-Dateien (meta_ver 1–3) und importieren `.minio.sys`-Bucket-Metadaten sowie unverschlüsselte oder mit Root-Zugangsdaten verschlüsselte IAM-Datensätze unidirektional in `.rustfs.sys`; bei von MinIO verschlüsselten Objekten schlagen sie im Fail-Closed-Modus fehl. Source-Builds mit `--features m-compatible` (nicht enthalten in `default`, `full` sowie Release-Binaries/-Images) lesen zusätzlich Objekte mit integrierter statischer MinIO-KMS-Verschlüsselung (`SSE-S3` / `SSE-KMS` mit gemeinsamem Master-Key), `SSE-C`-Objekte sowie statisch KMS-verschlüsselte IAM-Datensätze; mit KES / MinKMS versiegelte Objekte werden in keinem Build unterstützt. Siehe [MinIO-Dateiformat-Interoperabilität](docs/architecture/minio-file-format-compat.md).

## RustFS vs. MinIO Leistung

**Stresstest-Umgebung:**

| Typ      | Parameter | Bemerkung                                                |
| -------- | --------- | -------------------------------------------------------- |
| CPU      | 2 Core    | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| Speicher | 4GB       |                                                          |
| Netzwerk | 15Gbps    |                                                          |
| Laufwerk | 40GB x 4  | IOPS 3800 / Laufwerk                                     |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS vs. andere Objektspeicher

| Merkmal                | RustFS                                                                                                                                                   | Andere Objektspeicher                                                                     |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **Konsolenerlebnis**   | **Leistungsstarke Konsole**<br>Umfassende Verwaltungsoberfläche.                                                                                         | **Einfache / eingeschränkte Konsole**<br>Oft zu simpel oder ohne zentrale Funktionen.     |
| **Sprache & Sicherheit** | **Rust-basiert**<br>Speichersicherheit von Grund auf.                                                                                                  | **Go- oder C-basiert**<br>Potenzielle GC-Pausen oder Speicherlecks.                       |
| **Datensouveränität**  | **Keine Telemetrie / volle Compliance**<br>Schützt vor unbefugtem grenzüberschreitendem Datenabfluss. Konform mit DSGVO (EU/UK), CCPA (USA) und APPI (Japan). | **Potenzielles Risiko**<br>Mögliche rechtliche Risiken und unerwünschte Telemetrie.      |
| **Lizenzierung**       | **Freizügige Apache 2.0**<br>Unternehmensfreundlich, keine „Poison-Pill“-Klauseln.                                                                       | **Restriktive AGPL v3**<br>Risiko von Lizenzfallen und IP-Kontamination.                  |
| **Kompatibilität**     | **S3-kompatibler Kern**<br>Funktioniert mit gängigen S3-kompatiblen Clients; Abdeckung in der Kompatibilitätsmatrix dokumentiert.                        | **Uneinheitliche Kompatibilität**<br>Fehlende Unterstützung lokaler Anbieter oder APIs.   |
| **Edge & IoT**         | **Starke Edge-Unterstützung**<br>Ideal für sichere, moderne Edge-Geräte.                                                                                 | **Schwache Edge-Unterstützung**<br>Oft zu schwergewichtig für Edge-Gateways.              |
| **Risikoprofil**       | **Unternehmensweite Risikominderung**<br>Klare IP-Rechte und sicher für den kommerziellen Einsatz.                                                       | **Rechtliche Risiken**<br>Unklare IP-Lage und Nutzungsbeschränkungen.                     |

## Immer auf dem neuesten Stand

Gib RustFS auf GitHub einen Stern, um sofort über neue Releases informiert zu werden.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## Schnellstart

> [!IMPORTANT]
> **Hinweis zur Pool-Erweiterung:**
>
> - Ein Single-Node-Single-Drive-Deployment (SNSD) wird nur als eigenständiger lokaler Pfad unterstützt. Es kann weder direkt erweitert noch als Pool hinzugefügt werden. Für den Wechsel zu einer Multi-Drive-Topologie muss ein neues Deployment erstellt und der Datenbestand über S3 migriert werden.
> - Behalte die Endpunkte und die Erasure-Set-Breite eines bestehenden Multi-Drive-Pools unverändert bei und erweitere durch Anhängen eines neuen Pools. Bei der Erweiterung mit Ellipsen-Syntax muss jedes Pool-Argument einen Ellipsen-Ausdruck enthalten und zu mindestens zwei Laufwerks-Endpunkten expandieren.
> - Single-Node-Multi-Drive-Pools und Multi-Node-Pools mit einem Laufwerk pro Knoten sind zulässig, sofern eine gültige Erasure-Set-Geometrie und gültige EC-Einstellungen vorliegen; die Zulässigkeit garantiert jedoch keine Host-Ausfalltoleranz.
>
> Diese Topologieregeln orientieren sich an MinIO, die automatische Paritätswahl unterscheidet sich jedoch zwischen beiden Projekten. Siehe [Pool-Layout-Kompatibilität und Regressionstests](docs/testing/pool-layout-compatibility.md), bevor du ein Deployment erweiterst.

So startest du mit RustFS:

### 1. Ein-Klick-Installation (Option 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Docker-Schnellstart (Option 2)

Der RustFS-Container läuft als Nicht-Root-Benutzer `rustfs` (UID/GID `10001:10001`). Wenn du Host-Verzeichnisse mit Docker oder Compose per Bind-Mount einbindest, muss jeder eingebundene Pfad für diesen Benutzer beschreibbar sein, andernfalls schlägt der Start mit Berechtigungsfehlern fehl. Dies gilt für Datenverzeichnisse, Logverzeichnisse sowie TLS-Zertifikatsverzeichnisse, wenn `RUSTFS_TLS_PATH` aktiviert ist.

**Upgrade eines bestehenden Datenvolumens:** Einige ältere Images liefen als `root`. Das Ersetzen des Images ändert nicht die Besitzrechte der eingebundenen Dateien. Stoppe vor dem Upgrade auf ein Nicht-Root-Image alle Instanzen, die das Volume verwenden, prüfe die tatsächlichen Host-Mount-Pfade sowie die Laufzeit-UID/GID und erteile dieser Identität Zugriff auf alle bestehenden Daten- und Logverzeichnisse. Für reguläre Docker-Bind-Mounts mit der Standardidentität führe auf dem Host `sudo chown -R 10001:10001 /actual/data /actual/logs` aus. Wiederhole dies für jeden Daten-Mount, wende es aber nicht rekursiv auf fremde gemeinsam genutzte Verzeichnisse an. Kubernetes, NFS, ACLs und Rootless-UID-Mappings erfordern ggf. abweichende Besitz- oder Zugriffsrechtsanpassungen.

RustFS prüft beim Öffnen einer lokalen Festplatte das Erstellen, Schreiben und Löschen einer kleinen temporären Datei in jedem Daten-Root und in festen internen Metadatenverzeichnissen. Schlägt eine Prüfung fehl, wird das Laufwerk gemäß den bestehenden Start-/Quorum-Regeln abgewiesen und der Dateisystemfehler protokolliert; die Berechtigungsdiagnose unter Unix enthält Laufzeit-UID/GID sowie den Pfadeigentümer. Dies ist kein rekursiver Scan bestehender Buckets oder Objekte – die Berechtigungen müssen auch den Zugriff auf deren Inhalte erlauben. RustFS ändert Besitzrechte nicht automatisch. Prüfe nach einer Migration Upload, Download und Löschung, statt dich nur auf einen grünen Health-Endpunkt zu verlassen.

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

Offizielle Release-Images, die über die aktuelle Release-Pipeline veröffentlicht werden, sind per Digest mit schlüsselloser Cosign-Signierung signiert und enthalten SLSA-Provenance- sowie CycloneDX-SBOM-Attestierungen. Prüfe vor dem Deployment den exakten Image-Digest aus den Release Notes:

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

Siehe [Release-Verifizierung](docs/operations/release-pipeline.md#verify-a-published-release) für Befehle zur Überprüfung von Provenance, SBOM und Release-Assets.

Wenn du [podman](https://github.com/containers/podman) anstelle von Docker verwendest, kannst du RustFS mit folgendem Befehl installieren:

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

Wenn du TLS mit einem per Bind-Mount eingebundenen Zertifikatsverzeichnis aktivierst, bereite diesen Mount genauso vor:

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

Du kannst auch Docker Compose mit der Datei `docker-compose-simple.yml` im Stammverzeichnis verwenden:

```bash
docker compose -f docker-compose-simple.yml up -d
```

Öffnen Sie die lokale Console unter `http://127.0.0.1:9001/rustfs/console/`. Der Browser verwendet `http://127.0.0.1:9000` für S3 und STS. Verwenden Sie durchgehend `127.0.0.1`, da `localhost` für den Browser ein anderer Origin ist. Das Profil `dev` in `docker-compose.yml` nutzt die Ports 9011 und 9010 für seine zusätzliche Instanz. Das optionale Profil `proxy` stellt S3-, STS- und Console-Assets bereit. Nutzen Sie den eingeschränkten Verwaltungsport für die vollständige Console und Admin V5.

Die Compose-Beispiele veröffentlichen S3 auf dem Host und binden die Verwaltung an das Host-Loopback. Bei `docker-compose-simple.yml` legt `RUSTFS_CONSOLE_PORT` den Host-Verwaltungsport fest, während der Container weiterhin auf 9001 lauscht. Setze `RUSTFS_MANAGEMENT_HOST_IP` auf eine explizite private Host-Adresse, wenn ein entfernter Verwaltungsclient Zugriff benötigt. Ein Proxy in einem eingeschränkten Container-Netzwerk kann `rustfs:9001` ohne Host-Verwaltungsport-Mapping erreichen.

Überschreiben Sie bei TLS oder entfernten Browsern `RUSTFS_CONSOLE_S3_ENDPOINT` und `RUSTFS_CONSOLE_STS_ENDPOINT` mit [vom Browser erreichbaren URLs](crates/config/README.md#browser-endpoints-for-the-embedded-console) und setzen Sie `RUSTFS_CORS_ALLOWED_ORIGINS` auf den exakten Console-Origin einschließlich eines eventuellen nicht standardmäßigen Ports. Wenn ein vertrauenswürdiger Same-Origin-Proxy bereits S3 und STS weiterleitet, setzen Sie alle drei Compose-Variablen auf leere Zeichenketten, um die lokalen Standardwerte zu deaktivieren.

Das Decommission-Beispiel veröffentlicht die RustFS-S3-API unter `http://127.0.0.1:9100` und die Verwaltung unter `http://127.0.0.1:9101`. Das Observability-Beispiel veröffentlicht sie unter `http://127.0.0.1:9000` und `http://127.0.0.1:9001`. Beide verwenden die Container-Ports 9000 und 9001. Das [Site-Replikationsbeispiel](.docker/test/site-replication/README.md#ports) ordnet diese Container-Ports für jede Site separat zu.

Release- und Quellcode-Entwicklungs-Images geben nur den S3-Port für die automatische Veröffentlichung (`-P`) an. Veröffentliche die Verwaltung explizit mit `-p 127.0.0.1:9001:9001`, wenn der Host Zugriff benötigt. `RUSTFS_CONSOLE_ENABLE=false` deaktiviert die Web-UI, behält aber den Verwaltungs-Listener bei. Bei Host-Netzwerk setze `RUSTFS_CONSOLE_ADDRESS` auf eine Loopback- oder private Host-Adresse, da der Container direkt im Host-Netzwerk bindet. Beschränke den Zugriff auf Port 9001 in gemeinsam genutzten Container- oder Pod-Netzwerken.

Erstelle die Container nach dem Ändern einer veröffentlichten Adresse oder eines Ports mit `compose up -d` neu. Zum Zurückrollen stelle den vorherigen Image-Digest und die Compose-Konfiguration wieder her und erstelle die Container dann mit den bestehenden Daten-Mounts neu.

Vor dem Ausführen von Compose mit Host-Bind-Mounts:

- Stelle sicher, dass jeder eingebundene Host-Pfad für `10001:10001` beschreibbar ist.
- Wenn du TLS aktivierst, stelle sicher, dass der Zertifikats-Mount für `/opt/tls` ebenfalls für `10001:10001` lesbar ist.
- Falls das Anpassen der Host-Eigentümerschaft nicht praktikabel ist, starte den Dienst `rustfs` stattdessen mit `user: "<host-uid>:<host-gid>"`.
- `docker-compose-simple.yml` enthält einen `volume-permission-helper`-Dienst für benannte Volumes. Für Host-Bind-Mounts erwartet `docker-compose-simple.yml`, dass du die Pfade vorab vorbereitest.

Analog kannst du den Befehl auch mit Podman ausführen:

```bash
podman compose -f docker-compose-simple.yml up -d
```

Webhook-Benachrichtigungen Schnellstart (Docker):

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

Hinweise:
- `RUSTFS_NOTIFY_ENABLE=true` aktiviert den globalen Schalter für das Benachrichtigungsmodul.
- Für die ARN `arn:rustfs:sqs::primary:webhook` werden instanzbezogene Umgebungsvariablen mit `_PRIMARY` verwendet.
- Wird kein Queue-Verzeichnis angegeben, bildet das offizielle Image `/opt/rustfs/events` in das persistente `/data`-Volume ab, sodass der Laufzeitbenutzer Schreibrechte hat und ausstehende Events einen Container-Neustart überleben. Überschreibe `queue_dir` bei abweichenden Deployment-Layouts oder setze `RUSTFS_TARGET_STORE_DIR`, um alle Standard-Queues zu verschieben; unter nativem Windows ist `%ProgramData%\RustFS` der Standard. Siehe [Target Queue Storage](docs/operations/target-queue-storage.md).
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` ist standardmäßig `false`; die Aktivierung überspringt die TLS-Zertifikatsprüfung für Webhooks, ermöglicht MITM-Angriffe und gibt beim Start eine Warnung aus. Verwende für private CAs bevorzugt `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY`.
- Seit `1.0.0-beta.11` werden Webhook-Endpunkte in privaten oder Container-Netzwerken (`Docker Compose service names`, `host.docker.internal`, RFC-1918-Adressen) blockiert, sofern ihre exakte Origin `scheme://host:port` nicht in `RUSTFS_OUTBOUND_ALLOW_ORIGINS` aufgeführt ist (nur die Origin, ohne Pfad). Siehe [Richtlinie für ausgehende Verbindungen](docs/operations/outbound-connection-policy.md).

**HINWEIS**: Wir empfehlen, die Datei `docker-compose.yml` vor dem Start zu prüfen. Sie definiert mehrere Dienste wie Grafana, Prometheus und Jaeger, die für die Observability von RustFS hilfreich sind. Wenn du Redis- oder Nginx-Container starten möchtest, kannst du die entsprechenden Profile angeben.

### 3\. Aus dem Quellcode bauen (Option 3) – Fortgeschrittene Benutzer

Für Entwickler, die RustFS-Docker-Images mit Multi-Architektur-Unterstützung aus dem Quellcode erstellen möchten:

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

Das Skript `docker-buildx.sh` unterstützt:

- **Multi-Architektur-Builds**: `linux/amd64`, `linux/arm64`
- **Automatische Versionserkennung**: Nutzt Git-Tags oder Commit-Hashes
- **Registry-Flexibilität**: Unterstützt Docker Hub, GitHub Container Registry usw.
- **Build-Optimierung**: Umfasst Caching und parallele Builds

Du kannst der Einfachheit halber auch Make-Targets verwenden:

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **Hinweis (macOS-Cross-Kompilierung)**: macOS belässt `ulimit -n` standardmäßig bei 256, weshalb `cargo zigbuild` oder `./build-rustfs.sh --platform ...` beim Ziel Linux mit `ProcessFdQuotaExceeded` fehlschlagen können. Das Build-Skript versucht, das Limit automatisch anzuheben; falls die Warnung weiterhin erscheint, führe vor dem Build `ulimit -n 4096` (oder höher) in deiner Shell aus.

### 4\. Mit Helm Chart bereitstellen (Option 4) – Cloud Native

Folge den Anweisungen im [Helm Chart README](https://charts.rustfs.com/), um RustFS in einem Kubernetes-Cluster zu installieren.

Informationen zu Scanner-Taktung, Zyklusbudgets, Bitrot-Intervallen, Lifecycle-Übergangsstatus und Leerlauf-CPU-Tuning für Single-Node-Single-Disk findest du unter [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md). Für reproduzierbare Scanner-Lasttests siehe [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md). Für Laufwerks-Timeout-Parameter bei langsamem Speicher – einschließlich des Walk-Stall-Budgets für `ListObjects` bei großen Präfixen – siehe [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md).

### 5\. Nix Flake (Option 5)

Wenn du [Nix mit aktivierten Flakes](https://nixos.wiki/wiki/Flakes#Enable_flakes) verwendest:

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

Das Flake exportiert zudem ein NixOS-Modul sowie den RustFS-Client `rc`. Das Modul des Flakes ersetzt das integrierte NixOS-RustFS-Modul, wenn beide verfügbar sind.

Stelle Zugangsdaten über Laufzeitdateien bereit, beispielsweise mit `sops-nix` oder `agenix`, damit Geheimnisse nicht im Nix Store landen:

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

Installiere den S3-kompatiblen Client mit `nix profile install github:rustfs/rustfs#rustfs-client` (die ausführbare Datei heißt `rc`) oder nutze `inputs.rustfs.packages.${pkgs.system}.rustfs-client` in einer Systemkonfiguration.

### 6\. X-CMD (Option 6)

Wenn du [x-cmd](https://www.x-cmd.com/install/rustfs) nutzt:

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. Docker Swarm mit dem SwarmCLI-Chart (Option 7)

Folge dem [SwarmCLI-Chart-Leitfaden](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart), um RustFS auf Docker Swarm – als Single-Node-Dienst oder als verteilten Cluster mit Erasure Coding und einem Peer pro Knoten – mit dem Open-Source-[SwarmCLI-`rustfs`-Chart](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs) auszuführen. Das Chart speichert Root-Zugangsdaten in Docker Secrets und lehnt die Standard-Schlüssel `rustfsadmin` ab, unterstützt versionierte Upgrades und Rollbacks und kann die S3-API über Traefik per HTTPS bereitstellen. Die Konsole bleibt deaktiviert, bis du sie einschaltest. Das Chart und [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) werden von Eldara Tech gepflegt, nicht vom RustFS-Projekt.

---

### Zugriff auf RustFS

1. **Console öffnen** unter `http://127.0.0.1:9001/rustfs/console/` für die obigen lokalen Container-Beispiele. Verwenden Sie bei anderen Bereitstellungen die konfigurierte Verwaltungs-URL.
    - Standard-Zugangsdaten: `rustfsadmin` / `rustfsadmin`
2. **Bucket erstellen**: Lege über die Konsole einen neuen Bucket für deine Objekte an.
3. **Objekte hochladen**: Du kannst Dateien direkt über die Konsole hochladen oder S3-kompatible APIs/Clients für den Zugriff auf deine RustFS-Instanz verwenden.

**HINWEIS**: Für den Zugriff auf RustFS über `https` siehe die [TLS-Konfigurationsdokumentation](https://docs.rustfs.com/integration/tls-configured).

### OIDC Roles Claim (Microsoft Entra ID)

RustFS unterstützt das Abbilden eines OIDC-Claims mit Rollenwerten in die bestehende Autorisierungspipeline. Die Einstellung `roles_claim` ist **optional**: Wenn sie nicht gesetzt oder leer ist, trägt nur der `groups`-Claim zur Autorisierung bei (wie in älteren RustFS-Versionen). Für Microsoft-Entra-ID-App-Rollen setze `roles_claim=roles`, damit sowohl Konsolen-Admin-Prüfungen als auch Bucket-IAM-Richtlinien diese Rollen auswerten können.

Beispiel für Umgebungsvariablen (Opt-in für Roles Claim):

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

Beispiel für eine Richtlinienbedingung (App-Rollen direkt über `jwt:roles` auswerten; wenn `roles_claim` konfiguriert ist, führt RustFS diese Werte zur Abwärtskompatibilität mit älteren Richtlinien zusätzlich in `jwt:groups` zusammen):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## Dokumentation

Ausführliche Informationen zu Konfigurationsoptionen, API-Referenzen und fortgeschrittener Nutzung findest du in unserer [Dokumentation](https://docs.rustfs.com).

## Hilfe erhalten

Wenn du Fragen hast oder Unterstützung benötigst:

- Sieh in den [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) nach häufigen Fragen und Lösungen.
- Tritt unseren [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) bei, um Fragen zu stellen und Erfahrungen zu teilen.
- Eröffne ein Issue unter [GitHub Issues](https://github.com/rustfs/rustfs/issues) für Fehlerberichte oder Funktionswünsche.

## Links

- [Dokumentation](https://docs.rustfs.com) – Das Handbuch, das du lesen solltest
- [Changelog](https://github.com/rustfs/rustfs/releases) – Was wir geändert und behoben haben
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) – Mit der RustFS-Community chatten

## Kontakt

- **Fehlerberichte**: [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **Geschäftliches**: [hello@rustfs.com](mailto:hello@rustfs.com)
- **Karriere**: [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Slack-Kanal**: [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **Mitwirken**: [CONTRIBUTING.md](CONTRIBUTING.md)

## Mitwirkende

RustFS ist ein von der Community getragenes Projekt, und wir schätzen jeden Beitrag. Besuche die Seite [Mitwirkende](https://github.com/rustfs/rustfs/graphs/contributors), um alle großartigen Menschen zu sehen, die RustFS besser gemacht haben.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="RustFS-Mitwirkende">
</picture>
</a>

## Star-Verlauf

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="RustFS-Star-Verlaufsdiagramm">
</picture>

## Lizenz

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** ist eine Marke der RustFS, Inc. Alle anderen Marken sind Eigentum ihrer jeweiligen Inhaber.
