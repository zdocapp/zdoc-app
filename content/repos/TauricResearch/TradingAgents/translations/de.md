<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents #1 Repository des Tages" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents: Auf dem Weg zur agentenbasierten Finanzanalyse</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents bei der Recherche einer Frage im Terminal" width="100%">
</p>

## Schnellstart

**1. API-Schlüssel anfordern**

- Bei [Tauric Research](https://tauric.ai/signup) registrieren.
- Deinen [Tauric API key](https://tauric.ai/settings/api-keys) erstellen.

**2. Installation**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

Oder über npm: `npm i -g @tauric/tradingagents`

**3. Ausführen**

```bash
tradingagents
```

Starte deine agentenbasierte Finanzanalyse mit Tauric!

## Modelle

| Anbieter                                        | Erforderlich                               |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | jeweiliger API-Schlüssel                   |
| Selbstgehostete Modelle (vLLM, Ollama)          | Serveradresse und Modellname               |
| KI-Abonnements (ChatGPT)                        | `tradingagents login chatgpt`              |

Bei einem anderen Anbieter fügt `/login` einen Tauric-API-Schlüssel für Pflichtveröffentlichungen, Finanzberichte und Nachrichten hinzu. Siehe [docs/models.md](docs/models.md).

## Verwendung

Gib eine Frage ein und drücke Enter. Jede Kennzahl in der Antwort ist mit ihrer Quelle versehen, gefolgt von einer nummerierten Quellenliste.

| Befehl    | Funktion                                                                  |
| --------- | ------------------------------------------------------------------------- |
| `/`       | Befehlsmenü öffnen                                                        |
| `/model`  | Modell und Reasoning-Tiefe auswählen                                      |
| `/resume` | Eine frühere Sitzung fortsetzen                                           |
| `/export` | Letzte Antwort als PDF-Bericht oder Sitzung als Markdown speichern        |
| `/copy`   | Letzte Antwort kopieren                                                   |
| `/help`   | Alle Befehle und Tastenkürzel auflisten                                   |

Shift+Tab wechselt in den Planungsmodus, in dem der Agent zunächst einen Rechercheplan vorschlägt.

## Architektur

<p align="center">
  <img src="assets/taxonomy.svg" alt="Was TradingAgents aufrufen kann: Werkzeuge des Hauptagenten, Daten- und Rechenwerkzeuge, spezialisierte Agenten und Skills" width="100%">
</p>

## Agenten und Skills

Der Hauptagent plant die Recherche, liest mit seinen Datenwerkzeugen die für die Frage benötigten Informationen und berechnet Kennzahlen mit seinen Rechenwerkzeugen. Für tiefergehende Analysen beauftragt er spezialisierte Agenten, jeweils in einem eigenen Kontext:

| Agent           | Aufgabenbereich                                                                     |
| --------------- | ----------------------------------------------------------------------------------- |
| Equity Research | Finanzberichte, Pflichtmitteilungen, Schätzungen, Bewertung, Eigentümerstruktur und Nachrichten eines Unternehmens |
| Macro Strategy  | Wachstum, Inflation, Zinsen und Zinsstrukturkurve, Kreditmärkte, Sektoren, Cross-Asset-Bewegungen |
| Quant Research  | Renditen, Volatilität, Drawdowns, Korrelation und Beta, technische Indikatoren      |
| Risk Analysis   | Faktoren, die zu Verlusten einer Position führen könnten, sowie entsprechende Frühwarnindikatoren |

Für bekannte Analysearten folgt das System einem Skill:

| Bereich     | Skills                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------- |
| Unternehmen | Unternehmensüberblick, Ergebnisvorschau und -rückblick, Filing-Analyse, Vollanalyse      |
| Bewertung   | DCF, relative Bewertung, Szenarioanalyse                                                 |
| Märkte      | Makroausblick, Marktbericht, Performance-Vergleich, Sektoranalyse, technische Analyse    |
| Risiko      | Portfolio-Review, Risikobewertung, Thesenprüfung                                         |

Du kannst eigene Agenten und Skills als Markdown-Dateien hinzufügen ([docs/usage.md](docs/usage.md)). TradingAgents recherchiert und antwortet, führt jedoch keine Trades aus.

## Dokumentation

- [Installation](docs/install.md): Installer, npm, Release-Dateien und Updates.
- [Verwendung](docs/usage.md): Terminal, Einzelanfragen, Sitzungen, Agenten und Skills, Quellen, Synchronisation und Limits.
- [Modelle](docs/models.md): Anbieter, Schlüssel, Reasoning und OpenAI-kompatible Server.
- [Konfiguration](docs/configuration.md): Dateien und Umgebungsvariablen.

Um ein Problem zu melden oder einen Pull Request zu öffnen, siehe [CONTRIBUTING.md](CONTRIBUTING.md); um ein Sicherheitsproblem zu melden, siehe [SECURITY.md](SECURITY.md).

## Zitierung

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## Lizenz

Apache-2.0. Siehe [LICENSE](LICENSE).
