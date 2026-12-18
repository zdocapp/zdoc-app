<div align="center">

# Awesome LLM Apps

**Más de 100 agentes de IA, habilidades de agente (Agent Skills) y aplicaciones RAG de código abierto. Construidos a mano, probados de extremo a extremo, Apache-2.0.**

Clónalo, impleméntalo, véndelo: 100 % gratuito y de código abierto

Funciona con Claude, Gemini, GPT, DeepSeek, Llama, Qwen y otros modelos de código abierto.

**[Tutoriales paso a paso en Unwind AI](https://www.theunwindai.com)** · **[Inicio rápido](#-run-one-now)** · **[Explorar todas las plantillas](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Destacado en Trendshift como el repositorio n.º 1 del día">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: un agente que analiza tus proyectos paralelos abandonados"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: reclamaciones por voz gestionadas en tiempo real"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: registros públicos contrastados al detalle"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: habilidades que se reescriben a sí mismas frente a evaluaciones"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent: prueba cada nueva pull request por su cuenta"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: lee Hacker News mientras duermes"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Ejecuta uno ahora

Dale a tu agente de programación una nueva habilidad en 10 segundos:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Después pregúntale: *"¿por qué nunca termino mis proyectos paralelos?"*

O clona y ejecuta cualquier agente en 30 segundos:

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 Cada semana se publican nuevas plantillas. [Recíbelas en tu bandeja de entrada en Unwind AI](https://www.theunwindai.com).

## 📂 Explorar todas las plantillas

### 🧩 Agent Skills

*Dota a tu agente de programación de nuevas capacidades. Un comando para instalar, lenguaje natural para usar. Cada habilidad incluye código real y pasa una puerta de CI de seguridad y evaluación. Funciona con Claude Code, Codex, Cursor y otros agentes de programación. [Explorar todas las habilidades →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encuentra cada proyecto paralelo que abandonaste, te dice por qué murió cada uno y te ayuda a terminar el que vale la pena retomar
*   [👁️ First Reader](agent_skills/first-reader/) - Simula lectores reales recorriendo tu borrador e informa dónde pierden el interés, dónde dejan de leer y qué recuerdan después, sin reescribir una sola palabra
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Comprueba si un diff creció más allá de su propósito declarado y recomienda qué mantener, dividir o justificar
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstruye por qué existe un archivo o región de código a partir de su commit inicial, ediciones posteriores, cambios conjuntos y pistas de intención
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Revisa un manifiesto de dependencias en busca de fijaciones de la biblioteca estándar, backports obsoletos, entradas sin fijar, restricciones duplicadas y versiones retiradas
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Meta-bucle con Claude Fable 5.1 como asesor, GPT-6 Astra como orquestador y Gemini 3.8 Flash como trabajador
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Convierte un monólogo de voz en un resumen fácil de escanear, aislando las suposiciones del modelo y marcando tus cambios de opinión
*   [🧾 Notary](agent_skills/notary/) - Hace que tu agente muestre un recibo verificable por cada número que reporta, para que una cifra obsoleta o inventada nunca llegue a tu resumen
*   [📨 Shift Brief](agent_skills/shift-brief/) - Entrega una subtarea a un compañero de laboratorio como un paquete con el que su agente puede empezar por sí solo, revisado en busca de archivos faltantes y secretos filtrados antes de enviarlo
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Optimiza automáticamente habilidades de agente con Gemini y ADK
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - Revisa el texto árabe en busca de problemas ocultos de codificación, puntuación y dígitos (formas de presentación de PDF, letras persas parecidas, tatweel, controles bidi) y aplica solo correcciones mecánicas seguras

### 🔌 Plugins para agentes de programación

*Plugins completos que agrupan servidores MCP, Agent Skills y CLIs para Antigravity, Claude Code, Codex y Cursor.*

*   [🎬 Open Capture](plugins/open-capture/) - Permite que tu agente de programación grabe cambios de UI, los edite en vídeos de demostración nítidos o comparativas Antes/Después con ocultación de privacidad, y los deje listos para tu PR

### 🛠️ Aplicaciones y herramientas independientes

*Aplicaciones web independientes, herramientas creativas, extensiones de navegador y playbooks de agentes para flujos de trabajo cotidianos.*

*   [✏️ ExcaliFlow - Diagramas dibujados a mano con flujos animados en vivo y MCP App](advanced_llm_apps/excaliflow/) - Esboza arquitecturas de sistemas y flujos de agentes de IA como estudio independiente o como una MCP App interactiva para clientes compatibles con MCP Apps
*   [🪡 Needle - Una nueva forma de encontrar](advanced_llm_apps/needle/) - Busca páginas web por significado y resalta la frase fuente más relevante mediante una extensión de Chrome impulsada por TypeSafe Jev
*   [🌀 Ripple - Cambia una cosa, descubre qué más debe cambiar](advanced_llm_apps/ripple/) - Detecta inconsistencias relacionadas y correcciones sugeridas mientras editas un Google Doc, usando TypeSafe Jev y Gemini
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Entrega un solo archivo a un agente de programación y cambiará la pantalla de inicio llena de anuncios de tu Smart TV por tus propias fotos

### 🌱 Agentes de IA iniciales

*Agentes de un solo archivo que funcionan solo con una clave de API: un excelente punto de partida.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Convierte cualquier URL de blog en un episodio de pódcast narrado
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Un equipo de agentes que te acompaña durante el proceso posterior a una ruptura
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Haz preguntas a cualquier archivo CSV o Excel en lenguaje natural
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Análisis diagnóstico de radiografías y escáneres con Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Crea memes controlando un navegador real, no una API de imágenes
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Prompt de entrada, pista MP3 de salida
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - Itinerarios de viaje personalizados día a día
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Un agente con billetera que paga por llamada por los datos que necesita, sin claves de API
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Análisis de vídeo más búsqueda web en un solo agente
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Varios LLM responden y uno agrega la mejor respuesta
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Análisis bursátil en tiempo real impulsado por Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Investigación de temas multiagente con OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Describe qué extraer y el agente realiza el scraping

### 🚀 Agentes de IA avanzados

*Agentes listos para producción con herramientas, memoria y razonamiento en varios pasos.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Fotos de tu espacio de entrada, plan de reforma y renders fotorrealistas de salida
*   [🧠 DevPulse AI - Inteligencia de señales multiagente](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Agrega y puntúa señales técnicas en un resumen diario de inteligencia
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Investigación web exhaustiva con OpenAI Agents SDK y Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Análisis multiagente de inversión en startups con Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Investigación multifase con conversaciones con estado e infografías autogeneradas
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Análisis de mercado y recomendaciones estratégicas con investigación web en vivo
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisiones de arquitectura combinando el razonamiento de DeepSeek R1 con Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Análisis personalizado de presupuesto, deudas y ahorro
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Borradores de guion e ideas de reparto a partir de un concepto de película en una línea
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Informes comparativos de acciones basados en datos de Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Convierte conferencias de resultados en YouTube en un espacio de análisis sincronizado con la reproducción
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Planes de dieta y entrenamiento adaptados a tus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Inteligencia go-to-market sobre lanzamientos de competidores
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Cruza registros públicos para señalar instalaciones que no cuadran
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Investiga, redacta y edita artículos sobre cualquier tema
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Un equipo de agentes coordinado para planes de apoyo al bienestar mental
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Contexto, tendencias del sector y resúmenes estratégicos antes de entrar a una reunión
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Agentes que reescriben sus propios flujos de trabajo con EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Genera tarjetas competitivas de ventas en tiempo real
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Selecciona tus fuentes fiables para crear resúmenes y pódcasts generados
*   [🌐 Openwork - Agente abierto de automatización de navegador](https://github.com/accomplish-ai/coworker) <sub>↗ externo</sub> - Agente de código abierto que opera un navegador real
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Cada agente verificado, cada acción en un registro de auditoría encadenado por hash

### 🛰️ Agentes siempre activos (Always-on)

*Agentes en segundo plano que se ejecutan según horarios o eventos, monitorizan cambios de contexto, deciden qué requiere atención y entregan actualizaciones, entregables o acciones de forma proactiva.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Un explorador programado que envía un resumen diario priorizado a Slack o por correo electrónico
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Vigila los lanzamientos de dependencias y te informa sobre cambios incompatibles, elementos obsoletos, parches de seguridad y nuevas versiones principales

### 🤝 Equipos multiagente

*Varios agentes colaborando para completar tareas complejas e interdisciplinarias.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Análisis estructurados de competidores elaborados a partir de sus propios sitios web
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Un equipo de analistas financieros en 20 líneas de Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Conceptos completos de videojuegos creados por un enjambre de especialistas en diseño
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Trabajo en equipo de agentes con enrutamiento y respaldo, construido sobre AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Investigación, análisis de contratos y estrategia con un equipo jurídico completo
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Desde el filtrado de currículums hasta la programación de entrevistas, de extremo a extremo
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Búsqueda de propiedades, análisis de mercado y recomendaciones
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Una agencia digital que define el alcance y planifica tu proyecto de software
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Un claustro de agentes que construye tu ruta completa de aprendizaje
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Toma una foto de un problema de programación y obtén una solución ejecutada en un entorno aislado
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Críticas de diseño de un panel de expertos impulsado por Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Comentarios sobre páginas de destino más una versión mejorada generada automáticamente
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Un itinerario de viaje completo diseñado por un equipo
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Tres proveedores revisan el mismo diff a ciegas y luego debaten sus conclusiones de forma anónima
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Un equipo de Google ADK sobre Gemini que clona y prueba las nuevas PR de tu repositorio cada semana, en OpenBot

### 🗣️ Agentes de IA por voz

*Agentes con entrada y salida de voz mediante API de voz en tiempo real.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Audioguías autoguiadas según tu ubicación, intereses y ritmo
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Respuestas por voz basadas en tu propia documentación
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Registro de siniestros por voz en Gemini 3.8 Live que redacta un cuaderno de campo, revisa los daños mediante la cámara web y boceta el incidente
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Haz preguntas a tus PDF y escucha las respuestas
*   [🎙️ Agente de dictado por voz de código abierto (clon de Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ externo</sub> - Dictado de código abierto que escribe donde hablas

### 🖼️ UI generativa y frontends agénticos

*Agentes que renderizan componentes interactivos de interfaz, no solo texto: formularios, tarjetas, gráficos y planes editables.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Un tablero kanban impulsado por chat en el que trabajas junto al agente
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Planes de presupuesto, ahorro y deuda mostrados como tarjetas interactivas
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Describe un panel en el chat y los gráficos se ensamblan en un lienzo en vivo
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Describe una MCP app y obtén una instancia en vivo en un entorno aislado
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - MCP apps que renderizan interfaces interactivas reales, incluida la búsqueda de vuelos
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Chatea hasta obtener componentes shadcn listos para producción
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Investigación en la que cada llamada a herramienta se muestra como una tarjeta en vivo

### 🎮 Agentes autónomos de videojuegos

*Agentes que juegan partidas de principio a fin: razonamiento, estrategia y acción.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 escribe código PyGame y los agentes de navegador lo ejecutan en vivo
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Agente Blancas contra Agente Negras con jugadas validadas
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Dos LLM diferentes se enfrentan movimiento a movimiento

### ♾️ Agentes de IA con MCP

*Agentes que se conectan a herramientas y datos externos mediante el Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controla un navegador real con lenguaje natural a través de MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Explora y analiza cualquier repositorio en lenguaje natural
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Habla con tus páginas de Notion desde la terminal
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Itinerarios creados con datos en vivo de Airbnb y Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Agentes especialistas, cada uno conectado a su propio servidor MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecta el function calling de OpenAI directamente a un servidor MCP remoto
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Descubre qué rompe una actualización a partir de la documentación de librerías y repositorios de GitHub mediante MCP
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - Diagramas de arquitectura animados dibujados a mano que se muestran directamente dentro de cualquier cliente compatible con MCP Apps (Claude, ChatGPT, Antigravity, VS Code, etc.)

### 📀 RAG (Retrieval Augmented Generation)

*Pipelines de recuperación, desde cadenas simples hasta arquitecturas agénticas y multifuente.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - RAG agéntico totalmente local con EmbeddingGemma y Llama 3.2
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Observa el razonamiento paso a paso del agente mientras recupera información
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Búsqueda agéntica sobre contenido de blogs, construida con LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o responde a partir de tus PDF y recurre a búsqueda web si hace falta
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - RAG gestionado: del almacén de datos al chat fundamentado en minutos
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Recuperación que se autoevalúa y reintenta antes de responder
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Respuestas validadas con citas exactas o rechazo cuando la evidencia es débil
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Razonamiento local de DeepSeek sobre tus propios documentos
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescritura de consultas y respaldo web con Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - Búsqueda por palabras clave más búsqueda vectorial alimentando a Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Chatea con cualquier página web, completamente sin conexión
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Búsqueda híbrida ejecutándose por completo en tu equipo
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Texto, PDF, imágenes, audio y vídeo respondidos con citas
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 y Qdrant, sin necesidad de claves de API
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Un servicio RAG de producción en menos de 50 líneas
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - Recuperación con Command R7B y respaldo de búsqueda web
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - El pipeline mínimo de recuperación, aplicado a investigación farmacéutica
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Enruta automáticamente cada pregunta a la base de datos adecuada
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Haz preguntas sobre imágenes y páginas PDF con Embed-4
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Detecta citas con años incorrectos y entradas sin respaldo recalculando las respuestas del LLM a partir de las celdas del PDF
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Descubre sistemáticamente por qué falla tu pipeline RAG
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Respuestas multisalto con atribución verificable de fuentes

### 💾 Aplicaciones LLM con memoria

*Agentes y chatbots que recuerdan conversaciones y el estado del usuario entre sesiones.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Búsqueda de artículos que recuerda tus intereses de investigación
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Un asistente de viajes que recuerda tus preferencias
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Chat persistente entre sesiones con Llama 3
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Un chatbot que mantiene el contexto entre conversaciones
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Totalmente local, con memoria personal por usuario
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Diferentes modelos compartiendo una misma memoria conversacional

### 💬 Chatea con X

*Convierte cualquier fuente de datos en una interfaz de chat.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Cualquier repositorio respondido en 30 líneas de RAG
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Haz preguntas a tu bandeja de entrada
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - El clásico, en 30 líneas de Python
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Explora arXiv de forma conversacional con GPT-4o
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Chatea con el archivo de cualquier boletín
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Haz preguntas a vídeos mediante sus transcripciones

### 🎯 Herramientas de optimización de LLM

*Reduce el consumo de tokens, el tamaño del contexto y el coste de la API sin perder calidad.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Reduce los costes de API de LLM entre un 30 y un 60 % usando el formato TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Reduce los costes de API de LLM entre un 50 y un 90 %

### 🔧 Ajuste fino (Fine-tuning) de LLM

*Recetas de ajuste fino de extremo a extremo para modelos de código abierto.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - LoRA de 4 bits con Unsloth, compacto y legible
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Ajuste fino en 30 líneas, gratis en Colab

### 🧑‍🏫 Cursos intensivos de frameworks de agentes de IA

*Tutoriales en profundidad sobre los principales frameworks de agentes.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Agente inicial, salidas estructuradas, herramientas (integradas, funciones, de terceros, MCP), memoria, callbacks, plugins y patrones multiagente. Agnóstico al modelo.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Agente inicial, function calling, salidas estructuradas, herramientas, memoria, evaluación, handoffs, orquestación en enjambre y lógica de enrutamiento.

---

<div align="center">

⭐ **[Dale estrella al repositorio](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** para recibir notificaciones cuando se publiquen nuevas plantillas.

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

<sub>Apache-2.0 · Ver <a href="LICENSE">LICENSE</a> · Haz fork, impleméntalo, véndelo.</sub>

</div>
