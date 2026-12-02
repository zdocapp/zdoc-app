<div align="center">
  <img src="images/screenshot.png" alt="Screenshot">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

Eine VS Code-Erweiterung, die eine Schaltfläche hinzufügt, um Ihr aktuelles Projekt mit einem Klick in der Desktop-App [Codex](https://github.com/openai/codex) zu öffnen.

> 🌟 **Empfohlen**: [OllaMan](https://ollaman.com/) – Leistungsstarker Ollama AI Model Manager.

## Funktionen

- Ein-Klick-Schaltfläche in der Editor-Titelleiste
- Aktiviert automatisch das Codex-Fenster (auch wenn die App noch nicht läuft)
- Funktioniert unter macOS, Windows und Linux
- Keine Konfiguration erforderlich

## Installation

### Über den Marketplace

Suchen Sie im VS Code Extensions Marketplace nach **„Codex Opener“** oder klicken Sie hier:

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### Über Releases

Laden Sie die neueste `.vsix`-Datei aus den [Releases](https://github.com/jae-jae/codex-opener/releases) herunter und installieren Sie sie:

```bash
code --install-extension codex-opener-*.vsix
```

## Voraussetzungen

- [Codex CLI](https://github.com/openai/codex) installiert
- [Codex Desktop](https://github.com/openai/codex) installiert

## Verwendung

1. Öffnen Sie einen Ordner bzw. Arbeitsbereich in VS Code
2. Klicken Sie auf das Codex-Symbol in der Editor-Titelleiste (oben rechts)
3. Ihr Projekt wird in Codex Desktop geöffnet

## Konfiguration

| Einstellung | Standard | Beschreibung |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | Pfad zur ausführbaren Datei der Codex CLI |

## Lizenz

MIT
