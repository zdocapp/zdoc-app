<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill é uma CLI local de orquestração de busca multiproviders para agentes de IA.

Ele não tenta ser mais um mecanismo de respostas de chatbot. Seu trabalho é coletar evidências: pesquisar em vários provedores, buscar páginas originais quando possível, deduplicar URLs, pontuar fontes, sinalizar conflitos simples e retornar um pacote JSON estável que um agente possa usar para escrever uma resposta fundamentada em fontes.

O projeto é autocontido. A raiz do repositório inclui `SKILL.md`, portanto o próprio repositório é o diretório da skill após a configuração.

A instalação do diretório da skill é separada da instalação do pacote Python. O diretório da skill contém a árvore de código-fonte, mas o Python não importa automaticamente diretórios de skills do Codex. Comandos voltados ao agente devem ser executados a partir da raiz da skill com `python aisearch.py ...`; `python -m aisearch ...` é para ambientes em que o pacote foi instalado com `python -m pip install -e .`.

## Por que isso existe

Agentes de IA frequentemente precisam de informações externas atualizadas, mas a busca web bruta não basta. Trechos de busca podem estar desatualizados, duplicados, enviesados por fornecedores ou gerados por modelos. Este projeto separa a recuperação da síntese.

A ideia central é simples:

1. Planejar a consulta.
2. Pesquisar pelos melhores provedores disponíveis.
3. Buscar as fontes originais sempre que possível.
4. Pontuar as evidências por relevância, atualidade, autoridade e sinal do provedor.
5. Retornar JSON, não prosa.

O agente continua responsável pela resposta final. O `aisearch` fornece a camada de evidências abaixo dele.

## O que ele faz

- Busca multiproviders via Tavily, Brave, Exa, Jina e Perplexity.
- Busca de páginas originais via Firecrawl, Jina, Tavily, Exa e MinerU opcional.
- Detecção de intenção de consulta para entradas factuais, de status, comparação, tutorial, exploratórias, notícias, recursos, técnicas, acadêmicas e URLs.
- Orçamentos de busca baseados em perfis: `quick`, `balanced` e `deep`.
- Canonicalização e deduplicação de URLs.
- Pontuação de fontes com palavras-chave, atualidade, autoridade, impulso de domínio, sinal do provedor e bônus de busca.
- Detecção de conflitos para divergências simples de ano entre fontes.
- Extração de referências de threads de issues/PRs do GitHub.
- Saída JSON estável para agentes posteriores.

O Perplexity é tratado como `ai_synthesis`. Ele pode fornecer pistas, mas não basta por si só para afirmações de alta confiança.

## Provedores

| Provedor | Busca | Extração | Notas |
|---|---:|---:|---|
| Tavily | Sim | Sim | Web geral e consultas sensíveis à atualidade. |
| Brave | Sim | Não | Busca web ampla. |
| Exa | Sim | Sim | Descoberta técnica, semântica, acadêmica e de recursos. |
| Firecrawl | Não | Sim | Fallback para scraping de páginas. |
| Jina | Sim | Sim | A busca requer `JINA_API_KEY`; a extração pode rodar sem chave. |
| Perplexity | Sim | Não | Apenas síntese de IA; tratado como pista. |
| MinerU | Não | Sim | Fallback opcional para páginas de alta fricção. |

Chaves de provedor ausentes são permitidas. Provedores sem credenciais são ignorados, a menos que suportem acesso não autenticado.

## Estrutura do projeto

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

Veja [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para o design em nível de módulo.

## Instalação

É necessário Python 3.11 ou superior.

Para uso como skill:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Para desenvolvimento e testes:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

No macOS ou Linux:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` significa instalação editável. Ele vincula a árvore de código local ao ambiente Python, para que alterações no código entrem em vigor imediatamente. `[dev]` adiciona apenas dependências de desenvolvimento como `pytest`.

Execute a partir da raiz do repositório pelo shim ao usar isto como skill de agente:

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Você ainda precisa das dependências Python de `pyproject.toml` no seu ambiente.

Preencha apenas as chaves que deseja usar. O modelo agrupa variáveis por finalidade e marca todas as chaves de provedor como opcionais:

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

Verifique o estado local dos provedores:

```bash
python aisearch.py doctor
```

## Usando como Skill

Este repositório possui um `SKILL.md` na raiz. Após clonar o repositório e instalar as dependências Python, um agente pode usar o próprio repositório como diretório da skill. O agente deve executar comandos a partir dessa raiz da skill para que `aisearch.py` possa carregar a árvore de código local e o `.env`.

Fluxo mínimo de trabalho:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

Em seguida, exponha este repositório ao sistema de skills do seu agente.

Instale todo o diretório do repositório, não apenas `SKILL.md`. A skill chama a CLI local e precisa da árvore de código e do `.env` ao lado dela.

Veja [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md) para os caminhos de instalação no Cursor, Claude Code e Codex.

## Uso da CLI

Executar pesquisa completa:

```bash
python aisearch.py research --query "latest Python release" --format json
```

Executar uma consulta de comparação com impulso explícito de pontuação:

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

Pesquisar uma issue do GitHub e extrair referências da thread:

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

Apenas pesquisar, sem busca de página nem verificação:

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

Buscar uma URL:

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## Opções de pesquisa

Os perfis controlam custo e profundidade:

| Perfil | Comportamento |
|---|---|
| `quick` | Menos provedores, 2 principais extrações. |
| `balanced` | Padrão, no máximo 4 provedores de busca, 5 principais extrações. |
| `deep` | Uso mais amplo de provedores, 10 principais extrações. |

Opções úteis:

| Opção | Significado |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | Substitui a detecção automática de intenção. |
| `--domain-boost github.com,docs.example.com` | Aumenta a pontuação de autoridade para domínios selecionados. |
| `--thread-depth 0|1|2|3` | Segue referências de threads. |
| `--max-thread-fetches 3` | Limita extrações de threads. |
| `--content-fallback auto|off|mineru` | Controla a extração de fallback. |

A intenção afeta a expansão de consulta, roteamento de provedores, tratamento de atualidade e pontuação de fontes.

## Contrato de saída

`research` retorna JSON com este formato de nível superior:

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

Campos importantes:

| Campo | Significado |
|---|---|
| `plan` | Intenção detectada, ângulos de consulta gerados, atualidade e orçamentos. |
| `sources` | Candidatos de evidência deduplicados. Prefira fontes buscadas a trechos. |
| `claims` | Resumo mínimo de evidências para o agente. Não é prosa final. |
| `conflicts` | Conflitos simples detectados entre fontes. |
| `thread_refs` | Referências encontradas em issues do GitHub, PRs ou páginas estilo thread. Trate como pistas até serem buscadas. |
| `content_artifacts` | Saídas rastreáveis de extratores de fallback como o MinerU. |
| `provider_runs` | Status, tempo e erros por provedor. |

## Diagnóstico de resposta

Quando um agente usa esta skill, a resposta final deve começar com um bloco de diagnóstico em chinês construído a partir de `provider_runs`, por exemplo:

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

Se nenhum provedor retornar evidência utilizável, o agente deve informar isso explicitamente antes de responder:

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

Isso é intencional. Torna visíveis para o usuário chaves ausentes, chaves expiradas, falhas de provedores e buscas vazias.

## Princípios de design

- Evidências em primeiro lugar. A CLI retorna dados estruturados em vez de escrever a resposta final.
- Falhas de provedores são isoladas. Um provedor com falha não deve derrubar toda a execução.
- Síntese de IA não é prova. Saídas de busca geradas por modelos são tratadas como pistas.
- Buscar a fonte importa. Trechos são úteis, mas páginas buscadas têm maior peso.
- Contratos permanecem estáveis. Novos campos devem ser aditivos sempre que possível.
- O `SKILL.md` raiz é o único ponto de entrada oficial da skill.

## Testes

```bash
python -m pytest
```

A suíte de testes cobre roteamento do planejador, payloads de provedores, fallback do leitor, verificação, comportamento da CLI, pontuação e extração de referências de threads.

Testes com provedores ao vivo não ficam habilitados por padrão. Use-os apenas ao adicionar verificações reais de API:

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell:

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## Limitações atuais

- A detecção de conflitos é intencionalmente simples. Ela captura divergências óbvias de ano, não contradições completas em nível de afirmação.
- O suporte ao MinerU é opcional e depende de um `MINERU_API_TOKEN` válido.
- A extração de threads foca primeiro em referências de issues/PRs do GitHub. HN, Reddit, V2EX e páginas genéricas usam uma extração mais leve de URLs/referências.
- A saída foi projetada para agentes. Não é um relatório legível por humanos por padrão.
