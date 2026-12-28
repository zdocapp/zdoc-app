<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. Agents IA, Skills et applications RAG. 150K étoiles sur GitHub."></a>
</h1>

<div align="center">

Agents IA, skills et applications RAG conçus avec Gemini, OpenAI GPT, Claude et des modèles open source.

**100 % gratuit et open source.** Clonez-le,&nbsp;déployez-le,&nbsp;vendez-le.

[🚀 Démarrage rapide](#-quick-start) · [📂 Tous les modèles](#-browse-all-templates) · [📖 Tutoriels](https://www.theunwindai.com)

</div>

## Projets mis en avant

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live transforme votre voix en schéma modifiable"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="Recueille un sinistre pour examen par un expert"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="Enregistre une modification d'interface pour une pull request"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="Compare une skill avec une version révisée"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="Teste les pull requests et signale celles qui nécessitent une revue"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="Classe les actualités pour un résumé matinal"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Démarrage rapide

Installez la skill Project Graveyard dans votre agent de codage :

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Puis demandez-lui : *« pourquoi est-ce que je ne termine jamais mes projets personnels ? »*

Ou lancez [ExcaliFlow Live](voice_ai_agents/excaliflow_live/) (Node.js 22+). Ouvrez `http://127.0.0.1:4188` pour dessiner immédiatement, ou définissez `GEMINI_API_KEY` dans `.env` pour la voix (l'utilisation de l'API peut être payante).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 De nouveaux modèles chaque semaine. [Recevez-les par e-mail avec Unwind AI](https://www.theunwindai.com).

## 📂 Parcourir tous les modèles

### 🧩 Agent Skills

*Installez une skill en une commande, puis demandez-la en langage naturel. [Parcourir toutes les skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Repère les projets personnels abandonnés, pourquoi chacun s'est arrêté et lequel relancer
*   [👁️ First Reader](agent_skills/first-reader/) - Simule des lecteurs parcourant votre brouillon et indique où ils décrochent
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Signale les modifications d'un diff qui dépassent l'intention annoncée
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstitue la raison d'être d'un morceau de code depuis son historique git
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Vérifie un manifeste pour détecter les paquets non épinglés, obsolètes ou en conflit
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Exécute des workers en parallèle avec un modèle plus puissant comme conseiller
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Transforme une note vocale en un brief que vous validez avant que l'agent n'agisse
*   [🧾 Notary](agent_skills/notary/) - Oblige votre agent à afficher une source vérifiable pour chaque chiffre avancé
*   [📨 Shift Brief](agent_skills/shift-brief/) - Empaquette une tâche et ses fichiers pour que l'agent d'un coéquipier puisse démarrer seul
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Teste et réécrit vos skills avec Gemini et Google ADK

### 🔌 Plugins pour agents de codage

*Plugins pour Antigravity, Claude Code, Codex et Cursor regroupant skills, CLI et serveurs MCP.*

*   [🎬 Open Capture](plugins/open-capture/) - Enregistre les changements d'interface et les monte en vidéos de démo pour votre pull request

### 🧰 Applications et outils autonomes

*Applications web, extensions de navigateur et playbooks d'agents prêts à l'emploi.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Dessine un schéma modifiable pendant que vous parlez avec Gemini Live
*   [🪡 Needle](advanced_llm_apps/needle/) - Recherche les pages web par sens et surligne le meilleur passage avec TypeSafe Jev
*   [🌀 Ripple](advanced_llm_apps/ripple/) - Trouve quoi modifier d'autre lorsque vous éditez un Google Doc avec TypeSafe Jev
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Remplace l'écran d'accueil plein de publicités de votre smart TV par vos propres photos

### 🌱 Agents IA pour débuter

*Commencez avec un fichier CSV ou un itinéraire, puis passez aux conférences de résultats et aux registres publics.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Répond en langage naturel aux questions sur n'importe quel fichier CSV ou Excel
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - Planifie des voyages jour par jour avec OpenAI ou un modèle local
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Paie ses données à l'appel depuis son propre portefeuille, sans abonnement
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Pose la même question à plusieurs LLM et combine leurs réponses
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Étudie un sujet avec plusieurs agents et rédige un rapport sourcé
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - Autorise, bloque ou demande une validation humaine pour chaque action d'agent
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - Transforme des photos de pièces en plan de rénovation et rendus Nano Banana Pro
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Évalue les signaux de GitHub, arXiv et Hacker News dans un condensé unique
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - Analyse une startup et rédige un dossier d'investissement
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Étudie un marché sur le web et recommande une stratégie
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Évalue une architecture logicielle avec DeepSeek R1 et Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analyse votre budget, vos dettes et votre épargne pour bâtir un plan
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Ébauche un synopsis et propose un casting à partir de votre idée
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Compare des actions à l'aide des données Yahoo Finance et de l'actualité
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Analyse une conférence de résultats YouTube en synchronisation avec la lecture
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Élabore des plans nutritionnels et sportifs adaptés à vos objectifs
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - Étudie comment les concurrents lancent leurs produits
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Repère les crèches dont les dossiers publics présentent des incohérences
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Recherche, rédige et édite des articles sur n'importe quel sujet
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Construit un plan de soutien au bien-être mental avec une équipe d'agents
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Prépare contexte, tendances sectorielles et stratégie pour une réunion
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Traduit un objectif en code avec EvoAgentX, puis le vérifie et le corrige
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - Crée des fiches concurrentielles à partir de recherches en direct

### ⏰ Agents permanents

*Agents d'arrière-plan exécutés selon un calendrier pour signaler ce qui mérite votre attention.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Envoie un résumé quotidien classé sur Slack ou par e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Vous alerte des changements majeurs, correctifs de sécurité et ruptures de compatibilité

### 🤝 Équipes multi-agents

*Plusieurs agents se partagent une même mission, chacun avec son propre rôle.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - Montre comment 100 agents partagent 20 workers tout en conservant leurs fichiers
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Transforme les sites de concurrents en rapports détaillés
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Développe un concept de jeu avec une équipe de spécialistes en design
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Révise des contrats et élabore une stratégie juridique, dans le cloud ou en local
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Trie les CV, rédige les réponses et planifie les entretiens
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - Recherche des biens, analyse le marché et suggère des options
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Résout un problème de code à partir d'une photo et exécute le programme
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Critique une page d'atterrissage et crée une version améliorée
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Planifie vols, hôtels, activités et budget d'un voyage
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Fait analyser un diff séparément par trois modèles avant qu'ils en débattent
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Clone et teste chaque semaine les nouvelles PR de votre dépôt dans OpenBot

### 🔊 Agents vocaux IA

*Des agents qui écoutent, parlent et peuvent parfois voir grâce à votre caméra.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Crée des visites guidées audio selon votre position et vos centres d'intérêt
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Répond à voix haute aux questions de support à partir de votre documentation
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Enregistre les sinistres à la voix et inspecte les dégâts par caméra

### 🪟 UI générative et frontends agentiques

*Des agents qui construisent l'interface en travaillant : tableaux de bord, graphes, composants et applications MCP.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Crée une application MCP à partir d'une description et l'exécute dans un bac à sable
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - Transforme des documents ou du code en graphe de connaissances explorable
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - Met en scène deux agents négociant en direct le prix d'une voiture d'occasion
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Génère des composants shadcn/ui à partir d'un prompt en langage naturel
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Ajoute des graphiques et indicateurs en direct à un tableau de bord au fil du chat
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Réserve des voyages simulés et gère un tableau kanban dans le chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Affiche chaque étape de recherche sous forme de carte en direct dans un espace de travail
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Présente vos plans de budget, d'épargne et de dettes en cartes interactives
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Met à disposition un tableau kanban que vous éditez ensemble avec l'agent

### 🎮 Agents joueurs autonomes

*Deux agents, un plateau et des règles qui vérifient chaque coup.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Fait s'affronter deux agents aux échecs avec validation de chaque coup
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Oppose deux LLM différents coup par coup au morpion

### 🔗 Agents IA MCP

*Des agents qui accèdent aux outils, API et données via le Model Context Protocol (MCP).*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Repère les changements incompatibles avant la mise à niveau d'un paquet
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Dirige chaque requête vers un spécialiste doté de ses propres outils MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Relie les appels de fonctions OpenAI à des serveurs MCP distants
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Pilote un vrai navigateur grâce à des instructions en langage naturel

### 📚 RAG (Génération Augmentée par Récupération)

*Répondez aux questions à partir de vos propres documents, de la chaîne simple aux agents qui vérifient leurs sources.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Recherche dans le texte, les PDF, les images, l'audio et la vidéo avec citations
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - Retrouve un moment précis d'une vidéo à partir d'une description ou d'une capture
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Suit les liens entre documents et cite ses sources
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Valide chaque citation ou refuse de répondre
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Détecte les chiffres erronés dans les réponses IA sur des rapports financiers
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Évalue les documents récupérés et corrige les résultats faibles
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Répond aux questions portant sur des graphiques, images et pages PDF
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Oriente chaque question vers la bonne base de données
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Combine recherche par mots-clés, recherche vectorielle et reclassement en local
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Exécute embeddings et génération en local avec Ollama
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Discute avec vos documents grâce à Qwen, Gemma ou DeepSeek
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reformule les requêtes et cherche sur le web quand les documents ne suffisent pas
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Répond aux questions sur des articles de recherche via un pipeline LangChain

### 🎓 Cours accélérés sur les frameworks d'agents IA

*Leçons Python pratiques pour passer de votre premier agent aux systèmes multi-agents.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Couvre outils, mémoire, callbacks et équipes d'agents en 9 modules
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Couvre garde-fous, transferts et voix en 11 modules

---

<div align="center">

⭐ **[Ajoutez une étoile au dépôt](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** pour aider d'autres personnes à le découvrir.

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

<sub>Publié sous <a href="LICENSE">licence Apache-2.0</a>.</sub>

</div>
