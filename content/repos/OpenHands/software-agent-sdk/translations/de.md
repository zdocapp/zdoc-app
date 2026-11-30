<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

Das OpenHands Software Agent SDK bietet Python-, TypeScript- und REST-APIs zum **Erstellen von Agenten, die mit Code arbeiten**.

Sie können das OpenHands Software Agent SDK verwenden für:
* Einmalige Aufgaben, wie das Erstellen einer README für Ihr Repository
* Routinemäßige Wartungsaufgaben, wie das Aktualisieren von Abhängigkeiten
* Größere Aufgaben mit mehreren Agenten, wie Refactorings und Neuschreibungen

Wichtig ist, dass Agenten entweder den lokalen Rechner als Arbeitsbereich nutzen oder mithilfe des Agent Servers in kurzlebigen Arbeitsbereichen (z. B. in Docker oder Kubernetes) laufen können.

Sie können das SDK sogar nutzen, um neue Entwicklererlebnisse zu schaffen: Es ist die Engine hinter der [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) und [OpenHands Cloud](https://github.com/OpenHands/OpenHands).

Starten Sie mit einigen [Beispielen](https://docs.openhands.dev/sdk/guides/hello-world) oder [schauen Sie in die Dokumentation](https://docs.openhands.dev/sdk), um mehr zu erfahren.

## Schnellstart

So sieht die Entwicklung mit dem SDK aus:

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

Installationsanweisungen und eine detaillierte Einrichtung finden Sie im [Erste-Schritte-Leitfaden](https://docs.openhands.dev/sdk/getting-started).
Für die lokale Entwicklung aus diesem Repository führen Sie `make build` aus, um die Workspace-Abhängigkeiten und Pre-Commit-Hooks zu installieren.

## Repository-Grenzen

Dieses Repository enthält das kanonische Python-SDK und die Implementierung des Agent Servers sowie den browserkompatiblen [TypeScript-Client](clients/typescript/). Es verwaltet Agenten, Tools, Konversationen, Arbeitsbereiche, Events, die REST-/WebSocket-API und den typisierten Client-Zugriff auf diese API. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) nutzt den TypeScript-Client als Agent Canvas, während [`OpenHands/automation`](https://github.com/OpenHands/automation) für Scheduling, Webhooks, Ausführungsverlauf und Dispatching zuständig ist. Das SDK bzw. der Agent Server führt die von automation übermittelten Konversationen aus.

Der normale Ablauf ist SDK/Agent Server → OpenAPI-Vertrag → `clients/typescript` → Agent Canvas. Backend-Verhalten und Endpunkte gehören in die Python-SDK- oder Agent-Server-Pakete; der browserkompatible Client-Zugriff gehört in `clients/typescript`, die Benutzeroberfläche in Agent Canvas und das Automatisierungs-Lebenszyklusverhalten in `automation`.

## Dokumentation

Ausführliche Dokumentation, Tutorials und API-Referenzen finden Sie unter:

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

Die Dokumentation umfasst:
- [Erste-Schritte-Leitfaden](https://docs.openhands.dev/sdk/getting-started) – Installation und Einrichtung
- [Architektur & Kernkonzepte](https://docs.openhands.dev/sdk/arch/overview) – Agenten, Tools, Arbeitsbereiche und mehr
- [Leitfäden](https://docs.openhands.dev/sdk/guides/hello-world) – Hello World, benutzerdefinierte Tools, MCP, Skills und mehr
- [Agent-Server-API-Referenz](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) – REST-API-Referenz für den Remote Agent Server

## Beispiele

Das Verzeichnis `examples/` enthält umfassende Anwendungsbeispiele:

- **Eigenständiges SDK** (`examples/01_standalone_sdk/`) – Grundlegende Agenten-Nutzung, benutzerdefinierte Tools und Kern-Workflows
- **Remote Agent Server** (`examples/02_remote_agent_server/`) – Client-Server-Architektur und WebSocket-Verbindungen
- **GitHub-Workflows** (`examples/03_github_workflows/`) – CI/CD-Integration und automatisierte Workflows
- **Skills und Plugins** (`examples/05_skills_and_plugins/`) – Beispiele für AgentSkills, Plugins und Marktplätze

## Skills für moderne Paket-Tools

Wenn Sie öffentliche Skills mit `AgentContext(load_public_skills=True)` aktivieren, enthält der Standard-Marktplatz `OpenHands/extensions` beispielsweise Skills für `uv` und `deno`.
Agenten können automatisch aktuelle Paketverwaltungs-Hinweise für Repositories übernehmen, die Marker wie `uv.lock`, `deno.json`, `deno.jsonc` oder `deno.lock` verwenden.

Ein minimales Beispiel zum Aktivieren des Ladens öffentlicher Skills finden Sie in `examples/01_standalone_sdk/03_activate_skill.py`.

## Mitwirken

Hinweise zur Entwicklungsumgebung, zu Tests und zu Beitragsrichtlinien finden Sie in [DEVELOPMENT.md](DEVELOPMENT.md).

## Community

- [Slack beitreten](https://openhands.dev/joinslack) – Mit der OpenHands-Community vernetzen
- [GitHub-Repository](https://github.com/OpenHands/software-agent-sdk) – Quellcode und Issues
- [Dokumentation](https://docs.openhands.dev/sdk) – Vollständige Dokumentation

## Zitieren

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### Vielen Dank an unsere Mitwirkenden

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

<hr>

### Vertraut von Entwicklern bei

<div align="center">
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
  <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
  <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
  <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
  <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
  <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
  <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
  <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
  <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
  <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
  <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
</picture>
</div>
