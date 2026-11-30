<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

Ein LLM-basierter automatisierter Code-Review-Assistent. Er überwacht PR/MR-Änderungen über GitHub/GitLab-Webhooks, ruft eine KI zur Codeanalyse auf, kommentiert Review-Ergebnisse automatisch im PR/MR und unterstützt mehrere Benachrichtigungskanäle.

[Klicken Sie hier, um das Demo-Video auf Bilibili anzusehen](https://www.bilibili.com/video/BV1TF7ozaEPv)
> Aufgrund von GitHub-Einschränkungen kann kein Videoplayer direkt eingebettet werden.

## Hauptfunktionen

- **Multi-Plattform-Unterstützung**: Integriert GitHub- und GitLab-Webhooks zur Überwachung von Pull Request- / Merge Request-Ereignissen.
- **Intelligente Review-Modi**:
    - **Detailliertes Review (`/github_webhook`, `/gitlab_webhook`)**: Die KI analysiert jede geänderte Datei, um konkrete Probleme zu identifizieren. Review-Kommentare werden strukturiert (z. B. mit Bezug auf bestimmte Codezeilen, Problemkategorie, Schweregrad, Analyse und Vorschläge) einzeln im PR/MR gepostet. Das KI-Modell gibt Analyseergebnisse im JSON-Format aus, die das System anschließend in mehrere unabhängige Kommentare umwandelt.
    - **Allgemeines Review (`/github_webhook_general`, `/gitlab_webhook_general`)**: Die KI analysiert jede geänderte Datei ganzheitlich und erstellt für jede Datei einen zusammenfassenden Kommentar im Markdown-Format.
- **Automatisierter Ablauf**:
    - Veröffentlicht KI-Review-Kommentare automatisch im PR/MR (mehrere im Detailmodus, einer pro Datei im allgemeinen Modus).
    - Veröffentlicht nach Abschluss der Prüfung aller Dateien automatisch einen zusammenfassenden Kommentar im PR/MR.
    - Selbst wenn die KI keine meldenswerten Probleme findet, werden entsprechende freundliche Hinweise und ein zusammenfassender Kommentar veröffentlicht.
    - Asynchrone Verarbeitung von Review-Aufgaben für eine schnelle Webhook-Antwort.
    - Verhindert doppelte Reviews desselben Commits über Redis.
- **Flexible Konfiguration**:
    - Grundkonfiguration über Umgebungsvariablen.
    - Bietet ein Web-Admin-Panel (`/admin`) und eine API (`/config/*`) zur Verwaltung von:
        - Webhook Secret und Access Token für GitHub/GitLab-Repositories/-Projekte.
        - LLM-Parametern (API Key, Base URL, Model).
        - Benachrichtigungs-Webhook-URLs (WeCom, benutzerdefinierter Webhook).
        - Anzeige des Verlaufs von KI-Reviews.
    - Verwendet Redis zur persistenten Speicherung von Konfigurationen und Review-Ergebnissen.
- **Benachrichtigungen und Protokollierung**:
    - Sendet Review-Zusammenfassungen (inkl. PR/MR-Link, Branch-Informationen, Zusammenfassung der Review-Ergebnisse) an WeCom und benutzerdefinierte Webhooks.
    - Speichert Review-Ergebnisse in Redis (Standardablauf nach 7 Tagen), unterstützt die Einsicht über das Admin-Panel und bereinigt automatisch Datensätze geschlossener/gemergter PR/MRs.
- **Bereitstellung**: Unterstützt Docker-Deployment oder die direkte Ausführung der Python-Anwendung.

## 🚀 Schnellstart

### 🐳 Schnelle Bereitstellung
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 Erforderliche Umgebungsvariablen:
> - `ADMIN_API_KEY` - Passwort für das Admin-Backend. Standardwert: `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - KI-Dienst-API-Schlüssel  
> - `REDIS_HOST` - Redis-Adresse

## Konfiguration

### 1. Umgebungsvariablen (wichtige Auswahl)
-   `ADMIN_API_KEY`: **Erforderlich**. Schlüssel zum Schutz der Admin-Schnittstelle; der Standardwert lautet `change_this_unified_secret_key` und sollte unbedingt geändert werden.
-   `OPENAI_API_KEY`: **Erforderlich**. OpenAI-API-Schlüssel.
-   `OPENAI_MODEL`: (Standard: `gpt-4o`) Das verwendete OpenAI-Modell.
-   `OPENAI_API_BASE_URL`: (Optional) Basis-URL der OpenAI-API im Format `http(s)://xxxx/v1`. Standardwert: https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`: (Optional) Webhook-URL des WeCom-Bots.
-   `REDIS_HOST`: **Erforderlich**. Adresse des Redis-Servers. Wenn nicht konfiguriert oder nicht erreichbar, startet der Dienst nicht.
-   `REDIS_PORT`: (Standard: `6379`) Port des Redis-Servers.
-   `REDIS_PASSWORD`: (Optional) Redis-Passwort.
-   `REDIS_DB`: (Standard: `0`) Nummer der Redis-Datenbank.
-   `REDIS_SSL_ENABLED`: (Standard: `true`) Ob SSL für die Redis-Verbindung aktiviert wird. Auf `false` setzen, um SSL zu deaktivieren.
-   (Weitere Variablen wie `SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL` usw. finden Sie in den Startprotokollen oder im Quellcode.)

### 2. Admin-Panel und API
- **Admin-Panel (`/admin`)**: Bietet eine Weboberfläche für:
    - Konfiguration von Webhook Secret und Access Token für GitHub-Repositories und GitLab-Projekte.
    - Verwaltung globaler LLM-Parameter (OpenAI API Key, Base URL, Model).
    - Einrichtung globaler Benachrichtigungs-Webhook-URLs (WeCom-Bot, benutzerdefinierter Webhook).
    - Anzeige und Verwaltung historischer KI-Review-Datensätze.
    - Alle Admin-Aktionen müssen mit dem über die Umgebungsvariable `ADMIN_API_KEY` festgelegten Schlüssel authentifiziert werden.
- **Konfigurations-API**: Bietet eine RESTful-API (`/config/*`) zur programmatischen Verwaltung der oben genannten Konfigurationen; erfordert ebenfalls den Header `X-Admin-API-Key` zur Authentifizierung.

**Konfigurationspersistenz**:
- **Redis (Erforderlich)**: Speichert Repository-/Projektkonfigurationen, verarbeitete Commit-SHAs und KI-Review-Ergebnisse (Standardablauf nach 7 Tagen; nach dem Schließen/Mergen eines PR/MR werden die zugehörigen Datensätze ebenfalls bereinigt). Der Dienst ist stark von Redis abhängig.
- **Umgebungsvariablen**: Werden hauptsächlich zum Laden globaler Konfigurationen (wie LLM Key/URL, Redis-Verbindungsdaten, Admin API Key) verwendet. Änderungen an diesen globalen Konfigurationen über das Admin-Panel werden zur Laufzeit sofort wirksam, werden aber beim Neustart des Dienstes erneut aus den Umgebungsvariablen geladen. Daher wird empfohlen, dauerhafte globale Konfigurationen über Umgebungsvariablen zu verwalten.

## Verwendung

1.  **Dienst starten**: Verwenden Sie Docker oder führen Sie die Python-Anwendung direkt aus und stellen Sie sicher, dass die erforderlichen Umgebungsvariablen (`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST` usw.) konfiguriert sind.
2.  **Repository/Projekt konfigurieren**: Fügen Sie über das Admin-Panel (`/admin`) oder die API die Konfiguration des Ziel-GitHub-Repositories oder GitLab-Projekts hinzu, einschließlich Webhook Secret und einem Access Token mit Lese- und Schreibrechten für PR/MR-Kommentare.
3.  **Webhook einrichten**: Fügen Sie in den Repository-/Projekteinstellungen von GitHub/GitLab einen Webhook hinzu:
    - **Payload URL**: Verweist auf Ihre Dienstadresse und den entsprechenden Webhook-Endpunkt (siehe unten).
    - **Content type**: `application/json`.
    - **Secret**: Geben Sie das im vorherigen Schritt im Admin-Panel konfigurierte Webhook Secret ein.
    - **Events**: Wählen Sie bei GitHub „Pull requests“ und bei GitLab „Merge request events“.
4.  **Review auslösen**: Erstellen oder aktualisieren Sie einen PR/MR; der Dienst führt automatisch ein Code-Review durch.

### Auswahl des Review-Modus
- **Detailliertes Review** (Endpunkte: `/github_webhook`, `/gitlab_webhook`):
    - Die KI versucht, die Änderungen jeder Datei detailliert zu analysieren, mit dem Ziel, strukturierte Review-Kommentare für konkrete Codezeilen (sofern von der KI lokalisierbar) zu generieren.
    - Jedes Problem wird als einzelner Kommentar an der entsprechenden Codezeile des PR/MR (falls möglich) oder als Teil eines Gesamtkommentars veröffentlicht.
    - In diesem Modus wird das KI-Modell angewiesen, Analyseergebnisse im JSON-Format auszugeben, die das System anschließend parst und in Kommentare im PR/MR umwandelt.
    - Geeignet für Modelle mit starker Befolgung von Anweisungen und stabiler JSON-Ausgabe (wie die GPT-4-Serie). Wenn Kommentare unbefriedigend sind oder fehlen, prüfen Sie in den Anwendungsprotokollen, ob die Rohausgabe des LLM dem erwarteten JSON-Format entspricht.
- **Allgemeines Review** (Endpunkte: `/github_webhook_general`, `/gitlab_webhook_general`):
    - Die KI analysiert den gesamten Inhalt jeder geänderten Datei und erstellt für diese Datei einen einzelnen Review-Kommentar im Markdown-Format.
    - Dieser Modus eignet sich für eine makroskopische Bewertung von Dateiänderungen oder wenn die Modellausgabe im detaillierten Review-Modus instabil ist.

### Entwicklungsmodus
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## Hinweise
- **Sicherheit**: Verwenden Sie unbedingt einen starken `ADMIN_API_KEY` und bewahren Sie alle Tokens und Secrets sicher auf.
- **Kosten**: Achten Sie auf die API-Aufrufkosten des verwendeten LLM-Dienstes.
- **Protokolle**: Der Dienst gibt detaillierte Laufzeitprotokolle auf der Konsole aus, um die Fehlersuche zu erleichtern.
- **Redis-Abhängigkeit**: Der Dienst ist für die Speicherung von Konfigurationen und Ergebnissen stark auf Redis angewiesen.

## Mitwirken
90 % dieses Codes wurden gemeinsam mit [Aider](https://github.com/Aider-AI/aider) + Gemini erstellt.
Pull Requests oder Issues sind herzlich willkommen.
