<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun ist ein Open-Source-Framework für Mobile-App-Tests, QA und die Ausführung von KI-Agenten auf echten Android- und iOS-Geräten.</strong><br>
  Es stellt Agenten mobil-native Werkzeuge bereit, um den UI-Status zu prüfen, Screenshots zu verstehen, zu tippen, zu wischen, Text einzugeben, mehrstufige Workflows zu planen und Ergebnisse über eine CLI oder Python-API zurückzugeben.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 Dokumentation</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - KI native Kontrolle über physische und virtuelle Telefone geben. | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun automatisiert ein Telefon mit natürlicher Sprache" width="320">
</p>

- 🤖 Steuern Sie Android- und iOS-Geräte mit Befehlen in natürlicher Sprache
- 🔀 Nutzen Sie OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter und OpenAI-kompatible Modelle
- 🧠 Führen Sie direkte Aufgaben aus oder aktivieren Sie den Reasoning-Modus für komplexe mehrstufige Automatisierungen
- 💻 Automatisieren Sie über die CLI, eine Terminal-UI, Docker oder Python-Code
- 🐍 Erweitern Sie Agenten mit benutzerdefinierten Tools, strukturierter Ausgabe, App-Karten und Zugangsdaten
- 📸 Kombinieren Sie Accessibility-Bäume mit Screenshots für visuelles Verständnis
- 🫆 Verfolgen Sie Ausführungen mit Arize Phoenix oder Langfuse

Verwenden Sie das Framework, wenn Sie den Agenten auf Ihrem eigenen Rechner ausführen möchten. Verwenden Sie [Mobilerun Cloud](https://cloud.mobilerun.ai), wenn Sie eine sofort einsatzbereite Lösung für Ihre lokalen Telefone oder in der Cloud gehostete virtuelle/physische Telefone, verwaltete Infrastruktur und API-gesteuerte Geräte-Workflows ohne lokale Ausführung des Agenten wünschen. [Sehen Sie sich unsere Benchmark-Ergebnisse an](https://mobilerun.ai/benchmark).

## 🎯 Plattformunterstützung

| Ziel | Unterstützt | Einrichtung |
| --- | :---: | --- |
| Echtes Android-Gerät | ✅ | `adb` oder die [Portal](https://github.com/droidrun/mobilerun-portal)-App |
| Android-Emulator | ✅ | Laufender Emulator (`adb`) |
| Echtes iOS-Gerät | ✅ | [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) über USB |
| iOS-Simulator | ✅ | [iOS Portal](https://github.com/droidrun/ios-portal)-App |
| Android auf [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Gehostete Telefone oder Ihre eigenen |
| iOS auf [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Gehostete iPhones oder Ihre eigenen |

## 📦 Installation

> **Hinweis:** Python 3.14 wird derzeit nicht unterstützt. Bitte verwenden Sie Python `>=3.11,<3.14`.

Installieren Sie Mobilerun mit [`uv`](https://docs.astral.sh/uv/):

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

Die meisten LLM-Anbieter sind standardmäßig enthalten. Für Anthropic-Unterstützung installieren Sie das optionale Extra:

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 Schnellstart

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

Stellen Sie vor dem Start sicher, dass [ADB](https://developer.android.com/studio/releases/platform-tools) installiert ist und ein Android-Gerät mit aktivierten Entwickleroptionen und USB-Debugging vorliegt. Richten Sie für iOS [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) für ein iPhone oder die [iOS Portal](https://github.com/droidrun/ios-portal)-App für den Simulator ein.

### 1. Portal auf Ihrem Gerät installieren

```bash
mobilerun setup
```

Dies installiert die Mobilerun-Portal-App, aktiviert deren Bedienungshilfe (Accessibility Service) und bereitet das Gerät für die lokale Steuerung vor.

### 2. Verbindung überprüfen

```bash
mobilerun ping
```

Sie sollten eine Bestätigung sehen, dass das Portal installiert und erreichbar ist.

### 3. LLM-Anbieter konfigurieren

```bash
mobilerun configure
```

Der Assistent führt Sie durch die Auswahl von Anbieter, Authentifizierungsmethode und Modell. Sie können auch Anbieter-Umgebungsvariablen wie `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` oder `MINIMAX_API_KEY` verwenden.

### 4. Ersten Befehl ausführen

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

Nützliche Ausführungsoptionen:

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

Lesen Sie die vollständige [Framework-Dokumentation](https://docs.mobilerun.ai/framework/quickstart).

## ⚙️ Funktionen

- **CLI:** Führen Sie einmalige Aufgaben in natürlicher Sprache aus, inspizieren Sie Geräte, spielen Sie Makros ab und debuggen Sie über das Terminal.
- **Python-API:** Erstellen Sie benutzerdefinierte mobile Automatisierungs-Workflows mit Python und nutzen Sie eigene Tools.
- **Android- und iOS-Unterstützung:** Steuern Sie Android über die Portal-App, iPhones über `mobilerun-ios` oder den iOS-Simulator über die iOS-Portal-App.
- **Portal-basierte Steuerung:** Nutzen Sie UI-Bäume, Screenshots, Texteingaben, Gesten, App-Starts und Gerätestatus aus der Portal-Laufzeitumgebung.
- **Vision-Modus:** Senden Sie Screenshots mit `--vision` an das LLM oder nutzen Sie reine Screenshot-Steuerung mit `--vision-only` (nützlich für Apps ohne Accessibility-Baum-Informationen).
- **Reasoning-Modus:** Verwenden Sie `--reasoning` für Manager-Executor-Planung bei längeren oder komplexeren Aufgaben.
- **Tracing und Telemetrie:** Debuggen Sie Ausführungen mit Arize Phoenix, Langfuse, gespeicherten Trajektorien und detaillierten Logs.
- **Strukturierte Ausgabe:** Geben Sie strukturierte Daten aus mobilen Workflows zurück.
- **App-Karten und benutzerdefinierte Tools:** Fügen Sie App-spezifische Hinweise hinzu, damit der Agent in Ihren Anwendungsfällen besser arbeitet.
- **Docker:** Führen Sie Mobilerun in einem Container für reproduzierbare lokale Umgebungen aus.

## ☁️ Framework vs. Cloud

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| Am besten geeignet für | Lokale Ausführung von Agenten auf Ihrem eigenen Rechner und Ihren Geräten | Sofort einsatzbereite Steuerung lokaler Telefone, gehostete echte oder virtuelle Geräte, API-Workflows und verwalteten Gerätebetrieb |
| Laufzeit | Ihr Rechner | Von Mobilerun verwaltete Infrastruktur |
| Schnittstelle | CLI, Docker und Python-API | Dashboard, REST-API, SDKs und gehostete Geräte |

Verwenden Sie das Framework, wenn Sie die volle lokale Kontrolle über die Agenten-Laufzeitumgebung wünschen. Verwenden Sie [Mobilerun Cloud](https://cloud.mobilerun.ai), wenn Sie verwaltete Geräte, Flotten-Workflows oder Cloud-APIs ohne lokale Ausführung des Agenten möchten. Erfahren Sie mehr in der [Framework-Übersicht](https://docs.mobilerun.ai/framework/overview) und der [Cloud-Dokumentation](https://docs.mobilerun.ai).

### Was sollte ich wählen?

- Wählen Sie **Mobilerun Framework** für lokale Agentenausführung und Kontrolle auf Code-Ebene.
- Wählen Sie **Mobilerun Cloud** für verwaltete Telefone, APIs und Skalierung ohne lokale Ausführung von Agenten.

### Cloud-Gerätetypen

| Gerätetyp | Was es ist | Am besten geeignet für |
| --- | --- | --- |
| Personal | Ihre eigene Hardware, verbunden mit Mobilerun Cloud | Schnelle Automatisierung auf Geräten, die Sie besitzen |
| Cloud Phone (Gehostet) | Sofort verfügbares, in der Cloud gehostetes Telefon | Skalierbare gehostete Automatisierung |
| Physical Phone (Gehostet) | Echte Hardware, nicht emuliert | QA und Workflows, die echtes Geräteverhalten benötigen (Sensoren, Kamera, Push, Zahlungen) |

### Einen Agenten auf einem Cloud Phone ausführen

Bitten Sie einen Agenten, den Onboarding-Ablauf in Ihrer App zu testen: App öffnen, Willkommensbildschirme abschließen, mit einem Testkonto anmelden und bestätigen, dass der Startbildschirm geladen wird. Verfolgen Sie jeden Schritt live und prüfen Sie die Ergebnisse zur Fehlerdiagnose.

### Leads mit Google Maps auf einem Cloud Phone generieren

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun generiert Geschäfts-Leads mit Google Maps auf einem Cloud-Gerät" width="800">
</a>

## 🧩 Agenten-Skill

Geben Sie Claude Code, Codex oder einem anderen Coding-Agenten die direkte Kontrolle über Android- und iOS-Geräte mit dem [mobile-harness](https://github.com/droidrun/mobile-harness)-Skill. Kopieren und fügen Sie dies in Ihren Agenten ein:

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

Der Skill bringt dem Agenten bei, lokale Geräte (ADB, Portal, iPhones, iOS-Simulator) sowie Mobilerun-Cloud-Telefone zu steuern.

## 🎬 Demo-Videos

### Unterkunft per Prompt buchen

Zeigt mehrstufige Navigation, Texteingabe und App-Status-Reasoning, während Mobilerun nach einer Unterkunft sucht.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun bucht eine Unterkunft per Prompt" width="800">
</a>

### Trend-Inhalte finden

Zeigt Browsing, App-Navigation und Ergebnisextraktion aus einer Aufgabe in natürlicher Sprache.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun findet Trend-Inhalte per Prompt" width="800">
</a>

## 💡 Beispiel-Anwendungsfälle

- Mobile-App-QA und Regressionstests
- Geführte Workflows für nicht-technische Nutzer
- Automatisierung wiederkehrender Aufgaben auf Mobilgeräten
- Ereignisgesteuerte Automatisierung über Zeitpläne, Benachrichtigungen oder benutzerdefinierte Trigger
- Datenextraktion aus nativen mobilen Apps
- Paralleles Testen desselben Ablaufs auf vielen Geräten und Betriebssystemversionen

## 🌐 Teil von Mobilerun

Mobilerun ist ein Baustein eines Toolkits zur Steuerung echter Telefone mit KI-Agenten:

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**: die Android-App, mit der Sie Ihr Telefon steuern und automatisieren können.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**: verbindet ein iPhone über USB entweder mit diesem Framework (`--local`) oder mit Mobilerun Cloud.
- **[iOS Portal](https://github.com/droidrun/ios-portal)**: die iOS-App, mit der das Framework den iOS-Simulator steuern kann.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**: ein Agenten-Skill, mit dem Claude Code, Codex und OpenClaw Android-, iOS- und Cloud-Telefone steuern können. App-Karten zeigen dem Agenten, wie jede App funktioniert, und ein gemeinsamer Speicher bewahrt Gelerntes über Aufgaben hinweg. Er erzielt 100 % auf AndroidWorld und 98,34 % auf iOSWorld ([Benchmark-Ergebnisse](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)**: Cloud-Telefone für KI-Agenten. Gehostete Android-Telefone und dedizierte iPhones zum Testen und Ausführen Ihrer Agenten auf echten Geräten, mit Telefonnummern und Posteingängen, damit End-to-End-Abläufe wie Anmeldung und Verifizierung in Ihren eigenen Apps funktionieren, Geräten in mehreren Regionen für lokalisierte Tests sowie zeitgesteuerten und ereignisbasierten Triggern. Steuern Sie alles über die REST-API, die [Python](https://github.com/droidrun/mobilerun-sdk-python)- und [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript)-SDKs oder MCP und verfolgen Sie jeden Schritt live.

## 📚 Dokumentation

- [Framework-Schnellstart](https://docs.mobilerun.ai/framework/quickstart)
- [Mobilerun-Cloud-Schnellstart](https://docs.mobilerun.ai/quickstart)
- [Geräteeinrichtung](https://docs.mobilerun.ai/framework/guides/device-setup)
- [CLI-Leitfaden](https://docs.mobilerun.ai/framework/guides/cli)
- [SDK-Referenz](https://docs.mobilerun.ai/framework/sdk/reference)
- [Benutzerdefinierte Tools](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Agenten-Architektur](https://docs.mobilerun.ai/framework/concepts/architecture)
- [Strukturierte Ausgabe](https://docs.mobilerun.ai/framework/features/structured-output)
- [Tracing](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 Mitwirken

Beiträge sind willkommen. Reichen Sie gerne einen Pull Request ein oder öffnen Sie ein Issue.

## 📄 Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Details finden Sie in [LICENSE](./LICENSE).

## Sicherheitsprüfungen

Um Sicherheitsprobleme vor dem Einreichen von Änderungen zu erkennen, führen Sie aus:

```bash
bandit -r mobilerun
safety scan
```
