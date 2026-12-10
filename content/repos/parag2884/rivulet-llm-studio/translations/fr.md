<div align="center">

# Rivulet LLM Studio

**Une galerie dockerisée d'agents LLM, accompagnée d'un tableau de bord qui ouvre n'importe quel projet en un clic.**

Compatible avec Azure OpenAI, Claude, Gemini, GPT et les modèles locaux.

**[Démarrage rapide](#-run-one-now)** · **[Parcourir tous les modèles](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard : un agent qui autopsie vos projets personnels abandonnés"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team : sinistres d'assurance traités par la voix en temps réel"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent : registres publics passés au crible"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills : des compétences qui se réécrivent elles-mêmes face aux évaluations"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent : photo en entrée, réaménagement photoréaliste en sortie"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent : lit Hacker News pendant votre sommeil"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 En lancer un maintenant

Tableau de bord Studio (tous les projets, Docker) :

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

Ouvrez http://localhost:8080. Sélectionnez un projet et cliquez sur **Open app**. Rivulet Claims est toujours actif sur http://localhost:4177.

Ou exécutez un seul agent Streamlit sans Docker :

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 Parcourir tous les modèles

### 🧩 Agent Skills

*Donnez de nouvelles capacités à votre agent de codage. Une commande pour l'installer, du langage naturel pour l'utiliser. Chaque skill contient du vrai code et passe un contrôle CI de sécurité et d'évaluation. Fonctionne avec Claude Code, Codex, Cursor et d'autres agents de codage. [Parcourir toutes les skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Retrouve tous les projets personnels que vous avez abandonnés, explique pourquoi chacun s'est arrêté et vous aide à terminer celui qui mérite d'être repris
*   [👁️ First Reader](agent_skills/first-reader/) - Simule de vrais lecteurs parcourant votre brouillon et indique où ils perdent intérêt, où ils arrêtent de lire et ce qu'ils retiennent ensuite, sans réécrire un seul mot
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Vérifie si un diff a dépassé son intention initiale et recommande ce qu'il faut conserver, découper ou justifier
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstitue la raison d'être d'un fichier ou d'une portion de code à partir de son commit d'introduction, des modifications ultérieures, des co-modifications et des indices d'intention
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Inspecte un manifeste de dépendances à la recherche d'épinglages de bibliothèque standard, de backports obsolètes, d'entrées non épinglées, de contraintes dupliquées et de versions retirées
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Méta-boucle avec Claude Fable 5.1 comme conseiller, GPT-6 Astra comme orchestrateur et Gemini 3.8 Flash comme exécutant
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Optimise automatiquement les skills d'agents à l'aide de Gemini et d'ADK

### 🌱 Agents IA de démarrage

*Des agents en un seul fichier qui fonctionnent avec une simple clé API : l'idéal pour débuter.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Transforme n'importe quelle URL de blog en un épisode de podcast narré
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Une équipe d'agents qui vous accompagne après une rupture
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Posez des questions sur n'importe quel fichier CSV ou Excel en langage naturel
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Analyse diagnostique de radiographies et de scanners avec Gemini
*   [😂 AI Meme Generator Agent (Navigateur)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Crée des mèmes en pilotant un vrai navigateur plutôt qu'une API d'images
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Un prompt en entrée, une piste MP3 en sortie
*   [🛫 AI Travel Agent (Local et Cloud)](starter_ai_agents/ai_travel_agent/) - Itinéraires de voyage personnalisés jour par jour
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Un agent doté d'un portefeuille qui paie à l'appel les données dont il a besoin, sans clé API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Analyse vidéo et recherche web réunies dans un seul agent
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Plusieurs LLM répondent, un modèle agrège la meilleure réponse
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Analyse boursière en temps réel propulsée par Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Recherche thématique multi-agents avec le SDK OpenAI Agents
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Décrivez ce que vous voulez extraire et l'agent effectue le scraping

### 🚀 Agents IA avancés

*Des agents proches de la production avec outils, mémoire et raisonnement en plusieurs étapes.*

*   [🏚️ 🍌 AI Home Renovation Agent avec Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Photos de votre intérieur en entrée, plan de rénovation et rendus photoréalistes en sortie
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrège et évalue des signaux techniques dans un condensé quotidien de veille
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Recherche web approfondie avec OpenAI Agents SDK et Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Analyse multi-agents d'investissements dans des startups avec Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Recherche en plusieurs phases avec conversations avec état et infographies générées automatiquement
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Analyse de marché et recommandations stratégiques appuyées par la recherche web en direct
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revues d'architecture combinant le raisonnement de DeepSeek R1 et Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analyse personnalisée du budget, des dettes et de l'épargne
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Ébauches de scénario et idées de casting à partir d'un pitch d'une ligne
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Rapports comparatifs d'actions construits à partir des données Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Transforme les conférences de résultats YouTube en espace d'analyse synchronisé avec la lecture
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Programmes alimentaires et sportifs sur mesure selon vos objectifs
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Veille commerciale sur les lancements de produits concurrents
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Recoupe les registres publics pour repérer les établissements suspects
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Recherche, rédige et édite des articles sur n'importe quel sujet
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Une équipe d'agents coordonnée pour élaborer des plans de soutien au bien-être mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexte, éclairages sectoriels et notes stratégiques avant d'entrer en réunion
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Des agents qui réécrivent leurs propres workflows avec EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Génère des fiches commerciales concurrentielles en temps réel
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Sélectionne vos sources de confiance pour créer des synthèses et des podcasts générés
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ externe</sub> - Agent open source qui pilote un véritable navigateur
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Chaque agent vérifié, chaque action inscrite dans une piste d'audit chaînée par hachage

### 🛰️ Agents toujours actifs

*Des agents en arrière-plan qui s'exécutent selon un calendrier ou des événements, surveillent l'évolution du contexte, décident ce qui mérite attention et livrent de manière proactive mises à jour, artefacts ou actions.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Un éclaireur planifié qui envoie chaque jour une synthèse classée sur Slack ou par e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Surveille les sorties de dépendances et vous alerte sur les changements incompatibles, dépréciations, failles de sécurité et versions majeures

### 🤝 Équipes multi-agents

*Plusieurs agents collaborent pour accomplir des tâches complexes et interdisciplinaires.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Analyses concurrentielles structurées directement issues de leurs sites web
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Une équipe d'analystes financiers en 20 lignes de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Concepts complets de jeux élaborés par un essaim de spécialistes du design
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Travail d'équipe entre agents avec routage et repli, basé sur AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud et Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Recherche, analyse de contrats et stratégie assurées par une équipe juridique complète
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Du tri de CV à la planification des entretiens, de bout en bout
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Recherche immobilière, analyse de marché et recommandations
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Une agence numérique qui cadre et planifie votre projet logiciel
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Un corps enseignant d'agents qui bâtit votre parcours d'apprentissage complet
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Prenez en photo un exercice de code et obtenez une solution exécutée en bac à sable
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Critiques de design réalisées par un panel d'experts propulsé par Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Retours sur une page de destination accompagnés d'une version améliorée générée automatiquement
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Un itinéraire de voyage complet conçu par une équipe

### 🗣️ Agents IA vocaux

*Des agents voix-vers-voix s'appuyant sur des API vocales en temps réel.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Visites audio autonomes adaptées à votre position, vos centres d'intérêt et votre rythme
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Réponses vocales ancrées dans votre propre documentation
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Prise de déclaration vocale qui rédige un dossier Rivulet, examine les dégâts via la webcam et schématise l'incident
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Posez des questions à vos PDF et écoutez les réponses
*   [🎙️ OpenSource Voice Dictation Agent (clone de Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externe</sub> - Dictée vocale open source qui saisit le texte là où vous parlez

### 🖼️ Interface générative et frontends agentiques

*Des agents qui affichent de véritables composants d'interface interactifs, pas seulement du texte : formulaires, cartes, graphiques, plans modifiables.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Un tableau kanban piloté par chat sur lequel vous collaborez avec l'agent
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Plans de budget, d'épargne et de remboursement rendus sous forme de cartes interactives
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Décrivez un tableau de bord dans le chat et les graphiques s'assemblent sur un canevas en direct
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Décrivez une application MCP et obtenez une instance fonctionnelle en bac à sable
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Des applications MCP qui rendent une vraie interface interactive, recherche de vols incluse
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Générez par chat des composants shadcn prêts pour la production
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Une recherche où chaque appel d'outil s'affiche sous forme de carte d'espace de travail en direct

### 🎮 Agents autonomes de jeu

*Des agents qui jouent de bout en bout : raisonnement, stratégie et action.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 écrit du code PyGame et des agents navigateur l'exécutent en direct
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agent Blancs contre Agent Noirs avec coups validés
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Deux LLM distincts s'affrontent coup par coup

### ♾️ Agents IA MCP

*Des agents connectés à des outils et données externes via le Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Pilotez un vrai navigateur en langage naturel via MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explorez et analysez n'importe quel dépôt en langage naturel
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Dialoguez avec vos pages Notion depuis le terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Itinéraires construits sur les données en direct d'Airbnb et de Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Des agents spécialistes, chacun relié à son propre serveur MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Connecte directement le function calling d'OpenAI à un serveur MCP distant

### 📀 RAG (Génération Augmentée par Récupération)

*Des pipelines de récupération, des chaînes simples jusqu'au RAG agentique et multi-sources.*

*   [🔥 Agentic RAG avec Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agentique entièrement local avec EmbeddingGemma et Llama 3.2
*   [🧐 Agentic RAG avec Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Suivez le raisonnement étape par étape de l'agent lors de la récupération
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Recherche agentique sur des articles de blog, construite avec LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o répond à partir de vos PDF et bascule sur la recherche web si nécessaire
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG managé : passez du magasin de données au chat ancré en quelques minutes
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Une récupération qui s'auto-évalue et relance une recherche avant de répondre
*   [📎 Typed Agentic RAG avec Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Réponses validées avec citations exactes ou refus lorsque les preuves sont insuffisantes
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Raisonnement local DeepSeek sur vos propres documents
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Réécriture de requêtes et repli web avec Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - Recherche par mots-clés et vectorielle alimentant Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Discutez avec n'importe quelle page web, totalement hors ligne
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Recherche hybride entièrement exécutée sur votre machine
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texte, PDF, images, audio et vidéo répondus avec citations
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 et Qdrant, sans clé API requise
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Un service RAG de production en moins de 50 lignes
*   [✨ RAG Agent avec Cohere](rag_tutorials/rag_agent_cohere/) - Récupération Command R7B avec repli sur la recherche web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Le pipeline minimal de récupération, appliqué à la recherche pharmaceutique
*   [📠 RAG avec Database Routing](rag_tutorials/rag_database_routing/) - Oriente automatiquement chaque question vers la bonne base de données
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Posez des questions sur des images et des pages PDF avec Embed-4
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Identifiez méthodiquement pourquoi votre pipeline RAG se trompe
*   [🕸️ Knowledge Graph RAG avec citations](rag_tutorials/knowledge_graph_rag_citations/) - Réponses multi-sauts avec attribution de sources vérifiable

### 💾 Applications LLM avec mémoire

*Des agents et chatbots qui mémorisent les conversations et l'état de l'utilisateur d'une session à l'autre.*

*   [💾 AI ArXiv Agent avec mémoire](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Recherche d'articles qui retient vos centres d'intérêt scientifiques
*   [🛩️ AI Travel Agent avec mémoire](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Un assistant de voyage qui retient vos préférences
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat avec persistance de session propulsé par Llama 3
*   [📝 LLM App avec mémoire personnalisée](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Un chatbot qui conserve le contexte au fil des conversations
*   [🗄️ Local ChatGPT Clone avec mémoire](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Entièrement local, avec une mémoire personnelle par utilisateur
*   [🧠 Application Multi-LLM avec mémoire partagée](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Différents modèles, une seule mémoire conversationnelle partagée

### 💬 Discuter avec X

*Transformez n'importe quelle source de données en interface conversationnelle.*

*   [💬 Chat avec GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - N'importe quel dépôt interrogé en 30 lignes de RAG
*   [📨 Chat avec Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Posez des questions à votre boîte de réception
*   [📄 Chat avec PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Le grand classique, en 30 lignes de Python
*   [📚 Chat avec des articles scientifiques (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explorez arXiv de manière conversationnelle avec GPT-4o
*   [📝 Chat avec Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Discutez avec les archives de n'importe quelle newsletter
*   [📽️ Chat avec des vidéos YouTube](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Interrogez des vidéos grâce à leurs transcriptions

### 🎯 Outils d'optimisation LLM

*Réduisez la consommation de jetons, la taille du contexte et les coûts d'API sans sacrifier la qualité.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Réduisez les coûts d'API LLM de 30 à 60 % grâce au format TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Réduisez les coûts d'API LLM de 50 à 90 %

### 🔧 Fine-tuning de LLM

*Des recettes de fine-tuning de bout en bout pour les modèles open source.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA 4 bits avec Unsloth, compact et lisible
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Fine-tuning en 30 lignes, gratuitement sur Colab

### 🧑‍🏫 Cours accélérés sur les frameworks d'agents IA

*Des tutoriels approfondis sur les principaux frameworks d'agents.*

*   [Cours accéléré Google ADK](ai_agent_framework_crash_course/google_adk_crash_course/) - Agent de départ, sorties structurées, outils (intégrés, fonctions, tiers, MCP), mémoire, callbacks, plugins et modèles multi-agents. Indépendant du modèle.
*   [Cours accéléré OpenAI Agents SDK](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agent de départ, function calling, sorties structurées, outils, mémoire, évaluation, handoffs, orchestration d'essaims et logique de routage.

---

<div align="center">

⭐ **[Ajoutez une étoile au dépôt](https://github.com/parag2884/rivulet-llm-studio/stargazers)** pour être averti lors de l'ajout de nouveaux modèles.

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

<sub>Apache-2.0 · Voir <a href="LICENSE">LICENSE</a> · Forkez-le, livrez-le, vendez-le.</sub>

</div>
