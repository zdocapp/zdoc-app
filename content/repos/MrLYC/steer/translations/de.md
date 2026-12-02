# Steer – Helm-Test-Guardrails

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer ist ein Tool für automatisiertes Lebenszyklus-Management in Helm-testbasierten Workflows. Es setzt auf eine Reihe von Kyverno-`ClusterPolicies`, um temporären Testumgebungen robuste „Guardrails“ bereitzustellen, übermäßigen Ressourcenverbrauch zu verhindern und die Testhistorie automatisch zu protokollieren.

Das Projekt ist keine frühere Operator-Implementierung mehr, sondern ein leichtgewichtiges Helm-Chart, das vollständig auf Kyverno-Richtlinien basiert.

## Kernfunktionen

- **Automatische Namespace-Bereinigung**: Legt für Namespaces, die bestimmten Labels entsprechen, eine konfigurierbare „Time-to-Live“ (TTL) fest und löscht sie nach Ablauf automatisch, um Ressourcenlecks zu vermeiden.
- **Bereinigung direkt nach Testabschluss**: Wenn die von `helm test` erstellten Hook-Ressourcen (z. B. Pods oder Jobs) gelöscht werden, wird automatisch die Bereinigung des zugehörigen Namespace ausgelöst, um Ressourcen sofort freizugeben.
- **Testhistorie**: Erfasst und protokolliert vor der Bereinigung des Namespace automatisch den Status wichtiger Ressourcen (wie Pods, Deployments, Jobs usw.) und speichert ihn als ConfigMap in einem festgelegten Verlaufs-Namespace.
- **Automatische Archivierung der Historie**: Versieht die erzeugten Verlaufs-ConfigMaps ebenfalls mit einer TTL, sodass historische Daten automatisch bereinigt werden.
- **Hochgradig konfigurierbar**: Alle Funktionen lassen sich über die `values.yaml` des Helm-Charts aktivieren, deaktivieren und anpassen – einschließlich Namespace-Selektoren, TTL-Dauer, Umfang der Historie usw.
- **Native Kyverno-Integration**: Als Helm-Chart kann es Kyverno optional als Sub-Chart mitbereitstellen oder eine bereits im Cluster vorhandene Kyverno-Instanz nutzen.
- **Optionale automatische Übernahme (standardmäßig deaktiviert)**: Kann Namespaces anhand von Namensregeln (Glob: `*`/`?`) und/oder einer Allowlist für Ersteller-Benutzernamen (`request.userInfo.username`) automatisch erkennen und verwalten (es genügt, wenn eine der Regeln zutrifft).

## Funktionsweise

Der Kern von Steer besteht aus einer Reihe zusammenwirkender Kyverno-`ClusterPolicy`-Ressourcen, die gemeinsam einen vollständigen Automatisierungsablauf umsetzen:

1.  **Ziel-Namespaces erkennen**: Standardmäßig werden Namespaces unter Steer-Verwaltung gestellt, indem ihnen ein bestimmtes Label hinzugefügt wird (standardmäßig `steer.io/managed: "true"`).
    
    Optional können Sie `autoManageNamespaces` aktivieren, damit Steer beim Erstellen eines Namespace (`Namespace CREATE`) anhand von Namensregeln und/oder einer Ersteller-Allowlist automatisch das Label setzt (bei Zutreffen einer Regel wird der Namespace übernommen).

2.  **Anfängliche TTL setzen**: Eine `Mutate`-Policy erfasst neu erstellte verwaltete Namespaces und fügt ihnen automatisch das Label `cleanup.kyverno.io/ttl` mit dem vom Benutzer konfigurierten Wert hinzu (Standard: `2h`). Dies legt die maximale „Lebensdauer“ des Namespace fest.

3.  **Test-Hooks überwachen**: Eine weitere `Mutate`-Policy überwacht fortlaufend Pods/Jobs mit der Annotation `helm.sh/hook: test` in verwalteten Namespaces. Wenn diese Hook-Ressourcen gelöscht werden und keine weiteren Test-Hook-Ressourcen mehr im Namespace vorhanden sind (was üblicherweise bedeutet, dass `helm test` vollständig abgeschlossen ist), aktualisiert diese Policy das Label `cleanup.kyverno.io/ttl` des betreffenden Namespace auf einen kürzeren Wert (Standard: `10m`, konfigurierbar) und löst so die Bereinigung „vorzeitig“ aus.

4.  **Historie erfassen und protokollieren**: Eine `Generate`-Policy wird ausgelöst, sobald das Label `cleanup.kyverno.io/ttl` eines Namespace gesetzt oder aktualisiert wird. Sie nutzt Kyvernos `apiCall`-Kontextvariablen, um alle vorkonfigurierten Workload-Ressourcentypen im Namespace in Echtzeit abzufragen und deren Status (Name, Status usw.) in einem JSON-String zusammenzufassen.

5.  **Verlaufsobjekt erzeugen**: Anschließend erstellt diese `Generate`-Policy im angegebenen Verlaufs-Namespace (standardmäßig der Release-Namespace von Steer) eine ConfigMap mit demselben Namen wie der zu bereinigende Namespace. Der JSON-String mit dem Ressourcenstatus wird im Feld `data` dieser ConfigMap gespeichert. Gleichzeitig erhält die neu erstellte ConfigMap selbst ein `cleanup.kyverno.io/ttl`-Label (Standard: `24h`), damit sie später automatisch gelöscht wird.

6.  **Automatische Bereinigung**: Schließlich löscht der in Kyverno integrierte `cleanup-controller` nach Ablauf der jeweiligen Frist anhand des `cleanup.kyverno.io/ttl`-Labels sowohl den Namespace als auch die Verlaufs-ConfigMap sicher.

Dieses Design nutzt Kyvernos deklarative Policies und Automatisierungsfunktionen geschickt aus und bildet ein vollständig clusterinternes, autarkes Guardrail-System ohne externen Controller oder Operator.

## Schnellstart

### Voraussetzungen

- Ein laufender Kubernetes-Cluster.
- `kubectl` und `helm` sind installiert und konfiguriert.
- Kyverno ist im Cluster installiert und der Cleanup-Controller ist aktiviert (zum Löschen von Namespaces/Verlaufs-ConfigMaps anhand von `cleanup.kyverno.io/ttl`).
  Falls in Ihrem Cluster noch kein Kyverno installiert ist, können Sie bei der Bereitstellung von Steer die Kyverno-Abhängigkeit über `values.yaml` aktivieren (siehe Beispiel unten).

### Installation

1.  **Helm-Repository hinzufügen (falls veröffentlicht)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Steer-Chart installieren**

    Klonen Sie dieses Repository lokal und installieren Sie es mit Helm.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Kyverno mitinstallieren und aktivieren (falls nicht im Cluster vorhanden)**

    Wenn Kyverno noch nicht in Ihrem Cluster installiert ist, können Sie die Datei `examples/values-with-kyverno.yaml` verwenden, um Steer und Kyverno gemeinsam bereitzustellen.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### Anwendungsbeispiel

1.  **Einen Test-Namespace erstellen und mit dem Steer-Verwaltungslabel versehen.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **In diesem Namespace ein Chart mit `helm test`-Hooks ausführen.**

    Helm erstellt in diesem Namespace einen oder mehrere Pods mit der Annotation `helm.sh/hook: test`.

3.  **Ergebnis beobachten**

    - **Namespace-TTL**: Prüfen Sie den Namespace `my-helm-test` – Sie werden feststellen, dass ihm automatisch das Label `cleanup.kyverno.io/ttl: 2h` hinzugefügt wurde.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **Testabschluss**: Sobald `helm test` vollständig beendet ist und die Test-Hook-Ressourcen gelöscht wurden, prüfen Sie den Namespace erneut: Das Label `cleanup.kyverno.io/ttl` wird auf einen kürzeren Wert aktualisiert (Standard: `10m`, konfigurierbar).

    - **Historie**: Nach dem Löschen des Namespace finden Sie im Namespace von Steer (oder in dem in `values.yaml` angegebenen Verlaufs-Namespace) eine ConfigMap namens `my-helm-test`.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      Das Feld `data` dieser ConfigMap enthält den Ressourcen-Snapshot des Namespace `my-helm-test` unmittelbar vor dessen Löschung.

## Konfiguration

Alle Konfigurationsoptionen befinden sich mit ausführlichen Kommentaren in der Datei `charts/steer/values.yaml`. Zu den wichtigsten Einstellungen gehören:

| Parameter | Beschreibung | Standardwert |
|---|---|---|
| `namespaceSelector.key` | Label-Schlüssel zur Identifizierung verwalteter Namespaces. | `steer.io/managed` |
| `namespaceSelector.value` | Label-Wert zur Identifizierung verwalteter Namespaces. | `true` |
| `namespaceTTL` | Standard-Lebensdauer (TTL) verwalteter Namespaces. | `2h` |
| `cleanupOnTestComplete.enabled` | Ob der Namespace nach dem Löschen der Helm-Test-Hook-Ressourcen sofort bereinigt werden soll. | `true` |
| `cleanupOnTestComplete.ttl` | Verkürzte TTL zur Beschleunigung der Bereinigung nach dem Löschen der Test-Hook-Ressourcen. | `10m` |
| `history.enabled` | Ob die Testhistorie aktiviert werden soll. | `true` |
| `history.namespace` | Namespace, in dem Verlaufs-ConfigMaps gespeichert werden. | `{{ .Release.Namespace }}` |
| `history.ttl` | Lebensdauer (TTL) der Verlaufs-ConfigMaps. | `24h` |
| `history.resources` | Ein Array von Objekten, das festlegt, welche Ressourcentypen und API-Pfade protokolliert werden. | Vordefinierte Kubernetes-Workloads |
| `kyverno.enabled` | Ob Kyverno als Sub-Chart mitbereitgestellt werden soll. | `false` |
| `autoManageNamespaces.byName.enabled` | Ob Namespaces anhand von Namensregeln automatisch verwaltet werden sollen (Glob: `*`/`?`). | `false` |
| `autoManageNamespaces.byName.patterns` | Liste von Namespace-Namensmustern (z. B. `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | Ob Namespaces anhand einer Allowlist für Ersteller-Benutzernamen automatisch verwaltet werden sollen. | `false` |
| `autoManageNamespaces.byCreator.usernames` | Allowlist für Ersteller-Benutzernamen (exakter Abgleich mit `request.userInfo.username`). | `[]` |
| `autoManageNamespaces.exclude` | Liste von Namespace-Namen, die niemals automatisch verwaltet werden (exakter Abgleich). | Integrierte gängige System-Namespaces |

## Mitwirken

Beiträge über Pull Requests oder Issues sind herzlich willkommen. Für lokale Entwicklung und Tests können Sie `helm template` oder `helm install --dry-run` verwenden, um die gerenderte Ausgabe der Templates zu prüfen.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
