<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

Ein grundlegendes Agent-Scaffold auf Basis von **AgentScope Java 2.0.5** und **Spring Boot 3.1.12**, das Kernkomponenten und Harness-Funktionen abdeckt.
Die Agent-Assemblierung basiert primär auf der Builder API aus der offiziellen Dokumentation von AgentScope 2.0.5, während Spring die Konfigurationsbindung und das Bean-Lebenszyklusmanagement übernimmt.
Enthält eine Zero-Build-Chat-Oberfläche und eine Admin-Konsole (folgen automatisch dem hellen/dunklen Systemdesign) mit Unterstützung für Streaming-Dialoge, Denkprozesse, Tool-Aufrufe, HITL-Bestätigungen, Dateianhänge und 6 Berechtigungsstufen; das Backend bietet eine asynchrone Run API + SSE, Kafka-Warteschlangen, Hot-Swapping der Modellkonfiguration sowie Multi-Node-Skalierung.

Das Projekt ist nach Verantwortlichkeiten in zwei Schichten unterteilt, sodass **Scaffold-Funktionen und Demo-Initialisierung strikt getrennt bleiben**:

- `org.example.scaffold.*`: Scaffold-Schicht. Agent-Assemblierung (Konfigurationsbindung, Modelle, Tools, Middleware, Berechtigungen, Zustandsspeicher, `HarnessAgent`), Datenbankpersistenz, AgentState-Trimming und Workspace-Vorbereitungs-Hooks liegen hier; die enthaltenen Tools und Middleware sind Beispielimplementierungen des Scaffolds, die je nach Geschäftsanforderung ersetzt werden können und nicht zur Demo-Initialisierung gehören.
- `org.example.demo.*`: Demo-Initialisierung und Demo-Ausführung. Enthält ausschließlich Initialisierungsdaten/-abläufe für den Beispielbetrieb sowie Demo-Treiber: Kopieren der Beispiel-Workspace-Vorlage (`DemoWorkspaceInitializer`), Beispiel-Standardberechtigungen (`DemoPermissionConfiguration` / `DemoPermissionPolicy`), Demo-Runner (`AgentDemoRunner`) und Channel-Demo (`ChannelDemo`). In Produktionsumgebungen sollten Workspaces und Berechtigungen vorab bereitgestellt (oder über Deployment-Pipelines / Config Center verteilt) werden; dieses Paket kann direkt gelöscht werden.

## Inhaltsverzeichnis

- [Oberflächenvorschau](#界面预览)
- [Dokumentation](#文档)
- [Ausführung](#运行)
  - [0. Externe Abhängigkeiten & Datenbankinitialisierung (vor dem ersten Start erforderlich)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. Modellkonfiguration](#1-配置模型)
  - [2. Start](#2-启动)
  - [3. Asynchrone Run API & SSE](#3-异步-run-api-与-sse)
  - [4. Chat-Oberfläche](#4-聊天页面)
  - [5. Admin-Konsole](#5-管理后台)
  - [6. Erweiterungen & Produktionskonfiguration](#6-扩展能力与生产化配置)
- [Verzeichnisstruktur](#目录结构)
- [Komponenten- und Code-Zuordnung](#组件与代码映射)
- [Spring-Verwaltung](#spring-管理方式)
- [Datenbankpersistenz (Standard SQLite, Multi-DB-fähig)](#数据库持久化默认-sqlite支持多数据库)
- [Hinweise](#说明)

## Oberflächenvorschau

Chat-Oberfläche und Admin-Konsole teilen dieselbe Designsprache, folgen automatisch dem hellen/dunklen Systemdesign und werden ohne Build-Schritt direkt mit der Anwendung gebündelt.

| Chat-Oberfläche (Hell, Desktop) | Chat-Oberfläche (Dunkel, Desktop) |
| - | - |
| ![Chat-Oberfläche (Hell, Desktop)](docs/images/chat-light-desktop.jpg) | ![Chat-Oberfläche (Dunkel, Desktop)](docs/images/chat-dark-desktop.jpg) |

| Admin-Anmeldung (Hell) | Admin-Modellkonfiguration (Dunkel) |
| - | - |
| ![Admin-Anmeldung (Hell)](docs/images/admin-login-light.jpg) | ![Admin-Modellkonfiguration (Dunkel)](docs/images/admin-model-dark.jpg) |

Mobile Chat-Oberfläche:

<img src="docs/images/chat-light-mobile.jpg" alt="Chat-Oberfläche (Mobil)" width="320" />

## Dokumentation

| Dokument | Inhalt |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | Vollständige geschichtete und modulare Architekturdokumentation: Aufgaben jeder Komponente, Aufrufketten und gelöste Probleme samt Quellcode-Erläuterungen, Architektur-/Sequenz-/Zustandsdiagrammen, Datenmodellen, Stabilitäts- & Sicherheitschecklisten, Erweiterungspunkten und Produktionsempfehlungen |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | Lokale Einrichtung, Datenbankinitialisierung, vier Startmodi, API- und UI-Prüfung, automatisierte Tests und Fehlerbehebung; Schritte zur Weiterentwicklung (Hinzufügen von Tools/Middleware/Subagents/Modellanbietern/Endpunkten/Tabellen, eigene Authentifizierung, Austausch von Warteschlange und Event-Log, Anpassung von Berechtigungen und Workspace) sowie Pre-Commit-Checkliste |

## Ausführung

Voraussetzung: **JDK 17+** (Mindestanforderung für AgentScope Java 2.0.5).

> Hinweis: **Auch Maven selbst muss unter JDK 17+ laufen** (nicht nur als Kompilierungsziel). Zeigt `JAVA_HOME` im Terminal auf JDK 8,
> schlägt das Laden von `spring-boot-maven-plugin:3.1.12` (class file version 61) sofort fehl:
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> Verwenden Sie in Multi-JDK-Umgebungen `scripts/dev-up.sh` (wechselt intern fest auf JDK 17)
> oder setzen Sie es manuell: `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. Externe Abhängigkeiten & Datenbankinitialisierung (vor dem ersten Start erforderlich)

Die lokale Startreihenfolge ist festgelegt: **SQLite-Datenbank initialisieren / prüfen → Kafka starten und Health-Check abwarten → Anwendung starten**.
Die Anwendung **legt beim Start keine Tabellen automatisch an**, sondern prüft lediglich deren Existenz; fehlende Tabellen führen zu Fail-Fast mit Hinweis auf das Initialisierungsskript.
Kafka ist die Standardimplementierung für Command-Queue und Event-Log (`demo.run.queue=kafka`, `demo.run.event-log=kafka`). Ohne laufendes Kafka startet die Anwendung zwar, das Erstellen eines Runs liefert jedoch `503 RUNTIME_UNAVAILABLE`.

#### 0.1 Datenbankinitialisierung & Backup

DDL-Skripte werden separat unter `starter/src/main/resources/db/` gepflegt. Wählen Sie die passende Datei für Ihren Datenbanktyp (Skripte sind wiederholbar):

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| Skript | Datenbank |
| - | - |
| `db/schema-sqlite.sql` | SQLite (Standard) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

Das Initialisierungsskript erstellt 9 Tabellen: Sitzungszustand `agentscope_sessions`, Berechtigungen `agentscope_permission_state`, Modellkonfiguration `agentscope_model_config`, Runs `agent_run`, Nachrichten `conversation_message`, Admin-Tabellen `agentscope_admin_config` (Laufzeit-Overrides), `agentscope_custom_tool` (benutzerdefinierte HTTP-Tools), `agentscope_custom_skill` (benutzerdefinierte Skills) sowie Chat-Anhang-Metadaten `agentscope_attachment` (Dateibytes werden nicht in der Datenbank gespeichert).

> Upgrade bestehender Datenbanken: Durch erneutes Ausführen des Skripts werden die 3 Admin-Tabellen ergänzt (alle nutzen `CREATE TABLE IF NOT EXISTS` und sind idempotent).
> Die Berechtigungsstufen-Spalte `agentscope_permission_state.chat_level` ist eine **neu hinzugefügte Spalte**; das Skript ergänzt bestehende Tabellen nicht, sodass bei Altdatenbanken einmalig manuell ausgeführt werden muss:
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);` (ohne diese Spalte startet die Anwendung dennoch und Berechtigungsregeln greifen weiterhin, die gewählte Stufe wird lediglich nicht gespeichert).

Die Standard-SQLite-Datei liegt unter `.agentscope/agentscope.db` (ignoriert, nicht eingecheckt). Für Backups empfiehlt sich der Online-Backup-Befehl von SQLite statt direktem Kopieren einer aktiv beschriebenen Datei:

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> Eine lokale SQLite-Datei eignet sich bei gemeinsam genutzter Datenbank nur für Einzelrechner-Tests; für Multi-Host-Instanzen wechseln Sie gemäß „Datenbankpersistenz → Wechsel zu anderen Datenbanken“ auf MySQL / PostgreSQL o. Ä.

#### 0.2 Kafka per Docker Compose starten (nur lokale Entwicklung)

Im Repository-Root liegt `docker-compose.yml`, womit per Docker Compose ausschließlich ein Single-Node-Kafka (KRaft-Modus, ohne ZooKeeper) mit Health-Check und benanntem Volume gestartet wird; die Datenbank bleibt lokales SQLite und wird nicht über Compose gestartet.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` enthält nur lokale unkritische Standardwerte (Ports, Containername, Topic-Konfiguration usw.); Kafka-SASL/SSL-Zugangsdaten dürfen ausschließlich über Umgebungsvariablen, nicht eingecheckte `.env`-Dateien oder Secret-Management injiziert werden.
- `application-docker.yml` überschreibt nur `spring.kafka.bootstrap-servers` (Standard `localhost:9092`) und `demo.run.role=all`, ohne die SQLite-Datenquelle zu ändern.
- Compose dient nur der lokalen Entwicklung und Verifikation; ein einzelner Broker mit Replikationsfaktor 1 ist nicht produktionstauglich. Produktionsanforderungen siehe „Hinweise zum Kafka-Produktionsbetrieb“.

### 1. Modellkonfiguration

Die Modellkonfiguration folgt einem geschichteten Ansatz aus **Datenbank-Vorrang + Spring-Fallback**:

- Existiert in `agentscope_model_config` ein aktivierter Standarddatensatz (`id=1, enabled=1`), hat dieser Vorrang;
  leere Felder unter `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` erben feldweise aus `demo.model.*`;
- Ist kein Datensatz vorhanden oder ist er deaktiviert, greift vollständig `demo.model.*`;
- Beim Start lädt `ModelConfigService` die Konfiguration und initialisiert das Modell; fehlende Tabellen, ungültige Konfiguration oder nicht entschlüsselbarer Geheimtext führen zu Fail-Fast;
- Steht in beiden Quellen kein nutzbarer API-Key zur Verfügung, startet die Anwendung dennoch und der Runner gibt eine Offline-Komponentenübersicht aus.

#### 1.1 Spring-Konfigurations-Fallback (`demo.model.*`)

Spring Properties unter dem Präfix `demo.model`; startet auch ohne API-Key und gibt Offline-Komponentenhinweise aus:

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 Datenbankkonfiguration & API-Key-Verschlüsselung

`agentscope_model_config` speichert genau eine Standardkonfiguration. Der API-Key wird per AES-256-GCM verschlüsselt mit Präfix `ENC1:` in `api_key_encrypted` abgelegt – niemals im Klartext. Master-Passwort und Salt werden über Umgebungsvariablen injiziert (nicht ins Repository committen):

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- Schreiben / Aktualisieren: `ModelConfigService` injizieren und `saveConfig(ModelConfigInput)` aufrufen; der übergebene API-Key wird vor dem Speichern verschlüsselt;
  wird kein neuer Key übergeben, bleibt der bestehende Geheimtext erhalten; `clearApiKey=true` löscht den Geheimtext und erbt wieder `demo.model.api-key`;
- Laufzeit-Refresh: Nach externen direkten DB-Änderungen `ModelConfigService#refresh()` aufrufen; erst nach erfolgreicher Validierung und Modell-Erstellung wird das aktive Modell atomar ersetzt, bei Fehlern bleibt das alte Modell aktiv und ein Fehler wird protokolliert;
- Fallback-Wiederherstellung: `ModelConfigService#clearConfig()` löscht die DB-Konfiguration und fällt auf `demo.model.*` zurück;
- Beim Start wird keine Remote-Konnektivitätsprüfung erzwungen, damit Schwankungen des Modelldienstes den Anwendungsstart nicht blockieren.

#### 1.3 HTTP-Verwaltungs-API

Nach dem Start lauscht der Dienst standardmäßig auf Port `8081` (überschreibbar via `SERVER_PORT` oder `server.port`) und stellt Endpunkte zur Modellkonfiguration bereit:

| Methode | Pfad | Beschreibung |
| - | - | - |
| `GET` | `/api/model/config` | Aktuell wirksame Konfiguration abfragen (API-Key nur als maskierte Zusammenfassung) |
| `PUT` | `/api/model/config` | DB-Standardkonfiguration speichern / aktualisieren und sofort per Hot-Swap aktivieren |
| `DELETE` | `/api/model/config` | DB-Konfiguration löschen und auf `demo.model.*` zurückfallen |
| `POST` | `/api/model/config/refresh` | Datenbank neu einlesen und Modell atomar aktualisieren |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- Bleibt der API-Key leer ohne `clearApiKey`, bleibt der vorhandene Geheimtext erhalten; `"clearApiKey": true` löscht ihn und fällt auf `demo.model.api-key` zurück.
- Ungültige Parameter liefern `400`, Server-Zustandsfehler (z. B. fehlender Verschlüsselungsschlüssel, Persistenzfehler) liefern `500` im einheitlichen Fehlerformat `{"code":"...","message":"...","traceId":"..."}`.
- Bei deaktivierter Authentifizierung ist dieser Endpunkt ungeschützt und nur für interne Verwaltung / lokale Tests gedacht; im Produktivbetrieb Authentifizierung aktivieren und am Gateway/Security-Layer absichern.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 Multi-Node-`/refresh` & MQ-Adapter-Hinweise

Die aktuelle Implementierung aktualisiert nur den Knoten, der die HTTP-Anfrage empfängt. Die gemeinsame Datenbank hält den Konfigurationsstand, benachrichtigt andere Knoten aber nicht aktiv;
`Model`-Instanzen existieren nur im lokalen Cache jedes Knotens und sollten nicht serialisiert über Redis oder MQ übertragen werden.

Für die Produktion empfiehlt sich „**DB-Commit + Konfigurationsänderungs-Nachricht + lokaler Refresh je Knoten**“:

1. Nach dem DB-Schreibvorgang veröffentlicht der aktualisierende Knoten ein leichtgewichtiges Ereignis wie `agentscope-model-config-changed`;
   es darf nur `eventId`, `configId` und `occurredAt` enthalten – niemals API-Key, Geheimtext oder `Model`.
2. Jeder Anwendungsknoten konsumiert das Ereignis, ruft sein eigenes `ModelConfigService#refresh()` auf, liest die aktuelle DB-Konfiguration neu ein
   und lässt `ModelProvider` das lokale `Model` wiederverwenden oder neu erstellen.
3. Doppelte Nachrichten sind idempotent: Konsumenten lesen stets den aktuellen DB-Stand statt Werte aus der Nachricht zu übernehmen; bei Fehlern bleibt das alte Modell erhalten,
   während die MQ-Adapterschicht Retries, Alarmierung und Dead-Lettering übernimmt.
4. Der aktualisierende Knoten kann lokal sofort umschalten und anschließend das Ereignis senden; Sendefehler sollten protokolliert und kompensiert werden,
   ergänzt durch einen niederfrequenten periodischen Refresh als Sicherheitsnetz.

Die Anwendungsschicht sollte nur von einem „Config-Change-Publisher“ und einem „Config-Change-Event-Handler“ abhängen, während die konkrete MQ im Adapter gekapselt bleibt;
so lassen sich lokale Implementierungen und Produktiv-MQs wie RocketMQ / Kafka / RabbitMQ austauschen, ohne Modellerstellung oder Caching anzupassen.

Lokale Testvarianten nach Ziel:

- **Nur Publish/Consume-Ablauf testen (eine JVM)**: Spring `ApplicationEventPublisher` + `@EventListener` ohne zusätzliche Middleware (kein prozessübergreifender MQ, daher kein Multi-Node-Test).
- **Zwei Anwendungsknoten testen (prozessübergreifend)**: Lokal über Redis Pub/Sub, z. B. `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`, und Start zweier Instanzen mit unterschiedlichem `SERVER_PORT`. Redis Pub/Sub persistiert keine Nachrichten, genügt aber für Cache-Refresh-Tests; beim Start lesen Knoten ohnehin die aktuelle DB-Konfiguration. Bei Anforderungen an Nachrichtenverlustfreiheit eine persistente MQ mit Retries sowie periodischen Refresh nutzen.

### 2. Start

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

In Multi-JDK-Umgebungen empfiehlt sich `scripts/dev-up.sh`: Es wechselt fest auf JDK 17 (`/usr/libexec/java_home -v 17`),
startet Kafka via `docker compose up -d --wait` inkl. Health-Check und startet dann die Anwendung im Profil `local`.

```bash
scripts/dev-up.sh
```

Der CLI-Demo-Runner `AgentDemoRunner` (samt langlebigem Demo-`HarnessAgent`) wird über `demo.runner.enabled` gesteuert und ist
**standardmäßig deaktiviert** (`DEMO_RUNNER_ENABLED=false`): beide Beans werden nicht registriert und das Modell wird beim Start nicht automatisch aufgerufen;
Aktivierung via `--demo.runner.enabled=true` oder Umgebungsvariable `DEMO_RUNNER_ENABLED=true`.

Jede Eigenschaft unter `demo.agent.*` lässt sich per Umgebungsvariable oder Kommandozeilenargument überschreiben; Definitionen finden sich in
`starter/src/main/resources/application.yml` und `AgentProperties`. Standardmäßig ist das Profil `local` aktiv und kann über `--spring.profiles.active=xxx` oder `SPRING_PROFILES_ACTIVE` gewechselt werden; lokale sensible Konfiguration gehört in `starter/src/main/resources/application-local.yml` (ignoriert, nicht eingecheckt).

Öffnen Sie nach dem Start <http://localhost:8081/chat> (der Root-Pfad `/` leitet automatisch weiter), um die integrierte Chat-Oberfläche zu nutzen – Details siehe „4. Chat-Oberfläche“.

### 3. Asynchrone Run API & SSE

WebFlux stellt eine Run API für langlaufende Aufgaben bereit: `POST` legt einen Run an und liefert sofort `runId + streamUrl`, Worker konsumieren aus der Kafka-Command-Queue und steuern `AgentRuntime` per DB-Lease/CAS, SSE spielt Ereignisse ab `{partition}:{offset}` aus dem Kafka-Event-Log ab und folgt im Tail-Modus, und finale Nachrichten sowie Run-Status landen in SQLite. Standard ist `demo.run.role=all` (API + Worker); bei Multi-Instanz-Betrieb lässt sich in `api` und `worker` trennen.

#### 3.1 REST-Endpunkte

| Methode | Pfad | Beschreibung | Erfolgsstatus |
| - | - | - | - |
| `POST` | `/api/chat/runs` | Run erstellen (Idempotency-Key-Replay liefert bestehenden Run) | Neu `202`; Idempotenz-Treffer `200` |
| `GET` | `/api/chat/runs/{runId}` | Run-Status, Fehlercode/sichere Meldung, Verbrauch und Ausgabenachricht-Referenz abfragen | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | SSE-Abonnement / Wiederaufnahme nach Verbindungsabbruch | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | Run explizit abbrechen (idempotent) | In Warteschlange direkt abgebrochen / bereits terminal `200`; laufend angenommen `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | Cursor-Paginierung der Nachrichten-Historie (`before={createdAt}:{messageId}`, `limit=1..100`, Standard 20) | `200` |
| `GET` | `/api/chat/sessions` | Paginierte Sitzungsliste (`limit=1..100` Standard 50, `offset` ≥ 0 Standard 0), absteigend nach letzter Aktivität | `200` |
| `POST` | `/api/chat/sessions` | Neue Sitzungs-ID vergeben (Persistierung beim ersten Run) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | Sitzung inkl. Nachrichten löschen; nicht vorhanden oder fremd `404`, aktiver Run vorhanden `409` | `204` |
| `POST` | `/api/chat/attachments` | Anhang hochladen (multipart, Feldname `file`; optional `?sessionId=`), liefert Anhang-Referenz | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | Anhang-Bytes abrufen (Bilder inline für Vorschau und Historie) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | Noch nicht gesendeten Anhang löschen | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | Auf menschliche Bestätigung wartende Tool-Aufrufe (ASK-Berechtigung) der Sitzung abfragen | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | Aktuelle Berechtigungsstufe der Sitzung und alle verfügbaren Stufen abfragen | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | Berechtigungsstufe wechseln (`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, sitzungsweit persistiert, ab nächstem Run wirksam) | `200` |
| `GET` | `/api/me` | Aktuelle Benutzer-ID, Rolle und Authentifizierungsstatus | `200` |
| `GET` | `/chat` | Einstiegspunkt der Chat-Oberfläche (`/` leitet auf `/chat` weiter) | `200 text/html` |

Beispiel für Run-Erstellung (Anfrage und Antwort):

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

Konventionen & Fehlercodes:

- Idempotenzschlüssel sind pro `(userId, idempotencyKey)` eindeutig; identischer Schlüssel und `sessionId/input` liefern den ursprünglichen Run (`200`), abweichende Nutzdaten liefern `409 IDEMPOTENCY_CONFLICT`.
- Pro Sitzung ist nur ein aktiver Run (`QUEUED/RUNNING`) zulässig; Konflikte liefern `409 RUN_ALREADY_ACTIVE` samt `details.activeRunId`;
  Überschreitung des Benutzer-Limits liefert `429 ACTIVE_RUN_LIMIT_EXCEEDED`, Überschreitung der Erstellrate `429 RATE_LIMITED`.
- Leere Eingaben, Überlänge (`demo.run.max-input-chars`) oder fehlerhafte Parameter liefern `400 INVALID_ARGUMENT`; nicht existierende oder fremde Runs liefern einheitlich `404 RUN_NOT_FOUND`, ohne Ressourcenexistenz preiszugeben.
- Abbruchsemantik: `QUEUED` wechselt direkt per CAS nach `CANCELLED` inkl. Terminal-Event; `RUNNING` setzt `cancel_requested=1`, der Worker erkennt und bricht innerhalb von ≤1 s ab, speichert nicht-leere Teilausgaben und setzt `CANCELLED`; wiederholte Abbrüche auf terminalen Runs sind idempotent.
- Nach dem DB-Commit wird der Kafka-Befehl synchron gesendet; bei Fehlschlag konvergiert der Run nach `FAILED / ENQUEUE_FAILED` mit Antwort `503 RUNTIME_UNAVAILABLE`, ohne verwaiste `QUEUED`-Runs zu hinterlassen.
- Einheitliches Fehler-JSON: `{"code":"...","message":"...","traceId":"...","details":{...}}` (`details` optional); Abfrage-Endpunkte geben niemals Benutzereingaben, Modellausgabetext oder Geheimtext zurück.

Antwortformat der paginierten Historie: `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"entschlüsselter Text","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}` (absteigend nach Erstellzeit, `nextBefore=null` bedeutet keine älteren Nachrichten).

#### 3.2 SSE-Ereignisvertrag

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` nutzt direkt `{partition}:{offset}` des Event-Datensatzes (Partition per Hash aus `runId`, kein separates `seq`); `event` nutzt den Wire-Namen (`run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled`); `data` enthält das `RunEvent`-JSON.
- Aufeinanderfolgende `content`/`thinking`-Deltas werden vom Publisher gemäß `demo.run.event-coalesce-window` und `demo.run.event-coalesce-max-chars` gebündelt, bevor sie ins Event-Log geschrieben werden; andere Ereignistypen werden sofort geschrieben.
- Bei Wiederaufnahme hat der Header `Last-Event-ID` Vorrang vor dem Query-Parameter `?lastEventId=` (natives `EventSource` unterstützt keine eigenen Header); ungültiger Cursor, falsche Partition oder Offset jenseits der Watermark liefert `400 INVALID_EVENT_CURSOR`; ein Cursor vor dem ältesten verfügbaren Offset (außerhalb der Aufbewahrungsfrist) liefert selbst bei terminalem Run `410 EVENT_CURSOR_EXPIRED` – Clients sollten dann `GET /api/chat/runs/{runId}` oder die Historie abfragen statt still Ereignisse zu verlieren.
- Ohne Cursor bei aktivem Run: liest ab ältestem verfügbarem Offset gefiltert nach `runId` und folgt im Tail-Modus; ohne Cursor bei terminalem Run: sendet ein einzelnes synthetisches Terminal-Event auf aktueller Watermark ohne Historien-Replay.
- Heartbeats sind SSE-Kommentarzeilen `: heartbeat` (ohne `id`, nicht im Event-Log, aktualisieren `Last-Event-ID` nicht) im Intervall `demo.run.sse-heartbeat` (Standard 15 s, `0` deaktiviert).
- Im Leerlauf prüft `demo.run.sse-idle-db-check` (Standard 5 s) den DB-Run-Status; ist der Run in der DB terminal, aber kein Terminal-Event im Stream angekommen (deckt Abstürze zwischen DB-Commit und Event-Write ab), wird ein synthetisches Terminal-Event gesendet und der Stream geschlossen.
- Fehler vor Stream-Beginn (`400/401/404/410/503`) kommen als normales HTTP-JSON; Lesefehler während des Streams werden ohne Stacktrace als `run_failed`-Event beendet. Client-Trennung beendet nur das Abonnement und **ändert den Run-Status nicht**; zum Stoppen muss der Cancel-Endpunkt aufgerufen werden.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 Authentifizierungsunterschiede zwischen EventSource und Fetch-Streaming

Bei aktivierter Authentifizierung (`demo.auth.enabled=true`) ist `/api/chat/**` geschützt und akzeptiert `Authorization: Bearer <key>` oder `X-API-Key: <key>`. Da natives `EventSource` **keine benutzerdefinierten Header senden kann**, gibt es zwei Varianten:

1. **Empfohlen: `fetch` + `ReadableStream` (oder `@microsoft/fetch-event-source`)** – übermittelt Auth-Header und `Last-Event-ID` gemeinsam, ohne Schlüssel in die URL zu schreiben:

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **Natives `EventSource`** eignet sich nur, wenn ein Gateway oder Session-Cookie die Authentifizierung übernimmt; Wiederaufnahme erfolgt über `?lastEventId=0:12`.
   Fügen Sie **niemals** langlebige API-Keys als Query-Parameter an (sie landen in Proxy-/Access-Logs und im Browserverlauf) und verlassen Sie sich bei `EventSource` nicht auf eigene `Authorization`-Header.

#### 3.4 Hinweise zu Reverse-Proxy & Gateway

SSE erfordert langlebige Verbindungen mit sofortiger Frame-Auslieferung; deaktivieren Sie Antwort-Pufferung sowie Kompression und wählen Sie Read-Timeouts länger als das Heartbeat-Intervall:

- Antworten enthalten bereits `Cache-Control: no-cache` und `X-Accel-Buffering: no`; in Nginx empfiehlt sich explizit: `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` (`proxy_read_timeout` größer als `demo.run.sse-heartbeat` sowie ggf. `sse-idle-db-check`).
- Deaktivieren Sie Pufferung, Kompression und Caching für `text/event-stream` in Cloud-Gateways/CDNs/Load-Balancern; kein `Content-Encoding: gzip` auf SSE.
- Vor Verbindungsabbruch/Timeout durch Proxys kann der Client per `Last-Event-ID` fortsetzen; auch nach regulärem Ende sollte `lastEventId` gespeichert bleiben, wobei abgelaufene Events `410` liefern und per Status-/Historien-API aufzulösen sind.
- Begrenzt ein Proxy die maximale Verbindungsdauer, sollte sie über `demo.run.run-timeout` liegen oder mit Heartbeat-Bereinigung und Reconnect kombiniert werden.

#### 3.5 Konfigurationsübersicht

Abgesehen von `spring.kafka.*` sind alle Async-Run-Parameter in `RunProperties` (Präfix `demo.run`) und `RetentionProperties` (Präfix `demo.retention`) deklariert, mit Standardwerten in `application.yml`:

| Eigenschaft | Standard | Beschreibung |
| - | - | - |
| `demo.run.role` | `all` | Laufzeitrolle: `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | Command-Queue-Implementierung: `kafka` / `memory` (`memory` nur lokal/Test) |
| `demo.run.event-log` | `kafka` | Event-Log-Implementierung: `kafka` / `memory` (`memory` nur lokal/Test) |
| `demo.run.default-user-id` | `local-user` | Standardbenutzer bei deaktivierter Authentifizierung |
| `demo.run.max-active-per-user` | `2` | Max. aktive Runs pro Benutzer |
| `demo.run.create-rate-limit-per-minute` | `30` | Max. Run-Erstellungen pro Benutzer und Minute |
| `demo.run.max-input-chars` | `8000` | Max. Zeichen pro Eingabe |
| `demo.run.max-attempts` | `3` | Max. Versuche pro Run (inkl. Erstversuch) |
| `demo.run.run-timeout` | `30m` | Max. Laufzeit pro Run; Timeout führt zu `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Worker-Lease-Dauer |
| `demo.run.lease-renew-interval` | `15s` | Lease-Verlängerungsintervall |
| `demo.run.reaper-interval` | `15s` | Reaper-Abgleichsintervall |
| `demo.run.queued-stale-threshold` | `30s` | Schwellenwert zum erneuten Senden hängen gebliebener `QUEUED`-Befehle |
| `demo.run.shutdown-grace` | `20s` | Grace-Window beim Worker-Shutdown; bei Timeout Freigabe zurück auf `QUEUED` ohne Terminalzustand |
| `demo.run.sse-heartbeat` | `15s` | SSE-Heartbeat-Intervall; `0` deaktiviert |
| `demo.run.sse-idle-db-check` | `5s` | Intervall der DB-Terminalstatus-Prüfung im Leerlauf; `0` deaktiviert |
| `demo.run.event-coalesce-window` | `80ms` | Bündelungsfenster für `content`/`thinking`-Deltas |
| `demo.run.event-coalesce-max-chars` | `512` | Zeichenschwelle für sofortiges Schreiben gebündelter Deltas |
| `demo.run.memory-queue-capacity` | `1000` | Kapazität der In-Memory-Queue (`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | Max. Ereignisse im In-Memory-Event-Log (`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | Aufbewahrungsfenster des In-Memory-Event-Logs (`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | Task-Command-Topic |
| `demo.run.kafka.events-topic` | `agent.runs.events` | Event-Log-Topic |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | Dead-Letter-Topic für ungültige Befehle |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | Command-Consumer-Group |
| `demo.run.kafka.topic-partitions` | `6` | Partitionsanzahl neu erstellter Topics |
| `demo.run.kafka.topic-replicas` | `1` | Replikationsfaktor neu erstellter Topics (lokal 1; Produktion ≥3 zwingend) |
| `demo.run.kafka.commands-retention` | `7d` | Aufbewahrungszeit des Command-Topics |
| `demo.run.kafka.events-retention` | `2h` | Aufbewahrungszeit des Event-Topics (muss Reconnect-Fenster abdecken) |
| `demo.run.kafka.dlt-retention` | `14d` | Aufbewahrungszeit des Dead-Letter-Topics |
| `demo.run.kafka.produce-timeout` | `10s` | Producer-Timeout für Metadaten/ACK |
| `demo.run.kafka.consumer-concurrency` | `2` | Consumer-Parallelität pro Worker |
| `demo.run.kafka.max-poll-records` | `1` | Max. Befehle pro Poll |
| `demo.run.kafka.auto-create-topics` | `true` | Automatische Topic-Erstellung durch die App (in Produktion deaktivieren, vorab durch Ops anlegen) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | Verwendung der Cleanup-Policy `compact,delete` |
| `demo.retention.enabled` | `false` | Schalter für Bereinigung abgelaufener Sitzungsdaten |
| `demo.retention.cron` | `0 30 3 * * *` | Cron-Zeitplan der Bereinigung |
| `demo.retention.message-days` | `90` | Aufbewahrungstage für Nachrichten |
| `demo.retention.run-days` | `30` | Aufbewahrungstage für terminale Runs |
| `demo.retention.batch-size` | `500` | Gelöschte Datensätze pro Batch |

`spring.kafka.producer.*` nutzt standardmäßig `acks=all`, `retries=5`, `enable.idempotence=true`, `compression.type=lz4`;
`spring.kafka.consumer.enable-auto-commit=false`, `auto-offset-reset=earliest` mit eigenständigem Consumer und manuellem Offset-Commit.
Bei `demo.retention.enabled=true` löscht die Bereinigung ausschließlich Nachrichten und terminale Runs außerhalb der Frist – niemals `QUEUED` oder `RUNNING`; `db/schema-mysql.sql` wird synchron gepflegt.

#### 3.6 Hinweise zum Kafka-Produktionsbetrieb

- Lokales Docker Compose startet nur einen Single-Node-KRaft-Broker (Replikationsfaktor 1) für Entwicklung/Tests; Produktion erfordert ≥3 Broker, Replikationsfaktor ≥3, `min.insync.replicas=2`, `unclean.leader.election.enable=false` sowie Producer `acks=all` mit aktivierter Idempotenz.
- Deaktivieren Sie in Produktion die automatische Topic-Erstellung (`auto.create.topics.enable=false` und `demo.run.kafka.auto-create-topics=false`) und legen Sie Command-/Event-/DLT-Topics vorab mit passenden Partitionen, Replikaten, Retention und Cleanup-Policies an.
- Topic-Semantik: Command-Topic mit key=`sessionId` (dauerhafte Zustellung; Duplikate werden idempotent per DB-CAS dedupliziert; ungültige/nicht deserialisierbare Befehle landen im DLT); Event-Topic mit key=`runId` (Replay/Resume per `{partition}:{offset}`); Event-Retention sollte typische Run-Dauern plus Reconnect-Fenster abdecken – nach Ablauf liefert SSE `410` und Ergebnisse stammen aus der Datenbank.
- Überwachen Sie Consumer-Lag, Produce-Fehler, Retries, DLT-Menge und aktive SSE-Verbindungen; injizieren Sie SASL/SSL-Auth, ACLs und Secrets ausschließlich aus Umgebungsvariablen/Secret-Management – niemals im Repository oder in `.env.example`.
- Multi-Instanz: Rolle `api` übernimmt HTTP/SSE und Enqueueing, Rolle `worker` übernimmt Command-Verarbeitung, Lease-Ausführung und Reaper; beide teilen Kafka und eine gemeinsame Datenbank (MySQL/PostgreSQL bei mehreren Hosts; lokales SQLite nur für Einzelhost-Tests). Leases werden per DB-CAS + `attempt`-Fencing abgesichert, der Reaper holt abgelaufene Leases anhand der DB zurück und sendet stecken gebliebene `QUEUED`-Befehle erneut.

### 4. Chat-Oberfläche

Enthält eine Zero-Build-Chat-Oberfläche unter `starter/src/main/resources/static/` (`chat.html` / `chat.css` / `chat.js`),
die direkt mit der Anwendung paketiert wird – **kein Node, kein separates Frontend-Deployment**. `ChatPageController` mappt `/chat` auf `static/chat.html`,
und `/` leitet auf `/chat` weiter.

| Chat-Oberfläche (Hell, Desktop) | Chat-Oberfläche (Dunkel, Desktop) |
| - | - |
| ![Chat-Oberfläche (Hell, Desktop)](docs/images/chat-light-desktop.jpg) | ![Chat-Oberfläche (Dunkel, Desktop)](docs/images/chat-dark-desktop.jpg) |

Den mobilen Screenshot finden Sie oben unter „Oberflächenvorschau“.

Funktionen der Oberfläche:

- **Optik & Bewegung**: Aurora-Glow + feines Raster + Noise-Hintergrund, Glassmorphismus für Seitenleiste und Eingabebereich, einheitliche Linien-Icons und Markenlogo; folgt der Chrome Modern Web Guidance (Kontrast, `prefers-reduced-motion`, `:has()`, CSS-Nesting, `@starting-style`, natives `<dialog>`, Fokus-Sichtbarkeit und Skip-Link), ohne externe Abhängigkeiten, offline nutzbar;
- Linke Sitzungsliste: paginiertes Laden (Titel aus der ersten Benutzernachricht), Suchfilter, neuer Chat, Sitzung löschen (Hinweis auf vorherigen Abbruch bei aktivem Run);
- Rechter Nachrichtenverlauf: Benutzerblasen, Assistentenantworten (Markdown-Rendering), einklappbares Denkprozess-Panel, Liste der Tool-Aufrufe (laufend/erfolgreich/fehlgeschlagen inkl. Dauer), Antwort kopieren (kurze Anzeige „Kopiert“);
- **Willkommensbereich**: leere Sitzungen zeigen Markenlogo, Einführungstext und Schnell-Prompts (Klick füllt Eingabefeld);
- **Denkprozess (standardmäßig eingeklappt)**: ausgeklappt sind alle Injektionen einer ReAct-Schleife sichtbar – Prompt-Injektionen (System-Prompt / Laufzeit-Hints),
  injizierte Verlaufshistorie und verfügbare Tools je Modellaufruf sowie Tool-Argumente und Ergebnis-Deltas;
- **Unterbrechen & Senden**: Senden bleibt während des Streamings möglich – normales Senden reiht die Nachricht ein und sendet sie nach Ende des aktuellen Runs automatisch;
  „Unterbrechen & Senden“ bricht den laufenden Run ab, wartet auf den Terminalzustand und sendet sofort die neue Nachricht;
- **Token-Fußleiste**: zeigt unten in Echtzeit den aufgeschlüsselten Token-Verbrauch (Eingabe / Ausgabe / Cache-Hit / Cache-Write / Reasoning / Tool-Prompt / Gesamt) und die Anzahl der Modellaufrufe,
  während das Backend `[token] 模型调用用量` und `[token] run 汇总` protokolliert;
- **Anhänge**: unterstützt **Einfügen von Bildern/Dateien**, **Drag-and-Drop ins Chatfenster** und Dateiauswahl über „Anhang“; hochgeladene Dateien erscheinen als Vorschaubilder oder Dateikarten oberhalb des Eingabefelds und lassen sich einzeln entfernen; gesendete Bilder erscheinen direkt in der Benutzerblase sowie in der Historie. Bilder gelangen als multimodaler `ImageBlock` ins Modell, Textdateien werden gekürzt eingebettet, sonstige Typen nur mit Name/Typ/Größe beschrieben;
- **Tool-Bestätigung (HITL)**: Tools mit Entscheidung ASK (in der Demo-Vorlage `execute`-Shell und `delete_note`) werden nicht direkt ausgeführt;
  der Agent pausiert, sendet `confirm_required` und die Oberfläche zeigt eine Bestätigungskarte (Tool-Name + Parameter + Zulassen / Ablehnen);
  die Entscheidung wird über `confirmations` an `POST /api/chat/runs` übermittelt und setzt die Ausführung fort. Neuladen oder Sitzungswechsel stellt Karten über
  `GET /api/chat/sessions/{sessionId}/pending-confirmations` wieder her; normale Nachrichten während ausstehender Bestätigung erhalten ein klares
  `CONFIRMATION_REQUIRED` ohne Absturz. Der Pausenzustand wird in `agentscope_sessions` persistiert und überlebt Neustarts;
- **Berechtigungsstufen**: das Dropdown „Berechtigung“ in der Eingabeleiste bietet 6 Stufen (**Standard-Nachfrage / Auto-Bearbeitung / Ohne Nachfrage / Nur-Lese-Erkundung / Unbeaufsichtigt / Vollzugriff**), sitzungsweise persistiert und ab dem nächsten Run aktiv;
  „Auto-Bearbeitung“ erlaubt Dateiänderungen im Arbeitsverzeichnis automatisch, „Nur-Lese-Erkundung“ erlaubt nur Lesen und blockiert Schreiben/Befehle, „Unbeaufsichtigt“ lehnt bestätigungspflichtige Aktionen sofort ab;
  „Ohne Nachfrage“ behält Verbotsregeln und eingebaute Tool-Sicherheitsprüfungen bei, „Vollzugriff“ hebt auch Verbotsregeln auf (eingebaute Tool-Sicherheitsprüfungen bleiben unumgehbar); ein Stufenwechsel erledigt bereits ausstehende Bestätigungen nicht implizit;
- Streaming-Pipeline: erstellt den Run per `POST /api/chat/runs`, abonniert `GET /api/chat/runs/{runId}/stream` via `fetch` + `ReadableStream` und
  verarbeitet `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` /
  `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled`,
  inkl. „Generierung stoppen“ (`POST /api/chat/runs/{runId}/cancel`) und Wiederaufnahme (`Last-Event-ID`-Header + `?lastEventId=`-Fallback);
- Verlaufs-Wiedergabe: lädt beim Sitzungswechsel historische Nachrichten per Cursor-Paginierung über `GET /api/chat/sessions/{sessionId}/messages`;
- **Design & Responsivität**: folgt per `color-scheme: light dark` und CSS `light-dark()` automatisch dem Systemdesign (kein manueller Umschalter); auf schmalen Bildschirmen klappt die Seitenleiste automatisch ein mit Backdrop-Klick, `Esc`-Schließen und Fokusverwaltung;
- **Asset-Versionierung & Caching**: Seiten binden `chat.css` / `chat.js` mit `?v=`-Parameter ein; der Server liefert statische Ressourcen mit `Cache-Control: no-cache` (`spring.web.resources.cache.cachecontrol.no-cache=true`), sodass Browser stets revalidieren und aktualisiertes HTML nie auf veraltetes CSS/JS trifft.

Authentifizierungshinweis: Seite und statische Assets stehen in `demo.auth.public-paths` (Browser können beim Seitenabruf keinen API-Key mitsenden),
während `/api/**`-Aufrufe bei Bedarf `X-API-Key` anhängen; bei deaktivierter Auth dient `demo.run.default-user-id` als lokaler Standardbenutzer.
Bei aktivierter Auth (`demo.auth.enabled=true`) öffnet `401` den Dialog „Zugangsdaten erforderlich“;
der eingegebene API-Key (`demo.auth.api-key`) wird nur im lokalen Browser-`localStorage` gespeichert und die Anfrage automatisch wiederholt.

#### Anhang-Upload & Speicherstrategie

Anhänge werden zuerst hochgeladen und dann vom Run referenziert; Rohbytes gelangen **nicht in die Datenbank**:

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

Konfiguration (`demo.attachment.*`):

| Eigenschaft | Standard | Beschreibung |
| - | - | - |
| `enabled` | `true` | Anhang-Upload aktivieren |
| `storage` | `local` | Name der Speicherstrategie; fehlende Strategie führt beim Start zu Fail-Fast |
| `local-dir` | `.agentscope/uploads` | Stammverzeichnis der lokalen Strategie, Ablage unter `{yyyy-MM-dd}/{attachmentId}{ext}` |
| `max-file-size` | `10MB` | Maximale Einzeldateigröße; Überschreitung liefert 400 |
| `max-files-per-message` | `6` | Max. Anhänge pro Nachricht; Überschreitung liefert 400 |
| `inline-text-max-chars` | `20000` | Abschneidelänge beim Einbetten von Textanhängen in die Modelleingabe |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | leer / leer / `attachments` | OSS-Endpunkt, Bucket und Objektpräfix bei `storage=oss` |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | leer | OSS-Zugangsdaten, nur via Umgebungsvariablen oder `application-local.yml` |

Mapping zur Modelleingabe: Bilder → `ImageBlock(Base64)`; Texttypen (`text/*`, JSON/XML/YAML/CSV…) → gekürzt eingebettet;
übrige Typen (PDF, Office, Archive…) → nur Name/Typ/Größe.

**Speicherstrategie erweitern**: Implementieren Sie `org.example.scaffold.attachment.AttachmentStorage` als Spring Bean und setzen Sie `demo.attachment.storage` auf den Strategienamen (Object Storage, NAS, verschlüsselte Ablage usw.) –
Aufrufer für Upload, Vorschau, Run-Auflösung und Löschen bleiben unverändert.

> Bei aktivierter Auth (`demo.auth.enabled=true`) lädt das Frontend Bilder in historischen Nachrichten per `fetch` mit `X-API-Key` und stellt sie über
> `blob:`-URLs dar (`<img src>` kann keine eigenen Header senden); Vorschaubilder im Eingabebereich nutzen lokales `objectURL` und sind nicht betroffen.
> Als Anhangsspeicher kann Alibaba Cloud OSS (`demo.attachment.storage=oss`) gewählt werden; Metadaten verbleiben in der lokalen Datenbanktabelle.

### 5. Admin-Konsole

Einstiegspunkt <http://localhost:8081/admin> (auch oben rechts in der Chat-Oberfläche verlinkt), Quellcode unter `starter/src/main/resources/static/admin.*`,
ebenfalls Zero-Build und mit der App paketiert. **Ein Passwort muss vorab gesetzt sein**, sonst liefern alle `/api/admin/**`-Endpunkte `403`:

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

Nach Anmeldung wird ein In-Memory-Token ausgegeben (8 Stunden gültig, nach Neustart erneute Anmeldung nötig), das über den Header `X-Admin-Token` mitgesendet wird.

| Admin-Anmeldung (Hell) | Admin-Modellkonfiguration (Dunkel) |
| - | - |
| ![Admin-Anmeldung (Hell)](docs/images/admin-login-light.jpg) | ![Admin-Modellkonfiguration (Dunkel)](docs/images/admin-model-dark.jpg) |

Die Konsole teilt Designsprache und Design-Tokens der Chat-Oberfläche (Aurora + feines Raster + Noise, Glassmorphismus, Linien-Icons, Markenlogo), folgt per `color-scheme: light dark` und `light-dark()` automatisch dem Systemdesign (kein manueller Umschalter) und scrollt die Navigation auf schmalen Displays horizontal mit Zentrierung des aktiven Moduls. `admin.css` / `admin.js` tragen ebenfalls `?v=`-Versionierung und `Cache-Control: no-cache`.

| Modul | Funktionen |
| - | - |
| Modellkonfiguration | Provider, Modell, Base-URL und API-Key (nur maskiert) anzeigen / wechseln mit sofortigem Hot-Swap |
| System-Prompt | System-Prompt in der DB überschreiben; „Standard wiederherstellen“ löscht Override und nutzt `demo.agent.system-prompt` |
| Sitzungsverwaltung | Benutzerübergreifende Sitzungsliste, Sitzungen löschen (bereinigt auch Nachrichten und Run-Datensätze) |
| Gesprächsverlauf | Nachrichten beliebiger Sitzungen einsehen (Platzhaltertext bei fehlgeschlagener Entschlüsselung) |
| Benutzerberechtigungen | Berechtigungsmodus und -regeln anzeigen und aktualisieren |
| Komprimierungsrichtlinie | Schalter für Kontextkomprimierung sowie Trigger-/Aufbewahrungs-Schwellenwerte |
| Skill-Verwaltung | Eingebaute Skills nach Name aktivieren/deaktivieren; CRUD für **benutzerdefinierte Skills** (Name + Beschreibung + Markdown-Text) |
| Tool-Einstellungen | Eingebaute Tools nach Name aktivieren/deaktivieren; CRUD für **benutzerdefinierte HTTP-Tools** (Methode / URL-Vorlage / Header / Eingabe-Schema / Timeout) |
| Audit-Logs | Schreibgeschütztes Auslesen der letzten N Zeilen von `logs/agent.log` mit Stichwortfilter |
| Metriken | JVM-Metriken + Run-Statistiken + Micrometer-Meters |

**Wirksamkeit**: Alle Overrides sowie benutzerdefinierte Tools/Skills werden bei jeder Agent-Erstellung aus der Datenbank gelesen,
sodass **Änderungen nach dem Speichern ab dem nächsten Run ohne Neustart greifen**; laufende Runs bleiben unberührt.

**Sicherheitsgrenze benutzerdefinierter Tools**: strikt beschränkt auf „URL-Vorlagen-Rendering + einzelner HTTP-Aufruf“ ohne dynamische Codeausführung;
nur http/https-URLs zulässig, keine Namenskonflikte mit eingebauten Tools, Eingabe-Schema muss `type=object` sein,
Antworten über 10.000 Zeichen werden gekürzt, und Nicht-2xx-/Timeout-/Netzwerkfehler gehen als Fehlerergebnis ans Modell, ohne den Run abzubrechen.

Wichtigste Endpunkte:

| Methode | Pfad | Beschreibung |
| - | - | - |
| `POST` | `/api/admin/login` | Passwort gegen Token tauschen (öffentlich) |
| `GET` | `/api/admin/session` | Prüfen, ob Passwort gesetzt / angemeldet (öffentlich) |
| `POST` | `/api/admin/logout` | Token widerrufen |
| `GET/PUT/DELETE` | `/api/admin/model/config` | Modellkonfiguration abfragen / aktualisieren / löschen |
| `POST` | `/api/admin/model/config/refresh` | Aktuellen Knoten nach externer DB-Änderung aktualisieren |
| `GET/PUT` | `/api/admin/agent/config` | System-Prompt, Komprimierung, Aktivierung eingebauter Tools & Skills |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | Benutzerdefinierte Tools / Skills auflisten und anlegen |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | Aktualisieren und löschen |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | Sitzungen und Verlauf |
| `GET/PUT` | `/api/admin/permissions` | Berechtigungen |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | Audit-Logs |
| `GET` | `/api/admin/metrics` | Metriken |

### 6. Erweiterungen & Produktionskonfiguration

Ohne das Standardverhalten zu verändern, ergänzt das Scaffold offizielle Erweiterungen und Produktionsfunktionen von AgentScope Java 2.0.5; alle Funktionen sind standardmäßig deaktiviert oder abwärtskompatibel voreingestellt und werden bei Bedarf über `application.yml` / Umgebungsvariablen aktiviert.

#### 6.1 Offizielle Erweiterungen

| Funktion | Konfigurationspräfix | Beschreibung |
| - | - | - |
| MCP-Tools | `demo.agent.mcp.*` | Unterstützt `stdio` / `sse` / `streamable-http` mit Verbindungslebenszyklus über Harness; allow/deny/strict-allow, Tool-Filterung und Registrierungs-Listener |
| RAG-Wissensdatenbank | `demo.agent.rag.*` | `provider=simple` (In-Memory-Vektorspeicher + DashScope/OpenAI-Embedding) oder `bailian`; `mode=tool` stellt Retrieval-Tool bereit, `mode=auto` injiziert Kontext vor jedem Aufruf; optionaler Startverzeichnis-Import |
| Mem0-Langzeitgedächtnis | `demo.agent.long-term-memory.*` | Integration auf Anwendungsebene über `Mem0Client` mit begrenztem Cache je userId; `mode=record/retrieve/both` injiziert Erinnerungen vor Aufrufen und speichert Dialoge danach |
| Sandbox & Dateisystem | `demo.agent.filesystem.*` | Unterstützt `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote`; einheitlicher `isolation-scope` (Standard `USER` für Mandantentrennung); kompatibel mit altem `demo.agent.sandbox-enabled` |
| Skill-Marktplatz | `demo.agent.skills.market.*` | Unterstützt offizielle Git- / MySQL- / PostgreSQL-Skill-Repositories; DB-Repos legen Tabellen nicht automatisch an – zuvor `db/schema-skill-mysql.sql` oder `db/schema-skill-postgresql.sql` ausführen |
| Skill-Selbstlernen & Kuratierung | `demo.agent.skills.learning.*` | Skill-Verwaltungstools, Promotion-Gates (`reject-all` / `local`), Umgebungs-/Canary-/Allowlist-Filter; Hintergrundkuratierung über langlebigen Wartungs-Agent |
| Externe Kanäle | `demo.channel.*` | Unterstützt Feishu / DingTalk / GitHub / GitLab / WeCom; Callback-Pfad `/api/channels/**` standardmäßig öffentlich (Signaturprüfung durch Kanal); bei Aktivierung startet `GatewayBootstrap` das Gateway |

#### 6.2 SDK-Kernfunktionen

| Funktion | Einstieg / Konfiguration | Beschreibung |
| - | - | - |
| Strukturierte Ausgabe | `POST /api/chat/structured` | Anfrage `{sessionId, input, schema}` liefert synchron `{runId, replyId, data}` gemäß JSON Schema; umgeht Async-Run-Queue und Verlaufstabelle |
| Modell-Fallback | `demo.model.fallback.*` | Schaltet nach fehlgeschlagenen Retries des Primärmodells automatisch auf das offizielle `fallbackModel` um; Validierung beim Start mit Fail-Fast |
| Multimodale Nachrichten | Anhang-Upload + `attachmentIds` | Bilder → `ImageBlock(Base64)`, Audio/Video → `DataBlock(Base64)`, Text gekürzt eingebettet |
| Tool-Gruppen | `demo.agent.tool-groups.*` | Aktiviert Tools gruppenweise (`META` / `SKILL`); registriert bei Aktivierung automatisch das Meta-Tool `reset_equipped_tools` |
| Anfragespezifische Tools | `requestTools` in `POST /api/chat/runs` | Übermittelt Tool-Schemas für eine einzelne Anfrage, injiziert via `RequestToolProvider` und `RuntimeContext`, gilt nur für diesen Run |
| Externe Ausführungs-Tools | `demo.agent.external-tools.enabled=true` | Beispiel-Tool `external_sync` pausiert beim Aufruf und sendet `external_execution_required`; nächste Anfrage liefert Ergebnisse über `externalExecutions` zur Fortsetzung |
| Eingebaute Middleware | `demo.agent.middleware.final-answer-filter-enabled` | Aktiviert per Konfiguration die offizielle Final-Answer-Filter-Middleware |
| 6 Berechtigungsstufen | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Redis-Sitzungen & verteilter Speicher | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | Gemeinsamer `JedisPooled`; unterstützt Redis-Sitzungszustand und `RedisDistributedStore`; `demo.run.rate-limit-backend=redis` aktiviert knotenübergreifendes Sliding-Window-Rate-Limiting |
| Mandantenisolation | `demo.agent.filesystem.isolation-scope=USER` | Trennt Workspaces pro Benutzer; `remote` benötigt verteilten Speicher, `kubernetes` erfordert `warm-pool-name` |

#### 6.3 Engineering-Funktionen

- **Redis-Rate-Limiting**: `docker-compose.yml` enthält einen Redis-Dienst mit Health-Check; `scripts/dev-up.sh` wartet auf Kafka und Redis; `demo.run.rate-limit-backend=redis` nutzt ein Lua-ZSET-Sliding-Window für gemeinsame Quoten über mehrere Knoten (erfordert synchronisierte Uhren).
- **Multi-Node-Broadcast der Modellkonfiguration**: bei `demo.model.broadcast.enabled=true` werden leichtgewichtige `SAVE/CLEAR/REFRESH`-Events (ohne Schlüssel) über ein eigenes Kafka-Topic verteilt; jeder Knoten konsumiert mit eindeutiger Consumer-Group und lädt die DB neu.
- **Observability**: `demo.observability.otel.enabled=true` aktiviert OTLP-HTTP-Export (`service-name` / `timeout` konfigurierbar); `demo.observability.metrics.prometheus-enabled=true` registriert `PrometheusMeterRegistry` und stellt `/actuator/prometheus` via Actuator bereit.
- **OSS-Anhangsspeicher**: `demo.attachment.storage=oss` nutzt das Alibaba Cloud OSS SDK mit Objektschlüssel `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}`; Zugangsdaten nur aus Umgebungsvariablen oder ignorierten lokalen Dateien.
- **Neue Endpunkte**: `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions`; `POST /api/chat/runs` erweitert um optionale Felder `requestTools` und `externalExecutions`.

## Verzeichnisstruktur

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

Zusätzliche Strukturen für Async Run / SSE / Kafka / Observability (in der Schicht `scaffold`):

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

Ressourcenverzeichnisse:

- `starter/src/main/resources/application.yml`: gesamte externalisierte Konfiguration (inkl. `demo.run.*` / `demo.retention.*` Standardwerte)
- `starter/src/main/resources/application-docker.yml`: Docker-Profil-Beispiel (überschreibt nur Kafka-Adresse und Laufzeitrolle)
- `starter/src/main/resources/db/`: Datenbank-Initialisierungsskripte (`schema-*.sql`)
- `starter/src/main/resources/workspace-template/`: Workspace-Vorlage (`AGENTS.md`, `MEMORY.md`, `knowledge/`, `skills/`, `subagents/`, `tools.json`)
- `starter/src/main/resources/skills/`: Beispiel für Classpath-Skill-Repository
- `starter/src/main/resources/static/`: integrierte Chat-Oberfläche (`chat.html` / `chat.css` / `chat.js`) und Admin-Konsole (`admin.html` / `admin.css` / `admin.js`), ohne Build im JAR paketiert
- `docs/images/`: README-Screenshots (Chat-Oberfläche und Admin-Konsole)
- Repository-Root `docker-compose.yml` (nur Kafka KRaft), `.env.example`, `scripts/dev-up.sh`: lokale Abhängigkeitsorchestrierung und Startskript

## Komponenten- und Code-Zuordnung

| Fähigkeit | Implementierung | Beschreibung |
| - | - | - |
| Agent | `AgentConfiguration#harnessAgent` | Assembliert per `HarnessAgent.builder()`, `destroyMethod = "close"` |
| Nachrichten & Events | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` und `AgentEvent`-Streaming-Ereignisse |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5 Hooks: onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration` (`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | DB `agentscope_model_config` vorrangig, `demo.model.*` Fallback; AES-GCM-verschlüsselter Key; Startladung + Hot-Refresh; Offline-Infomodus ohne Key |
| Permission System | `DemoPermissionPolicy` (Demo-Init), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | Regeln (ALLOW/ASK/DENY) + Modus + eingebaute Tool-Prüfung + HITL-Bestätigung; Standardvorlage gehört zur Demo-Init; Berechtigungskontext je Sitzung persistiert |
| Tool | `WorkspaceTools` (Annotationen), `DeleteNoteTool` (ToolBase) | Im `Toolkit` registriert; Annotations-Tools injizieren `RuntimeContext` automatisch |
| Kontext & AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | Isoliert nach `(userId, sessionId)`, AgentState nach Trimming in `agentscope_sessions` persistiert |
| Harness-Architektur | `AgentConfiguration#harnessAgent` | Ergänzt die ReAct-Schleife um Workspace / Memory / Compaction / Filesystem |
| Kontextkomprimierung | `CompactionConfig` + `ToolResultEvictionConfig` | Fasst ab Nachrichtenschwelle zusammen; lagert übergroße Tool-Ausgaben auf Platte aus mit Vorschau |
| Workspace | `WorkspaceInitializer`-Hook + `DemoWorkspaceInitializer` + `workspace-template/` | Scaffold definiert nur den Zeitpunkt „vor Agent-Erstellung bereit“; Beispieldateien kopiert die Demo-Init |
| Memory | `MemoryConfig` | Tagesprotokoll `memory/YYYY-MM-DD.md` + Langzeitgedächtnis `MEMORY.md` |
| Filesystem | `LocalFilesystemSpec` (Standard) | Overlay-Semantik + `ROOTED`-Pfadbeschränkung + konfigurierbares Shell-Timeout / Ausgabelimit |
| Sandbox | `DockerFilesystemSpec` (`sandbox-enabled=true`) | Container-isolierte Dateioperationen und Shell, `IsolationScope.USER` |
| Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | Workspace-Deklaration + im Code deklarierter `reviewer` + eingebauter `general-purpose` |
| Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | Automatische Workspace-Erkennung + `ClasspathSkillRepository` |
| Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` und `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Spring-Verwaltung

Alle Komponenten werden als Spring Beans verwaltet, sodass Module leicht ersetzt oder erweitert werden können:

- Modell: zentral assembliert durch `ModelConfiguration`:
  - `ModelConfigService` liest beim Start `agentscope_model_config` (aktivierter Datensatz hat Vorrang, leere Felder erben `demo.model.*`, sonst kompletter Fallback auf `demo.model.*`) und übernimmt Validierung, Entschlüsselung sowie Initialisierung;
  - `ModelProvider` wählt über das `ModelStrategy`-Register die Anbieter-Implementierung und cached Modell-Clients: `provider=dashscope` nutzt `DashScopeChatModel`, `provider=openai` nutzt `OpenAIChatModel` (`base-url` Pflicht); Strategien registrieren sich per `@Component` automatisch, und `ModelConfiguration` injiziert nur die Strategieliste – neue Anbieter erfordern keine Änderung an `ModelConfiguration` oder `ModelProvider`;
  - `ReloadableModel` implementiert `Model` als einziges in `HarnessAgent` injiziertes `Model`-Bean; `ModelConfigService#refresh()` tauscht das interne Modell atomar aus und behält bei Fehlern das alte;
  - `SensitiveTextCipher` (allgemeines Hilfsprogramm in `scaffold.common.crypto`) verschlüsselt DB-API-Keys mit AES-256-GCM (`ENC1:`-Präfix); Logs und `toString` geben nur maskierte Auszüge aus;
  - `ModelConfigController` (`scaffold.controller.model`) bietet `/api/model/config` zum Abfragen / Aktualisieren / Löschen / Refreshen und liefert nur maskierte Keys zurück.
- Multi-Node-Betrieb: `Model` wird nur prozessintern je Knoten gecacht, während die DB-Konfiguration gemeinsame Quelle der Wahrheit bleibt; Speichern und `/refresh` aktualisieren nur den empfangenden Knoten – siehe „1.4 Multi-Node-`/refresh` & MQ-Adapter-Hinweise“.
- Tools: `WorkspaceTools` und `DeleteNoteTool` werden als Beans in `harnessAgent` injiziert und im selben `Toolkit` registriert.
- Middleware: `AuditLogMiddleware` und `StopOnAllDeniedMiddleware` sind Beans und nach Bedarf erweiter-/entfernbar.
- Berechtigungen: Die Standardvorlage `PermissionContextState` stammt aus einem optionalen Bean; die Demo-Schicht erstellt sie per `DemoPermissionConfiguration` + `DemoPermissionPolicy` anhand von `demo.agent.permission-mode`; die Scaffold-Schicht enthält keine Demo-Regeln und nutzt ohne Bean eine neutrale Vorlage „leere Regeln + DEFAULT-Modus“.
- Zustand & Berechtigungen: Die `AgentStateStore`-Bean-Kette lautet `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore` und teilt dieselbe `DataSource` (Standard SQLite) mit `JdbcPermissionStateStore`.
- Workspace: `AgentConfiguration` bereitet vor dem Bau von `HarnessAgent` den Workspace über den optionalen Hook `WorkspaceInitializer` vor; `DemoWorkspaceInitializer` kopiert beim Start Beispielvorlagen (ohne Überschreiben), sodass auch offline ein vollständiger Workspace sichtbar ist; ohne Hook legt das Scaffold nur das Verzeichnis an.
- Harness-Schalter: `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## Datenbankpersistenz (Standard SQLite, Multi-DB-fähig)

### Initialisierung & Tabellenstruktur

**DDL-Anweisungen werden nicht im Java-Code zusammengesetzt**, sondern zentral in `starter/src/main/resources/db/schema-*.sql` gepflegt und vor dem ersten Start vom Betreiber ausgeführt (siehe „0.1 Datenbankinitialisierung & Backup“). Die Anwendung prüft nur die Tabellenexistenz und schlägt bei Fehlen sofort fehl.

| Tabelle | Verantwortlich | Inhalt |
| - | - | - |
| `agentscope_sessions` | Offizieller `JdbcAgentStateStore` (`agentscope-extensions-jdbc`) | AgentState- und Zustands-JSON nach `(session_id, state_key, item_index)` mit `version`-Spalte für optimistisches CAS-Locking |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | Primärschlüssel `(user_id, session_id)` für Berechtigungsmodus `mode` und vollständiges `PermissionContextState`-JSON (Regeln + Arbeitsverzeichnis), `updated_at` als Zeitstempel (Epoch-ms) |
| `agentscope_model_config` | `JdbcModelConfigStore` | Einzelne Standard-Modellkonfiguration (fest `id=1`); leere Felder erben `demo.model.*`, `api_key_encrypted` speichert nur `ENC1:`-AES-256-GCM-Geheimtext, `updated_at` in Epoch-ms |
| `agent_run` | `JdbcAgentRunStore` | Status langlaufender Runs (`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), Lease `lease_owner/lease_until`, `attempt`-Fencing, `cancel_requested`, Idempotenzschlüssel & Nutzungszusammenfassung; Unique-Constraints `(user_id, idempotency_key)` und `(session_id, active_key)` sichern Idempotenz und genau einen aktiven Run pro Sitzung |
| `conversation_message` | `JdbcConversationMessageStore` | Eingabe-/Assistentennachrichten, `content_encrypted` enthält nur `ENC1:`-Geheimtext; Index `(session_id, created_at)` für Cursor-Paginierung, Bereinigung und Verlaufs-API |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | Laufzeit-Overrides der Admin-Konsole (System-Prompt, Komprimierungsschalter & Schwellen, deaktivierte Tools/Skills) als String-Key-Values; bei jeder Agent-Erstellung gelesen |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | Im Admin-UI angelegte benutzerdefinierte HTTP-Tools: Beschreibung, Eingabe-JSON-Schema, Methode, URL-Vorlage, statische Header, Timeout, Aktiv-Flag |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | Im Admin-UI angelegte benutzerdefinierte Skills: Beschreibung + Markdown-Text + Aktiv-Flag; überschreibt gleichnamige eingebaute Skills zur Laufzeit |
| `agentscope_attachment` | `JdbcAttachmentStore` | Chat-Anhang-Metadaten: Originaldateiname, MIME, Größe, Speicherstrategie und Ablageschlüssel; Bytes verwaltet die `AttachmentStorage`-Strategie (derzeit lokales Verzeichnis) |

Das Schema von `agentscope_sessions` muss zum Dialekt der eingesetzten Version von `agentscope-extensions-jdbc` passen (im SQL-Header dokumentiert) und bei Upgrades geprüft werden. Die Standard-SQLite-Datei liegt unter `.agentscope/agentscope.db` – Backup und Wiederherstellung siehe „0.1 Datenbankinitialisierung & Backup“.

### Konfiguration

Datenquellenkonfiguration in `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- Legt beim Start automatisch das Elternverzeichnis der SQLite-Datei an (nur Verzeichnis, keine Tabellen).
- Der SQLite-Verbindungspool ist auf eine Einzelverbindung fixiert (`maximumPoolSize=1`), um `SQLITE_BUSY` durch parallele Schreibzugriffe zu vermeiden.

### SQL-Konventionen

- **DDL**: existiert ausschließlich in `resources/db/schema-*.sql`; Java-Code enthält kein `CREATE / ALTER / DROP`.
- **DML**: zentral als vollständige SQL-Konstanten in `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` definiert (ohne String-Verkettung in Methoden), durchgehend mit `?`-Platzhaltern und `PreparedStatement`.
- **Offizieller Speicher**: DML für `agentscope_sessions` übernimmt die Dialekt-Implementierung von `agentscope-extensions-jdbc` (ebenfalls vollständig parametrisiert).
- **Datenbankübergreifendes Schreiben**: Berechtigungs- und Modellkonfigurationstabelle nutzen „innerhalb der Transaktion zuerst `UPDATE`, bei 0 Treffern `INSERT`“ statt herstellerspezifischer Upsert-Syntax.

### AgentState-Persistenz & Trimming

Harness komprimiert den Kontext bereits zur Laufzeit (`triggerMessages=30`, `keepMessages=10`); die Persistenzschicht ergänzt eine zusätzliche Absicherung
gegen unbegrenztes Wachstum des Zustands-JSON bei deaktivierter/fehlgeschlagener Komprimierung oder sprunghaftem Kontextwachstum:

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **Wann gekürzt wird**: greift nur, wenn `context` `context-keep-messages` überschreitet; gilt für `save` und `saveIfVersion`, niemals beim Lesen; Zustände innerhalb des Limits bleiben unverändert, `0` deaktiviert das Trimming.
- **Trimming-Regeln** (`TrimmingAgentStateStore`): wählt nur Nachrichten aus, ohne Inhalte zu verändern – behält die neueste Compaction-Zusammenfassung + die letzten N Nachrichten; bewahrt im Budget möglichst die letzte User-Nachricht; stellt sicher, dass das gekürzte Suffix nicht mit einer TOOL-Nachricht beginnt, um verwaiste Tool-Ergebnisse zu vermeiden. Thinking-Blöcke und Zusammenfassungen bleiben unverändert.
- **Erhaltene Felder**: `permissionContext`, `toolContext`, `tasksContext`, `planModeContext`, `summary`, `replyId`, `curIter`, `shutdownInterrupted` usw. bleiben vollständig erhalten. Da Plan Mode, Aufgabenlisten und Subagents aktiv sind, ersetzt das Trimming nur `context` und leert diese Felder niemals.
- **Versionierung**: `TrimmingAgentStateStore` delegiert `supportsVersioning` / `getVersioned` / `saveIfVersion` vollständig, sodass optimistisches CAS-Locking erhalten bleibt.

### Lese-/Schreibablauf

1. **Neue Sitzung**: findet `getVersioned` keinen `agent_state`, wird zuerst die Berechtigungstabelle geprüft; fehlt auch dort ein Eintrag, liefert das `PermissionContextState`-Bean der Demo-Schicht (`DemoPermissionConfiguration` / `DemoPermissionPolicy` gemäß `demo.agent.permission-mode`) die Standardberechtigungen mit initialem AgentState (`version=0`).
2. **Persistieren von Berechtigungsänderungen**: nach `/perm`-Moduswechsel oder HITL-ALLOW-Regel speichert das Framework `agent_state`, und `PermissionAwareAgentStateStore` synchronisiert `permissionContext` nach erfolgreichem Save (inkl. CAS) in die Berechtigungstabelle; bei `saveIfVersion`-Konflikt erfolgt keine Synchronisierung.
3. **Bestehende Sitzung**: nach Laden von `agent_state` wird der Berechtigungskontext maßgeblich aus der Berechtigungstabelle zurückgespielt, damit Neustarts keine Laufzeitberechtigungen überschreiben; historische Daten mit nur `agent_state` ergänzen die Berechtigungstabelle, leere Berechtigungskontexte erhalten die Standardvorlage.
4. **Sitzung löschen**: `delete(userId, sessionId)` löscht sowohl `agent_state` als auch den Eintrag in der Berechtigungstabelle.
5. **Kein `builder.permissionContext` setzen**: In AgentScope 2.0.5 überschreibt `ReActAgent` beim erstmaligen Laden einer Sitzung DB-Berechtigungen, wenn der Builder Anfangsberechtigungen liefert; das Injizieren nur für neue Sitzungen im Decorator stellt sicher, dass Laufzeitänderungen wie `BYPASS` Neustarts überdauern.

### Wechsel zu anderen Datenbanken

1. `spring.datasource.*` auf URL / Treiber / Benutzer / Passwort der Zieldatenbank umstellen und den passenden JDBC-Treiber in `starter/pom.xml` aufnehmen;
2. Tabellen mit dem zugehörigen Initialisierungsskript anlegen: das Repo enthält `db/schema-mysql.sql`; für PostgreSQL / H2 o. Ä. Spaltentypen entsprechend dem Zieldialekt anpassen (`agentscope_sessions` muss zum offiziellen Erweiterungsdialekt passen).

- AgentState: `AbstractJdbcDialect` erkennt SQLite / MySQL / PostgreSQL / H2 automatisch per SPI und nutzt den passenden Dialekt für `agentscope_sessions`.
- Berechtigungstabelle: `JdbcPermissionStateStore` nutzt portables SQL; Spaltentypen werden je DB in `schema-*.sql` gewählt (MySQL `LONGTEXT`, H2 `CLOB`, SQLite/PostgreSQL `TEXT`).
- Modellkonfigurationstabelle: `JdbcModelConfigStore` nutzt ebenfalls portables SQL; `stream` / `enabled` verwenden in SQLite/MySQL `INTEGER` / `TINYINT` und können für andere Dialekte auf `BOOLEAN` angepasst werden.

### Tests

```bash
mvn -pl starter test
```

Die Testdatenbank führt zunächst `db/schema-sqlite.sql` aus, um das Betreiber-Setup abzubilden (keine automatische Tabellenerstellung durch die App):

- `SqlitePersistenceTest`: automatische Dialekterkennung, AgentState CRUD + CAS-Versionierung, Berechtigungstabelle CRUD, Neustart-Wiederherstellung und Isolation von Standardberechtigungen.
- `TrimmingAgentStateStoreTest`: Trimming bei Überschreitung, unverändertes Speichern im Limit, Beibehaltung von Zusammenfassung und letztem User, TOOL-Suffix-Bereinigung, Abschalten des Trimmings, Versionsdelegation und CAS-Durchreichung.
- `HarnessAgentPersistenceIntegrationTest`: echter `HarnessAgent` wechselt Berechtigungsmodus, ändert AgentState und stellt nach Neuerstellung aus SQLite wieder her.
- `PersistenceConfigurationTest`: Spring-Verdrahtung (SQLite-DataSource, DDL-Initialisierung, Store-Bean-Read/Write & CAS, Trimming via `agentscope.state.*`, Fail-Fast-Hinweis bei fehlenden Tabellen).
- `SensitiveTextCipherTest`: AES-GCM-Verschlüsselung/-Entschlüsselung, zufälliger IV, falscher Schlüssel / Manipulation, fehlender Schlüssel, Ablehnung von Klartext und ungültigen Argumenten.
- `JdbcModelConfigStoreTest`: CRUD für Modellkonfigurationstabelle, Nullable-Felder, Fail-Fast bei fehlenden Tabellen.
- `ModelConfigServiceTest`: DB-Vorrang & Feldererbung, Fallback auf `demo.model.*`, Offline-Modus, Hot-Refresh-Erfolg und Beibehaltung des alten Modells bei Fehler, Verschlüsseln/Behalten/Löschen des Keys, Ablehnung ungültiger Konfiguration.
- `ModelConfigurationTest`: Spring-Start mit DB-Konfiguration, Offline-Start, Fail-Fast bei fehlenden Tabellen.
- `ModelProviderTest`: Strategieauswahl, Registrierung eigener Strategien, anbieterspezifische Prüfung, knoteninternes Caching bei gleicher Konfiguration und Trennung verschiedener Provider-Instanzen.
- `ModelConfigControllerTest`: HTTP-Abfrage / Update / Refresh / Delete, maskierte Antworten, `400` bei ungültigen Parametern, Offline-Statusantwort.
- Erweiterungstests: `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- Async-Run-/SSE-Tests (alle standardmäßig mit In-Memory-Queue und In-Memory-Event-Log ohne externes Kafka oder Netzwerk):
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest`: Run-Zustandsmaschine, CAS/Lease/Idempotenz-Constraints, Nachrichtenverschlüsselung und Cursor-Paginierung;
  - `ChatRunServiceTest`: Erstellung/Idempotenz-Replay/Konflikt/Einzel-Sitzung-Aktiv `409`/Aktiv-Limit `429`/Rate-Limit `429`, Enqueue-Fehler-Konvergenz, idempotenter Abbruch, Verlaufspaginierung und Eigentümerprüfung;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest`: Event-Mapping, Terminalreihenfolge, Timeout, Abbruch, Speichern von Teilausgaben, Lease-Verlängerung/Fencing, Reaper-Rückgewinnung abgelaufener Leases und Neuversand hängen gebliebener Befehle;
  - `RunEventPublisherTest`: Delta-Bündelungsfenster/-Zeichenschwelle, Ereignisreihenfolge, Terminalabschluss, Schreibfehler-Retry und Überspringen;
  - `RunSseServiceTest`: Replay ab Offset + Tail, Vorrang von `Last-Event-ID`, Cursor `400`/`410`, Heartbeat ohne id, Trennung ohne Run-Abbruch, synthetisches Terminal-Event & DB-Fallback, Stream-Ausnahme als `run_failed`;
  - `ChatRunControllerTest`: WebTestClient-Abdeckung für Erstellen `202`/`200`, Abfrage, Abbruch `202`/`200`, Verlaufspaginierung, Auth `401`/Eigentümer `404`, SSE-Header und Pre-Stream-JSON-Fehler;
  - `WorkerLifecycleTest`: idempotentes Start/Stop, Grace-Period-Warten, Timeout-Freigabe zurück nach `QUEUED` ohne Terminalzustand, Reaper-/Queue-Lebenszyklus;
  - `SessionRetentionServiceTest`, `RunPropertiesTest`: Batch-Bereinigung unter Erhalt aktiver Runs, Standardwerte/kebab-case-Bindung/Validierung ungültiger Werte.

Der Integrationstest gegen ein echtes Kafka-Cluster (`RunSseKafkaIT`) wird standardmäßig übersprungen und lässt sich nach Start des lokalen Compose-Kafka explizit aktivieren:

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## Hinweise

- Wenn in `agentscope_model_config` kein aktiver Datensatz vorhanden ist und `demo.model.api-key` leer bleibt (Standardplatzhalter liest `DASHSCOPE_API_KEY`),
  markiert `ModelConfigService` das Modell als inaktiv, während `ReloadableModel` weiterhin als `Model`-Bean in `HarnessAgent` injiziert wird; die Anwendung startet trotzdem, initialisiert den Workspace und gibt eine Offline-Komponentenkarte zur Code-Erkundung aus.
  Ein tatsächlicher Modellaufruf wirft dann eine Ausnahme mit Einrichtungshinweisen; nach Vervollständigung der Konfiguration und Aufruf von `ModelConfigService#refresh()` wird atomar auf das aktive Modell umgeschaltet.
- Workspace, Zustand und Speicher werden standardmäßig unter `.agentscope/` im Startverzeichnis erzeugt (bereits in `.gitignore` eingetragen).
- Die Demo-Workspace-Vorlage (`resources/workspace-template/`) und `DemoWorkspaceInitializer` sind Demo-Inhalte; bereiten Sie in Produktion Workspace-Dateien vorab vor oder entfernen Sie das Paket `org.example.demo`.
- Die API-Nutzung richtet sich strikt nach AgentScope Java 2.0.5 (offizielle Dokumentation: <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
