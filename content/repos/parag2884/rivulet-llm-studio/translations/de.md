<div align="center">

# Rivulet LLM Studio

**Eine Docker-basierte Sammlung von LLM-Agenten sowie ein Dashboard, mit dem jedes Projekt mit einem Klick geöffnet werden kann.**

Funktioniert mit Azure OpenAI, Claude, Gemini, GPT und lokalen Modellen.

**[Schnellstart](#-run-one-now)** · **[Alle Vorlagen durchsuchen](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: Ein Agent, der deine abgebrochenen Nebenprojekte analysiert"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: Schadensmeldungen per Sprache in Echtzeit bearbeiten"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: Öffentliche Register im Kreuzverhör"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: Skills, die sich anhand von Evals selbst umschreiben"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent: Foto rein, fotorealistisches Redesign raus"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: Liest Hacker News, während du schläfst"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Jetzt starten

Studio-Dashboard (alle Projekte, Docker):

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

Öffne http://localhost:8080. Wähle ein Projekt aus und klicke auf **Open app**. Rivulet Claims läuft jederzeit unter http://localhost:4177.

Oder starte einen einzelnen Streamlit-Agenten ohne Docker:

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 Alle Vorlagen durchsuchen

### 🧩 Agent Skills

*Verleihe deinem Coding-Agenten neue Fähigkeiten. Mit einem Befehl installiert, in natürlicher Sprache nutzbar. Jeder Skill enthält echten Code und durchläuft ein Sicherheits- und Eval-CI-Gate. Funktioniert mit Claude Code, Codex, Cursor und anderen Coding-Agenten. [Alle Skills durchsuchen →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Findet jedes abgebrochene Nebenprojekt, erklärt, woran es gescheitert ist, und hilft dir dabei, das lohnendste Projekt fertigzustellen
*   [👁️ First Reader](agent_skills/first-reader/) - Simuliert echte Leser beim Durchgehen deines Entwurfs und meldet, wo sie das Interesse verlieren, wo sie abbrechen und woran sie sich danach erinnern, ohne ein Wort umzuschreiben
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Prüft, ob ein Diff über die ursprünglich angegebene Absicht hinausgewachsen ist, und empfiehlt, was beibehalten, aufgeteilt oder begründet werden sollte
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Rekonstruiert anhand des einführenden Commits, späterer Änderungen, Co-Changes und Kontext-Hinweisen, warum eine Datei oder ein Codebereich existiert
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Prüft Abhängigkeits-Manifeste auf Standardbibliotheks-Pins, veraltete Backports, nicht gepinnte Einträge, doppelte Constraints und zurückgezogene Releases
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Meta-Loop mit Claude Fable 5.1 als Advisor, GPT-6 Astra als Orchestrator und Gemini 3.8 Flash als Worker
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Optimiert Agent Skills automatisch mit Gemini und ADK

### 🌱 Starter-KI-Agenten

*Einzeldatei-Agenten, die nur einen API-Schlüssel benötigen – ideal für den Einstieg.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Verwandelt jede Blog-URL in eine vertonte Podcast-Folge
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Ein Agententeam, das dich durch die Zeit nach einer Trennung begleitet
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Stelle Fragen zu jeder CSV- oder Excel-Datei in natürlicher Sprache
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Diagnostische Analyse von Röntgenbildern und Scans mit Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Erstellt Memes durch Steuerung eines echten Browsers statt über eine Bild-API
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Prompt rein, MP3-Track raus
*   [🛫 AI Travel Agent (Lokal & Cloud)](starter_ai_agents/ai_travel_agent/) - Personalisierte Tages-Reisepläne
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Ein Agent mit Wallet, der benötigte Daten pro Aufruf bezahlt – ganz ohne API-Schlüssel
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Videoanalyse plus Websuche in einem Agenten
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Mehrere LLMs antworten, ein Modell fasst die beste Antwort zusammen
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Echtzeit-Aktienanalyse powered by Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Multi-Agent-Themenrecherche mit dem OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Beschreibe, was extrahiert werden soll, und der Agent scrapt es

### 🚀 Fortgeschrittene KI-Agenten

*Produktionsnahe Agenten mit Tools, Speicher und mehrstufigem Reasoning.*

*   [🏚️ 🍌 AI Home Renovation Agent mit Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Fotos deiner Räume rein, Renovierungsplan und fotorealistische Renderings raus
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Aggregiert und bewertet technische Signale in einem täglichen Intelligence-Digest
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Umfassende Webrecherche mit dem OpenAI Agents SDK und Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Multi-Agent-Startup-Investmentanalyse mit Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Mehrphasige Recherche mit zustandsbehafteten Konversationen und automatisch generierten Infografiken
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Marktanalysen und Strategieempfehlungen mit Live-Webrecherche
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Architektur-Reviews mit DeepSeek R1 Reasoning plus Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Personalisierte Budget-, Schulden- und Sparanalyse
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Drehbuch-Entwürfe und Casting-Ideen aus einem einzeiligen Filmkonzept
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Aktienvergleichsberichte auf Basis von Yahoo-Finance-Daten
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Verwandelt YouTube-Earnings-Calls in einen wiedergabesynchronen Analysten-Workspace
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Maßgeschneiderte Ernährungs- und Trainingspläne auf Basis deiner Ziele
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Go-to-Market-Intelligence zu Produktstarts von Wettbewerbern
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Gleicht öffentliche Register ab, um auffällige Einrichtungen aufzudecken
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Recherchiert, schreibt und redigiert Artikel zu jedem Thema
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Ein koordiniertes Agententeam für Unterstützungspläne zur mentalen Gesundheit
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Kontext, Brancheneinblicke und Strategie-Briefings vor jedem Termin
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Agenten, die ihre eigenen Workflows mit EvoAgentX umschreiben
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Erstellt wettbewerbsorientierte Sales-Battle-Cards in Echtzeit
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Kuratiert deine vertrauenswürdigen Quellen zu Briefings und generierten Podcasts
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ extern</sub> - Open-Source-Agent, der einen echten Browser bedient
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Jeder Agent verifiziert, jede Aktion in einem Hash-verketteten Audit-Trail

### 🛰️ Always-on-Agenten

*Hintergrund-Agenten, die nach Zeitplan oder bei Ereignissen laufen, sich ändernden Kontext überwachen, entscheiden, was Aufmerksamkeit erfordert, und proaktiv Updates, Artefakte oder Aktionen liefern.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Ein zeitgesteuerter Scout, der täglich ein geranktes Briefing an Slack oder per E-Mail sendet
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Überwacht Dependency-Releases und informiert dich über Breaking Changes, Deprecations, Sicherheitsupdates und Major-Versionen

### 🤝 Multi-Agent-Teams

*Mehrere Agenten arbeiten zusammen, um komplexe, domänenübergreifende Aufgaben zu lösen.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Strukturierte Wettbewerbsanalysen direkt aus deren Websites erstellt
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Ein Finanzanalysten-Team in 20 Zeilen Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Vollständige Spielkonzepte von einem Schwarm aus Design-Spezialisten
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Agenten-Teamwork mit Routing und Fallback auf Basis von AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Lokal)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Recherche, Vertragsanalyse und Strategie von einem vollständigen Rechtsteam
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Vom Lebenslauf-Screening bis zur Interviewplanung, End-to-End
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Immobiliensuche, Marktanalyse und Empfehlungen
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Eine digitale Agentur, die dein Softwareprojekt abgrenzt und plant
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Ein Lehrkörper aus Agenten, der deinen kompletten Lernpfad erstellt
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Mach ein Foto von einer Programmieraufgabe und erhalte eine Lösung in der Sandbox
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Design-Kritiken von einem Gemini-gestützten Expertengremium
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Landingpage-Feedback plus automatisch generierte verbesserte Version
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Ein kompletter Reiseplan, ausgearbeitet von einem Team

### 🗣️ Sprach-KI-Agenten

*Speech-in-, Speech-out-Agenten mit Echtzeit-Sprach-APIs.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Selbstgeführte Audiotouren basierend auf deinem Standort, deinen Interessen und deinem Tempo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Sprachantworten auf Basis deiner eigenen Dokumentation
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Schadensaufnahme per Sprache, die eine Rivulet-Schadensakte erstellt, Schäden per Webcam prüft und den Vorfall skizziert
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Stelle Fragen zu deinen PDFs und höre dir die Antworten an
*   [🎙️ OpenSource Voice Dictation Agent (Wispr Flow-Klon)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ extern</sub> - Open-Source-Diktierfunktion, die überall dort tippt, wo du sprichst

### 🖼️ Generative UI und agentische Frontends

*Agenten, die interaktive UI-Komponenten statt nur Text rendern: Formulare, Karten, Diagramme, bearbeitbare Pläne.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Ein chatgesteuertes Kanban-Board, an dem du gemeinsam mit dem Agenten arbeitest
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Budget-, Spar- und Schuldenpläne als interaktive Karten dargestellt
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Beschreibe ein Dashboard im Chat, und Diagramme entstehen auf einer Live-Canvas
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Beschreibe eine MCP-App und erhalte direkt eine laufende Sandbox-Instanz zurück
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - MCP-Apps, die echte interaktive UI rendern, inklusive Flugsuche
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Erstelle produktionsreife shadcn-Komponenten im Chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Recherche, bei der jeder Tool-Aufruf als Live-Workspace-Karte gerendert wird

### 🎮 Autonome Spiel-Agenten

*Agenten, die Spiele End-to-End spielen: Reasoning, Strategie und Aktion.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 schreibt PyGame-Code, Browser-Agenten führen ihn live aus
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agent Weiß gegen Agent Schwarz mit validierten Zügen
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Zwei verschiedene LLMs treten Zug um Zug gegeneinander an

### ♾️ MCP-KI-Agenten

*Agenten, die sich über das Model Context Protocol mit externen Tools und Daten verbinden.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Steuere einen echten Browser in natürlicher Sprache über MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Erkunde und analysiere jedes Repository in natürlicher Sprache
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Kommuniziere direkt vom Terminal aus mit deinen Notion-Seiten
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Reisepläne auf Basis von Live-Daten aus Airbnb und Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Spezialisierte Agenten, jeweils mit einem eigenen MCP-Server verbunden
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Verbinde OpenAI Function Calling direkt mit einem Remote-MCP-Server

### 📀 RAG (Retrieval Augmented Generation)

*Retrieval-Pipelines, von einfachen Chains bis hin zu agentischem Multi-Source-RAG.*

*   [🔥 Agentic RAG mit Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - Vollständig lokales agentisches RAG mit EmbeddingGemma und Llama 3.2
*   [🧐 Agentic RAG mit Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Verfolge das schrittweise Reasoning des Agenten beim Abrufen
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Agentische Suche über Blog-Inhalte auf Basis von LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o antwortet aus deinen PDFs und weicht bei Bedarf auf die Websuche aus
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - Managed RAG: in wenigen Minuten vom Datastore zum fundierten Chat
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Retrieval, das sich selbst bewertet und vor dem Antworten erneut abruft
*   [📎 Typed Agentic RAG mit Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Validierte Antworten mit exakten Quellenangaben oder Ablehnung bei schwacher Evidenz
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Lokales DeepSeek-Reasoning über deine eigenen Dokumente
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Query-Rewriting und Web-Fallback mit Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - Keyword- plus Vektorsuche als Eingabe für Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Chatte vollständig offline mit jeder Webseite
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Hybride Suche, vollständig auf deinem eigenen Rechner
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Text, PDFs, Bilder, Audio und Video – beantwortet mit Quellenangaben
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 und Qdrant, ganz ohne API-Schlüssel
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Ein produktiver RAG-Dienst in unter 50 Zeilen
*   [✨ RAG Agent mit Cohere](rag_tutorials/rag_agent_cohere/) - Command R7B Retrieval mit Websuche-Fallback
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Die minimale Retrieval-Pipeline, angewandt auf Pharmaforschung
*   [📠 RAG mit Database Routing](rag_tutorials/rag_database_routing/) - Leitet jede Frage automatisch an die passende Datenbank weiter
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Stelle Fragen zu Bildern und PDF-Seiten mit Embed-4
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Finde systematisch heraus, warum deine RAG-Pipeline falsche Ergebnisse liefert
*   [🕸️ Knowledge Graph RAG mit Quellenangaben](rag_tutorials/knowledge_graph_rag_citations/) - Multi-Hop-Antworten mit überprüfbarer Quellenzuordnung

### 💾 LLM-Apps mit Speicher

*Agenten und Chatbots, die sich über Sitzungen hinweg an Gespräche und Benutzerzustände erinnern.*

*   [💾 AI ArXiv Agent mit Speicher](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Paper-Suche, die sich deine Forschungsinteressen merkt
*   [🛩️ AI Travel Agent mit Speicher](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Ein Reiseassistent, der sich deine Vorlieben merkt
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Sitzungsübergreifender Chat mit Llama 3
*   [📝 LLM App mit personalisiertem Speicher](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Ein Chatbot, der Kontext über Gespräche hinweg bewahrt
*   [🗄️ Local ChatGPT Clone mit Speicher](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Vollständig lokal, mit persönlichem Speicher pro Benutzer
*   [🧠 Multi-LLM-Anwendung mit geteiltem Speicher](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Verschiedene Modelle, ein gemeinsamer Gesprächsspeicher

### 💬 Chat mit X

*Verwandle jede Datenquelle in eine Chat-Oberfläche.*

*   [💬 Chat mit GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Jedes Repo beantwortet in 30 Zeilen RAG
*   [📨 Chat mit Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Stelle Fragen an deinen Posteingang
*   [📄 Chat mit PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Der Klassiker in 30 Zeilen Python
*   [📚 Chat mit Forschungsarbeiten (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Erkunde arXiv im Dialog mit GPT-4o
*   [📝 Chat mit Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Chatte mit dem Archiv jedes Newsletters
*   [📽️ Chat mit YouTube-Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Stelle Videos Fragen über ihre Transkripte

### 🎯 LLM-Optimierungstools

*Reduziere Token-Verbrauch, Kontextgröße und API-Kosten ohne Qualitätsverlust.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Senke LLM-API-Kosten um 30–60 % mithilfe des TOON-Formats
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Senke LLM-API-Kosten um 50–90 %

### 🔧 LLM Fine-Tuning

*End-to-End-Fine-Tuning-Rezepte für Open-Source-Modelle.*

*   [🦥 Gemma 3 Fine-Tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - 4-Bit-LoRA mit Unsloth, kompakt und gut lesbar
*   [🦙 Llama 3.2 Fine-Tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-Tuning in 30 Zeilen, kostenlos auf Colab

### 🧑‍🏫 Crashkurse zu KI-Agenten-Frameworks

*Tiefgehende Tutorials zu den wichtigsten Agenten-Frameworks.*

*   [Google ADK Crashkurs](ai_agent_framework_crash_course/google_adk_crash_course/) - Starter-Agent, strukturierte Ausgaben, Tools (integriert, Funktions-, Drittanbieter-, MCP-Tools), Speicher, Callbacks, Plugins und Multi-Agent-Muster. Modellunabhängig.
*   [OpenAI Agents SDK Crashkurs](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Starter-Agent, Function Calling, strukturierte Ausgaben, Tools, Speicher, Evaluation, Handoffs, Schwarm-Orchestrierung und Routing-Logik.

---

<div align="center">

⭐ **[Gib dem Repo einen Stern](https://github.com/parag2884/rivulet-llm-studio/stargazers)**, um benachrichtigt zu werden, wenn neue Vorlagen erscheinen.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=zh">中文</a>
</sub>

<sub>Apache-2.0 · Siehe <a href="LICENSE">LICENSE</a> · Forken, ausliefern, verkaufen.</sub>

</div>
