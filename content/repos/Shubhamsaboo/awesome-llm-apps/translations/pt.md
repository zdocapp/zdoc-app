<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. Agentes de IA, Skills e aplicativos RAG. 150K estrelas no GitHub."></a>
</h1>

<div align="center">

Agentes de IA, skills e aplicativos RAG construídos com Gemini, OpenAI GPT, Claude e modelos de código aberto.

**100% gratuito e de código aberto.** Clone,&nbsp;publique,&nbsp;venda.

[🚀 Início rápido](#-quick-start) · [📂 Todos os modelos](#-browse-all-templates) · [📖 Tutoriais](https://www.theunwindai.com)

</div>

## Projetos em destaque

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live transforma sua voz em um diagrama editável"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="Coleta um sinistro para revisão de um avaliador"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="Grava uma alteração de UI para um pull request"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="Compara uma skill com uma versão revisada"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="Testa pull requests e sinaliza os que precisam de revisão"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="Classifica notícias para um resumo matinal"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Início rápido

Instale a skill Project Graveyard no seu agente de programação:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Depois pergunte: *"por que eu nunca termino meus projetos paralelos?"*

Ou execute o [ExcaliFlow Live](voice_ai_agents/excaliflow_live/) (Node.js 22+). Abra `http://127.0.0.1:4188` para desenhar na hora, ou defina `GEMINI_API_KEY` em `.env` para usar voz (o uso da API pode gerar custos).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 Novos modelos toda semana. [Receba no seu e-mail pela Unwind AI](https://www.theunwindai.com).

## 📂 Explorar todos os modelos

### 🧩 Agent Skills

*Instale uma skill com um comando e peça em linguagem natural. [Ver todas as skills →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Encontra projetos paralelos abandonados, por que cada um parou e qual vale retomar
*   [👁️ First Reader](agent_skills/first-reader/) - Simula leitores percorrendo seu rascunho e aponta onde eles param de ler
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Sinaliza alterações em um diff que vão além da intenção declarada
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Reconstrói por que um trecho de código existe a partir do histórico git
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Verifica um manifesto em busca de pacotes sem versão fixada, obsoletos ou conflitantes
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Executa workers em paralelo com um modelo mais forte atuando como consultor
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Transforma um áudio espontâneo em um resumo que você aprova antes de o agente agir
*   [🧾 Notary](agent_skills/notary/) - Faz o agente mostrar uma fonte verificável para cada número informado
*   [📨 Shift Brief](agent_skills/shift-brief/) - Empacota uma tarefa e seus arquivos para que o agente de um colega comece sozinho
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Testa e reescreve suas skills com Gemini e Google ADK

### 🔌 Plugins para agentes de programação

*Plugins para Antigravity, Claude Code, Codex e Cursor que reúnem skills, CLIs e servidores MCP.*

*   [🎬 Open Capture](plugins/open-capture/) - Grava alterações de UI e as edita em vídeos de demonstração para seu pull request

### 🧰 Aplicativos e ferramentas independentes

*Aplicativos web, extensões de navegador e playbooks de agentes prontos para usar.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Desenha um diagrama editável enquanto você fala usando Gemini Live
*   [🪡 Needle](advanced_llm_apps/needle/) - Pesquisa páginas web por significado e destaca a melhor correspondência com TypeSafe Jev
*   [🌀 Ripple](advanced_llm_apps/ripple/) - Descobre o que mais precisa mudar quando você edita um Google Doc usando TypeSafe Jev
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Substitui a tela inicial cheia de anúncios da sua smart TV pelas suas próprias fotos

### 🌱 Agentes de IA iniciantes

*Comece com um CSV ou roteiro de viagem e avance até teleconferências de resultados e registros públicos.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Responde perguntas em linguagem natural sobre qualquer arquivo CSV ou Excel
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - Planeja viagens dia a dia com OpenAI ou um modelo local
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Paga por dados por chamada usando a própria carteira, sem assinaturas
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Faz a mesma pergunta a vários LLMs e combina as respostas
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Pesquisa um tema com vários agentes e escreve um relatório com citações
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - Permite, bloqueia ou solicita aprovação humana para cada ação do agente
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - Transforma fotos de cômodos em um plano e renderizações Nano Banana Pro
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Pontua sinais do GitHub, arXiv e Hacker News em um único resumo
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - Pesquisa uma startup e redige uma análise de investimento
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Pesquisa um mercado na web e recomenda uma estratégia
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Revisa arquiteturas de software com DeepSeek R1 e Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Analisa orçamento, dívidas e poupança e monta um plano financeiro
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Esboça um roteiro e sugere o elenco a partir da sua ideia
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Compara ações usando dados do Yahoo Finance e notícias corporativas
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Analisa uma teleconferência de resultados no YouTube em sincronia com o vídeo
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Monta planos de dieta e treino conforme seus objetivos
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - Estuda como concorrentes lançam seus produtos
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Sinaliza creches cujos registros públicos apresentam inconsistências
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Pesquisa, escreve e edita artigos sobre qualquer assunto
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Cria um plano de apoio ao bem-estar mental com uma equipe de agentes
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Prepara contexto, insights do setor e estratégia para uma reunião
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Transforma um objetivo em código com EvoAgentX, depois verifica e corrige
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - Gera battle cards a partir de pesquisa ao vivo de concorrentes

### ⏰ Agentes sempre ativos

*Agentes em segundo plano que rodam de forma agendada e reportam o que exige sua atenção.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Envia um resumo diário ranqueado para o Slack ou e-mail
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Alerta sobre breaking changes, correções de segurança e lançamentos principais de dependências

### 🤝 Equipes multiagente

*Vários agentes dividem um trabalho, cada um com seu próprio papel.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - Mostra como 100 agentes compartilham 20 workers e mantêm seus arquivos
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Transforma sites de concorrentes em relatórios detalhados
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Desenvolve um conceito de jogo com uma equipe de especialistas em design
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Revisa contratos e planeja estratégia jurídica, na nuvem ou localmente
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Faz triagem de currículos, redige respostas e agenda entrevistas
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - Busca imóveis, analisa o mercado e sugere opções
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Resolve um problema de programação a partir de uma foto e executa o código
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Avalia uma landing page e cria uma nova versão
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Planeja voos, hotéis, atividades e orçamento de uma viagem
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Faz três modelos revisarem um diff separadamente e depois debaterem
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Clona e testa os novos PRs do seu repositório toda semana no OpenBot

### 🔊 Agentes de voz com IA

*Agentes que ouvem, falam e, em alguns casos, enxergam pela sua câmera.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Cria passeios a pé narrados conforme sua localização e interesses
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Responde dúvidas de suporte por voz usando sua própria documentação
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Recebe sinistros por voz e inspeciona danos pela câmera

### 🪟 UI generativa e frontends agênticos

*Agentes que constroem a interface enquanto trabalham: painéis, grafos, componentes e apps MCP.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Cria um app MCP a partir de uma descrição e o executa em sandbox
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - Transforma documentos ou código em um grafo de conhecimento explorável
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - Mostra dois agentes pechinchando ao vivo por um carro usado
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Gera componentes shadcn/ui a partir de um prompt em linguagem natural
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Adiciona gráficos e métricas ao vivo a um painel enquanto você conversa
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Reserva viagens simuladas e opera um quadro kanban no chat
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Exibe cada etapa da pesquisa como um cartão ao vivo em um workspace
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Exibe planos de orçamento, poupança e dívidas como cartões interativos
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Oferece um quadro kanban para você e o agente editarem juntos

### 🎮 Agentes autônomos de jogos

*Dois agentes, um tabuleiro e regras que validam cada jogada.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Coloca dois agentes para jogar xadrez com cada lance validado
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Coloca dois LLMs diferentes um contra o outro, jogada a jogada

### 🔗 Agentes de IA MCP

*Agentes que acessam ferramentas, APIs e dados por meio do Model Context Protocol (MCP).*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Encontra breaking changes antes de você atualizar um pacote
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Encaminha cada solicitação a um especialista com suas próprias ferramentas MCP
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Conecta chamadas de função da OpenAI a servidores MCP remotos
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Controla um navegador real com comandos em linguagem natural

### 📚 RAG (Geração Aumentada por Recuperação)

*Responda perguntas com base nos seus próprios documentos, de uma cadeia básica a agentes que verificam suas fontes.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Pesquisa texto, PDFs, imagens, áudio e vídeo com citações
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - Encontra um momento em um vídeo a partir de uma descrição ou captura de tela
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Segue conexões entre documentos e cita as fontes
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Valida cada citação ou recusa responder
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Detecta números incorretos em respostas de IA sobre relatórios financeiros
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Avalia os documentos recuperados e corrige resultados fracos
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Responde perguntas sobre gráficos, imagens e páginas de PDF
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Envia cada pergunta ao banco de dados correto
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Combina busca por palavras-chave, busca vetorial e reordenação localmente
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Executa embeddings e geração localmente com Ollama
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Conversa com documentos usando Qwen, Gemma ou DeepSeek
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Reescreve consultas e busca na web quando os documentos não bastam
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Responde perguntas sobre artigos científicos com um pipeline LangChain

### 🎓 Cursos intensivos de frameworks de agentes de IA

*Aulas práticas em Python que vão do seu primeiro agente a sistemas multiagente.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Cobre ferramentas, memória, callbacks e equipes de agentes em 9 módulos
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Cobre guardrails, transferências e voz em 11 módulos

---

<div align="center">

⭐ **[Dê uma estrela no repositório](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** para ajudar outras pessoas a encontrá-lo.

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

<sub>Distribuído sob a <a href="LICENSE">licença Apache-2.0</a>.</sub>

</div>
