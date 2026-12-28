<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. Agentes de IA, Skills y aplicaciones RAG. 150K estrellas en GitHub."></a>
</h1>

<div align="center">

Agentes de IA, skills y aplicaciones RAG construidas con Gemini, OpenAI GPT, Claude y modelos de código abierto.

**100% gratis y de código abierto.** Clónalo,&nbsp;publícalo,&nbsp;véndelo.

[🚀 Inicio rápido](#-quick-start) · [📂 Todas las plantillas](#-browse-all-templates) · [📖 Tutoriales](https://www.theunwindai.com)

</div>

## Proyectos destacados

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live convierte tu voz en un diagrama editable"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="Recopila una reclamación para que un perito la revise"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="Graba un cambio de interfaz para un pull request"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="Compara una skill con una versión revisada"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="Prueba pull requests y marca los que necesitan revisión"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="Clasifica historias para un resumen matutino"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Inicio rápido

Instala la skill Project Graveyard en tu agente de programación:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Luego pregúntale: *"¿por qué nunca termino mis proyectos paralelos?"*

O ejecuta [ExcaliFlow Live](voice_ai_agents/excaliflow_live/) (Node.js 22+). Abre `http://127.0.0.1:4188` para dibujar al instante, o configura `GEMINI_API_KEY` en `.env` para usar voz (el uso de la API puede generar costes).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 Nuevas plantillas cada semana. [Recíbelas en tu correo desde Unwind AI](https://www.theunwindai.com).

## 📂 Explorar todas las plantillas

### 🧩 Agent Skills

*Instala una skill con un solo comando y pídela en lenguaje natural. [Ver todas las skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encuentra proyectos paralelos abandonados, por qué murió cada uno y cuál revivir
*   [👁️ First Reader](agent_skills/first-reader/) - Simula lectores recorriendo tu borrador y señala dónde dejan de leer
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Señala cambios en un diff que van más allá de su propósito declarado
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstruye por qué existe un fragmento de código a partir de su historial git
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Revisa un manifiesto en busca de paquetes sin versión fijada, obsoletos o en conflicto
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Ejecuta workers en paralelo con un modelo más potente como asesor
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Convierte un audio espontáneo en un resumen que apruebas antes de que el agente actúe
*   [🧾 Notary](agent_skills/notary/) - Obliga al agente a mostrar una fuente verificable para cada cifra que reporta
*   [📨 Shift Brief](agent_skills/shift-brief/) - Empaqueta una tarea y sus archivos para que el agente de un compañero pueda empezar solo
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Prueba y reescribe tus skills con Gemini y Google ADK

### 🔌 Plugins para agentes de programación

*Plugins para Antigravity, Claude Code, Codex y Cursor que reúnen skills, CLIs y servidores MCP.*

*   [🎬 Open Capture](plugins/open-capture/) - Graba cambios de interfaz y los edita en vídeos de demostración para tu pull request

### 🧰 Aplicaciones y herramientas independientes

*Aplicaciones web, extensiones de navegador y playbooks de agentes listos para usar.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Dibuja un diagrama editable mientras hablas usando Gemini Live
*   [🪡 Needle](advanced_llm_apps/needle/) - Busca páginas web por significado y resalta la mejor coincidencia con TypeSafe Jev
*   [🌀 Ripple](advanced_llm_apps/ripple/) - Encuentra qué más cambiar cuando editas un documento de Google Docs con TypeSafe Jev
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Sustituye la pantalla de inicio llena de anuncios de tu smart TV por tus propias fotos

### 🌱 Agentes de IA iniciales

*Empieza con un CSV o un plan de viaje y avanza hasta llamadas de resultados y registros públicos.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Responde preguntas en lenguaje natural sobre cualquier archivo CSV o Excel
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - Planifica viajes día a día con OpenAI o un modelo local
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Paga por datos por llamada desde su propia billetera, sin suscripciones
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Hace la misma pregunta a varios LLMs y combina sus respuestas
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Investiga un tema con varios agentes y redacta un informe con citas
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - Permite, bloquea o pide aprobación humana para cada acción del agente
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - Convierte fotos de habitaciones en un plan y renders de Nano Banana Pro
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Puntúa señales de GitHub, arXiv y Hacker News en un único resumen
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - Investiga una startup y redacta un análisis de inversión
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Investiga un mercado en la web y recomienda una estrategia
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisa arquitecturas de software con DeepSeek R1 y Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analiza tu presupuesto, deudas y ahorros y diseña un plan
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Redacta el esquema de un guion y sugiere un reparto a partir de tu idea
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Compara acciones usando datos de Yahoo Finance y noticias corporativas
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Analiza una llamada de resultados de YouTube en sincronía con la reproducción
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Crea planes de dieta y entrenamiento adaptados a tus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - Analiza cómo lanzan sus productos los competidores
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Señala guarderías cuyos registros públicos presentan inconsistencias
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Investiga, redacta y edita artículos sobre cualquier tema
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Elabora un plan de apoyo para el bienestar mental con un equipo de agentes
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Prepara contexto, análisis del sector y estrategia para una reunión
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Convierte un objetivo en código con EvoAgentX, luego lo comprueba y corrige
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - Crea tarjetas de batalla a partir de investigación en vivo de competidores

### ⏰ Agentes siempre activos

*Agentes en segundo plano que se ejecutan según un horario y te avisan de lo que requiere tu atención.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Envía un resumen diario clasificado por Slack o correo electrónico
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Te alerta sobre cambios incompatibles, parches de seguridad y lanzamientos mayores de dependencias

### 🤝 Equipos multiagente

*Varios agentes se reparten una tarea, cada uno con su propio rol.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - Muestra cómo 100 agentes comparten 20 workers y conservan sus archivos
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Convierte sitios web de competidores en informes detallados
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Desarrolla un concepto de videojuego con un equipo de especialistas en diseño
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Revisa contratos y planifica estrategias legales, en la nube o en local
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Filtra currículums, redacta respuestas y programa entrevistas
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - Busca propiedades, analiza el mercado y sugiere opciones
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Resuelve un problema de programación a partir de una foto y ejecuta el código
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Evalúa una landing page y genera una versión mejorada
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Planifica vuelos, hoteles, actividades y presupuesto de un viaje
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Hace que tres modelos revisen un diff por separado y luego lo debatan
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Clona y prueba los nuevos PRs de tu repositorio cada semana en OpenBot

### 🔊 Agentes de voz con IA

*Agentes que escuchan, hablan y, en algunos casos, ven a través de tu cámara.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Crea recorridos a pie narrados según tu ubicación e intereses
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Responde preguntas de soporte en voz alta usando tu propia documentación
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Recibe reclamaciones por voz e inspecciona daños por cámara

### 🪟 UI generativa y frontends agénticos

*Agentes que construyen la interfaz mientras trabajan: paneles, grafos, componentes y apps MCP.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Crea una aplicación MCP a partir de una descripción y la ejecuta en un sandbox
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - Convierte documentos o código en un grafo de conocimiento explorable
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - Muestra a dos agentes regateando en vivo por un coche usado
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Genera componentes shadcn/ui a partir de un prompt en lenguaje natural
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Añade gráficos y métricas en vivo a un panel mientras chateas
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Reserva viajes simulados y gestiona un tablero kanban en el chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Muestra cada paso de la investigación como una tarjeta en vivo en un espacio de trabajo
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Presenta planes de presupuesto, ahorro y deudas como tarjetas interactivas
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Te ofrece un tablero kanban que tú y el agente podéis editar juntos

### 🎮 Agentes autónomos de juegos

*Dos agentes, un tablero y reglas que validan cada movimiento.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Enfrenta a dos agentes en ajedrez con cada jugada validada
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Enfrenta a dos LLMs diferentes jugada a jugada

### 🔗 Agentes de IA con MCP

*Agentes que acceden a herramientas, APIs y datos mediante Model Context Protocol (MCP).*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Detecta cambios incompatibles antes de actualizar un paquete
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Dirige cada solicitud a un especialista con sus propias herramientas MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecta las llamadas a funciones de OpenAI con servidores MCP remotos
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controla un navegador real con comandos en lenguaje natural

### 📚 RAG (Generación Aumentada por Recuperación)

*Responde preguntas a partir de tus propios documentos, desde una cadena básica hasta agentes que verifican sus fuentes.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Busca en texto, PDFs, imágenes, audio y vídeo con citas
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - Encuentra un momento de un vídeo a partir de una descripción o captura
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Sigue enlaces entre documentos y cita las fuentes
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Valida cada cita o se niega a responder
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Detecta cifras erróneas en respuestas de IA sobre informes financieros
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Evalúa los documentos recuperados y corrige resultados débiles
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Responde preguntas sobre gráficos, imágenes y páginas PDF
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Envía cada pregunta a la base de datos adecuada
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Combina búsqueda por palabras clave, búsqueda vectorial y reordenamiento en local
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Ejecuta embeddings y generación en local con Ollama
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Chatea con documentos usando Qwen, Gemma o DeepSeek
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescribe consultas y busca en la web cuando los documentos no bastan
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Responde preguntas sobre artículos de investigación con un pipeline de LangChain

### 🎓 Cursos intensivos de frameworks de agentes de IA

*Lecciones prácticas de Python desde tu primer agente hasta sistemas multiagente.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Cubre herramientas, memoria, callbacks y equipos de agentes en 9 módulos
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Cubre barreras de seguridad, transferencias y voz en 11 módulos

---

<div align="center">

⭐ **[Dale una estrella al repositorio](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** para ayudar a que otros lo descubran.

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

<sub>Publicado bajo la <a href="LICENSE">licencia Apache-2.0</a>.</sub>

</div>
