<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness: Autonomes Framework für tiefgehende Finanzanalysen

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="Der FinanceHarness-Stack: Orchestrierung, Fähigkeiten, Tools, Runtime und Modellbereitstellung" width="100%">
  </a>
</p>

## Überblick

**FinanceHarness ist ein autonomes Framework für tiefgehende Finanzanalysen.** Stellen Sie eine Frage; FinanceHarness plant, sammelt Belege, führt die Analyse durch und verfasst einen mit Quellen belegten Bericht.

- **Recherche und Berechnung.** Websuche und -lektüre, Unternehmens- und Marktdaten sowie Bewertung und Risiko, berechnet aus den gesammelten Daten statt geschätzt.
- **Referenz-Verkettung (Reference-chaining).** Die Ausgabe eines Tools speist das nächste per Referenz (`prev:<call_id>.<path>`), sodass aus einer Preisreihe ohne erneutes Abtippen eine Korrelation wird.
- **Schrittweise Offenlegung (Progressive disclosure).** Die Kernschleife bleibt im Prompt; alles andere wartet in einem Katalog und wird bei Bedarf geladen, sodass Breite bis zur Nutzung nichts kostet.
- **Ohne Code erweiterbar.** Eine `SKILL.md`-Datei kombiniert bestehende Tools zu einem wiederverwendbaren Workflow. Einfach ablegen und sie wird erkannt.
- **Fundiert (Grounded).** Jede Zahl lässt sich auf das Tool oder die Quelle zurückverfolgen, aus der sie stammt.

## Erste Schritte

### Voraussetzungen

FinanceHarness benötigt [`uv`](https://docs.astral.sh/uv/):

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Installation

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

In einem Quellcode-Checkout richtet `uv sync` die Umgebung ein und `uv run python main.py ...` (oder `uv run fh ...`) führt dieselbe CLI ohne Installation aus.

### Backbone konfigurieren

Backbones werden nach dem Anbieter oder der Runtime benannt, die sie bereitstellt. Standard ist `gemini` (ein Cloud-Backbone, das nur einen API-Schlüssel erfordert). Konfigurieren Sie das für Ihren Rechner passende Backbone:

| Backbone | Stellt bereit | Infrastruktur | Benötigt |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | Cloud | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | Cloud | `OPENAI_API_KEY` |
| `qwen` | Qwen (Open-Weight) | GPU-Server | einen lokalen vLLM-Stack |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

Wählen Sie pro Lauf ein Backbone mit `--profile NAME`, oder setzen Sie den Standard mit `FH_PROFILE` oder in `providers.json` (siehe unten).

### Konfigurationsdateien

Die Standardwerte sind fest eingebaut; es muss nichts vorhanden sein. Um sie zu ändern, legen Sie die jeweilige Datei in `~/.financeharness/` ab (oder in dem durch `FH_CONFIG_DIR` benannten Verzeichnis). Das funktioniert bei einer installierten Kopie genauso wie bei einem Quellcode-Checkout. Jede Einstellung wird in dieser Reihenfolge gelesen, wobei spätere gewinnen: eingebauter Standard, Datei, Umgebungsvariable.

`providers.json` legt das Standard-Backbone fest und ändert oder ergänzt Profile:

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` legt Ausführungslimits und das Lesen von Seiten fest. Es müssen nur die zu ändernden Schlüssel angegeben werden:

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`: Anzahl der Zeichen einer Seite, die an den Reader gesendet werden. `null` (Standard) skaliert dies auf das Kontextfenster des Readers (`context_window` im Profil, sonst `recovery.context_window`).
- `fetch.sec_user_agent` (oder `FH_SEC_USER_AGENT`): An sec.gov gesendeter User-Agent. Die SEC verlangt von automatisierten Clients einen Namen und eine Kontakt-E-Mail-Adresse.

Eine unbrauchbare `runtime.json` wird als Ganzes ignoriert. Ein ungültiges Profil wird übersprungen; überschreibt es ein eingebautes Profil, bleibt das eingebaute erhalten. In jedem Fall erscheint eine Warnung auf stderr. Die Abschnitte von `runtime.json` und ihre Standardwerte sind die Modelle in [`financeharness/runtime/config.py`](financeharness/runtime/config.py).

### Ausführen

Einmalige Recherche. Der mit Quellen belegte Bericht geht nach stdout, der Fortschritt nach stderr, sodass stdout per Pipe weiterverarbeitet werden kann:

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

Optionen: `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. Der Exit-Code ist `0`, wenn der Agent eine Antwort erzeugt hat, andernfalls `1`.

### Modi

Modi sind Prompt-Varianten über einer konstanten Tool-Registry, sodass ein Wechsel niemals eine Trajektorie unterbricht. Festlegen mit `--mode`.

| Modus | Fokus |
|---|---|
| `auto` | Vollständiges Toolkit; der Agent entscheidet |
| `research` | Web-basierte Tiefenrecherche zuerst |
| `analytical` | Zahlen zuerst: Daten- und Bewertungstools, Web für Kontext |

Ein `-p`-Einzelaufruf nutzt standardmäßig `research`.

## Tools

Sieben Tools sind immer sichtbar; die übrigen liegen in einem Katalog und werden bei Bedarf mit `load_tool` geladen.

| Gruppe | Tools |
|---|---|
| **Web-Recherche** | `search`, `visit`, `compose_citations` |
| **Kern** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **Aktiendaten** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **Marktdaten** | `data_market_rates`, `data_market_indices` |
| **Optionsdaten** | `data_options_chain` |
| **Bewertung** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **Risiko** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **Optionen** | `compute_options_black_scholes`, `compute_options_implied_vol` |

Unternehmens-, Markt- und Optionskettendaten werden über `yfinance` bezogen; Optionskurse sind zeitverzögert und enthalten keine Griechen, die von den Options-Tools berechnet werden. `data_equity_prices` liefert `close` wie gehandelt und `adj_close` dividendenbereinigt. Die Risiko-Tools übernehmen dessen `bars` vollständig, ordnen Zeitreihen nach Datum zu und lesen `adj_close`.

## Mit Skills erweitern

Ein **Skill** ist eine `SKILL.md` (YAML-Frontmatter + Markdown-Body), die bestehende Tools zu einem wiederverwendbaren Workflow orchestriert – ohne Code. Das Modell lädt einen Skill mit `load_skill`, wenn er zur Aufgabe passt. Mitgeliefert:

| Skill | Was er tut |
|---|---|
| `ticker-snapshot` | Schneller strukturierter Überblick über eine Aktie (Identität, Kennzahlen, Kurs/Trend). |
| `dcf-valuation` | Innerer Wert per DCF: Fundamentaldaten → CAPM/WACC → Projektion und Diskontierung. |
| `relative-valuation` | Peer-Median-Multiplikatoren angewendet auf das Unternehmen für eine implizite Spanne. |
| `consensus-check` | Sell-Side-Einschätzung (Kursziele, Schätzungen, Ratings), abgeglichen mit dem Web. |
| `equity-deep-dive` | Der vollständige Workflow: qualitatives Bild + Fundamentaldaten + DCF + Comps + Konsens. |
| `options-pricing` | Optionskette, risikofreier Zinssatz und realisierte Volatilität in Black-Scholes-Preise, Griechen und implizite Volatilität im Vergleich zum Markt. |

Die Erkennung erfolgt mit steigender Priorität: mitgeliefertes `financeharness/skills/` → ein Projekt-`./skills/` → `FH_SKILLS_DIR`. Ein Projekt-Skill überschreibt einen eingebauten Skill gleichen Namens, und ein fehlerhafter Skill wird übersprungen statt einen fatalen Fehler auszulösen.

## HTTP + SSE-Dienst (optional)

Das Paket liefert außerdem einen HTTP+SSE-Dienst für einen Remote-Client oder zur programmatischen Nutzung mit; er ist vollständig von der CLI getrennt:

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## Benchmark

Der **FinanceGym**-Benchmark und das Leaderboard werden unter [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness) gepflegt.

## Zitieren

Wenn Sie *FinanceHarness* hilfreich finden, zitieren Sie bitte unsere Arbeit.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
