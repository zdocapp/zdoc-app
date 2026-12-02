# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent: Von Kursmaterialien zu belegten Notizen, Probeprüfungen und Schwachstellen-Training" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="Kursmaterialien in belegte Lernnotizen verwandeln. Probeprüfungen rund um Prüfungsschwerpunkte generieren. Fehler und Schwachstellen verfolgen, um die nächste Wiederholung gezielter zu gestalten." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
</picture>

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](pyproject.toml)
[![LangGraph](https://img.shields.io/badge/LangGraph-%E6%99%BA%E8%83%BD%E5%B7%A5%E4%BD%9C%E6%B5%81-286B59?style=flat-square)](docs/architecture.md)
[![PostgreSQL + pgvector](https://img.shields.io/badge/PostgreSQL-pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docs/local-postgres.md)
[![FastAPI](https://img.shields.io/badge/FastAPI-%E6%8E%A5%E5%8F%A3%E6%9C%8D%E5%8A%A1-009688?style=flat-square&logo=fastapi&logoColor=white)](src/final_review/api.py)
[![Docker Compose](https://img.shields.io/badge/Docker-%E5%AE%B9%E5%99%A8%E9%83%A8%E7%BD%B2-2496ED?style=flat-square&logo=docker&logoColor=white)](compose.yaml)

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](README.md) |
[English](https://zdoc.app/en/lucianwhy/final-review) |
[Deutsch](https://zdoc.app/de/lucianwhy/final-review) |
[Español](https://zdoc.app/es/lucianwhy/final-review) |
[français](https://zdoc.app/fr/lucianwhy/final-review) |
[日本語](https://zdoc.app/ja/lucianwhy/final-review) |
[한국어](https://zdoc.app/ko/lucianwhy/final-review) |
[Português](https://zdoc.app/pt/lucianwhy/final-review) |
[Русский](https://zdoc.app/ru/lucianwhy/final-review)

<sub>Weitere Sprachen werden automatisch übersetzt über zdoc bereitgestellt.</sub>

[Schnellstart](#快速启动) · [Funktionen & Umsetzung](#能力与实现) · [Anwendungsbeispiel](#跑通一次复习) · [Tests](#测试) · [Architektur](docs/architecture.md)

Ein Prüfungsvorbereitungs-Agent-Backend auf Basis von **LangChain + LangGraph + PostgreSQL/pgvector**. Kann eigenständig betrieben oder als Agent-Modul in ein Lernsystem eingebunden werden.

Es nimmt Kursmaterialien entgegen und übernimmt Materialimport, quellenbasierte Fragen & Antworten, Probeklausur-Generierung, Antwortbewertung sowie Schwachstellen-Feedback. Die ursprüngliche [SKILL.md](SKILL.md) bleibt als Fachspezifikation erhalten; [policy.py](src/final_review/policy.py) und der Workflow setzen die zentralen Regeln als Code um.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="Tech-Stack: Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## Funktionen & Umsetzung

| Funktion | Umsetzung |
| --- | --- |
| Materialverarbeitung | PDF/DOCX über MarkItDown; PPT/PPTX behalten nativen Text und werden seitenweise in PDF konvertiert sowie als Bilder für ergänzende chinesisch-englische OCR gerendert; ältere DOC-Dateien über LibreOffice; PNG/JPG/WebP über OCR; danach Bereinigung, Chunking, Embedding und transaktionaler Import |
| RAG | Kurs-/Kapitelfilterung → PostgreSQL/pgvector-Abruf → Relevanzschwelle → gewichtetes Re-Ranking nach Aufgabenquelle |
| Authentifizierung & Isolation | FastAPI-verwaltete Argon2id-Passwörter, HttpOnly-Session-Cookies; alle Geschäftsabfragen an die `user_id` der Session gebunden |
| Tool Calling | Das Modell ruft `search_course_material` auf, führt tatsächlich den LangChain Retriever aus und empfängt `ToolMessage`; maximal zwei Runden |
| Strukturierte Ausgabe | ChatModel + PromptTemplate + Pydantic, begrenzte Wiederholungen bei Strukturfehlern |
| Workflow | LangGraph `StateGraph`, bedingtes Routing, Evidenzprüfungs-Schleife, Unterbrechung für menschliche Eingabe |
| Lernstrategie | Priorisierung echter Prüfungsaufgaben; 1–6 Aufgaben pro Wissenspunkt; Prüfung von Aufgabentyp und -anzahl; Erhalt der Punktebewertung und Erläuterung |
| Feedback-Schleife | Fragengenerierung → Benutzerantwort → Bewertung → Aktualisierung der Sitzungs-Schwachstellen → Priorisierung in der nächsten Runde |
| Wiederherstellung | Benutzerdefinierter PostgreSQL Checkpointer speichert Graph-Zustand, Eltern-Checkpoint und ausstehende Schreibvorgänge (`pending writes`) |
| Notizen-Review | Entwürfe in „Meine Notizen“ wiederfinden, Markdown und Quellenangaben nach Prüfungspunkt bearbeiten, Diff-Vorschau, Bestätigung zur Archivierung und unveränderliche Versionshistorie; siehe [Notizen bearbeiten und bestätigen](docs/note-review.md) |
| Offizielle Klausurentwürfe | Hintergrundgenerierung nach Konfigurationsbestätigung, Prüfung von Aufgabentyp/Punktzahl/Quellen und frageweise Überprüfung; Persistierung von Quiz-/Question-Revisions, Auffinden und Vorschau von Antworten und Quellen im ursprünglichen Chat sowie unter „Probeprüfungen“; siehe [Generierung von Klausurentwürfen](docs/quiz-draft-generation.md) |
| Klausurbearbeitung & offizielle Bearbeitung | Entwurfsbearbeitung, semantische Prüfung, Bestätigung und zwei Druckversionen; Online-Bearbeitung ab bestätigter Version, Bewertung, Einzelansicht pro Frage und Nachfragen. Lokale Abnahme: alle 350 Backend-Tests bestanden, isoliertes PostgreSQL 12 bestanden, Browser 43 bestanden; siehe [M3-Entwicklungsbericht](docs/m3-development-report-2026-10-12.md) |
| Fehleraufgaben-Verwaltung (M4 Runde 1) | Automatische Erstellung rückverfolgbarer Fehleraufgaben bei offizieller Bewertung; kombinierte Filterung nach Kurs, Prüfung, Kapitel, Wissenspunkt, Aufgabentyp und Beherrschungsstatus, manuelle Markierung und Erstellung protokollierter Einzelwiederholungen; siehe [Entwicklungsbericht & manuelle Abnahmeliste](docs/m4-round1-development-report-2026-10-21.md). Bericht und Planung stehen für die weitere Entwicklung noch aus. |
| Auslieferung | FastAPI `/docs`, JSON-Antworten, Markdown-Export mit getrennten Aufgaben und Lösungen, Docker Compose |

Die tatsächlichen Verifizierungsergebnisse von M3 finden sich im [vollständigen Abnahmebericht](docs/m3-acceptance-2026-10-12.md); Informationen zum lokalen Start und zur End-to-End-Prüfung stehen im [M3-Betriebshandbuch](docs/m3-local-runbook.md), die Reihenfolge zum Selbststudium des Quellcodes im [M3-Lernpfad](docs/m3-source-learning-route.md).

```mermaid
flowchart TD
    A[Material-Upload] --> B[MarkItDown / Bereinigung / Chunking]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[Benutzeranfrage] --> E[Intent-Routing]
    E -->|Aufgabengenerierung| F[Prüfungsinfo-Bestätigung / interrupt]
    E -->|Q&A| G[Modell ruft Material-Suchtool auf]
    F --> G
    C --> G
    G --> H[Q&A / Wissenspunkte & Aufgabengenerierung]
    H --> I[Quellen- & Inhaltsprüfung]
    I -->|Fehlgeschlagen & Wiederholungsguthaben vorhanden| G
    I -->|Q&A bestanden| J[Antwort mit Quellen zurückgeben]
    I -->|Aufgabengenerierung bestanden| K[Auf Antwort warten / interrupt]
    K --> L[Bewertung → Schwachstellen aktualisieren]
    L --> M[Erläuterung & Lernempfehlung zurückgeben]
    L -.Status in nächster Runde lesen.-> H
```

Es gibt nur einen `FinalReviewAgent`; die übrigen Schritte im Diagramm sind deterministische Knoten oder Modellaufrufe. Konkrete Abwägungen siehe [Architekturbeschreibung](docs/architecture.md).

## Schnellstart

Die Kurs- und Prüfungs-Workbench erfordert Python 3.11+, [uv](https://docs.astral.sh/uv/) sowie Docker (oder lokales PostgreSQL + pgvector). Für KI-gestützte Material-Q&A und -Generierung werden zusätzlich ein Chat-Modell mit Tool-Calling-Unterstützung und ein Embedding-Modell benötigt; beide Modelle können von unterschiedlichen OpenAI-kompatiblen Anbietern stammen.

Für die lokale Verarbeitung von PPT/PPTX/DOC muss LibreOffice installiert sein; für das Rendering von PPT-Seiten `pdftoppm` aus Poppler; für Bild-OCR Tesseract mit den Sprachpaketen `chi_sim` und `eng`. Beim Start des Agents über Docker Compose sind diese Abhängigkeiten bereits im Image enthalten. Fehlen Tools oder Sprachpakete, zeigt der Upload einen eindeutigen Fehlergrund an. PPT-Dateien werden bis maximal 80 Seiten verarbeitet, wobei Suchergebnisse die Folienposition beibehalten.

Das visuelle Verständnis von PPT/PPTX wird über `MATERIAL_VISION_ENABLED=true` aktiviert. `MATERIAL_VISION_MODEL_ID` wählt eine vorhandene Anbieter-ID aus `CHAT_MODELS`; `MATERIAL_VISION_MODEL` legt das für dieses Konto verfügbare Vision-Modell fest, z. B. [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus). Diese Einstellungen betreffen nur die Materialverarbeitung und ändern das Chat-Modell nicht. Der Worker nummeriert nativen Text, Dozentennotizen und Originalseitenbilder getrennt, strukturiert Wissensblöcke seitenweise mit gebundenen Quellenauszügen und prüft jeden Block gegen die Evidenz; lokale OCR liefert nur ergänzende Hinweise und darf nicht als primärer Fakt verwendet oder direkt importiert werden. Nur bestandene Blöcke werden indexiert; muss ein Block noch geprüft werden, bleiben andere bestandene Inhalte derselben Seite erhalten, die Seite wird als „teilweise bestanden“ markiert und die Vorschau listet Status, Quelltyp und Probleme jedes Blocks auf. Unklarheiten aus der Strukturierungsphase müssen in der Prüfungsphase eindeutig ausgeräumt werden; Inhaltsverzeichnisse durchlaufen eine separate Navigationsprüfung und nehmen nicht an der Suche teil. Die finalen Chunks sind reiner Text unter Beibehaltung gültiger Codesymbole. Beim Deaktivieren wird die ältere Extraktionspipeline genutzt, und die Vorschau weist ausdrücklich darauf hin, dass keine visuelle Prüfung stattgefunden hat.

Das Timeout pro Modellanfrage wird durch `MATERIAL_VISION_TIMEOUT` gesteuert, die Reparaturversuche durch `MATERIAL_VISION_REPAIRS`, und pro Dokument werden maximal `MATERIAL_VISION_CONCURRENCY` Seiten gleichzeitig verarbeitet (1–4). Der seitenbasierte Cache liegt im Verzeichnis `.analysis` mit demselben Namen wie die hochgeladene Originaldatei; Änderungen an Modell, Prompt oder Quelle machen den Cache ungültig. Bereits geprüfte Seiten können bei Fehlversuchen wiederverwendet werden; bei fehlendem Guthaben oder nicht erreichbarem Kanal schlägt der Vorgang eindeutig fehl, ohne auf rohes OCR zurückzufallen.

Alte Materialien ändern sich nicht automatisch. Mit `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` lassen sich Kandidatenseiten prüfen; Kandidaten liegen unter `.analysis/candidate.json`, und eine Teilprüfung wird nicht veröffentlicht. Für einen vollständigen Neuaufbau verwenden Sie `--publish`: Nach Abschluss von Prüfung und Embedding wird der Index transaktional ersetzt, während die alte Version bis dahin erhalten bleibt; zu prüfende Wissensblöcke werden von der Suche ausgeschlossen, historische Zitatfragmente separat aufbewahrt. Für den Stapel-Neuaufbau nutzen Sie `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`. Führen Sie diese Befehle aus dem Projektstammverzeichnis aus und starten Sie anschließend den Material-Worker und das Backend neu, damit der neue Ablauf und der Endpunkt für Originalseiten-Vorschauen aktiv werden.

Falls die Tools nicht im `PATH` des Workers liegen, können Sie in der `.env` des Projekts die absoluten Pfade zu den ausführbaren Dateien konfigurieren: `POPPLER_EXECUTABLE` (`pdftoppm`), `LIBREOFFICE_EXECUTABLE` (`soffice`), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX` verweist auf das Verzeichnis mit `chi_sim.traineddata` und `eng.traineddata`. Unter Windows empfiehlt sich `/`; explizite Konfigurationen haben Vorrang vor `PATH`, und ungültige Angaben melden das jeweilige Konfigurationsfeld. Starten Sie nach Änderungen den Materialverarbeitungs-Worker aus dem Projektstammverzeichnis neu und klicken Sie bei fehlgeschlagenen Materialien auf „Wiederholen“. Erneute Uploads mit gleichem Namen und identischem Inhalt verwenden das vorhandene Material wieder und starten fehlgeschlagene Aufgaben nicht automatisch neu.

```powershell
uv sync --frozen
Copy-Item .env.example .env
# 编辑 .env，填入 POSTGRES_PASSWORD 和 DATABASE_URL；使用 AI 功能时再配置模型
docker compose up -d postgres
uv run python -m final_review.migrations
uv run uvicorn final_review.api:create_app --factory --host 127.0.0.1 --port 8080 --workers 1
# 在另一个终端启动资料处理 worker
uv run python -m final_review.material_jobs
# 在第三个终端启动笔记生成 worker
uv run python -m final_review.note_jobs
# 在独立终端启动正式试卷生成 worker（使用用户选择的聊天模型）
uv run python -m final_review.quiz_jobs
# 首次使用 PDF 导出先安装 Chromium
uv run playwright install chromium
# 在第四个终端启动笔记导出 worker（无需模型 Key）
uv run python -m final_review.export_jobs
```

Öffnen Sie die [API-Dokumentation](http://127.0.0.1:8080/docs). Der Migrationsbefehl liest `DATABASE_URL` aus `.env`, sodass auch bestehende Datenbanken aktualisiert werden; in Compose führt der Agent Migrationen beim Start automatisch aus. Details siehe [Lokale PostgreSQL-Bereitstellung](docs/local-postgres.md).

Vollständiger Docker-Start:

```powershell
docker compose up --build -d
```

Die Datenbank schreibt in ein benanntes Compose-Volume. Standardmäßig werden nur lokale Ports gemappt. Die aktuelle Implementierung verwendet eine Einzelprozess-Sitzungssperre: **belassen Sie `--workers 1` und betreiben Sie keine mehreren Backend-Instanzen**.

Der Datei-Upload `POST /knowledge/upload` speichert die Originaldatei und gibt sofort `202`, `job_id` und `document_id` zurück. Ein separater Worker übernimmt Parsing/OCR, Bereinigung und Indexierung; der Fortschritt lässt sich über `GET /api/courses/{course_id}/material-jobs/{job_id}` abfragen und nach Fehlern über `POST .../retry` erneut einreihen. Identische Uploads können `Idempotency-Key` mitführen, um doppelte Einträge zu verhindern. Der direkte Markdown-Import unter `/knowledge/ingest` läuft weiterhin synchron.

Beim Generieren von Notizen im KI-Chat muss der Benutzer mindestens ein durchsuchbares Material aus dem aktuellen Kurs ausdrücklich auswählen (Einzel-, Mehrfach- oder Gesamtauswahl); Schreibvorgaben können leer bleiben. Notizen beziehen Belege ausschließlich aus den gewählten Materialien und behalten für jeden Punkt das Quellenfragment bei. Wird ein bestimmtes Kapitel verlangt, das in den ausgewählten Materialien nicht vorkommt, fordert das System zur Anpassung der Materialien oder Vorgaben auf und füllt nicht mit anderen Kapiteln auf.
Falls das Notizmodell gelegentlich nicht im strukturierten Format antwortet, wiederholt das System den Versuch innerhalb derselben Aufgabe; schlägt die Modellantwort oder Quellenprüfung eines Stapels weiterhin fehl, erzeugt dieser Stapel einen Entwurf aus wortwörtlichen Auszügen der gewählten Materialien und kennzeichnet dies im Titel sowie in der Chat-Antwort als „Materialauszug“. Nur wenn die gewählten Materialien keinerlei nutzbare Textfragmente enthalten, können keine Notizen daraus erstellt werden.
Chat-Eingaben werden zunächst vom aktuell gewählten Modell im Backend hinsichtlich ihrer Absicht klassifiziert; Anfragen nach Lernzetteln oder Klausur-Kurznotizen führen in die Notizkonfiguration, normale Fragen bleiben im Chat, und unklare Anfragen bitten zunächst um Klärung. Wartende oder laufende Notizaufträge lassen sich über die Schaltfläche „Generierung abbrechen“ neben dem Status oder den Befehl „Generierung abbrechen“ stoppen; ein laufender Modellaufruf kann noch bis zum Ende des aktuellen Stapels weiterlaufen, nach erfolgreichem Abbruch wird jedoch kein Entwurf veröffentlicht. Befindet sich der Entwurf bereits in der abschließenden Speicherphase, weist der Abbruch darauf hin, den Abschluss abzuwarten.
Die Materialauswahl für Notizen unterstützt Drag-and-drop sowie Klick-Upload. Neue Dateien dort werden standardmäßig als „Externer Upload“ markiert, Titel ist der Dateiname, Kapitel ist optional; die bestehende Quellenauswahl unter „Meine Materialien“ bleibt unverändert. Nach Abschluss der Verarbeitung und Indexierung wird die Datei automatisch ausgewählt, der Benutzer muss aber weiterhin auf „Notizen generieren“ klicken. Innerhalb desselben Benutzers und Kurses wird ein Material nur dann wiederverwendet, wenn Dateiname und Originalinhalt identisch sind; unterschiedliche Namen bei gleichem Inhalt oder gleiche Namen bei unterschiedlichem Inhalt bleiben getrennte Materialien. Ausgewählte Dateien, die noch verarbeitet werden oder fehlgeschlagen sind, müssen abgewartet, wiederholt oder entfernt werden und werden nicht stillschweigend ignoriert.
Das Chat-Eingabefeld unterstützt direktes Hineinziehen einer oder mehrerer Dateien sowie Mehrfachauswahl über „+“; Dateien werden automatisch in den aktuellen Kurs hochgeladen. Das Eingabefeld zeigt Dateinamen und Verarbeitungsstatus an; nach Abschluss können die Dateien zusammen mit einer Frage gesendet oder für Notizen genutzt werden; das Entfernen eines Anhangs hebt nur die aktuelle Auswahl auf, das Material verbleibt in „Meine Materialien“. Normale Q&A verwenden den bereinigten Text der aktuellen Anhänge (maximal 12.000 Zeichen pro Datei, insgesamt maximal 60.000 Zeichen; bei Überschreitung wird deutlich markiert, dass nur der Anfangsteil bereitgestellt wird).
Die Notizkonfiguration erfolgt in einem separaten Modal, ohne die Position des Chat-Eingabefelds zu verändern; für den Notiztyp wird dasselbe Auswahlmenü wie auf der Seite genutzt. Vor der Generierung kann die Konfiguration abgebrochen werden; der Abbruchhinweis bleibt im Chat erhalten, der alte Notizauftrag kann nicht fortgesetzt werden, und der Benutzer kann im selben Chat neu starten.

| Konfiguration | Bedeutung |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | Chat-Modell, muss Tool Calling unterstützen |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | Timeout je Modellanfrage des Notiz-Workers (Standard: 120 s) und zugrunde liegende Wiederholungen (Standard: 1); unabhängig von `MODEL_TIMEOUT` des Web-Chats |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | Ausgabebudget je Aufruf (Standard: 16384 Tokens), Stapelgröße für objektive Aufgaben (Standard: 5) und schriftliche Aufgaben (Standard: 2); offizielle Klausuren maximal 100 Aufgaben |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | Timeout je Modellanfrage für offizielle Klausuren (Standard: 120 s) und begrenztes Reparaturbudget (Standard: 2); stapelweise Generierung mit Speicherung geprüfter Fortschritte, Fortsetzung nach Fehlern möglich |
| EXPORTS_DIR | Privates Exportverzeichnis (Standard: `exports`); Backend und Export-Worker müssen auf dasselbe Verzeichnis zeigen, darf nicht als statisches Verzeichnis freigegeben werden |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | Optionale absolute Pfade zu Konvertern; standardmäßig werden die mit den Abhängigkeiten installierten Pandoc und Playwright Chromium genutzt |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Embedding-Anbieter |
| EMBEDDING_DIMENSIONS | Muss mit der tatsächlichen Dimension übereinstimmen; der Anbieter-Endpunkt muss den Parameter `dimensions` akzeptieren |
| DATABASE_URL | Lokale PostgreSQL-Verbindungszeichenfolge |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | HTTPS-Cookie-Schalter / Session-Gültigkeitsdauer (Standard: 30 Tage) |
| API_TOKEN | Optionales Bearer-Token; für gemeinsam genutzte Deployments konfigurieren |
| TOP_K / RETRIEVAL_CANDIDATES | Finale Kontextanzahl / initiale Abrufanzahl, Standard: 5 / 20 |
| MIN_SIMILARITY / MAX_REPAIRS | Relevanzschwelle / maximale Reparaturversuche bei Prüfung, Standard: 0.25 / 1 |

Beim Start wird die Embedding-Konfiguration in der Datenbank überprüft. Bei Wechsel von Modell, Dimension oder Anbieter-URL sollte eine neue Datenbank zum Neuimport verwendet werden, um eine Vermischung von Vektorräumen zu vermeiden.

## Einen Lernzyklus durchlaufen

```powershell
uv run python examples/demo.py
```

Das Beispiel lädt [Lehrmaterial](examples/course.md) hoch, führt Q&A sowie Aufgabengenerierung aus und nimmt anschließend Antworten im Terminal entgegen, um Feedback zu liefern. Das Lehrmaterial ist ein **KI-ergänztes Beispiel** und wird nicht fälschlich als echtes Unterrichtsmaterial ausgegeben. Das Skript nutzt das echte Backend und Modell; bei aktiviertem `API_TOKEN` muss dieses auch in der Skriptumgebung gesetzt sein.

Manuelle Demo unter `/docs`:

1. `POST /knowledge/ingest` zum Hochladen von Markdown; oder `/knowledge/upload` zum Hochladen einer Datei.
2. `POST /agent/invoke` für Q&A oder Aufgabengenerierung.
3. Bei Rückgabe von `needs_input` die Prüfungsinformationen über `/agent/resume` übermitteln.
4. Bei Rückgabe von `awaiting_answers` alle Antworten über `/assessment/evaluate` einreichen.
5. `GET /agent/export` exportiert Markdown, mit allen Aufgaben vorangestellt und Antworten samt Erläuterungen gesammelt am Ende.

Anfrage zum Materialimport:

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

Anfrage zur Aufgabengenerierung:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "intent": "quiz",
  "message": "围绕 TCP 三次握手出题，重点练习原因分析",
  "chapter": "TCP",
  "exam_profile": {
    "question_types": ["short_answer", "fill_blank"],
    "emphasis": ["三次握手"],
    "excluded_topics": []
  }
}
```

`intent` unterstützt `auto` / `ask` / `quiz`. Wird `exam_profile` nicht angegeben, pausiert der Ablauf und wartet auf Bestätigung durch den Benutzer. Nachfolgende Aufrufe derselben Sitzung übernehmen die bestätigten Angaben oder können explizit neue übergeben.

Antwort-Anfrage:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

Die Schlüssel von `answers` müssen alle Aufgaben-IDs der aktuellen Runde abdecken. IDs sind je Runde unabhängig, sodass alte Antworten nicht versehentlich auf neue Aufgaben angewendet werden. Die Bewertungsantwort enthält `assessment.score`, Feedback je Aufgabe, Musterlösungen, `weak_points` und `suggestions`. Ein erneuter Versuch mit denselben Antworten in derselben Runde liefert direkt das vorhandene Ergebnis zurück.

| Endpunkt | Zweck |
| --- | --- |
| GET /health | Prozess-Lebenszeichenprüfung; sagt nichts über die Modellverfügbarkeit aus |
| POST /knowledge/ingest | Markdown-Import |
| POST /knowledge/upload | Dateikonvertierung und -import |
| POST /agent/invoke | Startet eine Q&A- oder Bewertungsrunde |
| POST /agent/resume | Ergänzt Prüfungsinformationen, setzt Unterbrechung fort |
| POST /assessment/evaluate | Reicht vollständige Antworten ein, bewertet und gibt Feedback |
| GET /agent/session?course_id=...&session_id=... | Liest den öffentlichen Zustand aus |
| POST /agent/recover?course_id=...&session_id=... | Stellt nach Störungen unvollendete Knoten wieder her |
| GET /agent/export?course_id=...&session_id=... | Exportiert das Ergebnis als Markdown |

Während auf Antworten gewartet wird, werden weder Musterlösungen noch Bewertungsregeln oder lösungshaltige Materialtexte zurückgegeben. Unbekannte Sitzungen liefern `404`, falsche Reihenfolgen `409`, ungültige Eingaben `422` und Modell-/Datenbankfehler `502`/`503`.

## Tests

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

Die Standardtests nutzen einen expliziten Test-Adapter und benötigen keinen Modell-Key. Sie decken reale LangGraph- und LangChain-Anfragekodierung/-dekodierung ab, stellen jedoch keine Bewertung der Modellgenauigkeit dar.

Informationen zur Evaluation mit echten Modellen siehe [eval/README.md](eval/README.md). Genauigkeits- oder Retrieval-Steigerungswerte werden nicht vorab eingetragen.

## Umfang & Einschränkungen

- Einzelprozess-Backend; Benutzer registrieren sich per E-Mail und Passwort, Daten werden nach der vom Backend aus der gültigen Session bezogenen `user_id` isoliert. Schwachstellen akkumulieren innerhalb derselben `session_id`.
- Die Suche nutzt exakte Kosinusberechnung in der Datenbank, kein HNSW, kein Hybrid-Retrieval und keinen trainierten Reranker. Quellengewichte und Schwellenwerte sind Heuristiken und müssen mit realen Kursdaten kalibriert werden.
- Der Abgleich von Zitat-ID/Originaltext ist deterministisch, die semantische Unterstützung wird vom Modell gegengeprüft. Modellprüfung, Aufgabengenerierung und Bewertung können weiterhin Fehler enthalten und ersetzen weder formale Beweise noch verbindliche Prüfungsnoten.
- Kleinere Korpora nutzen Zeichen-Chunking, leichte Bereinigung und Chunk-Deduplizierung. Gescannte Dokumente durchlaufen zunächst OCR; komplexe Formeln und Layouts sollten stichprobenartig geprüft werden.
- Abgeschlossene Schritte sind wiederherstellbar; fehlgeschlagene Knoten können Modellaufrufe wiederholen und Kosten verursachen. Verteilte Sperren, automatische Checkpoint-Bereinigung und eine Abbruch-Schnittstelle fehlen noch.
- Das Backend gibt JSON/Markdown aus; die vollständige HTML-Interaktionsspezifikation verbleibt im Skill, ein HTML-Seitengenerator existiert im aktuellen Backend nicht.

## Repository-Struktur

```text
src/final_review/
  agent.py          # 图、状态、中断、反馈闭环
  llm.py            # LangChain 模型、工具循环、结构化输出
  rag.py            # 清洗、Embedding、Retriever、题源重排
  postgres.py       # PostgreSQL 事务、向量查询、按用户隔离的业务记录
  auth.py           # Argon2id 密码与服务端 Session
  checkpoints.py    # LangGraph Checkpointer
  schemas.py        # 请求、证据、知识点、题目、评分模型
  policy.py         # Skill 对应的可执行规则
  api.py            # FastAPI
  rendering.py      # 题答分离 Markdown
tests/              # 工作流、接口、模型协议、真实数据库测试
eval/               # 可运行的真实模型评测
examples/           # 教学资料与端到端演示
docs/               # 架构与取舍
SKILL.md            # 完整领域规范，可继续独立作为 Skill 使用
AGENTS.md           # 仓库长期复习规则
```

Technische Referenzen: [LangGraph Persistenz](https://docs.langchain.com/oss/python/langgraph/persistence), [Menschliche Unterbrechungen](https://docs.langchain.com/oss/python/langgraph/interrupts), [LangChain Modelle](https://docs.langchain.com/oss/python/langchain/models).
