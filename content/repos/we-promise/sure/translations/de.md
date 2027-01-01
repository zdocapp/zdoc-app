[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Leistungsdaten auf Skylight ansehen](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="Das Sure-Dashboard in zwei Spalten (Cashflow, Nettovermögen, Ausgaben und Abflüsse) neben dem KI-Assistenten, der eine Frage zum Sparen beantwortet" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure: Die App für persönliche Finanzen für alle

<b>Mitmachen: [Discord](https://discord.gg/36ZGBsxYEK) • [Website](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> Dieses Repository ist ein Community-Fork des inzwischen eingestellten Projekts Maybe Finance. <br />
> Erfahren Sie mehr in deren Dokument zum [letzten Release](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0).

## Hintergrundgeschichte

Das Team von [Maybe Finance](https://github.com/maybe-finance/maybe) (archiviertes/eingestelltes Repository) verbrachte den Großteil der Jahre 2021–2022 mit der Entwicklung einer voll ausgestatteten App für persönliche Finanzen und Vermögensverwaltung. Sie enthielt sogar eine Funktion „Ask an Advisor“, die Nutzer mit einem echten CFP/CFA verband – alles im Abonnement inbegriffen.

Die geschäftliche Seite funktionierte jedoch nicht, sodass die Entwicklung der App Mitte 2023 eingestellt wurde.

Nachdem fast 1 Million US-Dollar in die Entwicklung geflossen war (Mitarbeitende, Auftragnehmer, Datenanbieter, Infrastruktur usw.), machte das Team die App Open Source. Ihr Ziel war es, Nutzern ein kostenloses Self-Hosting zu ermöglichen – und schließlich eine gehostete Version gegen eine geringe Gebühr anzubieten.

Tatsächlich haben sie diese gehostete Version gestartet … für kurze Zeit.

Auch das funktionierte nicht – zumindest nicht als nachhaltiges B2C-Geschäft – und so sind wir nun hier: Wir pflegen einen von der Community getragenen Fork, um die Codebasis am Leben zu erhalten und zu sehen, wohin sich das Projekt weiterentwickeln kann.

Machen Sie mit!

## Hosting von Sure

Sure ist eine voll funktionsfähige App für persönliche Finanzen, die [mit Docker selbst gehostet](docs/hosting/docker.md) werden kann.
Auf Sure kann über einen Browser, die macOS-Desktop-App, die mobile App, API-Clients und LLM-Agenten zugegriffen werden. Einen Überblick finden Sie unter [Sure Clients](docs/clients.md).

## Forking und Namensnennung

Dieses Repository ist ein Community-Fork des archivierten Maybe-Finance-Repositories.
Es steht Ihnen frei, es unter der AGPLv3-Lizenz zu forken – aber wir würden uns freuen, wenn Sie stattdessen hier bleiben und mitwirken.

Um konform zu bleiben und Markenrechtsprobleme zu vermeiden:

- Stellen Sie sicher, dass Sie die ursprüngliche [AGPLv3-Lizenz](https://github.com/maybe-finance/maybe/blob/main/LICENSE) beifügen und in Ihrer README klar angeben, dass Ihr Fork auf Maybe Finance basiert, aber **nicht mit Maybe Finance Inc. verbunden ist oder von ihr unterstützt wird**.
- „Maybe“ ist eine Marke von Maybe Finance Inc., weshalb die Verwendung des Namens (oder des Logos) in geforkten Repositories NICHT gestattet ist.

## Leistungsprobleme

Bei datenintensiven Apps treten unweigerlich Leistungsprobleme auf. Wir haben ein öffentliches Dashboard eingerichtet, das die problematischen Anfragen auf der Demo-Website samt Stacktraces zeigt, um bei deren Behebung zu helfen.

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

Jeder Beitrag zur Verbesserung der Leistung ist herzlich willkommen.

## Lokale Entwicklungsumgebung einrichten

**Wenn Sie die App _selbst hosten_ möchten, [lesen Sie diesen Leitfaden für den Einstieg](docs/hosting/docker.md).**
Laden Sie die Compose-Dateien aus dem [neuesten Release](https://github.com/we-promise/sure/releases/latest) herunter, wie im Leitfaden beschrieben. Die `compose.example*.yml`-Dateien auf `main` folgen der Entwicklung und können ein neueres Image als `stable` erfordern.

Die folgenden Anweisungen richten sich an Entwicklerinnen und Entwickler, die zur App beitragen möchten.

### Voraussetzungen

- Erforderliche Ruby-Version siehe Datei `.ruby-version`
- PostgreSQL 12 oder neuer (neueste stabile Version empfohlen)
- Redis > 5.4 (neueste stabile Version empfohlen)

### Erste Schritte
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

Rufen Sie http://localhost:3000 auf, um die App anzusehen.

Wenn Sie die optionalen Demo-Daten geladen haben, melden Sie sich mit diesen Zugangsdaten an:

- E-Mail: `user@example.com`
- Passwort: `Password1!`

Weitere Anweisungen finden Sie in den folgenden Leitfäden.

### Einrichtungsleitfäden

- [Mac-Entwicklungseinrichtung](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Linux-Entwicklungseinrichtung](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Windows-Entwicklungseinrichtung](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev Container – besuchen Sie [diesen Leitfaden](https://code.visualstudio.com/docs/devcontainers/containers)

### Ein-Klick-Installation

Render erwartet, dass jeder Ziel-Branch der Schaltfläche eine `render.yaml` im Stammverzeichnis des Repositories besitzt. Die Branch-fertigen Blueprint-Dateien liegen unter `branches/<branch-name>/render.yaml` in einem separaten Repository und können in das jeweilige Branch-Stammverzeichnis kopiert werden.

[![Sure auf CoreHost: ab US$2.30/Monat](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| Option | Was bereitgestellt wird | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure Web, Sidekiq Worker, Render Postgres und Render Key Value. KI-Tokens bleiben absichtlich leer. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | Sure mit OpenAI-gestützten KI-Einstellungen, pgvector-fähigem Postgres, Sidekiq und Render Key Value. Render fragt nach dem OpenAI-Token. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | Sure mit externen Assistenten-Einstellungen sowie AlphaClaw, das das OpenClaw-Gateway auf Render verwaltet. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Sure auf Weeny Cloud bereitstellen](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## Lizenz und Marken

Maybe und Sure werden beide unter einer [AGPLv3-Lizenz](https://github.com/we-promise/sure/blob/main/LICENSE) vertrieben.
- „Maybe“ ist eine Marke von Maybe Finance, Inc.
- „Sure“ ist es nicht und bezieht sich auf diesen Community-Fork.
