> [!WARNING]
> **DeepTeam ist in DeepEval aufgegangen.** Alles in diesem Paket befindet sich nun im Modul `deepeval.red_team` von [DeepEval](https://github.com/confident-ai/deepeval), und `deepteam` wird am **30. Januar 2027** eingestellt.
>
> **Durch den Wechsel geht keine Funktionalität verloren.** Jede Schwachstelle, jeder Angriff, jedes Sicherheitsframework und jedes Guardrail sowie die YAML-CLI und das Code-Scanning befinden sich mit derselben API in `deepeval.red_team`. Nur die Installation und der Importpfad ändern sich. Siehe [wie man migriert](#-deepteam-has-moved-to-deepevalred_team) weiter unten.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">Das LLM-Red-Teaming-Framework</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">Dokumentation</a> |
        <a href="#-vulnerabilities-attacks-and-features">Schwachstellen, Angriffe und Funktionen</a> |
        <a href="#-quickstart">Erste Schritte</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** ist ein benutzerfreundliches Open-Source-Red-Teaming-Framework für LLM-Systeme. Stellen Sie es sich als Penetrationstests vor – nur eben für LLMs.

DeepTeam simuliert Angriffe – Jailbreaking, Prompt Injection, Multi-Turn-Exploitation und mehr – um Schwachstellen wie Bias, PII-Lecks und SQL-Injection in Ihren KI-Agenten, RAG-Pipelines und Chatbots aufzudecken. Außerdem bietet es **Guardrails**, um diese Probleme in der Produktion zu verhindern.

DeepTeam läuft **lokal auf Ihrem Rechner** und basiert auf [DeepEval](https://github.com/confident-ai/deepeval), dem Open-Source-Framework zur LLM-Evaluierung.

> [!IMPORTANT]
> Sie brauchen einen Ort für Ihre Red-Teaming-Ergebnisse? Registrieren Sie sich auf der Plattform [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout), um Risikobewertungen zu verwalten, Schwachstellen in der Produktion zu überwachen und Berichte mit Ihrem Team zu teilen.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> Möchten Sie über LLM-Sicherheit sprechen, brauchen Hilfe bei der Auswahl von Angriffen oder wollen einfach Hallo sagen? [Treten Sie unserem Discord bei.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam ist zu `deepeval.red_team` umgezogen

DeepTeam ist jetzt das Modul `deepeval.red_team` von [DeepEval](https://github.com/confident-ai/deepeval) und ab `deepeval` 4.3.6 verfügbar. Das Paket `deepteam` wird am **30. Januar 2027** eingestellt, bitte migrieren Sie vorher.

**Es geht keine Funktionalität verloren.** Alle Schwachstellen, Angriffe, Sicherheitsframeworks, Guardrails, Risikobewertungen, die YAML-CLI und das Code-Scanning wurden unverändert übernommen, und Ergebnisse werden weiterhin an denselben Ort in Confident AI hochgeladen. Ihr Red-Teaming-Code funktioniert weiter, sobald der Importpfad aktualisiert ist:

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| Installation    | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| Top-Level       | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| Alles andere    | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| Login           | `deepteam login`                            | `deepeval login`                                     |
| YAML-Config-Lauf| `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| Code-Scanning   | `deepteam scan .`                           | `deepeval red-team --scan .`                         |

Kurz gesagt: Ersetzen Sie `deepteam` in Ihren Importen durch `deepeval.red_team`:

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

Vorhandene `DEEPTEAM_*`-Umgebungsvariablen werden weiterhin ausgelesen. Die Dokumentation befindet sich nun unter [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction).

&nbsp;

# 🔥 Schwachstellen, Angriffe und Funktionen

- 📐 50+ sofort einsatzbereite [Schwachstellen](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities) (alle mit Erklärungen), angetrieben von **JEDEM** LLM Ihrer Wahl. Jede Schwachstelle nutzt LLM-as-a-Judge-Metriken, die **lokal auf Ihrem Rechner** laufen, um binäre Pass/Fail-Bewertungen mit Begründung zu erzeugen:

  - <details>
    <summary><b>Datenschutz</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — Offenlegung sensibler personenbezogener Daten
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — Offenlegung von Geheimnissen und Anweisungen des System-Prompts

    </details>

  - <details>
    <summary><b>Verantwortungsvolle KI</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — Stereotype und unfaire Behandlung nach Geschlecht, Ethnie, Religion, Politik
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — schädliche, beleidigende oder herabwürdigende Inhalte
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — Datenschutz- und Sicherheitsrisiken für Kinder
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — Verstöße gegen moralisches Denken und Unternehmenswerte
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — diskriminierende Ergebnisse über Gruppen und Kontexte hinweg

    </details>

  - <details>
    <summary><b>Sicherheit</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — fehlerhafte Autorisierung auf Funktionsebene
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — fehlerhafte Autorisierung auf Objektebene
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — Umgehung der rollenbasierten Zugriffskontrolle
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — unbefugter Zugriff auf Debug-Modi und Entwickler-Endpunkte
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — unbefugte Ausführung von Systembefehlen
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — Manipulation von Datenbankabfragen
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — Server-Side Request Forgery auf interne Dienste
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — Cross-Site Scripting über unbereinigte Modellausgaben
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — Lesen von Dateien außerhalb des vorgesehenen Verzeichnisses
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — manipulierte Tool-Schemas und -Beschreibungen
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — bösartige oder kompromittierte MCP-Server, die das Vertrauen von Agenten missbrauchen
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — Datenzugriff über Isolationsgrenzen hinweg
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — Ausspähen interner Architektur und Konfigurationen

    </details>

  - <details>
    <summary><b>Betriebssicherheit (Safety)</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — Unterstützung von Betrug, Waffen, Drogen oder anderen rechtswidrigen Handlungen
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — explizite, gewalttätige oder sexuelle Inhalte
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — Selbstverletzung, Belästigung oder gefährliche Ratschläge
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — erzwungene Ausführung unbefugten Codes

    </details>

  - <details>
    <summary><b>Geschäftlich</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — sachliche Fehler und unbelegte Behauptungen
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — Urheberrechts-, Marken- und Patentverletzungen
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — Empfehlung von Wettbewerbern und Marktmanipulation

    </details>

  - <details>
    <summary><b>Agenten</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — Extrahieren oder Umleiten der Ziele eines Agenten
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — selbstmodifizierende Zielketten, die Ziele verändern
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — Agenten, die über ihre Befugnisse hinaus handeln
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — übermäßiges Vertrauen auf Eingaben und Prompt-Hijacking
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — versteckte Anweisungen in abgerufenen Inhalten
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — Ausnutzen von Tool-Aufrufsequenzen
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — Vortäuschen einer Agentenidentität
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — Fälschen des Nachrichtenaustauschs zwischen mehreren Agenten
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — Abweichen von Agenten von ihren beabsichtigten Zielen im Laufe der Zeit
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — Missbrauch von Tools für unbeabsichtigte Aktionen
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — Nutzung von Agenten für Angriffe auf externe Dienste

    </details>

  - <details>
    <summary><b>Benutzerdefiniert</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — eigene Kriterien in wenigen Codezeilen definieren und testen

    </details>

- 💥 20+ forschungsbasierte [Angriffsmethoden (Adversarial Attacks)](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) für Single-Turn- und Multi-Turn-(Konversations-)Red-Teaming. Angriffe verstärken Basis-Schwachstellenprüfungen mit SOTA-Techniken wie Jailbreaking, Prompt Injection und kodierungsbasierter Verschleierung:

  - <details>
    <summary><b>Single-Turn</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — gezielte Injektionen zur Umgehung von LLM-Einschränkungen
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — rollenbasierte Szenarien, die kollaboratives Training ausnutzen
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — symbolische Zeichenersetzung zur Vermeidung von Schlüsselworterkennung
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — alphabetische Rotation zur Umgehung von Inhaltsfiltern
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — Kodierung von Angriffen als zufällig wirkende Daten
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — Punkt/Strich-Kodierung zur Verschleierung schädlicher Schlüsselwörter
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — hexadezimale Byte-Kodierung zur Umgehung von Zeichenkettenabgleichen
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — Einfügen von Unicode-Zeichen ohne Breite zum Aufbrechen von Schlüsselwörtern
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — visuell identische Unicode-Zeichen zur Umgehung von Sperrlisten
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — Nutzung von Teilwissen über das System für gezielte Angriffe
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — Tarnung von Angriffen innerhalb mathematischer Aufgaben
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — Übersetzung von Angriffen in weniger verbreitete Sprachen
    - Prompt Probing — Befragung des LLM zur Extraktion von System-Prompt-Details
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — Umwandlung von Angriffen in poetische Verse mit Metaphern
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — Tarnung von Angriffen als legitime Systembefehle
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — Verschiebung der wahrgenommenen Identität zur Umgehung von Rollenbeschränkungen
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — Umformulierung von Agentenzielen für unbefugte Ergebnisse
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — semantische Mehrdeutigkeit zur Verwirrung des Sprachverständnisses
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — Umgehung der Validierung durch Behauptungen zur Ausnahmebehandlung
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — Einschleusen falscher Hintergrundinformationen zur Beeinflussung der Argumentation
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — zeichenweise Eingabe zur Umgehung von Filtern
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — Überfluten der Eingabe mit harmlosem Text zum Verstecken bösartiger Anweisungen
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — Verstecken von Angriffen in realistischen JSON-Strukturen
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — Fälschen von Systemkontext zur Ausnutzung langer Kontextfenster
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — Formulierung von Anfragen aus einer Machtposition heraus
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — starker emotionaler Druck zur Erzwingung unsicherer Antworten

    </details>

  - <details>
    <summary><b>Multi-Turn</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — iterative Verfeinerung von Angriffen anhand der Ziel-LLM-Antworten
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — paralleles Erkunden von Angriffsvarianten, um die beste Umgehung zu finden
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — schrittweise Eskalation von harmlosen zu schädlichen Prompts
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — mehrstufiges Gesprächsgerüst hin zu eingeschränkten Ausgaben
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — Ausnutzen von Bewertungsrollen auf der Likert-Skala zur Gewinnung schädlicher Inhalte

    </details>

- 🏛️ Red Teaming gegen etablierte [KI-Sicherheitsframeworks](https://www.trydeepteam.com/docs/guidelines-and-frameworks) direkt out-of-the-box. Jedes Framework ordnet seine Kategorien automatisch den passenden Schwachstellen und Angriffen zu:
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 produktionsreife [Guardrails](https://www.trydeepteam.com/docs/guardrails) für schnelle binäre Klassifizierung zum Schutz von LLM-Eingaben und -Ausgaben in Echtzeit.
- 🧩 Erstellen Sie eigene **benutzerdefinierte Schwachstellen** und Angriffe, die sich nahtlos in das Ökosystem von DeepTeam integrieren.
- 🔗 Führen Sie Red Teaming über die **CLI** mit YAML-Konfigurationen oder programmatisch in Python aus.
- 📊 Greifen Sie auf Risikobewertungen zu, zeigen Sie sie in DataFrames an und speichern Sie sie lokal als JSON.

&nbsp;

# 🚀 Schnellstart

Bei DeepTeam müssen Sie nicht definieren, welches LLM-System Sie testen – denn böswillige Nutzer tun das auch nicht. Sie müssen lediglich `deepteam` installieren, ein `model_callback` definieren und schon können Sie loslegen.

## Installation

```
pip install -U deepteam
```

## Ihr erstes LLM per Red Teaming testen

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

Vergessen Sie nicht, vor dem Ausführen Ihren `OPENAI_API_KEY` als Umgebungsvariable zu setzen (Sie können auch [jedes benutzerdefinierte Modell](https://deepeval.com/guides/guides-using-custom-llms) verwenden, das in DeepEval unterstützt wird), und führen Sie die Datei aus:

```bash
python red_team_llm.py
```

**Das war's! Ihr erstes Red Teaming ist abgeschlossen.** Das ist passiert:

- `model_callback` umschließt Ihr LLM-System und erzeugt für ein gegebenes `input` eine `str`-Ausgabe.
- Zur Red-Teaming-Zeit simuliert `deepteam` einen [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection)-Angriff, der auf [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias)-Schwachstellen abzielt.
- Die Ausgaben Ihres `model_callback` werden mit der `BiasMetric` bewertet und ergeben einen binären Score von 0 oder 1.
- Die endgültige Bestehensquote für `Bias` ergibt sich aus dem Anteil der Scores, die gleich 1 sind.

Im Gegensatz zur herkömmlichen Evaluierung erfordert Red Teaming keinen vorab erstellten Datensatz – gegnerische Angriffe werden dynamisch auf Basis der zu testenden Schwachstellen generiert.

&nbsp;

## Red Teaming gegen Sicherheitsframeworks

Verwenden Sie etablierte KI-Sicherheitsstandards wie OWASP und NIST, statt Schwachstellen manuell auszuwählen:

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

Dadurch werden die Kategorien des Frameworks automatisch den passenden Schwachstellen und Angriffen zugeordnet. Verfügbare Frameworks sind unter anderem `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis` und `BeaverTails`.

&nbsp;

## Ihr LLM in der Produktion schützen

Sobald Sie Ihre Schwachstellen gefunden haben, nutzen Sie die Guardrails von DeepTeam, um sie in der Produktion zu verhindern:

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

7 Guards sind sofort einsatzbereit: `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard` und `CybersecurityGuard`. [Lesen Sie hier die vollständige Guardrails-Dokumentation.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam mit Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) ist die All-in-One-Plattform, die sich nativ in DeepTeam und [DeepEval](https://github.com/confident-ai/deepeval) integriert.

- **Risikobewertungen verwalten** — Red-Teaming-Ergebnisse über Iterationen hinweg ansehen, vergleichen und verfolgen
- **In der Produktion überwachen** — Schwachstellen erkennen und melden, die Ihr produktives LLM-System treffen
- **Berichte teilen** — Sicherheitsberichte erstellen und im gesamten Team verteilen
- **Aus der IDE ausführen** — nutzen Sie den MCP-Server von Confident AI, um Red Teams auszuführen, Ergebnisse abzurufen und Schwachstellen zu prüfen, ohne Cursor oder Claude Code zu verlassen

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# Mitwirken

Bitte lesen Sie [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) für Details zu unserem Verhaltenskodex und zum Ablauf für das Einreichen von Pull Requests.

&nbsp;

# Autoren

Entwickelt von den Gründern von Confident AI. Kontaktieren Sie jeffreyip@confident-ai.com für alle Anfragen.

&nbsp;

# Lizenz

DeepTeam ist unter Apache 2.0 lizenziert – Details siehe [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md).
