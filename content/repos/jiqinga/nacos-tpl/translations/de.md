# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


Eine CLI für Nacos-Konfigurationstemplates und den Import. Derzeit unterstützt:
- Konfigurationserkennung/-zusammenführung (Benutzer/Projekt/explizit) sowie teilweise Überschreibung durch Umgebungsvariablen
- `render`-Rendering (Tera + kompatibel mit `${VAR}`-Syntax)
- Direktausgabe einzelner Dateien mit `--stdout` + `--print` oder Verzeichnisausgabe mit `-o`
- `init` (Verzeichnis-/ZIP-Eingabe) zum regelbasierten Ersetzen und Erzeugen von `variables.example.yaml`
- Grundlegende Abläufe für `apply` (OpenAPI-Veröffentlichung) und `package` (ZIP-Paketierung)
- `diff-remote` (Remote-Vergleich `same`/`changed`/`added` + optionaler Unified Diff)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Installation und Download (GitHub Release) 📦

Sie können vorkompilierte Binärdateien für alle Plattformen direkt von der [Release](https://github.com/jiqinga/nacos-tpl/releases)-Seite herunterladen:


Beispiel für die Schnellinstallation:
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### Aus dem Quellcode bauen (optional) 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Diff-Stil und Farbhervorhebung 🌈
- Unified Diff (Standard, Gelöscht=Rot, Hinzugefügt=Grün, Unverändert=Grau):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Side-by-Side-Vergleich (Links=Remote, Rechts=Lokal, beide farbig):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Kontext steuern: `--context 5` (Standard 3)
- Nur Liste ausgeben (ohne Unterschiede anzuzeigen): `--no-show-changed`

Hinweis: `-s` unterstützt Adressen ohne Protokoll (z. B. `127.0.0.1:8848`) und ergänzt automatisch `http://...`; das Tool meldet sich automatisch an, um ein `accessToken` abzurufen und an nachfolgende Anfragen anzuhängen. 🔐

## Validate-Regeldatei (`-r`/`--rules`) 🧭
`--rules` dient dazu, Schlüssel zu deklarieren, die explizit in den Variablen bereitgestellt werden müssen, und hilft dabei, Pflichtfelder vor dem Rendering abzufangen (ergänzend zu `--strict`).

Beispiel `rules.yaml`:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

Wie Variablennamen erzeugt werden (Flattening-Regel):
- Der hierarchische YAML-Pfad wird mit Unterstrichen verbunden und in Großbuchstaben umgewandelt: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Arrays werden als JSON-String gespeichert; der Schlüsselname wird weiterhin nach derselben Regel erzeugt.
- Gleichnamige Umgebungsvariablen (in Großbuchstaben) überschreiben gleichnamige Schlüssel in der Variablendatei. ✅

Häufige Befehle:
- Basisvalidierung + Regeln: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Strikte Validierung + JSON-Bericht: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## Häufige Fragen (FAQ) ❓
- Warum gibt `diff-remote` 403 zurück?
  - Meistens fehlt das `accessToken`. Dieses Tool meldet sich zuerst an, um ein Token zu erhalten, und fügt es automatisch den Anfragen hinzu. Bitte prüfen Sie, ob `-u/-p` korrekt sind, oder geben Sie `token` in der Konfiguration an.
- Warum wird nur „same/changed/added“ angezeigt, aber nicht der geänderte Inhalt?
  - Die Anzeige der Änderungsunterschiede ist standardmäßig aktiviert (`--show-changed`). Zum Deaktivieren verwenden Sie `--no-show-changed`. Mit `--diff-style side-by-side` können Sie auch auf den Side-by-Side-Vergleich umschalten.
- Fehlerhafte Farbdarstellung?
  - In manchen Terminals muss ANSI-Unterstützung aktiviert sein; bei Umleitung von Logs werden Farben vom Terminal entfernt. `--no-color` könnte in einer zukünftigen Version bereitgestellt werden.
- „Parameterfehler“ bei `--help`?
  - Wurde behoben; `Cli::parse()` wird nun integriert über clap verarbeitet, sodass `--help/--version` sauber mit Exit-Code 0 beendet werden. ✅

Design- und Planungsdokumente finden Sie im Verzeichnis `plan/`. 📂

## Minimales ausführbares Beispiel (Lokaler Schnellstart) 🚀

Die folgenden Beispiele verwenden die Beispieltemplates und Variablendateien aus dem Repository; Ausgaben und Logs sind auf Chinesisch:

1) In Verzeichnis rendern (und `manifest.yaml` erzeugen)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Einzelne Datei auf Standardausgabe rendern (Auswahl über relativen Pfad)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Strikte Validierung (schlägt fehl, wenn noch Platzhalter vorhanden sind)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Als importierbare ZIP-Datei paketieren (einschließlich `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Remote-Vergleich (erfordert einen erreichbaren lokalen/entfernten Nacos-Server)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Auf Remote veröffentlichen (erfordert gültigen Nacos-Server und Namespace)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Hinweise:
- Fehlertoleranz bei mehreren Servern: `--server` unterstützt mehrere kommagetrennte Adressen mit automatischem Round-Robin-Fallback. 🧩
- Exit-Codes: Parameter=1, Rendering/Validierung=2, IO/Parsing=3, Netzwerk/Authentifizierung=4. 🧭
- Vollständig auf Chinesisch: Logs, Fehler und Nicht-JSON-Ausgaben sind auf Chinesisch formuliert. 🈶️
- Qualitätsoptionen: `--normalize-lf` vereinheitlicht Zeilenumbrüche, `--max-bytes` begrenzt die Größe einzelner Einträge (in Bytes). 📏
- Erweiterte Berichte: `--include-md5` fügt `localMd5` und `sizeBytes` in die Einträge des JSON-Berichts ein. 🧮


## Umgebungsvariablen (Überschreibungspriorität) 🔧
- Prioritätskette: Befehlszeile > Umgebungsvariablen (dieser Abschnitt) > Projektkonfiguration > Benutzerkonfiguration > integrierte Standardwerte
- Häufig verwendete Variablen:
  - `NACOS_TPL_PROFILE`: Name des aktiven Profils (überschreibt `active_profile` in der Konfiguration).
  - `NACOS_TPL_SERVER`: Einzelne Serveradresse, z. B. `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: Kommagetrennte Liste mehrerer Serveradressen für Fehlertoleranz, z. B. `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: Namespace-(Tenant-)ID.
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: Benutzername/Passwort für die Anmeldung (zum Abrufen von `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: Optionale Zugangsdaten (abhängig von den Serverfunktionen).
  - `NACOS_TPL_TIMEOUT_MS`: Anfrage-Timeout in Millisekunden.
  - `NACOS_TPL_TLS_INSECURE`: `true|false`, ob die TLS-Überprüfung übersprungen werden soll.
  - `NACOS_TPL_TLS_CA_CERT`: Pfad zu einem benutzerdefinierten CA-Zertifikat.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: Standardpfad zur Variablendatei für `render`.
  - `NACOS_TPL_RENDER_STDOUT`: Standardmäßige Ausgabe einzelner Dateien auf stdout (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: Dateiname der von `init` erzeugten Beispielvariablen.

## Lokale Upload-/Vergleichs-Filterregeln (`.metadata.yml`) 🧩
- Speicherort: Wurzelverzeichnis der gerenderten Ausgabe (z. B. `build/dev/.metadata.yml`).
- Geltungsbereich: `apply` und `diff-remote` teilen sich dasselbe „Upload-Filter“-Modul und wenden auf denselben Dateisatz dieselbe Auswahllogik an.
- Grundstruktur (Beispiel):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Verhalten:
  - Wenn `.metadata.yml` erkannt wird und eine `metadata`-Liste enthält, werden nur die darin aufgeführten `(group, dataId)`-Einträge verarbeitet (Whitelist). ✅
  - Steuerdateien werden immer übersprungen: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - `diff-remote` hält sich nicht nur an diese Whitelist, sondern kann zusätzlich `--include/--exclude` als sekundären Filter (Glob relativ zum Verzeichnis) anwenden. 🎯
