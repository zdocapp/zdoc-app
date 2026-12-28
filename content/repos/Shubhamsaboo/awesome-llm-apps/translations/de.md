<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. KI-Agenten, Skills &amp; RAG-Apps. 150.000 GitHub-Sterne."></a>
</h1>

<div align="center">

KI-Agenten, Skills und RAG-Apps erstellt mit Gemini, OpenAI GPT, Claude und Open-Source-Modellen.

**100 % kostenlos und Open Source.** Klonen,&nbsp;ausliefern,&nbsp;verkaufen.

[🚀 Schnellstart](#-quick-start) · [📂 Alle Vorlagen](#-browse-all-templates) · [📖 Tutorials](https://www.theunwindai.com)

</div>

## Ausgewählte Projekte

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live verwandelt deine Stimme in ein bearbeitbares Diagramm"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="Schadensmeldung zur Prüfung durch einen Gutachter erfassen"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="UI-Änderung für einen Pull Request aufzeichnen"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="Einen Skill mit einer überarbeiteten Version vergleichen"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="Pull Requests testen und solche markieren, die ein Review benötigen"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="Beiträge für ein Morgen-Briefing bewerten"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Schnellstart

Installiere den Skill Project Graveyard in deinem Coding-Agenten:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Frag ihn dann: *„Warum bringe ich meine Nebenprojekte nie zu Ende?“*

Oder starte [ExcaliFlow Live](voice_ai_agents/excaliflow_live/) (Node.js 22+). Öffne `http://127.0.0.1:4188`, um sofort zu zeichnen, oder hinterlege `GEMINI_API_KEY` in `.env` für Spracheingabe (API-Nutzung kann Kosten verursachen).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 Jede Woche neue Vorlagen. [Direkt ins Postfach über Unwind AI](https://www.theunwindai.com).

## 📂 Alle Vorlagen durchsuchen

### 🧩 Agent Skills

*Installiere einen Skill mit einem Befehl und nutze ihn in normaler Sprache. [Alle Skills durchsuchen →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Findet aufgegebene Nebenprojekte, warum sie scheiterten und welches sich wiederzubeleben lohnt
*   [👁️ First Reader](agent_skills/first-reader/) - Simuliert Leser beim Durchgehen deines Entwurfs und markiert, wo sie abbrechen
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Markiert Änderungen in einem Diff, die über das erklärte Ziel hinausgehen
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Rekonstruiert anhand der Git-Historie, warum ein Codeabschnitt existiert
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Prüft ein Manifest auf ungepinnte, veraltete und widersprüchliche Pakete
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Führt parallele Worker mit einem stärkeren Modell als Berater aus
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Verwandelt eine Sprachnotiz in ein Briefing, das du vor der Ausführung freigibst
*   [🧾 Notary](agent_skills/notary/) - Zwingt den Agenten, für jede gemeldete Zahl eine prüfbare Quelle anzugeben
*   [📨 Shift Brief](agent_skills/shift-brief/) - Packt Aufgabe und Dateien so zusammen, dass der Agent eines Teammitglieds eigenständig starten kann
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Testet und überarbeitet deine Skills mit Gemini und Google ADK

### 🔌 Coding-Agent-Plugins

*Plugins für Antigravity, Claude Code, Codex und Cursor, die Skills, CLIs und MCP-Server bündeln.*

*   [🎬 Open Capture](plugins/open-capture/) - Zeichnet UI-Änderungen auf und schneidet sie zu Demo-Videos für deinen Pull Request

### 🧰 Eigenständige Apps & Tools

*Web-Apps, Browser-Erweiterungen und Agenten-Playbooks, die du sofort einsetzen kannst.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Zeichnet mit Gemini Live ein bearbeitbares Diagramm, während du sprichst
*   [🪡 Needle](advanced_llm_apps/needle/) - Durchsucht Webseiten nach Bedeutung und hebt den besten Treffer mit TypeSafe Jev hervor
*   [🌀 Ripple](advanced_llm_apps/ripple/) - Findet beim Bearbeiten eines Google Docs mit TypeSafe Jev weitere Stellen, die angepasst werden müssen
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Ersetzt den werbeüberladenen Startbildschirm deines Smart-TVs durch deine eigenen Fotos

### 🌱 Einsteiger-KI-Agenten

*Starte mit einer CSV-Datei oder einem Reiseplan und arbeite dich bis zu Quartalsberichten und öffentlichen Registern vor.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Beantwortet Fragen zu jeder CSV- oder Excel-Datei in natürlicher Sprache
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - Plant Tagesreisen mit OpenAI oder einem lokalen Modell
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Bezahlt Daten pro Aufruf aus der eigenen Wallet, ganz ohne Abos
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Stellt mehreren LLMs dieselbe Frage und kombiniert ihre Antworten
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Recherchiert ein Thema mit mehreren Agenten und erstellt einen Bericht mit Quellen
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - Erlaubt, blockiert oder fordert für jede Agenten-Aktion eine menschliche Freigabe an
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - Verwandelt Raumfotos in einen Renovierungsplan samt Nano-Banana-Pro-Renderings
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Bewertet Signale aus GitHub, arXiv und Hacker News in einem einzigen Digest
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - Recherchiert ein Startup und erstellt eine Investmentanalyse
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Recherchiert einen Markt im Web und empfiehlt eine Strategie
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Überprüft Softwarearchitekturen mit DeepSeek R1 und Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analysiert Budget, Schulden und Ersparnisse und erstellt einen Finanzplan
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Entwirft ein Drehbuch-Exposé und schlägt eine Besetzung vor
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Vergleicht Aktien anhand von Yahoo-Finance-Daten und Unternehmensnachrichten
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Analysiert einen YouTube-Earnings-Call synchron zur Wiedergabe
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Erstellt Ernährungs- und Trainingspläne passend zu deinen Zielen
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - Untersucht, wie Wettbewerber ihre Produkte auf den Markt bringen
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Markiert Betreuungseinrichtungen, deren öffentliche Daten Unstimmigkeiten aufweisen
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Recherchiert, schreibt und redigiert Artikel zu jedem Thema
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Erstellt mit einem Agenten-Team einen Plan für mentale Gesundheit
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Bereitet Hintergründe, Brancheneinblicke und eine Strategie für ein Meeting vor
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Setzt ein Ziel mit EvoAgentX in Code um, prüft ihn und behebt Fehler
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - Erstellt Battle Cards aus aktueller Wettbewerbsrecherche

### ⏰ Always-on-Agenten

*Hintergrundagenten, die nach Zeitplan laufen und melden, was deine Aufmerksamkeit erfordert.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Sendet ein gewichtetes tägliches Briefing an Slack oder per E-Mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Warnt vor Breaking Changes, Sicherheitsupdates und Major-Releases von Abhängigkeiten

### 🤝 Multi-Agenten-Teams

*Mehrere Agenten teilen sich eine Aufgabe, jeder mit seiner eigenen Rolle.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - Zeigt, wie 100 Agenten 20 Worker teilen und ihre Dateien behalten
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Verwandelt Websites von Wettbewerbern in detaillierte Berichte
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Entwickelt ein Spielkonzept mit einem Team aus Design-Spezialisten
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Prüft Verträge und plant Rechtsstrategien, in der Cloud oder lokal
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Sichtet Lebensläufe, entwirft Antworten und plant Vorstellungsgespräche
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - Findet Immobilien, analysiert den Markt und schlägt Optionen vor
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Löst eine Programmieraufgabe anhand eines Fotos und führt den Code aus
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Bewertet eine Landingpage und erstellt eine verbesserte Version
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Plant Flüge, Hotels, Aktivitäten und Budget für eine Reise
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Lässt drei Modelle ein Diff getrennt prüfen und anschließend darüber debattieren
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Klont und testet jede Woche neue PRs deines Repos in OpenBot

### 🔊 Sprach-KI-Agenten

*Agenten, die zuhören, sprechen und teilweise auch über deine Kamera sehen.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Erstellt gesprochene Stadtrundgänge nach Standort und Interessen
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Beantwortet Supportfragen per Sprache aus deinen eigenen Dokumenten
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Nimmt Schadensmeldungen per Sprache entgegen und prüft Schäden per Kamera

### 🪟 Generative UI und agentische Frontends

*Agenten, die während der Arbeit die Oberfläche bauen: Dashboards, Graphen, Komponenten und MCP-Apps.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Erstellt eine MCP-App aus einer Beschreibung und führt sie in einer Sandbox aus
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - Verwandelt Dokumente oder Code in einen interaktiven Wissensgraphen
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - Zeigt zwei Agenten live beim Feilschen um einen Gebrauchtwagen
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Erzeugt shadcn/ui-Komponenten aus einer Beschreibung in Alltagssprache
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Fügt einem Dashboard während des Chats Live-Diagramme und Kennzahlen hinzu
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Bucht simulierte Reisen und betreibt ein Kanban-Board im Chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Zeigt jeden Rechercheschritt als Live-Karte in einem Arbeitsbereich
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Stellt Budget-, Spar- und Schuldenpläne als interaktive Karten dar
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Bietet dir und dem Agenten ein gemeinsam bearbeitbares Kanban-Board

### 🎮 Autonome Spiel-Agenten

*Zwei Agenten, ein Spielbrett und Regeln, die jeden Zug prüfen.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Lässt zwei Agenten gegeneinander Schach spielen, wobei jeder Zug validiert wird
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Lässt zwei verschiedene LLMs Zug um Zug gegeneinander antreten

### 🔗 MCP-KI-Agenten

*Agenten, die über das Model Context Protocol (MCP) auf Tools, APIs und Daten zugreifen.*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Findet Breaking Changes, bevor du ein Paket aktualisierst
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Leitet jede Anfrage an einen Spezialisten mit eigenen MCP-Tools weiter
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Verbindet OpenAI Function Calling mit entfernten MCP-Servern
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Steuert einen echten Browser mit Befehlen in Alltagssprache

### 📚 RAG (Retrieval Augmented Generation)

*Beantworte Fragen aus deinen eigenen Dokumenten – von einer einfachen Pipeline bis zu Agenten, die ihre Quellen prüfen.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Durchsucht Text, PDFs, Bilder, Audio und Video mit Quellenangaben
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - Findet einen Videomoment anhand einer Beschreibung oder eines Screenshots
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Folgt Verknüpfungen über Dokumente hinweg und zitiert Quellen
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Validiert jede Quellenangabe oder verweigert die Antwort
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Erkennt falsche Zahlen in KI-Antworten zu Finanzberichten
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Bewertet abgerufene Dokumente und korrigiert schwache Treffer
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Beantwortet Fragen zu Diagrammen, Bildern und PDF-Seiten
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Leitet jede Frage an die passende Datenbank weiter
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Kombiniert Stichwortsuche, Vektorsuche und Reranking lokal
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Führt Embeddings und Generierung lokal mit Ollama aus
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Chattet mit Dokumenten über Qwen, Gemma oder DeepSeek
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Formuliert Suchanfragen um und sucht im Web, wenn Dokumente nicht ausreichen
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Beantwortet Fragen zu Forschungsarbeiten mit einer LangChain-Pipeline

### 🎓 Crashkurse für KI-Agenten-Frameworks

*Praxisnahe Python-Lektionen vom ersten Agenten bis zu Multi-Agenten-Systemen.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Behandelt Tools, Speicher, Callbacks und Agenten-Teams in 9 Modulen
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Behandelt Guardrails, Handoffs und Sprache in 11 Modulen

---

<div align="center">

⭐ **[Gib dem Repo einen Stern](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**, damit auch andere es finden.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=zh">中文</a>
</sub>

<sub>Veröffentlicht unter der <a href="LICENSE">Apache-2.0-Lizenz</a>.</sub>

</div>
