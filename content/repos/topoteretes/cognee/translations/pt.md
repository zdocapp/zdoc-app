<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Logotipo do Cognee" width="260">
  </a>

  <br />

  <p>Cognee — A plataforma de memória de IA gratuita e open source para agentes</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">Demo</a>
  .
  <a href="https://docs.cognee.ai/">Documentação</a>
  .
  <a href="https://cognee.ai">Saiba mais</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Entrar no Discord</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">Entrar no r/AIMemory</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">Plugins e complementos da comunidade</a>
  </p>


  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="Forks do GitHub"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="Estrelas do GitHub"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="Commits do GitHub"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="Tag do GitHub"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="Downloads"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Licença"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Contribuidores"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="Patrocinar"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>O Cognee é uma plataforma de memória de IA gratuita e open source que dá aos agentes de IA memória persistente de longo prazo entre sessões. Transforme documentos, código e conversas em um grafo de conhecimento auto-hospedado que seus agentes podem pesquisar e reutilizar.</p>

  <p><strong>Executa localmente gratuitamente — nenhuma chave de API necessária.</strong><br />
  Contamos com pequenos modelos gratuitos que usam sua CPU.</p>

  <p align="center">
  🌐 Este README também está disponível em:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-demo.gif" alt="Demo do Cognee" width="80%" />
</p>
</div>

📄 Leia o artigo de pesquisa: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic et al., 2025

## Quando usar o Cognee

- **Construa um Cérebro da Empresa (Company Brain).** Traga documentação, conversas, tickets, código e trabalho de agentes para a memória compartilhada. Ajude sua equipe e seus agentes a conectar uma decisão à discussão e à implementação por trás dela. [Explore o Company Brain](https://www.cognee.ai/company-brain).
- **Dê memória aos agentes entre execuções.** Mantenha o contexto do projeto, decisões passadas, correções e regras aprendidas. Destile lições úteis de sessões em conhecimento duradouro que outra sessão pode recuperar. [Conecte seu agente](#connect-your-agent).
- **Fundamente os agentes no seu domínio.** Estruture a memória em torno das entidades e relacionamentos que seu aplicativo precisa, com modelos de dados e ontologias personalizados. [Explore as ontologias](https://docs.cognee.ai/guides/ontology-support).

## Escolha seu ponto de partida

| Eu quero… | Comece aqui |
| --- | --- |
| Construir memória sem um LLM | [Início rápido em Python local](#run-locally-without-an-llm) |
| Explorar um grafo pré-construído sem baixar modelos | [Demo integrada](#explore-the-bundled-demo) |
| Gerar respostas com um LLM local ou hospedado | [Configuração opcional do LLM](#optional-configure-the-llm) |
| Dar memória a um agente existente | [Plugins e MCP](#connect-your-agent) |
| Executar o Cognee na minha infraestrutura | [Opções de implantação](#deploy-cognee) |
| Usar um serviço gerenciado | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## Início rápido

Requer **Python 3.10–3.14**.

**1. Instale o Cognee** com **pip**, **uv** ou seu gerenciador de pacotes Python preferido. O extra `gliner` traz o modelo de extração local usado quando nenhuma chave de LLM está configurada:

```bash
uv pip install "cognee[gliner]"
```

### Executar localmente sem um LLM

**2. Construa e consulte a memória.** Sem uma chave de LLM configurada, o Cognee extrai o grafo com o modelo local GLiNER e gera embeddings com um modelo de embedding local; ambos são baixados no primeiro uso.

Salve isto como `quickstart.py` e execute `python quickstart.py` se preferir o método clássico, ou peça ao seu LLM para fazer:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

O mesmo fluxo de trabalho está disponível na CLI:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

A ingestão de texto, a recuperação e o armazenamento de sessões funcionam sem um LLM. As etapas de melhoria dependentes de LLM são ignoradas automaticamente.

Respostas geradas e processamento de mídia que exigem um modelo de visão ou transcrição precisam de configuração adicional de LLM.

O extrator GLiNER integrado é uma demo do pipeline de pequenos modelos do Cognee. Para uma versão pronta para produção com maior precisão e cobertura de rótulos mais ampla, [entre em contato](mailto:social@cognee.ai).

### Opcional: Configure o LLM

**3. Adicione um LLM** para obter respostas geradas em vez de passagens recuperadas:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
Alternativamente, crie um arquivo `.env` usando nosso [modelo](https://github.com/topoteretes/cognee/blob/main/.env.template).

Depois que uma chave é definida, o Cognee usa o OpenAI para modelos de linguagem e embeddings, e o processamento e as respostas geradas fazem chamadas ao provedor. Veja [instalação](https://docs.cognee.ai/getting-started/installation), [outros provedores](https://docs.cognee.ai/setup-configuration/llm-providers) ou [modelos Ollama locais](https://docs.cognee.ai/guides/local-ollama) para outras configurações.



### Explore a demo integrada

Para explorar um grafo pré-construído sem baixar modelos de extração ou embedding:

```bash
cognee-cli demo
```

Este comando funciona com o pacote base `pip install cognee`. Ele carrega dados de exemplo integrados e executa pesquisa por palavras-chave sem uma chave de API. Use o início rápido local acima para construir um grafo a partir do seu próprio texto.



## Como o Cognee funciona

O Cognee constrói memória conectada a partir de diferentes fontes. O texto se torna entidades, relacionamentos e blocos pesquisáveis; o código se torna um grafo de símbolos e dependências. A destilação de sessões organiza as lições aceitas em memória permanente.

<p align="center">
  <img src="assets/remember.svg" alt="Texto, código e orientações de sessão seguem seus caminhos de ingestão até a memória persistente do Cognee" width="100%">
</p>

No momento da consulta, a recuperação seleciona contexto relevante de grafo, vetor ou código. Seu aplicativo pode inspecionar as evidências recuperadas e usá-las para responder a uma pergunta ou continuar uma tarefa do agente.

<p align="center">
  <img src="assets/recall.svg" alt="O Recall recupera um fato de documento, um símbolo de código e uma regra de lançamento aprendida para a próxima tarefa do agente" width="100%">
</p>

| Operação | O que faz | Saiba mais |
| --- | --- | --- |
| `remember` | Armazena conteúdo ou código na memória permanente, ou em uma sessão quando um ID de sessão é fornecido. | [Armazenar memória](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | Recupera contexto e respostas, usando roteamento automático ou uma estratégia de pesquisa escolhida. | [Consultar memória](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | Enriquece a memória, aplica feedback e conecta o conhecimento da sessão ao grafo. | [Melhorar memória](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | Remove um item ou conjunto de dados específico. | [Excluir memória](https://docs.cognee.ai/core-concepts/main-operations/forget) |

Explore a [arquitetura](https://docs.cognee.ai/core-concepts/architecture) e o [ciclo de vida das sessões](https://docs.cognee.ai/core-concepts/sessions-and-caching).

## Conecte seu agente

Instale o plugin do Claude Code:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

Ou instale o plugin do Codex. Ative primeiro os hooks, seja pela CLI:

```bash
codex features enable hooks
```

ou em `~/.codex/config.toml`:

```toml
[features]
hooks = true
```

Depois adicione o marketplace e o plugin:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

Siga o guia de configuração do [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) ou do [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) para configurar memória local ou remota.

| Interface | Comece aqui |
| --- | --- |
| Plugin de memória do Claude Code | [Instale e configure o plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Plugin de memória do Codex | [Instale e configure o plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| Plugin de memória do OpenClaw | [Instale `@cognee/cognee-openclaw`](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline e outros clientes MCP | [Guia do MCP do Cognee](https://docs.cognee.ai/cognee-mcp/mcp-overview) e [README do servidor](cognee-mcp/README.md) |
| Aplicativos Python | [Referência da API Python](https://docs.cognee.ai/python-api) |
| Aplicativos TypeScript | [SDK TypeScript](https://docs.cognee.ai/typescript/getting-started) |
| Aplicativos Rust | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| Aplicativos usando HTTP | [Referência da API REST](https://docs.cognee.ai/api-reference/introduction) |

Navegue pelo [repositório de integrações](https://github.com/topoteretes/cognee-integrations) para frameworks de agentes, plugins e conectores de fonte. Cada guia descreve sua configuração e o comportamento de captura de memória.

Para inspecionar uma instalação local na UI:

```bash
cognee-cli -ui
```

O iniciador da UI requer Node.js/npm; seu serviço MCP precisa do Docker. Veja a [configuração local da UI](https://docs.cognee.ai/cognee-cli/overview).

## Explore exemplos

- Construa um pequeno Company Brain a partir de texto, código e lições de sessão: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- Construa um Company Brain a partir do seu banco de dados, exportação de tickets e documentação (ou uma empresa de amostra), depois navegue na UI e consulte pelo Claude Code ou Codex: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- [Importe memória](https://docs.cognee.ai/examples/migrate-memory-systems) do Mem0, Letta, Zep ou Graphiti usando o formato de troca COGX.
- Execute com [modelos Ollama locais](https://docs.cognee.ai/guides/local-ollama), incluindo um modelo de embedding local.
- [Visualize seu grafo de conhecimento](https://docs.cognee.ai/guides/graph-visualization) e inspecione suas conexões.
- Navegue por exemplos executáveis: [examples/README.md](examples/README.md) para ingestão, sessões, feedback e pipelines personalizados.
- Execute a API pré-construída com Docker Compose: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) ou use os [modelos de implantação](distributed/deploy/README.md).
- [Explore adaptadores e complementos da comunidade](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Implante o Cognee

Para uma demo local de API usando uma imagem pré-construída, siga o [guia mínimo do Docker Compose](docs/minimal-docker-compose.md). Ele inclui uma configuração de volume persistente e explica as configurações da demo de usuário único. Ou execute a imagem diretamente:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` é a postura de usuário único/local — sem ela, a API usa por padrão o modo multi-inquilino e cada chamada `/api/v1` requer um usuário autenticado. Para manter a autenticação ativada, defina `DEFAULT_USER_PASSWORD` para que a conta padrão possa fazer login (veja o [guia do compose](docs/minimal-docker-compose.md)). Observe que `--rm` descarta os dados locais do contêiner ao sair; o volume nomeado `-v cognee_storage:/cognee-storage` mantém sua memória entre execuções.

Para executar a API, a UI e o servidor MCP a partir de um checkout de código-fonte, clone este repositório, entre no diretório, copie [`.env.template`](.env.template) para `.env` e configure seus provedores. Depois execute:

```bash
docker compose --profile ui --profile mcp up
```

As portas padrão são API **8000**, UI **3000** e MCP **8001**. Para uma implantação além de uma demo local, configure autenticação, armazenamento persistente e backends compatíveis usando o [guia de permissões](https://docs.cognee.ai/setup-configuration/permissions) e os [modelos de implantação](distributed/deploy/README.md). O [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) oferece a opção gerenciada.

A imagem `cognee/cognee` inclui o runtime GLiNER embutido, portanto a ingestão e a recuperação de texto funcionam no Docker sem uma chave de LLM; os modelos locais de extração e embedding são baixados no primeiro uso. Defina `LLM_API_KEY` (como acima) quando quiser respostas geradas.

## Execute toda a camada de memória no Postgres

A memória de grafos tradicionalmente significa operar uma pilha — um banco de dados de grafos para relacionamentos, um banco vetorial para embeddings, Redis para sessões e um banco relacional para metadados — tudo implantado, protegido e pago antes de um agente se lembrar de algo. Desde o cognee 1.0 você pode executar toda a camada de memória em uma única instância do Postgres.

> **⚠️ Aviso:** O uso do Postgres como armazenamento de grafos é atualmente lançado como uma função de demo. A versão pronta para produção está disponível como um produto licenciado. Use a demo para manter metadados relacionais, PGVector e estado do grafo trabalhando juntos em um único serviço Postgres.

<a id="benchmarks"></a>

## Benchmarks e pesquisa

A [avaliação BEAM](cognee/eval_framework/beam/REPORT.md) mede a memória conversacional usando conversas sintéticas de longo contexto e um juiz LLM. As execuções relatadas usam os componentes de memória do Cognee com formatação de dados, prompts e configuração de recuperação específicos do benchmark.

| Contexto BEAM | Pontuação relatada (0–1) | Escopo |
| --- | --- | --- |
| 100K tokens | **0.79** | Recuperação híbrida fixa; quatro rodadas de avaliação em 20 perguntas de uma conversa reservada. |
| 10M tokens | **0.67** | Resultado exploratório; o roteamento por tipo de pergunta foi selecionado e pontuado no mesmo conjunto de perguntas, com média de cinco rodadas. |

As duas configurações usam conversas, modelos de ingestão e procedimentos de seleção de recuperação diferentes. Leia a [metodologia, modelos, limitações e instruções de reprodução](cognee/eval_framework/beam/REPORT.md) antes de comparar essas pontuações com outros sistemas. O relatório também documenta a lacuna de reprodução restante para a ingestão distribuída de 10M.

Para a pesquisa por trás da interface grafo/LLM do Cognee, veja [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025).

## Últimas notícias

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Sincronização com o Google e visualização](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)** (24 de setembro de 2026): conectores OAuth do Google Drive e Gmail incluídos no SDK, `/visualize/json` transmitido em blocos para grafos grandes, e o instalador do GLiNER movido para fora do loop de eventos com torch para CPU instalado no primeiro uso.
- O `external_metadata` do documento é carimbado em cada bloco e exibido na recuperação híbrida. **Breaking:** o `dlt` agora é uma dependência central — certifique-se de que está instalado se gerenciar dependências manualmente.
- **[v1.6.0 — Fluxos de trabalho sem chave e confiabilidade da pipeline](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 de setembro de 2026): construa e pesquise memória de texto com modelos locais e sem chave de LLM na nuvem; os estágios de melhoria dependentes de LLM são ignorados quando nenhum LLM está configurado, e a recuperação da pipeline preserva documentos concluídos após falhas.


## Comunidade e suporte

### Contribuindo
Damos boas-vindas às contribuições da comunidade! Sua opinião ajuda a tornar o Cognee melhor para todos. Veja [`CONTRIBUTING.md`](CONTRIBUTING.md) para começar.

### Código de conduta

Estamos comprometidos em fomentar uma comunidade inclusiva e respeitosa. Leia nosso [Código de Conduta](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) para as diretrizes.

## Pesquisa e citação

Publicamos recentemente um artigo de pesquisa sobre otimizar grafos de conhecimento para o raciocínio de LLM:

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
