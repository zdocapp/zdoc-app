# ADA: Der Mathe-Arm für LLMs

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ ADA einen Stern geben</b></a>, wenn es Ihnen einen Nachmittag spart ·
  <a href="https://automated-data-analyst.streamlit.app/">Im Browser ausprobieren</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">Dokumentation</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">Neuigkeiten in 0.8.0</a>
  <br>
  <sub>Lesen Sie dies auf <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA (Automated Data Analyst) ist der Teil eines Sprachmodells, der die
Mathematik übernimmt. Richten Sie es auf CSV- oder Excel-Daten und stellen Sie
Ihre Frage in einfachen Worten: Es berechnet die Antwort mit pandas, SciPy und
statsmodels und gibt die Zahl samt Berechnung und den zugrunde liegenden Zeilen
zurück – oder lehnt mit Begründung ab. Es prüft auch zu den Daten genannte
Zahlen: verifiziert oder unverifiziert mit Begründung und genau der einen
Frage, die den Sachverhalt klärt.

Ein Modell muss nie wieder im Kopf rechnen. Das hilft Claude und Codex, und am
meisten hilft es Open-Source-Modellen: Ein kleines lokales Modell mit Ollama,
llama.cpp, vLLM oder LM Studio muss nur noch das Tool auswählen und die Antwort
ablesen. ADA ist ein Python-Paket, ein Kommandozeilenwerkzeug und eine Sammlung
von Tool-Definitionen, die jedes Modell mit Function Calling nutzen kann.

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## Einem Sprachmodell einen Mathe-Arm geben

**Mit einem lokalen Modell chatten.** Wenn [Ollama](https://ollama.com) läuft:

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

Das Modell (1,4 GB auf vier Prozessorkernen ohne GPU) hat das Tool gewählt; ADA
hat jede Zahl berechnet und gezeigt, wie sie zustande kam. Jeder Tool-Aufruf
und sein Ergebnis werden über der Antwort ausgegeben.

**ADA zu einer App hinzufügen, die MCP-Server unterstützt**: LM Studio, Jan,
Claude Desktop, Cursor, VS Code, Cline und weitere. Tragen Sie dies in deren
`mcp.json` ein:

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Für Open WebUI starten Sie `ada mcp --http` und fügen `http://127.0.0.1:8000/mcp`
als MCP-Server (Streamable HTTP) unter External Tools hinzu.

**In Ihrem eigenen Code** führt `ada.chat.chat(question, "penguins.csv", model=...)`
die gesamte Schleife aus, oder Sie übergeben dem Modell `tools.definitions()`
und führen seine Aufrufe mit `tools.run` aus:

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

[ADA als Mathe-Tool eines Sprachmodells](docs/llm-tools.md) beschreibt die
Einrichtung für jede App, welche lokalen Modelle funktionieren, Schleifen mit
der Anthropic-API, LangChain und LangGraph sowie das Format der Rückgabewerte.

## Eine Zahl prüfen

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` bedeutet: diese Zahl, aus diesen Zeilen, durch diese Berechnung,
unter den aufgeführten Annahmen. `unverified` heißt nicht falsch: Nur der Grund
`failed_check` besagt, dass die Daten eine andere Zahl liefern. `--json` gibt
den vollständigen Datensatz zurück, und `ada.check_claim(...)` tut dasselbe in
Python. Siehe [Aussagen prüfen](docs/reference/claims.md) für die Gründe,
Intervalle und Einheiten.

## Exakt rechnen

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()` und das Tool `ada_compute` werten einen
Ausdruck mit exakten Brüchen und ganzen Zahlen aus, schreiben jeden Schritt mit
den kombinierten Werten auf und nennen jede verwendete Konvention (-2^2 ist -4).
Ein mehrdeutiger Ausdruck wird unter Angabe beider Werte abgelehnt, ebenso
alles, was keine reelle Zahl ist. Ein Modell schreibt den Ausdruck und liest das
Ergebnis ab, statt selbst Ziffern zu übertragen. Siehe
[Exakte Arithmetik](docs/reference/compute.md).

Wird eine Gleichung angegeben, löst derselbe Befehl bzw. dasselbe Tool sie:
lineare Gleichungen und Gleichungssysteme mit einbuchstabigen Unbekannten,
Polynomgleichungen in einer Unbekannten sowie polynomiale Gleichungssysteme mit
endlich vielen Lösungen – wobei Brüche exakt erhalten bleiben, Werte mit
Division durch null ausgeschlossen werden und jede Lösung im letzten Schritt
geprüft wird. `x^2 - 3x + 1 = 0` ergibt (3 - sqrt(5))/2 und (3 + sqrt(5))/2,
und `x*y = 6; x + y = 5` ergibt x = 2, y = 3 oder x = 3, y = 2; ein Wert ohne
exakte Form wird mit einem Intervall ausgegeben, in dem er liegt. Eine Formel
wird nach einer ihrer Variablen umgestellt: `solve h = v*t - g*t^2/2 for t`
ergibt t = (v ± sqrt(-2g*h + v^2))/g mit den nötigen Bedingungen (g ≠ 0 und
der Term unter der Wurzel nicht negativ). Siehe
[Algebra](docs/reference/algebra.md).

`ada.check_arithmetic(text)` prüft jede Gleichung in einem ausgearbeiteten
Lösungsweg, sodass ein Modell in eigenen Worten argumentieren kann und auf
jeden Rechenfehler samt richtigem Wert hingewiesen wird. Es liest Klartext sowie
das in Wettbewerbsaufgaben übliche LaTeX (`\frac{14}{3}`, `\sqrt{27} =
3\sqrt{3}`, `\binom{6}{2}`). Bei dreizehn kleinen lokalen Modellen auf GSM8K
und GSM-Hard korrigierte die Prüfung 167 falsche Antworten zu richtigen und
verschlechterte 5 richtige Antworten zu falschen. Bei großen Zahlen schneidet
ein Modell, das das Problem als Gleichungen für ADA formuliert, noch besser ab:
llama3.2:3b löst auf diese Weise 195 von 300 GSM-Hard-Aufgaben richtig,
gegenüber 86 allein ([Benchmarks](benchmarks/README.md)).

## Eine Antwort berechnen oder einen Ordner abbilden

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` fragt, was die Analyse herausfinden soll, was eine Zeile darstellt
und welche Entscheidungen ADA sonst standardmäßig treffen würde, jeweils mit
vorgeschlagener Antwort; `ada ask` und `ada claim` übernehmen die bearbeitete
Datei. Wenn eine Antwort auf einer solchen Entscheidung beruht – etwa dem
Ausschließen von World- und Regionszeilen aus einem Durchschnitt –, nennt ADA
diese, und `--decide` wählt die Alternative
([Entscheidungen](docs/reference/decisions.md)). Eine Frage oder Aussage zu
einem Ordner wird aus der passenden Datei beantwortet oder aus zwei Dateien,
die über eine Verknüpfung verbunden sind, bei der ADA sicher ist. Eine Frage,
die ADA nicht beantworten kann, wird mit Begründung abgelehnt. Siehe
[ADA fragen](docs/reference/ask-ada.md) und
[Einen Ordner mit Tabellen lesen](docs/reference/folder.md).

Vor der Antwort meldet ADA, welche Zeilen ausgeschlossen wurden und warum,
zählt jedes Subjekt nur einmal, wenn mehrere Zeilen zu einem gehören, weist
darauf hin, wenn Gruppen einen Gesamtwert umkehren, summiert die Zählspalte
einer Häufigkeitstabelle auf und nennt bei zu dünner Datenlage eine Begründung
statt einer Zahl.

`ada analyze data.csv` wirft einen ersten Blick auf jede Tabelle: Probleme in
den Daten, welche Gruppen sich unterscheiden, was womit zusammenhängt und
Veränderungen über die Zeit – jeweils mit zugehöriger Berechnung.

## Verwendung in Claude Code oder Codex

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

Es lässt sich auch als Plugin installieren
([Anleitung](plugins/automated-data-analyst/README.md)). Der
[Skill](ada/skills/ada/SKILL.md) weist den Assistenten an, ADA die Arithmetik
übernehmen zu lassen, jede genannte Zahl mit `ada claim` zu prüfen und bei
Mehrdeutigkeit die Frage von ADA an Sie weiterzugeben, statt selbst eine
Interpretation zu wählen.

## Was es noch nicht kann

Zahlen, die einen Join über drei Dateien erfordern, viele freie Formulierungen
(„horsepower“ für `hp`, Steigungen, mehrere Zahlen in einer einzigen Aussage)
sowie manche Jahresspalten, die als Zahlen statt als Daten interpretiert werden.
Diese werden mit Begründung als unverifiziert zurückgegeben oder abgelehnt.
Siehe [Noch nicht abgedeckt](docs/reference/claims.md#not-covered-yet).

## Fortschritt

73 Testfälle auf 20 öffentlichen Datensätzen, wobei jeder Erwartungswert separat
mit pandas, SciPy und statsmodels berechnet wurde; ein Fünftel der Fälle jedes
Datensatzes sind Holdout-Fälle, die nur bewertet werden
([Details](results/verification/README.md)).

| | ADA 0.5.0 | Aktuell |
|---|---|---|
| Dev-Fälle | 9/58 | 50/58 |
| Holdout-Fälle | 0/15 | 14/15 |
| Falsche Urteile bei Aussagen | | 0/35 |
| Wahre Aussagen verifiziert | 0/25 | 23/25 |
| Falsche Aussagen erkannt | 0/7 | 6/7 |

Jede Änderung wird zudem in Runden neuer öffentlicher Daten bewertet – jeweils
sechs Datensätze von Statistikämtern, Stadtportalen und Forschungsprojekten,
mit Aussagen im Stil realer Berichte; der Pull Request nennt die Ergebnisse.

Dies ist ein persönliches Projekt. Alle Meinungen sind meine eigenen und
repräsentieren nicht meinen Arbeitgeber.
## ADA Lab

Der Forschungs-Workflow (Tabellen, Abbildungen und ein Methodenentwurf für
ein Paper aus einer `study.yml`), der Modellierungsmodus (`ada model`) und
die Browser-App befinden sich in
[ADA Lab](https://github.com/saineshnakra/ada-lab): `pip install ada-lab`.
Nach der Installation laufen auch `ada init`, `ada build`, `ada model` und
`ada app` direkt über den Befehl `ada`.

## Mehr

[Gesamte Dokumentation](docs/README.md) · [Mitwirken](CONTRIBUTING.md) ·
[Danksagungen](docs/credits.md) · [Zitieren](CITATION.cff) · MIT-[Lizenz](LICENSE)
