<div align="center">

# Awesome LLM Apps

**Plus de 100 agents IA, Agent Skills et applications RAG open source. Conçus à la main, testés de bout en bout, sous licence Apache-2.0.**

Clonez-le, déployez-le, vendez-le — 100 % gratuit et open source

Fonctionne avec Claude, Gemini, GPT, DeepSeek, Llama, Qwen et d'autres modèles open source.

**[Tutoriels étape par étape sur Unwind AI](https://www.theunwindai.com)** · **[Démarrage rapide](#-run-one-now)** · **[Parcourir tous les modèles](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Mis en avant sur Trendshift comme dépôt n° 1 du jour">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard : un agent qui autopsie vos projets personnels abandonnés"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team : déclarations de sinistre vocales traitées en temps réel"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent : registres publics passés au crible"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills : des compétences qui se réécrivent face aux évaluations"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent : teste chaque nouvelle pull request de manière autonome"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent : il lit Hacker News pendant que vous dormez"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Lancez-en un maintenant

Ajoutez une nouvelle compétence à votre agent de développement en 10 secondes :

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Puis demandez-lui : *« pourquoi est-ce que je ne termine jamais mes projets personnels ? »*

Ou clonez et lancez n'importe quel agent en 30 secondes :

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 De nouveaux modèles sortent chaque semaine. [Recevez-les dans votre boîte de réception sur Unwind AI](https://www.theunwindai.com).

## 📂 Parcourir tous les modèles

### 🧩 Agent Skills

*Offrez de nouvelles capacités à votre agent de développement. Une commande pour installer, du langage naturel pour utiliser. Chaque compétence embarque du vrai code et passe un contrôle CI de sécurité et d'évaluation. Fonctionne avec Claude Code, Codex, Cursor et d'autres agents de développement. [Parcourir toutes les compétences →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Retrouve tous les projets personnels que vous avez abandonnés, vous explique pourquoi chacun s'est arrêté et vous aide à terminer celui qui mérite d'être repris
*   [👁️ First Reader](agent_skills/first-reader/) - Simule de vrais lecteurs parcourant votre brouillon et indique où ils perdent l'intérêt, où ils arrêtent de lire et ce qu'ils retiennent ensuite, sans réécrire un seul mot
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Vérifie si un diff a dépassé son intention initiale et recommande ce qu'il faut conserver, scinder ou justifier
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstitue pourquoi un fichier ou une portion de code existe à partir de son commit d'origine, des modifications ultérieures, des co-changements et des indices d'intention
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Inspecte un manifeste de dépendances pour détecter les épinglages de la bibliothèque standard, les rétroportages obsolètes, les entrées non épinglées, les contraintes en double et les versions retirées
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Méta-boucle avec Claude Fable 5.1 comme conseiller, GPT-6 Astra comme orchestrateur et Gemini 3.8 Flash comme exécutant
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Restitue une réflexion vocale libre sous forme de brief synthétique, en isolant les suppositions du modèle et en signalant vos changements d'avis
*   [🧾 Notary](agent_skills/notary/) - Fait montrer à votre agent un reçu vérifiable pour chaque chiffre qu'il rapporte, afin qu'aucune donnée obsolète ou inventée n'atteigne votre synthèse
*   [📨 Shift Brief](agent_skills/shift-brief/) - Transmet une sous-tâche à un collègue de labo sous forme d'un lot que son agent peut exploiter seul, vérifié pour les fichiers manquants et les secrets divulgués avant l'envoi
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Optimise automatiquement des Agent Skills avec Gemini et ADK
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - Détecte dans le texte arabe les problèmes cachés d'encodage, de ponctuation et de chiffres (formes de présentation PDF, lettres persanes similaires, tatweel, contrôles bidi) et n'applique que des corrections mécaniques sûres

### 🔌 Plugins d'agents de codage

*Plugins complets regroupant des serveurs MCP, des Agent Skills et des CLI pour Antigravity, Claude Code, Codex et Cursor.*

*   [🎬 Open Capture](plugins/open-capture/) - Permettez à votre agent de codage d'enregistrer les changements d'interface, de les monter en vidéos de démonstration nettes ou en comparaisons Avant/Après avec masquage des données sensibles, prêts pour votre PR

### 🛠️ Applications et outils autonomes

*Applications web autonomes, outils créatifs, extensions de navigateur et playbooks d'agents pour les workflows du quotidien.*

*   [✏️ ExcaliFlow - Diagrammes dessinés à la main avec flux animés en direct & MCP App](advanced_llm_apps/excaliflow/) - Esquissez des architectures système et des workflows d'agents IA dans un studio autonome ou via une MCP App interactive pour les clients compatibles MCP Apps
*   [🪡 Needle - Une nouvelle façon de chercher](advanced_llm_apps/needle/) - Recherchez des pages web par le sens et mettez en évidence la phrase source la plus pertinente grâce à une extension Chrome propulsée par TypeSafe Jev
*   [🌀 Ripple - Modifiez un élément, trouvez tout ce qui doit suivre](advanced_llm_apps/ripple/) - Repérez les incohérences liées et des suggestions de correction au fil de l'édition d'un Google Doc, avec TypeSafe Jev et Gemini
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Donnez un seul fichier à un agent de développement et il remplace l'écran d'accueil saturé de publicités de votre Smart TV par vos propres photos

### 🌱 Agents IA de démarrage

*Des agents en un seul fichier qui fonctionnent avec une simple clé API — un excellent point de départ.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Transformez n'importe quelle URL de blog en un épisode de podcast narré
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Une équipe d'agents qui vous aide à traverser une rupture
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Posez des questions en langage naturel sur n'importe quel fichier CSV ou Excel
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Analyse diagnostique de radiographies et de scanners avec Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Crée des mèmes en pilotant un vrai navigateur plutôt qu'une API d'images
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Un prompt en entrée, une piste MP3 en sortie
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - Itinéraires de voyage personnalisés jour par jour
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Un agent doté d'un portefeuille qui paie à l'appel pour les données dont il a besoin — sans clés API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Analyse vidéo et recherche web réunies dans un seul agent
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Plusieurs LLM répondent, un agent agrège la meilleure réponse
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Analyse boursière en temps réel propulsée par Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Recherche thématique multi-agent avec l'OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Décrivez ce qu'il faut extraire et l'agent effectue le scraping

### 🚀 Agents IA avancés

*Des agents de niveau production dotés d'outils, de mémoire et de raisonnement en plusieurs étapes.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Des photos de votre intérieur en entrée, un plan de rénovation et des rendus photoréalistes en sortie
*   [🧠 DevPulse AI - Veille technique multi-agent](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrège et note les signaux techniques dans un condensé quotidien
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Recherche web approfondie avec l'OpenAI Agents SDK et Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Analyse multi-agent d'investissement en start-up avec Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Recherche en plusieurs phases avec conversations à état et infographies générées automatiquement
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Analyse de marché et recommandations stratégiques avec recherche web en direct
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revues d'architecture combinant le raisonnement de DeepSeek R1 et Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analyse personnalisée du budget, des dettes et de l'épargne
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Ébauches de scénario et idées de casting à partir d'un pitch en une ligne
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Rapports comparatifs d'actions basés sur les données de Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Transforme les conférences de résultats YouTube en espace d'analyse synchronisé avec la lecture
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Plans nutritionnels et programmes sportifs adaptés à vos objectifs
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Veille go-to-market sur les lancements des concurrents
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Recoupe les registres publics pour repérer les incohérences d'établissements
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Recherche, rédige et édite des articles sur n'importe quel sujet
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Une équipe coordonnée d'agents pour élaborer des plans de soutien au bien-être mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexte, tendances sectorielles et briefs stratégiques avant d'entrer en réunion
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Des agents qui réécrivent leurs propres workflows avec EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Génère des battle cards commerciales concurrentielles en temps réel
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Sélectionne vos sources fiables pour produire des synthèses et des podcasts générés
*   [🌐 Openwork - Agent open source d'automatisation de navigateur](https://github.com/accomplish-ai/coworker) <sub>↗ externe</sub> - Agent open source capable de piloter un vrai navigateur
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Chaque agent vérifié, chaque action consignée dans un journal d'audit chaîné par hachage

### 🛰️ Agents permanents (Always-on)

*Des agents en arrière-plan qui s'exécutent selon un calendrier ou des événements, surveillent l'évolution du contexte, identifient ce qui mérite attention et livrent proactivement des mises à jour, des livrables ou des actions.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Un éclaireur planifié qui envoie un brief quotidien classé sur Slack ou par e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Surveille les sorties de dépendances et vous informe des changements incompatibles, dépréciations, correctifs de sécurité et versions majeures

### 🤝 Équipes multi-agents

*Plusieurs agents qui collaborent pour accomplir des tâches complexes et interdisciplinaires.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Analyses concurrentielles structurées à partir des sites web des concurrents
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Une équipe d'analystes financiers en 20 lignes de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Concepts de jeu complets élaborés par un essaim de spécialistes du design
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Travail d'équipe d'agents avec routage et repli, basé sur AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Recherche, analyse contractuelle et stratégie par une équipe juridique complète
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Du tri de CV à la planification des entretiens, de bout en bout
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Recherche immobilière, analyse de marché et recommandations
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Une agence numérique qui cadre et planifie votre projet logiciel
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Un corps enseignant d'agents qui bâtit votre parcours d'apprentissage complet
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Prenez en photo un problème de code, obtenez une solution exécutée en bac à sable
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Critiques de design réalisées par un panel d'experts propulsé par Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Retours sur une page d'atterrissage et version améliorée générée automatiquement
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Un itinéraire de voyage complet conçu par une équipe
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Trois fournisseurs évaluent le même diff à l'aveugle puis en débattent anonymement
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Une équipe Google ADK sur Gemini qui clone et teste chaque semaine les nouvelles PR de votre dépôt, dans OpenBot

### 🗣️ Agents IA vocaux

*Des agents à entrée et sortie vocales utilisant des API audio en temps réel.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Visites audio autonomes adaptées à votre position, vos intérêts et votre rythme
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Réponses vocales fondées sur votre propre documentation
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Déclaration de sinistre vocale sur Gemini 3.8 Live qui rédige un carnet de terrain, examine les dégâts via la webcam et esquisse l'incident
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Posez des questions à vos PDF et écoutez les réponses
*   [🎙️ Agent open source de dictée vocale (clone de Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externe</sub> - Dictée vocale open source qui écrit là où vous parlez

### 🖼️ UI générative et frontends agentiques

*Des agents qui affichent des composants d'interface interactifs et pas seulement du texte : formulaires, cartes, graphiques, plans modifiables.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Un tableau kanban piloté par chat sur lequel vous travaillez avec l'agent
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Plans de budget, d'épargne et de dettes affichés sous forme de cartes interactives
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Décrivez un tableau de bord dans le chat, les graphiques s'assemblent sur un canevas en direct
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Décrivez une MCP app et recevez une instance en direct dans un bac à sable
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Des MCP apps affichant de véritables interfaces interactives, recherche de vols incluse
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Créez par chat des composants shadcn prêts pour la production
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Recherche où chaque appel d'outil s'affiche comme une carte en direct dans l'espace de travail

### 🎮 Agents autonomes de jeu

*Des agents qui jouent à des jeux de bout en bout : raisonnement, stratégie et action.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 écrit du code PyGame, des agents navigateur l'exécutent en direct
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agent Blanc contre Agent Noir avec coups validés
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Deux LLM différents s'affrontent coup par coup

### ♾️ Agents IA MCP

*Des agents connectés à des outils et données externes via le Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Pilotez un vrai navigateur en langage naturel via MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explorez et analysez n'importe quel dépôt en langage courant
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Échangez avec vos pages Notion depuis le terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Itinéraires construits à partir des données en direct d'Airbnb et de Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Des agents spécialisés, chacun relié à son propre serveur MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Connectez directement le function calling d'OpenAI à un serveur MCP distant
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Identifiez ce qu'une mise à niveau casse à partir de la documentation des bibliothèques et des dépôts GitHub via MCP
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - Diagrammes d'architecture animés et dessinés à la main, affichés directement dans tout client compatible MCP Apps (Claude, ChatGPT, Antigravity, VS Code, etc.)

### 📀 RAG (Retrieval Augmented Generation)

*Pipelines de récupération, des chaînes simples aux architectures agentiques et multi-sources.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agentique entièrement local avec EmbeddingGemma et Llama 3.2
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Observez le raisonnement étape par étape de l'agent lors de la récupération
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Recherche agentique sur des contenus de blog, basée sur LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o répond à partir de vos PDF et bascule sur la recherche web si nécessaire
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG managé : du datastore au chat sourcé en quelques minutes
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Récupération qui s'auto-évalue et relance la recherche avant de répondre
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Réponses validées avec citations exactes, ou refus lorsque les preuves sont insuffisantes
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Raisonnement local DeepSeek sur vos propres documents
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Réécriture de requêtes et repli web avec Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - Recherche par mots-clés et vectorielle alimentant Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Discutez avec n'importe quelle page web, totalement hors ligne
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Recherche hybride entièrement exécutée sur votre machine
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texte, PDF, images, audio et vidéo, avec réponses sourcées
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 et Qdrant, sans aucune clé API requise
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Un service RAG prêt pour la production en moins de 50 lignes
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - Récupération Command R7B avec repli sur recherche web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Le pipeline de récupération minimal, appliqué à la recherche pharmaceutique
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Oriente automatiquement chaque question vers la bonne base de données
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Posez des questions sur des images et des pages PDF avec Embed-4
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Repérez les citations avec une année erronée et les entrées non étayées en recalculant les réponses du LLM à partir des cellules du PDF
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Découvrez systématiquement pourquoi votre pipeline RAG se trompe
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Réponses multi-sauts avec attribution vérifiable des sources

### 💾 Applications LLM avec mémoire

*Agents et chatbots qui retiennent les conversations et l'état utilisateur d'une session à l'autre.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Recherche d'articles qui retient vos centres d'intérêt scientifiques
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Un assistant de voyage qui mémorise vos préférences
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat persistant entre sessions avec Llama 3
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Un chatbot qui conserve le contexte d'une conversation à l'autre
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Entièrement local, avec une mémoire personnelle par utilisateur
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Différents modèles partageant une même mémoire conversationnelle

### 💬 Discuter avec X

*Transformez n'importe quelle source de données en interface de chat.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - N'importe quel dépôt interrogé en 30 lignes de RAG
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Posez des questions à votre boîte de réception
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Le grand classique en 30 lignes de Python
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explorez arXiv par la conversation avec GPT-4o
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Discutez avec les archives de n'importe quelle newsletter
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Interrogez des vidéos à partir de leurs transcriptions

### 🎯 Outils d'optimisation LLM

*Réduisez la consommation de tokens, la taille du contexte et les coûts d'API sans perte de qualité.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Réduisez vos coûts d'API LLM de 30 à 60 % grâce au format TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Réduisez vos coûts d'API LLM de 50 à 90 %

### 🔧 Fine-tuning de LLM

*Recettes de fine-tuning de bout en bout pour les modèles open source.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA 4 bits avec Unsloth, compact et lisible
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-tuning en 30 lignes, gratuitement sur Colab

### 🧑‍🏫 Cours accélérés sur les frameworks d'agents IA

*Tutoriels approfondis sur les principaux frameworks d'agents.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Agent de démarrage, sorties structurées, outils (intégrés, fonctions, tiers, MCP), mémoire, callbacks, plugins et schémas multi-agents. Indépendant du modèle.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agent de démarrage, function calling, sorties structurées, outils, mémoire, évaluation, handoffs, orchestration en essaim et logique de routage.

---

<div align="center">

⭐ **[Ajoutez une étoile au dépôt](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** pour être averti dès la sortie de nouveaux modèles.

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

<sub>Apache-2.0 · Voir <a href="LICENSE">LICENSE</a> · Forkez-le, déployez-le, vendez-le.</sub>

</div>
