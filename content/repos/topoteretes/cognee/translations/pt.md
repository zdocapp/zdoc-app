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

  <p><strong>Traga uma chave de API de LLM para a experiência completa.</strong><br />
  Sem chave? O Cognee também roda de graça na sua CPU com pequenos modelos locais.</p>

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
  <img src="assets/cognee-memory-demo.gif" alt="Uma sessão do Claude Code em que o plugin do Cognee revela uma alteração conflitante de um colega e uma regra de fila da ontologia, seguida do editor de ontologia aplicando a alteração proposta pelo plugin" width="100%" />
</p>
</div>

**A pesquisa por trás do Cognee**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Quando usar o Cognee

- **Construa um Cérebro da Empresa (Company Brain).** Traga documentação, conversas, tickets, código e trabalho de agentes para a memória compartilhada. Ajude sua equipe e seus agentes a conectar uma decisão à discussão e à implementação por trás dela. [Explore o Company Brain](https://www.cognee.ai/company-brain).
- **Dê memória aos agentes entre execuções.** Mantenha o contexto do projeto, decisões passadas, correções e regras aprendidas. Destile lições úteis de sessões em conhecimento duradouro que outra sessão pode recuperar. [Conecte seu agente](#connect-your-agent).
- **Fundamente os agentes no seu domínio.** Estruture a memória em torno das entidades e relacionamentos que seu aplicativo precisa, com modelos de dados e ontologias personalizados. [Explore as ontologias](https://docs.cognee.ai/guides/ontology-support).

## Início rápido

Experimente o Cognee com algumas linhas de código. Requer **Python 3.10–3.14**.

### Passo 1: instalar o Cognee

Use **pip**, **uv** ou seu gerenciador de pacotes Python preferido:

```bash
uv pip install cognee
```

### Passo 2: adicionar sua chave de API de LLM

Crie um arquivo `.env` no diretório de execução e adicione sua chave. O padrão é OpenAI:

```bash
LLM_API_KEY="your_openai_api_key"
```

O Cognee lê o `.env` na importação, a partir do diretório de trabalho ou de qualquer diretório pai. Você também pode exportar `LLM_API_KEY` no shell.

Qualquer provedor funciona: Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter e outros endpoints compatíveis com OpenAI. Veja [provedores de LLM](https://docs.cognee.ai/setup-configuration/llm-providers) e o [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template) completo.

### Passo 3: executar o pipeline

A API do Cognee oferece quatro operações — `remember`, `recall`, `forget` e `improve`:

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

O mesmo fluxo de trabalho está disponível na CLI:

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

Para abrir a interface local, execute `cognee-cli -ui`. O lançador da UI requer Node.js/npm; seu serviço MCP precisa de Docker. Veja a [configuração local da UI](https://docs.cognee.ai/cognee-cli/overview).

### Alternativa gratuita: rodar sem chave de API

Sem chave de LLM? O Cognee ainda constrói e pesquisa memória, usando modelos pequenos que rodam na sua CPU. Instale o extra `gliner`:

```bash
uv pip install "cognee[gliner]"
```

Depois pule o Passo 2 e execute o código do Passo 3 como está. Sem `LLM_API_KEY`, as mesmas chamadas `remember` e `recall` extraem o grafo com o modelo GLiNER local e geram embeddings com um modelo local; ambos são baixados no primeiro uso. A única diferença visível: `recall` retorna os trechos correspondentes em vez de uma resposta gerada.

O que você obtém sem chave: ingestão de texto, extração de grafo, recuperação dos trechos correspondentes e armazenamento de sessão; as etapas de melhoria dependentes de LLM são puladas automaticamente. O que exige chave: respostas geradas e mídias que precisam de modelo de visão ou transcrição. Adicione `LLM_API_KEY` a qualquer momento para mudar para o pipeline completo.

O extrator GLiNER incluído é uma demo do pipeline de modelos pequenos do Cognee. Para uma versão pronta para produção, com maior precisão e cobertura de rótulos mais ampla, [fale conosco](mailto:social@cognee.ai).

### Explorar a demo incluída

Para ver um grafo pré-construído sem baixar nenhum modelo nem definir uma chave:

```bash
cognee-cli demo
```

Isso funciona com o pacote base `pip install cognee`. Ele carrega dados de exemplo incluídos e executa busca por palavras-chave. Use o início rápido acima para construir um grafo a partir do seu próprio texto.

## Como o Cognee funciona

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="As fontes de dados são ingeridas na memória permanente, os agentes recuperam dela, e a memória de cada sessão é destilada de volta para a memória permanente ao final da sessão" width="100%">
</p>

Seu agente guarda no Cognee o que aprende; o Cognee processa, destila e devolve o que o agente precisa em seguida.

1. **Armazenar.** `remember` recebe documentos, conversas, código e registros de banco de dados, além de tudo o que um agente capta enquanto trabalha. Com um `session_id`, a escrita vai primeiro para a memória de sessão rápida.
2. **Processar.** A ingestão transforma texto em entidades, relações e trechos pesquisáveis, e código em um grafo de símbolos e dependências, em uma memória permanente por conjunto de dados.
3. **Destilar.** Ao final de uma sessão, `improve` lê o que aconteceu nela — perguntas, respostas e correções — e grava as lições na memória permanente, para que a próxima sessão comece do que a anterior aprendeu.
4. **Entender.** `recall` escolhe uma estratégia de recuperação para a pergunta, puxa o contexto de grafo, vetorial ou de código relevante e devolve isso, ou uma resposta gerada, ao agente.

Os plugins do Claude Code e do Codex executam esse ciclo por você: cada turno entra na memória de sessão, as lições são destiladas e voltam no início da próxima sessão e nos prompts com que combinam.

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

A imagem `cognee/cognee` já traz o runtime do GLiNER, então a [alternativa local gratuita](#free-alternative-run-without-an-api-key) também funciona no Docker: deixe `LLM_API_KEY` sem definir e os modelos locais de extração e embeddings serão baixados no primeiro uso.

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

Para a pesquisa por trás da recuperação do Cognee, veja [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410) (Santi et al., 2026), que incorpora a estrutura do grafo aos embeddings offline para que a busca vetorial recupere evidências ligadas por entidades intermediárias sem tocar no grafo em tempo de consulta, e [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025) sobre a interface grafo/LLM.

## Últimas notícias

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — Backends de armazenamento e confiabilidade de integrações](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)** (4 de dezembro de 2026): backend Azure Blob Storage, migrações de grafo no Postgres mais seguras, conectores Slack e Asana mais confiáveis. **Mudança incompatível:** bancos hospedados em armazenamento de objetos ficam limitados a LanceDB e bancos de servidor.
- **[v1.6.11 — Melhorias de recuperação e conectores](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)** (26 de novembro de 2026): conector Granola, recuperação BROAD fora do event loop, embeddings locais por padrão em `pplx-embed-v1-0.6b`, tratamento robusto de codificação de texto, particionamento do pipeline entre processos de trabalho.
- **[v1.6.10 — Confiabilidade e observabilidade](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)** (18 de novembro de 2026): pools de conexão Postgres limitados por conjunto de dados, captura de chamadas LLM aninhadas com metadados do chamador, validação de chunks mais rigorosa.
- **[v1.6.0 — Fluxos sem chave](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 de setembro de 2026): construir e pesquisar memória de texto com modelos locais e sem chave de LLM na nuvem; as etapas de melhoria dependentes de LLM são ignoradas quando nenhum LLM está configurado.

## Comunidade e suporte

### Contribuindo
Damos boas-vindas às contribuições da comunidade! Sua opinião ajuda a tornar o Cognee melhor para todos. Veja [`CONTRIBUTING.md`](CONTRIBUTING.md) para começar.

### Código de conduta

Estamos comprometidos em fomentar uma comunidade inclusiva e respeitosa. Leia nosso [Código de Conduta](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) para as diretrizes.

## Pesquisa e citação

Dois artigos descrevem a pesquisa por trás do Cognee. O primeiro incorpora a estrutura do grafo aos embeddings para que a busca vetorial simples encontre evidências ligadas por entidades intermediárias:

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

O segundo trata da otimização de grafos de conhecimento para o raciocínio de LLMs:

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
