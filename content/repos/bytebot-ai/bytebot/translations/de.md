<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot: Open-Source AI Desktop Agent

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**Eine KI mit eigenem Computer, die Aufgaben für Sie erledigt**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 Website](https://bytebot.ai) • [📚 Dokumentation](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## Was ist ein Desktop-Agent?

Ein Desktop-Agent ist eine KI, die über einen eigenen Computer verfügt. Im Gegensatz zu reinen Browser-Agenten oder herkömmlichen RPA-Tools bietet Bytebot einen vollständigen virtuellen Desktop, auf dem es:

- Jede Anwendung nutzen kann (Browser, E-Mail-Clients, Office-Tools, IDEs)
- Dateien mit seinem eigenen Dateisystem herunterladen und organisieren kann
- Sich über Passwort-Manager auf Websites und in Anwendungen anmelden kann
- Dokumente, PDFs und Tabellenkalkulationen lesen und verarbeiten kann
- Komplexe mehrstufige Workflows programmübergreifend abschließen kann

Stellen Sie es sich als virtuellen Mitarbeitenden mit eigenem Computer vor, der den Bildschirm sieht, die Maus bewegt, auf der Tastatur tippt und Aufgaben genau wie ein Mensch erledigt.

## Warum der KI einen eigenen Computer geben?

Wenn KI Zugriff auf eine vollständige Desktop-Umgebung hat, erschließt dies Möglichkeiten, die mit reinen Browser-Agenten oder API-Integrationen nicht erreichbar sind:

### Vollständige Aufgabenautonomie

Geben Sie Bytebot eine Aufgabe wie „Lade alle Rechnungen aus unseren Lieferantenportalen herunter und ordne sie in einem Ordner“, und es wird:

- Den Browser öffnen
- Zu jedem Portal navigieren
- Die Authentifizierung übernehmen (einschließlich 2FA über Passwort-Manager)
- Die Dateien in sein lokales Dateisystem herunterladen
- Sie in einem Ordner organisieren

### Dokumente verarbeiten

Laden Sie Dateien direkt auf den Desktop von Bytebot hoch, und es kann:

- Ganze PDFs in seinen Kontext einlesen
- Daten aus komplexen Dokumenten extrahieren
- Informationen über mehrere Dateien hinweg abgleichen
- Basierend auf Analysen neue Dokumente erstellen
- Formate verarbeiten, auf die APIs nicht zugreifen können

### Echte Anwendungen nutzen

Bytebot ist nicht auf Weboberflächen beschränkt. Es kann:

- Desktop-Anwendungen wie Texteditoren, VS Code oder E-Mail-Clients verwenden
- Skripte und Kommandozeilen-Tools ausführen
- Bei Bedarf neue Software installieren
- Anwendungen für spezifische Workflows konfigurieren

## Schnellstart

### Bereitstellung in 2 Minuten

**Option 1: Railway (Am einfachsten)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

Einfach klicken und den API-Schlüssel Ihres KI-Anbieters hinzufügen.

**Option 2: Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[Vollständige Bereitstellungsanleitung →](https://docs.bytebot.ai/quickstart)

## Wie es funktioniert

Bytebot besteht aus vier integrierten Komponenten:

1. **Virtueller Desktop**: Eine vollständige Ubuntu-Linux-Umgebung mit vorinstallierten Anwendungen
2. **KI-Agent**: Versteht Ihre Aufgaben und steuert den Desktop, um sie zu erledigen
3. **Aufgaben-Oberfläche**: Web-UI, in der Sie Aufgaben erstellen und Bytebot bei der Arbeit zusehen
4. **APIs**: REST-Endpunkte für die programmatische Aufgabenerstellung und Desktop-Steuerung

### Hauptfunktionen

- **Aufgaben in natürlicher Sprache**: Beschreiben Sie einfach, was erledigt werden soll
- **Datei-Uploads**: Ziehen Sie Dateien auf Aufgaben, damit Bytebot sie verarbeitet
- **Live-Desktop-Ansicht**: Sehen Sie Bytebot in Echtzeit bei der Arbeit zu
- **Übernahme-Modus**: Übernehmen Sie die Kontrolle, wenn Sie helfen oder etwas konfigurieren müssen
- **Passwort-Manager-Unterstützung**: Installieren Sie 1Password, Bitwarden usw. für automatische Anmeldung
- **Persistente Umgebung**: Installieren Sie Programme, und sie bleiben für zukünftige Aufgaben verfügbar

## Beispielaufgaben

### Einfache Beispiele

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### Dokumentenverarbeitung

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### Anwendungsübergreifende Workflows

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## Programmatische Steuerung

### Aufgaben über die API erstellen

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### Direkte Desktop-Steuerung

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[Vollständige API-Dokumentation →](https://docs.bytebot.ai/api-reference/introduction)

## Einrichten Ihres Desktop-Agenten

### 1. Bytebot bereitstellen

Verwenden Sie eine der oben genannten Bereitstellungsmethoden, um Bytebot zu starten.

### 2. Desktop konfigurieren

Nutzen Sie den Tab „Desktop“ in der UI, um:

- Zusätzliche benötigte Programme zu installieren
- Passwort-Manager für die Authentifizierung einzurichten
- Anwendungen nach Ihren Wünschen zu konfigurieren
- Sich auf Websites anzumelden, auf die Bytebot zugreifen soll

### 3. Aufgaben vergeben

Erstellen Sie Aufgaben in natürlicher Sprache und sehen Sie zu, wie Bytebot sie auf dem konfigurierten Desktop erledigt.

## Anwendungsfälle

### Automatisierung von Geschäftsprozessen

- Rechnungsverarbeitung und Datenextraktion
- Systemübergreifende Datensynchronisierung
- Berichterstellung aus mehreren Quellen
- Plattformübergreifende Compliance-Prüfungen

### Entwicklung & Testing

- Automatisiertes UI-Testing
- Browserübergreifende Kompatibilitätsprüfungen
- Dokumentationserstellung mit Screenshots
- Überprüfung von Code-Deployments

### Recherche & Analyse

- Wettbewerbsanalyse über Websites hinweg
- Datenerfassung aus mehreren Quellen
- Dokumentenanalyse und -zusammenfassung
- Zusammenstellung von Marktforschung

## Architektur

Bytebot basiert auf:

- **Desktop**: Ubuntu 22.04 mit XFCE, Firefox, VS Code und weiteren Tools
- **Agent**: NestJS-Service, der KI und Desktop-Aktionen koordiniert
- **UI**: Next.js-Anwendung zur Aufgabenverwaltung
- **KI-Unterstützung**: Funktioniert mit Anthropic Claude, OpenAI GPT, Google Gemini
- **Bereitstellung**: Docker-Container für einfaches Self-Hosting

## Warum Self-Hosting?

- **Datenschutz**: Alles läuft auf Ihrer eigenen Infrastruktur
- **Volle Kontrolle**: Passen Sie die Desktop-Umgebung nach Bedarf an
- **Keine Limits**: Nutzen Sie Ihre eigenen KI-API-Schlüssel ohne Plattformeinschränkungen
- **Flexibilität**: Installieren Sie beliebige Software und greifen Sie auf beliebige Systeme zu

## Erweiterte Funktionen

### Mehrere KI-Anbieter

Nutzen Sie jeden KI-Anbieter über unsere [LiteLLM-Integration](https://docs.bytebot.ai/deployment/litellm):

- Azure OpenAI
- AWS Bedrock
- Lokale Modelle über Ollama
- Über 100 weitere Anbieter

### Enterprise-Bereitstellung

Bereitstellung auf Kubernetes mit Helm:

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[Leitfaden für Enterprise-Bereitstellung →](https://docs.bytebot.ai/deployment/helm)

## Community & Support

- **Discord**: [Treten Sie unserer Community bei](https://discord.com/invite/d9ewZkWPTP) für Hilfe und Diskussionen
- **Dokumentation**: Umfassende Anleitungen unter [docs.bytebot.ai](https://docs.bytebot.ai)
- **GitHub Issues**: Fehler melden und Funktionen vorschlagen

## Mitwirken

Wir freuen uns über Beiträge! Ob es sich um:

- 🐛 Fehlerbehebungen
- ✨ Neue Funktionen
- 📚 Verbesserungen der Dokumentation
- 🌐 Übersetzungen

handelt. Bitte:

1. Prüfen Sie zuerst bestehende [Issues](https://github.com/bytebot-ai/bytebot/issues)
2. Öffnen Sie ein Issue, um größere Änderungen zu besprechen
3. Reichen Sie PRs mit klaren Beschreibungen ein
4. Treten Sie unserem [Discord](https://discord.com/invite/d9ewZkWPTP) bei, um Ideen zu diskutieren

## Lizenz

Bytebot ist Open Source unter der Apache 2.0 Lizenz.

---

<div align="center">

**Geben Sie Ihrer KI einen eigenen Computer. Sehen Sie, was sie leisten kann.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>Entwickelt von [Tantl Labs](https://tantl.com) und der Open-Source-Community</sub>

</div>
