<div align="center">

# Awesome LLM Apps

**Über 100 Open-Source-KI-Agenten, Agent Skills und RAG-Apps. Von Hand gebaut, End-to-End getestet, Apache-2.0.**

Klonen, ausliefern, verkaufen – 100 % kostenlos und Open Source

Funktioniert mit Claude, Gemini, GPT, DeepSeek, Llama, Qwen und weiteren Open-Source-Modellen.

**[Schritt-für-Schritt-Tutorials auf Unwind AI](https://www.theunwindai.com)** · **[Schnellstart](#-run-one-now)** · **[Alle Vorlagen durchsuchen](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Auf Trendshift als Repository Nr. 1 des Tages vorgestellt">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: ein Agent, der deine aufgegebenen Nebenprojekte analysiert"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: Schadensmeldungen per Sprache in Echtzeit bearbeiten"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: öffentliche Register im Kreuzverhör"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: Skills, die sich anhand von Evals selbst umschreiben"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent: testet jeden neuen Pull Request eigenständig"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: liest Hacker News, während du schläfst"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Sofort ausprobieren

Gib deinem Coding-Agenten in 10 Sekunden einen neuen Skill:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Frag ihn anschließend: *„Warum bringe ich meine Nebenprojekte eigentlich nie zu Ende?“*

Oder klone und starte einen beliebigen Agenten in 30 Sekunden:

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 Jede Woche erscheinen neue Vorlagen. [Hol sie dir auf Unwind AI direkt ins Postfach](https://www.theunwindai.com).

## 📂 Alle Vorlagen durchsuchen

### 🧩 Agent Skills

*Verleihe deinem Coding-Agenten neue Fähigkeiten. Ein Befehl zur Installation, einfache Alltagssprache zur Nutzung. Jeder Skill liefert echten Code und durchläuft ein Sicherheits- und Eval-CI-Gate. Funktioniert mit Claude Code, Codex, Cursor und weiteren Coding-Agenten. [Alle Skills durchsuchen →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) – Findet jedes aufgegebene Nebenprojekt, erklärt dir, woran es gescheitert ist, und hilft dir, das lohnendste Projekt fertigzustellen
*   [👁️ First Reader](agent_skills/first-reader/) – Simuliert echte Leser beim Durchgehen deines Entwurfs und meldet, wo sie das Interesse verlieren, wo sie abbrechen und woran sie sich anschließend erinnern, ohne ein einziges Wort umzuschreiben
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) – Prüft, ob ein Diff über die ursprünglich angegebene Absicht hinausgewachsen ist, und empfiehlt, was behalten, aufgeteilt oder begründet werden sollte
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) – Rekonstruiert anhand des einführenden Commits, späterer Änderungen, Co-Changes und Absichtshinweisen, warum eine Datei oder ein Codebereich existiert
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) – Prüft ein Abhängigkeits-Manifest auf Standardbibliothek-Pins, veraltete Backports, nicht fixierte Einträge, doppelte Constraints und zurückgezogene Releases
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) – Meta-Loop mit Claude Fable 5.1 als Advisor, GPT-6 Astra als Orchestrator und Gemini 3.8 Flash als Worker
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) – Verwandelt gesprochene Gedankengänge in ein übersichtliches Briefing, wobei Modellvermutungen getrennt markiert und eigene Kurskorrekturen hervorgehoben werden
*   [🧾 Notary](agent_skills/notary/) – Lässt Ihren Agenten für jede gemeldete Zahl einen prüfbaren Beleg vorzeigen, damit veraltete oder erfundene Zahlen nie in Ihre Zusammenfassung gelangen
*   [📨 Shift Brief](agent_skills/shift-brief/) – Übergibt eine Teilaufgabe an einen Laborkollegen als Bündel, mit dem dessen Agent selbstständig loslegen kann, vor dem Senden auf fehlende Dateien und durchgesickerte Geheimnisse geprüft
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) – Optimiert Agent Skills automatisch mit Gemini und ADK
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) – Prüft arabischen Text auf versteckte Kodierungs-, Interpunktions- und Ziffernprobleme (PDF-Präsentationsformen, persische Ähnlichkeitsbuchstaben, Tatweel, Bidi-Steuerzeichen) und wendet nur sichere mechanische Korrekturen an

### 🔌 Coding-Agent-Plugins

*Vollständige Plugins, die MCP-Server, Agent Skills und CLIs für Antigravity, Claude Code, Codex und Cursor bündeln.*

*   [🎬 Open Capture](plugins/open-capture/) - Lass deinen Coding-Agent UI-Änderungen aufzeichnen, sie zu knackigen Demo-Videos oder Vorher/Nachher-Vergleichen mit Datenschutz-Schwärzungen schneiden und direkt für deinen PR vorbereiten

### 🛠️ Eigenständige Apps & Tools

*Eigenständige Web-Apps, Kreativ-Tools, Browser-Erweiterungen und Agenten-Playbooks für tägliche Workflows.*

*   [✏️ ExcaliFlow – Handgezeichnete Diagramme mit animierten Live-Flows & MCP-App](advanced_llm_apps/excaliflow/) – Skizziere Systemarchitekturen und KI-Agenten-Workflows als eigenständiges Studio oder als interaktive MCP-App für MCP-Apps-kompatible Clients
*   [🪡 Needle – Eine neue Art zu suchen](advanced_llm_apps/needle/) – Durchsuche Webseiten nach Bedeutung und hebe den aussagekräftigsten Quellsatz mit einer Chrome-Erweiterung auf Basis von TypeSafe Jev hervor
*   [🌀 Ripple – Eines ändern, alles Betroffene finden](advanced_llm_apps/ripple/) – Finde beim Bearbeiten eines Google Docs zusammenhängende Inkonsistenzen und Korrekturvorschläge mit TypeSafe Jev und Gemini
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) – Gib einem Coding-Agenten eine einzige Datei, und er ersetzt den werbeüberladenen Startbildschirm deines Smart-TVs durch deine eigenen Fotos

### 🌱 Starter-KI-Agenten

*Einzeldatei-Agenten, die nur mit einem API-Key laufen – ideal für den Einstieg.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) – Verwandle jede Blog-URL in eine vertonte Podcast-Episode
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) – Ein Agenten-Team, das dich nach einer Trennung durch das emotionale Tief begleitet
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) – Stelle beliebige Fragen an CSV- oder Excel-Dateien in normaler Sprache
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) – Diagnostische Auswertung von Röntgenbildern und Scans mit Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) – Erstellt Memes über einen echten Browser statt über eine Bild-API
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) – Prompt rein, MP3-Track raus
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) – Personalisierte Reisepläne Tag für Tag
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) – Ein Agent mit Wallet, der benötigte Daten pro Abruf bezahlt – ganz ohne API-Keys
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) – Videoanalyse plus Websuche in einem Agenten
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) – Mehrere LLMs antworten, ein Aggregator formt die beste Antwort
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) – Aktienanalysen in Echtzeit mit Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) – Multi-Agenten-Themenrecherche mit dem OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) – Beschreibe, was extrahiert werden soll, und der Agent scrapt es

### 🚀 Fortgeschrittene KI-Agenten

*Produktionsnahe Agenten mit Tools, Gedächtnis und mehrstufigem Reasoning.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) – Fotos deiner Räume rein, Renovierungsplan und fotorealistische Renderings raus
*   [🧠 DevPulse AI – Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) – Aggregiert und bewertet technische Signale zu einem täglichen Intelligence-Digest
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) – Umfassende Webrecherche mit dem OpenAI Agents SDK und Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) – Multi-Agenten-Investmentanalyse für Startups mit Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) – Mehrstufige Recherche mit zustandsbehafteten Konversationen und automatisch generierten Infografiken
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) – Marktanalysen und Strategieempfehlungen mit Live-Webrecherche
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) – Architektur-Reviews mit DeepSeek-R1-Reasoning plus Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) – Personalisierte Budget-, Schulden- und Sparanalyse
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) – Drehbuchentwürfe und Casting-Ideen aus einer einzeiligen Filmidee
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) – Aktienvergleichsberichte auf Basis von Yahoo-Finance-Daten
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) – Verwandelt YouTube-Earnings-Calls in einen wiedergabesynchronen Analysten-Workspace
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) – Maßgeschneiderte Ernährungs- und Trainingspläne auf Basis deiner Ziele
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) – Go-to-Market-Analysen zu Produktstarts von Wettbewerbern
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) – Gleicht öffentliche Register ab, um auffällige Einrichtungen zu markieren
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) – Recherchiert, schreibt und redigiert Artikel zu jedem Thema
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) – Ein koordiniertes Agenten-Team für Pläne zur mentalen Gesundheit
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) – Kontext, Brancheneinblicke und Strategiebriefings noch vor dem Termin
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) – Agenten, die ihre eigenen Workflows mit EvoAgentX umschreiben
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) – Erstellt Wettbewerbs-Battle-Cards für den Vertrieb in Echtzeit
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) – Kuratiert deine vertrauenswürdigen Quellen zu Briefings und generierten Podcasts
*   [🌐 Openwork – Offener Browser-Automatisierungs-Agent](https://github.com/accomplish-ai/coworker) <sub>↗ extern</sub> – Open-Source-Agent, der einen echten Browser bedient
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) – Jeder Agent verifiziert, jede Aktion in einem Hash-verketteten Audit-Trail

### 🛰️ Always-on-Agenten

*Hintergrund-Agenten, die zeit- oder ereignisgesteuert laufen, Veränderungen im Blick behalten, Prioritäten erkennen und proaktiv Updates, Artefakte oder Aktionen liefern.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) – Ein zeitgesteuerter Scout, der täglich ein priorisiertes Briefing an Slack oder per E-Mail liefert
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) – Überwacht Abhängigkeits-Releases und informiert über Breaking Changes, Deprecations, Sicherheits- und Major-Version-Änderungen

### 🤝 Multi-Agenten-Teams

*Mehrere Agenten, die zusammenarbeiten, um komplexe, domänenübergreifende Aufgaben zu lösen.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) – Strukturierte Wettbewerbsanalysen direkt aus den Websites der Konkurrenten
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) – Ein Finanzanalysten-Team in 20 Zeilen Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) – Komplette Spielkonzepte von einem Schwarm aus Design-Spezialisten
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) – Agenten-Teamwork mit Routing und Fallback auf Basis von AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) – Recherche, Vertragsanalyse und Strategie durch ein komplettes Rechtsteam
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) – Vom Lebenslauf-Screening bis zur Interview-Terminierung, End-to-End
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) – Immobiliensuche, Marktanalyse und Empfehlungen
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) – Eine Digitalagentur, die dein Softwareprojekt abgrenzt und plant
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) – Ein Dozententeam aus Agenten, das deinen kompletten Lernpfad erstellt
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) – Foto einer Programmieraufgabe aufnehmen, Lösung in einer Sandbox erhalten
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) – Design-Kritiken von einem Gemini-gestützten Expertengremium
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) – Landingpage-Feedback plus automatisch generierte verbesserte Version
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) – Ein vollständiger Reiseplan, zusammengestellt von einem Team
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) – Drei Anbieter prüfen denselben Diff blind und diskutieren ihn anschließend anonym aus
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) – Ein Google-ADK-Team auf Gemini, das jede Woche die neuen PRs deines Repos klont und testet, in OpenBot

### 🗣️ Sprach-KI-Agenten

*Agenten mit Spracheingabe und Sprachausgabe über Echtzeit-Voice-APIs.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) – Selbstgeführte Audiotouren passend zu Standort, Interessen und Tempo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) – Sprachantworten, fundiert auf deiner eigenen Dokumentation
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) – Sprachgestützte Schadensaufnahme mit Gemini 3.8 Live, die ein Feldprotokoll schreibt, Schäden per Webcam prüft und den Vorfall skizziert
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) – Stelle Fragen an deine PDFs und höre dir die Antworten an
*   [🎙️ OpenSource Voice Dictation Agent (Wispr-Flow-Klon)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ extern</sub> – Open-Source-Diktierfunktion, die genau dort tippt, wo du sprichst

### 🖼️ Generative UI und agentische Frontends

*Agenten, die interaktive UI-Komponenten statt nur Text rendern: Formulare, Karten, Diagramme, bearbeitbare Pläne.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) – Ein chatgesteuertes Kanban-Board, an dem du und der Agent gemeinsam arbeiten
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) – Budget-, Spar- und Schuldenpläne als interaktive Karten dargestellt
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) – Beschreibe ein Dashboard im Chat, Diagramme entstehen auf einer Live-Leinwand
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) – Beschreibe eine MCP-App und erhalte eine laufende Sandbox-Instanz zurück
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) – MCP-Apps, die echte interaktive UI rendern, inklusive Flugsuche
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) – Chatte dich zu produktionsreifen shadcn-Komponenten
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) – Recherche, bei der jeder Tool-Aufruf als Live-Workspace-Karte erscheint

### 🎮 Autonome Spiele-Agenten

*Agenten, die Spiele eigenständig von Anfang bis Ende spielen: Reasoning, Strategie und Aktion.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) – DeepSeek R1 schreibt PyGame-Code, Browser-Agenten führen ihn live aus
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) – Agent Weiß gegen Agent Schwarz mit validierten Zügen
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) – Zwei verschiedene LLMs treten Zug um Zug gegeneinander an

### ♾️ MCP-KI-Agenten

*Agenten, die über das Model Context Protocol auf externe Tools und Daten zugreifen.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) – Steuere einen echten Browser in natürlicher Sprache über MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) – Erkunde und analysiere jedes Repository in Alltagssprache
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) – Sprich direkt vom Terminal aus mit deinen Notion-Seiten
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) – Reisepläne auf Basis aktueller Daten von Airbnb und Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) – Spezialisierte Agenten, jeweils mit eigenem MCP-Server verbunden
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) – Verbinde OpenAI Function Calling direkt mit einem Remote-MCP-Server
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) – Sieh anhand von Bibliotheksdokumentationen und GitHub-Repos über MCP, was ein Upgrade bricht
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) – Interaktive handgezeichnete animierte Architekturdiagramme direkt in jedem MCP-Apps-kompatiblen Client (Claude, ChatGPT, Antigravity, VS Code usw.)

### 📀 RAG (Retrieval Augmented Generation)

*Retrieval-Pipelines, von einfachen Chains bis zu agentischen und Multi-Source-Ansätzen.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) – Vollständig lokales agentisches RAG mit EmbeddingGemma und Llama 3.2
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) – Verfolge das schrittweise Reasoning des Agenten während des Retrievals
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) – Agentische Suche über Blog-Inhalte auf Basis von LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) – GPT-4o antwortet aus deinen PDFs und weicht bei Bedarf auf Websuche aus
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) – Managed RAG: vom Datastore zum fundierten Chat in wenigen Minuten
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) – Retrieval, das sich selbst bewertet und vor der Antwort erneut sucht
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) – Validierte Antworten mit exakten Quellenangaben oder Ablehnung bei schwacher Beleglage
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) – Lokales DeepSeek-Reasoning über deine eigenen Dokumente
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) – Query-Rewriting und Web-Fallback mit Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) – Keyword- plus Vektorsuche zur Versorgung von Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) – Chatte mit jeder Webseite, komplett offline
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) – Hybride Suche, die vollständig auf deinem eigenen Rechner läuft
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) – Text, PDFs, Bilder, Audio und Video – beantwortet mit Quellenangaben
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) – Llama 3.2 und Qdrant, ganz ohne API-Keys
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) – Ein produktiver RAG-Dienst in unter 50 Zeilen
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) – Command-R7B-Retrieval mit Websuche-Fallback
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) – Die minimale Retrieval-Pipeline, angewendet auf Pharmaforschung
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) – Leitet jede Frage automatisch an die passende Datenbank weiter
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) – Stelle Fragen zu Bildern und PDF-Seiten mit Embed-4
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) – Entdecke Zitate mit falschem Jahr und unbelegte Eingaben, indem du LLM-Antworten anhand von PDF-Zellen nachrechnest
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) – Finde systematisch heraus, warum deine RAG-Pipeline falsch liegt
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) – Multi-Hop-Antworten mit überprüfbarer Quellenangabe

### 💾 LLM-Apps mit Gedächtnis

*Agenten und Chatbots, die sich Konversationen und Benutzerstatus sitzungsübergreifend merken.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) – Paper-Suche, die sich deine Forschungsinteressen merkt
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) – Ein Reiseassistent, der sich deine Vorlieben merkt
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) – Sitzungsübergreifend persistenter Chat mit Llama 3
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) – Ein Chatbot, der den Kontext über Gespräche hinweg behält
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) – Vollständig lokal, mit persönlichem Gedächtnis pro Nutzer
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) – Verschiedene Modelle, ein gemeinsames Gesprächsgedächtnis

### 💬 Chat mit X

*Verwandle jede Datenquelle in eine Chat-Oberfläche.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) – Jedes Repo beantwortet in 30 Zeilen RAG
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) – Stelle deinem Posteingang Fragen
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) – Der Klassiker in 30 Zeilen Python
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) – Erkunde arXiv im Gespräch mit GPT-4o
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) – Chatte mit dem Archiv jedes Newsletters
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) – Stelle Videos Fragen anhand ihrer Transkripte

### 🎯 LLM-Optimierungstools

*Reduziere Token-Verbrauch, Kontextgröße und API-Kosten ohne Qualitätsverlust.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) – Senke LLM-API-Kosten um 30–60 % mit dem TOON-Format
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) – Senke LLM-API-Kosten um 50–90 %

### 🔧 LLM Fine-Tuning

*End-to-End-Rezepte für das Fine-Tuning von Open-Source-Modellen.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) – 4-Bit-LoRA mit Unsloth, kompakt und gut lesbar
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) – Fine-Tuning in 30 Zeilen, kostenlos auf Colab

### 🧑‍🏫 Crashkurse zu KI-Agenten-Frameworks

*Tiefgehende Tutorials zu den wichtigsten Agenten-Frameworks.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) – Starter-Agent, strukturierte Ausgaben, Tools (integriert, Funktionen, Drittanbieter, MCP), Gedächtnis, Callbacks, Plugins und Multi-Agenten-Muster. Modellunabhängig.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) – Starter-Agent, Function Calling, strukturierte Ausgaben, Tools, Gedächtnis, Evaluation, Handoffs, Schwarm-Orchestrierung und Routing-Logik.

---

<div align="center">

⭐ **[Gib dem Repo einen Stern](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**, um benachrichtigt zu werden, sobald neue Vorlagen erscheinen.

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

<sub>Apache-2.0 · Siehe <a href="LICENSE">LICENSE</a> · Forken, ausliefern, verkaufen.</sub>

</div>
