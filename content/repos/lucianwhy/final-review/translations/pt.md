# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent: dos materiais do curso a anotações com fontes, simulados e revisão de pontos fracos" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="Organize os materiais do curso em notas de revisão com fontes. Gere simulados focados nos pontos da prova. Acompanhe erros e pontos fracos para direcionar sua próxima revisão." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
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

<sub>Outros idiomas disponíveis via tradução automática no zdoc.</sub>

[Início rápido](#快速启动) · [Capacidades e implementação](#能力与实现) · [Exemplo de uso](#跑通一次复习) · [Testes](#测试) · [Arquitetura](docs/architecture.md)

Backend de agente de revisão para provas finais baseado em **LangChain + LangGraph + PostgreSQL/pgvector**. Pode ser executado de forma independente ou integrado como módulo de agente em um sistema de aprendizagem.

Recebe materiais do curso e realiza a ingestão de documentos, perguntas e respostas com fontes, geração de simulados, avaliação de respostas e feedback de pontos fracos. O arquivo original [SKILL.md](SKILL.md) é mantido como especificação de domínio; [policy.py](src/final_review/policy.py) e o fluxo de trabalho implementam as regras principais em código.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="Stack tecnológica: Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## Capacidades e implementação

| Capacidade | Implementação |
| --- | --- |
| Processamento de materiais | PDF/DOCX com MarkItDown; PPT/PPTX preservam texto nativo e são convertidos página a página em PDF e renderizados em imagens para OCR complementar em chinês/inglês; DOC antigos via LibreOffice; PNG/JPG/WebP via OCR; em seguida limpeza, chunking, Embedding e ingestão transacional |
| RAG | Filtragem por curso/capítulo → recuperação no PostgreSQL/pgvector → limiar de relevância → reordenação ponderada por fonte |
| Autenticação e isolamento | Senhas Argon2id gerenciadas pelo FastAPI, cookies de sessão HttpOnly; todas as consultas de negócio vinculadas ao `user_id` da sessão |
| Tool Calling | O modelo chama `search_course_material`, executa de fato o Retriever do LangChain e recebe `ToolMessage`; no máximo duas rodadas |
| Saída estruturada | ChatModel + PromptTemplate + Pydantic, com novas tentativas limitadas em erros de estrutura |
| Fluxo de trabalho | LangGraph `StateGraph`, roteamento condicional, ciclo de verificação de evidências, interrupção para entrada humana |
| Estratégia de revisão | Prioridade para questões reais de prova; 1 a 6 questões por ponto de conhecimento; validação de tipos e quantidade de questões; preservação de explicações de pontuação |
| Ciclo de feedback | Geração de questões → resposta do usuário → correção → atualização dos pontos fracos da sessão → priorização na próxima rodada |
| Recuperação | Checkpointer PostgreSQL personalizado salvando estado do grafo, checkpoint pai e escritas pendentes (`pending writes`) |
| Revisão de notas | Recuperar rascunhos em "Minhas Notas", editar Markdown e citações por tópico da prova, pré-visualizar diferenças, confirmar arquivamento e histórico imutável de versões oficiais; ver [Edição e confirmação de notas](docs/note-review.md) |
| Rascunhos oficiais de prova | Geração em segundo plano após confirmação da configuração, validação de tipos/pontuação/citações e revisão questão por questão; persistência de revisões Quiz/Question, recuperação e pré-visualização de respostas e fontes na conversa original e em "Simulados"; ver [Geração de rascunhos de prova](docs/quiz-draft-generation.md) |
| Edição e realização oficial | Edição de rascunho, revisão semântica, confirmação e duas versões para impressão; realização online a partir da versão confirmada, correção, visualização questão a questão e perguntas de acompanhamento. Aceitação de engenharia local: 350 testes de backend aprovados, 12 em PostgreSQL isolado aprovados, 43 no navegador aprovados; ver [Relatório de desenvolvimento M3](docs/m3-development-report-2026-10-12.md) |
| Gestão de erros (M4 Rodada 1) | A correção oficial gera automaticamente erros rastreáveis; filtragem combinada por curso, prova, capítulo, ponto de conhecimento, tipo de questão e status de domínio; marcação manual e criação de prática registrada de questão única; ver [Relatório de desenvolvimento e checklist de aceitação manual](docs/m4-round1-development-report-2026-10-21.md). Relatório e planejamento ainda aguardam desenvolvimento futuro. |
| Entrega | FastAPI `/docs`, respostas JSON, exportação Markdown separando questões e respostas, Docker Compose |

Os resultados reais de verificação do M3 estão no [Registro completo de aceitação](docs/m3-acceptance-2026-10-12.md); a inicialização local e verificações ponta a ponta estão no [Manual de operações M3](docs/m3-local-runbook.md), e a ordem de autoestudo do código-fonte na [Rota de aprendizado do código M3](docs/m3-source-learning-route.md).

```mermaid
flowchart TD
    A[Upload de material] --> B[MarkItDown / Limpeza / Chunking]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[Solicitação do usuário] --> E[Roteamento de intenção]
    E -->|Gerar prova| F[Confirmação de info da prova / interrupt]
    E -->|Perguntas e respostas| G[Modelo chama ferramenta de busca de material]
    F --> G
    C --> G
    G --> H[Q&A / Pontos de conhecimento e geração de questões]
    H --> I[Verificação de citações e conteúdo]
    I -->|Falha com tentativas restantes| G
    I -->|Q&A aprovado| J[Retornar resposta com fontes]
    I -->|Prova aprovada| K[Aguardar respostas / interrupt]
    K --> L[Correção → Atualizar pontos fracos]
    L --> M[Retornar explicações e sugestões de revisão]
    L -.Ler estado na próxima rodada.-> H
```

Existe apenas um `FinalReviewAgent`; os demais passos do diagrama são nós determinísticos ou chamadas de modelo. Decisões detalhadas em [Arquitetura](docs/architecture.md).

## Início rápido

O workbench de cursos e provas requer Python 3.11+, [uv](https://docs.astral.sh/uv/) e Docker (ou PostgreSQL + pgvector local). Perguntas e respostas e geração por IA requerem ainda um modelo de chat com suporte a Tool Calling e um modelo de Embedding; os dois modelos podem vir de provedores diferentes compatíveis com OpenAI.

O processamento local de PPT/PPTX/DOC requer LibreOffice; a renderização de páginas PPT requer `pdftoppm` do Poppler; o OCR de imagens requer Tesseract com os pacotes de idioma `chi_sim` e `eng`. Ao iniciar o Agent com Docker Compose, essas dependências são instaladas na imagem. Se faltarem ferramentas ou pacotes de idioma, o upload exibirá o motivo claro da falha. PPTs processam até 80 páginas e os resultados de busca preservam a posição do slide.

A compreensão visual de PPT/PPTX é ativada por `MATERIAL_VISION_ENABLED=true`. `MATERIAL_VISION_MODEL_ID` seleciona um ID de provedor existente em `CHAT_MODELS`; `MATERIAL_VISION_MODEL` especifica o modelo de visão disponível nessa conta, como [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus). Esse conjunto de configurações afeta apenas o processamento de materiais e não altera o modelo de chat. O worker numera separadamente texto nativo, notas do professor e imagens originais de cada página, organiza blocos de conhecimento página por página vinculando trechos de origem e verifica cada bloco contra as evidências; o OCR local fornece apenas dicas auxiliares, não podendo servir como fato primário nem ser indexado diretamente. Apenas blocos aprovados na verificação são indexados; quando um bloco fica pendente de conferência, o restante do conteúdo aprovado da mesma página é preservado, a página é marcada como "Parcialmente aprovada" e a pré-visualização lista o status, tipo de fonte e problemas de cada bloco. Dúvidas da etapa de organização devem ser eliminadas explicitamente na etapa de verificação; páginas de sumário passam por verificação de navegação separada e não participam da busca. Os fragmentos finais são texto puro preservando símbolos válidos de código. Desativar essa opção usa o fluxo de extração legado, e a pré-visualização indica claramente que não foi verificada visualmente.

O tempo limite por requisição ao modelo é controlado por `MATERIAL_VISION_TIMEOUT`, as tentativas de reparo por `MATERIAL_VISION_REPAIRS` e até `MATERIAL_VISION_CONCURRENCY` páginas (1–4) são processadas simultaneamente por material. O cache por página fica no diretório `.analysis` com o mesmo nome do arquivo original enviado; alterações no modelo, prompt ou fonte invalidam o cache. Páginas já verificadas podem ser reutilizadas em novas tentativas após falha; falta de saldo ou canal indisponível falham explicitamente sem recorrer à ingestão de OCR bruto.

Materiais antigos não mudam automaticamente. É possível usar `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` para inspecionar páginas candidatas; as candidatas ficam em `.analysis/candidate.json` e a inspeção parcial não pode ser publicada. A reconstrução completa usa `--publish`, substituindo o índice de forma transacional após verificação e Embedding enquanto preserva a versão antiga durante o processo; blocos pendentes de conferência são excluídos da busca e trechos de citações históricas são preservados separadamente. A reconstrução em lote usa `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`. Execute esses comandos a partir da raiz do projeto e, após atualizar, reinicie o worker de materiais e o backend para ativar o novo fluxo e o endpoint de pré-visualização das páginas originais.

Se as ferramentas não estiverem no `PATH` do worker, configure os caminhos absolutos dos executáveis no `.env` do projeto: `POPPLER_EXECUTABLE` (`pdftoppm`), `LIBREOFFICE_EXECUTABLE` (`soffice`), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX` aponta para o diretório que contém `chi_sim.traineddata` e `eng.traineddata`. No Windows recomenda-se usar `/`; a configuração explícita tem prioridade sobre o `PATH`, e configurações inválidas informam o respectivo item. Após alterar, reinicie o worker de processamento de materiais a partir da raiz do projeto e clique em "Tentar novamente" nos materiais com falha. Uploads duplicados com o mesmo nome e conteúdo reutilizam o material existente e não tentam novamente tarefas com falha de forma automática.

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

Abra a [documentação da API](http://127.0.0.1:8080/docs). O comando de migração lê `DATABASE_URL` do `.env`, atualizando também bancos já existentes; no Compose, o Agent executa as migrações automaticamente na inicialização. Veja mais em [Implantação local com PostgreSQL](docs/local-postgres.md).

Inicialização completa com Docker:

```powershell
docker compose up --build -d
```

O banco de dados grava em um volume nomeado do Compose. Por padrão, apenas portas locais são mapeadas. A implementação atual usa bloqueio de sessão em processo único: **mantenha `--workers 1` e não execute múltiplas réplicas do backend**.

O upload de arquivos `POST /knowledge/upload` salva o arquivo original e retorna imediatamente `202`, `job_id` e `document_id`. Um worker independente realiza análise/OCR, limpeza e indexação; o progresso pode ser consultado em `GET /api/courses/{course_id}/material-jobs/{job_id}` e, em caso de falha, reenfileirado via `POST .../retry`. Envios idênticos podem incluir `Idempotency-Key` para evitar duplicidade. A rota de ingestão direta de Markdown `/knowledge/ingest` continua síncrona.

Ao gerar notas no chat de IA, o usuário deve selecionar explicitamente pelo menos um material pesquisável do curso atual (seleção única, múltipla ou todos); as instruções de redação podem ficar em branco. As notas extraem evidências apenas dos materiais selecionados e preservam o trecho de origem de cada item. Se um capítulo específico for solicitado mas não encontrado nos materiais selecionados, o sistema solicita ajustar os materiais ou as instruções sem preencher com outros capítulos.
Caso o modelo de notas eventualmente não responda no formato estruturado, o sistema tenta novamente dentro da tarefa atual; se a resposta do modelo ou a verificação de fontes de um lote continuar falhando, esse lote gera um rascunho com trechos literais dos materiais selecionados e marca como "Trecho de material" no título e na resposta do chat. Apenas quando os materiais selecionados não possuem trechos de texto utilizáveis é que não é possível gerar notas.
A entrada do chat tem sua intenção avaliada primeiro no backend pelo modelo selecionado; pedidos de material para memorização ou anotações pré-prova entram na configuração de notas, perguntas comuns seguem no chat e pedidos ambíguos pedem esclarecimento ao usuário. Notas na fila ou em geração podem ser canceladas pelo botão "Cancelar geração" ao lado do status ou enviando o comando "Cancelar geração"; uma chamada ao modelo em andamento pode continuar até o fim do lote atual, mas nenhum rascunho será publicado após cancelamento bem-sucedido. Quando o rascunho já entrou na etapa final de salvamento, o cancelamento pede para aguardar a conclusão.
O seletor de materiais de notas aceita arrastar e soltar ou clicar para enviar. Novos arquivos ali enviados recebem por padrão o marcador "Upload externo", título padrão igual ao nome do arquivo e capítulo opcional; a seleção original em "Meus Materiais" permanece inalterada. Após o processamento e indexação, o arquivo é selecionado automaticamente, mas o usuário ainda precisa clicar em "Gerar notas". Para o mesmo usuário e curso, um material só é reutilizado quando nome do arquivo e conteúdo original coincidem; nomes diferentes com mesmo conteúdo ou mesmo nome com conteúdos diferentes são mantidos como materiais independentes. Arquivos selecionados em processamento ou com falha devem ser aguardados, repetidos ou removidos, não podendo ser ignorados silenciosamente.
A caixa de entrada do chat aceita arrastar diretamente um ou mais arquivos ou seleção múltipla pelo "+", enviando-os automaticamente para o curso atual. Exibe o nome do arquivo e o status do processamento; após concluído, podem ser enviados junto com perguntas ou usados para gerar notas; remover um anexo desfaz apenas a seleção atual, mantendo o material em "Meus Materiais". Perguntas e respostas comuns usam o texto limpo dos anexos atuais, até 12.000 caracteres por arquivo e 60.000 no total, marcando claramente quando apenas a parte inicial é fornecida ao exceder o limite.
A configuração de notas ocorre em um modal independente sem alterar a posição da caixa de entrada do chat; o tipo de nota usa o mesmo menu de seleção da página. É possível cancelar a configuração antes da geração; o registro do cancelamento permanece no chat, a tarefa antiga não pode mais ser retomada e o usuário pode reiniciar na mesma conversa.

| Configuração | Significado |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | Modelo de chat; deve suportar Tool Calling |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | Timeout por requisição do worker de notas (padrão 120s) e tentativas subjacentes (padrão 1); independente do `MODEL_TIMEOUT` do chat web |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | Orçamento de saída por chamada (padrão 16384 tokens), tamanho do lote objetivo (padrão 5) e discursivo (padrão 2); provas oficiais com até 100 questões |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | Timeout por requisição para provas oficiais (padrão 120s) e orçamento limitado de reparos (padrão 2); geração em lotes salvando progresso verificado, retomável após falha |
| EXPORTS_DIR | Diretório privado de exportação (padrão `exports`); backend e worker de exportação devem apontar para o mesmo diretório, não podendo ser exposto como diretório estático |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | Caminhos absolutos opcionais dos conversores; por padrão usa Pandoc e Playwright Chromium instalados com as dependências |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Provedor de Embedding |
| EMBEDDING_DIMENSIONS | Deve corresponder à dimensão real; a API do provedor precisa aceitar o parâmetro `dimensions` |
| DATABASE_URL | String de conexão PostgreSQL local |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | Chave de cookie HTTPS / validade da sessão (padrão 30 dias) |
| API_TOKEN | Bearer Token opcional; configurar em implantações compartilhadas |
| TOP_K / RETRIEVAL_CANDIDATES | Quantidade final de contexto / recuperação inicial, padrão 5 / 20 |
| MIN_SIMILARITY / MAX_REPAIRS | Limiar de relevância / máximo de reparos na verificação, padrão 0.25 / 1 |

Na inicialização, a configuração de Embedding no banco de dados é verificada. Ao trocar modelo, dimensão ou URL do provedor, reingira em um novo banco de dados para evitar misturar espaços vetoriais.

## Executar um ciclo completo de revisão

```powershell
uv run python examples/demo.py
```

O exemplo envia [material didático](examples/course.md), executa perguntas e respostas e geração de questões, e então solicita respostas no terminal para retornar feedback. O material didático é um **exemplo complementar de IA**, não sendo rotulado falsamente como material real de aula. O script usa o backend e o modelo reais; se `API_TOKEN` estiver habilitado, forneça-o também no ambiente do script.

Demonstração manual em `/docs`:

1. `POST /knowledge/ingest` para enviar Markdown; ou `/knowledge/upload` para enviar um arquivo.
2. `POST /agent/invoke` para perguntas e respostas ou geração de prova.
3. Quando retornar `needs_input`, envie as informações da prova via `/agent/resume`.
4. Quando retornar `awaiting_answers`, envie todas as respostas via `/assessment/evaluate`.
5. `GET /agent/export` exporta Markdown com todas as questões primeiro, seguidas por respostas e explicações agrupadas ao final.

Requisição de ingestão de material:

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

Requisição de geração de prova:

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

`intent` suporta `auto` / `ask` / `quiz`. Sem `exam_profile`, o fluxo de geração pausa aguardando confirmação do usuário. Turnos seguintes da mesma sessão reutilizam as informações confirmadas ou aceitam novas informações explícitas.

Requisição de envio de respostas:

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

As chaves de `answers` devem cobrir todos os IDs de questões da rodada atual. Os IDs são independentes por rodada para evitar aplicação indevida de respostas antigas a novas questões. A resposta de avaliação contém `assessment.score`, feedback por questão, gabarito de referência, `weak_points` e `suggestions`. Repetir com as mesmas respostas na mesma rodada retorna diretamente o resultado existente.

| Endpoint | Finalidade |
| --- | --- |
| GET /health | Verificação de atividade do processo; não indica disponibilidade do modelo |
| POST /knowledge/ingest | Ingestão de Markdown |
| POST /knowledge/upload | Conversão e ingestão de arquivos |
| POST /agent/invoke | Inicia uma rodada de Q&A ou avaliação |
| POST /agent/resume | Complementa informações da prova e retoma interrupção |
| POST /assessment/evaluate | Envia respostas completas, corrige e retorna feedback |
| GET /agent/session?course_id=...&session_id=... | Lê o estado público |
| POST /agent/recover?course_id=...&session_id=... | Recupera nós incompletos após falha |
| GET /agent/export?course_id=...&session_id=... | Exporta o resultado como Markdown |

Enquanto aguarda respostas, não retorna gabaritos, critérios de pontuação nem trechos de material contendo a resposta. Sessão desconhecida retorna `404`, ordem de operação inválida retorna `409`, entrada inválida retorna `422` e falha de modelo/banco retorna `502`/`503`.

## Testes

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

Os testes padrão usam um adaptador de teste explícito e não exigem chave de modelo. Cobrem codificação/decodificação real de requisições LangGraph e LangChain, mas não constituem avaliação de acurácia do modelo.

Para avaliação com modelo real, veja [eval/README.md](eval/README.md). Percentuais de acurácia ou ganho de recuperação não são preenchidos previamente.

## Escopo e limitações

- Backend em processo único; usuários se cadastram com e-mail e senha, e os dados são isolados pelo `user_id` obtido no backend a partir de uma sessão válida. Pontos fracos acumulam dentro do mesmo `session_id`.
- A busca realiza cálculo exato de cosseno no banco de dados, não HNSW, busca híbrida ou Reranker treinado. Pesos por fonte e limiares são heurísticas que exigem ajuste com dados reais de cursos.
- A correspondência de ID de citação e texto literal é uma verificação determinística; o suporte semântico é revisado pelo modelo. A revisão, geração de questões e correção por modelo ainda podem errar e não devem ser tratadas como prova formal ou nota oficial de exame.
- Corpora pequenos usam chunking por caracteres, limpeza leve e deduplicação de chunks. Documentos digitalizados passam primeiro por OCR; fórmulas complexas e layouts devem ser verificados por amostragem após conversão.
- Etapas concluídas são recuperáveis; nós com falha podem chamar novamente o modelo e gerar custos. Ainda faltam bloqueios distribuídos, limpeza automática de checkpoints e endpoint de cancelamento de tarefas.
- O backend gera JSON/Markdown; a especificação completa de interação HTML permanece no Skill e o backend atual não possui gerador de páginas HTML.

## Estrutura do repositório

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

Referências técnicas: [Persistência no LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence), [Interrupções humanas](https://docs.langchain.com/oss/python/langgraph/interrupts), [Modelos no LangChain](https://docs.langchain.com/oss/python/langchain/models).
